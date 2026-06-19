# Permutations & Combinations — Previous-Year Questions

_276 questions · scraped from ExamSide_

### Q1. (JEE MAIN 2026 · easy)

A person has three different bags and four different books. The number of ways, in which he can put these books in the bags so that no bag is empty, is :

A. 18
B. 36
C. 39
D. 72

**Answer:** B

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/6y3zli1mox7d0js/d1bd891e-1719-4300-b280-96c5287812a7/3ff86880-4b05-11f1-8ae6-6d0dc390027c/file-6y3zli1mox7d0jt.png)

Number of ways ( $\boldsymbol{n}$ ) $=\left({ }^4 C_2\right) \cdot\left({ }^3 C_1\right) \cdot(2) \cdot(1)=36$

</details>

---

### Q2. (JEE MAIN 2026 · medium)

A building has ground floor and 10 more floors. Nine persons enter in a lift at the ground floor. The lift goes up to the $10^{\text {th }}$ floor. The number of ways, in which any 4 persons exit at a floor and the remaining 5 persons exit at a different floor, if the lift does not stop at the first and the second floors, is equal to :

A. 2184
B. 3064
C. 7056
D. 11340

**Answer:** C

<details><summary>Solution</summary>

First, decide which $4$ out of the $9$ persons will get down together. The remaining $5$ persons are then fixed automatically.

Number of ways to form the two groups of sizes $4$ and $5$ is $$\frac{9!}{4!5!}=126$$

Now, the lift does not stop at the $1^{\text{st}}$ and $2^{\text{nd}}$ floors. So people can get down only on floors $3$ to $10$, i.e., $8$ possible floors.

Choose any $2$ different floors out of these $8$ floors for the two groups to exit: $${ }^8 \mathrm{C}_2=28$$

After choosing the two floors, we must decide which floor is for the group of $4$ and which floor is for the group of $5$. This can be done in $2$ ways.

So, total number of ways is $$126 \times 28 \times 2=7056$$

</details>

---

### Q3. (JEE MAIN 2026 · easy)

The number of 4-letter words, with or without meaning, each consisting of two vowels and two consonants that can be formed from the letters of the word INCONSEQUENTIAL, without repeating any letter, is:

A. 2670
B. 2840
C. 2920
D. 3600

**Answer:** D

<details><summary>Solution</summary>

From the word **INCONSEQUENTIAL**, let us first identify the vowels and consonants available.

The letters are:

$$ I, N, C, O, N, S, E, Q, U, E, N, T, I, A, L $$

We have to form $4$-letter words containing:

- exactly $2$ vowels

- exactly $2$ consonants

- no letter repeated

Since letters of the word may repeat in the original word, we count only **distinct available letters** for selection.

Step 1: Distinct vowels

The vowels present are:

$$ A, E, I, O, U $$

So, number of distinct vowels $= 5$.

Step 2: Distinct consonants

The consonants present are:

$$ N, C, S, Q, T, L $$

So, number of distinct consonants $= 6$.

Step 3: Choose 2 vowels and 2 consonants

Number of ways to choose $2$ vowels from $5$:

$$ {}^5C_2 = 10 $$

Number of ways to choose $2$ consonants from $6$:

$$ {}^6C_2 = 15 $$

So, total selections of letters:

$$ {}^5C_2 \times {}^6C_2 = 10 \times 15 = 150 $$

Step 4: Arrange the 4 chosen letters

All 4 letters are distinct, so number of arrangements:

$$ 4! = 24 $$

Hence, total number of such 4-letter words is:

$$ 150 \times 24 = 3600 $$

Therefore, the correct answer is:

$$ \boxed{3600} $$

So, **Option D** is correct.

</details>

---

### Q4. (JEE MAIN 2026 · medium)

A box contains 5 blue, 6 yellow and 4 red balls. The number of ways, of drawing 8 balls containing at least two balls of each colour, is :

A. 4100
B. 4140
C. 4230
D. 4290

**Answer:** A

<details><summary>Solution</summary>

Let us first understand the problem carefully. We are given a box containing:

Total number of blue balls = $5$

Total number of yellow balls = $6$

Total number of red balls = $4$

We need to draw a total of $8$ balls such that there are at least two balls of each colour. Let the number of blue, yellow, and red balls drawn be denoted by $b$, $y$, and $r$ respectively. 

According to the question, we have the following equation:

$$b + y + r = 8$$

Since we need at least $2$ balls of each colour, we must satisfy the conditions:

$$b \ge 2, y \ge 2, \text{ and } r \ge 2$$

Since $2+2+2 = 6$, we only need to decide how to distribute the remaining $2$ balls among the three colours. Let us list all the possible combinations for $(b, y, r)$:

**Case 1:** $4$ blue, $2$ yellow, $2$ red ($b=4, y=2, r=2$)

**Case 2:** $2$ blue, $4$ yellow, $2$ red ($b=2, y=4, r=2$)

**Case 3:** $2$ blue, $2$ yellow, $4$ red ($b=2, y=2, r=4$)

**Case 4:** $3$ blue, $3$ yellow, $2$ red ($b=3, y=3, r=2$)

**Case 5:** $3$ blue, $2$ yellow, $3$ red ($b=3, y=2, r=3$)

**Case 6:** $2$ blue, $3$ yellow, $3$ red ($b=2, y=3, r=3$)

Now, we will find the number of ways for each case using the combinations formula $^nC_r = \frac{n!}{r!(n-r)!}$.

**1. Number of ways for Case 1:**

$$^5C_4 \times ^6C_2 \times ^4C_2 = 5 \times 15 \times 6 = 450$$

**2. Number of ways for Case 2:**

$$^5C_2 \times ^6C_4 \times ^4C_2 = 10 \times 15 \times 6 = 900$$

**3. Number of ways for Case 3:**

$$^5C_2 \times ^6C_2 \times ^4C_4 = 10 \times 15 \times 1 = 150$$

**4. Number of ways for Case 4:**

$$^5C_3 \times ^6C_3 \times ^4C_2 = 10 \times 20 \times 6 = 1200$$

**5. Number of ways for Case 5:**

$$^5C_3 \times ^6C_2 \times ^4C_3 = 10 \times 15 \times 4 = 600$$

**6. Number of ways for Case 6:**

$$^5C_2 \times ^6C_3 \times ^4C_3 = 10 \times 20 \times 4 = 800$$

To find the total number of ways to draw the $8$ balls satisfying the given conditions, we simply add the number of ways from all the above cases:

$$\text{Total ways} = 450 + 900 + 150 + 1200 + 600 + 800$$

$$\text{Total ways} = 4100$$

Therefore, the total number of ways of drawing $8$ balls containing at least two balls of each colour is $4100$.

Option A is the correct answer.

</details>

---

### Q5. (JEE MAIN 2026 · medium)

Let

$\mathrm{A}=\{(a, b, c): a, b, c$ are non-negative integers and $a+b+2 c=22\}$.

Then $n(\mathrm{~A})$ is equal to :

A. 121
B. 124
C. 144
D. 169

**Answer:** C

<details><summary>Solution</summary>

We need to count the number of ordered triples $(a,b,c)$ of non-negative integers satisfying

$$ a+b+2c=22 $$

Since $a,b,c \ge 0$, let us fix $c$ first.

For a fixed value of $c$, the equation becomes

$$ a+b=22-2c $$

Now, the number of non-negative integer solutions of

$$ a+b=n $$

is

$$ n+1 $$

So, for fixed $c$, number of solutions is

$$ (22-2c)+1=23-2c $$

Now find all possible values of $c$.

Since $2c \le 22$,

$$ c=0,1,2,\dots,11 $$

Hence total number of solutions is

$$ \sum_{c=0}^{11} (23-2c) $$

This is an arithmetic series:

- first term $=23$

- last term $=23-2(11)=1$

- number of terms $=12$

So,

$$ n(A)=\frac{12}{2}(23+1) $$

$$ n(A)=6 \cdot 24=144 $$

Therefore,

$$ n(A)=144 $$

So the correct option is:

$$ \boxed{144} $$

Hence, $\boxed{\text{Option C}}$.

</details>

---

### Q6. (JEE MAIN 2026 · easy)

The number of ways, of forming a queue of 4 boys and 3 girls such that all the girls are not together, is:

A. 5040
B. 3050
C. 3410
D. 4320

**Answer:** D

<details><summary>Solution</summary>

We have a total of 4 boys and 3 girls. 

Total number of children = $4 + 3 = 7$.

The total number of ways to arrange 7 children in a queue is given by the permutation of 7 distinct objects taken all at a time, which is $7!$.

$$7! = 7 \times 6 \times 5 \times 4 \times 3 \times 2 \times 1 = 5040$$

**Number of arrangements where all the girls are together**

To find this, let us treat all 3 girls as a single unit or block, since they must remain together.

Now, we have 4 boys and 1 unit of girls. This gives us a total of $4 + 1 = 5$ entities to arrange in the queue.

These 5 entities can be arranged among themselves in $5!$ ways.

Additionally, the 3 girls within their single unit can rearrange themselves in $3!$ ways.

By the Fundamental Principle of Counting (Multiplication Principle), the total number of ways in which all the girls are together is:

$$5! \times 3!$$

We know that $5! = 120$ and $3! = 6$, so:

$$120 \times 6 = 720$$

**Number of arrangements where all the girls are NOT together**

To find the required number of ways, we subtract the arrangements where all girls are together from the total possible arrangements.

$$\text{Required ways} = \text{Total arrangements} - \text{Arrangements with all girls together}$$

$$\text{Required ways} = 5040 - 720 = 4320$$

Therefore, the number of ways of forming a queue such that all the girls are not together is 4320.

The correct choice is Option D.

</details>

---

### Q7. (JEE MAIN 2026 · easy)

Let $p_n$ denote the total number of triangles formed by joining the vertices of an $n$-side regular polygon.
If $p_{n+1} - p_n = 66$, then the sum of all distinct prime divisors of $n$ is :

A. 7
B. 8
C. 5
D. 6

**Answer:** C

<details><summary>Solution</summary>

$$P_n = {}^nC_3$$

In an $n$-sided polygon, any $3$ vertices form a triangle, so the total number of triangles is $P_n = {}^nC_3$.

$$P_{n+1} - P_n = 66$$

This means when we increase the number of sides from $n$ to $n+1$, the number of triangles increases by $66$.

$${}^{n+1}C_3 - {}^nC_3 = 66$$

Now we write both combinations using the formula ${}^nC_3 = \frac{n(n-1)(n-2)}{6}$.

$$\Rightarrow \frac{(n+1)n(n-1)}{6} - \frac{n(n-1)(n-2)}{6} = 66$$

Take the common factor $\frac{n(n-1)}{6}$ from both terms.

$$\Rightarrow \frac{n(n-1)}{6}[n+1-n+2] = 66$$

Inside the bracket, simplify: $n+1-n+2 = 3$.

$$\Rightarrow n(n-1) = 132$$

So we need two consecutive integers whose product is $132$. That gives $n=12$ because $12 \cdot 11 = 132$.

$$n = 12$$

Prime divisors of 12 are 2 & 3

The distinct prime divisors of $12$ are $2$ and $3$.

Sum $= 2 + 3 = 5$

</details>

---

### Q8. (JEE MAIN 2026 · medium)

The number of seven-digit numbers, that can be formed by using the digits 1, 2, 3, 5 and 7 such that each digit is used at least once, is:

A. 15400
B. 17800
C. 16800
D. 29400

**Answer:** C

<details><summary>Solution</summary>

We have to form a $7$-digit number using the digits $1,2,3,5,7$ such that **each digit is used at least once**.

Since there are $5$ distinct digits and the number has $7$ places, after using each digit once, there are $2$ extra places.

So, the repetition can happen in the following ways:

Case 1: One digit is repeated $3$ times

Then the distribution of digits is:

$$3,1,1,1,1$$

Choose the digit which appears $3$ times:

$$^5C_1 = 5$$

Now arrange the $7$ digits:

$$\frac{7!}{3!}$$

So, total numbers in this case:

$$5 \times \frac{7!}{3!} = 5 \times \frac{5040}{6} = 5 \times 840 = 4200$$

Case 2: Two digits are repeated $2$ times each

Then the distribution is:

$$2,2,1,1,1$$

Choose the two digits which are repeated:

$$^5C_2 = 10$$

Now arrange the $7$ digits:

$$\frac{7!}{2!2!}$$

So, total numbers in this case:

$$10 \times \frac{7!}{2!2!} = 10 \times \frac{5040}{4} = 10 \times 1260 = 12600$$

Total number of such $7$-digit numbers

$$4200 + 12600 = 16800$$

Hence, the required number is

$$\boxed{16800}$$

So, the correct option is **Option C**.

</details>

---

### Q9. (JEE MAIN 2026 · medium)

The number of elements in the set $S = \left\{ (r, k) : k \in \mathbb{Z} \text{ and } ^{36}C_{r+1} = \frac{6\left(^{35}C_{r}\right)}{(k^2-3)} \right\}$ is :

A. 2
B. 4
C. 8
D. 16

**Answer:** B

<details><summary>Solution</summary>

We need to find the number of ordered pairs $(r,k)$ satisfying

$$ {}^{36}C_{r+1}=\frac{6\left({}^{35}C_r\right)}{k^2-3}, $$

where $k \in \mathbb{Z}$.

Let us simplify the relation using the standard NCERT combination formula.

We know that

$$ {}^{n}C_{r+1}=\frac{n!}{(r+1)!(n-r-1)!} $$

and

$$ {}^{n-1}C_r=\frac{(n-1)!}{r!(n-r-1)!}. $$

So,

$$ \frac{{}^{36}C_{r+1}}{{}^{35}C_r} = \frac{\dfrac{36!}{(r+1)!(35-r)!}}{\dfrac{35!}{r!(35-r)!}} = \frac{36!}{35!}\cdot \frac{r!}{(r+1)!} = 36\cdot \frac{1}{r+1} = \frac{36}{r+1}. $$

Hence,

$$ {}^{36}C_{r+1} = {}^{35}C_r \cdot \frac{36}{r+1}. $$

Given,

$$ {}^{36}C_{r+1}=\frac{6\left({}^{35}C_r\right)}{k^2-3}. $$

Comparing both expressions,

$$ {}^{35}C_r \cdot \frac{36}{r+1}=\frac{6\left({}^{35}C_r\right)}{k^2-3}. $$

Since ${}^{35}C_r \neq 0$, cancel it:

$$ \frac{36}{r+1}=\frac{6}{k^2-3}. $$

Cross-multiplying,

$$ 36(k^2-3)=6(r+1). $$

Divide by $6$:

$$ 6(k^2-3)=r+1. $$

So,

$$ r = 6k^2-19. $$

Now $r$ must be valid for the combinations ${}^{35}C_r$ and ${}^{36}C_{r+1}$.

Thus,

$$ 0 \le r \le 35. $$

Substitute $r=6k^2-19$:

$$ 0 \le 6k^2-19 \le 35. $$

Add $19$ throughout:

$$ 19 \le 6k^2 \le 54. $$

Divide by $6$:

$$ \frac{19}{6} \le k^2 \le 9. $$

Now possible integer square values are

$$ k^2=4 \quad \text{or} \quad k^2=9. $$

So the integer values of $k$ are:

- If $k^2=4$, then $k=\pm 2$

- If $k^2=9$, then $k=\pm 3$

Now find corresponding $r$:

For $k^2=4$,

$$ r=6(4)-19=24-19=5. $$

So pairs are

$$ (5,2),\ (5,-2). $$

For $k^2=9$,

$$ r=6(9)-19=54-19=35. $$

So pairs are

$$ (35,3),\ (35,-3). $$

Hence total number of elements in the set $S$ is

$$ 4. $$

Therefore, the correct answer is:

$$ \boxed{4} $$

So, Option B is correct.

</details>

---

### Q10. (JEE MAIN 2026 · medium)

Let $\mathrm{S}=\{1,2,3,4,5,6,7,8,9\}$. Let $x$ be the number of 9-digit numbers formed using the digits of the set S such that only one digit is repeated and it is repeated exactly twice. Let $y$ be the number of 9 -digit numbers formed using the digits of the set S such that only two digits are repeated and each of these is repeated exactly twice. Then,

A. $56 x=9 y$
B. $21 x=4 y$
C. $45 x=7 y$
D. $29 x=5 y$

**Answer:** B

<details><summary>Solution</summary>

Given, $S=\{1,2,3,4,5,6,7,8,9\}$

- **Calculation for x**

For $x$, we have to form a 9-digit number in which exactly one digit is repeated, and it is repeated exactly twice. So, one digit appears twice, and the remaining 7 digits appear once each.

First, select the digit that will be repeated: from $S$, this can be done in ${ }^9 C_1$ ways.

Now, from the remaining 8 digits, choose 7 digits that will appear once: this can be done in ${ }^8 C_7$ ways.

Now we have 9 digits in total, but one digit is repeated twice. So, the number of different arrangements is $=\frac{9!}{2!}$ ways.

$$ x={ }^9 C_1 \times{ }^8 C_7 \times \frac{9!}{2!} $$

- **Calculation for y**

For $y$, we have to form a 9-digit number in which exactly two digits are repeated, and each of these is repeated exactly twice. So, two digits appear twice each (total 4 places), and the remaining 5 digits appear once each.

First, select the 2 digits that will be repeated from $S$: this can be done in ${ }^9 C_2$ ways.

Now, from the remaining 7 digits, choose 5 digits that will appear once: this can be done in ${ }^7 C_5$ ways.

Now we have 9 digits in total, with two digits repeated twice each. So, the number of different arrangements is $=\frac{9!}{2!2!}$ ways.

$$ y={ }^9 C_2 \times{ }^7 C_5 \times \frac{9!}{2!2!} $$

To find the relation between $x$ and $y$, divide $x$ by $y$:

To find the relation, divide x by y :

$$ \frac{x}{y}=\frac{{ }^9 C_1 \times{ }^8 C_7 \times \frac{1}{2}}{{ }^9 C_2 \times{ }^7 C_5 \times \frac{1}{4}}=\frac{9 \times 8 \times \frac{1}{2}}{36 \times 21 \times \frac{1}{4}} $$

So,

$\frac{x}{y}=\frac{36}{189}=\frac{4}{21}$

$\Rightarrow 21 x=4 y$

</details>

---

### Q11. (JEE MAIN 2026 · medium)

The letters of the word "UDAYPUR" are written in all possible ways with or without meaning and these words are arranged as in a dictionary. The rank of the word "UDAYPUR" is

A. 1579
B. 1578
C. 1580
D. 1581

**Answer:** C

<details><summary>Solution</summary>

Arrang UDAYPUR in alphabetical order A, D, P, R, UU, Y

Number of words start with A. fix A and arrange DPRUUY $=\frac{6!}{2!}=\frac{6 \times 5 \times 4 \times 3 \times 2 \times 1}{2 \times 1}=360$ ways.

Similarly, number words starts from D, P, R will be same as there is arrangement of 6 letters in which $U$ is repeating twice.

So, total number of words starting with A, D, P \& R are $=4 \times 360=1440$.

Now, number of words starts with UA

fix UA and arrange D, P, R, U, Y = 5! ways = 120 .

the next letter is D after A, so number of words starts with UDAP arranging $(R, U, Y)=3!$ ways $=6$

So, number of words start with UDAR and UDAU is same $=3!+3!=12$

 next is UDAY matches with pattern(UDAYPUR) 

number of words start with UDAYP arrang(RU) $=2!=2$ 

number of words start with UDAYPR is UDAYPRU $=1$

 final pattern UDAYPUR = 1

So, rank of word UDAYPUR is =

$$ 1440+120+6+12+1+1=1580 . $$

</details>

---

### Q12. (JEE MAIN 2026 · medium)

The largest value of $n$, for which $40^n$ divides $60!$, is

A. 14
B. 13
C. 11
D. 12

**Answer:** A

<details><summary>Solution</summary>

To find largest value of $n$ for which 60 ! is divisible by $40^n$

This means we need to find exponent of 40 in 60 !

$$ 40=2^3 \times 5 $$

Key Concept: formula for exponent of prime $p$ in $k!$ is given as $\left[\frac{k}{p}\right]+\left[\frac{k}{p^2}\right]+\left[\frac{k}{p^3}\right]+\ldots$ where [] is greatest integer function.

so, exponent of 2 in 60 !

$$ \begin{aligned} & {\left[\frac{60}{2}\right]+\left[\frac{60}{2^2}\right]+\left[\frac{60}{2^3}\right]+\left[\frac{60}{2^4}\right]+\left[\frac{60}{2^5}\right]+\left[\frac{60}{2^6}\right]+\ldots} \\ & 30+15+7+3+1=56-\text { (1) } \end{aligned} $$

exponent of 5 in 60 !

$$ \begin{aligned} & {\left[\frac{60}{5}\right]+\left[\frac{60}{5^2}\right]+\left[\frac{60}{5^3}\right]+\ldots} \\ & 12+2+0 \cdots=14-(2) \end{aligned} $$

Combining (1) and (2)

60 ! is divisible by $2^{56} \times 5^{14} \times N$, where $N$ is natural number.

60 ! is divisible by $4 \times\left(2^3\right)^{18} \times 5^{14} \times N$

60 ! is divisible by $4 \times\left(2^3\right)^4 \times\left(2^3\right)^{14} \times 5^{14} \times N$

$60!$ is divisible by $2^{14} \times 40^{14} \times N$

So largest value of $n$ is 14

</details>

---

### Q13. (JEE MAIN 2026 · easy)

The number of ways, in which 16 oranges can be distributed to four children such that each child gets at least one orange, is

A. 384
B. 403
C. 429
D. 455

**Answer:** D

<details><summary>Solution</summary>

To distribute 16 oranges to 4 children such that each child gets atleast one orange. 

First distribute one orange to each child so that each child get atleast one. 

Now, distribute remaining ( $\mathrm{n}=12$ ) oranges to ( $\mathrm{r}=4$ ) children using beggar's method $={ }^{n+r-1} C_{r-1}$

$$ \begin{aligned} & ={ }^{12+4-1} C_{4-1}={ }^{15} C_3 \\\\ & =\frac{15 \times 14 \times 13}{3 \times 2 \times 1}=5 \times 7 \times 13=455 \end{aligned} $$

</details>

---

### Q14. (JEE MAIN 2026 · easy)

The largest $n \in \mathbb{N}$, for which $7^n$ divides $101!$, is :

A. 18
B. 15
C. 19
D. 16

**Answer:** D

<details><summary>Solution</summary>

$$ \text { Exponent of } 7 \text { in } 101!=\left[\frac{101}{7}\right]+\left[\frac{101}{7^2}\right]+\ldots . . \text { (Where [.] is G.I.F.) }=14+12=16 $$

</details>

---

### Q15. (JEE MAIN 2026 · medium)

The number of strictly increasing functions $f$ from the set $\{1,2,3,4,5,6\}$ to the set $\{1,2,3, \ldots ., 9\}$ such that $f(i) \neq i$ for $1 \leq i \leq 6$, is equal to :

A. 21
B. 28
C. 27
D. 22

**Answer:** B

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1mm0qlshu/36e4d64b-dcdb-42a0-9b4d-87deb2960d57/354be620-1192-11f1-991d-6b24cf51586e/file-jaoe38c1mm0qlshv.png)

Case (i) If $f(1)=2$ then ${ }^7 C_5$ functions

Case (ii) $f(1)=3$ then ${ }^6 C_5$

Case (iii) $f(1)=4$ then ${ }^5 C_5$

$$ \Rightarrow 21+6+1=28 $$

</details>

---

### Q16. (JEE MAIN 2026 · medium)

Two players A and B play a series of games of badminton. The player, who wins 5 games first, wins the series. Assuming that no game ends in a draw, the number of ways, in which player A wins the series is $\_\_\_\_$ .


**Answer:** 126

<details><summary>Solution</summary>

For player A to win the series, A must win the $5^\text{th}$ game before B does.

So, when the series ends:

- A has won exactly $5$ games.

- B can have won $0,1,2,3,$ or $4$ games.

Now count each case.

Case 1: B wins $0$ games

Then the sequence is only

$$ AAAAA $$

Number of ways $= 1$

Case 2: B wins $1$ game

The series has $6$ games, and the last game must be won by A.

So in the first $5$ games, A must win $4$ games and B must win $1$ game.

Number of ways

$$ \binom{5}{1} = 5 $$

Case 3: B wins $2$ games

The series has $7$ games, and the last game must be won by A.

So in the first $6$ games, A must win $4$ games and B must win $2$ games.

Number of ways

$$ \binom{6}{2} = 15 $$

Case 4: B wins $3$ games

The series has $8$ games, and the last game must be won by A.

So in the first $7$ games, A must win $4$ games and B must win $3$ games.

Number of ways

$$ \binom{7}{3} = 35 $$

Case 5: B wins $4$ games

The series has $9$ games, and the last game must be won by A.

So in the first $8$ games, A must win $4$ games and B must win $4$ games.

Number of ways

$$ \binom{8}{4} = 70 $$

Total number of ways

$$ 1 + 5 + 15 + 35 + 70 = 126 $$

Hence, the number of ways in which player A wins the series is

$$ \boxed{126} $$

</details>

---

### Q17. (JEE MAIN 2026 · medium)

Three persons enter in a lift at the ground floor. The lift will go up to 10^{th} floor. The number of ways, in which the three persons can exit the lift at three different floors, if the lift does not stop at first, second and third floors, is equal to ________.


**Answer:** 210

<details><summary>Solution</summary>

Given:

- The lift goes up to the $10^{\text {th }}$ floor.

- The lift does not stop at $1^{\text {st }}, 2^{\text {nd }}, 3^{\text {rd }}$ floors.

- So, the persons can get down only at the remaining floors.

$$ 4,5,6,7,8,9,10 \Rightarrow 7 \text { floors } $$

- Now, all three persons must exit at three different floors (no two can get down at the same floor).

- Also, the three persons are distinct, so who gets down where matters.

First, choose which 3 floors (out of 7) will be used:

$$ { }^7 C_3=\frac{7 \cdot 6 \cdot 5}{{3} \cdot 2 \cdot 1}=35 $$

Next, assign (arrange) the 3 distinct persons to these 3 chosen floors:

Number of arrangements of 3 persons:

$$ 3!=6 $$

So, total number of ways:

$$ \text { Total ways }={ }^7 C_3 \times 3!=35 \times 6=210 $$

</details>

---

### Q18. (JEE MAIN 2026 · medium)

The number of numbers greater than 5000 , less than 9000 and divisible by 3 , that can be formed using the digits $0,1,2,5,9$, if the repetition of the digits is allowed, is $\_\_\_\_$


**Answer:** 42

<details><summary>Solution</summary>

To find numbers of number greater than 5000 and less than 9000 so number will start with 5 or 9 of the form 5 abc and $a, b, c \in\{0,1,2,5,9\}$ also the number is divisible by 3 .

This means $5+\mathrm{a}+\mathrm{b}+\mathrm{c}$ is divisible by 3

so the sum $\mathrm{a}+\mathrm{b}+\mathrm{c}$ is of the type $3 \mathrm{n}+1$.

unit place c determined by the sum of previous 3 places.

rem(a $+b)=$ remainder of $a+b$

  

    rem(a+b)

    combination (a,b)

    value of c

    total = combination (a, b) × c(choice)

  

  

    0

    

      (0, 0), (0, 9), (9, 0), (9, 9), (1, 2), (2, 1), (5, 1), (1, 5)

    

    1

    8 × 1 = 8

  

  

    1

    

      (0, 1), (9, 1), (1, 0), (1, 9), (2, 2), (2, 5), (5, 2), (5, 5)

    

    0, 9

    8 × 2 = 16

  

  

    2

    

      (0, 2), (0, 5), (9, 2), (9, 5), (2, 0), (2, 9), (5, 0), (5, 9), (1, 1)

    

    2, 5

    9 × 2 = 18

  

Total = $$8+16+18=42$$

</details>

---

### Q19. (JEE MAIN 2026 · medium)

Let S denote the set of 4-digit numbers $a b c d$ such that $a>b>c>d$ and P denote the set of 5 -digit numbers having product of its digits equal to 20 . Then $n(\mathrm{~S})+n(\mathrm{P})$ is equal to $\_\_\_\_$


**Answer:** 260

<details><summary>Solution</summary>

for set $S$ : 4-digit numbers $a b c d$ with $a>b>c>d$

digits are chosen from $\{0,1,2, \ldots, 9\}$

since order is strictly fixed, any 4 distinct digits chosen will form exactly one such number. number of ways to choose 4 digits from 10 is ${ }^{10} C_4$

$$ n(S)=\frac{10 \times 9 \times 8 \times 7}{4 \times 3 \times 2 \times 1}=210 $$

for set $P$ : 5-digit numbers with product of digits $=20$

possible sets of digits (using digits 1-9):

case 1: $\{5,4,1,1,1\}$

number of arrangements $=\frac{5!}{3!}=20$

case 2: $\{5,2,2,1,1\}$

number of arrangements $=\frac{5!}{2!2!}=30$

$$ n(P)=20+30=50 $$

calculating final value.

$$ n(S)+n(P)=210+50=260 $$

the value of $n(S)+n(P)$ is 260 .

</details>

---

### Q20. (JEE MAIN 2026 · medium)

The number of 4 -letter words, with or without meaning, which can be formed using the letters PQRPQRSTUVP, is $\_\_\_\_$ .


**Answer:** 1422

<details><summary>Solution</summary>

Letter frequency

$$ \mathrm{P}: 3 $$

$\mathrm{R}, \mathrm{Q}: 2$

$S, T, U, V: 1$

4 letter words can be of type

$\Rightarrow \mathrm{ABCD}$ or $\mathrm{AABC}, \mathrm{AABB}, \mathrm{AAAB}$

$$ \begin{aligned} & \Rightarrow{ }^7 C_4 \cdot 4!+\left({ }^3 C_1\right) \cdot{ }^6 C_2 \cdot \frac{4!}{2!}+{ }^3 C_2 \cdot \frac{4!}{2!1!}+\left({ }^1 C_1\right) \cdot{ }^6 C_1 \cdot \frac{4!}{3!} \\ & =1422 \end{aligned} $$

</details>

---

### Q21. (JEE MAIN 2026 · hard)

Let ABC be a triangle. Consider four points $\mathrm{p}_1, \mathrm{p}_2, \mathrm{p}_3, \mathrm{p}_4$ on the side AB , five points $p_5, p_6, p_7, p_8, p_9$ on the side $B C$, and four points $p_{10}, p_{11}, p_{12}, p_{13}$ on the side AC . None of these points is a vertex of the triangle ABC . Then the total number of pentagons, that can be formed by taking all the vertices from the points $p_1, p_2, \ldots, p_{13}$, is $\_\_\_\_$


**Answer:** 660

<details><summary>Solution</summary>

$$ { }^4 C_2 \cdot{ }^5 C_2 \cdot{ }^4 C_1+{ }^4 C_2 \cdot{ }^5 C_2 \cdot{ }^4 C_1+{ }^4 C_2 \cdot{ }^4 C_2 \cdot{ }^5 C_1=240+240+180=660 $$

</details>

---

### Q22. (JEE MAIN 2026 · medium)

Let $S=\{(m, n): m, n \in\{1,2,3, \ldots . ., 50\}\}$. If the number of elements $(m, n)$ in $S$ such that $6^m+9^n$ is a multiple of 5 is $p$ and the number of elements ( $m, n$ ) in $S$ such that $m+n$ is a square of a prime number is q , then $\mathrm{p}+\mathrm{q}$ is equal to $\_\_\_\_$ .


**Answer:** 1333

<details><summary>Solution</summary>

$$ \begin{aligned} & 5 \mid 6^m+9^n \\ & \Rightarrow 5 \mid 1^m+(-1)^n \end{aligned} $$

$\Rightarrow \quad m$ and $n$ has to be opposite parity.

$$ { }^2 C_1 \times{ }^{25} C_1 \cdot{ }^{25} C_1=625 \times 2=1250 $$

For, $m+n=K^2$ for some prime $K$.

$$ \begin{aligned} & m+n \in\{2,3, \ldots, 100\} \\ & m+n=4,9,25,49 \end{aligned} $$

$m+n=4 \Rightarrow 3$ pairs

$m+n=9 \Rightarrow 8$ pairs

$m+n=25 \Rightarrow 24$ pairs

$m+n=49 \Rightarrow 48$ pairs

$\Rightarrow 83$ pairs

$\Rightarrow 1333$

</details>

---

### Q23. (JEE ADVANCED 2026 · medium)

Let $S = \{1, 2, 3, \ldots, 10\}$. Consider the set

 $X = \{R : R \text{ is an equivalence relation on the set } S \text{ such that } R \text{ has exactly 42 elements}\}$.

 Then the number of elements in $X$ is ____________.


**Answer:** 2520

<details><summary>Solution</summary>

An **equivalence relation** divides the given set into disjoint groups, called **equivalence classes**. Together, these classes form a complete **partition** of the set.

Here, the set is $ S = \{1, 2, 3, \ldots, 10\} $. So, we must divide it into parts (subsets) such that the total number of elements across all parts is 10.

For an equivalence relation, if one class has $ n_i $ elements, then all possible ordered pairs inside this class are related. Hence, it contributes $ n_i^2 $ related pairs to the relation.

Because the total number of related pairs is given as 42, we need to find positive integers $ n_1, n_2, \ldots, n_k $ satisfying both:

$$ n_1 + n_2 + \ldots + n_k = 10 $$

and

$$ n_1^2 + n_2^2 + \ldots + n_k^2 = 42 $$

Now, we search for combinations of squares that add up to 42, while the corresponding numbers add up to 10.

Possible combinations are:

$$ 42 = 36 + 4 + 1 + 1 \ \Rightarrow \ \{6, 2, 1, 1\} $$

$$ 42 = 25 + 16 + 1 \ \Rightarrow \ \{5, 4, 1\} $$

Hence, the partitions can be $ \{6, 2, 1, 1\} $ and $ \{5, 4, 1\} $.

Case 1: Partition {5, 4, 1}

First choose 5 elements out of 10 for one class, then choose 4 out of the remaining 5 for the next class, and the last one forms a single-element class. The number of ways is:

$$ {^{10}C_5} \times {^{5}C_4} \times {^{1}C_1} = 1260 $$

Case 2: Partition {6, 2, 1, 1}

First choose 6 elements out of 10, then 2 from the remaining 4, and the last two each become single-element classes. Since the two single-element groups are identical, we divide by 2! to adjust for overcounting. So the number of ways is:

$$ {^{10}C_6} \times {^{4}C_2} \times \frac{{^{2}C_1 \times ^{1}C_1}}{2} = 1260 $$

Therefore, the total number of such equivalence relations is the sum of both cases:

$$ 1260 + 1260 = 2520 $$

</details>

---

### Q24. (JEE ADVANCED 2026 · medium)

The number of ways to distribute **10** identical red pens and **14** identical blue pens among four persons such that each person gets **6** pens, is ______________.


**Answer:** 206

<details><summary>Solution</summary>

We have to distribute 10 identical red pens and 14 identical blue pens among four persons so that each person gets 6 pens in total.

For every possible way of giving out the red pens, the blue pens will automatically be distributed, because the total number of pens each person receives is fixed at 6. Hence, we only need to count the number of ways to distribute the red pens.

Let the number of red pens received by the four persons be $ x_1, x_2, x_3, x_4 $. Then,

$$ x_1 + x_2 + x_3 + x_4 = 10 $$

and since each person can receive a maximum of 6 pens, $ 0 \leq x_i \leq 6 $.

The number of non-negative integer solutions to the equation $ x_1+x_2+x_3+x_4=10 $ with $ x_i \le 6 $ can be obtained by finding the coefficient of $ x^{10} $ in the expansion of $ (1+x+x^2+\ldots+x^6)^4 $.

We know that:

$$ (1+x+x^2+\ldots+x^6) = \frac{1-x^7}{1-x} $$

Therefore,

$$ (1+x+x^2+\ldots+x^6)^4 = \left( \frac{1-x^7}{1-x} \right)^4 = (1-x^7)^4(1-x)^{-4} $$

Now, we need the coefficient of $ x^{10} $ in this expansion. Expanding $ (1-x^7)^4 $, we get:

$$ (1-x^7)^4 = 1 - 4x^7 + \ldots $$

Thus, the required coefficient of $ x^{10} $ is:

$$ \text{Coeff. of } x^{10} \text{ in } (1-x)^{-4} - 4 \times \text{Coeff. of } x^{3} \text{ in } (1-x)^{-4} $$

We know that the coefficient of $ x^r $ in $ (1-x)^{-n} $ is $ {^{n+r-1}C_{r}} $. Hence,

$$ {^{13}C_3} - 4 \times {^{6}C_3} = 286 - 80 = 206 $$

**Therefore, the total number of ways = 206.**

</details>

---

### Q25. (JEE MAIN 2025 · medium)

There are 12 points in a plane, no three of which are in the same straight line, except 5 points which are collinear. Then the total number of triangles that can be formed with the vertices at any three of these 12 points is

A. 230
B. 210
C. 200
D. 220

**Answer:** B

<details><summary>Solution</summary>

To count the number of distinct triangles:

**Start with all possible triples of points.**  

From 12 points, the number of ways to choose any 3 is  

$      \binom{12}{3}= \frac{12\cdot11\cdot10}{3\cdot2\cdot1}=220.    $

**Subtract the “invalid” triples that are collinear.**  

The only collinear sets of three points arise from the single line containing the 5 collinear points.  

Number of ways to pick 3 points from those 5 is  

$      \binom{5}{3}=10.    $

**Valid triangles = total triples − collinear triples.**  

$      220-10 = 210.    $

Hence, the total number of triangles that can be formed is **210**.

**Correct option: B**

</details>

---

### Q26. (JEE MAIN 2025 · easy)

From a group of 7 batsmen and 6 bowlers, 10 players are to be chosen for a team, which should include atleast 4 batsmen and atleast 4 bowlers. One batsmen and one bowler who are captain and vice-captain respectively of the team should be included. Then the total number of ways such a selection can be made, is

A. 145
B. 165
C. 155
D. 135

**Answer:** C

<details><summary>Solution</summary>

1 Captain, 1 vice-captain are already present

$\Rightarrow$ We need to select 8 players such that atleast 3 batsman and bowler must be there

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-c3ow{border-color:inherit;text-align:center;vertical-align:top}
.tg .tg-7btt{border-color:inherit;font-weight:bold;text-align:center;vertical-align:top}

  
    Batsman
    Bowler
    Number of ways
  

  
    3
    5
    ${ }^6 C_3 \cdot{ }^5 C_5=20$
  
  
    4
    4
    ${ }^6 C_4 \cdot{ }^5 C_4=75$
  
  
    5
    3
    ${ }^6 C_5 \cdot{ }^5 C_3=60$
  

Total = 155 ways

</details>

---

### Q27. (JEE MAIN 2025 · medium)

Line $L_1$ of slope 2 and line $L_2$ of slope $\frac{1}{2}$ intersect at the origin O . In the first quadrant, $\mathrm{P}_1$, $P_2, \ldots, P_{12}$ are 12 points on line $L_1$ and $Q_1, Q_2, \ldots, Q_9$ are 9 points on line $L_2$. Then the total number of triangles, that can be formed having vertices at three of the 22 points $\mathrm{O}, \mathrm{P}_1, \mathrm{P}_2, \ldots, \mathrm{P}_{12}$, $\mathrm{Q}_1, \mathrm{Q}_2, \ldots, \mathrm{Q}_9$, is:

A. 1026
B. 1188
C. 1134
D. 1080

**Answer:** C

<details><summary>Solution</summary>

Total triangles

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m9z7who1/ed7dc642-5f1d-4bd9-8749-2003282253ed/b02ebe10-2329-11f0-99e8-5f2c09d57200/file-jaoe38c1m9z7who2.png)

(2 points as $y=\frac{x}{2}, 1$ point on $y=\frac{x}{2}$)

$+2\left(\right.$ points and $y=\frac{x}{2}, 1$ point on $y=2 x$)

+(1 point on $y=2 x, 1)$ point on $y=\frac{x}{2}$ and origin)

$$={ }^9 C_2,{ }^{12} C_1+{ }^9 C_1{ }^{12} C_2+{ }^9 C_1 \cdot{ }^{12} C_1 \cdot{ }^1 C_1$$

$$=1134$$

</details>

---

### Q28. (JEE MAIN 2025 · hard)

The number of ways, in which the letters A, B, C, D, E can be placed in the 8 boxes of the figure below so that no row remains empty and at most one letter can be placed in a box, is :
![](https://app-content.cdn.examgoal.net/image/jaoe38c1m9fqcldi/0da0b840-26cf-40a4-ae72-98b877b46fcc/27544d60-1872-11f0-a7dd-51762233016a/file-jaoe38c1m9fqcldj.png)

A. 5880
B. 840
C. 960
D. 5760

**Answer:** D

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1mafcurcw/4dbe4cec-ca4f-4032-8eae-cf659f997b4d/98162000-2c09-11f0-bf88-ff84dceebac9/file-jaoe38c1mafcurcx.png)

Let $x, y, z$ be the number of box which are filled

$\Rightarrow 1 \leq x \leq 3,1 \leq y \leq 3,1 \leq z \leq 2$

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-baqh{text-align:center;vertical-align:top}
.tg .tg-0lax{text-align:left;vertical-align:top}

  
    $x$
    $y$
    $z$
    Number of ways
  

  
    3
    1
    1
    ${ }^3 \mathrm{C}_3 \cdot{ }^3 \mathrm{C}_1 \cdot{ }^2 \mathrm{C}_1=6$
  
  
    2
    2
    1
    ${ }^3 \mathrm{C}_2 \cdot{ }^3 \mathrm{C}_2 \cdot{ }^2 \mathrm{C}_1=18$
  
  
    1
    3
    1
    ${ }^3 \mathrm{C}_1 \cdot{ }^3 \mathrm{C}_3 \cdot{ }^2 \mathrm{C}_1=6$
  
  
    2
    1
    2
    ${ }^3 C_2 \cdot{ }^3 C_1 \cdot{ }^2 C_2=9$
  
  
    1
    2
    2
    ${ }^3 \mathrm{C}_1 \cdot{ }^3 \mathrm{C}_2 \cdot{ }^2 \mathrm{C}_2=9$
  

Total ways $=(48)$ to fill boxes

Now to arrange $a, b, c, d$ and $e$

Number of ways will be 48.5! = 5760

</details>

---

### Q29. (JEE MAIN 2025 · easy)

The number of sequences of ten terms, whose terms are either 0 or 1 or 2 , that contain exactly five 1 s and exactly three 2 s , is equal to :

A. 360
B. 2520
C. 1820
D. 45

**Answer:** B

<details><summary>Solution</summary>

To find the number of sequences of ten terms, each being either 0, 1, or 2, containing exactly five 1s and exactly three 2s, follow these steps:

**Determine the Remaining Terms**: Since there are 5 ones and 3 twos, you will need 2 zeros to fill the sequence (because $5 + 3 + 2 = 10$).

**Calculate the Number of Arrangements**: You have a total of 10 positions to fill with these numbers (5 ones, 3 twos, 2 zeros). The formula for calculating permutations of a multiset is:

$    \frac{10!}{5! \times 3! \times 2!}    $

Where:

$10!$ is the factorial of the total number of terms.

$5!$ is the factorial for the number of 1s.

$3!$ is the factorial for the number of 2s.

$2!$ is the factorial for the number of 0s.

**Result**: Simplifying the calculation gives:

$    \frac{10!}{5! \times 3! \times 2!} = 2520    $

Thus, there are 2520 possible sequences with the given conditions.

</details>

---

### Q30. (JEE MAIN 2025 · medium)

If all the words with or without meaning made using all the letters of the word "KANPUR" are arranged as in a dictionary, then the word at 440^{th} position in this arrangement is :

A. PRNAKU
B. PRKAUN
C. PRKANU
D. PRNAUK

**Answer:** B

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m71e4okj/d8333e76-2889-42f0-8bc5-5ef43e46faf8/f5eccb30-e8f6-11ef-b48b-c3f51ea93f48/file-jaoe38c1m71e4okk.png)

</details>

---

### Q31. (JEE MAIN 2025 · medium)

Let $ P $ be the set of seven digit numbers with sum of their digits equal to 11. If the numbers in $ P $ are formed by using the digits 1, 2 and 3 only, then the number of elements in the set $ P $ is :

A. 164
B. 158
C. 161
D. 173

**Answer:** C

<details><summary>Solution</summary>

(i) number of numbers created using

$$1111133=\frac{7!}{5!2!} \Rightarrow 21$$

(ii) number of numbers created using

$$1111223=\frac{7!}{4!2!} \Rightarrow 105$$

(iii) number of numbers created using

$$\begin{aligned}
& 1112222=\frac{7!}{4!3!} \Rightarrow 35 \\
& \text { Total }=161
\end{aligned}$$

</details>

---

### Q32. (JEE MAIN 2025 · medium)

Let ${ }^n C_{r-1}=28,{ }^n C_r=56$ and ${ }^n C_{r+1}=70$. Let $A(4 \operatorname{cost}, 4 \sin t), B(2 \sin t,-2 \cos t)$ and $C\left(3 r-n, r^2-n-1\right)$ be the vertices of a triangle $A B C$, where $t$ is a parameter. If $(3 x-1)^2+(3 y)^2$ $=\alpha$, is the locus of the centroid of triangle ABC , then $\alpha$ equals

A. 18
B. 8
C. 20
D. 6

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& { }^n C_{r-1}=28,{ }^n C_r=56 \\
& \frac{{ }^{\mathrm{n}} \mathrm{C}_{\mathrm{r}-1}}{{ }^{\mathrm{n}} \mathrm{C}_{\mathrm{r}}}=\frac{28}{56} \\
& \frac{\frac{n!}{(r-1)!(n-r+1)!}}{\frac{n!}{r!(n-r)!}}=\frac{1}{2} \\
& \frac{\mathrm{r}}{(\mathrm{n}-\mathrm{r}+1)}=\frac{1}{2} \\
& 3 \mathrm{r}=\mathrm{n}+1\quad\text{..... (i)}
\end{aligned}$$

$$\begin{aligned}
& \frac{{ }^n C_r}{{ }^n C_{r+1}}=\frac{56}{70} \\
& \frac{(r+1)}{(n-r)}=\frac{56}{70} \Rightarrow 9 r=4 n-5\quad\text{.... (ii)}
\end{aligned}$$

$$\begin{aligned}
& \text { By (i) & (ii) } \\
& \begin{array}{l}
(r=3),(n=8) \\
A(4 \cos t, 4 \sin t) \quad B(2 \sin t,-2 \cos t) C\left(3 r-n, r^2-n-1\right) \\
A(4 \cos t, 4 \sin t) \quad B(2 \sin t,-2 \operatorname{cost}) C(1,0) \\
(3 x-1)^2+(3 y)^2=(4 \operatorname{cost}+2 \sin t)^2+(4 \sin t-\operatorname{cost})^2 \\
(3 x-1)^2+(3 y)^2=20 \quad \therefore \text { option }(1)
\end{array}
\end{aligned}$$

</details>

---

### Q33. (JEE MAIN 2025 · medium)

The number of different 5 digit numbers greater than 50000 that can be formed using the digits 0 , $1,2,3,4,5,6,7$, such that the sum of their first and last digits should not be more than 8 , is

A. 5720
B. 5719
C. 4608
D. 4607

**Answer:** D

<details><summary>Solution</summary>

Case I $5{ }_{---} 0$

Case II $5{ }_{---} 1$

$$
\begin{array}{ll}
5 & 2 \\
5 & 3 \\
6 & 0 \\
6 & 1 \\
6 & 2 \\
7 & 0
\end{array}$$

Case IX $7{ }_{---} 1$

$9 \times(8 \times 8 \times 8)=4608$ but 50000 is not included, so total numbers $4608-1=4607$

</details>

---

### Q34. (JEE MAIN 2025 · medium)

Group A consists of 7 boys and 3 girls, while group B consists of 6 boys and 5 girls. The number of ways, 4 boys and 4 girls can be invited for a picnic if 5 of them must be from group $A$ and the remaining 3 from group $B$, is equal to :

A. 8925
B. 9100
C. 8575
D. 8750

**Answer:** A

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m7c21asa/a3efa841-34d8-481b-a497-aa3076bf21fd/497163a0-eed4-11ef-81d9-610d814056f7/file-jaoe38c1m7c21asb.png)

$$\begin{array}{ll}
\text { C-I } & (3 \mathrm{G} \& 2 \mathrm{~B}) \&(1 \mathrm{G} \& 2 \mathrm{~B}) \\
\text { C-II } & (2 \mathrm{G} \& 3 \mathrm{~B}) \&(2 \mathrm{G} \& 1 \mathrm{~B}) \\
\text { C-III } & (1 \mathrm{G} \& 4 \mathrm{~B}) \&(3 \mathrm{G} \& 0 \mathrm{~B})
\end{array}$$

$$\begin{aligned}
& \text { Total }=\text { C-I }+ \text { C-II }+ \text { C-III } \\
& ={ }^7 \mathrm{C}_2 \cdot{ }^3 \mathrm{C}_3 \cdot{ }^6 \mathrm{C}_2 \cdot{ }^5 \mathrm{C}_1+{ }^7 \mathrm{C}_3 \cdot{ }^3 \mathrm{C}_2 \cdot{ }^6 \mathrm{C}_1{ }^5 \mathrm{C}_2+{ }^7 \mathrm{C}_4 \cdot{ }^3 \mathrm{C}_1 \cdot{ }^6 \mathrm{C}_0 \cdot{ }^5 \mathrm{C}_3 \\
& =8925
\end{aligned}$$

</details>

---

### Q35. (JEE MAIN 2025 · medium)

The number of words, which can be formed using all the letters of the word "DAUGHTER", so that all the vowels never come together, is :

A. 34000
B. 37000
C. 35000
D. 36000

**Answer:** D

<details><summary>Solution</summary>

DAUGHTER

Total words $=8$ !

Total words in which vowels are together $=6!\times 3!$ words in which all vowels are not together

$$\begin{aligned}
& =8!-6!\times 3! \\
& =6![56-6] \\
& =720 \times 50 \\
& =36000
\end{aligned}$$

</details>

---

### Q36. (JEE MAIN 2025 · medium)

In a group of 3 girls and 4 boys, there are two boys $B_1$ and $B_2$. The number of ways, in which these girls and boys can stand in a queue such that all the girls stand together, all the boys stand together, but $B_1$ and $B_2$ are not adjacent to each other, is :

A. 120
B. 96
C. 72
D. 144

**Answer:** D

<details><summary>Solution</summary>

Let's break the problem down step by step:

There are two blocks because all girls must stand together and all boys must stand together. The two blocks can be arranged in:

$$2 \text{ ways} \quad \text{(i.e., girls first then boys, or boys first then girls).}$$

The girls can be arranged among themselves in:

$$3! = 6 \text{ ways.}$$

For the boys (4 in total), they must be arranged such that the specific boys $B_1$ and $B_2$ are not adjacent.

First, calculate the total number of arrangements of 4 boys:

$$4! = 24.$$

Next, count the arrangements where $B_1$ and $B_2$ are adjacent. Think of $B_1$ and $B_2$ as a single unit. This unit can be arranged in:

$$2! = 2 \text{ ways (since }B_1\text{ and }B_2\text{ can swap positions).}$$

Now, with this new unit, we have 3 units in total (the $B_1B_2$ unit and the other 2 boys), which can be arranged in:

$$3! = 6 \text{ ways.}$$

So, the number of arrangements where $B_1$ and $B_2$ are adjacent is:

$$2! \times 3! = 2 \times 6 = 12.$$

Therefore, the number of valid arrangements for the boys where $B_1$ and $B_2$ are not adjacent is:

$$24 - 12 = 12.$$

Finally, multiply all the factors together:

$$\text{Total ways} = 2 \times 6 \times 12 = 144.$$

Thus, the number of ways in which the girls and boys can stand in the queue under the given conditions is $$\boxed{144}.$$ 

This corresponds to Option D.

</details>

---

### Q37. (JEE MAIN 2025 · medium)

From all the English alphabets, five letters are chosen and are arranged in alphabetical order. The total number of ways, in which the middle letter is ' M ', is :

A. 6084
B. 5148
C. 14950
D. 4356

**Answer:** B

<details><summary>Solution</summary>

First, note that we are choosing **5 distinct letters** (in strictly increasing alphabetical order) such that the **middle (third) letter is ‘M’**. Symbolically, if we denote the chosen letters as:

$ L_1 we want $L_3 = \text{M}$. The English alphabet has 26 letters, and M is the $13^\text{th}$.

Step 1: Letters before M

The letters before M are $\{A, B, C, \ldots, L\}$.  

There are **12** letters here ($A$ through $L$).  

We need to pick **2** of these 12 letters to occupy $L_1$ and $L_2$.  

The number of ways to choose 2 letters out of 12 is ${ }^{12} \mathrm{C}_2$.

Step 2: Letters after M

The letters after M are $\{N, O, P, \ldots, Z\}$.  

There are **13** letters here ($N$ through $Z$).  

We need to pick **2** of these 13 letters to occupy $L_4$ and $L_5$.  

The number of ways to choose 2 letters out of 13 is ${ }^{13} \mathrm{C}_2$.

Step 3: Multiply the choices

Since these choices are independent (picking the two letters before M and two letters after M), the total number of ways is:

$ { }^{12} \mathrm{C}_2 \;\times\;{ }^{13} \mathrm{C}_2 $

Calculate each combination:

$ { }^{12} \mathrm{C}_2 = \frac{12 \times 11}{2} = 66,  \quad { }^{13} \mathrm{C}_2 = \frac{13 \times 12}{2} = 78. $

So,

$ { }^{12} \mathrm{C}_2 \times { }^{13} \mathrm{C}_2 = 66 \times 78 = 5148. $

**Answer: 5148** (Option B)

</details>

---

### Q38. (JEE MAIN 2025 · medium)

Let m and $\mathrm{n},(\mathrm{m}<\mathrm{n})$, be two 2-digit numbers. Then the total numbers of pairs $(\mathrm{m}, \mathrm{n})$, such that $\operatorname{gcd}(m, n)=6$, is __________ .


**Answer:** 64

<details><summary>Solution</summary>

$$\begin{aligned}
& m=6 a, n=6 b \\
& \text { So } \operatorname{gcd}(m, n)=6 \Rightarrow \operatorname{gcd}(a, b)=1 \\
& m=6 a \geq 10 \Rightarrow a \geq\left[\frac{10}{6}\right]=2 \\
& m=6 a \leq 99 \Rightarrow a \leq\left[\frac{99}{6}\right]=16
\end{aligned}$$

So $a, b \in\{2,3, \ldots, 16\}$, and we count how many coprime pairs $(a, b)$ with $a$$\begin{aligned}
& a=2 \Rightarrow b=3,5,7,9,11,13,15 \Rightarrow 7 \\
& a=3 \Rightarrow \mathrm{~b}=4,5,7,8,10,11,13,14,16 \Rightarrow 9 \\
& a=4 \Rightarrow b=5,7,9,11,13,15 \Rightarrow 6 \\
& a=5 \Rightarrow \mathrm{~b}=6,7,8,9,11,12,13,14,16 \Rightarrow 9 \\
& a=6 \Rightarrow \mathrm{~b}=7,11,13 \Rightarrow 3 \\
& a=7 \Rightarrow b=8,9,10,11,12,13,15,16 \Rightarrow 8 \\
& a=8 \Rightarrow \mathrm{~b}=9,11,13,15 \Rightarrow 4 \\
& a=9 \Rightarrow \mathrm{~b}=10,11,13,14,16 \Rightarrow 5 \\
& a=10 \Rightarrow b=11,13 \Rightarrow 2 \\
& a=11 \Rightarrow b=12,13,14,15,16 \Rightarrow 5 \\
& a=12 \Rightarrow b=13,17 \times \rightarrow \text { only } 13 \text { is valid } \Rightarrow 1 \\
& a=13 \Rightarrow b=14,15,16 \Rightarrow 3 \\
& a=14 \Rightarrow b=15, \Rightarrow 1 \\
& a=15 \Rightarrow b=16 \Rightarrow 1
\end{aligned}$$

$\begin{aligned} & \text { Total }=7+9+6+9+3+8+4+5+2+5+1 \\ & +3+1+1=64\end{aligned}$

</details>

---

### Q39. (JEE MAIN 2025 · medium)

All five letter words are made using all the letters A, B, C, D, E and arranged as in an English dictionary with serial numbers. Let the word at serial number $n$ be denoted by $\mathrm{W}_{\mathrm{n}}$. Let the probability $\mathrm{P}\left(\mathrm{W}_{\mathrm{n}}\right)$ of choosing the word $\mathrm{W}_{\mathrm{n}}$ satisfy $\mathrm{P}\left(\mathrm{W}_{\mathrm{n}}\right)=2 \mathrm{P}\left(\mathrm{W}_{\mathrm{n}-1}\right), \mathrm{n}>1$.

If $\mathrm{P}(\mathrm{CDBEA})=\frac{2^\alpha}{2^\beta-1}, \alpha, \beta \in \mathbb{N}$, then $\alpha+\beta$ is equal to :____________


**Answer:** 183

<details><summary>Solution</summary>

Firstly, by this rule, we note:

$ P(W_1) = p $

$ P(W_2) = 2p $

$ P(W_3) = 4p $

…

$ P(W_n) = 2^{n-1}p $

To find the initial probability $ p $, consider the total probability must sum to 1 across all 120 possible words (since $ 5! = 120 $):

$ \sum_{n=1}^{120} P(W_n) = 1 $

This is a geometric series sum where:

$ p(1 + 2 + 2^2 + \ldots + 2^{119}) = 1 $

Since the series sum $ 1 + 2 + 2^2 + \ldots + 2^{119} $ is equal to $ 2^{120} - 1 $, we have:

$ p(2^{120} - 1) = 1 \Rightarrow p = \frac{1}{2^{120} - 1} $

Thus, the probability for the $ n $-th word is:

$ P(W_n) = \frac{2^{n-1}}{2^{120} - 1} \quad \text{(i)} $

Next, determine the position of "CDBEA". Starting from the first letter:

**Words beginning with 'A':** $ 4! = 24 $

**Words beginning with 'B':** $ 4! = 24 $

**Words beginning with 'C':**

**CA***: $ 3! = 6 $

**CB***: $ 3! = 6 $

**CDA**$ **: 2! = 2 $

**CDBA***: $ 1! = 1 $

Summing these, the position of "CDBEA" is the 64th word.

Substitute into equation (i):

$ P(\text{CDBEA}) = P(W_{64}) = \frac{2^{63}}{2^{120} - 1} $

Given $ P(\text{CDBEA}) = \frac{2^\alpha}{2^\beta - 1} $, we find:

$ \alpha = 63 $

$ \beta = 120 $

Thus, the sum $ \alpha + \beta = 63 + 120 = 183 $.

</details>

---

### Q40. (JEE MAIN 2025 · medium)

If the number of seven-digit numbers, such that the sum of their digits is even, is $m \cdot n \cdot 10^n ; m, n \in\{1,2,3, \ldots, 9\}$, then $m+n$ is equal to__________


**Answer:** 14

<details><summary>Solution</summary>

When numbers are uniformly distributed, half of them have even digit sums and half have odd digits sums.

Number of 7-digit numbers with even digit sum =

$$\frac{1}{2} \cdot 9 \cdot 10^6=4.5 \cdot 10^6$$

Note that $9 \cdot 5 \cdot 10^5=4.5 \cdot 10^6$

$$m+n=9+5=14$$

</details>

---

### Q41. (JEE MAIN 2025 · hard)

The number of 6-letter words, with or without meaning, that can be formed using the letters of the word MATHS such that any letter that appears in the word must appear at least twice, is _________.


**Answer:** 1405

<details><summary>Solution</summary>

(i) Single letter is used, then no. of words $=5$

(ii) Two distinct letters are used, then no. of words

$${ }^5 \mathrm{C}_2 \times\left(\frac{6!}{2!4!} \times 2+\frac{6!}{3!3!}\right)=10(30+20)=500$$

(iii) Three distinct letters are used, then no. of words

$${ }^5 \mathrm{C}_3 \times \frac{6!}{2!2!2!}=900$$

Total no. of words $=1405$

</details>

---

### Q42. (JEE MAIN 2025 · medium)

The number of natural numbers, between 212 and 999, such that the sum of their digits is 15, is _______.


**Answer:** 64

<details><summary>Solution</summary>

$$\begin{array}{|c|c|c|}
\hline \mathrm{x} & \mathrm{y} & \mathrm{z} \\
\hline
\end{array}$$

Let $\mathrm{x}=2 \Rightarrow \mathrm{y}+\mathrm{z}=13$

$(4,9),(5,8),(6,7),(7,6),(8,5),(9,4), \rightarrow 6$

Let $x=3 \rightarrow y+z=12$

$(3,9),(4,8), \ldots \ldots . .,(9,3) \rightarrow 7$

Let $x=4 \rightarrow y+z=11$

$(2,9),(3,8), \ldots \ldots \ldots,(9,1) \rightarrow 9$

Let $x=5 \rightarrow y+z=10$

$(1,9),(2,8), \ldots \ldots . .,(9,1) \rightarrow 10$

Let $x=6 \rightarrow y+z=9$

$(0,9),(1,8), \ldots \ldots . .,(9,0) \rightarrow 9$

Let $\mathrm{x}=7 \rightarrow \mathrm{y}+\mathrm{z}=8$

$(0,9),(1,7), \ldots \ldots . .,(8,0) \rightarrow 9$

Let $x=8 \rightarrow y+z=7$

$(0,7),(1,6), \ldots \ldots . .,(7,0) \rightarrow 8$

Let $x=9 \rightarrow y+z=6$

$(0,6),(1,5), \ldots \ldots \ldots,(6,0) \rightarrow 7$

Total $=6=7+8+9+10+9+8+7=64$

</details>

---

### Q43. (JEE MAIN 2025 · medium)

Number of functions $f:\{1,2, \ldots, 100\} \rightarrow\{0,1\}$, that assign 1 to exactly one of the positive integers less than or equal to 98 , is equal to ________.


**Answer:** 392

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m7c3h3l7/68a4e89c-2516-4db1-a774-3618a00dba25/e9f583b0-eed9-11ef-81d9-610d814056f7/file-jaoe38c1m7c3h3l8.png)

392 Ans.

</details>

---

### Q44. (JEE MAIN 2025 · easy)

The number of 3 -digit numbers, that are divisible by 2 and 3 , but not divisible by 4 and 9 , is _________.


**Answer:** 125

<details><summary>Solution</summary>

No, of 3 digits $=999-99=900$

No. of 3 digit numbers divisible by 2 & 3 i.e. by 6

$$\frac{900}{6}=150$$

No. of 3 digit numbers divisible by 4 & 9 i.e. by 36

$$\frac{900}{36}=25$$

$\therefore$ No of 3 digit numbers divisible by $2 \& 3$ but not by $4 \& 9$

$$150-25=125$$

</details>

---

### Q45. (JEE MAIN 2025 · medium)

The number of ways, 5 boys and 4 girls can sit in a row so that either all the boys sit together or no two boys sit together, is ________.


**Answer:** 17280

<details><summary>Solution</summary>

A : number of ways that all boys sit together $=5!\times 5!$

B : number of ways if no 2 boys

sit together $=4!\times 5!$

$\mathrm{A} \cap \mathrm{B}=\phi$

Required no. of ways $=5!\times 5!+4!\times 5!=17280$

</details>

---

### Q46. (JEE ADVANCED 2025 · medium)

Let the set of all relations $R$ on the set $\{a, b, c, d, e, f\}$, such that $R$ is reflexive and symmetric, and $R$ contains exactly $10$ elements, be denoted by $\mathcal{S}$.

Then the number of elements in $\mathcal{S}$ is ________________.


**Answer:** 105

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1mfqo4lx9/66f33394-e448-4a2c-828f-552f7f6d65c7/627023c0-953f-11f0-b466-cf7cd36ec50c/file-jaoe38c1mfqo4lxa.png)
**Problem restated:** Let $R$ be a relation on $X = \{a,b,c,d,e,f\}$.  

We want $R$ to be reflexive and symmetric, and contain exactly 10 elements.  

Let $\mathcal{S} = \{R : R \text{ satisfies this}\}$. Find $|\mathcal{S}|$.

Step 1. Size of the universe

$|X| = 6$.  

So $X \times X$ has $36$ ordered pairs.

Step 2. Reflexivity

Reflexive means we must include all $(x,x)$ pairs.  

So there are 6 forced elements.

So any reflexive relation on $X$ automatically contains:

$ \{(a,a),(b,b),(c,c),(d,d),(e,e),(f,f)\}. $

So our reflexive relation starts with 6 elements.

Step 3. Symmetry

For off-diagonal elements:  

If we include $(x,y)$ (for $x \neq y$), we must also include $(y,x)$.  

So these off-diagonal pairs come in symmetric pairs (each of size 2).

There are $\binom{6}{2} = 15$ distinct unordered pairs $\{x,y\}$, each would correspond to either including both $(x,y)$ and $(y,x)$, or excluding both. So think of them as independent choices.

Step 4. Required size

Total size should be 10.

We already have 6 diagonal pairs.  

So we need 4 more pairs.  

But each symmetric pair contributes 2 elements.  

So to get 4 additional, we must include exactly 2 symmetric pairs.

Step 5. Counting

Number of unordered pairs = 15.  

We must choose 2 of them to include.

So total = $\binom{15}{2} = 105$.

Final Answer:

$ |\mathcal{S}| = \boxed{105} $

</details>

---

### Q47. (JEE ADVANCED 2025 · hard)

Let $S$ be the set of all seven-digit numbers that can be formed using the digits $0, 1$ and $2$. For example, $2210222$ is in $S$, but $0210222$ is **NOT** in $S$.

Then the number of elements $x$ in $S$ such that at least one of the digits $0$ and $1$ appears exactly twice in $x$, is equal to ____________.


**Answer:** 762

---

### Q48. (JEE MAIN 2024 · medium)

The number of ways five alphabets can be chosen from the alphabets of the word MATHEMATICS, where the chosen alphabets are not necessarily distinct, is equal to:

A. 179
B. 177
C. 175
D. 181

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& 2 M \\
& 2 A \\
& 2 T \\
& H, E, I, C, S
\end{aligned}$$

Case-I

2 Alike 2 Alike 1 Diff

$${ }^3 C_2 \times{ }^6 C_1=18$$

Case-II

2 Alike + 3 Diff

$${ }^3 C_1 \times{ }^7 C_3=105$$

Case-III

All different

$${ }^8 C_5=56$$

Total ways $$=179$$

</details>

---

### Q49. (JEE MAIN 2024 · medium)

Let $$[t]$$ be the greatest integer less than or equal to $$t$$. Let $$A$$ be the set of all prime factors of 2310 and $$f: A \rightarrow \mathbb{Z}$$ be the function $$f(x)=\left[\log _2\left(x^2+\left[\frac{x^3}{5}\right]\right)\right]$$. The number of one-to-one functions from $$A$$ to the range of $$f$$ is

A. 20
B. 120
C. 25
D. 24

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& A=\{2,3,5,7,11\} \\
& f(x)=\left[\log _2\left(x^2+\left[\frac{x^3}{5}\right]\right)\right] \\
& \text { Ranges } f(x)=\{2,3,5,6,8\}
\end{aligned}$$

$$\text { Number of one-one } A \rightarrow R_f$$

![](https://app-content.cdn.examgoal.net/image/1lw8oycbm/cc620a6d-aa22-48e0-ad06-9f4595901b72/65685c20-1334-11ef-9f8d-838c388c326d/file-1lw8oycbn.png)

$$5 \times 4 \times 3 \times 2 \times 1=120$$

</details>

---

### Q50. (JEE MAIN 2024 · medium)

If all the words with or without meaning made using all the letters of the word "NAGPUR" are arranged as in a dictionary, then the word at $$315^{\text {th }}$$ position in this arrangement is :

A. NRAPUG
B. NRAGUP
C. NRAPGU
D. NRAGPU

**Answer:** C

<details><summary>Solution</summary>

NAGPUR

Word at $$315^{\text {th }}$$ position

$$\begin{aligned}
& \text { A...... }=5!=120 \\
& \text { G....... }=5!=120 \\
& \text { NA..... }=4!=24 \\
& \text { NG..... }=4!=24 \\
& \text { NP..... }=4!=24
\end{aligned}$$

..... Till 312 words

$$313^{\text {th }} \text { word }=\text { NRAGPU }$$

$$314^{\text {th }}$$ word $$=$$ $$\mathrm{NRAGUP}$$

$$315^{\text {th }} \text { word }=\text { NRAPGU }$$

</details>

---

### Q51. (JEE MAIN 2024 · medium)

Let $$0 \leq r \leq n$$. If $${ }^{n+1} C_{r+1}:{ }^n C_r:{ }^{n-1} C_{r-1}=55: 35: 21$$, then $$2 n+5 r$$ is equal to :

A. 62
B. 60
C. 55
D. 50

**Answer:** D

<details><summary>Solution</summary>

Given $0 \leq r \leq n$. If $\binom{n+1}{r+1} : \binom{n}{r} : \binom{n-1}{r-1} = 55 : 35 : 21$, then we are to determine the value of $2n + 5r$.

Step-by-Step Solution:

- Write the given proportions involving binomial coefficients:

$    \frac{n+1}{r+1} \times \binom{n}{r} : \binom{n}{r} : \frac{r}{n} \times \binom{n}{r} = 55 : 35 : 21    $

- Simplify the proportions:

$    \frac{n+1}{r+1} = \frac{55}{35} \quad \text{and} \quad \frac{n}{r} = \frac{35}{21}    $

- From the simplified ratios, we establish the following two equations:

$    \frac{n+1}{r+1} = \frac{11}{7} \quad \Rightarrow \quad 7(n+1) = 11(r+1) \quad \Rightarrow \quad 7n - 11r = 4 \quad \text{.... (1)}    $

$    \frac{n}{r} = \frac{5}{3} \quad \Rightarrow \quad 3n = 5r \quad \Rightarrow \quad 3n - 5r = 0 \quad \text{.... (2)}    $

- Solve equations (1) and (2) simultaneously:

- From equation (2), solve for $n$:

$      3n = 5r \quad \Rightarrow \quad n = \frac{5r}{3}      $

- Substitute $n$ into equation (1):

$      7 \left(\frac{5r}{3}\right) - 11r = 4 \quad \Rightarrow \quad \frac{35r}{3} - 11r = 4      $

$      \frac{35r - 33r}{3} = 4 \quad \Rightarrow \quad \frac{2r}{3} = 4 \quad \Rightarrow \quad 2r = 12 \quad \Rightarrow \quad r = 6      $

- Substituting $r$ back to find $n$:

$      n = \frac{5 \times 6}{3} = 10      $

- Compute $2n + 5r$:

$    2n + 5r = 2 \times 10 + 5 \times 6 = 20 + 30 = 50    $

Thus, the value of $2n + 5r$ is 50.

</details>

---

### Q52. (JEE MAIN 2024 · medium)

The number of triangles whose vertices are at the vertices of a regular octagon but none of whose sides is a side of the octagon is

A. 56
B. 16
C. 24
D. 48

**Answer:** B

<details><summary>Solution</summary>

To solve this problem, we need to determine the number of triangles formed by the vertices of a regular octagon such that none of the sides of the triangle is also a side of the octagon.

Let's start by counting the total number of triangles that can be formed using the 8 vertices of the octagon. The number of ways to choose 3 vertices out of 8 is given by the combination formula:

$$ \binom{8}{3} = \frac{8!}{3!(8-3)!} = \frac{8 \times 7 \times 6}{3 \times 2 \times 1} = 56 $$

Next, we need to exclude those triangles that have at least one side coinciding with a side of the octagon. Let's analyze how many such invalid triangles there can be.

Consider each side of the octagon. For any given side, there are exactly 5 other vertices remaining (since we must exclude the two vertices that form the current side). Out of these 5 vertices, we can choose any 1 to form a triangle that has one side common with the octagon. Hence, for each side of the octagon, there are 5 such triangles.

Since the octagon has 8 sides, the total number of triangles that have at least one side as a side of the octagon is:

$$ 8 \times 5 = 40 $$

Therefore, the number of triangles whose sides do not coincide with any sides of the octagon is:

$$ 56 - 40 = 16 $$

So, the correct answer is:

**Option B: 16**

</details>

---

### Q53. (JEE MAIN 2024 · medium)

Let the set $$S=\{2,4,8,16, \ldots, 512\}$$ be partitioned into 3 sets $$A, B, C$$ with equal number of elements such that $$\mathrm{A} \cup \mathrm{B} \cup \mathrm{C}=\mathrm{S}$$ and $$\mathrm{A} \cap \mathrm{B}=\mathrm{B} \cap \mathrm{C}=\mathrm{A} \cap \mathrm{C}=\phi$$. The maximum number of such possible partitions of $$S$$ is equal to:

A. 1640
B. 1520
C. 1710
D. 1680

**Answer:** D

<details><summary>Solution</summary>

Given set $$S=\left\{2^1, 2^2, \ldots 2^9\right\}$$ which consist of 9 elements.

Maximum number of possible partitions (in set $$A, B$$ and $$C$$)

$$={ }^9 C_3 \cdot{ }^6 C_3 \cdot{ }^3 C_3=1680$$

</details>

---

### Q54. (JEE MAIN 2024 · medium)

60 words can be made using all the letters of the word $$\mathrm{BHBJO}$$, with or without meaning. If these words are written as in a dictionary, then the $$50^{\text {th }}$$ word is:

A. OBBJH
B. HBBJO
C. OBBHJ
D. JBBOH

**Answer:** A

<details><summary>Solution</summary>

To find the $$50^{\text{th}}$$ word formed by the letters of "BHBJO" as if listed in a dictionary, let's analyze the arrangement methodically. Given the letters are B, H, B, J, O, there are some repetitions with the letter B appearing twice.

First, calculate the total number of permutations of these letters:

$$ \frac{5!}{2!} = 60 $$

Let's arrange the letters in alphabetical order first: B, B, H, J, O.

We need to systematically count the words while following dictionary order:

1. Words starting with B:

- Next position letters: B, H, J, O

- Number of permutations: $$\frac{4!}{1!} = 24$$ words

Since 24 words starting with 'B' exist and are less than 50, Move to next starting letter alphabetically.

2. Words starting with H:

- Next position letters: B, B, J, O

- Number of permutations: $$\frac{4!}{2!} = 12$$ words

After 'B', tally becomes 24 (B-words) + 12 (H-words) = 36, needs more.

3. Words starting with J:

- Next position letters: B, B, H, O

- Number of permutations: $$\frac{4!}{2!} = 12$$ words

Now tally is 36 + 12 = 48 words.

Still 2 more to reach 50.

4. Words starting with O:

- Next position letters: B, B, H, J

- Number of permutations: $$\frac{4!}{2!} = 12$$ words

- Our answer must be here since 48 + 2 more = 50 total.

First permutation: $$OBB H J$$

Second permutation (50th word): $$OBB J H$$

So, the $$50^{\text{th}}$$ word is: **OBBJH**

Thus, the correct answer is **Option A: OBBJH**.

</details>

---

### Q55. (JEE MAIN 2024 · medium)

There are 5 points $$P_1, P_2, P_3, P_4, P_5$$ on the side $$A B$$, excluding $$A$$ and $$B$$, of a triangle $$A B C$$. Similarly there are 6 points $$\mathrm{P}_6, \mathrm{P}_7, \ldots, \mathrm{P}_{11}$$ on the side $$\mathrm{BC}$$ and 7 points $$\mathrm{P}_{12}, \mathrm{P}_{13}, \ldots, \mathrm{P}_{18}$$ on the side $$\mathrm{CA}$$ of the triangle. The number of triangles, that can be formed using the points $$\mathrm{P}_1, \mathrm{P}_2, \ldots, \mathrm{P}_{18}$$ as vertices, is:

A. 751
B. 776
C. 796
D. 771

**Answer:** A

<details><summary>Solution</summary>

Number of points on side $$A B=5$$

Number of points on side $$B C=6$$

Number of points on side $$A C=7$$

![](https://app-content.cdn.examgoal.net/image/1lwk6ko9r/1d69134a-fee4-473a-84cb-efe47fa9ec3c/ecc716f0-1985-11ef-a7bd-376696e028ce/file-1lwk6ko9s.png)

Number of ways selecting three points from side

$$A B={ }^5 C_3$$

Number of ways selecting three points from side

$$B C={ }^6 C_3$$

Number of ways selecting three points from side

$$A C={ }^7 C_3$$

Total number of triangle possible formed using the points $$P_1 P_2 \ldots P_{18}$$

$$\begin{aligned}
& ={ }^{18} C_3-{ }^5 C_3-{ }^6 C_3-{ }^7 C_3 \\\\
& =816-10-20-35 \\\\
& =751
\end{aligned}$$

</details>

---

### Q56. (JEE MAIN 2024 · medium)

If $\mathrm{n}$ is the number of ways five different employees can sit into four indistinguishable offices where any office may have any number of persons including zero, then $\mathrm{n}$ is equal to :

A. 47
B. 53
C. 51
D. 43

**Answer:** C

<details><summary>Solution</summary>

To determine the number of ways in which five different employees can be seated in four indistinguishable offices, we will use the concept of partitioning of an integer.

The problem is equivalent to partitioning the number 5 (representing the 5 different employees) into at most 4 parts (representing the 4 indistinguishable offices) where each part represents the number of employees in each office.

The partitions of 5 into at most 4 parts are as follows :

- $(5, 0, 0, 0)$ – One office has 5 employees, and the other three have none.

- $(4, 1, 0, 0)$ – One office has 4 employees, another one has 1, and the other two have none.

- $(3, 2, 0, 0)$ – One office has 3 employees, another one has 2, and the other two have none.

- $(3, 1, 1, 0)$ – One office has 3 employees, two have 1 each, and one has none.

- $(2, 2, 1, 0)$ – Two offices have 2 employees each, one has 1, and one has none.

- $(2, 1, 1, 1)$ – One office has 2 employees, and the other three have 1 each.

However, since the offices are indistinguishable, we must not count partitions that differ only by the order of the parts. This means that partitions like $(5, 0, 0, 0)$, $(0, 5, 0, 0)$, $(0, 0, 5, 0)$, and $(0, 0, 0, 5)$ all represent the same scenario and thus are counted as one.

So we end up with 6 distinct partition scenarios.

Now, for each partition, we need to find the number of ways to assign the employees according to each partition :

- $(5, 0, 0, 0)$ – All employees are in one office. There is 1 way to do this because the offices are indistinguishable.

- $(4, 1, 0, 0)$ - For the group with 4 employees, there are $${}^5{C_4}$$ ways to choose which 4 out of the 5 will be together. Then the remaining employee is automatically assigned to the second office. So, there are $${}^5{C_4}$$ ways for this partition.

- $(3, 2, 0, 0)$ - For the group with 3 employees, there are ${}^5{C_3}$ ways to choose them, and for the group with 2 employees, there are $${}^2{C_2}$$ ways to choose them (which is essentially 1 way since the last 2 employees are automatically grouped). But the 2 offices these groups can occupy are indistinguishable, so we do not multiply by 2. So, there are $${}^5{C_3}$$ ways for this partition.

- $(3, 1, 1, 0)$ - For the group with 3 employees, there are $${}^5{C_3}$$ ways. Then we have two indistinguishable offices, each with 1 employee. The order does not matter as offices are indistinguishable. So, there are simply $${}^5{C_3}$$ ways.

- $(2, 2, 1, 0)$ – For the first group of 2 employees, there are $${}^5{C_2}$$ ways to choose them. For the next group of 2 employees, there are $${}^3{C_2}$$ ways from the remaining 3. Then, the last employee is alone, and since the offices are indistinguishable, there are no further combinations to consider. However, we have double-counted since the two groups of two are indistinguishable. To adjust for this, we divide by 2. This gives us $\frac{{}^5{C_2} \cdot {}^3{C_2}}{2}$ ways.

- $(2, 1, 1, 1)$ - For the group with 2 employees, there are ${}^5{C_2}$ ways to choose them. The other three employees are each in their own office, with no further combinations since the offices are indistinguishable, so there are ${}^5{C_2}$ ways for this partition.

Let's compute these cases :

- $(5, 0, 0, 0)$ corresponds to $1$ way.

- $(4, 1, 0, 0)$ corresponds to ${}^5{C_4} = 5$ ways.

- $(3, 2, 0, 0)$ corresponds to ${}^5{C_3} = 10$ ways.

- $(3, 1, 1, 0)$ corresponds to ${}^5{C_3} = 10$ ways.

- $(2, 2, 1, 0)$ corresponds to $\frac{{}^5{C_2} \cdot {}^3{C_2}}{2} = \frac{10 \cdot 3}{2} = 15$ ways.

- $(2, 1, 1, 1)$ corresponds to ${}^5{C_2} = 10$ ways.

Adding up all the ways we get :

$$ 1 + 5 + 10 + 10 + 15 + 10 = 51 $$

Therefore, the number of ways five different employees can sit into four indistinguishable offices ($\mathrm{n}$) is 51, which corresponds to Option C.

</details>

---

### Q57. (JEE MAIN 2024 · medium)

The number of ways in which 21 identical apples can be distributed among three children such that each child gets at least 2 apples, is

A. 130
B. 136
C. 142
D. 406

**Answer:** B

<details><summary>Solution</summary>

To solve this problem, we can use a classic combinatorics method known as "stars and bars" (or "balls and bins"), which is a way to solve problems involving distributing identical items into distinct groups with certain restrictions.

First, since each child must get at least 2 apples, let's give 2 apples to each child right away. That accounts for 6 apples (2 apples for each of the 3 children). Now, we have 21 - 6 = 15 apples left to distribute freely among the three children.

The "stars and bars" technique involves representing the apples as stars (*) and the divisions between children as bars (|). For example, if we had 5 apples to distribute among three children, one possible distribution could be represented as **|*|**. This means the first child gets 2 apples, the second child gets 1 apple, and the third child gets 2 apples.

In our case, we need to distribute 15 apples (stars) among the three children with 2 bars to create the partitions. We arrange 15 stars and 2 bars in a row, where the arrangement of stars and bars corresponds to a distribution of the apples.

The total number of objects we're arranging is 15 apples + 2 bars = 17 objects. We need to choose 2 positions out of these 17 to place the bars. The remaining positions will be occupied by the stars (apples).

The number of ways to choose 2 positions out of 17 for the bars is given by the binomial coefficient:

$$
\text{Number of ways} = \binom{17}{2} = \frac{17!}{2!(17-2)!} = \frac{17 \times 16}{2 \times 1} = 136
$$

Thus, there are 136 ways to distribute the 21 identical apples among three children such that each child gets at least 2 apples. The correct answer is Option B: 136.

</details>

---

### Q58. (JEE MAIN 2024 · medium)

If for some $$m, n ;{ }^6 C_m+2\left({ }^6 C_{m+1}\right)+{ }^6 C_{m+2}>{ }^8 C_3$$ and $${ }^{n-1} P_3:{ }^n P_4=1: 8$$, then $${ }^n P_{m+1}+{ }^{\mathrm{n}+1} C_m$$ is equal to

A. 380
B. 376
C. 372
D. 384

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& { }^6 \mathrm{C}_{\mathrm{m}}+2\left({ }^6 \mathrm{C}_{\mathrm{m}+1}\right)+{ }^6 \mathrm{C}_{\mathrm{m}+2}>{ }^8 \mathrm{C}_3 \\
& { }^7 \mathrm{C}_{\mathrm{m}+1}+{ }^7 \mathrm{C}_{\mathrm{m}+2}>{ }^8 \mathrm{C}_3 \\
& { }^8 \mathrm{C}_{\mathrm{m}+2}>{ }^8 \mathrm{C}_3 \\
& \therefore \mathrm{m}=2 \\
& \text { And }{ }^{\mathrm{n}-1} \mathrm{P}_3:{ }^n \mathrm{P}_4=1: 8 \\
& \frac{(\mathrm{n}-1)(\mathrm{n}-2)(\mathrm{n}-3)}{\mathrm{n}(\mathrm{n}-1)(\mathrm{n}-2)(\mathrm{n}-3)}=\frac{1}{8} \\
& \therefore \mathrm{n}=8 \\
& \therefore{ }^{\mathrm{n}} \mathrm{P}_{\mathrm{m}+1}+{ }^{\mathrm{n}+1} \mathrm{C}_{\mathrm{m}}={ }^8 \mathrm{P}_3+{ }^9 \mathrm{C}_2 \\
& =8 \times 7 \times 6+\frac{9 \times 8}{2} \\
& =372
\end{aligned}$$

</details>

---

### Q59. (JEE MAIN 2024 · medium)

Number of ways of arranging 8 identical books into 4 identical shelves where any number of shelves may remain empty is equal to

A. 18
B. 16
C. 12
D. 15

**Answer:** D

<details><summary>Solution</summary>

$$3 \text { Shelf empty: }(8,0,0,0) \rightarrow 1 \text { way }$$

$$\left.2 \text { shelf empty: } \begin{array}{c}
(7,1,0,0) \\
(6,2,0,0) \\
(5,3,0,0) \\
(4,4,0,0)
\end{array}\right] \rightarrow 4 \text { ways }$$

$$\left.1 \text { shelf empty: } \begin{array}{cc}
(6,1,1,0) & (3,3,2,0) \\
(4,2,1,0) & (4,2,2,0) \\
(4,3,0) &
\end{array}\right] \rightarrow 5 \text { ways }$$

$$\left.0 \text { Shelf empty : } \begin{array}{ll}
(1,2,3,2) & (5,1,1,1) \\
(2,2,2,2) \\
(3,3,2,1,1) \\
(4,2,1,1) &
\end{array}\right] \rightarrow 5 \text { ways }$$

Total $$=15$$ ways

</details>

---

### Q60. (JEE MAIN 2024 · medium)

Let $$\alpha=\frac{(4 !) !}{(4 !)^{3 !}}$$ and $$\beta=\frac{(5 !) !}{(5 !)^{4 !}}$$. Then :

A. $$\alpha \in \mathbf{N}$$ and $$\beta \in \mathbf{N}$$
B. $$\alpha \in \mathbf{N}$$ and $$\beta \notin \mathbf{N}$$
C. $$\alpha \notin \mathbf{N}$$ and $$\beta \in \mathbf{N}$$
D. $$\alpha \notin \mathbf{N}$$ and $$\beta \notin \mathbf{N}$$

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& \alpha=\frac{(4 !) !}{(4 !)^{3 !}}, \beta=\frac{(5 !) !}{(5 !)^{4 !}} \\
& \alpha=\frac{(24) !}{(4 !)^6}, \beta=\frac{(120) !}{(5 !)^{24}}
\end{aligned}$$

Let 24 distinct objects are divided into 6 groups of 4 objects in each group.

No. of ways of formation of group $$=\frac{24 !}{(4 !)^6 .6 !} \in \mathrm{N}$$
Similarly,

Let 120 distinct objects are divided into 24 groups of 5 objects in each group.

No. of ways of formation of groups

$$=\frac{(120) !}{(5 !)^{24} \cdot 24 !} \in \mathrm{N}$$

</details>

---

### Q61. (JEE MAIN 2024 · medium)

The number of integers, between 100 and 1000 having the sum of their digits equals to 14 , is __________.


**Answer:** 70

<details><summary>Solution</summary>

Number in this range will be 3-digit number.

$$N=\overline{a b c}$$ such that $$a+b+c=14$$

Also, $$a \geq 1, \quad a, b, c \in\{0,1,2, \ldots 9\}$$

Case I

All 3-digit same

$$\Rightarrow 3 a=14$$ not possible

Case II

Exactly 2 digit same:

$$\Rightarrow 2 a+c=14$$

$$\begin{aligned}
& (a, c) \in\{(3,8),(4,6),(5,4),(6,2),(7,0)\} \\
& \Rightarrow\left(\frac{3!}{2!}\right) \text { ways } \Rightarrow 5 \times 3-1 \\
& =15-1=14
\end{aligned}$$

Case III

All digits are distinct

$$a+b+c=14$$

without losing generality $$a > b > c$$

$$\begin{aligned}
& (a, b, c) \in\left\{\begin{array}{l}
(9,5,0),(9,4,1),(9,3,2) \\
(8,6,0),(8,5,1),(8,4,2) \\
(7,6,1),(7,5,2),(7,4,3) \\
(6,5,3)
\end{array}\right. \\
& \Rightarrow 8 \times 3!+2(3!-2!)=48+8=56 \\
& =0+14+56=70
\end{aligned}$$

</details>

---

### Q62. (JEE MAIN 2024 · medium)

The number of 3-digit numbers, formed using the digits 2, 3, 4, 5 and 7, when the repetition of digits is not allowed, and which are not divisible by 3 , is equal to ________.


**Answer:** 36

<details><summary>Solution</summary>

To solve this problem, we need to find the number of 3-digit numbers formed using the digits 2, 3, 4, 5, and 7, with no repetition of digits allowed, and these numbers should not be divisible by 3. Let's break down the solution step-by-step:

1. **Calculating the total number of 3-digit numbers without repetition:**

The number of ways to form a 3-digit number from 5 unique digits (2, 3, 4, 5, 7) without repetition can be calculated using permutations:

The total number of permutations for choosing 3 digits out of 5 and arranging them is given by:

$$5P3 = \frac{5!}{(5-3)!} = \frac{5 \times 4 \times 3 \times 2 \times 1}{2 \times 1} = 5 \times 4 \times 3 = 60$$

So, there are 60 possible 3-digit numbers that can be formed from the digits 2, 3, 4, 5, and 7 without repetition.

2. **Finding the 3-digit numbers divisible by 3:**

A number is divisible by 3 if the sum of its digits is divisible by 3. Let's consider the sums of every combination of these three digits to find out which sums are divisible by 3:

Possible sums of combinations:

- 2 + 3 + 4 = 9 (divisible by 3)

- 2 + 4 + 7 = 13

- 2 + 5 + 7 = 14

- 2 + 3 + 5 = 10

- 2 + 3 + 7 = 12 (divisible by 3)

- 3 + 4 + 5 = 12 (divisible by 3)

- 3 + 4 + 7 = 14

- 3 + 5 + 7 = 15 (divisible by 3)

- 4 + 5 + 7 = 16

The combinations whose sums are divisible by 3 are:

- 2, 3, 4

- 2, 3, 7

- 3, 4, 5

- 3, 5, 7

Since the sum of the digits is divisible by 3 for these combinations, any permutation of these sets will yield a number divisible by 3:

The number of 3-digit numbers that can be formed from each set of 3 digits is:

$$3! = 6$$

So, the total number of 3-digit numbers divisible by 3 is:

$$4 \text{ sets} \times 6 \text{ permutations per set} = 24$$

3. **Calculating the 3-digit numbers not divisible by 3:**

To find the 3-digit numbers not divisible by 3, we subtract the number of those divisible by 3 from the total number of 3-digit numbers:

$$60 - 24 = 36$$

Therefore, the number of 3-digit numbers that can be formed using the digits 2, 3, 4, 5, and 7 without repetition, and which are not divisible by 3, is equal to 36.

</details>

---

### Q63. (JEE MAIN 2024 · medium)

The number of ways of getting a sum 16 on throwing a dice four times is ________.


**Answer:** 125

<details><summary>Solution</summary>

Number of ways $$=$$ coefficient of $$x^{16}$$ in $$\left(x+x^2+\ldots+\right.$$ $$\left.x^6\right)^4$$

$$=$$ coefficient of $$x^{16}$$ in $$\left(1-x^6\right)^4(1-x)^{-4}$$

$$=$$ coefficient of $$x^{16}$$ in $$\left(1-4 x^6+6 x^{12} \ldots\right)(1-x)^{-4}$$

$$={ }^{15} C_3-4 \cdot{ }^9 C_3+6=125$$

</details>

---

### Q64. (JEE MAIN 2024 · medium)

There are 4 men and 5 women in Group A, and 5 men and 4 women in Group B. If 4 persons are selected from each group, then the number of ways of selecting 4 men and 4 women is ________.


**Answer:** 5626

<details><summary>Solution</summary>

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-0lax{text-align:left;vertical-align:top}

  
    Group A
    Group B
    Ways
  

  
    $$4m$$

$$3m+1w$$

$$2m+2w$$

$$1m+3w$$

$$4w$$

    $$4w$$

$$1m+3w$$

$$2m+2w$$

$$3m+w$$

$$4m$$

    $${ }^4 C_4 \cdot{ }^4 C_4 \quad=1$$

$${ }^4 C_1 \cdot{ }^5 C_1 \cdot{ }^5 C_1^4 C_3 \quad=400$$

$${ }^4 C_2 \cdot{ }^5 C_2{ }^5 C_2{ }^4 C_2 \quad=3600$$

$${ }^4 C_1{ }^5 C_3{ }^5 C_3{ }^4 C_1 \quad=1600$$

$${ }^5 C_4{ }^5 C_4 \quad=25$$

  

$$\begin{aligned}
\text { Total ways } & =1+400+3600+1600+25 \\
& =5626
\end{aligned}$$

</details>

---

### Q65. (JEE MAIN 2024 · medium)

The number of elements in the set $\mathrm{S}=\{(x, y, z): x, y, z \in \mathbf{Z}, x+2 y+3 z=42, x, y, z \geqslant 0\}$ equals __________.


**Answer:** 169

<details><summary>Solution</summary>

$$
x+2 y+3 z=42
$$

$$
x, y, z \geq 0
$$

as

$\begin{array}{ll}z=0 & x+2 y=42 \Rightarrow 22 \text { cases } \\\\ z=1 & x+2 y=39 \Rightarrow 20 \text { cases } \\\\ z=2 & x+2 y=36 \Rightarrow 19 \text { cases } \\\\ z=3 & x+2 y=33 \Rightarrow 17 \text { cases } \\\\ z=4 & x+2 y=30 \Rightarrow 16 \text { cases } \\\\ z=5 & x+2 y=27 \Rightarrow 14 \text { cases }\end{array}$

$z=6 \quad x+2 y=24 \Rightarrow 13$ cases

$z=7 \quad x+2 y=21 \Rightarrow 11$ cases

$z=8 \quad x+2 y=18 \Rightarrow 10$ cases

$z=9 \quad x+2 y=15 \Rightarrow 8$ cases

$z=10 x+2 y=12 \Rightarrow 7$ cases

$z=11 x+2 y=9 \Rightarrow 5$ cases

$z=12 x+2 y=6 \Rightarrow 4$ cases

$z=13 x+2 y=3 \Rightarrow 2$ cases

$z=14 x+2 y=0 \Rightarrow 1$ case

Total = 169

</details>

---

### Q66. (JEE MAIN 2024 · medium)

The total number of words (with or without meaning) that can be formed out of the letters of the word '**DISTRIBUTION**' taken four at a time, is equal to __________.


**Answer:** 3734

<details><summary>Solution</summary>

We have III, TT, D, S, R, B, U, O, N

Number of words with selection (a, a, a, b)

$$={ }^8 \mathrm{C}_1 \times \frac{4 !}{3 !}=32$$

Number of words with selection (a, a, b, b)

$$=\frac{4 !}{2 ! 2 !}=6$$

Number of words with selection (a, a, b, c)

$$={ }^2 \mathrm{C}_1 \times{ }^8 \mathrm{C}_2 \times \frac{4 !}{2 !}=672$$

Number of words with selection (a, b, c, d)

$$\begin{aligned}
& ={ }^9 \mathrm{C}_4 \times 4 !=3024 \\\\
& \therefore \text {Total }=3024+672+6+32 \\\\
& =3734
\end{aligned}$$

</details>

---

### Q67. (JEE MAIN 2024 · medium)

In an examination of Mathematics paper, there are 20 questions of equal marks and the question paper is divided into three sections : $$A, B$$ and $$C$$. A student is required to attempt total 15 questions taking at least 4 questions from each section. If section $$A$$ has 8 questions, section $$B$$ has 6 questions and section $$C$$ has 6 questions, then the total number of ways a student can select 15 questions is __________.


**Answer:** 11376

<details><summary>Solution</summary>

The problem involves choosing 15 questions out of a total of 20 available questions, with the constraint that at least 4 questions must be chosen from each of the three sections A, B, and C. To evaluate the total number of ways a student can select these questions, we need to consider every possible combination of questions from sections A, B, and C that sum up to 15 questions while respecting the constraints.

Section A has 8 questions, Section B and C each have 6 questions. The student must choose at least 4 questions from each section, which satisfies the minimum requirement. However, since the student is to attempt a total of 15 questions, there are several combinations to consider, as outlined below:

- Choosing 4 questions from A, 5 from B, and 6 from C

- Choosing 4 questions from A, 6 from B, and 5 from C

- Choosing 7 questions from A, 4 from B, and 4 from C

- Choosing 6 questions from A, 5 from B, and 4 from C

- Choosing 6 questions from A, 4 from B, and 5 from C

- Choosing 5 questions from A, 5 from B, and 5 from C

- Choosing 5 questions from A, 6 from B, and 4 from C

- Choosing 5 questions from A, 4 from B, and 6 from C

$$
\begin{array}{|c|c|c|l|c|}
\hline \mathrm{A} & \mathrm{B} & \mathrm{C} & \Rightarrow & \begin{array}{c}
\text { No. of } \\
\text { question }
\end{array} \\
\hline 4 & 5 & 6 & \rightarrow & { }^8 C_4{ }^6 C_5{ }^6 C_6 \\
\hline 4 & 6 & 5 & \rightarrow & { }^8 C_4{ }^6 C_6{ }^6 C_5 \\
\hline 7 & 4 & 4 & \rightarrow & { }^8 C_7{ }^6 C_4{ }^6 C_4 \\
\hline 6 & 5 & 4 & \rightarrow & { }^8 C_6{ }^6 C_5{ }^6 C_4 \\
\hline 6 & 4 & 5 & \rightarrow & { }^8 C_6{ }^6 C_4{ }^6 C_5 \\
\hline 5 & 5 & 5 & \rightarrow & { }^8 C_5{ }^6 C_5{ }^6 C_5 \\
\hline 5 & 6 & 4 & \rightarrow & { }^8 C_5{ }^6 C_6{ }^6 C_4 \\
\hline 5 & 4 & 6 & \rightarrow & { }^8 C_5{ }^6 C_4{ }^6 C_6 \\
\hline
\end{array}
$$

Total ways of select $=11376$

</details>

---

### Q68. (JEE MAIN 2024 · medium)

All the letters of the word "GTWENTY" are written in all possible ways with or without meaning and these words are written as in a dictionary. The serial number of the word "GTWENTY" is _________.


**Answer:** 553

<details><summary>Solution</summary>

Words starting with $$\mathrm{E}=360$$

Words starting with $$\mathrm{GE=60}$$

Words starting with $$\mathrm{GN=60}$$

Words starting with $$\mathrm{GTE=24}$$

Words starting with $$\mathrm{GTN=24}$$

Words starting with $$\mathrm{GTT=24}$$

GTWENTY $$=1$$

Total $$=553$$

</details>

---

### Q69. (JEE ADVANCED 2024 · hard)

If $n(X)={ }^m C_6$, then the value of $m$ is _____


**Answer:** 20

<details><summary>Solution</summary>

$$|a-b| \geq 2 \text { or }|b-a|=2$$

Total

$$\begin{array}{lll}
a=1 & b=3,4,5,6 & 8 \\
a=2 & b=4,5,6 & 6 \\
a=3 & b=5,6 & 4 \\
a=4 & b=6 & 2 \\
\text { sum }=20
\end{array}$$

$$\begin{aligned}
& \mathrm{n}(\mathrm{X})={ }^{20} \mathrm{C}_6={ }^{\mathrm{m}} \mathrm{C}_6 \\
& \mathrm{~m}=20
\end{aligned}$$

</details>

---

### Q70. (JEE ADVANCED 2024 · hard)

If the value of $n(Y)+n(Z)$ is $k^2$, then $|k|$ is _________.


**Answer:** 36

<details><summary>Solution</summary>

given $$|a-b| \geq 2$$ so if

![](https://app-content.cdn.examgoal.net/image/jaoe38c1lzeat596/1deeeaba-9a91-4822-a902-1e277fdd34c1/6f2093a0-51ae-11ef-8049-292a7257bd55/file-jaoe38c1lzeat597.png)

i.e. Total elements in X is $${ }^{20} \mathrm{C}_6$$

Now for $$\mathrm{n}(\mathrm{Y})$$, range of R has exactly one element i.e. second elements must be constant in R and since R must have 6 element so it is not possible to satisfy both condition so $$\mathrm{n}(\mathrm{Y})=0$$.

$$\begin{aligned}
\text { for } \quad \mathrm{n}(\mathrm{z}) \quad & 1 \rightarrow 3,4,5,6 \\
& 2 \rightarrow 4,5,6 \\
& 3 \rightarrow 1,5,6 \\
& 4 \rightarrow 1,2,6 \\
& 5 \rightarrow 1,2,3 \\
& 6 \rightarrow 1,2,3,4
\end{aligned}$$

no. of relation that are function will be

$$\begin{aligned}
& ={ }^4 \mathrm{C}_1 \times{ }^3 \mathrm{C}_1 \times{ }^3 \mathrm{C}_1 \times{ }^3 \mathrm{C}_1 \times{ }^3 \mathrm{C}_1 \times{ }^4 \mathrm{C}_1 \\
& =(4 \times 3 \times 3)^2=\mathrm{k}^2 \\
& \text { i.e. } \mathrm{k}=36
\end{aligned}$$

</details>

---

### Q71. (JEE ADVANCED 2024 · medium)

A group of 9 students, $s_1, s_2, \ldots, s_9$, is to be divided to form three teams $X, Y$, and $Z$ of sizes 2,3 , and 4 , respectively. Suppose that $s_1$ cannot be selected for the team $X$, and $s_2$ cannot be selected for the team $Y$. Then the number of ways to form such teams, is ____________.


**Answer:** 665

<details><summary>Solution</summary>

$$\matrix{
   x & y & z  \cr 
   2 & 3 & 4  \cr 
   {{{\overline S }_1}} & {{{\overline S }_2}} & {}  \cr 

 }$$

C-i) When x does not contain S$$_1$$, but contains S$$_2$$

$$\mathop {{}^7{C_1}}\limits_{for\,x}  \times \mathop {{{7!} \over {3!4!}}}\limits_{for\,y,z}  = 245$$

C-ii) When x does not contain $$\mathrm{S}_1, \mathrm{~S}_2$$ and y does not contain $$\mathrm{S}_2$$

i.e. $$\mathop {{}^7{C_2}}\limits_{for\,x}  \times \mathop {{{6!} \over {3!3!}}}\limits_{for\,y,z}  = 420$$

so total No. of ways 665

</details>

---

### Q72. (JEE MAIN 2023 · medium)

The total number of three-digit numbers, divisible by 3, which can be formed using the digits $1,3,5,8$, if repetition of digits is allowed, is :

A. 21
B. 22
C. 18
D. 20

**Answer:** B

<details><summary>Solution</summary>

The number of three-digit numbers divisible by 3 by considering the possible sums of digits that are divisible by 3. Your approach is as follows:

1. Sum of digits is 3: $(1, 1, 1)$ - 1 possible number

2. Sum of digits is 9: $(1, 3, 5)$ and $(3, 3, 3)$ -

 Let's consider the cases separately :

**a.** Sum of digits is 9: $(1, 3, 5)$
   For this case, we can arrange the digits in $3!$ ways :
   135, 153, 315, 351, 513, and 531.

**b.** Sum of digits is 9: $(3, 3, 3)$
   For this case, since all the digits are the same, there is only 1 possible number :
   333.

Now, the total number of possible numbers when the sum of digits is 9 is :

$$
3! + 1 = 6 + 1 = 7
$$

3. Sum of digits is 12: $(1, 3, 8)$ - $3!$ possible numbers

4. Sum of digits is 15: $(5, 5, 5)$ - 1 possible number

5. Sum of digits is 18: $(5, 5, 8)$ - $\frac{3!}{2!}$ possible numbers (since 5 is repeated)

6. Sum of digits is 21: $(5, 8, 8)$ - $\frac{3!}{2!}$ possible numbers (since 8 is repeated)

7. Sum of digits is 24: $(8, 8, 8)$ - 1 possible number

Adding up the possible numbers for each case, we get:

$$
1 + 7 + 3! + 1 + \frac{3!}{2!} + \frac{3!}{2!} + 1 = 1 + 7 + 6 + 1 + 3 + 3 + 1 = 22
$$

So, there are a total of 22 three-digit numbers divisible by 3 that can be formed using the digits $1, 3, 5, 8$ with repetition allowed.

</details>

---

### Q73. (JEE MAIN 2023 · medium)

All words, with or without meaning, are made using all the letters of the word MONDAY. These words are written as in a dictionary with serial numbers. The serial number of the word MONDAY is :

A. 324
B. 328
C. 326
D. 327

**Answer:** D

<details><summary>Solution</summary>

The letters of "MONDAY" arranged in alphabetical order are: A, D, M, N, O, Y.

- Fix A as the first letter, we can arrange the remaining 5 letters in 5! ways = 120 ways.

- Fix D as the first letter, we can arrange the remaining 5 letters in 5! ways = 120 ways.

So far, we have 120 (for A) + 120 (for D) = 240 words.

Now, let's proceed with words starting with M:

- Fix MA as the first two letters, we can arrange the remaining 4 letters in 4! ways = 24 ways.

- Fix MD as the first two letters, we can arrange the remaining 4 letters in 4! ways = 24 ways.

- Fix MN as the first two letters, we can arrange the remaining 4 letters in 4! ways = 24 ways.

Now, we have 240 (for A and D) + 24 (for MA) + 24 (for MD) + 24 (for MN) = 312 words.

After MN, we consider words that start with MO:

- Fix MOA as the first three letters, we can arrange the remaining 3 letters in 3! ways = 6 ways.

- Fix MOD as the first three letters, we can arrange the remaining 3 letters in 3! ways = 6 ways.

Adding these to the total, we have 312 (previous total) + 6 (for MOA) + 6 (for MOD) = 324 words.

Next, we consider words that start with 'MON'. The word 'MONDAY' comes after 'MONAD' in dictionary order, so:

- Fix 'MONA' as the first four letters. The remaining 2 letters ('D' and 'Y') can be arranged in 2! ways, which gives us 2 more words: 'MONADY' and 'MONAYD'.

So, we have 324 (previous total) + 2 (for 'MONADY' and 'MONAYD') = 326 words.

Finally, we have the word 'MONDAY' itself, which is the 327th word.

</details>

---

### Q74. (JEE MAIN 2023 · medium)

The number of five digit numbers, greater than 40000 and divisible by 5 , which can be formed using the digits $$0,1,3,5,7$$ and 9 without repetition, is equal to :

A. 132
B. 72
C. 120
D. 96

**Answer:** C

<details><summary>Solution</summary>

Since the five-digit number must be greater than 40000, the only options for the first digit are 5, 7, or 9. That leaves 3 remaining choices for the first digit. 

Since the number has to be divisible by 5, the last digit must be 0 or 5. If the first digit is 5, the last digit can only be 0, since digits cannot be repeated. If the first digit is 7 or 9, the last digit can be 0 or 5, so there are 2 choices. 

Five possible configurations for the first and last digits :

- 5xxx0

- 7xxx0

- 7xxx5

- 9xxx0

- 9xxx5

For each of these configurations, there are three places in the middle that can be filled with the remaining 4 unused digits. 

Since repetition isn't allowed, there are 4 options for the second digit, 3 for the third, and 2 for the fourth, which can be represented as ^{4}P_{3}, or permutations of 4 items taken 3 at a time. This is equal to 4 $$ \times $$ 3 $$ \times $$ 2 = 24.

So, for each of the 5 configurations, there are 24 ways to arrange the middle three digits. Therefore, the total number of five-digit numbers that meet the criteria is 5 $$ \times $$ 24 = 120.

</details>

---

### Q75. (JEE MAIN 2023 · medium)

If the letters of the word MATHS are permuted and all possible words so formed are arranged as in a dictionary with serial numbers, then the serial number of the word THAMS is :

A. 103
B. 104
C. 102
D. 101

**Answer:** A

<details><summary>Solution</summary>

To solve this problem, we start by finding the number of permutations before we reach a word that begins with T.

We have 5 letters in the word MATHS. If we fix the first letter, there are 4! (=4$$ \times $$3$$ \times $$2$$ \times $$1=24) ways to arrange the remaining letters. 

The letters before T in alphabetical order are A, H, M, and S. For each of these 4 letters, there are 4! ways to arrange the rest of the word, giving 4$$ \times $$4! = 96 words that come before any words starting with T.

Then, in the section of words that start with 'T', we start with 'TA'. There are 3 remaining letters after 'TA', hence the permutations for words that start with 'TA' are (5-2)!=3!=6.

So, the total permutations for all words that come before 'TH' is 96 + 6 = 102.

Now, we need to count the words that come before 'THAMS'. After 'TH', the letters left are 'AMS'. Arranged in dictionary order, they would be 'AMS', 'ASM', 'MAS', 'MSA', 'SAM', 'SMA'. So, 'THAMS' is the first word in the 'TH' category, so it is the 103^{rd} word overall when counting from the beginning.

So, the correct answer is 103, which corresponds to Option A.

</details>

---

### Q76. (JEE MAIN 2023 · medium)

The number of triplets $$(x, \mathrm{y}, \mathrm{z})$$, where $$x, \mathrm{y}, \mathrm{z}$$ are distinct non negative integers satisfying $$x+y+z=15$$, is :

A. 136
B. 80
C. 92
D. 114

**Answer:** D

<details><summary>Solution</summary>

We have, $x+y+z=15$

$$
\begin{aligned}
\text { Total number of solution } & ={ }^{15+3-1} C_{3-1} \\\\
& ={ }^{17} C_2=\frac{17 \times 16}{1 \times 2}=136
\end{aligned}
$$

Now, we need to exclude the solutions where two of $(x, y, z)$ are the same.

1) For the case $x = y \neq z$ :

$ 2x + z = 15 $

The solutions are :

$ x = 0, z = 15 $

$ x = 1, z = 13 $

$ x = 2, z = 11 $

$ x = 3, z = 9 $

$ x = 4, z = 7 $

$ x = 5, z = 5 $ (Not valid as all are the same)

$ x = 6, z = 3 $

$ x = 7, z = 1 $

Out of these, 7 are valid.

Similarly, for the cases $y = z \neq x$ and $z = x \neq y$, there will be 7 valid solutions for each, so a total of $ 7 \times 3 = 21 $ solutions where two of the variables are equal.

Thus, the number of triplets where all are distinct is :

$ 136 - 21 = 115 $

There is one solution in which $\mathrm{x}=\mathrm{y}=\mathrm{z}$

Required answer $=136-21-1=114$

</details>

---

### Q77. (JEE MAIN 2023 · medium)

Eight persons are to be transported from city A to city B in three cars of different makes. If each car can accommodate at most three persons, then the number of ways, in which they can be transported, is :

A. 560
B. 1680
C. 3360
D. 1120

**Answer:** B

<details><summary>Solution</summary>

Let $C_1, C_2$ and $C_3$ be the three cars in which 8 person are to be transported from city $A$ to city $B$.

![](https://app-content.cdn.examgoal.net/image/6y3zli1lnj292pt/52c17b6b-83cf-405a-ba54-57beea816528/4aa6a710-66ba-11ee-bc75-8500166e483f/file-6y3zli1lnj292pu.png)

Let the number of persons transported in cars $C_1, C_2$ and $C_3$ are 3,3 and 2 respectively.

There are total $\frac{8 !}{3 ! 3 ! 2 ! 2 !}$ group

$\therefore$ They can travel $\frac{8 !}{3 ! 3 ! 2 ! 2 !} \times 3$ ! ways
or
1680 ways

</details>

---

### Q78. (JEE MAIN 2023 · medium)

If the number of words, with or without meaning, which can be made using all the letters of the word MATHEMATICS in which $$\mathrm{C}$$ and $$\mathrm{S}$$ do not come together, is $$(6 !) \mathrm{k}$$, then $$\mathrm{k}$$ is equal to :

A. 5670
B. 1890
C. 2835
D. 945

**Answer:** A

<details><summary>Solution</summary>

$$
\text { Total number of words }=\frac{11 !}{2 ! 2 ! 2 !}
$$

Number of words in which $\mathrm{C}$ and $\mathrm{S}$ are together

$$
=\frac{10 !}{2 ! 2 ! 2 !} \times 2 \text { ! }
$$

So, required number of words

$$
\begin{aligned}
& =\frac{11 !}{2 ! 2 ! 2 !}-\frac{10 !}{2 ! 2 !} \\\\
& =\frac{11 \times 10 !}{2 ! 2 ! 2 !}-\frac{10 !}{2 ! 2 !} \\\\
& =\frac{10 !}{2 ! 2 !}\left[\frac{11}{2}-1\right]=\frac{10 !}{2 ! 2 !} \times \frac{9}{2} \\\\
& =5670 \times 6 ! \\\\
& \Rightarrow k(6 !)=5670 \times 6 ! \\\\
& \Rightarrow k=5670
\end{aligned}
$$

</details>

---

### Q79. (JEE MAIN 2023 · medium)

The number of arrangements of the letters of the word "INDEPENDENCE" in which all the vowels always occur together is :

A. 16800
B. 14800
C. 18000
D. 33600

**Answer:** A

<details><summary>Solution</summary>

In the given word, 

vowels are : I, E, E, E, E 

Consonants are : N, D, P, N, D, N, C 

So, number of words $=\frac{8 !}{3 ! 2 !} \times \frac{5 !}{4 !}$ 

$=\frac{8 \times 7 \times 6 \times 5 \times 4}{2} \times 5=16800$

**Concept :**

Out of $n$ objects, if $r$ things are same, so number of ways $=\frac{n !}{r !}$

</details>

---

### Q80. (JEE MAIN 2023 · medium)

The number of ways, in which 5 girls and 7 boys can be seated at a round table so that no two girls sit together, is :

A. 720
B. $$7(360)^{2}$$
C. $$7(720)^{2}$$
D. $$126(5 !)^{2}$$

**Answer:** D

<details><summary>Solution</summary>

We have,

Number of girls $=5$

Number of boys $=7$

![](https://app-content.cdn.examgoal.net/image/6y3zli1lmltts5a/3a0ee79a-7b48-44a1-98c7-740fb4585474/7ae256d0-5473-11ee-9283-c929f40dddd4/file-6y3zli1lmltts5b.png)

So, number of ways of arranging boys 

around the table $=6$ ! and 5 girls can be arranged in 7 gaps in ${ }^7 \mathrm{P}_5$ ways.

$\therefore$ Required no. of ways $=6 ! \times{ }^7 \mathrm{P}_5$ $=126 \times(5 !)^2$

</details>

---

### Q81. (JEE MAIN 2023 · medium)

Let the number of elements in sets $$A$$ and $$B$$ be five and two respectively. Then the number of subsets of $$A \times B$$ each having at least 3 and at most 6 elements is :

A. 782
B. 772
C. 752
D. 792

**Answer:** D

<details><summary>Solution</summary>

First, let's determine the number of elements in the Cartesian product $$A \times B$$. If set $$A$$ has 5 elements and set $$B$$ has 2 elements, then the number of elements in $$A \times B$$ is:

$$|A \times B| = |A| \times |B| = 5 \times 2 = 10$$

We need to find the number of subsets of $$A \times B$$ with at least 3 elements and at most 6 elements. The total number of elements in $$A \times B$$ is 10, so we must consider the subsets containing 3, 4, 5, and 6 elements.

The number of ways to choose $$r$$ elements from a set of 10 elements is given by the binomial coefficient:

$$\binom{10}{r} = \frac{10!}{r!(10-r)!}$$

We will find the sum of the binomial coefficients for $$r = 3, 4, 5, 6$$:

First, $$\binom{10}{3}$$:

$$\binom{10}{3} = \frac{10!}{3!7!} = \frac{10 \times 9 \times 8}{3 \times 2 \times 1} = 120$$

Next, $$\binom{10}{4}$$:

$$\binom{10}{4} = \frac{10!}{4!6!} = \frac{10 \times 9 \times 8 \times 7}{4 \times 3 \times 2 \times 1} = 210$$

Next, $$\binom{10}{5}$$:

$$\binom{10}{5} = \frac{10!}{5!5!} = \frac{10 \times 9 \times 8 \times 7 \times 6}{5 \times 4 \times 3 \times 2 \times 1} = 252$$

Next, $$\binom{10}{6}$$:

$$\binom{10}{6} = \frac{10!}{6!4!} = \frac{10 \times 9 \times 8 \times 7}{4 \times 3 \times 2 \times 1} = 210$$

Finally, we sum these values:

$$\binom{10}{3} + \binom{10}{4} + \binom{10}{5} + \binom{10}{6} = 120 + 210 + 252 + 210 = 792$$

Therefore, the number of subsets of $$A \times B$$ each having at least 3 and at most 6 elements is:

Option D - 792

</details>

---

### Q82. (JEE MAIN 2023 · medium)

All the letters of the word PUBLIC are written in all possible orders and these words are written as in a dictionary with serial numbers. Then the serial number of the word PUBLIC is :

A. 578
B. 576
C. 580
D. 582

**Answer:** D

<details><summary>Solution</summary>

Given word is PUBLIC.

Alphabetical order of letters is BCILPU. So, number of words start with letter.

B - - - - is $5 !=120$

C ---- is $5 !=120$

I ----- is $5 !=120$

$\mathrm{L}-----$ is $5 !=120$

$\mathrm{PB}----$ is $4 !=24$

$\mathrm{PC}----$ is $4 !=24$

PI ---- is $4 !=24$

$\mathrm{PL}----$ is $4 !=24$

PUBC -- is $2 !=2$

PUBI - is $2 !=2$

PUBLC - is $1 !=1$

PUBLIC is $0 !=1$

$\therefore$ Serial number of the word PUBLIC

$=4 \times 120+4 \times 24+2 \times 2+2 \times 1=582$

</details>

---

### Q83. (JEE MAIN 2023 · medium)

The value of $$\frac{1}{1 ! 50 !}+\frac{1}{3 ! 48 !}+\frac{1}{5 ! 46 !}+\ldots .+\frac{1}{49 ! 2 !}+\frac{1}{51 ! 1 !}$$ is :

A. $$\frac{2^{51}}{50 !}$$
B. $$\frac{2^{51}}{51 !}$$
C. $$\frac{2^{50}}{50 !}$$
D. $$\frac{2^{50}}{51 !}$$

**Answer:** D

<details><summary>Solution</summary>

$$
\begin{aligned}
& \mathrm{S}=\frac{1}{1 ! 50 !}+\frac{1}{3 ! 48 !}+\frac{1}{5 ! 46 !}+\ldots \ldots+\frac{1}{49 ! 2 !}+\frac{1}{51 ! 1 !} \\\\
& =\frac{1}{51 !}\left(\frac{51 !}{1 ! 50 !}+\frac{51 !}{3 ! 48 !}+\frac{51 !}{5 ! 46 !}+\ldots . .+\frac{51 !}{49 ! 2 !}+\frac{51 !}{51 ! 0 !}\right) \\\\
& =\frac{1}{51 !}\left({ }^{51} C_{50}+{ }^{51} C_{48}+{ }^{51} C_{46}+\ldots \ldots .+{ }^{51} C_2+{ }^{51} C_0\right) \\\\
& \because{ }^n C_0+{ }^n C_2+{ }^n C_4+\ldots \ldots=2^{n-1} \\\\
& \therefore S=\frac{2^{50}}{51 !}
\end{aligned}
$$

</details>

---

### Q84. (JEE MAIN 2023 · medium)

The number of ways of selecting two numbers $a$ and $b, a \in\{2,4,6, \ldots ., 100\}$ and $b \in\{1,3,5, \ldots . ., 99\}$ such that 2 is the remainder when $a+b$ is divided by 23 is :

A. 186
B. 54
C. 108
D. 268

**Answer:** C

<details><summary>Solution</summary>

$$a+b=23\lambda+2$$

$$\lambda=0,1,2,$$ ...., but $$\lambda$$ cannot be even as $$a+b$$ is odd

$$\lambda=1$$ $$(a, b)\to12$$ pairs

$$\lambda=3$$ $$(a,b)\to35$$ pairs

$$\lambda=5$$ $$(a,b)\to42$$ pairs

$$\lambda=7$$ $$(a,b)\to19$$ pairs

$$\lambda=9$$ $$(a,b)\to0$$ pairs

$$ \vdots $$

Total $$=12+35+42+19=108$$

</details>

---

### Q85. (JEE MAIN 2023 · medium)

The letters of the word OUGHT are written in all possible ways and these words are arranged as in a dictionary, in a series. Then the serial number of the word TOUGH is :

A. 79
B. 84
C. 89
D. 86

**Answer:** C

<details><summary>Solution</summary>

Lets arrange the letters of OUGHT in alphabetical
order.
 

G, H, O, T, U

Words starting with

$$
\begin{aligned}
& \mathrm{G}----\rightarrow 4 ! \\\\
& \mathrm{H}----\rightarrow 4 ! \\\\
& \mathrm{O}----\rightarrow 4 !
\end{aligned}
$$

$\mathrm{T} \,\mathrm{G}---\rightarrow 3$ !

T H $---\rightarrow 3$ !

T O $\mathrm{G}--\rightarrow 2$ !

T O H $--\rightarrow 2$ !

T O U G H $\rightarrow 1$ !

____________________________

Total = 89

</details>

---

### Q86. (JEE MAIN 2023 · easy)

The number of 3 digit numbers, that are divisible by either 3 or 4 but not divisible by 48, is :

A. 400
B. 472
C. 507
D. 432

**Answer:** D

<details><summary>Solution</summary>

Number divisible by 3 = 300

Number divisible by 4 = 225

Number divisible by 12 = 75

Number divisible by 48 = 18

Total required number = 300 + 225$$-$$ 75 $$-$$ 18 = 432

$$\therefore$$ Option (1) is correct.

</details>

---

### Q87. (JEE MAIN 2023 · easy)

The number of numbers, strictly between 5000 and 10000 can be formed using the digits 1, 3, 5, 7, 9 without repetition, is :

A. 120
B. 6
C. 72
D. 12

**Answer:** C

<details><summary>Solution</summary>

Numbers between 5000 & 10000

Using digits 1, 3, 5, 7, 9

![](https://app-content.cdn.examgoal.net/image/1lef5alut/f8dc7152-4573-493d-a2cc-0b09243a1255/1b9fc550-b265-11ed-a126-5dfa1a9d5fb8/file-1lef5aluu.png)

Total Numbers = 3 × 4 × 3 × 2 = 72

</details>

---

### Q88. (JEE MAIN 2023 · medium)

$$\sum\limits_{k = 0}^6 {{}^{51 - k}{C_3}} $$ is equal to :

A. $$\mathrm{{}^{51}{C_4} - {}^{45}{C_4}}$$
B. $$\mathrm{{}^{51}{C_3} - {}^{45}{C_3}}$$
C. $$\mathrm{{}^{52}{C_3} - {}^{45}{C_3}}$$
D. $$\mathrm{{}^{52}{C_4} - {}^{45}{C_4}}$$

**Answer:** D

<details><summary>Solution</summary>

$$
\begin{aligned}
& \sum_{\mathrm{k}=0}^6{ }^{51-\mathrm{k}} \mathrm{C}_3 \\\\
& ={ }^{51} \mathrm{C}_3+{ }^{50} \mathrm{C}_3+{ }^{49} \mathrm{C}_3+\ldots+{ }^{45} \mathrm{C}_3 \\\\
& ={ }^{45} \mathrm{C}_3+{ }^{46} \mathrm{C}_3+\ldots \ldots+{ }^{51} \mathrm{C}_3 \\\\
& ={ }^{45} \mathrm{C}_4+{ }^{45} \mathrm{C}_3+{ }^{46} \mathrm{C}_3+\ldots . .+{ }^{51} \mathrm{C}_3-{ }^{45} \mathrm{C}_4 \\\\
& \left({ }^{\mathrm{n}} \mathrm{C}_{\mathrm{r}}+{ }^{\mathrm{n}} \mathrm{C}_{\mathrm{r}-1}={ }^{\mathrm{n}+1} \mathrm{C}_{\mathrm{r}}\right) \\\\
& ={ }^{52} \mathrm{C}_4-{ }^{45} \mathrm{C}_4
\end{aligned}
$$

</details>

---

### Q89. (JEE MAIN 2023 · easy)

The number of integers, greater than 7000 that can be formed, using the digits 3, 5, 6, 7, 8 without repetition is :

A. 48
B. 120
C. 168
D. 220

**Answer:** C

<details><summary>Solution</summary>

Four digit numbers greater than 7000 $=2 \times 4 \times 3 \times 2=48$

Five digit number $=5 !=120$

Total number greater than 7000 $=120+48=168$

</details>

---

### Q90. (JEE MAIN 2023 · medium)

The number of square matrices of order 5 with entries from the set {0, 1}, such that the sum of all the elements in each row is 1 and the sum of all the elements in each column is also 1, is :

A. 125
B. 150
C. 225
D. 120

**Answer:** D

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1le5h0vkb/6ab5456d-64a1-4237-89f3-e400627057ab/241652a0-ad13-11ed-8a8c-4d67f5492755/file-1le5h0vkc.png)

$\because$ In every row and every column there would be exactly one 1 and four zeroes.

Number of matrices $={ }^{5} C_{1} \cdot{ }^{4} C_{1} \cdot{ }^{3} C_{1} \cdot{ }^{2} C_{1} \cdot{ }^{1} C_{1}=$ 120

</details>

---

### Q91. (JEE MAIN 2023 · hard)

A person forgets his 4-digit ATM pin code. But he remembers that in the code all the digits are different, the greatest digit is 7 and the sum of the first two digits is equal to the sum of the last two digits. Then the maximum number of trials necessary to obtain the correct code is ___________.


**Answer:** 72

<details><summary>Solution</summary>

Let the 4-digit ATM pin code be represented by the digits $$abxy$$, where all digits are different, the greatest digit is 7, and the sum of the first two digits is equal to the sum of the last two digits: $$a + b = x + y$$.

Since the greatest digit is 7, the possible digits for the pin code are $$0, 1, 2, 3, 4, 5, 6,$$ and $$7$$.

1. Let's denote the sum of the first two digits and the sum of the last two digits as $$\lambda$$. Since the largest digit is 7, we can analyze different possible values for $$\lambda$$.

We will analyze different possible values for $$\lambda$$ and the corresponding possible pairs of digits:

- $$\lambda = 7$$: The pairs of digits that have a sum of 7 are $(0,7),(7,0),(1,6),(6,1),(2,5),(5,2),(3,4),(4,3)$. Since 7 must be present, we consider the pairs with 7: $(0,7),(7,0)$. 

When the pair $(0,7)$ is chosen, the other two digits can be any one of the remaining pairs: $(1,6),(6,1),(2,5),(5,2),(3,4),(4,3)$. For each of these pairs, there are 2 possible pin codes: $$07xy$$ and $$07yx$$, where $$x$$ and $$y$$ are the digits from the chosen pair. In total, there are 12 possible pin codes for this case.

When the pair $(7,0)$ is chosen, the other two digits can also be any one of the remaining pairs: $(1,6),(6,1),(2,5),(5,2),(3,4),(4,3)$. For each of these pairs, there are 2 possible pin codes: $$70xy$$ and $$70yx$$, where $$x$$ and $$y$$ are the digits from the chosen pair. In total, there are 12 possible pin codes for this case.

So, there are 24 possible pin codes for $$\lambda = 7$$.

![](https://app-content.cdn.examgoal.net/image/1lgv2wsca/cbc5754b-29f9-4539-a370-acd512a8c4f5/c2331800-e2c0-11ed-920b-3fff2b1cb8d0/file-1lgv2wscg.png)

- $$\lambda = 8$$: The pairs of digits that have a sum of 8 are $(1,7),(7,1),(2,6),(6,2),(3,5),(5,3)$. Since 7 must be present, we consider the pairs with 7: $(1,7),(7,1)$.

When the pair $(1,7)$ is chosen, the other two digits can be any one of the remaining pairs: $(2,6),(6,2),(3,5),(5,3)$. For each of these pairs, there are 2 possible pin codes: $$17xy$$ and $$17yx$$, where $$x$$ and $$y$$ are the digits from the chosen pair. In total, there are 8 possible pin codes for this case.

When the pair $(7,1)$ is chosen, the other two digits can also be any one of the remaining pairs: $(2,6),(6,2),(3,5),(5,3)$. For each of these pairs, there are 2 possible pin codes: $$71xy$$ and $$71yx$$, where $$x$$ and $$y$$ are the digits from the chosen pair. In total, there are 8 possible pin codes for this case.

So, there are 16 possible pin codes for $$\lambda = 8$$.

![](https://app-content.cdn.examgoal.net/image/1lgv2zu9s/f697b5a7-ed4b-4299-82b8-a7a0d3445b64/171d6000-e2c1-11ed-920b-3fff2b1cb8d0/file-1lgv2zu9t.png)

- $$\lambda = 9$$: The pairs of digits that have a sum of 9 are $(2,7),(7,2),(3,6),(6,3),(4,5),(5,4)$. Since 7 must be present, we consider the pairs with 7: $(2,7),(7,2)$.

When the pair $(2,7)$ is chosen, the other two digits can be any one of the remaining pairs: $(3,6),(6,3),(4,5),(5,4)$. For each of these pairs, there are 2 possible pin codes: $$27xy$$ and $$27yx$$, where $$x$$ and $$y$$ are the digits from the chosen pair. In total, there are 8 possible pin codes for this case.

When the pair $(7,2)$ is chosen, the other two digits can also be any one of the remaining pairs: $(3,6),(6,3),(4,5),(5,4)$. For each of these pairs, there are 2 possible pin codes: $$72xy$$ and $$72yx$$, where $$x$$ and $$y$$ are the digits from the chosen pair. In total, there are 8 possible pin codes for this case.

So, there are 16 possible pin codes for $$\lambda = 9$$.

![](https://app-content.cdn.examgoal.net/image/1lgv31bpl/c0980147-5172-44a2-a58d-c6cb14a3f1ab/4066ae30-e2c1-11ed-99f0-2347181d377e/file-1lgv31bpy.png)

- $$\lambda = 10$$: The pairs of digits that have a sum of 10 are $(3,7),(7,3),(4,6),(6,4)$. Since 7 must be present, we consider the pairs with 7: $(3,7),(7,3)$.

When the pair $(3,7)$ is chosen, the other two digits can be any one of the remaining pairs: $(4,6),(6,4)$. For each of these pairs, there are 2 possible pin codes: $$37xy$$ and $$37yx$$, where $$x$$ and $$y$$ are the digits from the chosen pair. In total, there are 4 possible pin codes for this case.

When the pair $(7,3)$ is chosen, the other two digits can also be any one of the remaining pairs: $(4,6),(6,4)$. For each of these pairs, there are 2 possible pin codes: $$73xy$$ and $$73yx$$, where $$x$$ and $$y$$ are the digits from the chosen pair. In total, there are 4 possible pin codes for this case.

So, there are 8 possible pin codes for $$\lambda = 10$$.

![](https://app-content.cdn.examgoal.net/image/1lgv32tqq/b0d7959c-9018-4ef6-a138-3892ec03995b/6a221f20-e2c1-11ed-99f0-2347181d377e/file-1lgv32tqr.png)

- $$\lambda = 11$$: The pairs of digits that have a sum of 11 are $(4,7),(7,4),(5,6),(6,5)$. Since 7 must be present, we consider the pairs with 7: $(4,7),(7,4)$.

When the pair $(4,7)$ is chosen, the other two digits can be any one of the remaining pairs: $(5,6),(6,5)$. For each of these pairs, there are 2 possible pin codes: $$47xy$$ and $$47yx$$, where $$x$$ and $$y$$ are the digits from the chosen pair. In total, there are 4 possible pin codes for this case.

When the pair $(7,4)$ is chosen, the other two digits can also be any one of the remaining pairs: $(5,6),(6,5)$. For each of these pairs, there are 2 possible pin codes: $$74xy$$ and $$74yx$$, where $$x$$ and $$y$$ are the digits from the chosen pair. In total, there are 4 possible pin codes for this case.

So, there are 8 possible pin codes for $$\lambda = 11$$.

![](https://app-content.cdn.examgoal.net/image/1lgv34b44/8ad108c1-684d-453a-8d6e-de913d462fc1/935ca040-e2c1-11ed-99f0-2347181d377e/file-1lgv34b45.png)

- $$\lambda = 12$$: The only pair of digits that have a sum of 12 is $(5,7)$. Since 7 must be present, this case is not possible.

- $$\lambda = 13$$: The only pair of digits that have a sum of 13 is $(6,7)$. Since 7 must be present, this case is not possible.

- $$\lambda = 14$$: The only pair of digits that have a sum of 14 is $(7,7)$. Since all the digits must be different, this case is not possible.

Adding up all the possible pin codes for each value of $$\lambda$$, we get:

$$16 + 24 + 24 + 16 + 8 = 72$$

Therefore, the maximum number of trials necessary to obtain the correct code is 72.

</details>

---

### Q92. (JEE MAIN 2023 · medium)

Total numbers of 3-digit numbers that are divisible by 6 and can be formed by using the digits $$1,2,3,4,5$$ with repetition, is _________.


**Answer:** 16

<details><summary>Solution</summary>

A number is divisible by 6 if it is divisible by both 2 and 3. A number is divisible by 2 if its last digit is even, which means it must be either 2 or 4 from the given digits. A number is divisible by 3 if the sum of its digits is divisible by 3.

$$
\begin{aligned}
& (2,1,3),(2,3,4),(2,5,5),(2,2,5),(2,2,2) \\\\
& (4,1,1),(4,4,1),(4,4,4),(4,3,5) \\\\
& 2,1,3 \Rightarrow 312,132 \\\\
& 2,3,4 \Rightarrow 342,432,234,324 \\\\
& 2,5,5 \Rightarrow 552 \\\\
& 2,2,5 \Rightarrow 252,522 \\\\
& 2,2,2 \Rightarrow 222 \\\\
& 4,1,1 \Rightarrow 114 \\\\
& 4,4,1 \Rightarrow 414,144 \\\\
& 4,4,4 \Rightarrow 444 \\\\
& 4,3,5 \Rightarrow 354,534
\end{aligned}
$$

Total 16 numbers.

</details>

---

### Q93. (JEE MAIN 2023 · medium)

The number of seven digit positive integers formed using the digits $$1,2,3$$ and $$4$$ only and sum of the digits equal to $$12$$ is ___________.


**Answer:** 413

<details><summary>Solution</summary>

$$
x_1+x_2+x_3+\ldots x_7=12
$$. This equation represents the number of ways to distribute 12 identical items (the sum of the digits) into 7 distinct boxes (the seven digits of the number), where each box can contain one of the numbers 1, 2, 3, or 4.

Number of solutions

$$
\begin{aligned}
& =\text { Coefficient of } x^{12} \text { in }\left(x^1+x^2+x^3+x^4\right)^7 \\\\
& =\text { Coefficient of } x^5 \text { in }\left(1+x+x^2+x^3\right)^7 \\\\
& =\text { Coefficient of } x^5 \text { in }\left(1-x^4\right)^7(1-x)^{-7} \\\\
& =\text { Coefficient of } x^5 \text { in }\left(1-7 x^4\right)(1-x)^{-7} \\\\
& =\text { Coefficient of } x^5 \text { in }\left(1-7 x^4\right) \sum_{r=0}^{\infty}{ }^{7+r-1} C_r \cdot x^r \\\\
& ={ }^{11} C_5-7 \times{ }^7 C_1 \\\\
& =462-49=413
\end{aligned}
$$

</details>

---

### Q94. (JEE MAIN 2023 · hard)

Let the digits a, b, c be in A. P. Nine-digit numbers are to be formed using each of these three digits thrice such that three consecutive digits are in A.P. at least once. How many such numbers can be formed?


**Answer:** 1260

<details><summary>Solution</summary>

The problem involves forming nine-digit numbers from three digits a, b, c which are in Arithmetic Progression (AP), used three times each, such that at least once, three consecutive digits are in AP.

We have the two possible sequences for the AP :

- a, b, c

- c, b, a

This shows the flexibility in ordering the three digits that are in AP in our nine-digit number.

The next step is to choose the location of this sequence of three numbers within our nine-digit number.

Since there are nine places in our number and our sequence takes up three places, we have seven different starting points for our sequence : it can start at the first place, the second place, and so on, up to the seventh place.

Therefore, the number of ways to select 3 consecutive places out of the 9 places for the AP sequence is 7.

However, we also have to account for the fact that our sequence can be in one of two orders (a, b, c or c, b, a). So, we multiply the number of starting points by 2 to get $^7C_1 \times 2 = 14$ ways to arrange the sequence within our nine-digit number.

The remaining 6 digits (two 'a', two 'b', two 'c") can be arranged in $\frac{6!}{2!2!2!}$ ways.

Therefore, the total number of such nine-digit numbers is $^7C_1 \times 2 \times \frac{6!}{2!2!2!} = 1260$.

</details>

---

### Q95. (JEE MAIN 2023 · medium)

In an examination, 5 students have been allotted their seats as per their roll numbers. The number of ways, in which none of the students sits on the allotted seat, is _________.


**Answer:** 44

<details><summary>Solution</summary>

This problem can be solved using the concept of derangements, which is a permutation of objects where no object appears in its original position. In this case, we have 5 students who should not sit in their allotted seats. 

The formula for calculating the number of derangements (also known as subfactorials) is :

D(n) $$
=n !\left[\frac{1}{0!}-\frac{1}{1 !}+\frac{1}{2 !}-\frac{1}{3 !}+\frac{1}{4 !}-\ldots \ldots . .+(-1)^n \frac{1}{n !}\right]
$$

Where n is the number of students, in this case, 5.

Using the formula, let's calculate the derangements for 5 students :

D(5) = $5! \left(\frac{1}{0!} - \frac{1}{1!} + \frac{1}{2!} - \frac{1}{3!} + \frac{1}{4!} - \frac{1}{5!}\right)$

D(5) = $120 \left(1 - 1 + \frac{1}{2} - \frac{1}{6} + \frac{1}{24} - \frac{1}{120}\right)$

D(5) = $120 \left(0 + \frac{1}{2} - \frac{1}{6} + \frac{1}{24} - \frac{1}{120}\right)$

D(5) = $120 \left(\frac{1}{2} - \frac{1}{6} + \frac{1}{24} - \frac{1}{120}\right)$

D(5) = $120 \left(\frac{60}{120} - \frac{20}{120} + \frac{5}{120} - \frac{1}{120}\right)$

D(5) = $120 \left(\frac{44}{120}\right)$

D(5) = 44

So, there are 44 ways in which none of the students sits on the allotted seat.

</details>

---

### Q96. (JEE MAIN 2023 · medium)

The sum of all the four-digit numbers that can be formed using all the digits 2, 1, 2, 3 is equal to __________.


**Answer:** 26664

<details><summary>Solution</summary>

We have, four digits are $2,1,2,3$.

Total numbers when 1 is at unit digit $=\frac{3 !}{2 !}=3$

Total number when 2 is at unit digit $=3 !=6$

Total numbers when 3 is at unit digit $=\frac{3 !}{2 !}=3$

Sum of digits at unit place $=3 \times 1+6 \times 2+3 \times 3=24$

$\therefore$ Required sum $=24 \times 1000+24 \times 100+24 \times 10+24 \times 1$

$=24 \times 1111=26664$

</details>

---

### Q97. (JEE MAIN 2023 · medium)

The number of permutations, of the digits 1, 2, 3, ..., 7 without repetition, which neither contain the string 153 nor the string 2467, is ___________.


**Answer:** 4898

<details><summary>Solution</summary>

Given that digits are $1,2,3,4,5,6,7$

Total permutations $=7$!

Let $p=$ Number which containing string 153

$q=$ Number which containing string 2467

$$
\begin{array}{ll}
& \therefore n(p)=5! \times 1 \\\\
& \Rightarrow n(q)=4! \times 1 \\\\
& \Rightarrow n(p \cap q)=2!
\end{array}
$$

$$
\begin{aligned}
& \therefore  n(p \cup q)=n(p)+n(q)-n(p \cap q) \\\\
& = 5 !+4 !-2 !=120+24-2=142
\end{aligned}
$$

$\therefore n$ (neither string 143 nor string 2467)

$$
=7 !-142=5040-142=4898
$$

</details>

---

### Q98. (JEE MAIN 2023 · medium)

Some couples participated in a mixed doubles badminton tournament. If the number of matches played, so that no couple played in a match, is 840, then the total number of persons, who participated in the tournament, is ___________.


**Answer:** 16

<details><summary>Solution</summary>

Let, $n$ be the total number of couples who participated in the tournament.

According to the question, $2 \times{ }^n C_2 \times{ }^{n-2} C_2=840$

$$
\begin{aligned}
& \Rightarrow{ }^n C_2 \times{ }^{n-2} C_2=420 \\\\
& \Rightarrow \frac{n !}{2 !(n-2) !} \times \frac{(n-2) !}{(n-4) ! 2 !}=420 \\\\
& \Rightarrow \frac{n(n-1)(n-2)(n-3)}{4}=420
\end{aligned}
$$

Put $n=8$ satisfied the equation.

So, $n=8$

Hence, total number of players who participated
in the tournament $=2 \times 8=16$

</details>

---

### Q99. (JEE MAIN 2023 · easy)

The number of 4-letter words, with or without meaning, each consisting of 2 vowels and 2 consonants, which can be formed from the letters of the word UNIVERSE without repetition is __________.


**Answer:** 432

<details><summary>Solution</summary>

Given, word is UNIVERSE

Here, vowels are E, I, U and consonants are N, R, S, V 

$\therefore$ Required number of 4-letters words, with or without meaning, 

each consisting of 2 vowels and 2 consonants

$$
\begin{aligned}
& ={ }^3 C_2 \times{ }^4 C_2 \times 4 ! \\\\
& ={ }^3 C_1 \times{ }^4 C_2 \times 24 \\\\
& =3 \times 6 \times 24=432
\end{aligned}
$$

</details>

---

### Q100. (JEE MAIN 2023 · medium)

The number of ways of giving 20 distinct oranges to 3 children such that each child gets at least one orange is ___________.


**Answer:** 3483638676

<details><summary>Solution</summary>

- **Total ways without any restrictions :**

There are $3^{20}$ ways to distribute the oranges to the 3 children.

- **Number of ways one child receives no orange :**

Choose 1 child out of the 3 to not receive any orange in ${ }^3 C_1 = 3$ ways. Distribute 20 oranges to the remaining 2 children in $2^{20}$ ways. However, we've included the scenarios where the 2 children each get all the oranges. So, we subtract the 2 ways where one of the two remaining children gets all the oranges.
$ { }^3 C_1(2^{20} - 2) $

- **Number of ways two children receive no orange :**

Choose 2 children out of the 3 to not receive any oranges in ${ }^3 C_2 = 3$ ways. The third child will receive all 20 oranges in $1^{20} = 1$ way.
$ { }^3 C_2 \times 1^{20} = 3 $

Number of ways 

$=$ Total $-($ One child receive no orange + two child receive no orange)

$$
\begin{aligned}
& =3^{20}-\left({ }^3 C_1\left(2^{20}-2\right)+{ }^3 C_2 1^{20}\right) \\\\
& =3483638676
\end{aligned}
$$

</details>

---

### Q101. (JEE MAIN 2023 · easy)

Number of integral solutions to the equation $$x+y+z=21$$, where $$x \ge 1,y\ge3,z\ge4$$, is equal to ____________.


**Answer:** 105

<details><summary>Solution</summary>

$\begin{aligned} & x+y+z=21 \\\\ & \because \quad x \geq 1, y \geq 3, y \geq 4 \\\\ & \therefore \quad x_1+y_1+z_1=13 \\\\ & \text { Number of solutions }={ }^{13+3-1} C_{3-1} \\\\ & ={ }^{15} C_2=\frac{15 \times 14}{2}=7 \times 15 \\\\ & =105\end{aligned}$

</details>

---

### Q102. (JEE MAIN 2023 · medium)

The total number of six digit numbers, formed using the digits 4, 5, 9 only and divisible by 6, is ____________.


**Answer:** 81

<details><summary>Solution</summary>

A number will be divisible by 6 iff the digit at the unit place of the number is divisible by 2 and sum of all digits of the number is divisible by 3 .

Units, place must be occupied by 4 and hence, at 
least one 4 must be there.

Possible combination of 4, 5, 9 are as follows :

.tg  {border-collapse:collapse;border-spacing:0;width:100%}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-0pky{border-color:inherit;text-align:left;vertical-align:top}

  
    4
    5
    9
    Total number
 of Number
  

  
    1
    1
    4
    $${{5!} \over {4!}} = 5$$
  
  
    1
    4
    1
    $${{5!} \over {4!}} = 5$$
  
  
    2
    2
    2
    $${{5!} \over {2!2!}} = 30$$
  
  
    3
    0
    3
    $${{5!} \over {2!3!}} = 10$$
  
  
    3
    3
    0
    $${{5!} \over {2!3!}} = 10$$
  
  
    4
    1
    1
    $${{5!} \over {3!}} = 20$$
  
  
    6
    0
    0
    $${{5!} \over {5!}} = 1$$
  

Total = 5 + 5 + 30 + 10 + 10 + 20 + 1 = 81.

</details>

---

### Q103. (JEE MAIN 2023 · medium)

The number of 3-digit numbers, that are divisible by either 2 or 3 but not divisible by 7, is ____________.


**Answer:** 514

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1le9xbqbh/6a03e2bb-e7c5-4885-abb8-b77d1c53361f/0699bad0-af86-11ed-8a80-c79017866e24/file-1le9xbqbi.png)

$A=$ Numbers divisible by 2

$B=$ Numbers divisible by 3

$C=$ Numbers divisible by 7

$n(A \cup B)=n(A)+n(B)-n(A \cap B)$

$=n(2)+n(3)-n(6)$

$n(A)=n(2)=100,102 \ldots ., 998=450$

$n(B)=n(3)=102,105, \ldots ., 999=30$

$n(A \cap B)=n(6)=102,108, \ldots ., 996=150$

$n(2$ or 3$)=450+300-150=600$

Now,

$n(\mathrm{~A} \cap C)=n(14)=112,126, \ldots ., 994=64$

$n(A \cap B \cap C)=n(42)=126,168, \ldots ., 966=21$

$n(B \cap C)=n(21)=105,126, \ldots \ldots, 987,=43$

$n(2$ or 3 not by 7$)=600-[64+43-21]$

$=514$

</details>

---

### Q104. (JEE MAIN 2023 · easy)

The number of words, with or without meaning, that can be formed using all the letters of the word ASSASSINATION so that the vowels occur together, is ___________.


**Answer:** 50400

<details><summary>Solution</summary>

Vowels : A,A,A,I,I,O

Consonants : S,S,S,S,N,N,T

$$ \therefore $$ Total number of ways in which vowels come together

$=\frac{8 !}{4 ! 2 !} \times \frac{6 !}{3 ! 2 !}=50400$

</details>

---

### Q105. (JEE MAIN 2023 · hard)

Let $\mathrm{A}=\left[\mathrm{a}_{i j}\right], \mathrm{a}_{i j} \in \mathbb{Z} \cap[0,4], 1 \leq i, j \leq 2$.

The number of matrices A such that the sum of all entries is a prime number $\mathrm{p} \in(2,13)$ is __________.


**Answer:** 204

<details><summary>Solution</summary>

$A=\left[\begin{array}{ll}a_{11} & a_{12} \\ a_{13} & a_{14}\end{array}\right]$

Such that $\Sigma a_{i i}=3,5,7$ or 11

Then for sum 3, the possible entries are $(0,0,0,3)$, $(0,0,1,2),(0,1,1,1)$.

Then total number of possible matrices

$$
=4+12+4
$$

$=20$

For sum 5 the possible entries are $(0,0,1,4)$, $(0,0,2,3),(0,1,2,2),(0,1,1,3)$ and $(1,1,1,2)$.

$\therefore $ Total possible matrices $=12+12+12+12+4=52$

For sum 7 the possible entries are $(0,0,3,4)$, $(0,2,2,3),(0,1,2,4),(0,1,3,3),(1,2,2,2)$, $(1,1,2,3)$ and $(1,1,1,4)$.

$\therefore $ Total possible matrices $=80$

For sum 11 the possible entries are $(0,3,4,4)$, $(1,2,4,4),(2,3,3,3),(2,2,3,4)$.

$\therefore $ Total number of matrices $=52$

$\therefore $ Total required matrices $=20+52+80+52$

$$
=204
$$

</details>

---

### Q106. (JEE MAIN 2023 · medium)

If ${ }^{2 n+1} \mathrm{P}_{n-1}:{ }^{2 n-1} \mathrm{P}_{n}=11: 21$,

then $n^{2}+n+15$ is equal to :


**Answer:** 45

<details><summary>Solution</summary>

$\frac{\frac{(2 n+1) !}{(n+2) !}}{\frac{(2 n-1) !}{(n-1) !}}=\frac{11}{21}$

$\frac{(2 n+1) 2 n}{(n+2)(n+1) n}=\frac{11}{21}$

$84 n+42=11\left(n^{2}+3 n+2\right)$

$11 n^{2}-51 n-20=0$

$(n-5)(11 n+4)=0$

$n=5, \frac{-4}{11}$ (Rejected $)$

$n^{2}+n+15=45$

</details>

---

### Q107. (JEE MAIN 2023 · medium)

Let 5 digit numbers be constructed using the digits $$0,2,3,4,7,9$$ with repetition allowed, and are arranged in ascending order with serial numbers. Then the serial number of the number 42923 is __________.


**Answer:** 2997

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1lelo42n9/53ce0458-9680-4b44-8466-08f8e9ec8d51/6747a240-b5fb-11ed-9b52-9b6c0357d10e/file-1lelo42na.png)

</details>

---

### Q108. (JEE MAIN 2023 · medium)

Number of 4-digit numbers that are less than or equal to 2800 and either divisible by 3 or by 11 , is equal to ____________.


**Answer:** 710

<details><summary>Solution</summary>

Numbers which are divisible by 3 (4 digit) and less than or equal to 2800

$=\frac{2799-1002}{3}+1=600$

Numbers which are divisible by 11 (4 digit) and less than or equal to 2800

$=\frac{2794-1001}{11}+1=164$

Numbers which are divisible by 33 (4 digit) and less than or equal to 2800

$=\frac{2772-1023}{33}+1=54$

$\therefore$ Total numbers = $600+164-54=710$

</details>

---

### Q109. (JEE MAIN 2023 · easy)

The number of seven digits odd numbers, that can
be formed using all the

seven digits 1, 2, 2, 2, 3, 3,
5 is ____________.


**Answer:** 240

<details><summary>Solution</summary>

$$.......1 \to {{6!} \over {2!3!}} = 60$$

$$.......3 \to {{6!} \over {3!}} = 120$$

$$.......5 \to {{6!} \over {3!2!}} = 60$$

Total = 240

</details>

---

### Q110. (JEE MAIN 2023 · medium)

Number of 4-digit numbers (the repetition of digits is allowed) which are made using the digits 1, 2, 3 and 5, and are divisible by 15, is equal to ___________.


**Answer:** 21

<details><summary>Solution</summary>

We have to make 4 digit numbers using the
digits, 1, 2, 3 and 5.

The unit digit of the 4 digit number will be 5.

![](https://app-content.cdn.examgoal.net/image/1lf61sqp4/9a9d5f7b-a4f5-43a8-8dd7-0303f78b9d4c/98f24a80-c130-11ed-8b61-5f07d5ca97fb/file-1lf61sqp5.png)

Now, the sum (x + y + z) should be of the (3p + 1).

Therefore, the possible cases are

(x, y, z) = (1, 1, 5), (1, 1, 2), (2, 2, 3), (2, 3, 5), (3, 3, 1) and
(5, 5, 3).

So, total arrangements are

For $(1,1,5) \rightarrow \frac{3 !}{2 !}=3 ;$ 

For $(1,1,2) \rightarrow \frac{3 !}{2 !}=3 ;$

For $(2,2,3) \rightarrow \frac{3 !}{2 !}=3 ;$ 

For $(2,3,5) \rightarrow 3 !=6 ;$

For $(3,3,1) \rightarrow \frac{3 !}{2 !}=3 ;$

For $(5,5,3) \rightarrow \frac{3 !}{2 !}=3 ;$

So, total number of arrangements $=3+3+3+6+3+3=$ 21

</details>

---

### Q111. (JEE MAIN 2023 · medium)

The total number of 4-digit numbers whose greatest common divisor with 54 is 2, is __________.


**Answer:** 3000

<details><summary>Solution</summary>

$$\gcd (a,54) = 2$$ when a is a 4 digit no.

And $$54 = 3 \times 3 \times 3 \times 2$$

So, $$a=$$ all even no. of 4 digits $$-$$ Even multiple of 3 (4 digits)

$$ = 4500 - 1500$$

$$ = 3000$$

</details>

---

### Q112. (JEE MAIN 2023 · medium)

If all the six digit numbers $$x_1\,x_2\,x_3\,x_4\,x_5\,x_6$$ with $$0< x_1 < x_2 < x_3 < x_4 < x_5 < x_6$$ are arranged in the increasing order, then the sum of the digits in the $$\mathrm{72^{th}}$$ number is _____________.


**Answer:** 32

<details><summary>Solution</summary>

$1 \ldots \ldots \ldots \ldots \ldots \rightarrow{ }^{8} C_{5}=56$

23 $\ldots\ldots\ldots\ldots\ldots\rightarrow{ }^{6} C_{4}=\frac{15}{71}$

$72^{\text {th }}$ number $=245678$

Sum $=32$

</details>

---

### Q113. (JEE MAIN 2023 · medium)

Five digit numbers are formed using the digits 1, 2, 3, 5, 7 with repetitions and are written in descending order with serial numbers. For example, the number 77777 has serial number 1. Then the serial number of 35337 is ____________.


**Answer:** 1436

<details><summary>Solution</summary>

Descending order means from highest to lowest.

$$\therefore$$ Descending order of digits 1, 2, 3, 5, 7 is = 7, 5, 3, 2, 1.

(1) Number starts with 7 :

![](https://app-content.cdn.examgoal.net/image/1le2g13sg/30377b8c-aded-4085-8900-acce8af1dc3b/e75d6700-ab68-11ed-b566-111c81fc645a/file-1le2g13sh.png)

$$\therefore$$ Total possible numbers start's with 7 are = ^{5}C_{1} $$\times$$ ^{5}C_{1} $$\times$$ ^{5}C_{1} $$\times$$ ^{5}C_{1} = 5^{4}

(2) Number of starts with 5 :

![](https://app-content.cdn.examgoal.net/image/1le2g1tke/43c45f16-3db2-4d80-a59f-b27d342fc2b4/fb46c0e0-ab68-11ed-b88f-0b6f40cc9ae6/file-1le2g1tkf.png)

$$\therefore$$ Total possible numbers start's with 5 are = ^{5}C_{1} $$\times$$ ^{5}C_{1} $$\times$$ ^{5}C_{1} $$\times$$ ^{5}C_{1} = 5^{4}

(3) Number starts with 37 :

![](https://app-content.cdn.examgoal.net/image/1le2g2ax4/3d119479-b1ac-4838-9b4e-8989ddd3f6de/08ae7480-ab69-11ed-b88f-0b6f40cc9ae6/file-1le2g2ax5.png)

$$\therefore$$ Total possible numbers starts with 3 and 7 are = ^{5}C_{1} $$\times$$ ^{5}C_{1} $$\times$$ ^{5}C_{1} = 5^{3}

(4) Number starts with 357 :

![](https://app-content.cdn.examgoal.net/image/1le2g2w2h/254b12e3-a7f2-4f3b-a4c0-bba7e60d20fc/1904bc90-ab69-11ed-b88f-0b6f40cc9ae6/file-1le2g2w2i.png)

$$\therefore$$ Total possible numbers starts with 357 are = ^{5}C_{1} $$\times$$ ^{5}C_{1} = 5^{2}

(5) Number starts with 355 :

![](https://app-content.cdn.examgoal.net/image/1le2g3fcm/c842699b-7c36-45e1-856a-a43d02492a13/27e9c160-ab69-11ed-b88f-0b6f40cc9ae6/file-1le2g3fcn.png)

$$\therefore$$ Total possible numbers starts with 355 are = ^{5}C_{1} $$\times$$ ^{5}C_{1} = 5^{2}

(6) Number starts with 3537 :

![](https://app-content.cdn.examgoal.net/image/1le2g48bm/5e3286ff-1f06-4186-a954-c8121f8cf64f/3e4b4730-ab69-11ed-b88f-0b6f40cc9ae6/file-1le2g48bn.png)

$$\therefore$$ Total possible numbers starts with 3537 are = ^{5}C_{1} = 5

(7) Number starts with 3535 :

![](https://app-content.cdn.examgoal.net/image/1le2g4qkb/9fafb3cc-ba1e-4c03-a575-be2b1b45a714/4c6274b0-ab69-11ed-b88f-0b6f40cc9ae6/file-1le2g4qkc.png)

$$\therefore$$ Total possible numbers starts with 3535 are = ^{5}C_{1} = 5

(8) Next number is 35337 which is the required number.

$$\therefore$$ Position of the number 35337 is = 5^{4} + 5^{4} + 5^{3} + 5^{2} + 5^{2} + 5 + 5 + 1 = 1436

</details>

---

### Q114. (JEE MAIN 2023 · medium)

A triangle is formed by X-axis, Y-axis and the line $$3x+4y=60$$. Then the number of points P(a, b) which lie strictly inside the triangle, where a is an integer and b is a multiple of a, is ____________.


**Answer:** 31

<details><summary>Solution</summary>

If x = 1, y = $57 \over 4 $ = 14.25

![](https://app-content.cdn.examgoal.net/image/1lef6kjms/0eda98c6-e556-46f8-a286-86afedde79c5/1920a240-b26a-11ed-a7d3-67cb923c1f9d/file-1lef6kjmt.png)
$(1,1)(1,2)-(1,14) \Rightarrow 14$ pts.

If $x=2, y=\frac{27}{2}=13.5$

$(2,2)(2,4) \ldots(2,12) \quad \Rightarrow 6$ pts.

If $\mathrm{x}=3, \mathrm{y}=\frac{51}{4}=12.75$

$(3,3)(3,6)-(3,12) \Rightarrow 4$ pts.

If $x=4, y=12$

$(4,4)(4,8) \quad \Rightarrow 2$ pts.

If $x=5 . y=\frac{45}{4}=11.25$

$(5,5),(5,10) \Rightarrow 2$ pts.

If $\mathrm{x}=6, \mathrm{y}=\frac{21}{2}=10.5$

$(6,6) \quad \Rightarrow 1 \mathrm{pt}$.

If $x=7, y=\frac{39}{4}=9.75$

$(7,7) \Rightarrow 1 \mathrm{pt}$.

If $x=8, y=9$

$(8,8) \quad \Rightarrow 1$ pt.

If $\mathrm{x}=9 \mathrm{y}=\frac{33}{4}=8.25 \Rightarrow$ no $\mathrm{pt}$.

Total $=31$ pts.

</details>

---

### Q115. (JEE MAIN 2023 · medium)

Suppose Anil's mother wants to give 5 whole fruits to Anil from a basket of 7 red apples, 5 white apples and 8 oranges. If in the selected 5 fruits, at least 2 oranges, at least one red apple and at least one white apple must be given, then the number of ways, Anil's mother can offer 5 fruits to Anil is ____________


**Answer:** 6860 OR 3

<details><summary>Solution</summary>

Total 8 oranges, 5 white apple and 7 red apple. 5 fruits needs to be selected.

**Case I**: 3 orange $+1$ red apple $+1$ white apple

$$
={ }^{8} C_{3} \times{ }^{7} C_{1} \times{ }^{5} C_{1}=1960
$$

**Case II** : 2 oranges $+2$ red apples $+1$ white apple.

$$
={ }^{8} C_{2} \times{ }^{7} C_{2} \times{ }^{5} C_{1}=2940
$$

**Case III** : 2 oranges $+1$ red apples $+2$ white apple.

$$
\begin{aligned}
& ={ }^{8} C_{2} \times{ }^{7} C_{1} \times{ }^{5} C_{2} \\\\
& =1960 \\\\
\text { Total } & =1960+2940+1960 \\\\
& =6860
\end{aligned}
$$

</details>

---

### Q116. (JEE MAIN 2023 · medium)

Let $$x$$ and $$y$$ be distinct integers where $$1 \le x \le 25$$ and $$1 \le y \le 25$$. Then, the number of ways of choosing $$x$$ and $$y$$, such that $$x+y$$ is divisible by 5, is ____________.


**Answer:** 120

<details><summary>Solution</summary>

Let $x+y=5 \lambda$

Possible cases are

$\begin{array}{llc}x & y & \text { Number of ways } \\ 5 \lambda(5,10,15,20,25) & 5 \lambda(5,10,15,20,25) & 20 \\ 5 \lambda+1(1,6,11,16,21) & 5 \lambda+4(4,9,14,19,24) & 25 \\ 5 \lambda+2(2,7,12,17,22) & 5 \lambda+3(3,8,13,18,23) & 25 \\ 5 \lambda+3(3,8,13,18,23) & 5 \lambda+2(2,7,12,17,22) & 25 \\ 5 \lambda+4(4,9,14,19,24) & 5 \lambda+1(1,6,11,16,21) & 25\end{array}$

Total number of ways $=20+25+25+25+25=120$

**Note :** In first case total number of ways = 20 as in the question given that the chosen $$x$$ and $$y$$ are distinct integers each time. So when you choose x as 5 then you can't choose y as 5. Possible values of y are (10, 15, 20, 25). So, here four possible pairs of (x, y) possible { (5, 10), (5, 15), (5, 20), (5, 25)}.

Similarly, four possible pairs of (x, y) possible each time when x = 10, 15, 20 and 25.

$$ \therefore $$ Total number of ways in the first case = 5 $$ \times $$ 4 = 20.

</details>

---

### Q117. (JEE MAIN 2023 · easy)

A boy needs to select five courses from 12 available courses, out of which 5 courses are language courses. If he can choose at most two language courses, then the number of ways he can choose five courses is __________


**Answer:** 546

<details><summary>Solution</summary>

Among 12 courses, 5 courses are of language.

$$\therefore$$ Remaining 7 are different courses.

Now, number of ways to select 5 courses where at most 2 language courses present.

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-c3ow{border-color:inherit;text-align:center;vertical-align:top}
.tg .tg-7btt{border-color:inherit;font-weight:bold;text-align:center;vertical-align:top}

  
    
    Language
    Different
    Number of ways
  

  
    Case 1
    0
    5
    $${}^5{C_0} \times {}^7{C_5}$$
  
  
    Case 2
    1
    4
    $${}^5{C_1} \times {}^7{C_4}$$
  
  
    Case 3
    2
    3
    $${}^5{C_2} \times {}^7{C_3}$$
  

$$\therefore$$ Total number of ways

$$ = {}^5{C_0} \times {}^7{C_5} + {}^5{C_1} \times {}^7{C_4} + {}^5{C_2} \times {}^7{C_3}$$

$$ = 546$$

</details>

---

### Q118. (JEE MAIN 2023 · medium)

The number of 9 digit numbers, that can be formed using all the digits of the number 123412341 so that the even digits occupy only even places, is ______________.


**Answer:** 60

<details><summary>Solution</summary>

Here, even digits are 2 and 4.

Number of digit "2" presents = 2

Number of digit "4" presents = 2

$$\therefore$$ Total even digits = 4

![](https://app-content.cdn.examgoal.net/image/1le2pxjq6/e260bc6f-c1c6-485e-abbc-aa68e85a10dd/9fbb03e0-ab8f-11ed-a599-53c07234da0d/file-1le2pxjq7.png)

$$\therefore$$ Total 4 even places presents.

Number of ways to put those 4 digits in those 4 places $$ = {{{}^4{C_4} \times 4!} \over {2!2!}} = {{4!} \over {2!2!}}$$

Now, remaining 5 digits (three 1 and two 3) can be put in those 5 places in $$ = {{{}^5{C_5} \times 5!} \over {3!2!}} = {{5!} \over {3!2!}}$$ ways.

$$\therefore$$ Total possible 9 digit numbers

$$ = {{4!} \over {2!2!}} \times {{5!} \over {3!2!}} = 60$$

</details>

---

### Q119. (JEE MAIN 2022 · medium)

The number of ways to distribute 30 identical candies among four children C_{1}, C_{2}, C_{3} and C_{4} so that C_{2} receives at least 4 and at most 7 candies, C_{3} receives at least 2 and at most 6 candies, is equal to :

A. 205
B. 615
C. 510
D. 430

**Answer:** D

<details><summary>Solution</summary>

By multinomial theorem, no. of ways to distribute 30 identical candies among four children C_{1}, C_{2} and C_{3}, C_{4}

= Coefficient of x^{30} in (x^{4} + x^{5} + .... + x^{7}) (x^{2} + x^{3} + .... + x^{6}) (1 + x + x^{2} ....)^{2}

= Coefficient of x^{24} in $${{(1 - {x^4})} \over {1 - x}}{{(1 - {x^5})} \over {1 - x}}{{{{(1 - {x^{31}})}^2}} \over {{{(1 - x)}^2}}}$$

= Coefficient of x^{24} in $$(1 - {x^4} - {x^5} + {x^9}){(1 - x)^{ - 4}}$$

$$ = {}^{27}{C_{24}} - {}^{23}{C_{20}} - {}^{22}{C_{19}} + {}^{18}{C_{15}} = 430$$

</details>

---

### Q120. (JEE MAIN 2022 · medium)

The total number of 5-digit numbers, formed by using the digits 1, 2, 3, 5, 6, 7 without repetition, which are multiple of 6, is :

A. 36
B. 48
C. 60
D. 72

**Answer:** D

<details><summary>Solution</summary>

To make a no. divisible by 3 we can use the digits
1,2,5,6,7 or 1,2,3,5,7.

 Using 1,2,5,6,7, number of even numbers is
 = 4 × 3 × 2 × 1 × 2 = 48

 Using 1,2,3,5,7, number of even numbers is
 = 4 × 3 × 2 × 1 × 1 = 24

 Required answer is 72.

</details>

---

### Q121. (JEE MAIN 2022 · medium)

The number of natural numbers lying between 1012 and 23421 that can be formed using the digits $$2,3,4,5,6$$ (repetition of digits is not allowed) and divisible by 55 is _________.


**Answer:** 6

<details><summary>Solution</summary>

**Case-I**

 When number is 4-digit number $(\overline{a b c d})$ here $d$ is fixed as 5

So, $(a, b, c)$ can be $(6,4,3),(3,4,6),(2,3,6)$, $(6,3,2),(3,2,4)$ or $(4,2,3)$

$\Rightarrow 6$ numbers

**Case-II**

 No number possible

</details>

---

### Q122. (JEE MAIN 2022 · medium)

The number of matrices of order $$3 \times 3$$, whose entries are either 0 or 1 and the sum of all the entries is a prime number, is __________.


**Answer:** 282

<details><summary>Solution</summary>

In a  $$3\times3$$  order matrix there are $$9$$ entries.

These nine entries are zero or one.

The sum of positive prime entries are $$2, 3, 5$$ or $$7$$.

Total possible matrices $$ = {{9!} \over {2!\,.\,7!}} + {{9!} \over {3!\,.\,6!}} + {{9!} \over {5!\,.\,4!}} + {{9!} \over {7!\,.\,2!}}$$

$$ = 34 + 84 + 126 + 36$$

$$ = 282$$

</details>

---

### Q123. (JEE MAIN 2022 · easy)

A class contains b boys and g girls. If the number of ways of selecting 3 boys and 2 girls from the class is 168 , then $$\mathrm{b}+3 \mathrm{~g}$$ is equal to ____________.


**Answer:** 17

<details><summary>Solution</summary>

$${}^b{C_3}\,.\,{}^g{C_2} = 168$$

$$ \Rightarrow {{b(b - 1)(b - 2)} \over 6}\,.\,{{g(g - 1)} \over 2} = 168$$

$$ \Rightarrow b(b - 1)(b - 2)\,\,\,\,\,\,g(g - 1) = {2^5}{.3^2}.7$$

$$ \Rightarrow b(b - 1)(b - 2)\,\,\,\,\,\,g(g - 1) = 6\,.\,7\,.\,8\,.\,3\,.\,2$$

$$\therefore$$ $$b = 8$$ and $$g = 3$$

$$\therefore$$ $$b + 3g = 17$$

</details>

---

### Q124. (JEE MAIN 2022 · medium)

Let $$S$$ be the set of all passwords which are six to eight characters long, where each character is either an alphabet from $$\{A, B, C, D, E\}$$ or a number from $$\{1,2,3,4,5\}$$ with the repetition of characters allowed. If the number of passwords in $$S$$ whose at least one character is a number from $$\{1,2,3,4,5\}$$ is $$\alpha \times 5^{6}$$, then $$\alpha$$ is equal to ___________.


**Answer:** 7073

<details><summary>Solution</summary>

If password is 6 character long, then

Total number of ways having atleast one number $$ = {10^6} - {5^6}$$

Similarly, if 7 character long $$ = {10^7} - {5^7}$$

and if 8-character long $$ = {10^8} - {5^8}$$

Number of password $$ = ({10^6} + {10^7} + {10^8}) - ({5^6} + {5^7} + {5^8})$$

$$ = {5^6}({2^6} + {5.2^7} + {25.2^8} - 1 - 5 - 25)$$

$$ = {5^6}(64 + 640 + 6400 - 31)$$

$$ = 7073 \times {5^6}$$

$$\therefore$$ $$\alpha  = 7073$$.

</details>

---

### Q125. (JEE MAIN 2022 · medium)

Numbers are to be formed between 1000 and 3000 , which are divisible by 4 , using the digits $$1,2,3,4,5$$ and 6 without repetition of digits. Then the total number of  such numbers is ____________.


**Answer:** 30

<details><summary>Solution</summary>

Here 1^{st} digit is 1 or 2 only

**Case-I**

If first digit is 1

Then last two digits can be 24, 32, 36, 52, 56, 64 

![](https://app-content.cdn.examgoal.net/image/1l97twac2/f9689a1f-abde-44d3-bf0b-1a1289bdd7bc/f788ec10-4b61-11ed-80b9-4154b7faa509/file-1l97twac3.png)

**Case – II **

If first digit is 2 then last two digit can be 16, 36,
56, 64 

![](https://app-content.cdn.examgoal.net/image/1l97tyhd1/d57389e9-902a-407f-843c-e06ca2c6e0b2/3494f950-4b62-11ed-80b9-4154b7faa509/file-1l97tyhd2.png)

Total ways = 12 + 18 = 30 ways

</details>

---

### Q126. (JEE MAIN 2022 · medium)

The number of 5-digit natural numbers, such that the product of their digits is 36 , is __________.


**Answer:** 180

<details><summary>Solution</summary>

Factors of 36 = 2^{2} . 3^{2} . 1

Five-digit combinations can be

(1, 2, 2, 3, 3) (1, 4, 3, 3, 1), (1, 9, 2, 2, 1)

(1, 4, 9, 11) (1, 2, 3, 6, 1) (1, 6, 6, 1, 1)

i.e., total numbers

$${{5!} \over {2!2!}} + {{5!} \over {2!2!}} + {{5!} \over {2!2!}} + {{5!} \over {3!}} + {{5!} \over {2!}} + {{5!} \over {3!2!}}$$

$$ = (30 \times 3) + 20 + 60 + 10 = 180$$.

</details>

---

### Q127. (JEE MAIN 2022 · medium)

The letters of the word 'MANKIND' are written in all possible orders and arranged in serial order as in an English dictionary. Then the serial number of the word 'MANKIND' is _____________.


**Answer:** 1492

<details><summary>Solution</summary>

Step 1 :

Write all the alphabets in alphabetical order.

![](https://app-content.cdn.examgoal.net/image/1l79egidm/a6690954-7aeb-421e-841b-1c4509718aab/ba67f6a0-24a6-11ed-8d2e-5f0df5271c2d/file-1l79egidn.png)

Step 2 :

Give a number to each alphabet starting from 0 in alphabetical order.

![](https://app-content.cdn.examgoal.net/image/1l79eif4t/9c168fac-5b9a-40c7-962f-9e1a2098a816/ef849cd0-24a6-11ed-8d2e-5f0df5271c2d/file-1l79eif4u.png)

Step 3 :

In word "MANKIND" first alphabet is "M" which is present in the 4^{th} position in the Alphabet Box. And after "M", in the word "MANKIND" there are 6 alphabets "ANKIND" which can be arrange in $${{6!} \over {2!}}$$ ways. Here $$2!$$ present  because two N presents.

So for alphabet "M" we write $$4.{{6!} \over {2!}}$$

Step 4 :

As in word "MANKIND" we calculated "M", so delete "M" from alphabet box and check remaining alphabets got right numbers or not in alphabet box.

As you can see after deleting "M", 4^{th} position in the alphabet box is missing so we create a new alphabet box.

![](https://app-content.cdn.examgoal.net/image/1l79em0gg/97d3fb7a-f64e-4c46-bfbe-808b4622d7eb/536acd00-24a7-11ed-8d2e-5f0df5271c2d/file-1l79em0gh.png)

Step 5 :

Now next alphabet after "M" in word "MANKIND" is "A" which is present in the 0^{th} position in the new alphabet box. And after "A" in the word "MANKIND" there are 5 alphabets "NKIND" which can be arrange in $${{5!} \over {2!}}$$ ways.

So, for alphabet "A" we write $$0.{{5!} \over {2!}}$$

Step 6 :

Now in word "MANKIND" we calculated "A", so delete "A" from previous new alphabet box and check remaining alphabets got right numbers or not in alphabet box.

As you can see after deleting "A", 0^{th} positioin in the alphabet box is missing, so we have to create a new alphabet box.

![](https://app-content.cdn.examgoal.net/image/1l79ep4sk/1aa80241-a0dc-436c-8af5-3fbdc96cf0a2/aa31c440-24a7-11ed-8d2e-5f0df5271c2d/file-1l79ep4sl.png)

Step 7 :

Now next alphabet after "A" in word "MANKIND" is "N" which is present in the 3^{rd} and 4^{th} position in the alphabet box. We have to choose minimum position for "N" in the alphabet box. So, we choose 3^{rd} position "N". And after "N" in the word "MANKIND" there are 4 alphabets "KIND" which can be arrange $${{4!} \over {2!}}$$ ways. Here $$2!$$ used because of 2 N's (one "N" is that "N" which we are considering and other "N" which is present in the word "KIND")

So for alphabet "N" we write $$3\, \times \,{{4!} \over {2!}}$$

Step 8 :

Now in word "MANKIND" we calculated "N", so delete 3^{rd} "N" from alphabet box and check remaining alphabets got right number or not in alphabet box. As you can see after deleting 3^{rd} "N", 3^{rd} position is missing in the alphabet box so we have to create a new alphabet box.

![](https://app-content.cdn.examgoal.net/image/1l79ewvv3/7e732731-8eaf-4f1e-91a2-d2f8288f1660/81c4fdf0-24a8-11ed-8d2e-5f0df5271c2d/file-1l79ewvv4.png)

Step 9 :

Now next alphabet after "N" in word "MANKIND" is "K" which is present at the 2^{nd} position in the new alphabet box. And after "K" in the word "MANKIND" there are 3 alphabets "IND" which we can arrange $$3!$$ ways.

So for alphabet "K" we write $$2\times3!$$

Step 10 :

Now, in word "MANKIND" we calculated "K", so delete "K" from alphabet box and check remaining alphabets got right number or not in alphabet box. As you can see after deleting "K", 2^{nd} position in the alphabet box is missing so we have to create a new alphabet box.

![](https://app-content.cdn.examgoal.net/image/1l79f1t81/275df426-ebcd-42da-bccc-f9c7f09fddb4/0ac6b120-24a9-11ed-8d2e-5f0df5271c2d/file-1l79f1t82.png)

Step 11 :

Now next alphabet after "K" in word "MANKIND" is "I" which is present at 1^{st} position in the new alphabet box. And after "I" in the word "MANKIND" there are 2 alphabets "ND" which we can arrange in $$2!$$ ways.

So for alphabet "I" we write $$1\times2!$$

Step 12 :

Now in word "MANKIND" we calculated "I", so delete "I" from alphabet box and check remaining alphabets got right numbers or not in alphabet box. As you can see after deleting "I", 1^{st} position in the alphabet box is missing so we have to create a new alphabet box.

![](https://app-content.cdn.examgoal.net/image/1l79f4997/9a6ce487-3cbd-4e4f-822e-42b6ff66ac73/4ec74ab0-24a9-11ed-8d2e-5f0df5271c2d/file-1l79f4998.png)

Step 13 :

Now next alphabet after "I" in word "MANKIND" is "N" which is present at 1^{st} position in the new alphabet box. And after "N" in the word "MANKIND" there is 1 alphabet "D" which we can arrange in $$1!$$ ways.

So for alphabet "N" we write $$1\times1!$$.

Step 14 :

Now in word "MANKIND" we calculated "N", so delete "N" from alphabet box and check remaining alphabets got right numbering or not in alphabet box. As you can see after deleting "N", remaining alphabet "D" got correct numbering so new alphabet box will be same.

![](https://app-content.cdn.examgoal.net/image/1l79f79sr/bdabc9fc-26b6-4f3a-9eaa-4b6346d15d96/a2a022b0-24a9-11ed-8d2e-5f0df5271c2d/file-1l79f79ss.png)

Step 15 :

Now next alphabet after "N" in word "MANKIND" is "D" which is present at the 0^{th} position in the new alphabet box. And after "D" in the word "MANKIND" there is no alphabet so it is the last alphabet.

So for last alphabet we always write $$0!$$

$$\therefore$$ Position of the word "MANKIND" in the dictionary

$$ = 4\,.\,{{6!} \over {2!}} + 0\,.\,{{5!} \over {2!}} + 3\,.\,{{4!} \over {2!}} + 2\,.\,3!\, + 1\,.\,2!\, + \,1\,.\,1!\, + \,0!$$

$$ = 1440 + 0 + 36 + 12 + 2 + 1 + 1$$

$$ = 1492$$

</details>

---

### Q128. (JEE MAIN 2022 · medium)

The number of 6-digit numbers made by using the digits 1, 2, 3, 4, 5, 6, 7, without repetition and which are multiple of 15 is ____________.


**Answer:** 360

<details><summary>Solution</summary>

A number is multiple of 15 when the number is divisible by 5 and sum of digits of the number is divisible by 3.

![](https://app-content.cdn.examgoal.net/image/1l65uqr2z/3aa8732e-2bc7-4c8a-a45b-f53f925f4291/0f4fb6b0-0ee7-11ed-a7de-eff776fdb55c/file-1l65uqr30.png)

Among 1, 2, 3, 4, 5, 6, 7 unit place is filled with 5 so it is multiple of 5.

Now to make it divisible by 3, take remaining 5 digits such a way that sum becomes divisible by 3.

Remaining 5 digits can be

(1) 1, 2, 3, 4, 6

Here sum = 1 + 2 + 3 + 4 + 6 + 5 = 21 (divisible by 3)

This 5 digits can be filled in those 5 placed without repetition in 5 $$\times$$ 4 $$\times$$ 3 $$\times$$ 2 $$\times$$ 1 = 51 = 120 ways

(2) 2, 3, 4, 6, 7

Here sum = 2 + 3 + 4 + 6 + 7 + 5 = 27 (divisible by 3)

$$\therefore$$ Number of ways = 51 = 120

(3) 1, 2, 3, 6, 7

Here sum = 1 + 2 + 3 + 6 + 7 + 5 = 24 (divisible by 3)

$$\therefore$$ Number of ways = 51 = 120

$$\therefore$$ Total possible 6 digit numbers divisible by 15

= 120 + 120 + 120 = 360

</details>

---

### Q129. (JEE MAIN 2022 · medium)

The total number of four digit numbers such that each of first three digits is divisible by the last digit, is equal to ____________.


**Answer:** 1086

<details><summary>Solution</summary>

If unit digit is 1 then $\rightarrow 9 \times$ s $10 \times 10=900$ numbers 

If unit digit is 2 then $\rightarrow 4 \times 5 \times 5=100$ numbers 

If unit digit is 3 then $\rightarrow 3 \times 4 \times 4=48$ numbers

 If unit digit is 4 then $\rightarrow 2 \times 3 \times 3=18$ numbers

 If unit digit is 5 then $\rightarrow 1 \times 2 \times 2=4$ numbers 

If unit digit is 6 then $\rightarrow 1 \times 2 \times 2=4$ numbers

For $7,8,9 \rightarrow 4+4+4=12$ Numbers

Total $=1086$ Numbers

</details>

---

### Q130. (JEE MAIN 2022 · medium)

Let b_{1}b_{2}b_{3}b_{4} be a 4-element permutation with b_{i} $$\in$$ {1, 2, 3, ........, 100} for 1 $$\le$$ i $$\le$$ 4 and b_{i} $$\ne$$ b_{j} for i $$\ne$$ j, such that either b_{1}, b_{2}, b_{3} are consecutive integers or b_{2}, b_{3}, b_{4} are consecutive integers. Then the number of such permutations b_{1}b_{2}b_{3}b_{4} is equal to ____________.


**Answer:** 18915

<details><summary>Solution</summary>

There are 98 sets of three consecutive integer and 97 sets of four consecutive integers.

Using the principle of inclusion and exclusion,

Number of permutations of $b_{1} b_{2} b_{3} b_{4}=$ Number of permutations when $b_{1} b_{2} b_{3}$ are consecutive + Number of permutations when $b_{2} b_{3} b_{4}$ are consecutive - Number of permutations when $b_{1} b_{2}$ $b_{3} b_{4}$ are consecutive

$=97 \times 98+97 \times 98-97=97 \times 195=18915$.

</details>

---

### Q131. (JEE MAIN 2022 · medium)

Let A be a matrix of order 2 $$\times$$ 2, whose entries are from the set {0, 1, 2, 3, 4, 5}. If the sum of all the entries of A is a prime number p, 2 < p < 8, then the number of such matrices A is ___________.


**Answer:** 180

<details><summary>Solution</summary>

$$\because$$ Sum of all entries of matrix A must be prime p such that 2 If sum is 3 then possible entries are (0, 0, 0, 3), (0, 0, 1, 2) or (0, 1, 1, 1).

$$\therefore$$ Total number of matrices = 4  + 4 + 12 = 20

If sum of 5 then possible entries are

(0, 0, 0, 5), (0, 0, 1, 4), (0, 0, 2, 3), (0, 1, 1, 3), (0, 1, 2, 2) and (1, 1, 1, 2).

$$\therefore$$ Total number of matrices = 4 + 12 + 12 + 12 + 12 + 4 = 56

If sum is 7 then possible entries are

(0, 0, 2, 5), (0, 0, 3, 4), (0, 1, 1, 5), (0, 3, 3, 1), (0, 2, 2, 3), (1, 1, 1, 4), (1, 2, 2, 2), (1, 1, 2, 3) and (0, 1, 2, 4).

Total number of matrices with sum 7 = 104

$$\therefore$$ Total number of required matrices

= 20 + 56 + 104

= 180

</details>

---

### Q132. (JEE MAIN 2022 · medium)

The number of ways, 16 identical cubes, of which 11 are blue and rest are red, can be placed in a row so that between any two red cubes there should be at least 2 blue cubes, is _____________.


**Answer:** 56

<details><summary>Solution</summary>

First we arrange 5 red cubes in a row and assume
x_{1}, x_{2}, x_{3}, x_{4}, x_{5} and x_{6} number of blue cubes
between them

![](https://app-content.cdn.examgoal.net/image/1lc3zecxi/95ec386f-1c04-46f9-b1e8-eca213646d74/ff4a6070-84a8-11ed-9e2c-bf48676ab5eb/file-1lc3zecxj.png)

Here, $x_1+x_2+x_3+x_4+x_5+x_6=11$ and $x_2, x_3, x_4, x_5 \geq 2$

So $x_1+x_2+x_3+x_4+x_5+x_6=3$

No. of solutions $={ }^8 C_5=56$

</details>

---

### Q133. (JEE MAIN 2022 · hard)

The total number of 3-digit numbers, whose greatest common divisor with 36 is 2, is ___________.


**Answer:** 150

<details><summary>Solution</summary>

$$\because$$ x $$\in$$ [100, 999], x $$\in$$ N

Then $${x \over 2}$$ $$\in$$ [50, 499], $${x \over 2}$$ $$\in$$ N

Number whose G.C.D. with 18 is 1 in this range have the required condition. There are 6 such number from 18 $$\times$$ 3 to 18 $$\times$$ 4. Similarly from 18 $$\times$$ 4 to 18 $$\times$$ 5 ......., 26 $$\times$$ 18 to 27 $$\times$$ 18

$$\therefore$$ Total numbers = 24 $$\times$$ 6 + 6 = 150

The extra numbers are 53, 487, 491, 493, 497 and 499.

</details>

---

### Q134. (JEE MAIN 2022 · medium)

There are ten boys B_{1}, B_{2}, ......., B_{10} and five girls G_{1}, G_{2}, ........, G_{5} in a class. Then the number of ways of forming a group consisting of three boys and three girls, if both B_{1} and B_{2} together should not be the members of a group, is ___________.


**Answer:** 1120

<details><summary>Solution</summary>

Number of ways when B_{1} and B_{2} are not together

= Total number of ways of selecting 3 boys $$-$$ B_{1} and B_{2} are together

= ^{10}C_{3} $$-$$ ^{8}C_{1}

= $${{10\,.\,9\,.\,8} \over {1\,.\,2\,.\,3}} - 8$$

= 112

Number of ways to select 3 girls = ^{5}C_{3} = 10

$$\therefore$$ Total number of ways = 112 $$\times$$ 10 = 1120

</details>

---

### Q135. (JEE MAIN 2022 · medium)

The total number of three-digit numbers, with one digit repeated exactly two times, is ______________.


**Answer:** 243

<details><summary>Solution</summary>

$$C - 1:$$ All digits are non-zero

$${}^9{C_2}\,.\,2\,.\,{{3!} \over 2} = 216$$

$$C - 2$$ : One digit is 0

$$0,\,0,\,x \Rightarrow {}^9{C_1}\,.\,1 = 9$$

$$0,x,\,x \Rightarrow {}^9{C_1}\,.\,2 = 18$$

Total $$ = 216 + 27 = 243$$

</details>

---

### Q136. (JEE MAIN 2022 · medium)

The number of 3-digit odd numbers, whose sum of digits is a multiple of 7, is _____________.


**Answer:** 63

<details><summary>Solution</summary>

For odd number unit place shall be $1,3,5,7$ or 9 .

$\therefore$ x y 1, x y 3, x y 5, x y 7, x y 9 are the type of numbers. numbers.

If $x \,y\, 1$ then $x+y=6,13,20$... Cases are required

i.e., $6+6+0+\ldots=12$ ways

If $x \, y \,3$ then

$x+y=4,11,18, \ldots$ Cases are required

i.e., $4+8+1+0 \ldots=13$ ways

Similarly for $x \,y \,5$, we have $x+y=2,9,16, \ldots$

i.e., $2+9+3=14$ ways

for $x \,y$ we have

$x+y=0,7,14, \ldots$

i.e., $0+7+5=12$ ways

And for $x$ y we have

$$
x+y=5,12,19 \ldots
$$

i.e., $5+7+0 \ldots=12$ ways

$\therefore$ Total 63 ways

</details>

---

### Q137. (JEE MAIN 2022 · medium)

Let A be a 3 $$\times$$ 3 matrix having entries from the set {$$-$$1, 0, 1}. The number of all such matrices A having sum of all the entries equal to 5, is ___________.


**Answer:** 414

<details><summary>Solution</summary>

**Case-I**: 

$\begin{aligned} 1 & \rightarrow 7 \text { times } \\\\ \text { and }-1 & \rightarrow 2 \text { times } \end{aligned}$

number of possible marrix $=\frac{9 !}{7 ! 2 !}=36$

**Case-II**: 

$1 \rightarrow 6$ times,

$-1 \rightarrow 1$ times

and $0 \rightarrow 2$ times

number of possible marrix $=\frac{9 !}{6 ! 2 !}=252$

**Case-III**: 

$ 1 \rightarrow 5$ times,

and $0 \rightarrow 4$ times

number of possible marrix $=\frac{9 !}{5 ! 4 !}=126$

Hence total number of all such matrix $A$ $=414$

</details>

---

### Q138. (JEE MAIN 2022 · hard)

The number of 7-digit numbers which are multiples of 11 and are formed using all the digits 1, 2, 3, 4, 5, 7 and 9 is _____________.


**Answer:** 576

<details><summary>Solution</summary>

Digits are $1,2,3,4,5,7,9$

Multiple of $11 \rightarrow$ Difference of sum at even and odd place is divisible by 11 .

Let number of the form **abcdefg**

$$
\begin{aligned}
&\therefore(\mathrm{a}+\mathrm{c}+\mathrm{e}+\mathrm{g})-(\mathrm{b}+\mathrm{d}+\mathrm{f})=11 \mathrm{x} \\\\
&\mathrm{a}+\mathrm{b}+\mathrm{c}+\mathrm{d}+\mathrm{e}+\mathrm{f}=31 \\\\
&\therefore \text { either } \mathrm{a}+\mathrm{c}+\mathrm{e}+\mathrm{g}=21 \text { or } 10 \\\\
&\therefore \mathrm{b}+\mathrm{d}+\mathrm{f}=10 \text { or } 21
\end{aligned}
$$

**Case-1**

$$
\begin{aligned}
&a+c+e+g=21 \\\\
&b+d+f=10 \\\\
&(b, d, f) \in\{(1,2,7)(2,3,5)(1,4,5)\} \\\\
&(a, c, e, g) \in\{(1,4,7,9),(3,4,5,9),(2,3,7,9)\}
\end{aligned}
$$

**Case-2**

$$
\begin{aligned}
&\mathrm{a}+\mathrm{c}+\mathrm{e}+\mathrm{g}=10 \\\\
&\mathrm{~b}+\mathrm{d}+\mathrm{f}=21 \\\\
&(\mathrm{a}, \mathrm{b}, \mathrm{e}, \mathrm{g}) \in\{1,2,3,4)\} \\\\
&(\mathrm{b}, \mathrm{d}, \mathrm{f}) \&\{(5,7,9)\} \\\\
&\therefore \text { Total number in case } 2=3 ! \times 4 !=144 \\\\
&\therefore \text { Total numbers }=144+432=576
\end{aligned}
$$

</details>

---

### Q139. (JEE MAIN 2022 · medium)

In an examination, there are 5 multiple choice questions with 3 choices, out of which exactly one is correct. There are 3 marks for each correct answer, $$-$$2 marks for each wrong answer and 0 mark if the question is not attempted. Then, the number of ways a student appearing in the examination gets 5 marks is ____________.


**Answer:** 40

<details><summary>Solution</summary>

Let student marks $x$ correct answers and $y$ incorrect. So

$3 x-2 y=5$ and $x+y \leq 5$ where $x, y \in \mathrm{W}$

Only possible solution is $(x, y)=(3,2)$

Students can mark correct answers by only one choice but for an incorrect answer, there are two choices. So total number of ways of scoring 5 marks $={ }^{5} C_{3}(1)^{3} \cdot(2)^{2}=40$

</details>

---

### Q140. (JEE ADVANCED 2022 · hard)

Consider 4 boxes, where each box contains 3 red balls and 2 blue balls. Assume that all 20 balls are distinct. In how many different ways can 10 balls be chosen from these 4 boxes so that from each box at least one red ball and one blue ball are chosen ?

A. 21816
B. 85536
C. 12096
D. 156816

**Answer:** A

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1lf7f1wc5/b74dc1cb-8196-490e-a64f-6d45978148f9/36e9e250-c1f1-11ed-bda4-d9fc3ff06de6/file-1lf7f1wc6.png)

**Case 1 :**

Among four bags from one bag 4 balls are taken. Number of ways of chosing one bag from 4 bags = $${}^4{C_1}$$

From this bag number of ways of taking 4 balls are

(a) 3 Red and 1 Blue balls, which can be chosen in $${}^3{C_3} \times {}^2{C_1}$$ ways.

(b) 2 Red and 2 Blue balls, which can be chosen in $${}^3{C_2} \times {}^2{C_2}$$ ways.

$$ \therefore $$ Total number of ways of choosing this 4 balls from this bag =  $${}^4{C_1}$$$$\left( {{}^3{C_3} \times {}^2{C_1} + {}^3{C_2} \times {}^2{C_2}} \right)$$

Now, two balls are taken from remaining three bags.

From each bag two balls can be taken in $${{}^3{C_1} \times {}^2{C_1}}$$ ways.

So, for three bags two balls can be taken in $${\left( {{}^3{C_1} \times {}^2{C_1}} \right)^3}$$ ways.

$$ \therefore $$ Total number of ways of chosing 10 balls from these four bags

= $${}^4{C_1}$$$$\left( {{}^3{C_3} \times {}^2{C_1} + {}^3{C_2} \times {}^2{C_2}} \right)$$ $$ \times $$ $${\left( {{}^3{C_1} \times {}^2{C_1}} \right)^3}$$

**Case 2 :**

Among four bags from two bags 3 balls are taken. Number of ways of chosing two bags from 4 bags = $${}^4{C_2}$$

From each bag, number of ways of taking 3 balls are

(a) 2 Red and 1 Blue balls, which can be chosen in $${}^3{C_2} \times {}^2{C_1}$$ ways.

(b) 1 Red and 2 Blue balls, which can be chosen in $${}^3{C_1} \times {}^2{C_2}$$ ways.

So, for two bags three balls can be taken in $${\left( {{}^3{C_2} \times {}^2{C_1} + {}^3{C_1} \times {}^2{C_2}} \right)^2}$$ ways.

$$ \therefore $$ Total number of ways of choosing this 3 balls from this two bags =  $${}^4{C_2}$$$${\left( {{}^3{C_2} \times {}^2{C_1} + {}^3{C_1} \times {}^2{C_2}} \right)^2}$$

Now, two balls are taken from remaining two bags.

From each bag two balls can be taken in $${{}^3{C_1} \times {}^2{C_1}}$$ ways.

So, for two bags two balls can be taken in $${\left( {{}^3{C_1} \times {}^2{C_1}} \right)^2}$$ ways.

$$ \therefore $$ Total number of ways of chosing 10 balls from these four bags

= $${}^4{C_2}$$$${\left( {{}^3{C_2} \times {}^2{C_1} + {}^3{C_1} \times {}^2{C_2}} \right)^2}$$ $$ \times $$ $${\left( {{}^3{C_1} \times {}^2{C_1}} \right)^2}$$

From Case 1 and Case 2, total number of ways of chosing 10 balls from these 4 boxes so that from each box at least one red ball and one blue ball are chosen

= $${}^4{C_1}$$$$\left( {{}^3{C_3} \times {}^2{C_1} + {}^3{C_2} \times {}^2{C_2}} \right)$$ $$ \times $$ $${\left( {{}^3{C_1} \times {}^2{C_1}} \right)^3}$$

+ $${}^4{C_2}$$$${\left( {{}^3{C_2} \times {}^2{C_1} + {}^3{C_1} \times {}^2{C_2}} \right)^2}$$ $$ \times $$ $${\left( {{}^3{C_1} \times {}^2{C_1}} \right)^2}$$

$$
\begin{aligned}
& =4(5)(6)^3+6(3 \times 2+3)^2(6)^2 \\\\
& =4320+17496 \\\\
& =21816
\end{aligned}
$$

</details>

---

### Q141. (JEE ADVANCED 2022 · medium)

The number of 4-digit integers in the closed interval [2022, 4482] formed by using the digits $$0,2,3,4,6,7$$ is _________.


**Answer:** 569

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l7upxhst/da4b2380-d014-46b6-9317-320e4e3c2adc/0cc600d0-3060-11ed-be02-29ec3fdd6583/file-1l7upxhsu.png)

This is a 4-digit integer whose 0th digit called D, 10th digit called C, 100th digit called B and 1000th digit called A.

Given range for possible number is 2022 to 4482.

So, position A can have digits 2, 3 or 4.

0, 6 and 7 can't put in A as number starts with 0, 6 or 7 don't fall in the range between 2022 to 4482.

So, Position A can be filled with 2, 3 or 4 in $${}^3{C_1} = 3$$ ways.

Position B can be filled by one of 0, 2, 3, 4, 6, 7

So, total possible ways for position B = $${}^6{C_1} = 6$$ ways

Similarly, Position C can be filled in $${}^6{C_1} = 6$$ ways

Position D can be filled in $${}^6{C_1} = 6$$ ways

$$\therefore$$ Total possible integer numbers starting with 2 or 3 or 4

$$ = 3 \times 6 \times 6 \times 6 = 3 \times 216 = 648$$

Now lets find those numbers which starts with 2 and 4 but don't fall in the range between 2022 to 4482.

Situation 1 :

![](https://app-content.cdn.examgoal.net/image/1l7uq0oxe/0c0ea2b8-2e3d-4c2d-bf01-83cb7665cadf/65b4e120-3060-11ed-be02-29ec3fdd6583/file-1l7uq0oxf.png)

$$\therefore$$ Total possible numbers starting with 200 are = 6

Situation 2 :

![](https://app-content.cdn.examgoal.net/image/1l7uq0aph/16a9da3a-2f0c-465d-80fa-9fb5a68e83d5/5ab8d650-3060-11ed-be02-29ec3fdd6583/file-1l7uq0api.png)

$$\therefore$$ Total possible number in this case = 1

Situation 3 :

![](https://app-content.cdn.examgoal.net/image/1l7upzqva/a600e94b-d185-4bb2-b37e-d6fce2fabce6/4b65a660-3060-11ed-be02-29ec3fdd6583/file-1l7upzqvb.png)

$$\therefore$$ Total numbers in this case $$ = 2 \times 6 \times 6 = 72$$

$$\therefore$$ Total number that don't fall in the range 2022 to 4482 which starts with 2 or 4 are

$$= 6 + 1 + 72 = 79$$

$$\therefore$$ Total numbers falls in the range 2022 to 4482

$$=648-79$$

$$=569$$

</details>

---

### Q142. (JEE MAIN 2021 · medium)

Let P_{1}, P_{2}, ......, P_{15} be 15 points on a circle. The number of distinct triangles formed by points P_{i}, P_{j}, P_{k} such that i +j + k $$\ne$$ 15, is :

A. 12
B. 419
C. 443
D. 455

**Answer:** C

<details><summary>Solution</summary>

Total number of triangles = $${}^{15}{C_3}$$

i + j + k = 15 (Given)

![](https://app-content.cdn.examgoal.net/image/1kwoq1bj3/a1cd0f3a-86a8-4d72-98ac-6d132a8be6f4/621a22f0-534d-11ec-9cbb-695a838b20fb/file-1kwoq1bj4.png)
Number of possible triangles using the vertices P_{i}, P_{j}, P_{k} such that i + j + k $$\ne$$ 15 is equal to $${}^{15}{C_3}$$ $$-$$ 12 = 443

Option (c)

</details>

---

### Q143. (JEE MAIN 2021 · easy)

If $${}^n{P_r} = {}^n{P_{r + 1}}$$ and $${}^n{C_r} = {}^n{C_{r - 1}}$$, then the value of r is equal to :

A. 1
B. 4
C. 2
D. 3

**Answer:** C

<details><summary>Solution</summary>

$${}^n{P_r} = {}^n{P_{r + 1}} \Rightarrow {{n!} \over {(n - r)!}} = {{n!} \over {(n - r - 1)!}}$$

$$ \Rightarrow (n - r) = 1$$ .....(1)

$${}^n{C_r} = {}^n{C_{r - 1}}$$

$$ \Rightarrow {{n!} \over {r!(n - r)!}} = {{n!} \over {(r - 1)!(n - r + 1)!}}$$

$$ \Rightarrow {1 \over {r(n - r)!}} = {1 \over {(n - r + 1)(n - r)!}}$$

$$ \Rightarrow n - r + 1 = r$$

$$ \Rightarrow n + 1 = 2r$$ ..... (2)

From (1) and (2), $$  2r - 1 - r = 1 \Rightarrow r = 2$$

</details>

---

### Q144. (JEE MAIN 2021 · medium)

The sum of all the 4-digit distinct numbers that can be formed with the digits 1, 2, 2 and 3 is :

A. 26664
B. 122664
C. 122234
D. 22264

**Answer:** A

<details><summary>Solution</summary>

Total possible numbers using 1, 2, 2 and 3 is

= $${{4!} \over {2!}}$$ = 12

When unit place is 1, the total possible numbers using remaining 2, 2 and 3 are

= $${{3!} \over {2!}}$$ = 3

When unit place is 2, the total possible numbers using remaining 1, 2 and 3 are

= 3! = 6

When unit place is 3, the total possible numbers using remaining 1, 2 and 2 are

= $${{3!} \over {2!}}$$ = 3

$$ \therefore $$ Sum of unit places of all (3 + 6 + 3) 12 numbers is 

= ( 1$$ \times $$3 + 2$$ \times $$6 + 3$$ \times $$3)

Similarly,

When 10^{th} place is 1, the total possible numbers using remaining 2, 2 and 3 are

= $${{3!} \over {2!}}$$ = 3

When 10^{th} place is 2, the total possible numbers using remaining 1, 2 and 3 are

= 3! = 6

When 10^{th} place is 3, the total possible numbers using remaining 1, 2 and 2 are

= $${{3!} \over {2!}}$$ = 3

$$ \therefore $$ Sum of 10^{th} places of all (3 + 6 + 3) 12 numbers is 

= ( 1$$ \times $$3 + 2$$ \times $$6 + 3$$ \times $$3) $$ \times $$ 10

Similarly,

Sum of 100^{th} places of all (3 + 6 + 3) 12 numbers is 

= ( 1$$ \times $$3 + 2$$ \times $$6 + 3$$ \times $$3) $$ \times $$ 100

and Sum of 1000^{th} places of all (3 + 6 + 3) 12 numbers is 

= ( 1$$ \times $$3 + 2$$ \times $$6 + 3$$ \times $$3) $$ \times $$ 1000

$$ \therefore $$ Total sum = ( 1$$ \times $$3 + 2$$ \times $$6 + 3$$ \times $$3) + ( 1$$ \times $$3 + 2$$ \times $$6 + 3$$ \times $$3) $$ \times $$ 10 

+ ( 1$$ \times $$3 + 2$$ \times $$6 + 3$$ \times $$3) $$ \times $$ 100 + ( 1$$ \times $$3 + 2$$ \times $$6 + 3$$ \times $$3) $$ \times $$ 1000

= (3 + 12 + 9) (1 + 10 + 100 + 1000) = 1111 $$ \times $$ 24 = 26664

</details>

---

### Q145. (JEE MAIN 2021 · medium)

If the sides AB, BC and CA of a triangle ABC have 3, 5 and 6 interior points respectively, then the total number of triangles that can be constructed using these points as vertices, is equal to :

A. 240
B. 360
C. 333
D. 364

**Answer:** C

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1kq43jyux/e77ccdc3-ca66-48e2-9b73-6e219741f000/7d74b9a0-d12c-11eb-bdce-9d5b826a16d8/file-1kq43jyuy.jpg)

Total number of triangles

= $${}^{14}{C_3} - {}^3{C_3} - {}^5{C_3} - {}^6{C_3}$$

= 364 – 31 = 333

</details>

---

### Q146. (JEE MAIN 2021 · easy)

Team 'A' consists of 7 boys and n girls and Team 'B' has 4 boys and 6 girls. If a total of 52 single matches can be arranged between these two teams when a boy plays against a boy and a girl plays against a girl, then n is equal to :

A. 5
B. 2
C. 4
D. 6

**Answer:** C

<details><summary>Solution</summary>

Total matches between boys of both team = $${}^7{C_1} \times {}^4{C_1} = 28$$

Total matches between girls of both team = $${}^n{C_1}\,{}^6{C_1} = 6n$$

Now, 28 + 6n = 52

$$ \Rightarrow $$ n = 4

</details>

---

### Q147. (JEE MAIN 2021 · medium)

Consider a rectangle ABCD having 5, 7, 6, 9 points in the interior of the line segments AB, CD, BC, DA respectively. Let $$\alpha$$ be the number of triangles having these points from different sides as vertices and $$\beta$$ be the number of quadrilaterals having these points from different sides as vertices. Then ($$\beta$$ $$-$$ $$\alpha$$) is equal to :

A. 717
B. 795
C. 1890
D. 1173

**Answer:** A

<details><summary>Solution</summary>

$$\alpha  = {}^6{C_1}{}^7{C_1}{}^9{C_1} + {}^5{C_1}{}^7{C_1}{}^9{C_1} + {}^5{C_1}{}^6{C_1}{}^9{C_1} + {}^5{C_1}{}^6{C_1}{}^7{C_1} $$

$$= 378 + 315 + 270 + 210 = 1173$$

$$\beta  = {}^5{C_1}{}^6{C_1}{}^7{C_1}{}^9{C_1} = 1890$$

$$ \therefore $$ $$ \beta  - \alpha  = 1890 - 1173 = 717$$

</details>

---

### Q148. (JEE MAIN 2021 · medium)

A natural number has prime factorization given by n = 2^{x}3^{y}5^{z}, where y and z are such 
that y + z = 5 and y^{$$-$$1} + z^{$$-$$1} = $${5 \over 6}$$, y > z. Then the number of odd divisions of n, including 1, is :

A. 11
B. 6
C. 12
D. 6x

**Answer:** C

<details><summary>Solution</summary>

y + z = 5 ....... (1)

$${1 \over y} + {1 \over z} = {5 \over 6}$$

$$ \Rightarrow {{y + z} \over {yz}} = {5 \over 6}$$

$$ \Rightarrow {5 \over {yz}} = {5 \over 6}$$

$$ \Rightarrow $$ yz = 6

Also, (y $$-$$ z)^{2} = (y + z)^{2} $$-$$ 4yz

$$ \Rightarrow $$ (y $$-$$ z)^{2} = (y + z)^{2} $$-$$ 4yz

$$ \Rightarrow $$ (y $$-$$ z)^{2} = 25 $$-$$ 4(6) = 1

$$ \Rightarrow $$ y $$-$$ z = 1 ..... (2)

from (1) and (2), y = 3 and z = 2

for calculating odd divisor of p = 2^{x} . 3^{y} . 5^{z}

x must be zero

P = 2^{0} . 3^{3} . 5^{2} 

$$ \Rightarrow $$ Total possible cases = (3^{0}5^{0} + 3^{1}5^{0} + 3^{2}5^{0} + 3^{3}5^{0} + .... + 3^{3}5^{2})

$$ \therefore $$ Total odd divisors must be (3 + 1) ( 2 + 1) = 12

</details>

---

### Q149. (JEE MAIN 2021 · medium)

The number of seven digit integers with sum of the digits equal to 10 and formed by using the digits 1, 2 and 3 only is :

A. 35
B. 42
C. 82
D. 77

**Answer:** D

<details><summary>Solution</summary>

(I) First possibility is 1, 1, 1, 1, 1, 2, 3

required number = $${{7!} \over {5!}}$$ = 7 $$\times$$ 6 = 42

(II) Second possibility is 1, 1, 1, 1, 2, 2, 2

required number = $${{7!} \over {4!3!}} = {{7 \times 6 \times 5} \over 6} = 35$$

Total = 42 + 35 = 77

</details>

---

### Q150. (JEE MAIN 2021 · medium)

The total number of positive integral solutions (x, y, z) such that xyz = 24 is :

A. 36
B. 24
C. 45
D. 30

**Answer:** D

<details><summary>Solution</summary>

$$x.y.z = 24$$

$$x.y.z = {2^3}.\,{3^1}$$

Three 2 has to be distributed among x, y and z

Each may receive none, one or two

$$\therefore$$ Number of ways = $${}^{3 + 3 - 1}{C_{3 - 1}}$$ = $$^5{C_2}$$ ways

Similarly one 3 has to be distributed among x, y and z

$$ \therefore $$ Number of ways = $${}^{1 + 3 - 1}{C_{3 - 1}}$$ = $$^3{C_2}$$ ways

Total ways = $$^5{C_2}\,.{\,^3}{C_2}$$ = 30

</details>

---

### Q151. (JEE MAIN 2021 · medium)

A scientific committee is to be formed from 6 Indians and 8 foreigners, which includes at
least 2 Indians and double the number of foreigners as Indians. Then the number of ways,
the committee can be formed, is :

A. 1050
B. 575
C. 560
D. 1625

**Answer:** D

<details><summary>Solution</summary>

Given,

Number of Indians = 6

Number of foreigners = 8

Committee of at least 2 Indians and double number of foreigners is to be formed. Hence, the required cases are

(2I, 4F) + (3I, 6F) + (4I, 8F)

= $${}^6{C_2} \times {}^8{C_4} + {}^6{C_3} \times {}^8{C_6} + {}^6{C_4} \times {}^8{C_8}$$

= (15 $$\times$$ 70) + (20 $$\times$$ 28) + (15 $$\times$$ 1)

= 1050 + 560 + 15 = 1625

</details>

---

### Q152. (JEE MAIN 2021 · hard)

All the arrangements, with or without meaning, of the word FARMER are written excluding any word that has two R appearing together. The arrangements are listed serially in the alphabetic order as in the English dictionary. Then the serial number of the word FARMER in this list is ___________.


**Answer:** 77

<details><summary>Solution</summary>

First find all possible words and then subtract words
from each case that have both R together.

FARMER (6)

A, E, F, M, R, R

.tg  {border-collapse:collapse;border-spacing:0;width:100%}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-0lax{text-align:left;vertical-align:top}

  
    A
    
    
    
    
    
  

  
    E
    
    
    
    
    
  
  
    F
    A
    E
    
    
    
  
  
    F
    A
    M
    
    
    
  
  
    F
    A
    R
    E
    
    
  
  
    F
    A
    R
    M
    E
    R
  

![](https://app-content.cdn.examgoal.net/image/1kwoqbke8/bc58d634-a369-4a42-b528-57c54b3ada02/7f0aa000-534e-11ec-9cbb-695a838b20fb/file-1kwoqbke9.png)

</details>

---

### Q153. (JEE MAIN 2021 · easy)

The number of six letter words (with or without meaning), formed using all the letters of the word 'VOWELS', so that all the consonants never come together, is ___________.


**Answer:** 576

<details><summary>Solution</summary>

Total possible words = 6! = 720

When 4 consonants are together (V, W, L, S)

such cases = 3! ⋅ 4! = 144

All consonants should not be together

= Total $$-$$ All consonants together,

= 6! $$-$$ 3! 4! = 576

</details>

---

### Q154. (JEE MAIN 2021 · hard)

Let S = {1, 2, 3, 4, 5, 6, 9}. Then the number of elements in the set T = {A $$ \subseteq $$ S : A $$\ne$$ $$\phi$$ and the sum of all the elements of A is not a multiple of 3} is _______________.


**Answer:** 80

<details><summary>Solution</summary>

3n type $$\to$$ 3, 6, 9 = P

3n $$-$$ 1 type $$\to$$ 2, 5 = Q

3n $$-$$ 2 type $$\to$$ 1, 4 = R

number of subset of S containing one element which are not divisible by 3 = $${}^2$$C_{1} + $${}^2$$C_{1} = 4

number of subset of S containing two numbers whose some is not divisible by 3

= $${}^3$$C_{1} $$\times$$ $${}^2$$C_{1} + $${}^3$$C_{1} $$\times$$ $${}^2$$C_{1} + $${}^2$$C_{2} + $${}^2$$C_{2} = 14

number of subsets containing 3 elements whose sum is not divisible by 3

= $${}^3$$C_{2} $$\times$$ $${}^4$$C_{1} + ($${}^2$$C_{2} $$\times$$ $${}^2$$C_{1})2 + $${}^3$$C_{1}($${}^2$$C_{2} + $${}^2$$C_{2}) = 22

number of subsets containing 4 elements whose sum is not divisible by 3

= $${}^3$$C_{3} $$\times$$ $${}^4$$C_{1} + $${}^3$$C_{2}($${}^2$$C_{2} + $${}^2$$C_{2}) + ($${}^3$$C_{1}$${}^2$$C_{1} $$\times$$ $${}^2$$C_{2})2

= 4 + 6 + 12 = 22

number of subsets of S containing 5 elements whose sum is not divisible by 3.

= $${}^3$$C_{3}($${}^2$$C_{2} + $${}^2$$C_{2}) + ($${}^3$$C_{2}$${}^2$$C_{1} $$\times$$ $${}^2$$C_{2}) $$\times$$ 2 = 2 + 12 = 14

number of subsets of S containing 6 elements whose sum is not divisible by 3 = 4

$$\Rightarrow$$ Total subsets of Set A whose sum of digits is not divisible by 3 = 4 + 14 + 22 + 22 + 14 + 4 = 80.

</details>

---

### Q155. (JEE MAIN 2021 · medium)

A number is called a palindrome if it reads the same backward as well as forward. For example 285582 is a six digit palindrome. The number of six digit palindromes, which are divisible by 55, is ____________.


**Answer:** 100

<details><summary>Solution</summary>

5
    a
    b
    b
    a
    5
  

For divisible by 55 it shall be divisible by 11 and 5
both, for divisibility by 5 unit digit shall be 0 or 5 but
as the number is six digit palindrome unit digit is 5.

A number is divisible by 11 if the difference between sum of the digits in the odd places and the sum of the digits in the even places is a multiple of 11 or zero.

Sum of the digits in the even place = a + b + 5

Sum of the digits in the odd places = a + b + 5

Difference between the two sums = (a + b + 5 ) - (a + b + 5) = 0

0 is divisible by 11.

Hence, 5abba5 is divisible by 11.

So, required number = 10 $$\times$$ 10 = 100

</details>

---

### Q156. (JEE MAIN 2021 · medium)

If $${}^1{P_1} + 2.{}^2{P_2} + 3.{}^3{P_3} + .... + 15.{}^{15}{P_{15}} = {}^q{P_r} - s,0 \le s \le 1$$, then $${}^{q + s}{C_{r - s}}$$ is equal to ______________.


**Answer:** 136

<details><summary>Solution</summary>

$${}^1{P_1} + 2.{}^2{P_2} + 3.{}^3{P_3} + .... + 15.{}^{15}{P_{15}}$$

= 1! + 2 . 2! + 3 . 3! + ..... 15 $$\times$$ 15!

$$ = \sum\limits_{r = 1}^{15} {(r + 1)! - (r)!} $$

= 16! $$-$$ 1

= $${}^{16}{P_{16}}$$ $$-$$ 1

$$\Rightarrow$$ q = r = 16, s = 1

$${}^{q + s}{C_{r - s}} = {}^{17}{C_{15}}$$ = 136

</details>

---

### Q157. (JEE MAIN 2021 · easy)

The number of three-digit even numbers, formed by the digits 0, 1, 3, 4, 6, 7 if the repetition of digits is not allowed, is ______________.


**Answer:** 52

<details><summary>Solution</summary>

(i) When '0' is at unit place

![](https://imagex.cdn.examgoal.net/1ktcvji8i/0960b949-dbbc-46ad-8cdd-ebbe0e205c7e/db8ff810-1164-11ec-8e70-b744652da63b/file-1ktcvji8j.png)

Number of numbers = 20

(ii) When 4 or 6 are at unit place 

![](https://imagex.cdn.examgoal.net/1ktcvk37l/a021f687-9936-4fe5-9830-037e399861ae/ebc3eb10-1164-11ec-8e70-b744652da63b/file-1ktcvk37m.png)

Number of numbers = 32

Total three digit even number = 20 + 32 = 52

</details>

---

### Q158. (JEE MAIN 2021 · medium)

Let n be a non-negative integer. Then the number of divisors of the form "4n + 1" of the number (10)^{10} . (11)^{11} . (13)^{13} is equal to __________.


**Answer:** 924

<details><summary>Solution</summary>

N = 2^{10} $$\times$$ 5^{10} $$\times$$ 11^{11} $$\times$$ 13^{13}

Now, power of 2 must be zero,

power of 5 can be anything,

power of 13 can be anything

But, power of 11 should be even.

So, required number of divisors is 

1 $$\times$$ 11 $$\times$$ 14 $$\times$$ 6 = 924

</details>

---

### Q159. (JEE MAIN 2021 · medium)

There are 5 students in class 10, 6 students in class 11 and 8 students in class 12. If the number of ways, in which 10 students can be selected from them so as to include at least 2 students from each class and at most 5 students from the total 11 students of class 10 and 11 is 100 k, then k is equal to _____________.


**Answer:** 238

<details><summary>Solution</summary>

Class $$\matrix{
   {{{10}^{th}}} & {{{11}^{th}}} & {{{12}^{th}}}  \cr 

 } $$

Total student $$\matrix{
   5 & 6 & 8  \cr 

 } $$

$$\matrix{
   2 & 3 & 5  \cr 

 }  \Rightarrow $$ $${}^5{C_2} \times {}^6{C_3} \times {}^8{C_5}$$

Number of selection $$\matrix{
   2 & 2 & 6  \cr 

 }  \Rightarrow {}^5{C_2} \times {}^6{C_2} \times {}^8{C_6}$$

$$\matrix{
   3 & 2 & 5  \cr 

 }  \Rightarrow {}^5{C_3} \times {}^6{C_2} \times {}^8{C_5}$$

$$\Rightarrow$$ Total number of ways = 23800

According to question 100 K = 23800

$$\Rightarrow$$ K = 238

</details>

---

### Q160. (JEE MAIN 2021 · easy)

If the digits are not allowed to repeat in any number formed by using the digits 0, 2, 4, 6, 8, then the number of all numbers greater than 10,000 is equal to _____________.


**Answer:** 96

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1kruuwxxs/0cdfc0c2-3025-4a29-802d-1c6956ab8f81/1503b410-f3b0-11eb-a605-b34dacb82f1b/file-1kruuwxxt.png)
= 4 $$\times$$ 4 $$\times$$ 3 $$\times$$ 2 = 96

</details>

---

### Q161. (JEE MAIN 2021 · medium)

There are 15 players in a cricket team, out of which 6 are bowlers, 7 are batsman and 2 are wicketkeepers. The number of ways, a team of 11 players be selected from them so as to include at least 4 bowlers, 5 batsman and 1 wicketkeeper, is ______________.


**Answer:** 777

<details><summary>Solution</summary>

15 : Players

6 : Bowlers

7 : Batsman

2 : Wicket keepers

Total number of ways for :

at least 4 bowler, 5 batsman & 1 wicket keeper

= $${}^6{C_4}({}^7{C_6} \times {}^2{C_1} + {}^7{C_5} \times {}^2{C_2}) + {}^6{C_5} \times {}^7{C_5} \times {}^2{C_1}$$

$$ = 777$$

</details>

---

### Q162. (JEE MAIN 2021 · hard)

If $$\sum\limits_{r = 1}^{10} {r!({r^3} + 6{r^2} + 2r + 5) = \alpha (11!)} $$, then the value of $$\alpha$$ is equal to ___________.


**Answer:** 160

<details><summary>Solution</summary>

$$\sum\limits_{r = 1}^{10} {r![(r + 1)(r + 2)(r + 3) - 9(r + 1) + 8]} $$

$$ = \sum\limits_{r = 1}^{10} {[\{ (r + 3)! - (r + 1)!\}  - 8\{ (r + 1)! - r!\} ]} $$

$$ = (13! + 12! - 2! - 3!) - 8(11! - 1)$$

$$ = (12\,.\,13 + 12 - 8)\,.\,11! - 8 + 8 = (160)(11!)$$

Therefore, $$\alpha  = 160$$

</details>

---

### Q163. (JEE MAIN 2021 · easy)

The number of times the digit 3 will be written when listing the integers from 1 to 1000 is :


**Answer:** 300

<details><summary>Solution</summary>

In single digit numbers = 1

In double digit numbers = 10 + 9 = 19

In triple digit numbers = 100 + 90 + 90 = 280

Total = 300 times

</details>

---

### Q164. (JEE MAIN 2021 · easy)

The missing value in the following figure is 

![](https://imagex.cdn.examgoal.net/1kmnkeuhq/6528038d-dc85-4737-b729-a59189159efd/710e2fe0-8cb0-11eb-bb7d-75e16383db04/file-1kmnkeuhr.jpg)


**Answer:** 4

<details><summary>Solution</summary>

Inside number $=\left(\right.$ difference)${ }^{(\text {difference}) !}$

$=($Greater number - Smaller number)^{(Greater number - Smaller number)!}

i.e. $1=(2-1)^{(2-1) !}, $

$4^{24}=(12-8)^{(12-8) !}, $

$3^6=(7-4)^{(7-4) !}$

$\therefore \quad ?=(5-3)^{(5-3) !}$

$\therefore$ Required number $=2^{2 !}=2^{2 \times 1}=4$

</details>

---

### Q165. (JEE MAIN 2021 · medium)

The total number of numbers, lying between 100 and 1000 that can be formed with the digits 1, 2, 3, 4, 5, if the repetition of digits is not allowed and numbers are divisible by either 3 or 5, is _____________.


**Answer:** 32

<details><summary>Solution</summary>

The numbers are lying between 100 and 1000
then each number is of three digits.

The possible combination of 3 digits numbers
are

1, 2, 3; 1, 2, 4; 1, 2, 5; 1, 3, 4; 1, 3, 5; 1, 4, 5;
2, 3, 4; 2, 3, 5; 2, 4, 5; and 3, 4, 5.

The possible combination of numbers which are divisible by 3 are 1, 2,
3; 3, 4, 5; 1, 3, 5 and 2, 3, 4.

(If sum of digits of a number is divisible by 3 then the number is divisible by 3)

$$ \therefore $$ Total number of numbers = 4 × 3! = 24

The possible combination of numbers divisible by 5 are 1, 2, 5; 2, 3, 5; 3, 4, 5; 1, 3, 5;
1, 4, 5 and 2, 4, 5.

(If the last digit of a number is 0 or 5 then the number is divisible by 5)

$$ \therefore $$ Total number of numbers = 6 × 2! = 12

The possible combination of number divisible by both 3 and 5 are 1, 3, 5 and 3, 4, 5.

$$ \therefore $$ Total number of numbers = 2 $$ \times $$ 2! = 4

$$ \therefore $$ Total required number = 24 + 12 - 4 = 32

</details>

---

### Q166. (JEE MAIN 2021 · medium)

The students S_{1}, S_{2}, ....., S_{10} are to be divided into 3 groups A, B and C such that each group has at least one student and the group C has at most 3 students. Then the total number of possibilities of forming such groups is ___________.


**Answer:** 31650

<details><summary>Solution</summary>

If group C has one student then number of
groups

= ^{10}C_{1}
[2^{9}
 – 2] = 5100

If group C has two students then number of
groups

= ^{10}C_{2}
[2^{8}
 – 2] = 11430

If group C has three students then number of
groups

= ^{10}C_{3}
 × [2^{7}
 – 2] = 15120

So total groups = 31650

</details>

---

### Q167. (JEE ADVANCED 2021 · medium)

Let 

$${S_1} = \left\{ {(i,j,k):i,j,k \in \{ 1,2,....,10\} } \right\}$$,

$${S_2} = \left\{ {(i,j):1 \le i < j + 2 \le 10,i,j \in \{ 1,2,...,10\} } \right\}$$,

$${S_3} = \left\{ {(i,j,k,l):1 \le i < j < k < l,i,j,k,l \in \{ 1,2,...,10\} } \right\}$$ and 

$${S_4} = \{ (i,j,k,l):i,j,k$$ and $$l$$ are distinct elements in {1, 2, ...., 10}.

If the total number of elements in the set S_{r} is n_{r}, r = 1, 2, 3, 4, then which of the following statements is(are) TRUE?

A. n_{1} = 1000
B. n_{2} = 44
C. n_{3} = 220
D. $${{{n_4}} \over {12}} = 420$$

**Answer:** A

<details><summary>Solution</summary>

n_{1} = number of elements in S_{1} = 10 $$\times$$ 10 $$\times$$ 10 = 1000

n_{2} = number of elements in S_{2} = 8 + 8 + 7 + 6 + 5 + 4 + 3 + 2 + 1

= 8 + $${{8 \times 9} \over 2} = 44$$ ($$\because$$ 1 $$\le$$ i < j + 2 $$\le$$ 10 $$\Rightarrow$$ j $$\le$$ 8 and i $$\ge$$ 1

$$\therefore$$ (i = 1, j = 1, 2, 3, .... 8), (i = 2, j = 1, 2, 3, ..... 8), (i = 3, j = 2, 3, 4, .... 8) and so on)

n_{3} = number of elements in S_{3} = $${}^{10}{C_4}$$

(selecting 4 numbers and arranging in increasing order)

$$ = {{10 \times 9 \times 8 \times 7} \over {24}} = 210$$

n_{4} = number of elements in S_{4} = $${}^{10}{C_4}$$ = 10 $$\times$$ 9 $$\times$$ 8 $$\times$$ 7

$$ \Rightarrow {{{n_4}} \over {12}} = 420$$

</details>

---

### Q168. (JEE MAIN 2020 · easy)

Two families with three members each and one family with four members are to be seated in a row.
In how many ways can they be seated so that the same family members are not separated?

A. 2! 3! 4!
B. (3!)^{3}.(4!)
C. 3! (4!)^{3}
D. (3!)^{2}.(4!)

**Answer:** B

<details><summary>Solution</summary>

F_{1} $$ \to $$ 3 members

F_{2} $$ \to $$ 3 members

F_{3} $$ \to $$ 4 members

Total arrangements of three families = 3!

Arrangement between members of F_{1} family = 3!

Arrangement between members of F_{2} family = 3!

Arrangement between members of F_{3} family = 4!

$$ \therefore $$ Total numbers of ways can they be seated so that the same family members are not separated

= 3! $$ \times $$ 3! $$ \times $$ 3!  $$ \times $$ 4!

= (3!)^{3}.(4!)

</details>

---

### Q169. (JEE MAIN 2020 · medium)

There are 3 sections in a question paper and
each section contains 5 questions. A candidate
has to answer a total of 5 questions, choosing
at least one question from each section. Then
the number of ways, in which the candidate
can choose the questions, is :

A. 2250
B. 2255
C. 3000
D. 1500

**Answer:** A

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/jgy2xukh0h5w3g/83226be6-e0cb-4bc2-a557-a07f6be12bf6/a0cb0fc0-1d00-11eb-8293-3b6cc591631c/file-jgy2xukh0h5w3h-300w.png)

$$ \therefore $$ Total number of selection of 5 questions

= $$\left( {{}^5{C_1}.{}^5{C_2}.{}^5{C_2}} \right)$$$$ \times $$3 + $$\left( {{}^5{C_1}.{}^5{C_1}.{}^5{C_3}} \right)$$ $$ \times $$ 3

= 5 $$ \times $$10$$ \times $$10$$ \times $$3 + 5$$ \times $$5$$ \times $$10$$ \times $$3

= 2250

</details>

---

### Q170. (JEE MAIN 2020 · medium)

The value of (2.^{1}P_{0}
 – 3.^{2}P_{1} + 4.^{3}P_{2} .... up to
51^{th} term)
 + (1! – 2! + 3! – ..... up to 51^{th} term)
is equal to :

A. 1
B. 1 + (51)!
C. 1 – 51(51)!
D. 1 + (52)!

**Answer:** D

<details><summary>Solution</summary>

(2.^{1}P_{0}
 – 3.^{2}P_{1} + 4.^{3}P_{2} .... up to
51^{th} term)
 + (1! – 2! + 3! – ..... up to 51^{th} term)

= ( 2.1! - 3.2! + 4.3! - ....+ 52.51!)

+ ( 1! – 2! + 3! – ..... + (51)! )

= (2! - 3! + 4! .....+ 52! )

+ ( 1! - 2! + 3! - 4! + .....+ 51! )

= 1 + (52)!

</details>

---

### Q171. (JEE MAIN 2020 · medium)

Let n > 2 be an integer. Suppose that there are
n Metro stations in a city located along a
circular path. Each pair of stations is connected
by a straight track only. Further, each pair of
nearest stations is connected by blue line,
whereas all remaining pairs of stations are
connected by red line. If the number of red lines
is 99 times the number of blue lines, then the
value of n is :

A. 201
B. 199
C. 101
D. 200

**Answer:** A

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1kie5ddie/d97f1ef4-fdd9-4070-a708-42e8f2d85993/b3d4db70-3851-11eb-a8a1-a9b3e27bdfe8/file-1kie5ddif-680w.jpeg)

Number of blue lines = Number of sides = n

Number of red lines = number of diagonals = ^{n}C_{2} – n

According to question, 

$${}^n{C_2} - n = 99n$$

$$ \Rightarrow {{n\left( {n - 1} \right)} \over 2} - n = 99n$$

$$ \Rightarrow {{n - 1} \over 2} = 99$$

$$ \Rightarrow n = 201$$

</details>

---

### Q172. (JEE MAIN 2020 · medium)

If the number of five digit numbers with distinct
digits and 2 at the 10^{th} place is 336 k, then k
is equal to :

A. 6
B. 8
C. 4
D. 7

**Answer:** B

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/7kd4dk65jigi7/d0d2eb32-e7be-475c-9d2b-79a92e71a0fc/5a9b39f0-4603-11ea-b62d-51ccc5d4afb6/file-7kd4dk65jigi8-345w.jpg)

Except 1 and 2 there are eight options on first place and only one option at fourth place possible which is digit '2'.

Remaining three places can be filled by any three digits out of 1, 3, 4, 5, 6, 7, 8 and 9.

$$ \therefore $$ No. of five digits numbers = 8 $$ \times $$ 8 $$ \times $$ 7 $$ \times $$ 1 $$ \times $$ 6 = 336 $$ \times $$ 8

Also 336k = 336 $$ \times $$ 8

$$ \Rightarrow $$ k = 8

</details>

---

### Q173. (JEE MAIN 2020 · medium)

If a, b and c are the greatest value of ^{19}C_{p}, ^{20}C_{q}
and ^{21}C_{r} respectively, then :

A. $${a \over {11}} = {b \over {22}} = {c \over {21}}$$
B. $${a \over {10}} = {b \over {22}} = {c \over {21}}$$
C. $${a \over {10}} = {b \over {11}} = {c \over {42}}$$
D. $${a \over {11}} = {b \over {22}} = {c \over {42}}$$

**Answer:** D

<details><summary>Solution</summary>

(
^{19}C_{p})_{max} =
^{19}C_{9} or
^{19}C_{10} = a

(
^{20}C_{p})_{max} =
^{20}C_{10} = b

(
^{21}C_{r})_{max} =
^{21}C_{10} or
^{21}C_{11} = c

1 = $${a \over {^{19}{C_{10}}}} = {b \over {^{20}{C_{10}}}} = {c \over {^{21}{C_{10}}}}$$

$$ \Rightarrow $$ $${a \over {11}} = {b \over {22}} = {c \over {42}}$$

</details>

---

### Q174. (JEE MAIN 2020 · medium)

The number of ordered pairs (r, k) for which 
6.^{35}C_{r}
 = (k^{2} - 3). ^{36}C_{r + 1}, where k is an integer, is :

A. 6
B. 3
C. 2
D. 4

**Answer:** D

<details><summary>Solution</summary>

6.^{35}C_{r}
 = (k^{2} - 3). ^{36}C_{r + 1}

$$ \Rightarrow $$ 6.^{35}C_{r}
 = (k^{2} - 3).$${{36} \over {r + 1}}$$^{35}C_{r}

$$ \Rightarrow $$ k^{2} - 3 = $${{r + 1} \over 6}$$

Possible values of r for integral values of k, are

r = 5, 35

number of ordered pairs are 4

(5, 2), (5, –2), (35, 3), (35, 3)

</details>

---

### Q175. (JEE MAIN 2020 · medium)

Total number of 6-digit numbers in which only and all the five digits 1, 3, 5, 7 and 9 appear, is :

A. $${5 \over 2}\left( {6!} \right)$$
B. $${6!}$$
C. 5^{6}
D. $${1 \over 2}\left( {6!} \right)$$

**Answer:** A

<details><summary>Solution</summary>

Here none number repeats more than once.

We can choose the number which repeats more than once among 1, 3, 5, 7, 9 in ^{5}C_{1} ways.

Let number 3 repeats more than once. So six digits are 1, 3, 3, 5, 7, 9.

We can arrange those six digits in $${{6!} \over {2!}}$$ ways.

$$ \therefore $$ Total six digit numbers = ^{5}C_{1} $$ \times $$ $${{6!} \over {2!}}$$ = $${5 \over 2}\left( {6!} \right)$$

</details>

---

### Q176. (JEE MAIN 2020 · medium)

The number of words (with or without meaning)
that can be formed from all the letters of the
word “LETTER” in which vowels never come
together is ________ .


**Answer:** 120

<details><summary>Solution</summary>

Consonants $$ \to $$ LTTR

Vowels $$ \to $$ EE

Total No of words = $${{6!} \over {2!2!}}$$ = 180

Total no of words if vowels are together

= $${{5!} \over {2!}}$$ = 60

$$ \therefore $$ Total no of words where
 vowels never come together = 180 – 60 = 120.

</details>

---

### Q177. (JEE MAIN 2020 · medium)

The number of words, with or without meaning, that can be formed by taking 4 letters at a time from the letters of the word ’SYLLABUS’ such that two letters are distinct and two letters are alike, is :


**Answer:** 240

<details><summary>Solution</summary>

In 'SYLLABUS' word

1. Two S letters

2. Two L letters

3. One Y letter

4. One A letter

5. One B letter

6. One U letter

Number of ways we can select two alike
letters = ^{2}C_{1}

Then number of ways we can select two distinct
letters = ^{5}C_{2}

Then total arrangement of
selected letters = $${{4!} \over {2!}}$$

So total number of words, with or without meaning, that can be formed

= ^{2}C_{1} $$ \times $$ ^{5}C_{2} $$ \times $$ $${{4!} \over {2!}}$$ = 240

</details>

---

### Q178. (JEE MAIN 2020 · medium)

Four fair dice are thrown independently 27 times. Then the expected number of times, at
least two dice show up a three or a five, is _________.


**Answer:** 11

<details><summary>Solution</summary>

4 dice are independently thrown. Each die has probability to show 3 or 5 is 

$$P = {2 \over 6} = {1 \over 3}$$

$$ \therefore $$ $$q = 1 - {1 \over 3} = {2 \over 3}$$ (not showing 3 or 5)

Experiment is performed with 4 dices independently

$$ \therefore $$ Their binomial distribution is 

$${(q + p)^4} = {(q)^4} + {}^4{C_1}{q^3}p + {}^4{C_2}{q^2}{p^2} + {}^4{C_3}q{p^3} + {}^4{C_4}{P^4}$$

$$ \therefore $$ In one throw of each dice probability of showing 3 or 5 at least twice is

= $${p^4} + {}^4{C_3}q{p^3} + {}^4{C_2}{q^2}{p^2}$$

$$ = {{33} \over {81}}$$

Given such experiment performed 27 times

$$ \therefore $$ So expected outcomes = np

= $${{33} \over {81}} \times 27$$

= 11

</details>

---

### Q179. (JEE MAIN 2020 · easy)

A test consists of 6 multiple choice questions, each having 4 alternative answers of which only one is correct. The number of ways, in which a candidate answers all six questions such that exactly four of the answers are correct, is __________.


**Answer:** 135

<details><summary>Solution</summary>

Select any 4 questions in ^{6}C_{4}
 ways which are
correct.

Answering right option for each question is possible in 1 way.

So ways of choosing right option for 4 questions = 1.1.1.1 = (1)^{4}

Number of ways of choosing wrong option for each question = 3

So ways of choosing wrong option for 2 questions = (3)^{2}

$$ \therefore $$ Required number of ways = ^{6}C_{4}.(1)^{4}.(3)^{2} = 135

</details>

---

### Q180. (JEE MAIN 2020 · medium)

The total number of 3-digit numbers, whose
sum of digits is 10, is __________.


**Answer:** 54

<details><summary>Solution</summary>

Let xyz is 3 digits number.

Given that sum of digits = 10

$$ \therefore $$ x + y + z = 10 ......(1)

Also x can't be 0 as if x = 0 then it will become 2 digits number.

So, x $$ \ge $$ 1, y $$ \ge $$ 0, z $$ \ge $$ 0

As x $$ \ge $$ 1

$$ \Rightarrow $$ x $$-$$ 1 $$ \ge $$ 0

Let x $$-$$ 1 = t

$$ \therefore $$ t $$ \ge $$ 0

From equation (1)

(x $$-$$ 1) + y + z = 9

$$ \Rightarrow $$ t + y + z = 9

Now this problem becomes, distributing 9 things among 3 people t, y, z.

Number of ways we can do that

= $${}^{9 + 3 - 1}{C_{3 - 1}} = {}^{11}{C_2} = 55$$

Now when 3 digit number is 900 then t = 9, y = 0, z = 0.

And when t = 9, then

x $$-$$ 1 = 9

$$ \Rightarrow $$ x = 10

But we can't take x = 10 in a 3 digits number. So, we have to remove this case.

$$ \therefore $$ Total number of 3 digit numbers = 55 $$-$$ 1 = 54.

</details>

---

### Q181. (JEE MAIN 2020 · medium)

If the letters of the word 'MOTHER' be permuted
and all the words so formed (with or without
meaning) be listed as in a dictionary, then the
position of the word 'MOTHER' is ______.


**Answer:** 309

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1ki1d0jme/68b014d3-c31e-4275-b75e-ab71728fc80b/679fc670-3149-11eb-a50e-7dee977060f1/file-1ki1d0jmf-1040w.jpg)
![](https://imagex.cdn.examgoal.net/1ki1d1ds3/78ddf0bd-fcc3-4ed6-8a5a-33e33243daba/7eebac40-3149-11eb-a50e-7dee977060f1/file-1ki1d1ds4-1040w.jpg)
![](https://imagex.cdn.examgoal.net/1ki1d2bbc/41b11d36-6e6f-4f4a-b217-2a53a06da5ef/98d32480-3149-11eb-a50e-7dee977060f1/file-1ki1d2bbd-1220w.jpg)
![](https://imagex.cdn.examgoal.net/1ki1d3kg8/cd6f3b20-b183-4f1c-8252-c137563d87a1/bbb0ec80-3149-11eb-a50e-7dee977060f1/file-1ki1d3kg9-1040w.jpg)

</details>

---

### Q182. (JEE MAIN 2020 · medium)

The number of 4 letter words (with or without
meaning) that can be formed from the eleven
letters of the word 'EXAMINATION' is
_______.


**Answer:** 2454

<details><summary>Solution</summary>

2A, 2I, 2N, E, X, M, T, O

To form four letter words

**Case 1 :** All same ( not possible)

**Case 2 :** 1 different, 3 same (not possible)

**Case 3 :** 2 different, 2 same

= ^{3}C_{1} $$ \times $$ ^{7}C_{2} $$ \times $$ $${{4!} \over {2!}}$$ = 756

**Case 4 :** 2 same of one kind, 2 same same of other kind

= ^{3}C_{2} $$ \times $$ $${{4!} \over {2!2!}}$$ = 18

**Case 5 :** All letters are different

= ^{8}C_{4} $$ \times $$ 4! = 1680

$$ \therefore $$ Total ways = 1680 + 756 + 18 = 2454

</details>

---

### Q183. (JEE MAIN 2020 · easy)

An urn contains 5 red marbles, 4 black marbles
and 3 white marbles. Then the number of ways
in which 4 marbles can be drawn so that at the
most three of them are red is ___________.


**Answer:** 490

<details><summary>Solution</summary>

Here 5 red marbels and 7 non red marbels presents.

No of ways 4 marbels  can be chosen where atmost 3 red marbels can be present.

**Case 1:** When 3 red marbels present

No of ways = ^{5}C_{3} $$ \times $$ ^{7}C_{1}

**Case 2:** When 2 red marbels present

No of ways = ^{5}C_{2} $$ \times $$ ^{7}C_{2}

**Case 3:** When 1 red marbels present

No of ways = ^{5}C_{1} $$ \times $$ ^{7}C_{3}

**Case 4:** When 0 red marbels present

No of ways = ^{5}C_{0} $$ \times $$ ^{7}C_{4}

$$ \therefore $$ Total number of ways

 = ^{5}C_{3} $$ \times $$ ^{7}C_{1} + ^{5}C_{2} $$ \times $$ ^{7}C_{2} + ^{5}C_{1} $$ \times $$ ^{7}C_{3} + ^{5}C_{0} $$ \times $$ ^{7}C_{4}

= 70 + 210 + 175 + 35

= 490

</details>

---

### Q184. (JEE ADVANCED 2020 · medium)

An engineer is required to visit a factory for exactly four days during the first 15 days of every month and it is mandatory that no two visits take place on consecutive days. Then the number of all possible ways in which such visits to the factory can be made by the engineer during 1-15 June 2021 is ...........


**Answer:** 495

<details><summary>Solution</summary>

Let the engineer visits the factory first time after x_{1} days to 1 June, second time after x_{2} days to first visit and so on.

$$ \therefore $$ x_{1} + x_{2} + x_{3} + x_{4} + x_{5} = 11

where x_{1}, x_{5} $$ \ge $$ 0 and x_{2}, x_{3}, x_{4} $$ \ge $$ 1 according to the requirement of the question.

Now, let x_{2} = a + 1, x_{3} = b + 1 and x_{4} = c + 1 where a, b, c $$ \ge $$ 0

$$ \therefore $$ New equation will be

x_{1} + a + b + c + x_{5} = 8

Now, the number of all possible ways in which the engineer can made visits is equals to the non-negative integral solution of equation

x_{1} + a + b + c + x_{5} = 8, and it is equal to 

$${}^{8 + 5 - 1}{C_{5 - 1}} = {}^{12}{C_4} = {{12 \times 11 \times 10 \times 9} \over {4 \times 3 \times 2}} = 495$$

</details>

---

### Q185. (JEE ADVANCED 2020 · medium)

In a hotel, four rooms are available. Six persons are to be accommodated in these four rooms in such a way that each of these rooms contains at least one person and at most two persons. Then the number of all possible ways in which this can be done is ..........


**Answer:** 1080

<details><summary>Solution</summary>

The groups of persons can be made only in 2, 2, 1, 1

$$ \therefore $$ So the number of required ways is equal to number of ways to distribute the 6 distinct objects in group sizes 1, 1, 2 and 2

= $$\eqalign{
  & {{6!} \over {{{(2!)}^2}{{(1!)}^2}(2!)(2!)}}(4!)  \cr 
  &  = 360 \times 3 = 1080 \cr} $$

</details>

---

### Q186. (JEE MAIN 2019 · medium)

A group of students comprises of 5 boys and n girls. If the number of ways, in which a team of 3 students can
randomly be selected from this group such that there is at least one boy and at least one girl in each team, is
1750, then n is equal to :

A. 24
B. 25
C. 27
D. 28

**Answer:** B

<details><summary>Solution</summary>

Given that 5 Boy, n girls.

(1B, 2G) + (2B, 1G)

$${}^5{C_1}.{}^n{C_2} + {}^5{C_2}.{}^n{C_1} = 1750$$

$$ \Rightarrow 5.{{n\left( {n - 1} \right)} \over 2} + 10.n = 1750$$

$$ \Rightarrow {{n\left( {n - 1} \right)} \over 2} + 2n = 350$$

$$ \Rightarrow {n^2} - n + 4n = 700$$

$$ \Rightarrow {n^2} + 3n - 700 = 0$$

$$ \Rightarrow (n + 28)(n - 25) = 0$$

$$ \Rightarrow  n = 25, -28$$

</details>

---

### Q187. (JEE MAIN 2019 · medium)

The number of ways of choosing 10 objects out of 31 objects of which 10 are identical and the remaining 21
are distinct, is :

A. 2^{20} - 1
B. 2^{20}
C. 2^{20} + 1
D. 2^{21}

**Answer:** B

<details><summary>Solution</summary>

^{21}C_{0} + ^{21}C_{1} + ^{21}C_{2} + ....... + ^{21}C_{10} = $${{{2^{21}}} \over 2} = {2^{20}}$$

</details>

---

### Q188. (JEE MAIN 2019 · easy)

Suppose that 20 pillars of the same height have been erected along the boundary of a circular stadium. If the
top of each pillar has been connected by beams with the top of all its non-adjacent pillars, then the total
number of beams is :

A. 180
B. 210
C. 170
D. 190

**Answer:** C

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/jf762wkjxz9azw4/7b793fb2-990b-43d9-9bfd-be5563db68ea/00e3bf40-a42d-11e9-902e-23ffedc9804e/file-jf762wkjxz9azw5.jpg)
Any two non-adjacent pillers are joined by beams

$$ \therefore $$ number of beams = number of diagonals = ^{20}C_{2} - 20 = 170

</details>

---

### Q189. (JEE MAIN 2019 · medium)

The number of 6 digit numbers that can be formed using the digits 0, 1, 2, 5, 7 and 9 which are divisible by
11 and no digit is repeated is :

A. 36
B. 60
C. 72
D. 48

**Answer:** B

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/jf7697gjy7xui4q/831d4110-3eba-4f37-bf4a-5b85a0a71605/3fa5caa0-a8f3-11e9-a277-6507805b1ccf/file-jf7697gjy7xui4r-1580w.jpg)

 digit 0, 1, 2, 5, 7, 9

$$\left( {{a_1} + {a_3} + {a_5}} \right) - \left( {{a_2} + {a_4} + {a_6}} \right) = 11\,K$$

so (1, 2, 9) (0, 5, 7)

Now number of ways to arranging them

= 3! × 3! + 3! × 2 × 2

= 6 × 6 + 6 × 4

= 6 × 10

= 60

</details>

---

### Q190. (JEE MAIN 2019 · easy)

A committee of 11 members is to be formed from
8 males and 5 females. If m is the number of ways
the committee is formed with at least 6 males and
n is the number of ways the committee is formed
with at least 3 females, then :

A. n = m – 8
B. m = n = 78
C. m + n = 68
D. m = n = 68

**Answer:** B

<details><summary>Solution</summary>

At least 6 males means in the committee there can be 6 males or 7 males or 8 males.

$$ \therefore $$ m = $${}^8{C_6} \times {}^5{C_5} + {}^8{C_7} \times {}^5{C_4} + {}^8{C_8} \times {}^5{C_3}$$ = 78

At least 3 females means in the committee there can be 3 females or 4 females or 5 females.

$$ \therefore $$ n = $${}^5{C_3} \times {}^8{C_8} + {}^5{C_4} \times {}^8{C_7} + {}^5{C_5} \times {}^8{C_6}$$ = 78

So, m = n = 78

</details>

---

### Q191. (JEE MAIN 2019 · medium)

The number of four-digit numbers strictly greater
than 4321 that can be formed using the digits
0,1,2,3,4,5 (repetition of digits is allowed) is :

A. 306
B. 288
C. 310
D. 360

**Answer:** C

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/7kejek12cwvv5/e1820e51-959b-40f7-8768-b52f93a03f4e/1d0d6c10-e146-11e9-a7bc-b7b08ce8d541/file-7kejek12cwvv6-1040w.jpg)
![](https://imagex.cdn.examgoal.net/7kejek12dapyn/39a29563-8ff6-4c08-92bc-7beb68eb8f2b/9dd217f0-e147-11e9-a7bc-b7b08ce8d541/file-7kejek12dapyo-1040w.jpg)
![](https://imagex.cdn.examgoal.net/7kejek12dlc0u/a89849db-4c4c-4791-b827-d43935f49e61/c4f423e0-e148-11e9-a7bc-b7b08ce8d541/file-7kejek12dlc0v-1040w.jpg)
![](https://imagex.cdn.examgoal.net/7kejek12dv8np/32d2792d-dd1d-4a0c-b0de-9f84bb49f757/d8721c50-e149-11e9-a7bc-b7b08ce8d541/file-7kejek12dv8nq-1040w.jpg)

So total 4 digit numbers possibe = 216 + 72 + 18 + 4 = 310

</details>

---

### Q192. (JEE MAIN 2019 · medium)

All possible numbers are formed using the digits
1, 1, 2, 2, 2, 2, 3, 4, 4 taken all at a time. The number
of such numbers in which the odd digits occupy
even places is :

A. 175
B. 162
C. 160
D. 180

**Answer:** D

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/7km5fk0r83c7c/631bc302-7fe0-4594-97e8-f1c89c0a8b3f/a3bd4080-db26-11e9-acf6-6d09a288f7f2/file-7km5fk0r83c7d-1220w.jpg)

For those three odd digit numbers 1, 1, 3 we can choose any three positions out of the four even positions.

$$ \therefore $$ No of ways we can choose 3 positions out of the 4 positions = ^{4}C_{3}

After choosing those three positions, number of ways we can arrange three odd digit numbers = ^{4}C_{3} $$ \times $$ $${{3!} \over {2!}}$$

Then the remaining 6 digits can be arrange = $${{6!} \over {2!4!}}$$ ways

$$ \therefore $$ Total number of 9 digit numbers = ^{4}C_{3} $$ \times $$ $${{3!} \over {2!}}$$ $$ \times $$ $${{6!} \over {2!4!}}$$ = 180

</details>

---

### Q193. (JEE MAIN 2019 · medium)

There are m men and two women participating in a chess tournament. Each participant plays two games with every other participant. If the number of games played by the men between themselves exceeds the number of games played between the men and the women by 84, then the value of m is :

A. 12
B. 9
C. 7
D. 11

**Answer:** A

<details><summary>Solution</summary>

Let m-men, 2-women

^{m}C_{2} $$ \times $$ 2 = ^{m}^{}C_{1} ^{2}C_{1} . 2 + 84

m^{2} $$-$$ 5m $$-$$ 84 = 0 $$ \Rightarrow $$ (m $$-$$ 12) (m + 7) = 0

m = 12

</details>

---

### Q194. (JEE MAIN 2019 · medium)

Consider three boxes, each containing, 10 balls labelled 1, 2, … , 10. Suppose one ball is randomly drawn from each of the boxes. Denote by n_{i}, the label of the ball drawn from the i^{th} box, (i = 1, 2, 3). Then, the number of ways in which the balls can be chosen such that n_{1} < n_{2} < n_{3} is :

A. 164
B. 240
C. 82
D. 120

**Answer:** D

<details><summary>Solution</summary>

Number of ways = ^{10}C_{3} = 120

</details>

---

### Q195. (JEE MAIN 2019 · medium)

If  $$\sum\limits_{r = 0}^{25} {\left\{ {{}^{50}{C_r}.{}^{50 - r}{C_{25 - r}}} \right\} = K\left( {^{50}{C_{25}}} \right)} ,\,\,$$ then K is equal to :

A. 2^{24}
B. 2^{25}$$-$$ 1
C. 2^{25}
D. (25)^{2}

**Answer:** C

<details><summary>Solution</summary>

$$\sum\limits_{r = 0}^{25} {^{50}} {C_r}.{}^{50 - r}{C_{25 - r}}$$

$$ = \sum\limits_{r = 0}^{25} {{{50!} \over {r!\left( {50 - r} \right)!}}}  \times {{\left( {50 - r} \right)!} \over {\left( {25} \right)!\left( {25 - r} \right)!}}$$

$$ = \sum\limits_{r = 0}^{25} {{{50!} \over {25!25!}} \times {{25!} \over {\left( {25 - r} \right)!\left( {r!} \right)}}} $$

$$ = {}^{50}{C_{25}}\sum\limits_{r = 0}^{25} {^{25}} {C_r} = \left( {{2^{25}}} \right){}^{50}{C_{25}}$$

$$ \therefore $$  $$K = {2^{25}}$$

</details>

---

### Q196. (JEE MAIN 2019 · easy)

The number of natural numbers less than 7,000 which can be formed by using the digits 0, 1, 3, 7, 9 (repitition of digits allowed) is equal to :

A. 374
B. 372
C. 375
D. 250

**Answer:** A

<details><summary>Solution</summary>

Total no 1 digit numbers possible = 4 (allowed digits 1, 3, 7, 9)

Total no 2 digit numbers possible = 4$$ \times $$5 = 20

Total no 3 digit numbers possible = 4$$ \times $$5$$ \times $$5 = 100

Total no 4 digit numbers possible = 2$$ \times $$5$$ \times $$5$$ \times $$5 = 250

So the number of natural numbers less than 7,000 possible are

= 4 + 20 + 100 + 250 = 374

</details>

---

### Q197. (JEE MAIN 2019 · medium)

Let S be the set of all triangles in the xy-plane, each having one vertex at the origin and the other two vertices lie on coordinate axes with integral coordinates. If each triangle in S has area 50 sq. units, then the number of elements in the set S is :

A. 9
B. 18
C. 36
D. 32

**Answer:** C

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/t4cC5tNJI145bNMHB/FqPaXH7Qf6pbKpL84T24dmmPrn2c8/R0kdHlSEgPNFTyw1S0497e/image.png)

Area = $${1 \over 2}$$ h. k = 50

h. k = 100

h. k = 2^{2}  .  5^{2}

Total divisors 

= (2 + 1) (2 + 1) = 9

if   h > 0, k > 0

But   $${\matrix{
   {h > 0,} & {k < 0}  \cr 
   {h < 0,} & {k > 0}  \cr 
   {h < 0,} & {k < 0}  \cr 

 } }$$

all are possible so that total no. of positive case 

9 + 9 + 9 + 9 = 36

</details>

---

### Q198. (JEE MAIN 2019 · medium)

Consider a class of 5 girls and 7 boys. The number of different teams consisting of 2 girls and 3 boys that can
be formed from this class, if there are two specific boys A and B, who refuse to be the members of the same
team, is :

A. 500
B. 350
C. 200
D. 300

**Answer:** D

<details><summary>Solution</summary>

From 5 girls 2 girls can be selected 

= ^{5}C_{2} ways

From 7 boys 3 boys can be selected 

= ^{7}C_{3} way

$$ \therefore $$  Total number of ways we can select 2 girls and 3 boys 

= ^{5}C_{2} $$ \times $$ ^{7}C_{3} ways 

When two boys A and B are chosen in a team then one more boy will be chosen from remaining 5 boys.

So, no of ways 3 boys can be chosen when A and B should must be chosen = ^{5}C_{1} ways

$$ \therefore $$  Total number of ways a team of 2 girl and 3 boys can be made where boy A and B must be in the team = ^{5}^{}C_{1} $$ \times $$ ^{5}C_{2} ways

$$ \therefore $$  Required number of ways 

= Total number of ways $$-$$ when A and B are always included. 

= ^{5}C_{2}  $$ \times $$ ^{7}C_{3} $$-$$ ^{5}C_{1} $$ \times $$ ^{5}C_{2}

= 300

</details>

---

### Q199. (JEE ADVANCED 2019 · hard)

Let |X| denote the number of elements in a set X. Let S = {1, 2, 3, 4, 5, 6} be a sample space, where each element is equally likely to occur. If A and B are independent events associated with S, then the number of ordered pairs (A, B) such that 1 $$ \le $$ |B| < |A|, equals .............


**Answer:** 1523

<details><summary>Solution</summary>

Given sample space S = {1, 2, 3, 4, 5, 6} and let there are i elements in set A and j elements in set B.

Now, according to information 1 $$ \le $$ j < i $$ \le $$ 6. 

When number of element in set B = 1 then number of elements in set A can be 2 or 3 or 4 or 5 or 6. Number of such pairs of A and B in this case

= ^{6}C_{1}[^{6}C_{2} + ^{6}C_{3} + ^{6}C_{4} + ^{6}C_{5} + ^{6}C_{6}]

When number of element in set B = 2 then number of elements in set A can be 3 or 4 or 5 or 6. Number of such pairs of A and B in this case

= ^{6}C_{2}[ ^{6}C_{3} + ^{6}C_{4} + ^{6}C_{5} + ^{6}C_{6}]

When number of element in set B = 3 then number of elements in set A can be 4 or 5 or 6. Number of such pairs of A and B in this case

= ^{6}C_{3}[ ^{6}C_{4} + ^{6}C_{5} + ^{6}C_{6}]

When number of element in set B = 4 then number of elements in set A can be 5 or 6. Number of such pairs of A and B in this case

= ^{6}C_{4}[ ^{6}C_{5} + ^{6}C_{6}]

When number of element in set B = 5 then number of elements in set A can be 6. Number of such pairs of A and B in this case

= ^{6}C_{5}[ ^{6}C_{6}]

So, total number of ways of choosing sets A and B

 = 
^{6}C_{1}[^{6}C_{2} + ^{6}C_{3} + ^{6}C_{4} + ^{6}C_{5} + ^{6}C_{6}]

+ ^{6}C_{2}[ ^{6}C_{3} + ^{6}C_{4} + ^{6}C_{5} + ^{6}C_{6}]

+ ^{6}C_{3}[ ^{6}C_{4} + ^{6}C_{5} + ^{6}C_{6}]

+ ^{6}C_{4}[ ^{6}C_{5} + ^{6}C_{6}]

+ ^{6}C_{5}[ ^{6}C_{6}]

= Sum of all possible products of two terms from 

^{6}C_{1}, ^{6}C_{2}, ^{6}C_{3}, ......., ^{6}C_{6} = p(Assume)

Now we know,

(^{6}C_{1} + ^{6}C_{2} + .....+ ^{6}C_{6})^{2} 

= [ (^{6}C_{1})^{2} + (^{6}C_{2})^{2}+ ....+ (^{6}C_{6})^{2}] + 2[^{6}C_{1}^{6}C_{2} + ^{6}C_{1}^{6}C_{3} + ... +^{6}C_{1}^{6}C_{6}

+ ^{6}C_{2}^{6}C_{3} + ^{6}C_{2}^{6}C_{4} + ... +^{6}C_{2}^{6}C_{6}+ ....+ ^{6}C_{5}^{6}C_{6}]

$$ \Rightarrow $$ (^{6}C_{1} + ^{6}C_{2} + .....+ ^{6}C_{6})^{2} 

= [ (^{6}C_{1})^{2} + (^{6}C_{2})^{2}+ ....+ (^{6}C_{6})^{2}] + 2(p)

$$ \Rightarrow $$ (2^{6} - ^{6}C_{0})^{2} = [ ^{12}C_{6} - (^{6}C_{0})^{2} ] + 2p

$$ \Rightarrow $$ p $$ = {{{{({2^6} - 1)}^2} - ({}^{12}{C_6} - 1)} \over 2}$$

$$ = {{{{(63)}^2} - {{12!} \over {6!6!}} + 1} \over 2}$$

$$ = {{3969 - 924 + 1} \over 2} = {{3046} \over 2} = 1523$$

**Note :**

(^{n}C_{0} + ^{n}C_{1} + .....+ ^{n}C_{n})^{2}

= (^{n}C_{0})^{2} + (^{n}C_{1})^{2}+ ....+ (^{n}C_{n})^{2} + 2[ ^{n}C_{0}^{n}C_{1} + ^{n}C_{0}^{n}C_{2} + ... +^{n}C_{0}^{n}C_{n}

+ ^{n}C_{1}^{n}C_{2} + ^{n}C_{1}^{n}C_{3} + ... + ^{n}C_{1}^{n}C_{n}

+ ^{n}C_{2}^{n}C_{3} + ^{n}C_{2}^{n}C_{4} + ... +^{n}C_{2}^{n}C_{n}+ ....+ ^{n}C_{n - 1}^{n}C_{n}]

$$ \Rightarrow $$ (2^{n})^{2} = ^{2n}C_{n} + 2(Sum of all possible products of two terms from 

^{n}C_{1}, ^{n}C_{2}, ^{n}C_{3}, ......., ^{n}C_{n})

</details>

---

### Q200. (JEE ADVANCED 2019 · medium)

Five persons A, B, C, D and E are seated in a circular arrangement. If each of them is given a hat of one of the three colours red, blue and green, then the number of ways of distributing the hats such that the persons seated in adjacent seats get different coloured hats is ............


**Answer:** 30

<details><summary>Solution</summary>

Given that no two persons sitting adjacent have hats of
same colour. Also, hats of different colour cannot be
used in 1 + 1 + 3 combination because any three hats
cannot be of same colour.

So, only possible combination due to circular arrangement is 2 + 2 + 1.

So, there are following three cases of selecting hats are 

2R + 2B + 1G or 2B + 2G + 1R or 2G + 2R + 1B.

To distribute these 5 hats first we will select a person which we can done in $${{}^5{C_1}}$$ ways and distribute that hat which is one of it's colour. And, now the remaining four hats can be distributed in two ways. So, total ways will be 3 $$ \times $$ $${{}^5{C_1}}$$ $$ \times $$ 2 = 3 $$ \times $$ 5 $$ \times $$ 2 = 30

</details>

---

### Q201. (JEE MAIN 2018 · medium)

The number of numbers between 2,000 and 5,000 that can be formed with the digits 0, 1, 2, 3, 4 (repetition of digits is not allowed) and are multiple of 3 is :

A. 24
B. 30
C. 36
D. 48

**Answer:** B

<details><summary>Solution</summary>

Here number should be divisible by 3, that means sum of numbers should be divisible by 3.

Possible 4 digits among 0, 1, 2, 3, 4 which are divisible by 3 are 

(1)$$\,\,\,\,$$ (0, 2, 3, 4) Sum of digits = 0 + 2 + 3 +4 = 9 (divisible by 3)

(2) $$\,\,\,\,$$ (0, 1, 2, 3) Sum of digits = 0 + 1 + 2 + 3 = 6 (divisible by 3)

**Case 1 :** 

When 4 digits are (0, 2, 3, 4) then

![](https://imagex.cdn.examgoal.net/3R4b82BWeqZkJMFfg/OxOYkm43wKbY12PT0KKtsriR1dki0/JRv8CIoiECylgeiXoiRy0b/image.png)

$$\therefore\,\,\,\,$$ Total possible numbers = $$^3{C_1}$$ $$ \times $$ $$^3{C_1}$$ $$ \times $$ $$^2{C_1}$$ $$ \times $$ $$^1{C_1}$$ 

=    3 $$ \times $$ 3 $$ \times $$ 2 $$ \times $$ 1 = 18

**Case 2 :**

When 4 digits are (0, 1, 2, 3) then, 

![](https://imagex.cdn.examgoal.net/JThhDwMLrnjaA0Bt2/Z6vxrizSej8NlbxwlIQl8omkfW1yn/4Mc5o3STh0mDlZa1JRqA19/image.png)

$$\therefore\,\,\,\,$$ Total possible number in this case = $$^2{C_1}$$ $$ \times $$ $$^3{C_1}$$ $$ \times $$ $$^2{C_1}$$ $$ \times $$ $$^1{C_1}$$

=    2 $$ \times $$ 3 $$ \times $$ 2 $$ \times $$ 1 = 12

$$\therefore\,\,\,\,$$ Total possible numbers will be = 18 + 12 = 30

</details>

---

### Q202. (JEE MAIN 2018 · medium)

From 6 different novels and 3 different dictionaries, 4 novels and 1 dictionary are to be selected and
arranged in a row on a shelf so that the dictionary is always in the middle. The number of such
arrangements is :

A. at least 750 but less than 1000
B. at least 1000
C. less than 500
D. at least 500 but less than 750

**Answer:** B

<details><summary>Solution</summary>

From 6 different novels 4 novels can be chosen = $${}^6{C_4}$$ ways

And from 3 different dictionaries 1 can be chosen = $${}^3{C_1}$$ ways

$$\therefore$$ From 6 different novels and 3 different dictionaries, 4 novels and 1 dictionary can be chosen = $${}^6{C_4} \times {}^3{C_1}$$ ways

Let 4 novels are N_{1}, N_{2}, N_{3}, N_{4} and 1  dictionary is D_{1}.

 Dictionary should be in the middle. So the arrangement will be like this

_ _ D_{1} _ _

On those 4 blank places 4 novels N_{1}, N_{2}, N_{3}, N_{4} can be placed. And 4 novels can be arrange $$4!$$ ways.

$$\therefore$$ Total no of ways = $${}^6{C_4} \times {}^3{C_1}$$$$ \times 4!$$ = 1080

</details>

---

### Q203. (JEE MAIN 2018 · medium)

The number of four letter words that can be formed using the letters of the word **BARRACK** is :

A. 120
B. 144
C. 264
D. 270

**Answer:** D

<details><summary>Solution</summary>

**Case 1 :**

When all the four letters different then no of words

= ^{5}C_{4} $$ \times $$4!

**Case 2 :**

When out of four letters two letters are R and other two different letters are chosen from B, A, C, K then the no of words 
= ^{4}C_{2} $$ \times $$ $${{4!} \over {2!}}$$ = 72

**Case 3 :**

When out of four letters two letters are A and other two different letters are chosen from B, R, C, K then the no of words 
= ^{4}C_{2} $$ \times $$ $${{4!} \over {2!}}$$ = 72

**Case 4 :**

When word is formed using two R and two A then number of words
 = $${{4!} \over {2!2!}}$$ = 6

So, total number of 4 letters words possible = 120 + 72 + 72 + 6 = 270

</details>

---

### Q204. (JEE MAIN 2018 · easy)

n$$-$$digit numbers are formed using only three digits 2, 5 and 7.  The smallest value of n for which 900 such distinct numbers can be formed, is :

A. 6
B. 7
C. 8
D. 9

**Answer:** B

<details><summary>Solution</summary>

In n digit number first place can be filled with any one of 2, 5, 7. So no of ways first digit can be filled  = 3

Similarly,

no of ways 2nd digit can be filled  = 3 ways

.

.

.

.

- - - - - - nth  - - - - - - - = 3 ways

$$ \therefore $$ Total numbers = 3 $$ \times $$ 3 $$ \times $$ 3 .... n times

= 3^{n}

$$ \therefore $$ According to question, for smallest value of n, 

3^{n} > 900

3^{6} = 729 < 900

3^{7} = 2187 > 900

$$ \therefore $$ n = 7

</details>

---

### Q205. (JEE ADVANCED 2018 · hard)

In a high school, a committee has to be formed from a group of 6 boys M_{1}, M_{2}, M_{3}, M_{4}, M_{5}, M_{6} and 5 girls G_{1}, G_{2}, G_{3}, G_{4}, G_{5}.

(i) Let $$\alpha $$_{1} be the total number of ways in which the committee can be formed such that the committee has 5 members, having exactly 3 boys and 2 girls.

(ii) Let $$\alpha $$_{2} be the total number of ways in which the committee can be formed such that the committee has at least 2 members, and having an equal number of boys and girls.

i) Let $$\alpha $$_{3} be the total number of ways in which the committee can be formed such that the committee has 5 members, at least 2 of them being girls.

(iv) Let $$\alpha $$_{4} be the total number of ways in which the committee can be formed such that the committee has 4 members, having at least 2 girls such that both M_{1} and G_{1} are NOT in the committee together.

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
    
    
        P. The value of $\alpha_1$ is
        1. 136
    
    
        Q. The value of $\alpha_2$ is
        2. 189
    
    
        R. The value of $\alpha_3$ is
        3. 192
    
    
        S. The value of $\alpha_4$ is
        4. 200
    
    
        
        5. 381
    
    
        
        6. 461
    

The correct option is

A. P $$ \to $$ 4; Q $$ \to $$ 6; R $$ \to $$ 2; S $$ \to $$ 1
B. P $$ \to $$ 1; Q $$ \to $$ 4; R $$ \to $$ 2; S $$ \to $$ 3
C. P $$ \to $$ 4; Q $$ \to $$ 6; R $$ \to $$ 5; S $$ \to $$ 2
D. P $$ \to $$ 4; Q $$ \to $$ 2; R $$ \to $$ 3; S $$ \to $$ 1

**Answer:** C

<details><summary>Solution</summary>

Given 6 boys M_{1}, M_{2}, M_{3}, M_{4}, M_{5}, M_{6} and 5 girls G_{1}, G_{2}, G_{3}, G_{4}, G_{5}

(i) $$\alpha $$_{1} $$ \to $$ Total number of ways of selecting 3 boys and 2 girls from 6 boys and 5 girls.

i.e., $${}^6{C_3} \times {}^5{C_2} = 20 \times 10 = 200$$

$$ \therefore $$ $$\alpha $$_{1} = 200

(ii) $$\alpha $$_{2} $$ \to $$ Total number of ways selecting at least 2 member and having equal number of boys and girls i.e., $${}^6{C_1}{}^5{C_1} + {}^6{C_2}{}^5{C_2} + {}^6{C_3}{}^5{C_3} + {}^6{C_4}{}^5{C_4} + {}^6{C_5}{}^5{C_5}$$

= 30 + 150 + 200 + 75 + 6 = 461

$$\alpha $$_{2} = 461

(iii) $$\alpha $$_{3} $$ \to $$ Total number of ways of selecting 5 members in which at least 2 of them girls

i.e., $${}^5{C_2}{}^6{C_3} + {}^5{C_3}{}^6{C_2} + {}^5{C_4}{}^6{C_1} + {}^5{C_5}{}^6{C_0}$$

$$ = 200 + 150 + 30 + 1 = 381$$

$$\alpha $$_{3} = 381

(iv) $$\alpha $$_{4} $$ \to $$ Total number of ways of selecting 4 members in which at least two girls such that M_{1} and G_{1} are not included together.

G_{1} is included $$ \to $$

$${}^4{C_1}.{}^5{C_2} + {}^4{C_2}.{}^5{C_1} + {}^4{C_3}$$

 40 + 30 + 4 = 74

M_{1} is included $$ \to $$

$${}^4{C_2}.{}^5{C_1} + {}^4{C_3}$$ = 30 + 4 = 34

G_{1} and M_{1} both are not included

$${}^4{C_4} + {}^4{C_3}.{}^5{C_1} + {}^4{C_2}.{}^5{C_2}$$ = 1 + 20 + 60 = 81

$$ \therefore $$ Total number = 74 + 34 + 81 = 189

$$\alpha $$_{4} = 189

Now, P $$ \to $$ 4 ; Q $$ \to $$ 6 ; R $$ \to $$ 5 ; S $$ \to $$ 2

Hence, option (C) is correct.

</details>

---

### Q206. (JEE ADVANCED 2018 · easy)

The number of 5 digit numbers which are divisible by 4, with digits from the set {1, 2, 3, 4, 5} and the repetition of digits is allowed, is .................


**Answer:** 625

<details><summary>Solution</summary>

A number is divisible by 4 if last 2 digit number is divisible by 4.

$$ \therefore $$ Last two digit number divisible by 4 from (1, 2, 3, 4, 5) are 12, 24, 32, 44, 52

$$ \therefore $$ The number of 5 digit number which are divisible by 4, from the digit (1, 2, 3, 4, 5) and digit is repeated is 5 $$ \times $$ 5 $$ \times $$ 5 $$ \times $$ (5 $$ \times $$ 1) = 625

</details>

---

### Q207. (JEE MAIN 2017 · medium)

The number of ways in which 5 boys and 3 girls can be seated on a round table if a
particular boy B_{1}  and a particular girl G_{1} never sit adjacent to each other, is :

A. 5 $$ \times $$ 6!
B. 6 $$ \times $$ 6!
C. 7!
D. 5 $$ \times $$ 7!

**Answer:** A

<details><summary>Solution</summary>

Number of ways = Total - when B_{1} and G_{1} sit together 

Total ways to seat 8 people on round table = (8 - 1)! = 7!

When B_{1} and G_{1} sit together then assume B_{1} and G_{1} are one people, so total 7 people are there and among B_{1} and G_{1} they can sit 2! ways.

So total no of ways when B_{1} and G_{1} sit together

= (7 - 1)! $$ \times $$ 2! = 6! $$ \times $$ 2!

Number of ways = 7! - 6! $$ \times $$ 2! = 6!$$ \times $$(7 - 2) = 5 $$ \times $$ 6!

</details>

---

### Q208. (JEE MAIN 2017 · medium)

If all the words, with or without meaning, are written using the letters of the word QUEEN and are arranged as in English dictionary, then the position of the word QUEEN is :

A. 44^{th}
B. 45^{th}
C. 46^{th}
D. 47^{th}

**Answer:** C

<details><summary>Solution</summary>

To find the position of the word QUEEN:

$$\bullet$$ The number of words starting with E is 4! = 24.

$$\bullet$$ The number of words starting with N is $${{4!} \over 2} = 12$$.

$$\bullet$$ The number of words starting with QE is 3! = 6.

$$\bullet$$ Number of words starting with QN is $${{3!} \over 2} = 3$$.

Therefore, the position of the word QUEEN is next to the sum, 24 + 12 + 6 + 3 = 45.

That is, the word 'QUEEN' will be on 46th position.

</details>

---

### Q209. (JEE MAIN 2017 · medium)

A man X has 7 friends, 4 of them are ladies and 3 are men. His wife Y also has 7 friends, 3 of them are
ladies and 4 are men. Assume X and Y have no common friends. Then the total number of ways in which X
and Y together can throw a party inviting 3 ladies and 3 men, so that 3 friends of each of X and Y are in
this party, is:

A. 468
B. 469
C. 484
D. 485

**Answer:** D

<details><summary>Solution</summary>

X(7 Friends)
    Y(7 Friends)
  
  
    
    4 Ladies
    3 Men
    3 Ladies
    4 Men
  
  
    Case 1
    3
    0
    0
    3
  
  
    Case 2
    0
    3
    3
    0
  
  
    Case 3
    2
    1
    1
    2
  
  
    Case 4
    1
    2
    2
    1
  

In Case 1, Case 2, Case 3 and Case 4, total 6 friends are present and 3 from X and 3 from Y and among those 6 friend 3 are ladies and 3 are men in every case.

$$\therefore$$ No of ways 6 friends can be invited =

$$({}^4{C_3} \times {}^3{C_0} \times {}^3{C_0} \times {}^4{C_3})$$ + $$({}^4{C_0} \times {}^3{C_3} \times {}^3{C_3} \times {}^4{C_0})$$ + $$\left( {{}^4{C_2} \times {}^3{C_1} \times {}^3{C_1} \times {}^4{C_2}} \right)$$ + $$\left( {{}^4{C_1} \times {}^3{C_2} \times {}^3{C_2} \times {}^4{C_1}} \right)$$

= 16 + 1 + 324 + 144 = 485

</details>

---

### Q210. (JEE ADVANCED 2017 · medium)

Words of length 10 are formed using the letters A, B, C, D, E, F, G, H, I, J. Let x be the number of such words where no letter is repeated; and let y be the number of such words where exactly one letter is repeated twice and no other letter is repeated. Then, $${y \over {9x}}$$ = ?


**Answer:** 5

<details><summary>Solution</summary>

The given, formed word is of length 10.

It is given that x is the number of words where no letter is repeated.

Also, it is given that y is the number of words where exactly one letter is repeated twice and no other letter is repeated. Therefore,

x = 10!

and y = ^{10}C_{1} $$\times$$ ^{10}C_{2} $$\times$$ ^{9}C_{8} $$\times$$ 8!

Thus, $${y \over {9x}} = {{{}^{10}{C_1} \times {}^{10}{C_2} \times {}^9{C_8} \times 8!} \over {9 \times 10!}}$$

Using $${}^n{C_r} = {{n!} \over {r!(n - r)!}}$$, we get

$${y \over {9x}} = {{\left[ {{{10!} \over {1!(10 - 1)!}} \times {{10!} \over {2!(10 - 2)!}} \times {{9!} \over {8!(9 - 8)!}} \times 8!} \right]} \over {9 \times 10!}}$$

$$ = {{10!} \over {9 \times 2!\, \times 8!}} = {{10 \times 9 \times 8!} \over {9 \times 2 \times 8!}} = {{10} \over 2} = 5$$ [Using $$n! = n(n - 1)(n - 2)......1!$$]

</details>

---

### Q211. (JEE MAIN 2016 · hard)

The sum $$\sum\limits_{r = 1}^{10} {\left( {{r^2} + 1} \right) \times \left( {r!} \right)} $$  is equal to :

A. (11)!
B. 10 $$ \times $$ (11!)
C. 101 $$ \times $$ (10!)
D. 11 $$ \times $$ (11!)

**Answer:** B

<details><summary>Solution</summary>

$$\sum\limits_{r = 1}^{10} {\left( {{r^2} + 1} \right)}  \times r!$$

$$ = \sum\limits_{r = 1}^{10} {\left[ {{{\left( {r + 1} \right)}^2} - 2r} \right]\,.\,r!} $$

$$ = \sum\limits_{r = 1}^{10} {\left[ {{{\left( {r + 1} \right)}^2}\,.\,r!\,\, - \,\,2r\,.\,r!} \right]} $$

$$ = \sum\limits_{r = 1}^{10} {\left( {r + 1} \right)\left( {r + 1} \right)!\,\, - \,\,2\sum\limits_{r = 1}^{10} {r\,.\,r!} } $$

$$ = \sum\limits_{r = 1}^{10} {\left[ {\left( {r + 1} \right)\left( {r + 1} \right)!\,\, - \,r\,\,.\,\,r!} \right]}  - \sum\limits_{r = 1}^{10} {r\,\,.\,\,r!} $$

$$ = \left[ {\left( {2.2! - 1.1!} \right) + \left( {3.3! - 2.2!} \right) + .... + \left( {11.11! - 10.10!} \right)} \right]$$

      $$ - \sum\limits_{r = 1}^{10} {r\,.\,r!} $$

$$=$$   11.11! $$-$$ 1.1! $$-$$ $$\sum\limits_{r = 1}^{10} {r\,.\,r!} $$

$$=$$ (11.11! $$-$$ 1) $$-$$ $$\sum\limits_{r = 1}^{10} {\left( {r + 1 - 1} \right)} \,.\,r!$$

$$=$$ (11.11! $$-$$ 1) $$-$$ $$\sum\limits_{r = 1}^{10} {\left[ {\left( {r + 1} \right)r! - r!} \right]} $$

$$=$$ (11.11! $$-$$ 1) $$-$$ $$\sum\limits_{r = 1}^{10} {\left[ {\left( {r + 1} \right)! - r!} \right]} $$

$$=$$ (11.11! $$-$$ 1) $$-$$ [(2! $$-$$ 1!) + (3! $$-$$ 2!) + . . . .+ (11! $$-$$ 10!)]

$$=$$ (11.11! $$-$$ 1) $$-$$ (11! $$-$$ 1)

$$=$$ 11.11! $$-$$ 11!

$$=$$ 11! (11 $$-$$ 1)

$$=$$ $$10\,.\,\left( {11!} \right)$$

</details>

---

### Q212. (JEE MAIN 2016 · medium)

If    $${{{}^{n + 2}C{}_6} \over {{}^{n - 2}{P_2}}}$$ = 11, then n satisfies the
equation :

A. n^{2} + 3n − 108 = 0
B. n^{2} + 5n − 84 = 0
C. n^{2} + 2n − 80 = 0
D. n^{2} + n − 110 = 0

**Answer:** A

<details><summary>Solution</summary>

$${{{}^{n + 2}{C_6}} \over {{}^{n - 2}{P_2}}} = 11$$

$$ \Rightarrow $$   $${{\left( {n + 2} \right)!} \over {6!\,\left( {n - 4} \right)!}} = 11\,.\,{{\left( {n - 2} \right)!} \over {\left( {n - 4} \right)!}}$$

$$ \Rightarrow $$   (n + 2)!  =  11.6! (n $$-$$ 2)!

$$ \Rightarrow $$   (n + 2) (n + 1) n (n $$-$$ 1)   =   11.6!

$$ \Rightarrow $$   (n + 2) (n + 1) n (n $$-$$ 1) = 11 . 6 . 5 . 4 . 3 . 2 . 1

$$ \Rightarrow $$   (n + 2) (n + 1) n (n $$-$$ 1)   =  11 . 10 . 9 . 8

$$ \therefore $$   n = 9

This value of n satisfy the equation, 

n^{2} + 3n $$-$$ 108 = 0

</details>

---

### Q213. (JEE MAIN 2016 · medium)

If the four letter words (need not be meaningful ) are to be formed using the
letters from the word “MEDITERRANEAN” such that the first letter is R and the fourth letter is E, then the total number of all such words is :

A. $${{11!} \over {{{\left( {2!} \right)}^3}}}$$
B. 110
C. 56
D. 59

**Answer:** D

<details><summary>Solution</summary>

Here total no of different letters present are,

(1)   One M

(2)   Three E (E E E)

(3)   One D

(4)   One I

(5)   One T

(6)   Two R (R R)

(7)   Two A (A A)

(8)    Two N (N N)

In the four letter word first letter is R and last letter is E.

$$ \therefore $$     Word is = R _ _ E

Now remaining letters are, 

M, EE, D, I, T, R, AA, NN

Those 2 empty places can be filled with identical letters [EE, AA, NN] in 3 ways.

Or two empty places can be filled with distinct letters [M, E,  D, I, T, R, A, N] in $${}^8{C_2} \times 2!$$ ways.

$$ \therefore $$   Total no of words = 3 + $${}^8{C_2} \times 2!$$ = 59

</details>

---

### Q214. (JEE MAIN 2016 · medium)

The value of $$\sum\limits_{r = 1}^{15} {{r^2}} \left( {{{{}^{15}{C_r}} \over {{}^{15}{C_{r - 1}}}}} \right)$$ is equal to :

A. 560
B. 680
C. 1240
D. 1085

**Answer:** B

<details><summary>Solution</summary>

We know,

$${{{}^n{C_r}} \over {{}^n{C_{r - 1}}}} = {{n - r + 1} \over r}$$

$$ \therefore $$    $${{^{15}{C_r}} \over {{}^{15}{C_{r - 1}}}} = {{15 - r + 1} \over r} = {{16 - r} \over r}$$

$$ \therefore $$     $$\sum\limits_{r = 1}^{15} {{r^2}} \left( {{{{}^{15}{C_r}} \over {^{15}{C_{r - 1}}}}} \right)$$

$$=$$ $$\sum\limits_{r = 1}^{15} {{r^2}} \left( {{{16 - r} \over r}} \right)$$

$$ = \sum\limits_{r = 1}^{15} {\left( {16r - {r^2}} \right)} $$

$$ = 16\sum\limits_{r = 1}^{15} {r - \sum\limits_{r = 1}^{15} {{r^2}} } $$

$$ = 16 \times {{15 \times 16} \over 2} - {{15 \times 16 \times 31} \over 6}$$

$$=$$  120 $$ \times $$ 16 $$-$$ 40 $$ \times $$ 31

$$=$$  680

</details>

---

### Q215. (JEE MAIN 2016 · medium)

If all the words (with or without meaning) having five letters,formed using the letters of the word SMALL and arranged as in a dictionary, then the position of the word SMALL is :

A. $${46^{th}}$$
B. $${59^{th}}$$
C. $${52^{nd}}$$
D. $${58^{th}}$$

**Answer:** D

<details><summary>Solution</summary>

Clearly, number of words start with $$A = {{4!} \over {2!}} = 12$$

Number of words start with $$L = 4! = 24$$

Number of words start with $$M = {{4!} \over {2!}} = 12$$

Number of words start with $$SA = {{3!} \over {2!}} = 3$$

Number of words start with $$SL = 3! = 6$$

Note that, next word will be "SMALL"

Hence, the position of word "SMALL" is 58th.

</details>

---

### Q216. (JEE ADVANCED 2016 · medium)

A debate club consists of 6 girls and 4 boys. A team of 4 members is to be select from this club including the selection of a captain (from among these 4 members ) for the team. If the team has to include at most one boy, then the number of ways of selecting the team is

A. 380
B. 320
C. 260
D. 95

**Answer:** A

<details><summary>Solution</summary>

We have 6 girls and 4 boys in the club and we have to select team of 4 members in which one is captain and at most one boy.

$\therefore$ We can have one boy and three girls in team or all four girls.
So, selection of 1 boy from 4 boys $={ }^4 C_1$ ways

Selection of 3 girls from 6 girls $={ }^6 \mathrm{C}_3$ ways

Selection of 4 girls from 6 girls $={ }^6 \mathrm{C}_4$ ways

$\therefore$ Total number of ways selecting the team
$$
=\left({ }^4 \mathrm{C}_1 \cdot{ }^6 \mathrm{C}_3+{ }^6 \mathrm{C}_4\right) \times 4
$$

(since, among any of the selection we have 4 choice to select captain)

$$
\begin{aligned}
\therefore \text { Total number of ways } & =(4 \times 20+15) \times 4 \\\\
& =380
\end{aligned}
$$

</details>

---

### Q217. (JEE MAIN 2015 · easy)

The number of integers greater than 6,000 that can be formed, using the digits 3, 5, 6, 7 and 8, without repetition, is:

A. 120
B. 72
C. 216
D. 192

**Answer:** D

<details><summary>Solution</summary>

For a four digit number the first place can be filled in 3 ways with 6 or 7 or 8 and the remaining four places in 4! ways i.e., 3 $$\times$$ 4! = 72.

For a five digit number it can be arranged in 5! ways,

$$\therefore$$ total number of integers = (72 + 120) = 192.

</details>

---

### Q218. (JEE ADVANCED 2015 · medium)

Let n be the number of ways in which 5 boys and 5 girls can stand in a queue in such a way that all the girls stand consecutively in the queue. Let m be the number of ways in which 5 boys and 5 girls can stand in a queue in such a way that exactly four girls stand consecutively in the queue. Then the value of $${m \over n}$$ is


**Answer:** 5

<details><summary>Solution</summary>

Given: 5 boys and 5 girls

$n=$ number of ways of arranging them in a queue such that all the girls stand consecutively.

Let us consider 5 girls as one set

So, we have to arrange 5 boys and one set of girls. They can be arranged in 6 ! ways.

Also, the girls in the set can be arranged in 5 ! ways

So, total number of ways $=6 ! \times 5!$

$$
\Rightarrow n=6 ! \times 5 ! 
$$

Now, $m=$ number of ways of arranging them in a queue, such that exactly four girls stand consecutively.

$\because$ Exactly four girls can stand together so the remaining one girl must not stand consecutively with four girls.

Let us consider 2 cases:

**Case I** : The set of four girls is at the corner. Firstly, four girls are selected out of five girls in ${ }^5 \mathrm{C}_4$ ways. These girls are arranged in 4 ! ways.

Also, these girls can be placed in any of the two corners and the remaining one girl cannot stand next to the set of girls placed at the corner. So, the $5^{\text {th }}$ girl can stand at (7-1-1 = 5 ways) And the boys can be arranged in 5 ! ways.

$$
\begin{aligned}
\text {So, number of ways } & =4 ! \times 2 \times{ }^5 \mathrm{C}_4 \times 5 ! \times 5 \\\\
& =2 \times 5 \times 5 ! \times 5 !
\end{aligned}
$$

**Case II**: The set of four girls are not placed at the corner.

So, four girls can be selected and arranged among themselves in ${ }^5 C_4 \times 4 !=5$ ! ways
These girls are not at the corner so they can be arranged at 5 places.

The $5^{\text {th }}$ girl can stand at $7-2-1=4$ ways. $\{$ As she cannot stand at places near the set of four girls $\}$ and the boys can be arranged in 5 ! ways.

So, number of ways $=5 ! \times 5 \times 5 \times 4 \times 5!$

$$
\begin{aligned}
\Rightarrow m & =(2 \times 5 \times 5 ! \times 5 !)+(5 \times 4 \times 5 ! \times 5 !) \\\\
& =5 ! \times 5 !(10+20) \\\\
& =30 \times 5 ! \times 5 ! \\\\
\therefore \frac{m}{n} & =\frac{30 \times 5 ! \times 5 !}{6 ! \times 5 !} \\\\
\Rightarrow \frac{m}{n} & \left.=\frac{30 \times 5 !}{6 \times 5 !} \quad \quad \because n !=n(n-1) !\right. \\\\
\Rightarrow \frac{m}{n} & =5
\end{aligned}
$$

</details>

---

### Q219. (JEE ADVANCED 2014 · medium)

Six cards and six envelopes are numbered 1, 2, 3, 4, 5, 6 and cards are to be placed in envelopes so that each envelope contains exactly one card and no card is placed in the envelope bearing the same number and moreover the card numbered 1 is always placed in envelope numbered 2. Then the number of ways it can be done is

A. 264
B. 265
C. 53
D. 67

**Answer:** C

<details><summary>Solution</summary>

Given, six cards and six envelops are numbered $$1,2,3,4,5$$ and 6.

The number of arrangements when all six

cards are placed in wronge envelops

$$\begin{aligned}
& =\left| \!{\underline {\,
  {6} \,}} \right.\left(1-\frac{1}{\left| \!{\underline {\,
  {1} \,}} \right.}+\frac{1}{\left| \!{\underline {\,
  {2} \,}} \right.}-\frac{1}{\left| \!{\underline {\,
  {3} \,}} \right.}+\frac{1}{\left| \!{\underline {\,
  {4} \,}} \right.}-\frac{1}{\left| \!{\underline {\,
  {5} \,}} \right.}+\frac{1}{\left| \!{\underline {\,
  {6} \,}} \right.}\right) \\
& =\left| \!{\underline {\,
  {6} \,}} \right.\left[1-\frac{1}{1}+\frac{3}{\left| \!{\underline {\,
  {3} \,}} \right.}-\frac{1}{\left| \!{\underline {\,
  {3} \,}} \right.}+\frac{5}{\left| \!{\underline {\,
  {5} \,}} \right.}-\frac{1}{5}+\frac{1}{\left| \!{\underline {\,
  {6} \,}} \right.}\right] \\
& =\left| \!{\underline {\,
  {6} \,}} \right.\left[\frac{2}{\left| \!{\underline {\,
  {3} \,}} \right.}+\frac{4}{\left| \!{\underline {\,
  {5} \,}} \right.}+\frac{1}{\left| \!{\underline {\,
  {6} \,}} \right.}\right] \\
& =2.6 .5 .4+4.6+1 \\
& =240+24+1 \\
& =265 \\
\end{aligned}$$

In the above dearrangement, there are 5 ways in which card number 1 is going wrong envelope i.e, other than envelope number 1. So, when card number 1 going in envelop number 2 is $$\frac{265}{5}=53$$ ways.

Hint:

In the total dearrangement of 6 cards there are 5 ways in which card number 1 is going other than envelope number 1.

</details>

---

### Q220. (JEE ADVANCED 2014 · easy)

Let $${n \ge 2}$$ be an integer. Take n distinct points on a circle and join each pair of points by a line segment. Colour the line segment joining every pair of adjacent points by blue and the rest by red. If the number of red and blue line segments are equal, then the value of n is


**Answer:** 5

<details><summary>Solution</summary>

Number of blue lines $=n=$ number of sides of polygon so formed.

Number of red lines $={ }^n C_2-n$.

Thus, by joining $n$ points (not more than 2 on a line) there are ${ }^n C_2$ lines formed because for each line two points are required.

Also, red lines come after excluding sides of polygon.

Therefore, $n={ }^n C_2-n$

or ${ }^n C_2=2 n$

$\frac{n(n-1)}{2}=2 n$

or $n-1=4 (\because n \neq 0)$

$\therefore n=5$

</details>

---

### Q221. (JEE ADVANCED 2014 · medium)

Let $${n_1}\, < {n_2}\, < \,{n_3}\, < \,{n_4}\, < {n_5}$$ be positive integers such that $${n_1}\, + {n_2}\, + \,{n_3}\, + \,{n_4}\, + {n_5}$$ = 20. Then the number of such destinct arrangements $$\,({n_1}\,,\,{n_2},\,\,{n_3},\,\,{n_4}\,,{n_5})$$ is


**Answer:** 7

<details><summary>Solution</summary>

As, $n_1 \geq 1, n_2 \geq 2, n_3 \geq 3, n_4 \geq 4, n_5 \geq 5$

Let $n_1-1=x_1 \geq 0, n_2-2=x_2 \geq 0, \ldots$,
$n_5-5=x_5 \geq 0$

$\Rightarrow$ New equation will be

$$
\begin{gathered}
x_1+1+x_2+2+\ldots+x_5+5=20
\end{gathered}
$$

$\begin{array}{r}\Rightarrow x_1+x_2+x_3+x_4+x_5 =20-15=5\end{array}$

Now, $ x_1 \leq x_2 \leq x_3 \leq x_4 \leq x_5$

So the cases can be listed giving -

$$
\begin{array}{c|c|c|c|c}
\hline \boldsymbol{x}_{\boldsymbol{1}} & \boldsymbol{x}_{\mathbf{2}} & \boldsymbol{x}_{\mathbf{3}} & \boldsymbol{x}_{\mathbf{4}} & \boldsymbol{x}_{\mathbf{5}} \\
\hline 0 & 0 & 0 & 0 & 5 \\\hline
0 & 0 & 0 & 1 & 4 \\\hline
0 & 0 & 0 & 2 & 3 \\\hline
0 & 0 & 1 & 1 & 3 \\\hline
0 & 0 & 1 & 2 & 2 \\\hline
0 & 1 & 1 & 1 & 2 \\\hline
1 & 1 & 1 & 1 & 1 \\
\hline
\end{array}
$$

So there are 7 distinct arrangements.

</details>

---

### Q222. (JEE MAIN 2013 · easy)

Let $${T_n}$$ be the number of all possible triangles formed by joining vertices of an n-sided regular polygon. If $${T_{n + 1}} - {T_n}$$ = 10, then the value of n is :

A. 7
B. 5
C. 10
D. 8

**Answer:** B

<details><summary>Solution</summary>

Number of possible triangle using n vertices = ^{n}C_{3}

$$ \therefore $$ T_{n} = ^{n}C_{3}

then T_{n + 1} = ^{n + 1}C_{3}

Given, $${T_{n + 1}} - {T_n}$$ = 10

$$ \Rightarrow $$ ^{n + 1}C_{3} - ^{n}C_{3} = 10

$$ \Rightarrow $$ $${{\left( {n + 1} \right)n\left( {n - 1} \right)} \over 6} - {{n\left( {n - 1} \right)\left( {n - 2} \right)} \over 6}$$ = 10

$$ \Rightarrow $$ 3n(n - 1) = 60

$$ \Rightarrow $$ n(n - 1) = 20

$$ \Rightarrow $$ n^{2} - n - 20 = 0

$$ \Rightarrow $$ (n - 5)(n + 4) = 0

$$ \therefore $$ n = 5

</details>

---

### Q223. (JEE MAIN 2013 · easy)

Let A and B be two sets containing 2 elements and
4 elements respectively. The number of subsets of
A $$ \times $$ B having 3 or more elements is :

A. 219
B. 211
C. 256
D. 220

**Answer:** A

<details><summary>Solution</summary>

A $$ \times $$ B will have 2 $$ \times $$ 4 = 8 elements.

The number of subsets having atleast 3 elements

= ^{8}C_{3} + ^{8}C_{4} + ^{8}C_{5} + ^{8}C_{6} + ^{8}C_{7} + ^{8}C_{8} 

= 2^{8} – (^{8}C_{0} + ^{8}C_{1} + ^{8}C_{2}) = 256 – 1 – 8 – 28 = 219

</details>

---

### Q224. (JEE ADVANCED 2013 · medium)

Consider the set of eight vectors $$V = \left\{ {a\,\hat i + b\,\hat j + c\hat k:a,\,b,\,c\, \in \left\{ { - 1,\,1} \right\}} \right\}$$. Three non-coplanar vectors can be chosen from v in $${2^p}$$ ways. Then p is


**Answer:** 5

<details><summary>Solution</summary>

Given, the set of eight vectors

$$\mathrm{V}=\{a \hat{i}+b \hat{j}+c \hat{k}: a, b, c \in\{-1,1\}\} .$$

Now, the eight vectors are $$\hat{i}+\hat{j}+\hat{k}, \hat{i}+\hat{j}-\hat{k}$$,

$$\begin{aligned}
& \hat{i}-\hat{j}+\hat{k},-\hat{i}+\hat{j}+\hat{k}, \hat{i}-\hat{j}-\hat{k}, \\
& -\hat{i}+\hat{j}-\hat{k},-\hat{i}-\hat{j}+\hat{k} \text { and }-\hat{i}-\hat{j}-\hat{k} .
\end{aligned}$$

Here, $$\hat{i}+\hat{j}+\hat{k}$$ and $$-\hat{i}-\hat{j}-\hat{k}, \hat{i}+\hat{j}-\hat{k}$$ and $$-\hat{i}-\hat{j}+\hat{k}, \hat{i}-\hat{j}+\hat{k}$$ and $$-\hat{i}+\hat{j}-\hat{k},-\hat{i}+\hat{j}+\hat{k}$$ and $$\hat{i}-\hat{j}-\hat{k}$$ are collinear vectors.

$$\begin{aligned}
\text{Let} \quad & \mathrm{S}_1=\{\hat{i}+\hat{j}+\hat{k},-\hat{i}-\hat{j}-\hat{k}\}, \\
& \mathrm{S}_2=\{\hat{i}+\hat{j}-\hat{k},-\hat{i}-\hat{j}+\hat{k}\}, \\
& \mathrm{S}_3=\{\hat{i}-\hat{j}+\hat{k},-\hat{i}+\hat{j}-\hat{k}\} \text { and } \\
& \mathrm{S}_4=\{-\hat{i}+\hat{j}+\hat{k}, \hat{i}-\hat{j}-\hat{k}\}
\end{aligned}$$

For the set of three non - coplanar vector, we have to select three set out of $$\mathrm{S}_1, \mathrm{~S}_2, \mathrm{~S}_3, \mathrm{~S}_4$$ and select one vector in every selected set of $$\mathrm{S_1, S_2}, \mathrm{S}_3, \mathrm{~S}_4$$

$$\begin{aligned}
& \Rightarrow{ }^4 C_3 \cdot{ }^2 C_1 \cdot{ }^2 C_1{ }^2 C_1=2^p \\
& \Rightarrow \quad 4.2 .2 .2=2^p \\
& \Rightarrow \quad 2^5=2^p \\
& \Rightarrow \quad p=5 \\
\end{aligned}$$

Hints :

Recall that $$\hat{i}+\hat{j}+\hat{k}$$ and $$-\hat{i}-\hat{j}-\hat{k}, \hat{i}+\hat{j}-\hat{k}$$ and $$-\hat{i}-\hat{j}+\hat{k}, \hat{i}-\hat{j}+\hat{k}$$ and $$-\hat{i}+\hat{j}-\hat{k},-\hat{i}+\hat{j}+\hat{k}$$ and $$\hat{i}-\hat{j}-\hat{k}$$ are collinear vectors.

</details>

---

### Q225. (JEE MAIN 2012 · medium)

Assuming the balls to be identical except for difference in colours, the number of ways in which one or more balls can be selected from 10 white, 9 green and 7 black balls is:

A. 880
B. 629
C. 630
D. 879

**Answer:** D

<details><summary>Solution</summary>

For alike n objects, number of ways we can select zero or more objects  = n + 1 and number of ways we can select at least one object = n

Given 10 identical white balls, 9 identical green balls and 7 identical black balls.

To find number of ways for selecting atleast one ball.

Number of ways to choose zero or more white balls = (10 + 1) [since, all white balls are mutually identical]

Number of ways to choose zero or more green balls = (9 + 1) [since, all green balls are mutually identical]

Number of ways to choose zero or more black balls = (7 + 1) [since, all black balls are mutually identical]

Hence, number of ways to choose zero or more balls of any colour = (10 + 1) (9 + 1) (7 + 1)

Also, number of ways to choose a total of zero balls = 1

Hence, the number, if ways to choose at least one ball (irrespective of any colour) = (10 + 1) (9 + 1) (7 + 1) $$-$$ 1 = 879

</details>

---

### Q226. (JEE ADVANCED 2012 · medium)

Let $${{a_n}}$$ denote the number of all n-digit positive integers formed  by the digits 0, 1 or both such that no consecutive digits in them are 0.Let $${{b_n}}$$ = the number of such n-digit integers ending with digit 1 and $${{c_n}}$$ =the number of such n-digit integers ending with digit 0.
 The value of $${{b_6}}$$ is

A. 7
B. 8
C. 9
D. 11

**Answer:** B

<details><summary>Solution</summary>

Given, $$b_n$$ denotes the number of $$n$$-digit integer formed by the digits 0, 1 or both such that $$n$$-digit integer ending with 1 and no consecutive digits are '0'.

$$\therefore \quad b_6=$$ six digit number ending with 1.

Like 1 ........... 1, and rest four places are filled as Case No. (I) : Use four ' 1 '

$$\text { Case No. (I) : Use four ' } 1 \text { ' }$$

$$\underline 1 \underbrace {\underline 1 \,\underline 1 \,\underline 1 \,\underline 1 }_{}\underline 1 $$

Number of ways = 1

Case No. (II) : Use three '1' and one '0'

$$\underline 1 \underbrace {\underline 1 \,\underline 1 \,\underline 1 \,\underline 0 }_{}\underline 1 $$

Number of ways $$=\frac{4!}{3!}=4$$

Case No. (III) : Use two '1' and two '0'

$$\underline 1 \underbrace {\underline 1 \,\underline 0 \,\underline 1 \,\underline 0 }_{}\underline 1 $$

or

$$\underline 1 \underbrace {\underline 1 \,\underline 1 \,\underline 0 \,\underline 1 }_{}\underline 1 $$

or

$$\underline 1 \underbrace {\underline 0 \,\underline 1 \,\underline 1 \,\underline 0 }_{}\underline 1 $$

No. of ways = 3

Hence, $$b_6=1+4+3=8$$

</details>

---

### Q227. (JEE ADVANCED 2012 · medium)

Let $${{a_n}}$$ denote the number of all n-digit positive integers formed  by the digits 0, 1 or both such that no consecutive digits in them are 0.Let $${{b_n}}$$ = the number of such n-digit integers ending with digit 1 and $${{c_n}}$$ =the number of such n-digit integers ending with digit 0. 
 Which of the following is correct?

A. $${a_{17}} = {a_{16}} + {a_{15}}$$
B. $${c_{17}} \ne {c_{16}} + {c_{15}}$$
C. $${b_{17}} \ne {b_{16}} + {c_{16}}$$
D. $${a_{17}} = {c_{17}} + {b_{16}}$$

**Answer:** A

<details><summary>Solution</summary>

For $$a_n$$

Case I : If the unit digit is 1, and rest $$(n-1)$$ places are filled as $$a_{n-1}$$

$$\mathrm{\underbrace {1\underline {} \,\underline {} \,\underline {} \,\underline {...} \,\underline {...} \,\underline {} }_{(n - 1)\,places}\underline 1}$$

Case II : If the unit digit is 0, then tenth place must be 1 and rest $$(n-2)$$ places are filled as $$a_{n-2}$$

$$\mathrm{\underbrace {1\underline {} \,\underline {} \,\underline {} \,\underline {} \,....\,\underline {} }_{(n - 2)\,place}\underline 1 \underline 0}$$

$$\begin{aligned}
& \text { Hence, } a_n =a_{n-1}+a_{n-2} \\
\Rightarrow \quad & a_{17} =a_{16}+a_{15}
\end{aligned}$$

</details>

---

### Q228. (JEE ADVANCED 2012 · medium)

The total number of ways in which 5 balls of different colours can be distributed among 3 persons so that each person gets at least one ball is

A. 75
B. 150
C. 210
D. 243

**Answer:** B

<details><summary>Solution</summary>

Here, 5 distinct balls are to be distributed amongst 3 persons so that each gets at least one 
ball. So, two possible cases arises

Case I : Two of the persons get one-one ball each and the third person gets three balls.

i.e. 
.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-baqh{text-align:center;vertical-align:top}

  
    A
    B
    C
  

  
    1
    1
    3
  

Now, A can get the ball in $${ }^5 \mathrm{C}_1$$ ways. After that, $$B$$ can get one ball in $${ }^4 C_1$$ ways and then after $$C$$ can get three balls in $${ }^3 \mathrm{C}_3$$ ways.

Hence, Total number of ways

$$\begin{aligned}
& ={ }^5 \mathrm{C}_1 \cdot{ }^4 \mathrm{C}_1 \cdot{ }^3 \mathrm{C}_3 \times \frac{3!}{2!} \\
& =5 \times 4 \times 1 \times \frac{3 \times 2 \times 1}{2 \times 1} \\
& =60
\end{aligned}$$

Case II : Two of the persons get two-two balls each and the third person gets one ball.

i.e. 
.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-baqh{text-align:center;vertical-align:top}

  
    A
    B
    C
  

  
    2
    2
    1
  

Now, A can get two balls in $${ }^5 \mathrm{C}_2$$ ways. After that, $$B$$ can get 2 ball in $${ }^3 \mathrm{C}_2$$ ways and then after $$C$$ can get 1 ball in $${ }^1 C_1$$ way. Hence, total number of ways

$$\begin{aligned}
& ={ }^5 C_2 \cdot{ }^3 C_2{ }^1 C_1 \cdot \frac{3!}{2!} \\
& =\frac{5 \times 4}{2 \times 1} \times \frac{3 \times 2}{2 \times 1} \times 1 \times \frac{3 \times 2 \times 1}{2 \times 1} \\
& =90
\end{aligned}$$

Hence, total number of ways to distribute 5 balls $$=60+90=150$$

Combination with Repetition

(i) Only two possible cases arises:

Case I :

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-baqh{text-align:center;vertical-align:top}

  
    A
    B
    C
  

  
    1
    1
    3
  

Case II:

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-baqh{text-align:center;vertical-align:top}

  
    A
    B
    C
  

  
    2
    2
    1
  

(iii) Use the concept of combination to find individual ways and then add up the total ways in each case.

</details>

---

### Q229. (JEE MAIN 2011 · medium)

These are 10 points in a plane, out of these 6 are collinear, if N is the number of triangles formed by joining these points. then:

A. $$N \le 100$$
B. $$100 < N \le 140$$
C. $$140 < N \le 190\,$$
D. $$N > 190$$

**Answer:** A

<details><summary>Solution</summary>

We need 3 points to create a triangle. With 10 points number of triangle possible $${}^{10}{C_3}$$

Here 6 points are on the same line so we can't make any triangle with those 6 points.

 So subtract $${}^{6}{C_3}$$.

$$\therefore$$ $$N = {}^{10}{C_3} - {}^6{C_3}$$

$$ = {{10\,.\,9\,.\,8} \over {1\,.\,2\,.\,3}} - {{6\,.\,5\,.\,4} \over {1\,.\,2\,.\,3}}$$

$$ = 120 - 20$$

$$ = 100$$

</details>

---

### Q230. (JEE MAIN 2011 · medium)

** Statement - 1: ** The number of ways of distributing 10 identical balls in 4 distinct boxes such that no box is emply is $${}^9{C_3}$$.

 **  Statement - 2: ** The number of ways of choosing any 3 places from 9 different places is $${}^9{C_3}$$.

A. Statement - 1 is true,  Statement - 2 is true,  Statement - 2 is not a correct explanation for  Statement - 1.
B. Statement - 1 is true,  Statement - 2 is false.
C. Statement - 1 is false, Statement - 2 is true.
D. Statement - 1 is true, Statement - 2 is true, Statement - 2 is a correct explanation for Statement - 1.

**Answer:** A

<details><summary>Solution</summary>

Let XA_{}, X_{B}, X_{C} and X_{D} represent number of balls present in box A, B, C and D respectively.

As no box can be empty so,

X_{A} $$\ge$$ 1, X_{B} $$\ge$$ 1, X_{C} $$\ge$$ 1 and X_{D} $$\ge$$ 1

$$\Rightarrow$$ X_{A} $$-$$ 1 $$\ge$$ 0, $$\Rightarrow$$ X_{B} $$-$$ 1 $$\ge$$ 0, $$\Rightarrow$$ X_{C} $$-$$ 1 $$\ge$$ 0 and $$\Rightarrow$$ X_{D} $$-$$ 1 $$\ge$$ 0

t_{A} $$\ge$$ 0, t_{B} $$\ge$$ 0, t_{C} $$\ge$$ 0 and t_{D} $$\ge$$ 0

According to the question,

X_{A} + X_{B} + X_{C} + X_{D} = 10

$$\Rightarrow$$ (X_{A} $$-$$ 1) + (X_{B} $$-$$ 1) + (X_{C} $$-$$ 1) + (X_{D} $$-$$ 1) = 6

$$\Rightarrow$$ t_{A} + t_{B} + t_{C} + t_{D} = 6

Now question becomes, box A, B, C, and D can have none or one or more balls and total balls are 6

From formula we know, n things can be distributed among r people in $${}^{n + r - 1}{C_{r - 1}}$$ ways where each people can have either 0 or more things.

$$\therefore$$ 6 balls can be distributed among 4 boxes in $${}^{6 + 4 - 1}{C_{4 - 1}} = {}^9{C_3}$$ ways where each box can have either 0 or more balls.

Therefore, Statement 1 is correct. The number of ways of choosing any 3 places from 9 different places is $${}^9{C_3}$$ ways. But Statement - 2 is not the correct explanation of Statement - 1.

</details>

---

### Q231. (JEE MAIN 2010 · easy)

There are two urns. Urn A has 3 distinct red balls and urn B has 9 distinct blue balls. From each urn two balls are taken out at random and then transferred to the other. The number of ways in which this can be done is

A. 36
B. 66
C. 108
D. 3

**Answer:** C

<details><summary>Solution</summary>

Thus number of ways $$ = ({}^3{C_2}) \times ({}^9{C_2}) = 3 \times {{9 \times 8} \over 2} = 108$$

</details>

---

### Q232. (JEE MAIN 2009 · medium)

From 6 different novels and 3 different dictionaries, 4 novels and 1 dictionary are to be selected and arranged in a row on a shelf so that the dictionary is always in the middle. Then the number of such arrangement is :

A. at least 500 but less than 750
B. at least 750 but less than 1000
C. at least 1000
D. less than 500

**Answer:** C

<details><summary>Solution</summary>

From 6 different novels 4 novels can be chosen = $${}^6{C_4}$$ ways

And from 4 different dictionaries 1 can be chosen = $${}^3{C_1}$$ ways

$$\therefore$$ From 6 different novels and 3 different dictionaries, 4 novels and 1 dictionary can be chosen = $${}^6{C_4} \times {}^3{C_1}$$ ways

Let 4 novels are N_{1}, N_{2}, N_{3}, N_{4} and 1  dictionary is D_{1}.

 Dictionary should be in the middle. So the arrangement will be like this

_ _ D_{1} _ _

On those 4 blank places 4 novels N_{1}, N_{2}, N_{3}, N_{4} can be placed. And 4 novels can be arrange $$4!$$ ways.

$$\therefore$$ Total no of ways = $${}^6{C_4} \times {}^3{C_1}$$$$ \times 4!$$ = 1080

</details>

---

### Q233. (JEE ADVANCED 2009 · medium)

The number of seven digit integers, with sum of the digits equal to 10 and formed by using the digits 1, 2 and 3 only, is

A. 55
B. 66
C. 77
D. 88

**Answer:** C

<details><summary>Solution</summary>

The two possible cases are as follows:

Case 1 : There are five 1's; one 2; one 3. Therefore, the number of numbers is 7!/5! = 42.

Case 2 : There are four 1's; three 2's. Therefore, the number of numbers is 7!/4! 3! = 35. Hence, the total number of numbers is 42 + 35 = 77

</details>

---

### Q234. (JEE ADVANCED 2009 · easy)

Let $$\left( {x,\,y,\,z} \right)$$ be points with integer coordinates satisfying the system of homogeneous equation: 
$$$\matrix{
   {3x - y - z = 0}  \cr 
   { - 3x + z = 0}  \cr 
   { - 3x + 2y + z = 0}  \cr 

 } $$$
Then the number of such points for which $$x^2 + {y^2} + {z^2} \le 100$$ is


**Answer:** 7

<details><summary>Solution</summary>

To solve this problem, we need to find the integer points $$\left( {x,\,y,\,z} \right)$$ that satisfy the given system of homogeneous equations:

$$\matrix{    {3x - y - z = 0}  \cr     { - 3x + z = 0}  \cr     { - 3x + 2y + z = 0}  \cr   }$$

Firstly, let’s solve for $$z$$ in terms of $$x$$ from the second equation:

$$ - 3x + z = 0 \Rightarrow z = 3x $$

Next, substitute $$z = 3x$$ into the first equation:

$$ 3x - y - 3x = 0 \Rightarrow -y = 0 \Rightarrow y = 0 $$

With $$y = 0$$ and $$z = 3x$$, the third equation also should be satisfied. Let's substitute $$y$$ and $$z$$ back into the third equation to verify:

$$ - 3x + 2y + z = 0 \Rightarrow - 3x + 2(0) + 3x = 0 $$

This equation holds true, confirming that the solutions for $$y$$ and $$z$$ remain consistent. Therefore, the points that satisfy the given system are of the form:

$$\left( x,\,0,\,3x \right)$$

Additionally, we need $$x^2 + y^2 + z^2 \le 100$$. Substituting $$y = 0$$ and $$z = 3x$$, we get:

$$ x^2 + 0^2 + (3x)^2 \le 100 $$

This further simplifies to:

$$ x^2 + 9x^2 \le 100 $$

$$ 10x^2 \le 100 $$

$$ x^2 \le 10 $$

Hence, $$ -\sqrt{10} \le x \le \sqrt{10} $$

Since $$x$$ must be an integer, we evaluate acceptable values for $$x$$:

$$x \in \{-3,\,-2,\,-1,\,0,\,1,\,2,\,3\}$$

For each of these values, let’s determine the corresponding points $$\left( x,\,0,\,3x \right)$$:

- $$( -3,\,0,\,-9 )$$

- $$( -2,\,0,\,-6 )$$

- $$( -1,\,0,\,-3 )$$

- $$( 0,\,0,\,0 )$$

- $$( 1,\,0,\,3 )$$

- $$( 2,\,0,\,6 )$$

- $$( 3,\,0,\,9 )$$

Thus, there are a total of 7 such points.

Therefore, the number of integer-coordinate points $$\left( x,\,y,\,z \right)$$ satisfying the given system of equations and the condition $$x^2 + y^2 + z^2 \le 100$$ is **7**.

</details>

---

### Q235. (JEE MAIN 2008 · medium)

How many different words can be formed by jumbling the letters in the word MISSISSIPPI in which no two S are adjacent?

A. $$8.{}^6{C_4}.{}^7{C_4}$$
B. $$6.7.{}^8{C_4}$$
C. $$6.8.{}^7{C_4}$$.
D. $$7.{}^6{C_4}.{}^8{C_4}$$

**Answer:** D

<details><summary>Solution</summary>

This problem is solved using gap method. As here no 'S' is adjacent to each other so we have to put them in the gap. So first write all the letters other than 'S' such a way that there is a gap between two letters.

Given word is MISSISSIPPI.

Here, I = 4 times, S = 4 times, P = 2 times, M = 1 time

_M_I_I_I_I_P_P_

Those seven letters M, I, I, I, I, P, P can be arranged in $${{7!} \over {4!2!}}$$ ways

Those seven letters creates 8 gaps and we have to choose 4 gaps from those 8 gaps to put those four 'S' letters.

This can be done $${}^8{C_4}$$ ways.

After placing those four 'S' letters we can arrange them in $${{4!} \over {4!}}$$ ways.

Therefore, required number of words

$$ = {{7!} \over {4!2!}} \times {}^8{C_4} \times {{4!} \over {4!}}$$

$$ = {{7\,.\,6!} \over {4!4!}} \times {}^8{C_4}$$

$$ = 7\,.\,{}^6{C_4}\,.\,{}^8{C_4}$$

</details>

---

### Q236. (JEE MAIN 2008 · medium)

In a shop there are five types of ice-cream available. A child buys six ice-cream.

 ** Statement - 1: ** The number of different ways the child can buy the six ice-cream is $${}^{10}{C_5}$$.

 ** Statement - 2: ** The number of different ways the child can buy the six ice-cream is equal to the number of different ways of arranging 6 A and 4 B's in a row.

A. Statement - 1 is false,  Statement - 2 is true
B. Statement - 1 is true,  Statement - 2 is true,  Statement - 2 is a correct explanation for  Statement - 1
C. Statement - 1 is true,  Statement - 2 is true,  Statement - 2 is not a correct explanation for  Statement - 1
D. Statement - 1 is true,  Statement - 2 is false

**Answer:** A

<details><summary>Solution</summary>

**Note :** n items can be distribute among p persons are $${}^{n + p - 1}{C_{p - 1}}$$ ways.

Here n = 6 ice-cream

p = 5 types of ice-cream

Each ice-cream belongs to one of the 5 ice-cream type. So chosen 6 ice-crean can be divide into 5 types of ice-cream.

$$ \therefore $$ The number of different ways the child can buy the six ice-cream is = $${}^{6 + 5 - 1}{C_{5 - 1}}$$ = $${}^{10}{C_4}$$

$$ \therefore $$ **Statement - 1 is false.**

Number of different ways of arranging 6 A and 4 B's in a row

= $${{10!} \over {6!4!}} = {}^{10}{C_4}$$

$$ \therefore $$ **Statement - 2 is true.**

</details>

---

### Q237. (JEE ADVANCED 2008 · medium)

Consider all possible permutations of the letters of the word ENDEANOEL. Match the Statements/Expressions in Column I with the Statements/Expressions in Column II.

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
    The number of permutations containing the word ENDEA is
    (P)
    5!
  
  
    (B)
    The number of permutations in which the letter E occurs in the first and the last position is
    (Q)
    2 $$\times$$ 5!
  
  
    (C)
    The number of permutations in which none of the letters D, L, N occurs in the last five positions is
    (R)
    7 $$\times$$ 5!
  
  
    (D)
    The number of permutations in which the letters A, E, O occur only in odd positions is
    (S)
    21 $$\times$$ 5!

A. (A) - p ; (B) - s; (C) - q ; (D) - q
B. (A) - q ; (B) - q ; (C) - s ; (D) - p
C. (A) - p ; (B) - s; (C) - p ; (D) - r
D. (A) - p ; (B) - r ; (C) - q ; (D) - p

**Answer:** A

<details><summary>Solution</summary>

(A) Considering ENDEA as one group, remaining letters are N, O, E, L.

So, no. of permutations = 5!

(A) - (i)

(B) E occurs in 1^{st} and last positions. The remaining letters are N, N, D, A, O, E, L.

No. of permutation

$$ = {{7!} \over {2!}} = {{7 \times 6} \over 2} \times 5! = 21! \times 5!$$

(B) - (iv)

(C) D, L, N should not occur in last five positions

$$\Rightarrow$$ D, L, N should occur in 1^{st} four positions, but we have D, L, N, N.

So, ways of arranging D, L, N, N in 1^{st} four positions

$$ = {{4!} \over {2!}} = 12$$

Ways of arranging remaining E, E, A, O, E in last five positions $$ = {{5!} \over {3!}} = 20$$,

Total $$=12\times20=240=2\times5!$$

(C) - (iv)

(D) A, E, O occur in odd positions.

No. of odd positions = 5 and letters are E, E, E, A, O. i.e. 5

Ways of arranging those 5 letters in 5 odd positions $$ = {{5!} \over {3!}} = 20$$

Remaining 4 letters D, L, N, N can be arranged in remaining 4 positions in $$ = {{4!} \over {2!}} = 12$$ ways

Total no. of permutations $$=20\times12=240=2\times5!$$

(D) - (iii)

</details>

---

### Q238. (JEE MAIN 2007 · medium)

The set S = {1, 2, 3, ........., 12} is to be partitioned into three sets A, B, C of equal size. Thus $$A \cup B \cup C = S,\,A \cap B = B \cap C = A \cap C = \phi $$. The number of ways to partition S is

A. $${{12!} \over {{{(4!)}^3}}}\,\,$$
B. $${{12!} \over {{{(4!)}^4}}}\,\,$$
C. $${{12!} \over {3!\,\,{{(4!)}^3}}}$$
D. $${{12!} \over {3!\,\,{{(4!)}^4}}}$$

**Answer:** A

<details><summary>Solution</summary>

The total number of ways is

$${}^{12}{C_4} \times {}^{12 - 4}{C_4} \times {}^{12 - 4 - 4}{C_4} = {}^{12}{C_4} \times {}^8{C_4} \times {}^4{C_4} = {{12!} \over {{{(4!)}^3}}}$$

</details>

---

### Q239. (JEE ADVANCED 2007 · medium)

The letters of the word COCHIN are permuted and all the permutations are arranged in an alphabetical order as in an English dictionary. The number of words that appear before the word COCHIN is

A. 360
B. 192
C. 96
D. 48

**Answer:** C

---

### Q240. (JEE ADVANCED 2007 · )

The letters of the word COCHIN are permuted and all the permutations are arranged in an alphabetical order as in an English dictionary. The number of words that appear before the word COCHIN is :

A. 360
B. 192
C. 96
D. 48

**Answer:** C

<details><summary>Solution</summary>

The letter of word COCHIN in alphabetic order are C, C, H, I, N, O

Fixing $$1^{\text {st }}$$ letter $$\mathrm{C}$$ and keeping $$\mathrm{C}$$ at second place, rest 4 can be arranged in 4 ! ways.

Similarly, the words starting with $$\mathrm{CH}, \mathrm{CI}, \mathrm{CN}$$ are 4 ! in each case

Then fixing first two letters as CO next four places, when filled in alphabetic order give the word COCHIN.

$$\therefore$$ Number of words coming before COCHIN are $$4 \times 4$$!

$$=4\times24=96$$

</details>

---

### Q241. (JEE MAIN 2006 · easy)

At an election, a voter may vote for any number of candidates, not greater than the number to be elected. There are 10 candidates and 4 are of be selected, if a voter votes for at least one candidate, then the number of ways in which he can vote is

A. 5040
B. 6210
C. 385
D. 1110

**Answer:** C

<details><summary>Solution</summary>

A voter can give vote to either 1 candidate or 2 candidates or 3 candidates or 4 candidates.

Case 1 : When he give vote to only 1 candidate then no ways = $${}^{10}{C_1}$$

Case 2 : When he give vote to 2 candidates then no ways = $${}^{10}{C_2}$$

Case 3 : When he give vote to 3 candidates then no ways = $${}^{10}{C_3}$$

Case 4 : When he give vote to 4 candidates then no ways = $${}^{10}{C_4}$$

So, total no of ways he can give votes 

= $${}^{10}{C_1} + {}^{10}{C_2} + {}^{10}{C_3} + {}^{10}{C_4}$$

= 385

**Note :** Here we use addition rule as he can vote any one of those four rules. Whenever there is "or" choices, we use addition rule.

</details>

---

### Q242. (JEE MAIN 2005 · medium)

If the letter of the word SACHIN are arranged in all possible ways and these words are written out as in dictionary, then the word SACHIN appears at serial number

A. 601
B. 600
C. 603
D. 602

**Answer:** A

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/7kejek1fi92rf/85ef26f4-e7c2-4d63-896d-bfd7f1d9eb26/2e2d80b0-e881-11e9-a7bc-b7b08ce8d541/file-7kejek1fi92rg-1040w.jpg)

![](https://imagex.cdn.examgoal.net/7kejek1fid3p4/f37980c6-09c2-4b89-804f-2006c0bf7807/9e232780-e881-11e9-a7bc-b7b08ce8d541/file-7kejek1fid3p5-1040w.jpg)

![](https://imagex.cdn.examgoal.net/7kejek1fiiref/7aeaa14e-2c3f-4268-8b66-1fd8ca904aa0/3b7e3470-e882-11e9-a7bc-b7b08ce8d541/file-7kejek1fiireg-1220w.jpg)

![](https://imagex.cdn.examgoal.net/7kejek1finp9s/17ba180d-a1d1-4ebc-8e8c-e6b301a1ed0c/c4e4eb00-e882-11e9-a7bc-b7b08ce8d541/file-7kejek1finp9t-1040w.jpg)

</details>

---

### Q243. (JEE ADVANCED 2005 · medium)

A rectangle with sides of lenght (2m - 1) and (2n - 1) units is divided into squares of unit lenght by drawing parallel lines as shown in the diagram, then the  number of rectangles possible  with odd side lengths is 
![](https://imagex.cdn.examgoal.net/EQp7tYyWxuTwGnKs7/Mq2by69NbPTs4skhFTWlFriPmDeTk/xP8wVUgXRtKDo6wxEkjUXz/uploadfile.jpg)

A. $${(m + n - 1)^2}$$
B. $${4^{m + n - 1}}$$
C. $${m^2}\,{n^2}$$
D. $$m(m + 1)\,n\,(m + 1)$$

**Answer:** C

---

### Q244. (JEE ADVANCED 2005 · medium)

If the LCM of p, q is $${r^2}\,{r^4}\,{s^2}$$, where r, s, t are prime numbers and p, q are the positive integers then number of ordered pair (p, q) is

A. 252
B. 254
C. 225
D. 224

**Answer:** C

---

### Q245. (JEE ADVANCED 2005 · medium)

If total number of runs scored in n matches is $$\left( {{{n + 1} \over 4}} \right)\,\,({2^{n + 1}} - n - 2)\,$$ where $$n > 1$$, and the runs scored in the $${k^{th}}$$ match are given by k. $$\,{2^{n + 1 - k}}$$, where $$1 \le k \le n$$. Find n.


**Answer:** 7

---

### Q246. (JEE MAIN 2004 · easy)

How many ways are there to arrange the letters in the word GARDEN with vowels in alphabetical order

A. 480
B. 240
C. 360
D. 120

**Answer:** C

<details><summary>Solution</summary>

In the word ''GARDEN'', there are two vowels A and E present, and A should come always before E.

$$\therefore\,\,\,$$ Total no of ways = $${{6!} \over {2!}}$$ = 360

Here A and E  has  fixed order that is why we divide by 2!.

</details>

---

### Q247. (JEE MAIN 2004 · easy)

The number of ways of distributing 8 identical balls in 3 distinct boxes so that none of the boxes is empty is

A. $${}^8{C_3}$$
B. 21
C. $${3^8}$$
D. 5

**Answer:** B

<details><summary>Solution</summary>

To distribute n objects among p people where everyone should get atleast one object, then number of ways to distribute those n objects

= $${}^{n - 1}{C_{p - 1}}$$

For this question, n = 8 and p = 3

$$ \therefore $$ Number of ways = $${}^{8 - 1}{C_{3 - 1}}$$ = $${}^7{C_2}$$ = 21

</details>

---

### Q248. (JEE ADVANCED 2004 · medium)

Prove by permulation or otherwise $${{({n^2})!} \over {{{(n!)}^n}}}$$ is an integer $$(n \in {1^ + })$$.


**Answer:** solve it.

---

### Q249. (JEE MAIN 2003 · medium)

The number of ways in which 6 men and 5 women can dine at a round table if no two women are to sit together is given by

A. $$7!\, \times 5!\,\,$$
B. $$6!\, \times 5!$$
C. $$30!$$
D. $$5!\, \times 4!$$

**Answer:** B

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/SQ6PLd2RkkJfHddRE/mvsvFm6ZLuXL7md1GOg9ejwN0m0O1/3skQFXCf6jMuJ3nPB8A4Gi/image.png)

6 men can sit at the round table = $$\left( {6 - 1} \right)! = 5!$$ ways

Now at the round table among 6 men there are 6 empty places and 5 women can sit at those 6 empty positions.

![](https://imagex.cdn.examgoal.net/wt8ItfkNTuIN6pRPh/xeDfjcRdlQW5nFbaTaqJoHVPNMcW0/4twbHkUf1YXSzn0KJkQMHS/image.png)

So total no of ways 6 men and 5 women can dine at the round table

 = $$5!\, \times {}^6{C_5} \times 5!$$

= $$5!\, \times 6 \times 5!$$

= $$5!\, \times 6!$$

</details>

---

### Q250. (JEE MAIN 2003 · easy)

A student is to answer 10 out of 13 questions in an examination such that he must choose at least 4 from the first five questions. The number of choices available to him is

A. 346
B. 140
C. 196
D. 280

**Answer:** C

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/W9jMneou2LA59KD7s/qkg7AQFXs0qUBfDIyMHU6G6ZkO4Mu/kY8VNthUmgzORwBx2yMlW3/image.png)

**Case 1 :**

No of ways student can answer 10 questions = $${}^5{C_4} \times {}^8{C_6}$$ = 140

**Case 2 :**

No of ways student can answer 10 questions = $${}^5{C_5} \times {}^8{C_5}$$ = 56

$$\therefore$$ Total ways = 140 + 56 = 196

</details>

---

### Q251. (JEE MAIN 2003 · medium)

If $${}^n{C_r}$$ denotes the number of combination of n things taken r at a time, then the expression $$\,{}^n{C_{r + 1}} + {}^n{C_{r - 1}} + 2\, \times \,{}^n{C_r}$$ equals

A. $$\,{}^{n + 1}{C_{r + 1}}$$
B. $${}^{n + 2}{C_r}$$
C. $${}^{n + 2}{C_{r + 1}}$$
D. $$\,{}^{n + 1}{C_r}$$

**Answer:** C

<details><summary>Solution</summary>

Arrange it this way,

$$^n{C_{r + 1}} + 2.{}^n{C_r} + {}^n{C_{r - 1}}$$

$$ = {}^n{C_{r + 1}} + {}^n{C_r} + {}^n{C_r} + {}^n{C_{r - 1}}$$

$$\left[ \, \right.$$ Now use the rule, 

        $$\left. {{}^n{C_r} + {}^n{C_{r - 1}} = {}^{n + 1}{C_r}} \right]$$

$$ = {}^{n + 1}{C_{r + 1}} + {}^{n + 1}Cr$$

$$ = {}^{n + 2}{C_{r + 1}}$$

</details>

---

### Q252. (JEE MAIN 2002 · medium)

Number greater than 1000 but less than 4000 is formed using the digits 0, 1, 2, 3, 4 (repetition allowed). Their number is :

A. 125
B. 105
C. 374
D. 625

**Answer:** C

<details><summary>Solution</summary>

There are 3 possible ways that we can make number greater than 1000 but less than 4000 using the digits 0, 1, 2, 3, 4 where repetition is allowed

**Case 1 :** First digit is 1 = 1 _ _ _

Possible numbers starting with 1 = 1$$ \times $$5$$ \times $$5$$ \times $$5 = 125

But this includes 1000 also which does not satisfy the given condition of being greater than 1000. Hence there will be 124 numbers having 1 in the first place.

**Case 2 :** First digit is 2 = 2 _ _ _

Possible numbers starting with 2 = 1$$ \times $$5$$ \times $$5$$ \times $$5 = 125

**Case 3 :** First digit is 3 = 3 _ _ _

Possible numbers starting with 3 = 1$$ \times $$5$$ \times $$5$$ \times $$5 = 125

Total possible numbers = 124 + 125 + 125 = 374

</details>

---

### Q253. (JEE MAIN 2002 · easy)

Total number of four digit odd numbers that can be formed using 0, 1, 2, 3, 5, 7 (using repetition allowed) are :

A. 216
B. 375
C. 400
D. 720

**Answer:** D

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/2Yq95yiQwye1ShR7I/LqJlgLJMHJCICdnuqXVpYjCXs1irL/KxhvLEhyIWDvlR2xV2Kooy/image.png)

$$\therefore$$ Total no of ways = 5$$ \times $$6$$ \times $$6$$ \times $$$${}^4{C_1}$$ = 720

</details>

---

### Q254. (JEE MAIN 2002 · medium)

Five digit number divisible by 3 is formed using 0, 1, 2, 3, 4 and 5 without repetition. Total number of such numbers are :

A. 312
B. 3125
C. 120
D. 216

**Answer:** D

<details><summary>Solution</summary>

**Note :** For a number to be divisible by 3, the sum of digits should be divisible by 3.

Here given numbers are 0, 1, 2, 3, 4 and 5. Out of those 6 numbers possible sets of 5 numbers are (1, 2, 3, 4, 5) and (0, 1, 2, 4, 5) whose sum are divisible by 3.

**Set 1 :** Set is = (1, 2, 3, 4, 5). Sum of digits = 1 + 2 + 3 + 4 + 5 = 15 (Divisible by 3)

![](https://imagex.cdn.examgoal.net/o8KOhIH29o7j9qnK0/anP0DFZ8yzpMUikYtaGZ4IKXkuPX9/u4pypGVuaFuCUFJVKHufTs/image.png)

So total no of arrangement = 1$$ \times $$2$$ \times $$3$$ \times $$4$$ \times $$5 = 5!

**Set 2 :** Set is = (0, 1, 2, 4, 5). Sum of digits = 0 + 1 + 2 + 4 + 5 = 12 (Divisible by 3)
![](https://imagex.cdn.examgoal.net/6sbYLpJlBdS8WIVNJ/1nGWJAkeUHWCQYtn6mH0aveYyOefh/hUg1zTx1U7Vkwfx75USzkx/image.png)

So total no of arrangement = 4$$ \times $$4$$ \times $$3$$ \times $$2$$ \times $$1 = 4.4!

$$\therefore$$ Total arrangement = 5! +  4.4! = 216

</details>

---

### Q255. (JEE MAIN 2002 · easy)

The sum of integers from 1 to 100 that are divisible by 2 or 5 is :

A. 3000
B. 3050
C. 3600
D. 3250

**Answer:** B

<details><summary>Solution</summary>

According to this question, any number between 1 to 100 should be divisible by 2 or 5 but not by 2$$ \times $$5 = 10.

Possible numbers between 1 to 100 divisible by 2 are 2, 4, 6, .... , 100

This is an A.P where first term = 2, last term = 100 and total terms = 50.

$$ \therefore $$ Sum of the numbers divisible by 2

 = $${{50} \over 2}\left[ {2 + 100} \right]$$

= 25$$ \times $$102

= 2550

Possible numbers between 1 to 100 divisible by 5 are 5, 10, 15, .... , 100

$$ \therefore $$ Sum of the numbers divisible by 5

 = $${{20} \over 2}\left[ {5 + 100} \right]$$

= 10$$ \times $$105

= 1050

 And possible numbers between 1 to 100 divisible by 10 are 10, 20, 30, .... , 100

$$ \therefore $$ Sum of the numbers divisible by 10

 = $${{10} \over 2}\left[ {10 + 100} \right]$$

= 5$$ \times $$110

= 550

$$ \therefore $$ Required sum = 2550 + 1050 - 550 = 3050

</details>

---

### Q256. (JEE ADVANCED 2002 · easy)

The number of arrangements of the letters of the word BANANA in which the two N's do not appear adjacently is

A. 40
B. 60
C. 80
D. 100

**Answer:** A

---

### Q257. (JEE ADVANCED 2001 · easy)

Let $${T_n}$$ denote the number of triangles which can be formed using the vertices of a regular polygon of n sides. If $${T_{n + 1}} - {T_n} = 21$$, then n equals

A. 5
B. 7
C. 6
D. 4

**Answer:** B

---

### Q258. (JEE ADVANCED 2000 · medium)

How many different nine digit numbers can be formed from the number 223355888 by rearranging its digits so that the odd digits occupy even positions?

A. 16
B. 36
C. 60
D. 180

**Answer:** C

---

### Q259. (JEE ADVANCED 1998 · easy)

An n-digit number is a positive number with exactly digits. Nine hundred distinct n-digit numbers are to be formed using only the three digits 2, 5 and 7. The smallest value of n for which this is possible is

A. 6
B. 7
C. 8
D. 9

**Answer:** B

---

### Q260. (JEE ADVANCED 1994 · hard)

A committee of 12 is to be formed from 9 women and 8 men. In how many ways this can be done if at least five women have to included in a committee? In how many of these committees? In how may  of these committees 

 (a) The women are in majority?

 (b) The men are in majority?


**Answer:** 6072, (a) 2702, (b) 1008 

---

### Q261. (JEE ADVANCED 1991 · medium)

Eighteen guests have to be seated, half on each side of a long table. Four particular guests desire to sit on one particular side and three others on the other side. Determine the number of ways in which the sitting arrangements can be made.


**Answer:** $${}^{11}{C_5} \times 9\,!\, \times \,9\,!$$

---

### Q262. (JEE ADVANCED 1989 · medium)

A five-digit numbers divisible by 3 is to be formed using the numerals 0, 1, 2, 3, 4 and 5, without repetition. The total number of ways this can be done is

A. 216
B. 240
C. 600
D. 3125

**Answer:** A

---

### Q263. (JEE ADVANCED 1988 · easy)

Total number of ways in which six ' + ' and four ' - ' signs can be arranged in a line such that no two ' - ' signs occur together is.....................................


**Answer:** 35

---

### Q264. (JEE ADVANCED 1988 · medium)

There are four balls of different colours and four boxes of colours, same as those of the balls. The number of ways in which the balls, one each in a box, could be placed such that a ball does not go to a box of its own colour is.......................


**Answer:** 9

---

### Q265. (JEE ADVANCED 1986 · easy)

A box contains two white balls, three black balls and four red balls. In how many ways can three balls be drawn from the box if at least one black ball is to be included in the draw?


**Answer:** 64

---

### Q266. (JEE ADVANCED 1985 · medium)

7 relatives of a man comprises 4 ladies and 3 gentlemen ; his wife has also 7 relatives ; 3 of them are ladies and 4 gentlemen. In how many ways can they invite a dinner party of 3 ladies and 3 gentlemen so that there are 3 of man's relatives and 3 of the wife's relatives?


**Answer:** 485

---

### Q267. (JEE ADVANCED 1985 · medium)

The product of any r consecutive natural numbers is always divisible by r!

A. TRUE
B. FALSE

**Answer:** B

---

### Q268. (JEE ADVANCED 1984 · medium)

The side AB, BC and CA of a triangle ABC have 3, 4 and 5 interior points respectively on them. The number of triangles that can be constructed using these interior points as vertices is .......................


**Answer:** 205

---

### Q269. (JEE ADVANCED 1983 · easy)

m men and n women are to be seated in a row so that no two women sit together. If $$m > n$$, then show that the number of ways in which they can be seated is $$\,{{m!(m + 1)!} \over {(m - n + 1)!}}$$


**Answer:** solve it.

---

### Q270. (JEE ADVANCED 1982 · medium)

Eight chairs are numbered 1 to 8. Two women and three men wish to occupy one chair each. First the women choose the chairs from amongst the chairs marked 1 to 4; and then the men select the chairs from amongst the remaining. The number of possible arrangements is

A. $${}^6{C_3} \times {}^4{C_2}$$
B. $${}^4{P_2} \times {}^4{P_3}$$
C. $${}^4{C_2} \times {}^4{P_3}$$
D. none of these

**Answer:** D

---

### Q271. (JEE ADVANCED 1982 · easy)

Ten different letters of an alphabet are given. Words with five letters are formed from these given letters. Then the numbers of words which have at least one letter repeated are

A. 69760
B. 30240
C. 99748
D. none of these

**Answer:** A

---

### Q272. (JEE ADVANCED 1982 · easy)

The value of the expression $$\,{}^{47}{C_4} + \sum\limits_{j = 1}^5 {^{52 - j}\,{C_3}} $$ is equal to

A. $${}^{47}{C_5}$$
B. $${}^{52}{C_5}$$
C. $${}^{52}{C_4}$$
D. none of these

**Answer:** C

---

### Q273. (JEE ADVANCED 1982 · medium)

In a certain test, $${a_i}$$ students gave wrong answers to atleast i questions, where i = 1, 2,..., k. No student gave more  than k wrong answers. The total number of wrong answers given is.....................................


**Answer:** $${a_1} + {a_2} + ...... + {a_k}$$ 

---

### Q274. (JEE ADVANCED 1981 · medium)

Five balls of different colours are to be placed in there boxes of different size. Each box can hold all five. In how many different ways can be place the balls so that no box remains emply?


**Answer:** 300

---

### Q275. (JEE ADVANCED 1979 · medium)

$${}^n{C_{r - 1}} = 36,{}^n{C_r} = 84\,\,and\,\,{}^n{C_{r + 1}} = 126$$, then r is :

A. 1
B. 2
C. 3
D. None of these.

**Answer:** C

---

### Q276. (JEE ADVANCED 1978 · medium)

Six X' s have to be placed in the squares of figure below in such a way that each row contains at least one X. In how many different ways can this be done. 
![](https://gateclass.cdn.examgoal.net/w3oh63V9W5mFdJufE/7VrZnhqeH4nJzinLB9YfHQHZFh0IH/H9VUx8pt5yiPvu8r8hpdAs/image.svg)


**Answer:** 26

---

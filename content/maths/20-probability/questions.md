# Probability — Previous-Year Questions

_376 questions · scraped from ExamSide_

### Q1. (JEE MAIN 2026 · medium)

A candidate has to go to the examination centre to appear in an examination. The candidate uses only one means of transportation for the entire distance out of bus, scooter and car. The probabilities of the candidate going by bus, scooter and car, respectively, are $\frac{2}{5}, \frac{1}{5}$ and $\frac{2}{5}$. The probabilities that the candidate reaches late at the examination centre are $\frac{1}{5}, \frac{1}{3}$ and $\frac{1}{4}$ if the candidate uses bus, scooter and car, respectively. Given that the candidate reached late at the examination centre, the probability that the candidate travelled by bus is :

A. $\frac{11}{37}$
B. $\frac{12}{37}$
C. $\frac{13}{37}$
D. $\frac{14}{37}$

**Answer:** B

<details><summary>Solution</summary>

$$ \begin{array}{|l|l|l|l|l|l|l|l|} \hline \text { Conveyance } & \text { Bus } & \text { Scooter } & \text { Car } & \text { Arrive late } & \text { Bus } & \text { Scooter } & \text { Car } \\ \hline \text { Probability } & \frac{2}{5} & \frac{1}{5} & \frac{2}{5} & \text { Probability } & \frac{1}{5} & \frac{1}{3} & \frac{1}{4} \\ \hline \end{array} $$

$$ \begin{aligned} &\text { We label the events in the chart below : }\\ &\begin{array}{|l|l|l|l|l|l|l|l|} \hline \text { Conveyance } & \text { Bus } & \text { Scooter } & \text { Car } & \text { Arrive late by } & \text { Bus } & \text { Scooter } & \text { Car } \\ \hline \text { Event } & B & S & C & \text { Event } & \boldsymbol{L}_b & L_s & \boldsymbol{L}_c \\ \hline \end{array} \end{aligned} $$

We label the event that the candidate arrives late be $\boldsymbol{L}$

$$ \begin{array}{|l|c|c|c|c|c|c|} \hline \text { Event } & \boldsymbol{B} & \boldsymbol{S} & \boldsymbol{C} & \boldsymbol{L}_b & \boldsymbol{L}_s & \boldsymbol{L}_c \\ \hline \text { Probability } & \frac{2}{5} & \frac{1}{5} & \frac{2}{5} & \frac{1}{5} & \frac{1}{3} & \frac{1}{4} \\ \hline \end{array} $$

$\Rightarrow P(L \cap B)=P(L) \cdot P(B / L)=P(B \cap L)$

$$\Rightarrow $$ $P(B / L)=\frac{P(B \cap L)}{P(L)}$

$=\frac{P(B) \cdot P(L / B)}{P(B \cap L)+P(S \cap L)+P(C \cap L)}$

$=\frac{P(B) \cdot P(L / B)}{P(B) \cdot P(L / B)+P(S) \cdot P(L / S)+P(C) \cdot P(C / B)}$

$P(B / L)=\frac{P(B) \cdot P\left(L_b\right)}{P(B) \cdot P\left(L_b\right)+P(S) \cdot P\left(L_s\right)+P(C) \cdot P\left(L_c\right)}$

$=\frac{\left(\frac{2}{5}\right) \cdot\left(\frac{1}{5}\right)}{\left(\frac{2}{5}\right) \cdot\left(\frac{1}{5}\right)+\left(\frac{1}{5}\right) \cdot\left(\frac{1}{3}\right)+\left(\frac{2}{5}\right) \cdot\left(\frac{1}{4}\right)}$

$=\left(\frac{2}{25}\right) \cdot\left(\frac{300}{24+20+30}\right)=\frac{12}{37}$

</details>

---

### Q2. (JEE MAIN 2026 · medium)

A bag contains 6 blue and 6 green balls. Pairs of balls are drawn without replacement until the bag is empty. The probability that each drawn pair consists of one blue and one green ball is :

A. $\frac{63}{925}$
B. $\frac{17}{231}$
C. $\frac{16}{231}$
D. $\frac{64}{925}$

**Answer:** C

<details><summary>Solution</summary>

We want every pair drawn to have **one blue** and **one green**. Since there are 6 blue and 6 green balls, we will draw a total of 6 pairs.

For each pair to be mixed (one of each colour), we must match the 6 blue balls with the 6 green balls in pairs. The number of such “good” pairings is counted by choosing and matching one ball of one colour with one ball of the other colour.

The total number of ways to split 12 balls into 6 pairs (without caring about the order of drawing inside a pair) is counted separately. The required probability is:

Probability $=\frac{\lfloor 6 \times\lfloor 6}{\left(\frac{12}{\left(\lfloor 2)^6\lfloor 6\right.}\right) \times\lfloor 6}=\frac{16}{231}$

So, the probability that each drawn pair consists of one blue and one green ball is $\frac{16}{231}$.

</details>

---

### Q3. (JEE MAIN 2026 · easy)

A bag contains $(\mathrm{N}+1)$ coins -N fair coins, and one coin with 'Head' on both sides. A coin is selected at random and tossed. If the probability of getting 'Head' is $\frac{9}{16}$, then N is equal to:

A. 5
B. 7
C. 8
D. 9

**Answer:** B

<details><summary>Solution</summary>

Let $E_1$ be the event of selecting a fair coin.

Let $E_2$ be the event of selecting the two-headed coin.

Let $A$ be the event of getting a 'Head' when the selected coin is tossed.

We are given that there are $N$ fair coins and $1$ two-headed coin. 

Hence, the total number of coins in the bag is $N + 1$.

Since a coin is selected at random, the probability of choosing a fair coin is:

$$P(E_1) = \frac{N}{N + 1}$$

The probability of choosing the two-headed coin is:

$$P(E_2) = \frac{1}{N + 1}$$

Now, let us find the conditional probabilities of getting a 'Head' for each type of coin:

If a fair coin is selected, the probability of getting a 'Head' is:

$$P(A|E_1) = \frac{1}{2}$$

If the two-headed coin is selected, the probability of getting a 'Head' is a certainty (since both sides are 'Head'):

$$P(A|E_2) = 1$$

According to the Law of Total Probability, the total probability of getting a 'Head', denoted as $P(A)$, is given by:

$$P(A) = P(E_1) \cdot P(A|E_1) + P(E_2) \cdot P(A|E_2)$$

We are given that the probability of getting a 'Head' is $\frac{9}{16}$. Let us substitute the known values into the equation:

$$\frac{9}{16} = \left(\frac{N}{N + 1} \cdot \frac{1}{2}\right) + \left(\frac{1}{N + 1} \cdot 1\right)$$

Let us simplify the equation:

$$\frac{9}{16} = \frac{N}{2(N + 1)} + \frac{1}{N + 1}$$

To add the terms on the right side, let us take the common denominator as $2(N + 1)$:

$$\frac{9}{16} = \frac{N + 2(1)}{2(N + 1)}$$

$$\frac{9}{16} = \frac{N + 2}{2N + 2}$$

Now, we can solve for $N$ by cross-multiplying:

$$9 \cdot (2N + 2) = 16 \cdot (N + 2)$$

$$18N + 18 = 16N + 32$$

Transpose the terms containing $N$ to one side and the constant terms to the other side:

$$18N - 16N = 32 - 18$$

$$2N = 14$$

Divide both sides by $2$:

$$N = 7$$

Therefore, the value of $N$ is equal to $7$.

Option B is the correct answer.

</details>

---

### Q4. (JEE MAIN 2026 · easy)

The probabilities that players A and B of a team are selected for the captaincy for a tournament are 0.6 and 0.4 , respectively. If $A$ is selected the captain, the probability that the team wins the tournament is 0.8 and if B is selected the captain, the probability that the team wins the tournament is 0.7 . Then the probability, that the team wins the tournament, is :

A. 0.74
B. 0.76
C. 0.72
D. 0.78

**Answer:** B

<details><summary>Solution</summary>

Let

- $A$ = event that player A is selected as captain

- $B$ = event that player B is selected as captain

- $W$ = event that the team wins the tournament

Given:

$$ P(A)=0.6,\qquad P(B)=0.4 $$

Also,

$$ P(W|A)=0.8,\qquad P(W|B)=0.7 $$

We have to find $P(W)$.

Using the formula of total probability:

$$ P(W)=P(A)\,P(W|A)+P(B)\,P(W|B) $$

Substituting the values:

$$ P(W)=0.6\times 0.8+0.4\times 0.7 $$

$$ P(W)=0.48+0.28 $$

$$ P(W)=0.76 $$

So, the required probability is

$$ \boxed{0.76} $$

Hence, the correct option is **Option B**.

</details>

---

### Q5. (JEE MAIN 2026 · medium)

A letter is known to have arrived by post either from KANPUR or from ANANTPUR. On the envelope just two consecutive letters AN are visible. The probability, that the letter came from ANANTPUR, is:

A. $\frac{7}{10}$
B. $\frac{10}{17}$
C. $\frac{12}{19}$
D. $\frac{7}{19}$

**Answer:** B

<details><summary>Solution</summary>

Let

- $A$ = event that the letter came from **ANANTPUR**

- $K$ = event that the letter came from **KANPUR**

- $B$ = event that on the envelope, the two visible consecutive letters are **AN**

We have to find:

$$ P(A \mid B) $$

Using Bayes’ theorem,

$$ P(A \mid B)=\frac{P(A)\,P(B\mid A)}{P(A)\,P(B\mid A)+P(K)\,P(B\mid K)} $$

Since the letter is known to have come either from ANANTPUR or KANPUR, and no other information is given, we take

$$ P(A)=P(K)=\frac{1}{2} $$

So,

$$ P(A \mid B)=\frac{P(B\mid A)}{P(B\mid A)+P(B\mid K)} $$

Now we find these probabilities.

1. Probability of seeing AN in ANANTPUR

Word: **ANANTPUR**

Its consecutive pairs are:

$$ AN,\ NA,\ AN,\ NT,\ TP,\ PU,\ UR $$

There are $7$ consecutive pairs in all, and **AN** occurs $2$ times.

Therefore,

$$ P(B\mid A)=\frac{2}{7} $$

2. Probability of seeing AN in KANPUR

Word: **KANPUR**

Its consecutive pairs are:

$$ KA,\ AN,\ NP,\ PU,\ UR $$

There are $5$ consecutive pairs in all, and **AN** occurs $1$ time.

Therefore,

$$ P(B\mid K)=\frac{1}{5} $$

3. Apply Bayes’ theorem

$$ P(A \mid B)=\frac{\frac{2}{7}}{\frac{2}{7}+\frac{1}{5}} $$

Take LCM:

$$ \frac{2}{7}+\frac{1}{5}=\frac{10+7}{35}=\frac{17}{35} $$

So,

$$ P(A \mid B)=\frac{\frac{2}{7}}{\frac{17}{35}} =\frac{2}{7}\cdot\frac{35}{17} =\frac{10}{17} $$

Therefore, the required probability is

$$ \boxed{\frac{10}{17}} $$

So, the correct option is **B**.

</details>

---

### Q6. (JEE MAIN 2026 · medium)

A man throws a fair coin repeatedly. He gets 10 points for each head he throws and 5 points for each tail he throws. If the probability that he gets exactly 30 points is $\frac{m}{n}$, gcd $(m, n) = 1$, then m + n is equal to :

A. 53
B. 55
C. 107
D. 105

**Answer:** C

<details><summary>Solution</summary>

$\begin{aligned} & \mathrm{P}=(6 \text { tail })+(4 \text { tail }+1 \text { head })+(2 \text { tail }+2 \text { head })+(3 \text { head }) \\ & \mathrm{P}=\left(\frac{1}{2}\right)^6+\frac{5!}{1!4!}\left(\frac{1}{2}\right)^5+\frac{4!}{2!2!}\left(\frac{1}{2}\right)^4+\left(\frac{1}{2}\right)^3 \\ & \mathrm{P}=\frac{1}{64}+\frac{5}{32}+\frac{3}{8}+\frac{1}{8} \\ & \mathrm{P}=\frac{1+10+24+8}{64}=\frac{43}{64}=\frac{\mathrm{m}}{\mathrm{n}} \\ & \mathrm{m}+\mathrm{n}=107\end{aligned}$

</details>

---

### Q7. (JEE MAIN 2026 · easy)

The probability distribution of a random variable X is given below :

table {width: 100%;border-collapse: collapse;margin: 20px 0;}th {background-color: blue;color: white;border: 1px solid lightgrey;padding: 10px;}td {border: 1px solid lightgrey;padding: 10px;text-align: left;}X4k$\frac{30}{7}k$$\frac{32}{7}k$$\frac{34}{7}k$$\frac{36}{7}k$$\frac{38}{7}k$$\frac{40}{7}k$6kP(X)$\frac{2}{15}$$\frac{1}{15}$$\frac{2}{15}$$\frac{1}{5}$$\frac{1}{15}$$\frac{2}{15}$$\frac{1}{5}$$\frac{1}{15}$If E(X) = $\frac{263}{15}$, then P(X < 20) is equal to :

A. $\frac{3}{5}$
B. $\frac{14}{15}$
C. $\frac{8}{15}$
D. $\frac{11}{15}$

**Answer:** D

<details><summary>Solution</summary>

The expected value of a discrete random variable is given by the formula :

$$ E(X)=\sum X_i \cdot P\left(X_i\right) $$

Using the data from the table :

$$ E(X)=\left(4 k \cdot \frac{2}{15}\right)+\left(\frac{30 k}{7} \cdot \frac{1}{15}\right)+\left(\frac{32 k}{7} \cdot \frac{2}{15}\right)+\left(\frac{34 k}{7} \cdot \frac{1}{5}\right)+\left(\frac{36 k}{7} \cdot \frac{1}{15}\right)+\left(\frac{40 k}{7} \cdot \frac{1}{5}\right)+\left(6 k \cdot \frac{1}{15}\right) $$

Take $\frac{k}{15}$ factor common

$$ \begin{gathered} E(X)=\frac{k}{15}\left[8+\frac{30}{7}+\frac{64}{7}+\frac{102}{7}+\frac{36}{7}+\frac{76}{7}+\frac{120}{7}+6\right] \\ E(X)=\frac{k}{15}\left[14+\frac{30+64+102+36+76+120}{7}\right] \\ E(X)=\frac{k}{15}\left[14+\frac{428}{7}\right] \end{gathered} $$

$$ E(X)=\frac{k}{15}\left[\frac{98+428}{7}\right]=\frac{k}{15} \cdot \frac{526}{7}=\frac{526 k}{105} $$

Given that $E(X)=\frac{263}{15}$ :

$$ \begin{gathered} \frac{263}{15}=\frac{526 k}{105} \\ 263=\frac{526 k}{7} \\ k=\frac{263 \times 7}{526}=\frac{1 \times 7}{2}=\frac{7}{2}=3.5 \end{gathered} $$

Identify $X$ values where $XSubstitute $k=\frac{7}{2}$ into each $X$ :

$$ \begin{array}{ll} \text {  } X_1=4 \times \frac{7}{2}=14(**Calculate $P(XSum the probabilities for $X=14,15,16,17,18$, and 19:

$$ P(X<20)=P(X=14)+P(X=15)+P(X=16)+P(X=17)+P(X=18)+P(X=19) $$

$$\Rightarrow $$ $$ P(X<20)=\frac{2}{15}+\frac{1}{15}+\frac{2}{15}+\frac{3}{15}+\frac{1}{15}+\frac{2}{15} $$

$$\Rightarrow $$ $$ P(X<20)=\frac{11}{15}   $$

</details>

---

### Q8. (JEE MAIN 2026 · medium)

A bag contains 10 balls out of which $k$ are red and $(10-k)$ are black, where $0 \leq k \leq 10$. If three balls are drawn at random without replacement and all of them are found to be black, then the probability that the bag contains 1 red and 9 black balls is:

A. $\frac{7}{110}$
B. $\frac{7}{11}$
C. $\frac{7}{55}$
D. $\frac{14}{55}$

**Answer:** D

<details><summary>Solution</summary>

Given Terms

- **Total Balls ( $n$ ) :** 10

- **Red Balls ( $k$ ) :** Variable from 0 to 10 .

- **Black Balls :** $(10-k)$.

- **Sample Drawn ( $r$ ) :** 3 balls, without replacement.

- **Observed Event (A) :** All 3 balls drawn are black.

- **Target Event :** Find the probability that the bag contained exactly $\mathbf{1}$ red and $\mathbf{9}$ black balls (which means $k=1$ ).

Let $E_k$ be the event that the bag contains $k$ red balls. Since $k$ can be any integer from 0 to 10 , there are 11 possible compositions. Assuming they are equally likely:

$$ P\left(E_k\right)=\frac{1}{11} $$

The event $A$ is drawing 3 black balls. The probability of this happening depends on how many black balls $(10-k)$ were in the bag :

$$ P\left(A \mid E_k\right)=\frac{{ }^{10-k} C_3}{{ }^{10} C_3} $$

**Note :** For this to be possible, there must be at least 3 black balls, so $10-k \geq 3$, meaning $k \leq 7$.

**Using Bayes' Theorem**

We need $P\left(E_1 \mid A\right)$, which is the probability of having 1 red ball given that 3 black balls were drawn :

$$ P\left(E_1 \mid A\right)=\frac{P\left(E_1\right) \cdot P\left(A \mid E_1\right)}{\sum\limits_{k=0}^7 P\left(E_k\right) \cdot P\left(A \mid E_k\right)} $$

Since $P\left(E_k\right)$ is constant $\left(\frac{1}{11}\right)$ for all $k$, it cancels out :

$$ P\left(E_1 \mid A\right)=\frac{{ }^{10-1} C_3}{{ }^{10} C_3+{ }^9 C_3+\cdots+{ }^3 C_3} $$

denominator ${ }^{10} C_3+{ }^9 C_3+\cdots+{ }^3 C_3$ can be written as ${ }^3 C_3+{ }^4 C_3+{ }^5 C_3 \cdots{ }^{10} C_3$

using identity ${ }^k C_k+{ }^{k+1} C_k+{ }^{k+2} C_k+\ldots{ }^n C_k={ }^{n+1} C_{k+1}$

so, denominator become $={ }^{11} C_4=\frac{11 \times 10 \times 9 \times 8}{4 \times 3 \times 2 \times 1}=330$

Numerator : ${ }^{10-1} C_3={ }^9 C_3=\frac{9 \times 8 \times 7}{3 \times 2 \times 1}=84$

$P\left(E_1 \mid A\right)=\frac{84}{330}=\frac{14}{55}$

</details>

---

### Q9. (JEE MAIN 2026 · easy)

From a lot containing 10 defective and 90 non-defective bulbs, 8 bulbs are selected one by one with replacement. Then the probability of getting at least 7 defective bulbs is

A. $\frac{73}{10^8}$
B. $\frac{67}{10^8}$
C. $\frac{7}{10^7}$
D. $\frac{81}{10^8}$

**Answer:** A

<details><summary>Solution</summary>

total number of defective bulbs $n(D)=10$

total number of non defective bulbs $n(\bar{D})=90$

total bulbs $=n(D)+n(\bar{D})=100$

probability of picking a defective bulbs: $p=\frac{10}{100}=\frac{1}{10}$

probability of picking a non-defective bulbs $q=\frac{90}{100}=\frac{9}{10}$

number of trials $n=8$ bulbs are selected

let $X$ be the event of getting atleast 7 defective bulbs

$$ \begin{aligned} & P(X)=P(X=7)+P(X=8) \\ & ={ }^8 C_7 p^7 \cdot q^1+{ }^8 C_8 p^8 q^0 \\ & =8 \cdot\left(\frac{1}{10}\right)^7 \cdot \frac{9}{10}+1 \cdot\left(\frac{1}{10}\right)^8 \end{aligned} $$

$P(X)=\left(\frac{1}{10}\right)^8[72+1]=\frac{73}{10^8}$

</details>

---

### Q10. (JEE MAIN 2026 · easy)

Bag A contains 9 white and 8 black balls, while bag B contains 6 white and 4 black balls. One ball is randomly picked up from the bag B and mixed up with the balls in the bag A . Then a ball is randomly drawn from the bag A . If the probability, that the ball drawn is white, is $\frac{\mathrm{p}}{\mathrm{q}}, \operatorname{gcd}(\mathrm{p}, \mathrm{q})=1$, then $\mathrm{p}+\mathrm{q}$ is equal to

A. 24
B. 22
C. 23
D. 21

**Answer:** C

<details><summary>Solution</summary>

Bag A : 9 white, 8 black (Total $=17$ )

Bag B : 6 white, 4 black (Total $=10$ )

One ball is moved from Bag B to Bag A. There are two mutually exclusive events for this transfer:

**Case 1 :** The ball moved is white

The probability of choosing a white ball from Bag B is:

$$ P\left(W_B\right)=\frac{6}{10} $$

After adding this white ball to Bag A, Bag A now contains 10 white and 8 black balls ( 18 total). The probability of then drawing a white ball from Bag A is :

$$ P\left(W_A \mid W_B\right)=\frac{10}{18} $$

Case 2: The ball moved is black

The probability of choosing a black ball from Bag B is :

$$ P\left(B_B\right)=\frac{4}{10} $$

After adding this black ball to Bag A, Bag A now contains 9 white and 9 black balls ( 18 total). The probability of then drawing a white ball from Bag A is :

$$ P\left(W_A \mid B_B\right)=\frac{9}{18} $$

Using total probability theorem

$$ P\left(W_A\right)=P\left(W_B\right) \cdot P\left(W_A \mid W_B\right)+P\left(B_B\right) \cdot P\left(W_A \mid B_B\right) $$

$$\Rightarrow $$$P\left(W_A\right)=\left(\frac{6}{10} \times \frac{10}{18}\right)+\left(\frac{4}{10} \times \frac{9}{18}\right)$

$$ P\left(W_A\right)=\frac{60}{180}+\frac{36}{180}=\frac{96}{180}=\frac{8}{15} $$

It is given that $P\left(W_A\right)=\frac{p}{q}$.

$$ \begin{aligned} & \operatorname{gcd}(8,15)=1 \\\\ & \text { So } p=8 \& q=15 \end{aligned} $$

$p+q=8+15=23$

</details>

---

### Q11. (JEE MAIN 2026 · medium)

Two distinct numbers $a$ and $b$ are selected at random from $1,2,3, \ldots, 50$. The probability, that their product $a b$ is divisible by 3 , is

A. $\frac{272}{1225}$
B. $\frac{561}{1225}$
C. $\frac{664}{1225}$
D. $\frac{8}{25}$

**Answer:** C

<details><summary>Solution</summary>

Total ways to choose two distinct numbers from $1,2,\dots,50$ is

$ \binom{50}{2}=1225. $

The product $ab$ is **not** divisible by $3$ only if **neither** $a$ nor $b$ is divisible by $3$.

Multiples of $3$ in $1$ to $50$: $\left\lfloor \frac{50}{3}\right\rfloor=16$.  

So numbers **not** divisible by $3$: $50-16=34$.

Unfavorable pairs:

$ \binom{34}{2}=\frac{34\cdot 33}{2}=561. $

Therefore favorable pairs:

$ 1225-561=664, $

and the required probability is

$ \frac{664}{1225}. $

**Answer: $\boxed{\frac{664}{1225}}$ (Option C).**

</details>

---

### Q12. (JEE MAIN 2026 · easy)

If a random variable $x$ has the probability distribution

$$ \begin{array}{|c|c|c|c|c|c|c|c|c|} \hline x & 0 & 1 & 2 & 3 & 4 & 5 & 6 & 7 \\ \hline \mathrm{P}(x) & 0 & 2 \mathrm{k} & \mathrm{k} & 3 \mathrm{k} & 2 \mathrm{k}^2 & 2 \mathrm{k} & \mathrm{k}^2+\mathrm{k} & 7 \mathrm{k}^2 \\ \hline \end{array} $$

$$ \text { then } \mathrm{P}(3 < x \leq 6) \text { is equal to } $$

A. 0.34
B. 0.64
C. 0.22
D. 0.33

**Answer:** D

<details><summary>Solution</summary>

$$ \begin{aligned} & 2 K+K+3 K+2 K^2+2 K+K^2+K+7 K^2=1 \\ & (K+1)(10 K-1)=0 \\ & K=-1 \text { or } K=\frac{1}{10} \\ & P(3 < x \leq 6)=\frac{2}{100}+\frac{2}{10}+\frac{1}{100}+\frac{1}{10}=0.33 \end{aligned} $$

</details>

---

### Q13. (JEE MAIN 2026 · medium)

Let the mean and variance of 7 observations $2,4,10, x, 12,14, y, x>y$, be 8 and 16 respectively. Two numbers are chosen from $\{1,2,3, x-4, y, 5\}$ one after another without replacement, then the probability, that the smaller number among the two chosen numbers is less than 4 , is :

A. $\frac{4}{5}$
B. $\frac{3}{5}$
C. $\frac{2}{5}$
D. $\frac{1}{3}$

**Answer:** A

<details><summary>Solution</summary>

$$ \begin{aligned} & \text { Mean }=8 \\ & \frac{2+4+10+x+y+12+14}{7}=8 \\ & \Rightarrow x+y=14 \\ & \text { variance }=16 \\ & 16=\frac{2^2+4^2+10^2+x^2+y^2+12^2+14^2+y^2}{7}-8^2 \\ & \Rightarrow x^2+y^2=100 \\ & \therefore x=8, y=6 \\ & \text { New set }:\{1,2,3,4,5,6\} \\ & \text { Required probability }=1-P(\text { both number are } \geq 4) \\ & =1-\frac{{ }^3 C_2}{{ }^6 C_2} \\ & =1-\frac{3}{15} \\ & =\frac{4}{5} \end{aligned} $$

</details>

---

### Q14. (JEE MAIN 2026 · medium)

From a month of 31 days, 3 different dates are selected at random. If the probability that these dates are in an increasing A.P. is equal to $\frac{a}{b}$, where $a, b \in$ N and $\operatorname{gcd}(a, b)=1$, then $a+b$ is equal to $\_\_\_\_$


**Answer:** 944

<details><summary>Solution</summary>

Total number of ways to select any $3$ different dates from $31$ days is

$$ \binom{31}{3} $$

Now we count the number of selections in which the three dates are in an increasing A.P.

Let the three dates be

$$ a-d,\ a,\ a+d $$

where $d \ge 1$ is an integer.

So we need all triples of the form

$$ x,\ x+r,\ x+2r $$

with

$$ x \ge 1,\quad x+2r \le 31 $$

For a fixed common difference $r$, the first term $x$ can be chosen from

$$ 1,2,3,\dots,31-2r $$

So number of A.P.s with common difference $r$ is

$$ 31-2r $$

Now $r$ can take values

$$ 1,2,3,\dots,15 $$

because

$$ x+2r \le 31 \Rightarrow 2r \le 30 \Rightarrow r \le 15 $$

Hence total favourable selections are

$$ \sum_{r=1}^{15} (31-2r) $$

This is

$$ 15\cdot 31 - 2\sum_{r=1}^{15} r $$

$$ = 465 - 2\cdot \frac{15\cdot 16}{2} $$

$$ = 465 - 240 $$

$$ = 225 $$

Therefore,

$$ P=\frac{225}{\binom{31}{3}} $$

Now,

$$ \binom{31}{3}=\frac{31\cdot 30\cdot 29}{6}=4495 $$

So,

$$ P=\frac{225}{4495} $$

Divide numerator and denominator by $5$:

$$ P=\frac{45}{899} $$

Thus,

$$ a=45,\quad b=899 $$

Therefore,

$$ a+b=45+899=944 $$

So the required answer is

$$ \boxed{944} $$

</details>

---

### Q15. (JEE MAIN 2026 · medium)

A coin is tossed 8 times. If the probability that exactly 4 heads appear in the first six tosses and exactly 3 heads appear in the last five tosses is $p$, then $96 p$ is equal to $\_\_\_\_$ .


**Answer:** 9

<details><summary>Solution</summary>

Let the outcomes of the 8 tosses be denoted by $X_1, X_2, X_3, X_4, X_5, X_6, X_7, X_8$.

The condition “exactly 4 heads in the first six tosses” means the block $(x_1, x_2, x_3, x_4, x_5, x_6)$ contains 4 heads.

The condition “exactly 3 heads in the last five tosses” means the block $(x_4, x_5, x_6, x_7, x_8)$ contains 3 heads.

Notice that these two blocks overlap in the common tosses $(x_4, x_5, x_6)$.

Let $k$ be the number of heads in the common tosses $(x_4, x_5, x_6)$.

Then:

• In $(x_1, x_2, x_3)$ we must have $4-k$ heads (so that the first six have total 4 heads).

• In $(x_7, x_8)$ we must have $3-k$ heads (so that the last five have total 3 heads).

Now we count the number of valid outcome sequences for each possible value of $k$.

$k=1$ ∴ ways to overlap = ${}^3C_1$

Here, we choose:

• ${}^3C_3$ ways to put $4-k=3$ heads in $(x_1, x_2, x_3)$,

• ${}^3C_1$ ways to put $k=1$ head in $(x_4, x_5, x_6)$,

• ${}^2C_2$ ways to put $3-k=2$ heads in $(x_7, x_8)$.

$${}^3C_3 \times {}^3C_1 \times {}^2C_2 = 3 \text{ ways}$$

$k=2$

Here, we choose:

• ${}^3C_2$ ways to put $4-k=2$ heads in $(x_1, x_2, x_3)$,

• ${}^3C_2$ ways to put $k=2$ heads in $(x_4, x_5, x_6)$,

• ${}^2C_1$ ways to put $3-k=1$ head in $(x_7, x_8)$.

$${}^3C_2 \times {}^3C_2 \times {}^2C_1 = 18$$

$k=3$

Here, we choose:

• ${}^3C_1$ ways to put $4-k=1$ head in $(x_1, x_2, x_3)$,

• $1$ way to put $k=3$ heads in $(x_4, x_5, x_6)$ (all heads),

• $1$ way to put $3-k=0$ heads in $(x_7, x_8)$ (all tails).

$${}^3C_1 \times 1 = 3$$

Total favourable outcomes $= 3+18+3 = 24$.

Since each full sequence of 8 tosses has probability $\left(\frac{1}{2}\right)^8$, we get:

Total ways $24\left(\frac{1}{2}\right)^8$

So $p = 24\left(\frac{1}{2}\right)^8 = \frac{24}{2^8} = \frac{24}{256} = \frac{3}{32}$, hence $96p = 96 \cdot \frac{3}{32} = 9$.

$$96 \times \frac{24}{28} = \frac{6 \times 24}{16} = 9$$

</details>

---

### Q16. (JEE MAIN 2026 · medium)

Let **a, b, c** &isin; {1, 2, 3, 4}. If the probability, that $a x^2 + 2\sqrt{2} bx + c > 0$ for all $x \in \mathbb{R}$, is $\frac{m}{n}$, $\gcd(m, n) = 1$, then $m + n$ is equal to ________.


**Answer:** 81

<details><summary>Solution</summary>

For the quadratic expression

$$ ax^2 + 2\sqrt{2}\,bx + c $$

to be positive for all $x \in \mathbb{R}$, we use the NCERT condition for a quadratic $Ax^2+Bx+C$ to satisfy

$$ Ax^2+Bx+C > 0 \quad \text{for all } x \in \mathbb{R}, $$

which is:

- $A>0$

- Discriminant $Here,

$$ A=a,\quad B=2\sqrt{2}\,b,\quad C=c $$

Since $a \in \{1,2,3,4\}$, we always have

$$ a>0 $$

So we only need

$$ D = B^2 - 4AC Now,

$$ D=(2\sqrt{2}\,b)^2 - 4ac = 8b^2 - 4ac $$

Thus,

$$ 8b^2 - 4ac Dividing by $4$:

$$ 2b^2 - ac So the required condition is

$$ ac > 2b^2 $$

Now $a,b,c \in \{1,2,3,4\}$, so total number of choices is

$$ 4 \times 4 \times 4 = 64 $$

We count favourable triples $(a,b,c)$.

Case 1: $b=1$

Then

$$ ac > 2 $$

Now $a,c \in \{1,2,3,4\}$. Total pairs $(a,c)$ are $16$.

We exclude pairs with $ac \le 2$:

- $(1,1)$ gives $ac=1$

- $(1,2)$ gives $ac=2$

- $(2,1)$ gives $ac=2$

So favourable pairs:

$$ 16-3=13 $$

Case 2: $b=2$

Then

$$ ac > 8 $$

Possible products greater than $8$ are obtained from:

- $(3,3)$ gives $9$

- $(3,4)$ gives $12$

- $(4,3)$ gives $12$

- $(4,4)$ gives $16$

So favourable pairs = $4$.

Case 3: $b=3$

Then

$$ ac > 18 $$

But maximum possible value of $ac$ is

$$ 4 \cdot 4 = 16 $$

So no favourable pair.

Case 4: $b=4$

Then

$$ ac > 32 $$

Again impossible, since maximum $ac=16$.

So no favourable pair.

Hence total favourable triples are

$$ 13+4+0+0 = 17 $$

Therefore, the required probability is

$$ \frac{17}{64} $$

Thus,

$$ m=17,\quad n=64 $$

and

$$ m+n=17+64=81 $$

So the answer is

$$ \boxed{81} $$

</details>

---

### Q17. (JEE MAIN 2026 · medium)

Let S be a set of 5 elements and $\mathrm{P}(\mathrm{S})$ denote the power set of S . Let E be an event of choosing an ordered pair (A, B) from the set $\mathrm{P}(\mathrm{S}) \times \mathrm{P}(\mathrm{S})$ such that $\mathrm{A} \cap \mathrm{B}=\emptyset$. If the probability of the event $E$ is $\frac{3^p}{2^q}$, where $p, q \in N$, then $p+q$ is equal to


**Answer:** 15

<details><summary>Solution</summary>

$$ \begin{aligned} & \text { Let } S=\left\{a_1, a_2, a_3, a_4, a_5\right\} \\ & n(S)=5 \\ & P(S)=\text { power set of } S \\ & n P(S)=2^{n(S)}=2^5=32 \\ & n(T)=n[P(S) \times P(S)]=32 \times 32 \quad \text { (Total outcomes) } \end{aligned} $$

$E=$ event that choosing ordered pair ( $A, B$ ) from $P(S) \times P(S)$ such that $A \cap B=\phi$

for each element $x \in S, n(S)=5$

there are 4 possibilities such that $A \cap B=\phi$

- 1.$x \in A$ and $x \notin B$

- 2.$x \notin A$ and $x \in B$

- 3.$x \notin A$ and $x \notin B$

- 4.$x \in A$ and $x \in B$

for $A \cap B=\phi$, exclude the fourth.

so, for each of 5 elements of $S$ there are 3 choices.

The number of favourable outcome $n(E)=3 \times 3 \times 3 \times 3 \times 3$

$$ P(E)=\frac{\text { favourable outcome }}{\text { Total outcome }}=\frac{3^5}{32 \times 32}=\frac{3^5}{2^{10}} $$

It is given that $P(E)=\frac{3^p}{2^q}$

compare $p=5, q=10 \Longrightarrow p+q=15$ Ans

</details>

---

### Q18. (JEE MAIN 2026 · medium)

From the first 100 natural numbers, two numbers first $a$ and then $b$ are selected randomly without replacement. If the probability that $\mathrm{a}-\mathrm{b} \geqslant 10$ is $\frac{\mathrm{m}}{\mathrm{n}}, \operatorname{gcd}(\mathrm{m}, \mathrm{n})=1$, then $\mathrm{m}+\mathrm{n}$ is equal to

$\_\_\_\_$ .


**Answer:** 311

<details><summary>Solution</summary>

Let $b=1$

$\Rightarrow a>11 \Rightarrow$ a can take 90 values from $\{11,12, \ldots 100\}$

Let $b=2 \Rightarrow a>12 \Rightarrow 8>$ values and so on till $b=99 \Rightarrow$ a can only take $a=100$, only 1 value ⇒ favourable cases $=1+2+3+\ldots .+90$

$$ =\frac{\frac{90 \times 91}{2}}{100 \times 99}=\frac{91}{220} \Rightarrow m+n=311 $$

</details>

---

### Q19. (JEE ADVANCED 2026 · medium)

A bookshelf contains 6 distinct books of Mathematics and 5 distinct books of Physics. From these 11 books, 6 books are chosen at random. Let $X$ be the absolute value of the difference between the number of Mathematics books chosen and the number of Physics books chosen. If $\alpha$ is the mean of the random variable $X$, then the value of $77 \alpha$ is $\_\_\_\_$ .


**Answer:** 99TO101

<details><summary>Solution</summary>

Let the number of Mathematics books chosen be $a$ and the number of Physics books chosen be $b$.

Since a total of 6 books are selected, we have:

$$a + b = 6$$

The random variable is defined as the absolute difference between these two numbers:

$$X = |a - b|$$

**Case 1:** $X = 6$  

This happens if all 6 books are Mathematics books and none are Physics books, or vice versa. But since only 6 Maths and 5 Physics books exist, only $a=6$, $b=0$ is possible.

$$P(X = 6) = \frac{^6C_6 \times ^5C_0}{^{11}C_6} = \frac{1}{^{11}C_6}$$

**Case 2:** $X = 4$  

This happens if $(a,b) = (5,1)$ or $(a,b) = (1,5)$.

$$P(X = 4) = \frac{^6C_5 \times ^5C_1 + ^6C_1 \times ^5C_5}{^{11}C_6} = \frac{36}{^{11}C_6}$$

**Case 3:** $X = 2$  

This happens if $(a,b) = (4,2)$ or $(a,b) = (2,4)$.

$$P(X = 2) = \frac{^6C_4 \times ^5C_2 + ^6C_2 \times ^5C_4}{^{11}C_6} = \frac{225}{^{11}C_6}$$

**Case 4:** $X = 0$  

This happens if $(a,b) = (3,3)$.

$$P(X = 0) = \frac{^6C_3 \times ^5C_3}{^{11}C_6} = \frac{200}{^{11}C_6}$$

**Mean of the random variable $X$:**

$$\alpha = \sum X \cdot P(X)$$

Substituting the values:

$$\alpha = \frac{6(1) + 4(36) + 2(225) + 0(200)}{^{11}C_6}$$

$$\alpha = \frac{100}{77}$$

Hence,

$$77\alpha = 100$$

</details>

---

### Q20. (JEE ADVANCED 2026 · easy)

Suppose that Box I contains 6 red balls and 9 green balls, and Box II contains 8 red balls and 12 green balls. All the balls of Box I and Box II are mixed together and a ball is chosen at random from them. Let $E_1$ be the event that the ball chosen belonged to Box I and let $E_2$ be the event that the ball chosen belonged to Box II. Let $F_1$ be the event that the ball chosen is red and let $F_2$ be the event that the ball chosen is green.

Then which of the following statements is (are) TRUE?

A. The events $E_1$ and $F_1$ are independent
B. The events $E_2$ and $F_2$ are dependent
C. The conditional probability $P(F_1|E_1)$ is equal to the conditional probability $P(F_1|E_2)$
D. The conditional probability $P(F_1|E_1)$ is greater than the conditional probability $P(F_2|E_2)$

**Answer:** A

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/6y3zli1mpcc90qm/e67cabab-e1bc-4aba-becd-d4c40a2e5ea9/204471e0-5358-11f1-be5c-9fee0252c862/file-6y3zli1mpcc90qn.png)

The first step is to define the given events clearly:

$$ \begin{array}{ll} E_1 \rightarrow \text{Ball from Box I} & F_1 \rightarrow \text{Red Ball} \\\\ E_2 \rightarrow \text{Ball from Box II} & F_2 \rightarrow \text{Green Ball} \end{array} $$

**Find total and individual probabilities.**

Total number of balls in both boxes = $15 + 20 = 35$.

So, we have:

$$\begin{array}{ll} P(E_1) = \frac{15}{35}, & P(E_2) = \frac{20}{35} \\\\ P(F_1) = \frac{14}{35}, & P(F_2) = \frac{21}{35} \\\\ P(E_1 \cap F_1) = \frac{6}{35}, & P(E_1 \cap F_2) = \frac{9}{35} \\\\ P(E_2 \cap F_1) = \frac{8}{35}, & P(E_2 \cap F_2) = \frac{12}{35} \end{array}$$

**Check the given options.**

**Option (A):**

$$P(E_1) \cdot P(F_1) = \frac{15}{35} \times \frac{14}{35} = \frac{6}{35} = P(E_1 \cap F_1)$$

This statement is true.

**Option (B):**

$$P(E_2) \cdot P(F_2) = \frac{20}{35} \times \frac{21}{35} = \frac{12}{35} = P(E_2 \cap F_2)$$

This statement also appears correct numerically, but let’s recheck later with the next steps.

**Option (C):**

Find the conditional probabilities:

$$\begin{array}{r} P(F_1 | E_1) = \frac{\frac{6}{35}}{\frac{15}{35}} = \frac{6}{15} = \frac{2}{5}, \\\\ P(F_1 | E_2) = \frac{\frac{8}{35}}{\frac{20}{35}} = \frac{4}{20} = \frac{2}{5} \end{array}$$

Since both are equal, $P(F_1 | E_1) = P(F_1 | E_2)$, this statement is true.

**Option (D):**

$$P(F_2 | E_2) = \frac{\frac{12}{35}}{\frac{20}{35}} = \frac{3}{5} > P(F_1 | E_1)$$

This means more green balls are likely from Box II than red balls from Box I.

**Conclusion**

The correct statements are **Options (A) and (C)**.

</details>

---

### Q21. (JEE MAIN 2025 · medium)

If A and B are two events such that $P(A) = 0.7$, $P(B) = 0.4$ and $P(A \cap \overline{B}) = 0.5$, where $\overline{B}$ denotes the complement of B, then $P\left(B \mid (A \cup \overline{B})\right)$ is equal to

A. $\frac{1}{3}$
B. $\frac{1}{2}$
C. $\frac{1}{4}$
D. $\frac{1}{6}$

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& \mathrm{P}(\mathrm{~A})=\frac{7}{10}, \mathrm{P}(\mathrm{~B})=\frac{4}{10} \\
& \mathrm{P}(\mathrm{~A} \cup \overline{\mathrm{~B}})=\frac{5}{10} \\
& \mathrm{P}\left(\frac{\mathrm{~B}}{\mathrm{~A} \cup \overline{\mathrm{~B}}}\right)=\frac{\mathrm{P}(\mathrm{~B} \cap(\mathrm{~A} \cup \overline{\mathrm{~B}}))}{\mathrm{P}(\mathrm{~A} \cup \overline{\mathrm{~B}})} \\
& =\frac{\mathrm{P}((\mathrm{~B} \cap \overline{\mathrm{~B}}) \cup(\mathrm{B} \cap \mathrm{~A}))}{\mathrm{P}(\mathrm{~A} \cup \overline{\mathrm{~B}})}=\frac{\mathrm{P}(\mathrm{~A} \cap \mathrm{~B})}{\mathrm{P}(\mathrm{~A} \cup \overline{\mathrm{~B}})}
\end{aligned}$$

$$\begin{aligned}
& =\frac{\mathrm{P}(\mathrm{~A})-\mathrm{P}(\mathrm{~A} \cap \overline{\mathrm{~B}})}{\mathrm{P}(\mathrm{~A})+\mathrm{P}(\overline{\mathrm{~B}})-\mathrm{P}(\mathrm{~A} \cap \overline{\mathrm{~B}})}=\frac{\frac{7}{10}-\frac{5}{10}}{\frac{7}{10}+\left(1-\frac{4}{10}\right)-\frac{5}{10}} \\
& =\frac{2}{8}=\frac{1}{4}
\end{aligned}$$

</details>

---

### Q22. (JEE MAIN 2025 · medium)

A bag contains 19 unbiased coins and one coin with head on both sides. One coin drawn at random is tossed and head turns up. If the probability that the drawn coin was unbiased, is $\frac{m}{n}$, $\gcd(m, n) = 1$, then $n^2 - m^2$ is equal to :

A. 64
B. 80
C. 60
D. 72

**Answer:** B

<details><summary>Solution</summary>

**Define the Events:**

Let $A$ be the event that an unbiased coin is drawn.

Let $B$ be the event that the coin with heads on both sides is drawn.

Let $H$ be the event that a head turns up when the coin is tossed.

**State the Given Probabilities:**

$P(A) = \frac{19}{20}$ (since there are 19 unbiased coins out of 20 total coins)

$P(B) = \frac{1}{20}$ (since there is 1 coin with two heads out of 20 total coins)

$P(H|A) = \frac{1}{2}$ (probability of getting a head given an unbiased coin is drawn)

$P(H|B) = 1$ (probability of getting a head given the coin with two heads is drawn)

**Use Bayes' Theorem:**

We want to find $P(A|H)$, which is the probability that the drawn coin was unbiased given that a head turned up. Bayes' Theorem states:

$$P(A|H) = \frac{P(H|A) \cdot P(A)}{P(H)}$$

**Calculate $P(H)$:**

We can find $P(H)$ using the law of total probability:

$$P(H) = P(H|A) \cdot P(A) + P(H|B) \cdot P(B)$$

$$P(H) = \left(\frac{1}{2}\right) \cdot \left(\frac{19}{20}\right) + (1) \cdot \left(\frac{1}{20}\right) = \frac{19}{40} + \frac{1}{20} = \frac{19}{40} + \frac{2}{40} = \frac{21}{40}$$

**Apply Bayes' Theorem to find $P(A|H)$:**

$$P(A|H) = \frac{P(H|A) \cdot P(A)}{P(H)} = \frac{\left(\frac{1}{2}\right) \cdot \left(\frac{19}{20}\right)}{\frac{21}{40}} = \frac{\frac{19}{40}}{\frac{21}{40}} = \frac{19}{21}$$

**Determine $m$ and $n$:**

Since $P(A|H) = \frac{m}{n}$ and $\gcd(m, n) = 1$, we have $m = 19$ and $n = 21$.

**Calculate $n^2 - m^2$:**

$$n^2 - m^2 = 21^2 - 19^2 = (21 + 19)(21 - 19) = (40)(2) = 80$$

Therefore, $n^2 - m^2 = 80$.

So, the correct answer is:

Option B: 80

</details>

---

### Q23. (JEE MAIN 2025 · medium)

Let a random variable X take values 0, 1, 2, 3 with P(X=0)=P(X=1)=p, P(X=2)=P(X=3) and E(X^{2})=2E(X). Then the value of 8p−1 is :

A. 2
B. 0
C. 3
D. 1

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& 2 p+2 q=\frac{1}{2} \\
& p+q \\
& E\left(x^2\right)=\sum_{i=0}^3 x_i^2 p\left(x_i\right)=0 \cdot p+1 . p+4 \cdot q+9 q \\
& =p+13 q \\
& E(x)=\sum_{i=0}^3 x_i^2 p\left(x_i\right)=0 . p+1 . p+2 q+3 q=p+5 q \\
& p+13 q=2(p+5 q) \\
& p=3 q \\
& \text { So, } q=\frac{1}{8} \& p=\frac{3}{8} \\
& \text { So, } 8 p-1=2
\end{aligned}$$

</details>

---

### Q24. (JEE MAIN 2025 · medium)

The probability, of forming a 12 persons committee from 4 engineers, 2 doctors and 10 professors containing at least 3 engineers and at least 1 doctor, is

A. $\frac{129}{182}$
B. $\frac{17}{26}$
C. $\frac{19}{26}$
D. $\frac{103}{182}$

**Answer:** A

<details><summary>Solution</summary>

$$\begin{array}{lll}
3 E, & 1 D, & 8 P \\
3 E, & 2 D, & 7 P \\
4 E, & 1 D, & 7 P \\
4 E, & 2 D, & 6 P
\end{array}$$

$$\begin{aligned}
& P=\frac{{ }^4 C_3 \cdot{ }^2 C_1 \cdot{ }^{10} C_8+{ }^4 C_3 \cdot{ }^2 C_2 \cdot{ }^{10} C_7+{ }^4 C_4 \cdot{ }^2 C_1 \cdot{ }^{10} C_7+{ }^4 C_4 \cdot{ }^2 C_2 \cdot{ }^{10} C_6}{{ }^{10} C_{12}} \\
& =\frac{129}{182}
\end{aligned}$$

</details>

---

### Q25. (JEE MAIN 2025 · medium)

A box contains 10 pens of which 3 are defective. A sample of 2 pens is drawn at random and let $X$ denote the number of defective pens. Then the variance of $X$ is

A. $\frac{11}{15}$
B. $\frac{2}{15}$
C. $\frac{3}{5}$
D. $\frac{28}{75}$

**Answer:** D

<details><summary>Solution</summary>

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-c3ow{border-color:inherit;text-align:center;vertical-align:top}
.tg .tg-7btt{border-color:inherit;font-weight:bold;text-align:center;vertical-align:top}
.tg .tg-0pky{border-color:inherit;text-align:left;vertical-align:top}

  
    
    
    
    
    
  

  
    $X$
    $P(X)$
    $XP(X)$
    $\left(X_i-\mu\right)^2$
    $P_i X\left(X_i-\mu\right)^2$
  
  
    $X=0$
    $\frac{{ }^7 C_2}{{ }^{10} C_2}$
    0
    $\left(0-\frac{3}{5}\right)^2$
    $\frac{7}{15}\left(\frac{9}{25}\right)$
  
  
    $X=1$
    $\frac{{ }^7 C_1{ }^3 C_1}{{ }^{10} C_2}$
    $\frac{7}{15}$
    $\left(1-\frac{3}{5}\right)^2$
    $\frac{7}{15}\left(\frac{4}{25}\right)$
  
  
    $x=2$
    $\frac{{ }^7 C_0{ }^3 C_2}{{ }^{10} C_2}$
    $\frac{2}{15}$
    $\left(2-\frac{3}{5}\right)^2$
    $\frac{2}{15}\left(\frac{49}{25}\right)$
  

$$\begin{aligned}
& \mu=\sum X_i P\left(X_i\right)=0+\frac{7}{15}+\frac{2}{15}=\frac{3}{5} \\
& \text { Variance }(X)= \\
& \sum P_i\left(X_i-\mu\right)^2=\frac{7}{15}\left(\frac{9}{25}\right)+\frac{7}{15}\left(\frac{4}{25}\right)+\frac{2}{15}\left(\frac{49}{25}\right)=\frac{28}{75}
\end{aligned}$$

</details>

---

### Q26. (JEE MAIN 2025 · medium)

If the probability that the random variable $X$ takes the value $x$ is given by

$P(X=x)=k(x+1) 3^{-x}, x=0,1,2,3 \ldots$, where $k$ is a constant, then $P(X \geq 3)$ is equal to

A. $\frac{1}{9}$
B. $\frac{8}{27}$
C. $\frac{7}{27}$
D. $\frac{4}{9}$

**Answer:** A

<details><summary>Solution</summary>

To find $ P(X \geq 3) $, we first determine the constant $ k $ using the total probability for $ X $.

The probability $ P(X = x) $ is given by:

$ P(X = x) = k(x+1) \cdot 3^{-x}, \quad x = 0, 1, 2, 3, \ldots $

The total probability must equal 1:

$ s = \sum_{x = 0}^{\infty} k(x+1) \cdot 3^{-x} $

Calculating that series:

$ s = \frac{k}{3^0} + \frac{2k}{3} + \frac{3k}{3^2} + \ldots $

Therefore, dividing the series by 3:

$ \frac{s}{3} = \frac{k}{3} + \frac{2k}{3^2} + \ldots $

Subtracting these:

$ s - \frac{s}{3} = k + \frac{k}{3} + \frac{k}{3^2} + \ldots $

The resulting series is a geometric series:

$ \frac{2s}{3} = k \left( 1 + \frac{1}{3} + \frac{1}{3^2} + \ldots \right) $

The sum of the infinite geometric series is:

$ \frac{2s}{3} = k \cdot \frac{1}{1-\frac{1}{3}} = \frac{3k}{2} $

Equating:

$ s = \frac{9k}{4} = 1 $

Thus, solving for $ k $:

$ k = \frac{4}{9} $

Next, compute $ P(X \geq 3) $:

$ P(X \geq 3) = 1 - (P(X = 0) + P(X = 1) + P(X = 2)) $

Calculating these:

$ P(X = 0) = k = \frac{4}{9} $

$ P(X = 1) = \frac{2k}{3} = \frac{8}{27} $

$ P(X = 2) = \frac{3k}{9} = \frac{4}{27} $

Adding these probabilities:

$ P(X = 0) + P(X = 1) + P(X = 2) = \frac{4}{9} + \frac{8}{27} + \frac{4}{27} = \frac{8}{9} $

Finally, calculate $ P(X \geq 3) $:

$ P(X \geq 3) = 1 - \frac{8}{9} = \frac{1}{9} $

</details>

---

### Q27. (JEE MAIN 2025 · medium)

$$ \text { Given three indentical bags each containing } 10 \text { balls, whose colours are as follows : } $$

$$ \begin{array}{lccc}  & \text { Red } & \text { Blue } & \text { Green } \\ \text { Bag I } & 3 & 2 & 5 \\ \text { Bag II } & 4 & 3 & 3 \\ \text { Bag III } & 5 & 1 & 4 \end{array} $$

A person chooses a bag at random and takes out a ball. If the ball is Red, the probability that it is from bag I is p and if the ball is Green, the probability that it is from bag III is $q$, then the value of $\left(\frac{1}{p}+\frac{1}{q}\right)$ is:

A. 6
B. 9
C. 7
D. 8

**Answer:** C

<details><summary>Solution</summary>

**Probability that a Red ball comes from Bag I ($p$)**:

$    p(B_1 / R) = \frac{p(B_1) \cdot p(R / B_1)}{p(R)}    $

Substituting the values,

$    p(B_1 / R) = \frac{\frac{1}{3} \times \frac{3}{10}}{\frac{1}{3} \times \frac{3}{10} + \frac{1}{3} \times \frac{4}{10} + \frac{1}{3} \times \frac{5}{10}}    $

Simplify to find $ p $:

$    = \frac{\frac{1}{10}}{\frac{1}{3}(1.2)} = \frac{1}{4}    $

So, $ p = \frac{1}{4} $.

**Probability that a Green ball comes from Bag III ($q$)**:

$    p(B_3 / G) = \frac{p(B_3) \cdot p(G / B_3)}{p(G)}    $

Substitute the values,

$    p(B_3 / G) = \frac{\frac{1}{3} \times \frac{4}{10}}{\frac{1}{3} \times \frac{5}{10} + \frac{1}{3} \times \frac{3}{10} + \frac{1}{3} \times \frac{4}{10}}    $

Simplify to find $ q $:

$    = \frac{\frac{2}{15}}{\frac{1}{3} \times 1.2} = \frac{1}{3}    $

So, $ q = \frac{1}{3} $.

**Calculation of $\left(\frac{1}{p} + \frac{1}{q}\right)$:**

$    \frac{1}{p} = 4, \quad \frac{1}{q} = 3    $

Therefore,

$    \left(\frac{1}{p} + \frac{1}{q}\right) = 4 + 3 = \boxed{7}    $

</details>

---

### Q28. (JEE MAIN 2025 · medium)

Bag 1 contains 4 white balls and 5 black balls, and Bag 2 contains n white balls and 3 black balls. One ball is drawn randomly from Bag 1 and transferred to Bag 2. A ball is then drawn randomly from Bag 2. If the probability, that the ball drawn is white, is $ \frac{29}{45} $, then n is equal to:

A. 5
B. 6
C. 4
D. 3

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& \text { Bag } 1=\{4 \mathrm{~W}, 5 \mathrm{~B}\} \\
& \text { Bag } \mathbf{2}=\{\mathbf{n W}, \mathbf{3 B}\} \\
& \mathrm{P}\left(\frac{\mathrm{~W}}{\mathrm{Bag} 2}\right)=\frac{29}{45} \\
& \Rightarrow \mathrm{P}\left(\frac{\mathrm{~W}}{\mathrm{~B}_1}\right) \times \mathrm{P}\left(\frac{\mathrm{~W}}{\mathrm{~B}_2}\right)+\mathrm{P}\left(\frac{\mathrm{~B}}{\mathrm{~B}_1}\right) \times \mathrm{P}\left(\frac{\mathrm{~W}}{\mathrm{~B}_2}\right)=\frac{29}{45} \\
& \frac{4}{9} \times \frac{\mathrm{n}+1}{\mathrm{n}+4}+\frac{5}{9} \times \frac{\mathrm{n}}{\mathrm{n}+4}=\frac{29}{45}
\end{aligned}$$

$\mathrm{n = 6}$

</details>

---

### Q29. (JEE MAIN 2025 · medium)

Bag $B_1$ contains 6 white and 4 blue balls, Bag $B_2$ contains 4 white and 6 blue balls, and Bag $B_3$ contains 5 white and 5 blue balls. One of the bags is selected at random and a ball is drawn from it. If the ball is white, then the probability that the ball is drawn from Bag $B_2$ is:

A. $\frac{2}{5}$
B. $\frac{4}{15}$
C. $\frac{1}{3}$
D. $\frac{2}{3}$

**Answer:** B

<details><summary>Solution</summary>

$E_1: B a g B_1$ is selected

$$\begin{array}{lll}
B_1 & B_2 & B_3 \\
6 \mathrm{~W} 4 \mathrm{~B} & 4 \mathrm{~W} 6 \mathrm{~B} & 5 \mathrm{~W} 5 \mathrm{~B}
\end{array}$$

$E_2:$ bag $B_2$ is selected

$E_3: B a g B_3$ is selected

A : Drawn ball is white

We have to find $P\left(\frac{E_2}{A}\right)$

$$\begin{aligned}
& P\left(\frac{E_2}{A}\right)=\frac{P\left(E_2\right) P\left(\frac{A}{E_2}\right)}{P\left(E_1\right) P\left(\frac{A}{E_1}\right)+P\left(E_2\right) P\left(\frac{A}{E_2}\right)+P\left(E_3\right) P\left(\frac{A}{E_3}\right)} \\
& =\frac{\frac{1}{3} \times \frac{4}{10}}{\frac{1}{3} \times \frac{6}{10}+\frac{1}{3} \times \frac{4}{10}+\frac{1}{3} \times \frac{5}{10}} \\
& =\frac{4}{15}
\end{aligned}$$

</details>

---

### Q30. (JEE MAIN 2025 · medium)

Let S be the set of all the words that can be formed by arranging all the letters of the word GARDEN. From the set S, one word is selected at random. The probability that the selected word will NOT have vowels in alphabetical order is:

A. $\frac{1}{4}$
B. $\frac{1}{2}$
C. $\frac{1}{3}$
D. $\frac{2}{3}$

**Answer:** B

<details><summary>Solution</summary>

A, E,G R D N

$$\text { Probabllity }(\mathrm{P})=\frac{\text { favourable case }}{\text { Total case }}$$

(when A & E are in order)

Total case $=6$ !

Favourable case $={ }^6 \mathrm{C}_2 .4$ !

$$P=\frac{(15) 4!}{(30) 4!}$$

Probablity when not in order $=1-\frac{1}{2}=\frac{1}{2}$

</details>

---

### Q31. (JEE MAIN 2025 · medium)

Two number $\mathrm{k}_1$ and $\mathrm{k}_2$ are randomly chosen from the set of natural numbers. Then, the probability that the value of $\mathrm{i}^{\mathrm{k}_1}+\mathrm{i}^{\mathrm{k}_2},(\mathrm{i}=\sqrt{-1})$ is non-zero, equals

A. $\frac{3}{4}$
B. $\frac{1}{2}$
C. $\frac{1}{4}$
D. $\frac{2}{3}$

**Answer:** A

<details><summary>Solution</summary>

$i^{k_1}+i^{k_2} \neq 0 \quad i^{k_1} \rightarrow 4$ option for $\mathrm{i},-1,-\mathrm{i}, 1$

Total cases $\Rightarrow 4 \times 4=16$

Unfovourble cases $\Rightarrow \mathrm{i}^{\mathrm{k}_1}+\mathrm{i}^{\mathrm{k}_2}=0$

$$\left\{\begin{array}{c}
1,-1 \\
-1,1 \\
i,-i \\
-i, i
\end{array}\right\}$$

4 Cases $\Rightarrow$ Probability $=\frac{16-4}{16}=\frac{3}{4}$

</details>

---

### Q32. (JEE MAIN 2025 · medium)

Three defective oranges are accidently mixed with seven good ones and on looking at them, it is not possible to differentiate between them. Two oranges are drawn at random from the lot. If $x$ denote the number of defective oranges, then the variance of $x$ is

A. $26 / 75$
B. $14/25$
C. $18 / 25$
D. $28 / 75$

**Answer:** D

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m77oyaoq/83cb075d-245f-4a2a-9efb-ed6b76032028/fca99fa0-ec6d-11ef-a7f5-ed1df7ab36a3/file-jaoe38c1m77oyaor.png)

$$\begin{aligned}
&\text { Probability distribution }\\
&\begin{array}{c|c}
\mathrm{x}_{\mathrm{i}} & \mathrm{p}_{\mathrm{i}} \\
\hline \mathrm{x}=0 & \frac{{ }^7 \mathrm{C}_2}{{ }^{10} \mathrm{C}_2}=\frac{42}{90} \\
\hline \mathrm{x}=1 & \frac{{ }^7 \mathrm{C}_1 \times{ }^3 \mathrm{C}_1}{{ }^{10} \mathrm{C}_2}=\frac{42}{90} \\
\hline \mathrm{x}=2 & \frac{{ }^3 \mathrm{C}_2}{{ }^{10} \mathrm{C}_2}=\frac{6}{90}
\end{array}
\end{aligned}$$

$$\begin{aligned}
&\text { Now, }\\
&\begin{aligned}
& \mu=\sum \mathrm{x}_{\mathrm{i}} \mathrm{p}_{\mathrm{i}}=\frac{42}{90}+\frac{12}{90}=\frac{54}{90} \\
& \sigma^2=\sum \mathrm{p}_{\mathrm{i}} \mathrm{x}_1^2-\mu^2=\frac{42}{90}+\frac{24}{90}-\left(\frac{54}{90}\right)^2 \\
& \Rightarrow \frac{66}{90}-\left(\frac{54}{90}\right)^2 \\
& \sigma^2 \Rightarrow \frac{28}{75} \therefore(1)
\end{aligned}
\end{aligned}$$

</details>

---

### Q33. (JEE MAIN 2025 · medium)

Let $\mathrm{A}=\left[\mathrm{a}_{\mathrm{ij}}\right]$ be a square matrix of order 2 with entries either 0 or 1 . Let E be the event that A is an invertible matrix. Then the probability $\mathrm{P}(\mathrm{E})$ is :

A. $\frac{3}{8}$
B. $\frac{1}{8}$
C. $\frac{3}{16}$
D. $\frac{5}{8}$

**Answer:** A

<details><summary>Solution</summary>

C-I $\left|\begin{array}{ll}1 & 1 \\ 0 & 1\end{array}\right| \rightarrow 4$ ways

C-II $\left|\begin{array}{ll}1 & 0 \\ 0 & 1\end{array}\right| \&\left|\begin{array}{ll}0 & 1 \\ 1 & 0\end{array}\right| \rightarrow 2$ ways

$$\mathrm{P}=\frac{\text { favourable }}{\text { total }}=\frac{6}{16}=\frac{3}{8}$$

</details>

---

### Q34. (JEE MAIN 2025 · medium)

$A$ and $B$ alternately throw a pair of dice. A wins if he throws a sum of 5 before $B$ throws a sum of 8 , and $B$ wins if he throws a sum of 8 before $A$ throws a sum of 5 . The probability, that A wins if A makes the first throw, is

A. $\frac{8}{19}$
B. $\frac{9}{19}$
C. $\frac{8}{17}$
D. $\frac{9}{17}$

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& \mathrm{p}\left(\mathrm{~S}_5\right)=\frac{1}{9} \\
& \mathrm{p}\left(\mathrm{~S}_5\right)=\frac{5}{36} \\
& \text { required prob }=\frac{1}{9}+\frac{8}{9} \cdot \frac{31}{36} \cdot \frac{1}{9}+\left(\frac{8}{9} \cdot \frac{31}{36}\right)^2 \cdot \frac{1}{9}+\ldots \infty \\
& =\frac{\frac{1}{9}}{1-\frac{62}{81}}=\frac{9}{19}
\end{aligned}$$

</details>

---

### Q35. (JEE MAIN 2025 · medium)

A board has 16 squares as shown in the figure :

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m6ssgpvr/470605a1-c781-47ab-996b-5fbcd27e9e06/f69ccf90-e43b-11ef-a64c-e378018f7892/file-jaoe38c1m6ssgpvt.png)

Out of these 16 squares, two squares are chosen at random. The probability that they have no side in common is :

A. $\frac{3}{5}$
B. $\frac{4}{5}$
C. $\frac{23}{30}$
D. $\frac{7}{10}$

**Answer:** B

<details><summary>Solution</summary>

Total ways for selecting any two squares $={ }^{16} \mathrm{C}_2=120$

Total ways for selecting common side squares

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m7j7ickv/f2a29438-464d-430b-9d74-a709b8b147e9/2dc69bf0-f2c3-11ef-839d-2d40708f8cbd/file-jaoe38c1m7j7ickw.png)

$$\begin{aligned}
&=24\\
&\text { so required probability }\\
&\begin{aligned}
& =1-\frac{24}{120} \\
& =\frac{4}{5}
\end{aligned}
\end{aligned}$$

</details>

---

### Q36. (JEE MAIN 2025 · medium)

One die has two faces marked 1 , two faces marked 2 , one face marked 3 and one face marked 4 . Another die has one face marked 1 , two faces marked 2 , two faces marked 3 and one face marked 4. The probability of getting the sum of numbers to be 4 or 5 , when both the dice are thrown together, is

A. $\frac{2}{3}$
B. $\frac{3}{5}$
C. $\frac{4}{9}$
D. $\frac{1}{2}$

**Answer:** D

<details><summary>Solution</summary>

$\mathrm{a}=$ number or dice 1

$\mathrm{b}=$ number on dice 2

$$(a, b)=(1,3),(3,1),(2,2),(2,3),(3,2),(1,4),(4,1)$$

Required probability

$$\begin{aligned}
& =\frac{2}{6} \times \frac{2}{6}+\frac{1}{6} \times \frac{1}{6}+\frac{2}{6} \times \frac{2}{6}+\frac{2}{6} \times \frac{2}{6}+\frac{1}{6} \times \frac{2}{6}+\frac{2}{6} \times \frac{1}{6}+\frac{1}{6} \times \frac{2}{6} \\
& =\frac{18}{36}=\frac{1}{2}
\end{aligned}$$

</details>

---

### Q37. (JEE MAIN 2025 · medium)

If $A$ and $B$ are two events such that $P(A \cap B)=0.1$, and $P(A \mid B)$ and $P(B \mid A)$ are the roots of the equation $12 x^2-7 x+1=0$, then the value of $\frac{P(\bar{A} \cup \bar{B})}{P(\bar{A} \cap \bar{B})}$ is :

A. $\frac{4}{3}$
B. $\frac{7}{4}$
C. $\frac{9}{4}$
D. $\frac{5}{3}$

**Answer:** C

<details><summary>Solution</summary>

To solve this problem, start by considering the equation given for the probabilities: 

$ 12x^2 - 7x + 1 = 0 $

The roots of this equation are:

$ x = \frac{1}{3}, \frac{1}{4} $

Assume $ P(A \mid B) = \frac{1}{3} $ and $ P(B \mid A) = \frac{1}{4} $. 

From the definitions of conditional probability, we have:

$ P(A \mid B) = \frac{P(A \cap B)}{P(B)} = \frac{1}{3} $

$ P(B \mid A) = \frac{P(A \cap B)}{P(A)} = \frac{1}{4} $

Given that $ P(A \cap B) = 0.1 $, we can use these equations to find $ P(B) $ and $ P(A) $:

From $ \frac{0.1}{P(B)} = \frac{1}{3} $, we find $ P(B) = 0.3 $.

From $ \frac{0.1}{P(A)} = \frac{1}{4} $, we find $ P(A) = 0.4 $.

Now, calculate $ P(A \cup B) $ using the formula for the union of two events:

$ P(A \cup B) = P(A) + P(B) - P(A \cap B) = 0.4 + 0.3 - 0.1 = 0.6 $

The task is to find the value of:

$ \frac{P(\overline{A} \cup \overline{B})}{P(\overline{A} \cap \overline{B})} $

Using De Morgan's laws and the complements:

$ P(\overline{A} \cup \overline{B}) = P(\overline{A \cap B}) = 1 - P(A \cap B) = 1 - 0.1 = 0.9 $

$ P(\overline{A} \cap \overline{B}) = 1 - P(A \cup B) = 1 - 0.6 = 0.4 $

Finally, compute the ratio:

$ \frac{P(\overline{A} \cup \overline{B})}{P(\overline{A} \cap \overline{B})} = \frac{0.9}{0.4} = \frac{9}{4} $

</details>

---

### Q38. (JEE MAIN 2025 · medium)

A coin is tossed three times. Let $X$ denote the number of times a tail follows a head. If $\mu$ and $\sigma^2$ denote the mean and variance of $X$, then the value of $64\left(\mu+\sigma^2\right)$ is:

A. 64
B. 32
C. 51
D. 48

**Answer:** D

<details><summary>Solution</summary>

Outcome
    $x_i$
    $p_i$
  
  
    HHH
    0
    $\frac{1}{8}$
  
  
    TTT
    0
    $\frac{1}{8}$
  
  
    HHT
    1
    $\frac{1}{8}$
  
  
    HTH
    1
    $\frac{1}{8}$
  
  
    THH
    0
    $\frac{1}{8}$
  
  
    TTH
    0
    $\frac{1}{8}$
  
  
    THT
    1
    $\frac{1}{8}$
  
  
    HTT
    1
    $\frac{1}{8}$
  

$\begin{aligned} & \mu=\sum x_i P_i=\frac{1}{2} \\ & \sigma^2=\sum x_i^2 P_i-\mu^2 \\ & =\frac{1}{2}-\frac{1}{4}=\frac{1}{4} \\ & 64\left(\mu+\sigma^2\right)=64\left[\frac{1}{2}+\frac{1}{4}\right] \\ & =64 \times \frac{3}{4}=48\end{aligned}$

</details>

---

### Q39. (JEE MAIN 2025 · medium)

Two balls are selected at random one by one without replacement from a bag containing 4 white and 6 black balls. If the probability that the first selected ball is black, given that the second selected ball is also black, is $\frac{m}{n}$, where $\operatorname{gcd}(m, n)=1$, then $m+n$ is equal to :

A. 4
B. 14
C. 11
D. 13

**Answer:** B

<details><summary>Solution</summary>

In a bag containing 4 white and 6 black balls, two balls are selected one by one without replacement. We need to find the probability that the first ball is black, given that the second ball is black. Let’s define the events:

**A**: The first ball selected is black.

**B**: The second ball selected is black.

The probability $ P(A|B) $ is given by the formula:

$ P(A|B) = \frac{P(A \cap B)}{P(B)} $

Let's compute each part separately:

**Probability of both balls being black $ P(A \cap B) $:**  

The chance that the first ball is black is $\frac{6}{10}$. Given that one black ball is removed, the probability that the second is also black is $\frac{5}{9}$.

$    P(A \cap B) = \frac{6}{10} \times \frac{5}{9} = \frac{30}{90} = \frac{1}{3}    $

**Probability that the second ball is black $ P(B) $:**  

This can occur if either the first ball was white or black:

First ball white, second black: $\frac{4}{10} \times \frac{6}{9}$

Both balls black: $\frac{6}{10} \times \frac{5}{9}$

$    P(B) = \frac{4}{10} \times \frac{6}{9} + \frac{6}{10} \times \frac{5}{9} = \frac{24}{90} + \frac{30}{90} = \frac{54}{90} = \frac{3}{5}    $

Now, using these probabilities:

$ P(A|B) = \frac{\frac{1}{3}}{\frac{3}{5}} = \frac{1}{3} \times \frac{5}{3} = \frac{5}{9} $

Here, $ \frac{5}{9} $ is in its simplest form ($\operatorname{gcd}(5, 9) = 1$), so $ m = 5$ and $ n = 9 $.

Therefore, $ m + n = 5 + 9 = 14 $.

</details>

---

### Q40. (JEE MAIN 2025 · medium)

A card from a pack of 52 cards is lost. From the remaining 51 cards, n cards are drawn and are found to be spades. If the probability of the lost card to be a spade is $\frac{11}{50}$, then n is equal to ________ .


**Answer:** 2

<details><summary>Solution</summary>

$P\left(\frac{\text { Lost }_{\text {(spade })}}{\mathrm{n} \text { cards are spade }}\right)$

$$\begin{aligned}
& =\frac{P\left(\frac{n_s}{L_s}\right) P\left(L_s\right)}{P\left(\frac{n_s}{L_s}\right) P\left(L_s\right)+P\left(\frac{n_s}{\bar{L}_s}\right) P\left(\bar{L}_s\right)} \\
& =\frac{\frac{{ }^{12} C_n}{{ }^{51} C_n} \times \frac{1}{4}}{\frac{{ }^{12} C_n}{{ }^{51} C_n} \times \frac{1}{4}+\frac{3}{4} \times \frac{{ }^{13} C_n}{{ }^{51} C_n}}=\frac{1}{1+3 \cdot \frac{{ }^{13} C_n}{{ }^{12} C_n}}=\frac{13-n}{52-n} \\
& \Rightarrow \frac{13-n}{52-n}=\frac{11}{50} \\
& \Rightarrow n=2
\end{aligned}$$

</details>

---

### Q41. (JEE MAIN 2025 · hard)

Three distinct numbers are selected randomly from the set $\{1,2,3, \ldots, 40\}$. If the probability, that the selected numbers are in an increasing G.P., is $\frac{m}{n}, \operatorname{gcd}(m, n)=1$, then $m+n$ is equal to __________ .


**Answer:** 2477

<details><summary>Solution</summary>

Total number of ways of selecting $3$ distinct numbers from $\{1,2,\dots,40\}$ is

$$\binom{40}{3}=\frac{40\cdot 39\cdot 38}{6}=9880.$$

Now, three numbers in increasing G.P. can be written as

$$a,\; ar,\; ar^2 \quad (r>1).$$

Let $r=\dfrac{p}{q}$ in lowest form, where $p>q$ and $\gcd(p,q)=1$.

Then

$$a,\; a\frac{p}{q},\; a\frac{p^2}{q^2}$$

must all be integers. So $a$ must be a multiple of $q^2$. Write

$$a=kq^2 \quad (k\in\mathbb{N}).$$

Then the triple becomes

$$kq^2,\; kpq,\; kp^2,$$

which is strictly increasing since $p>q$.

Also all must be $\le 40$. Since

$$q^2 it is enough to ensure

$$kp^2 \le 40 \;\Rightarrow\; k \le \left\lfloor \frac{40}{p^2}\right\rfloor.$$

So for each coprime pair $(p,q)$ with $p>q$, the number of valid triples equals $\left\lfloor \dfrac{40}{p^2}\right\rfloor$.

Now $p^2\le 40 \Rightarrow p\le 6$. Count for each $p$:

- $p=2$: $q=1$ (1 value), $\left\lfloor \frac{40}{4}\right\rfloor=10$  $\Rightarrow 10$

- $p=3$: $q=1,2$ (2 values), $\left\lfloor \frac{40}{9}\right\rfloor=4$  $\Rightarrow 2\cdot 4=8$

- $p=4$: $q=1,3$ (2 values), $\left\lfloor \frac{40}{16}\right\rfloor=2$ $\Rightarrow 2\cdot 2=4$

- $p=5$: $q=1,2,3,4$ (4 values), $\left\lfloor \frac{40}{25}\right\rfloor=1$ $\Rightarrow 4\cdot 1=4$

- $p=6$: $q=1,5$ (2 values), $\left\lfloor \frac{40}{36}\right\rfloor=1$ $\Rightarrow 2\cdot 1=2$

Hence number of favourable triples:

$$10+8+4+4+2=28.$$

Therefore required probability is

$$\frac{28}{9880}=\frac{7}{2470} \quad (\gcd(7,2470)=1).$$

So $m=7,\; n=2470 \Rightarrow m+n=2477.$

</details>

---

### Q42. (JEE ADVANCED 2025 · hard)

Three students $S_1, S_2,$ and $S_3$ are given a problem to solve. Consider the following events:

**U**: At least one of $S_1, S_2,$ and $S_3$ can solve the problem,

**V**: $S_1$ can solve the problem, given that neither $S_2$ nor $S_3$ can solve the problem,

**W**: $S_2$ can solve the problem and $S_3$ cannot solve the problem,

**T**: $S_3$ can solve the problem.

For any event $E$, let $P(E)$ denote the probability of $E$. If

$P(U) = \dfrac{1}{2}$ , $P(V) = \dfrac{1}{10}$ , and $P(W) = \dfrac{1}{12}$,

then $P(T)$ is equal to

A. $\dfrac{13}{36}$
B. $\dfrac{1}{3}$
C. $\dfrac{19}{60}$
D. $\dfrac{1}{4}$

**Answer:** A

<details><summary>Solution</summary>

We start with the given probabilities:

$ P(U) = \frac{1}{2} $

$ P(V) = \frac{1}{10} $

$ P(W) = \frac{1}{12} $

The event $ U $ indicates that at least one of the students can solve the problem. Thus, its complement $ U' $ (none of the students can solve the problem) is expressed as:

$ \mathrm{P}(U') = \mathrm{P}(S_1' \cap S_2' \cap S_3') = 1 - P(U) = \frac{1}{2} $

The expression for the probability of the complement is:

$ \mathrm{P}(S_1') \cdot \mathrm{P}(S_2') \cdot \mathrm{P}(S_3') = \frac{1}{2} $

From this, we understand:

$ (1 - \mathrm{P}(S_1))(1 - \mathrm{P}(S_2))(1 - \mathrm{P}(S_3)) = \frac{1}{2} \quad \text{(Equation 1)} $

Given $ P(V) $, which is the probability that $ S_1 $ solves the problem given that neither $ S_2 $ nor $ S_3 $ can, we have:

$ \mathrm{P}(V) = \frac{\mathrm{P}(S_1 \cap S_2' \cap S_3')}{\mathrm{P}(S_2' \cap S_3')} = \frac{1}{10} $

$ \Rightarrow \mathrm{P}(S_1) \cdot \mathrm{P}(S_2') \cdot \mathrm{P}(S_3') = \frac{1}{10} \cdot \mathrm{P}(S_2' \cap S_3') $

Now, calculate $ \mathrm{P}(S_2' \cap S_3') $:

From $ P(W) $:

$ \mathrm{P}(W) = \mathrm{P}(S_2 \cap S_3') = \frac{1}{12} $

Combining Equations from conditions of complementary events:

$ \mathbf{\frac{P(S_1)}{1 - \mathrm{P}(S_1)} = \frac{1}{10}} $

Next, let's solve:

$ \begin{aligned} & (1 - \mathrm{P}(S_2)) (1 - \mathrm{P}(S_3)) = \frac{5}{9} \\ & \text{Given, using } \mathrm{P}(W), \; \mathrm{P}(S_2) \cdot \mathrm{P}(S_3') = \frac{1}{12} \\ & \text{Therefore, from equivalence} \left(\frac{\mathrm{P}(S_2)}{1 - \mathrm{P}(S_2)} = \frac{1}{12} \times \frac{9}{5}\right) \end{aligned} $

From simplification:

$ \begin{aligned} & \mathrm{P}(S_2) = \frac{3}{23} \\ & \frac{3}{23} \cdot (1 - \mathrm{P}(S_3)) = \frac{1}{12} \\ & 1 - \mathrm{P}(S_3) = \frac{23}{36} \\ & \mathrm{P}(S_3) = \frac{13}{36} \end{aligned} $

Thus, the probability that student $ S_3 $ can solve the problem, denoted by $ P(T) $, is:

$ P(T) = 1 - \mathrm{P}(S_3') = \frac{13}{36} $

</details>

---

### Q43. (JEE ADVANCED 2025 · medium)

A factory has a total of three manufacturing units, $M_1, M_2$, and $M_3$, which produce bulbs independent of each other. The units $M_1, M_2$, and $M_3$ produce bulbs in the proportions of $2: 2: 1$, respectively. It is known that $20 \%$ of the bulbs produced in the factory are defective. It is also known that, of all the bulbs produced by $M_1, 15 \%$ are defective. Suppose that, if a randomly chosen bulb produced in the factory is found to be defective, the probability that it was produced by $M_2$ is $\frac{2}{5}$.

If a bulb is chosen randomly from the bulbs produced by $M_3$, then the probability that it is defective is __________.


**Answer:** 0.27TO0.33

<details><summary>Solution</summary>

**$H_1$:** The bulb is produced by unit $M_1$.

**$H_2$:** The bulb is produced by unit $M_2$.

**$H_3$:** The bulb is produced by unit $M_3$.

**$E$:** The bulb is defective.

The unit production proportions and known probabilities are:

$P(H_1) = \frac{2}{5}$, $P(H_2) = \frac{2}{5}$, $P(H_3) = \frac{1}{5}$

$P(E | H_1) = \frac{15}{100} = \frac{3}{20}$

The total probability of a defective bulb is given by:

$  P(E) = P(E | H_1) \cdot P(H_1) + P(E | H_2) \cdot P(H_2) + P(E | H_3) \cdot P(H_3)  $

Given:

$  P(E) = 0.20  = \frac{3}{20} \cdot \frac{2}{5} + P(E | H_2) \cdot \frac{2}{5} + P(E | H_3) \cdot \frac{1}{5}  $

This simplifies to:

$  2P(E | H_2) + P(E | H_3) = \frac{7}{10} \quad \text{...(i)} $

Additionally, the probability that a defective bulb is from $M_2$ is given as:

$  P(H_2 | E) = \frac{2}{5} = \frac{P(E | H_2) \cdot \frac{2}{5}}{\frac{1}{5}}  $

Solving the equation above gives:

$  P(E | H_2) = \frac{1}{5} \quad \text{...(ii)}  $

Using the equations (i) and (ii), we substitute $P(E | H_2)$ into (i):

$  2 \cdot \frac{1}{5} + P(E | H_3) = \frac{7}{10}  $

Solving for $P(E | H_3)$:

$  \frac{2}{5} + P(E | H_3) = \frac{7}{10}  $

Converting $\frac{2}{5}$ to $\frac{4}{10}$ gives:

$  \frac{4}{10} + P(E | H_3) = \frac{7}{10}  $

$  P(E | H_3) = \frac{7}{10} - \frac{4}{10} = \frac{3}{10}  $

Therefore, the probability that a randomly chosen bulb from $M_3$ is defective is **0.30**.

</details>

---

### Q44. (JEE MAIN 2024 · easy)

If an unbiased dice is rolled thrice, then the probability of getting a greater number in the $$i^{\text {th }}$$ roll than the number obtained in the $$(i-1)^{\text {th }}$$ roll, $$i=2,3$$, is equal to

A. 5/54
B. 2/54
C. 1/54
D. 3/54

**Answer:** A

<details><summary>Solution</summary>

Let's denote the outcomes of the three rolls as $$X_1$$, $$X_2$$, and $$X_3$$, where $$X_i$$ represents the number obtained in the $$i^{\text{th}}$$ roll. We are looking for the probability that:

$$X_2 > X_1 \text{ and } X_3 > X_2$$

The total number of outcomes when rolling a dice three times is: 

$$6^3 = 216$$

Let's count the favorable outcomes. For each satisfying outcome, we must ensure that both inequalities are adhered to. Consider the possible sequences where every subsequent roll's number is higher than the previous roll's number. These sequences are:

- (1, 2, 3)

- (1, 2, 4)

- (1, 2, 5)

- (1, 2, 6)

- (1, 3, 4)

- (1, 3, 5)

- (1, 3, 6)

- (1, 4, 5)

- (1, 4, 6)

- (1, 5, 6)

- (2, 3, 4)

- (2, 3, 5)

- (2, 3, 6)

- (2, 4, 5)

- (2, 4, 6)

- (2, 5, 6)

- (3, 4, 5)

- (3, 4, 6)

- (3, 5, 6)

- (4, 5, 6)

Clearly, there are 20 such favorable outcomes. Hence, the probability is given by:

$$ \frac{\text{Number of favorable outcomes}}{\text{Total number of outcomes}} = \frac{20}{216} = \frac{5}{54} $$

Therefore, the correct option is:

Option A: $$\frac{5}{54}$$

</details>

---

### Q45. (JEE MAIN 2024 · easy)

There are three bags $$X, Y$$ and $$Z$$. Bag $$X$$ contains 5 one-rupee coins and 4 five-rupee coins; Bag $$Y$$ contains 4 one-rupee coins and 5 five-rupee coins and Bag $$Z$$ contains 3 one-rupee coins and 6 five-rupee coins. A bag is selected at random and a coin drawn from it at random is found to be a one-rupee coin. Then the probability, that it came from bag $$\mathrm{Y}$$, is :

A. $$\frac{1}{2}$$
B. $$\frac{1}{3}$$
C. $$\frac{5}{12}$$
D. $$\frac{1}{4}$$

**Answer:** B

<details><summary>Solution</summary>

To solve this problem, we use Bayes' theorem. Let's define the events:

- $$X$$: Selecting bag $$X$$

- $$Y$$: Selecting bag $$Y$$

- $$Z$$: Selecting bag $$Z$$

- $$A$$: Drawing a one-rupee coin

We are given that a bag is selected at random, so the probabilities for choosing any of the bags are:

$$P(X) = P(Y) = P(Z) = \frac{1}{3}$$

Next, we need the probability of drawing a one-rupee coin from each bag:

- From bag $$X$$: $$P(A|X) = \frac{5}{5+4} = \frac{5}{9}$$

- From bag $$Y$$: $$P(A|Y) = \frac{4}{4+5} = \frac{4}{9}$$

- From bag $$Z$$: $$P(A|Z) = \frac{3}{3+6} = \frac{3}{9} = \frac{1}{3}$$

We need to find the probability that the coin came from bag $$Y$$ given that a one-rupee coin was drawn, i.e., we need $$P(Y|A)$$. Using Bayes' theorem:

$$P(Y|A) = \frac{P(A|Y) \cdot P(Y)}{P(A)}$$

To find $$P(A)$$, the total probability of drawing a one-rupee coin can be calculated as follows:

$$P(A) = P(A|X) \cdot P(X) + P(A|Y) \cdot P(Y) + P(A|Z) \cdot P(Z)$$

Substituting the values:

$$P(A) = \left(\frac{5}{9} \cdot \frac{1}{3}\right) + \left(\frac{4}{9} \cdot \frac{1}{3}\right) + \left(\frac{1}{3} \cdot \frac{1}{3}\right)$$

Calculating the above, we get:

$$P(A) = \frac{5}{27} + \frac{4}{27} + \frac{1}{9}$$

Note that $$\frac{1}{9} = \frac{3}{27}$$, so:

$$P(A) = \frac{5}{27} + \frac{4}{27} + \frac{3}{27} = \frac{12}{27} = \frac{4}{9}$$

Now, substituting back into Bayes' theorem:

$$P(Y|A) = \frac{\left(\frac{4}{9}\right) \cdot \left(\frac{1}{3}\right)}{\frac{4}{9}} = \frac{4}{9} \cdot \frac{1}{3} \cdot \frac{9}{4} = \frac{1}{3}$$

Hence, the probability that the coin came from bag $$Y$$ is:

Option B: $$\frac{1}{3}$$

</details>

---

### Q46. (JEE MAIN 2024 · medium)

Let the sum of two positive integers be 24 . If the probability, that their product is not less than $$\frac{3}{4}$$ times their greatest possible product, is $$\frac{m}{n}$$, where $$\operatorname{gcd}(m, n)=1$$, then $$n$$-$$m$$ equals

A. 10
B. 11
C. 9
D. 8

**Answer:** A

<details><summary>Solution</summary>

Take two numbers as $$a$$ and $$b$$

$$a+b=24$$

![](https://app-content.cdn.examgoal.net/image/1lw8pero8/601e15c3-bb4a-487e-b3ff-b7b116b4f031/2e363180-1336-11ef-9f8d-838c388c326d/file-1lw8pero9.png)

For product to be maximum

$$\begin{aligned}
& \frac{a+b}{2} \geq \sqrt{a b} \\
& 144>a b
\end{aligned}$$

Maximum product is 144

Now, $$a b \geq \frac{3}{4} \cdot 144=108$$

Sample space $$=\{(23,1),(22,2), \ldots\}$$

Integer points on line in shaded region

$$\begin{aligned}
& \{(6,18),(7,17),(8,16), \ldots(18,6)\} \\
& P(E)=\frac{n(E)}{n(S)}=\frac{13}{23}=\frac{m}{n} \Rightarrow n-m=10
\end{aligned}$$

</details>

---

### Q47. (JEE MAIN 2024 · medium)

If three letters can be posted to any one of the 5 different addresses, then the probability that the three letters are posted to exactly two addresses is :

A. $$\frac{18}{25}$$
B. $$\frac{12}{25}$$
C. $$\frac{6}{25}$$
D. $$\frac{4}{25}$$

**Answer:** B

<details><summary>Solution</summary>

We have 3 letters and 5 addresses, where 3 letters are posted to exactly 2 addresses. First, we will select 2 addresses in $${ }^5 C_2$$ ways.

Now, 3 letters can be posted to exactly 2 addresses in 6 ways.

$$\begin{aligned}
\therefore \text { Probability }=\frac{{ }^5 C_2 \times 6}{5^3} & \\
& =\frac{60}{125}=\frac{12}{25}
\end{aligned}$$

</details>

---

### Q48. (JEE MAIN 2024 · easy)

A company has two plants $$A$$ and $$B$$ to manufacture motorcycles. $$60 \%$$ motorcycles are manufactured at plant $$A$$ and the remaining are manufactured at plant $$B .80 \%$$ of the motorcycles manufactured at plant $$A$$ are rated of the standard quality, while $$90 \%$$ of the motorcycles manufactured at plant $$B$$ are rated of the standard quality. A motorcycle picked up randomly from the total production is found to be of the standard quality. If $$p$$ is the probability that it was manufactured at plant $$B$$, then $$126 p$$ is

A. 54
B. 66
C. 56
D. 64

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& P(\text { standard automobile from } A)=\frac{6}{10} \times \frac{8}{10}=\frac{12}{25} \\
& P(\text { standard automobile from } B)=\frac{4}{10} \times \frac{9}{10}=\frac{9}{25}
\end{aligned}$$

$$\begin{aligned}
& \text { Required Probability } \frac{\frac{9}{25}}{\frac{12}{25}+\frac{9}{25}} \\
& P=\frac{9}{21}=\frac{3}{7}
\end{aligned}$$

So, $$126 P=126 \times \frac{3}{7}=54$$

</details>

---

### Q49. (JEE MAIN 2024 · medium)

The coefficients $$\mathrm{a}, \mathrm{b}, \mathrm{c}$$ in the quadratic equation $$\mathrm{a} x^2+\mathrm{bx}+\mathrm{c}=0$$ are from the set $$\{1,2,3,4,5,6\}$$. If the probability of this equation having one real root bigger than the other is p, then 216p equals :

A. 38
B. 76
C. 57
D. 19

**Answer:** A

<details><summary>Solution</summary>

Equation is $$a x^2+b x+c=0$$

$$\mathrm{D}>0$$ [for roots to be real & distinct]

$$\Rightarrow b^2-4 a c>0$$

For $$b$$\begin{aligned}
& \text { For } b=3 \Rightarrow a cFor $$b=4 \Rightarrow a c$$(a, c) \in\{(1,1),(1,2),(2,1),(3,1),(1,3)\} \Rightarrow 5 \text { cases }$$

For $$b=5 \Rightarrow a c$$\begin{aligned}
& (a, c) \in\{(1,1),(1,2),(2,1),(3,1),(1,3),(2,2), \\
& (4,1),(1,4),(3,2),(2,3),(5,1),(1,5),(1,6), \\
& (6,1)\}=14 \text { cases }
\end{aligned}$$

For $$b=6 \Rightarrow a c$$\begin{aligned}
& (a, c) \in\{(1,1),(1,2),(2,1),(3,1),(1,3),(2,2), \\
& (4,1),(1,4),(3,2),(2,3),(5,1),(1,5),(1,6), \\
& (6,1),(2,4),(4,2)\}=16 \text { cases }
\end{aligned}$$

Total cases $$=3+5+14+16=38$$ cases

$$\Rightarrow$$ Probability, $$p=\frac{38}{216}$$

$$\Rightarrow 216 p=38$$

</details>

---

### Q50. (JEE MAIN 2024 · medium)

The coefficients $$a, b, c$$ in the quadratic equation $$a x^2+b x+c=0$$ are chosen from the set $$\{1,2,3,4,5,6,7,8\}$$. The probability of this equation having repeated roots is :

A. $$\frac{1}{128}$$
B. $$\frac{1}{64}$$
C. $$\frac{3}{256}$$
D. $$\frac{3}{128}$$

**Answer:** B

<details><summary>Solution</summary>

Given quadratic equation is

$$a x^2+b x+c=0 \text { where } a, b, c \in\{1,2,3, \ldots, 8\}$$

For repeated roots,

$$\begin{aligned}
& b^2-4 a c=0 \\
& \Rightarrow b^2=4 a c
\end{aligned}$$

$$\Rightarrow a c$$ must be a perfect square

$$(a, c) \in\{(1,1),(1,4),(2,2),(2,8),(3,3),(4,1),(4,4),(5,5),(6,6),(7,7),(8,2),(8,8)\}$$

Corresponding $$b$$ must lie in set $$\{1,2,3, \ldots 8\}$$

$$\begin{aligned}
& (a, b, c) \in\{(1,2,1),(1,2,4),(2,4,2),(2,8,8) \\
& (3,6,3),(4,4,1),(4,8,4),(8,8,2)\} \\
& \therefore \text { probability }=\frac{8}{8^3} \\
& =\frac{1}{64} \\
&
\end{aligned}$$

</details>

---

### Q51. (JEE MAIN 2024 · medium)

If the mean of the following probability distribution of a radam variable $$\mathrm{X}$$ :

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-baqh{text-align:center;vertical-align:top}

  
    $$\mathrm{X}$$
    0
    2
    4
    6
    8
  

  
    $$\mathrm{P(X)}$$
    $$a$$
    $$2a$$
    $$a+b$$
    $$2b$$
    $$3b$$
  

is $$\frac{46}{9}$$, then the variance of the distribution is

A. $$\frac{581}{81}$$
B. $$\frac{566}{81}$$
C. $$\frac{151}{27}$$
D. $$\frac{173}{27}$$

**Answer:** B

<details><summary>Solution</summary>

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-baqh{text-align:center;vertical-align:top}

  
    $$X$$
    0
    2
    4
    6
    8
  

  
    $$P(X)$$
    $$a$$
    $$2a$$
    $$a+b$$
    $$2b$$
    $$3b$$
  

$$\begin{aligned}
& \text { Mean }=\sum x_i P\left(x_i\right) \\
& \frac{46}{9}=4 a+4 a+4 b+12 b+24 b \\
& \frac{46}{9}=8 a+40 b \\
& \frac{23}{9}=4 a+20 b \\
& 36 a+180 b=23 \quad \text{.... (1)}
\end{aligned}$$

Sum of probability is 1

$$\Rightarrow 4 a+6 b=1 \quad \text{... (2)}$$

$$\begin{aligned}
& \text { Solving (1) and (2) } \\
& a=\frac{1}{12}, b=\frac{1}{9} \\
& \sigma^2=\sum x_i^2 P\left(x_i\right)-\left(\sum x_i P\left(x_i\right)\right)^2 \\
& =4 \times 2 a+16(a+b)+36(2 b)+64(3 b)-\left(\frac{46}{9}\right)^2 \\
& =8(a+2(a+b)+9 b+24 b)-\left(\frac{46}{9}\right)^2 \\
& =8(3 a+35 b)-\left(\frac{46}{9}\right)^2 \\
& =8\left(\frac{3}{12}+\frac{35}{9}\right)-\left(\frac{46}{9}\right)^2 \\
& =8\left(\frac{149}{36}\right)-\left(\frac{46}{9}\right)^2=\frac{566}{81} \\
\end{aligned}$$

</details>

---

### Q52. (JEE MAIN 2024 · medium)

Three urns A, B and C contain 7 red, 5 black; 5 red, 7 black and 6 red, 6 black balls, respectively. One of the urn is selected at random and a ball is drawn from it. If the ball drawn is black, then the probability that it is drawn from urn $$\mathrm{A}$$ is :

A. $$\frac{4}{17}$$
B. $$\frac{5}{16}$$
C. $$\frac{5}{18}$$
D. $$\frac{7}{18}$$

**Answer:** C

<details><summary>Solution</summary>

Let's denote the events as follows :

Let $$ A_1, A_2, $$ and $$ A_3 $$ be the events that urns A, B, and C are chosen, respectively.

Let $$ B $$ be the event that a black ball is drawn.

We need to find the probability that the chosen urn is A given that a black ball is drawn, which is $$ P(A_1|B) $$.

Using Bayes' theorem, we have :

$$ P(A_1|B) = \frac{P(B|A_1)P(A_1)}{P(B)} $$

First, we calculate each term individually :

1. The probability of choosing any urn, since they are chosen at random :

$$ P(A_1) = P(A_2) = P(A_3) = \frac{1}{3} $$

2. The probability of drawing a black ball from each urn :

Urn A: $$ P(B|A_1) = \frac{5}{12} $$

Urn B: $$ P(B|A_2) = \frac{7}{12} $$

Urn C: $$ P(B|A_3) = \frac{6}{12} = \frac{1}{2} $$

3. The total probability of drawing a black ball, $$ P(B) $$ :

$$ P(B) = P(B|A_1)P(A_1) + P(B|A_2)P(A_2) + P(B|A_3)P(A_3) $$

$$ P(B) = \frac{5}{12} \cdot \frac{1}{3} + \frac{7}{12} \cdot \frac{1}{3} + \frac{1}{2} \cdot \frac{1}{3} $$

$$ P(B) = \frac{5}{36} + \frac{7}{36} + \frac{6}{36} $$

$$ P(B) = \frac{18}{36} = \frac{1}{2} $$

Now, substitute these into Bayes' theorem :

$$ P(A_1|B)= \frac{P(B|A_1)P(A_1)}{P(B)} $$

$$ P(A_1|B) = \frac{\frac{5}{12} \cdot \frac{1}{3}}{\frac{1}{2}} $$

$$ P(A_1|B) = \frac{\frac{5}{36}}{\frac{1}{2}} $$

$$ P(A_1|B) = \frac{5}{18} $$

Therefore, the probability that the black ball drawn is from urn A is option C :

$$ \frac{5}{18} $$

</details>

---

### Q53. (JEE MAIN 2024 · easy)

Let Ajay will not appear in JEE exam with probability $\mathrm{p}=\frac{2}{7}$, while both Ajay and Vijay will appear in the exam with probability $\mathrm{q}=\frac{1}{5}$. Then the probability, that Ajay will appear in the exam and Vijay will not appear is :

A. $\frac{9}{35}$
B. $\frac{3}{35}$
C. $\frac{24}{35}$
D. $\frac{18}{35}$

**Answer:** D

<details><summary>Solution</summary>

We are given that the probability of Ajay not appearing in the JEE exam is $\mathrm{p}=\frac{2}{7}$, and the probability that both Ajay and Vijay will appear in the exam is $\mathrm{q}=\frac{1}{5}$.

We are asked to find the probability that Ajay will appear in the exam and Vijay will not. Let's denote this probability as $\mathrm{r}$.

To find $\mathrm{r}$, we need to use the concept of complementary events. The probability that Ajay will appear in the exam is the complement of the probability that he will not appear. So,

$$ P(\text{Ajay appears}) = 1 - P(\text{Ajay does not appear}) = 1 - \mathrm{p} = 1 - \frac{2}{7} = \frac{5}{7}. $$

The event that both Ajay and Vijay appear in the exam is independent of the event that only Ajay appears (and Vijay does not). Therefore, we can express the probability that only Ajay will appear (and Vijay will not) as the difference of Ajay appearing minus both Ajay and Vijay appearing, because the probability of both appearing ($\mathrm{q}$) is included in the probability of Ajay appearing:

$$ \mathrm{r} = P(\text{Ajay appears}) - P(\text{Both Ajay and Vijay appear}) = \frac{5}{7} - \frac{1}{5}. $$

To subtract these two fractions, we need a common denominator, which would be $35$ in this case. So,

$$ \mathrm{r} = \frac{5}{7} \cdot \frac{5}{5} - \frac{1}{5} \cdot \frac{7}{7} = \frac{25}{35} - \frac{7}{35} = \frac{25 - 7}{35} = \frac{18}{35}. $$

Therefore, the probability that Ajay will appear in the exam and Vijay will not appear is $\mathrm{r} = \frac{18}{35}$, which corresponds to Option D.

</details>

---

### Q54. (JEE MAIN 2024 · medium)

A bag contains 8 balls, whose colours are either white or black. 4 balls are drawn at random without replacement and it was found that 2 balls are white and other 2 balls are black. The probability that the bag contains equal number of white and black balls is :

A. $\frac{2}{5}$
B. $\frac{2}{7}$
C. $\frac{1}{7}$
D. $\frac{1}{5}$

**Answer:** B

<details><summary>Solution</summary>

$\begin{aligned} & \mathrm{P}(4 \mathrm{~W} 4 \mathrm{~B} / 2 \mathrm{~W} 2 \mathrm{~B})= \\\\ & \frac{P(4 W 4 B) \times P(2 W 2 B / 4 W 4 B)}{P(2 W 6 B) \times P(2 W 2 B / 2 W 6 B)+P(3 W 5 B) \times P(2 W 2 B / 3 W 5 B)} \\ & +\ldots \ldots \ldots \ldots+P(6 W 2 B) \times P(2 W 2 B / 6 W 2 B)\end{aligned}$

$\begin{aligned} & =\frac{\frac{1}{5} \times \frac{{ }^4 \mathrm{C}_2 \times{ }^4 \mathrm{C}_2}{{ }^8 \mathrm{C}_4}}{\frac{1}{5} \times \frac{{ }^2 \mathrm{C}_2 \times{ }^6 \mathrm{C}_2}{{ }^8 \mathrm{C}_4}+\frac{1}{5} \times \frac{{ }^3 \mathrm{C}_2 \times{ }^5 \mathrm{C}_2}{{ }^8 \mathrm{C}_4}+\ldots+\frac{1}{5} \times \frac{{ }^6 \mathrm{C}_2 \times{ }^2 \mathrm{C}_2}{{ }^8 \mathrm{C}_4}} \\\\ & =\frac{2}{7}\end{aligned}$

</details>

---

### Q55. (JEE MAIN 2024 · easy)

A coin is biased so that a head is twice as likely to occur as a tail. If the coin is tossed 3 times, then the probability of getting two tails and one head is

A. $$\frac{1}{9}$$
B. $$\frac{2}{9}$$
C. $$\frac{1}{27}$$
D. $$\frac{2}{27}$$

**Answer:** B

<details><summary>Solution</summary>

To solve this problem, we need to first determine the probability of getting a head (H) and the probability of getting a tail (T).

Since a head is twice as likely to occur as a tail, we can denote the probability of getting a tail as $$ P(T) = p $$ and the probability of getting a head as $$ P(H) = 2p $$.

These probabilities must sum to 1 because those are the only two possible outcomes for each coin toss :

$$ P(H) + P(T) = 1 $$

$$ 2p + p = 1 $$

$$ 3p = 1 $$

$$ p = \frac{1}{3} $$

Therefore, the probability of getting a tail (T) is $$ P(T) = \frac{1}{3} $$ and the probability of getting a head (H) is $$ P(H) = 2 \times \frac{1}{3} = \frac{2}{3} $$.

Now to find the probability of getting two tails and one head, we need to consider the different sequences in which this can occur. There are three unique sequences: TTH, THT, and HTT.

The probability of each sequence is found by multiplying the probabilities of each individual event since each coin toss is independent:

$$ P(TTH) = P(T) \times P(T) \times P(H) = \left(\frac{1}{3}\right)^2 \times \frac{2}{3} = \frac{1}{9} \times \frac{2}{3} = \frac{2}{27} $$

$$ P(THT) = P(T) \times P(H) \times P(T) = \frac{1}{3} \times \frac{2}{3} \times \frac{1}{3} = \frac{2}{27} $$

$$ P(HTT) = P(H) \times P(T) \times P(T) = \frac{2}{3} \times \left(\frac{1}{3}\right)^2 = \frac{2}{27} $$

The overall probability of getting two tails and one head in any order is the sum of these individual probabilities :

$$ P(2T1H) = P(TTH) + P(THT) + P(HTT) = \frac{2}{27} + \frac{2}{27} + \frac{2}{27} = \frac{6}{27} $$

Simplifying this expression gives us:
$$ P(2T1H) = \frac{6}{27} = \frac{2}{9} $$

Therefore, the correct answer is :

Option B :
$$\frac{2}{9}$$

</details>

---

### Q56. (JEE MAIN 2024 · medium)

Three rotten apples are accidently mixed with fifteen good apples. Assuming the random variable $$x$$ to be the number of rotten apples in a draw of two apples, the variance of $$x$$ is

A. $$\frac{57}{153}$$
B. $$\frac{40}{153}$$
C. $$\frac{37}{153}$$
D. $$\frac{47}{153}$$

**Answer:** B

<details><summary>Solution</summary>

3 bad apples, 15 good apples.

Let $$\mathrm{X}$$ be no of bad apples

$$\begin{aligned}
& \text { Then } \mathrm{P}(\mathrm{X}=0)=\frac{{ }^{15} \mathrm{C}_2}{{ }^{18} \mathrm{C}_2}=\frac{105}{153} \\
& \mathrm{P}(\mathrm{X}=1)=\frac{{ }^3 \mathrm{C}_1 \times{ }^{15} \mathrm{C}_1}{{ }^{18} \mathrm{C}_2}=\frac{45}{153} \\
& \mathrm{P}(\mathrm{X}=2)=\frac{{ }^3 \mathrm{C}_2}{{ }^{18} \mathrm{C}_2}=\frac{3}{153} \\
& \mathrm{E}(\mathrm{X})=0 \times \frac{105}{153}+1 \times \frac{45}{153}+2 \times \frac{3}{153}=\frac{51}{153} \\
& =\frac{1}{3} \\
& \operatorname{Var}(\mathrm{X})=\mathrm{E}\left(\mathrm{X}^2\right)-(\mathrm{E}(\mathrm{X}))^2 \\
& =0 \times \frac{105}{153}+1 \times \frac{45}{153}+4 \times \frac{3}{153}-\left(\frac{1}{3}\right)^2 \\
& =\frac{57}{153}-\frac{1}{9}=\frac{40}{153}
\end{aligned}$$

</details>

---

### Q57. (JEE MAIN 2024 · easy)

Two marbles are drawn in succession from a box containing 10 red, 30 white, 20 blue and 15 orange marbles, with replacement being made after each drawing. Then the probability, that first drawn marble is red and second drawn marble is white, is

A. $$\frac{4}{25}$$
B. $$\frac{2}{3}$$
C. $$\frac{2}{25}$$
D. $$\frac{4}{75}$$

**Answer:** D

<details><summary>Solution</summary>

To solve this problem, we need to calculate the probability of two independent events occurring in succession: the first marble drawn is red, and the second marble drawn is white. Since the drawing is with replacement, the number of marbles of each color remains the same for both draws.

The total number of marbles in the box is the sum of red, white, blue, and orange marbles:

$$
\text{Total marbles} = 10 (\text{red}) + 30 (\text{white}) + 20 (\text{blue}) + 15 (\text{orange}) = 75.
$$

The probability of drawing a red marble in the first draw is the number of red marbles divided by the total number of marbles:

$$
P(\text{First is red}) = \frac{10}{75}.
$$

Since the marble is replaced, the probability of drawing a white marble in the second draw remains as the number of white marbles divided by the total number of marbles:

$$
P(\text{Second is white}) = \frac{30}{75}.
$$

The probability of both independent events occurring in succession (drawing a red marble first and then a white marble) is the product of their individual probabilities:

$$
P(\text{First is red and second is white}) = P(\text{First is red}) \times P(\text{Second is white}) = \frac{10}{75} \times \frac{30}{75}.
$$

Now, let's calculate this probability:

$$
P(\text{First is red and second is white}) = \frac{10 \times 30}{75 \times 75} = \frac{300}{5625}= \frac{4}{75}.
$$

Therefore, the correct answer is

Option D
$$\frac{4}{75}.$$

</details>

---

### Q58. (JEE MAIN 2024 · easy)

Bag A contains 3 white, 7 red balls and Bag B contains 3 white, 2 red balls. One bag is selected at random and a ball is drawn from it. The probability of drawing the ball from the bag A, if the ball drawn is white, is

A. 1/4
B. 1/3
C. 3/10
D. 1/9

**Answer:** B

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/6y3zli1lsoxmoxg/bddbd042-adc7-47f2-8492-6edfb8c4f19c/00793740-ccf2-11ee-a330-494dca5e9a63/file-6y3zli1lsoxmoxh.png)

$$\mathrm{E}_1: \mathrm{A}$$ is selected

$$\mathrm{E}_2: \mathrm{B}$$ is selected

$$\mathrm{E}$$ : white ball is drawn

$$\mathrm{P}\left(\mathrm{E}_1 / \mathrm{E}\right)=$$

$$\begin{aligned}
& \frac{P(E) \cdot P\left(E / E_1\right)}{P\left(E_1\right) \cdot P\left(E / E_1\right)+P\left(E_2\right) \cdot P\left(E / E_2\right)}=\frac{\frac{1}{2} \times \frac{3}{10}}{\frac{1}{2} \times \frac{3}{10}+\frac{1}{2} \times \frac{3}{5}} \\
& =\frac{3}{3+6}=\frac{1}{3}
\end{aligned}$$

</details>

---

### Q59. (JEE MAIN 2024 · easy)

Two integers $$x$$ and $$y$$ are chosen with replacement from the set $$\{0,1,2,3, \ldots, 10\}$$. Then the probability that $$|x-y|>5$$, is :

A. $$\frac{31}{121}$$
B. $$\frac{60}{121}$$
C. $$\frac{62}{121}$$
D. $$\frac{30}{121}$$

**Answer:** D

<details><summary>Solution</summary>

If $$x=0, y=6,7,8,9,10$$

If $$x=1, y=7,8,9,10$$

If $$x=2, y=8,9,10$$

If $$x=3, y=9,10$$

If $$x=4, y=10$$

If $$x=5, y=$$ no possible value

Total possible ways $$=(5+4+3+2+1) \times 2$$

$$=30$$

Required probability $$=\frac{30}{11 \times 11}=\frac{30}{121}$$

</details>

---

### Q60. (JEE MAIN 2024 · medium)

An integer is chosen at random from the integers $$1,2,3, \ldots, 50$$. The probability that the chosen integer is a multiple of atleast one of 4, 6 and 7 is

A. $$\frac{8}{25}$$
B. $$\frac{9}{50}$$
C. $$\frac{14}{25}$$
D. $$\frac{21}{50}$$

**Answer:** D

<details><summary>Solution</summary>

Given set $$=\{1,2,3, \ldots \ldots . .50\}$$

$$\mathrm{P}(\mathrm{A})=$$ Probability that number is multiple of 4

$$\mathrm{P(B)}=$$ Probability that number is multiple of 6

$$\mathrm{P}(\mathrm{C})=$$ Probability that number is multiple of 7

Now,

$$\mathrm{P}(\mathrm{A})=\frac{12}{50}, \mathrm{P}(\mathrm{B})=\frac{8}{50}, \mathrm{P}(\mathrm{C})=\frac{7}{50}$$

again

$$\begin{aligned}
& \mathrm{P}(\mathrm{A} \cap \mathrm{B})=\frac{4}{50}, \mathrm{P}(\mathrm{B} \cap \mathrm{C})=\frac{1}{50}, \mathrm{P}(\mathrm{A} \cap \mathrm{C})=\frac{1}{50} \\
& \mathrm{P}(\mathrm{A} \cap \mathrm{B} \cap \mathrm{C})=0
\end{aligned}$$

Thus

$$\begin{aligned}
P(A & \cup B \cup C)=\frac{12}{50}+\frac{8}{50}+\frac{7}{50}-\frac{4}{50}-\frac{1}{50}-\frac{1}{50}+0 \\
& =\frac{21}{50}
\end{aligned}$$

</details>

---

### Q61. (JEE MAIN 2024 · medium)

A fair die is thrown until 2 appears. Then the probability, that 2 appears in even number of throws, is

A. $$\frac{5}{11}$$
B. $$\frac{5}{6}$$
C. $$\frac{1}{6}$$
D. $$\frac{6}{11}$$

**Answer:** A

<details><summary>Solution</summary>

Required probability $$=$$

$$\begin{aligned}
& \frac{5}{6} \times \frac{1}{6}+\left(\frac{5}{6}\right)^3 \times \frac{1}{6}+\left(\frac{5}{6}\right)^5 \times \frac{1}{6}+\ldots . . \\
& =\frac{1}{6} \times \frac{\frac{5}{6}}{1-\frac{25}{36}}=\frac{5}{11}
\end{aligned}$$

</details>

---

### Q62. (JEE MAIN 2024 · medium)

An urn contains 6 white and 9 black balls. Two successive draws of 4 balls are made without replacement. The probability, that the first draw gives all white balls and the second draw gives all black balls, is :

A. $$\frac{3}{256}$$
B. $$\frac{5}{256}$$
C. $$\frac{3}{715}$$
D. $$\frac{5}{715}$$

**Answer:** C

<details><summary>Solution</summary>

$$\frac{{ }^6 \mathrm{C}_4}{{ }^{15} \mathrm{C}_4} \times \frac{{ }^9 \mathrm{C}_4}{{ }^{11} \mathrm{C}_4}=\frac{3}{715}$$

Hence option (3) is correct.

</details>

---

### Q63. (JEE MAIN 2024 · medium)

Let $$\mathrm{a}, \mathrm{b}$$ and $$\mathrm{c}$$ denote the outcome of three independent rolls of a fair tetrahedral die, whose four faces are marked $$1,2,3,4$$. If the probability that $$a x^2+b x+c=0$$ has all real roots is $$\frac{m}{n}, \operatorname{gcd}(\mathrm{m}, \mathrm{n})=1$$, then $$\mathrm{m}+\mathrm{n}$$ is equal to _________.


**Answer:** 19

<details><summary>Solution</summary>

A quadratic equation $$ax^2 + bx + c = 0$$ has real roots if and only if its discriminant is non-negative. The discriminant $$\Delta$$ of the quadratic equation is given by:

$$\Delta = b^2 - 4ac$$

For the quadratic equation to have all real roots, the discriminant must be non-negative:

$$\Delta \geq 0$$

That means:

$$b^2 - 4ac \geq 0$$

Given that $$a, b, c$$ are the outcomes of rolling a fair tetrahedral die, they can each be one of the numbers 1, 2, 3, or 4. Our task is to determine the probability that this condition holds.

We need to analyze the cases where $$b^2 \geq 4ac$$.

Let’s consider all possible values for $$a$$, $$b$$, and $$c$$, and count how many of them satisfy the condition. Since there are 4 choices for each of the variables, there are a total of $$4 \times 4 \times 4 = 64$$ possible combinations.

Now, we count the valid combinations where $$b^2 \geq 4ac$$:

    - For $$a = 1$$: $$b^2 \geq 4c$$

    

        - $$b = 1: 1 \geq 4c \rightarrow \text{(Not possible since } c \ \text{must be } \geq 1 \text{ and not zero)}$$

        - $$b = 2: 4 \geq 4c \rightarrow c \leq 1 \rightarrow c = 1$$ (1 case)

        - $$b = 3: 9 \geq 4c \rightarrow c \leq 2 \rightarrow c = 1 \text{ or } 2$$ (2 cases)

        - $$b = 4: 16 \geq 4c \rightarrow c \leq 4 \rightarrow c = 1, 2, 3, 4$$ (4 cases)

    

    Total for $$a = 1 = 1 + 2 + 4 = 7$$

    
    - For $$a = 2$$: $$b^2 \geq 8c$$

    

        - $$b = 1: 1 \geq 8c \rightarrow \text{(Not possible)}$$

        - $$b = 2: 4 \geq 8c \rightarrow \text{(Not possible)}$$

        - $$b = 3: 9 \geq 8c \rightarrow c \leq 1$$ (1 case)

        - $$b = 4: 16 \geq 8c \rightarrow c \leq 2$$ (2 cases)

    

    Total for $$a = 2 = 1 + 2 = 3$$

    - For $$a = 3$$: $$b^2 \geq 12c$$

    

        - $$b = 1: 1 \geq 12c \rightarrow \text{(Not possible)}$$

        - $$b = 2: 4 \geq 12c \rightarrow \text{(Not possible)}$$

        - $$b = 3: 9 \geq 12c \rightarrow \text{(Not possible)}$$

        - $$b = 4: 16 \geq 12c \rightarrow c \leq 1$$ (1 case)

    

    Total for $$a = 3 = 1$$

    - For $$a = 4$$: $$b^2 \geq 16c$$

    

        - $$b = 1: 1 \geq 16c \rightarrow \text{(Not possible)}$$

        - $$b = 2: 4 \geq 16c \rightarrow \text{(Not possible)}$$

        - $$b = 3: 9 \geq 16c \rightarrow \text{(Not possible)}$$

        - $$b = 4: 16 \geq 16c \rightarrow c \leq 1$$ (1 case)

    

    Total for $$a = 4 = 1$$

Adding up all the valid cases:

$$7 + 3 + 1 + 1 = 12$$

The total number of valid combinations is 12 out of 64. Thus, the probability is:

$$\frac{12}{64} = \frac{3}{16}$$

The value of $$\mathrm{m} = 3$$ and $$\mathrm{n} = 16$$. The sum $$\mathrm{m} + \mathrm{n} = 3 + 16 = 19$$.

Hence, the answer is 19.

</details>

---

### Q64. (JEE MAIN 2024 · medium)

Three balls are drawn at random from a bag containing 5 blue and 4 yellow balls. Let the random variables $$X$$ and $$Y$$ respectively denote the number of blue and yellow balls. If $$\bar{X}$$ and $$\bar{Y}$$ are the means of $$X$$ and $$Y$$ respectively, then $$7 \bar{X}+4 \bar{Y}$$ is equal to ___________.


**Answer:** 17

<details><summary>Solution</summary>

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-baqh{text-align:center;vertical-align:top}

  
    $$X$$
    3
    2
    1
    0
  

  
    $$Y$$
    0
    1
    2
    3
  

$$\begin{aligned}
& \bar{X}=\sum X p(X) \\
& \bar{Y}=\sum Y p(Y) \\
& P(X=3)=P(Y=0)=\frac{{ }^5 C_3 \cdot C_0}{{ }^9 C_3}=\frac{{ }^5 C_2}{{ }^9 C_3}=\frac{5}{42} \\
& P(X=2)=P(Y=1)=\frac{{ }^5 C_2 \cdot C_1}{{ }^9 C_3}=\frac{10}{21} \\
& P(X=1)=P(Y=2)=\frac{{ }^5 C_1 \cdot C_2}{{ }^9 C_3}=\frac{5}{14} \\
& P(X=0)=P(Y=3)=\frac{{ }^5 C_0 \cdot C_3}{{ }^9 C_3}=\frac{4}{84}=\frac{1}{21} \\
& \bar{X}=3 \times \frac{5}{42}+2 \times \frac{10}{21}+\frac{5}{14}+0 \times \frac{1}{21}=\frac{15+40+15}{42}=\frac{70}{42} \\
& \bar{Y}=0 \times \frac{5}{42}+1 \times \frac{10}{21}+2 \times \frac{5}{14}+3 \times \frac{1}{21}=\frac{20+30+6}{42}=\frac{56}{42} \\
& 7 \bar{X}+4 \bar{Y}=17
\end{aligned}$$

</details>

---

### Q65. (JEE MAIN 2024 · medium)

From a lot of 12 items containing 3 defectives, a sample of 5 items is drawn at random. Let the random variable $$X$$ denote the number of defective items in the sample. Let items in the sample be drawn one by one without replacement. If variance of $$X$$ is $$\frac{m}{n}$$, where $$\operatorname{gcd}(m, n)=1$$, then $$n-m$$ is equal to _________.


**Answer:** 71

<details><summary>Solution</summary>

Given a lot of 12 items, 3 are defective.

Good items, $$12-3=9$$

Let $$X$$ denote the number of defective items.

So, value of $$X=0,1,2,3$$

A sample of $$S$$ items is drawn.

$$P(X=0)=G G G G G$$

(here $$G$$ is good item and $$d$$ is defective)

$$\begin{aligned}
& \frac{9}{12} \cdot \frac{8}{11} \cdot \frac{7}{10} \cdot \frac{6}{9} \cdot \frac{5}{8}=\frac{21}{132}=\frac{7}{44} \\
& P(X=1)=5\left[\frac{9 \cdot 8 \cdot 7 \cdot 6 \cdot 3}{12 \cdot 11 \cdot 10 \cdot 9 \cdot 8}\right]=\frac{21}{44} \\
& P(X=2)=5\left[\frac{9 \cdot 8 \cdot 7 \cdot 3 \cdot 2}{12 \cdot 11 \cdot 10 \cdot 9 \cdot 8}\right]=\frac{14}{44} \\
& P(X=3)=5\left[\frac{3 \cdot 2 \cdot 1 \cdot 9 \cdot 8}{12 \cdot 11 \cdot 10 \cdot 9 \cdot 8}\right]=\frac{2}{44} \\
& P(X=4)=0 \\
& P(X=5)=0
\end{aligned}$$

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-baqh{text-align:center;vertical-align:top}

  
    $$X$$
    0
    1
    2
    3
    4
    5
  

  
    $$P(X)$$
    $$
\frac{7}{44}
$$
    $$
\frac{21}{44}
$$
    $$
\frac{14}{44}
$$
    $$
\frac{2}{44}
$$
    0
    0
  
  
    $$XP(X)$$
    0
    $$
\frac{21}{44}
$$
    $$
\frac{28}{44}
$$
    $$
\frac{6}{44}
$$
    0
    0
  
  
    $$X^2P(X)$$
    0
    $$
\frac{21}{44}
$$
    $$
\frac{56}{44}
$$
    $$
\frac{18}{44}
$$
    0
    0
  

$$\begin{aligned}
& \sigma_x^2=\sum X^2 P(x)-\left(\sum x P(x)\right)^2 \\
& =\frac{95}{44}-\left(\frac{55}{44}\right)^2 \\
& =\frac{4180-3025}{1936}=\frac{1155}{1936}=\frac{105}{176}=\frac{m}{n} \\
& =n-m=71
\end{aligned}$$

</details>

---

### Q66. (JEE MAIN 2024 · medium)

From a lot of 10 items, which include 3 defective items, a sample of 5 items is drawn at random. Let the random variable $$X$$ denote the number of defective items in the sample. If the variance of $$X$$ is $$\sigma^2$$, then $$96 \sigma^2$$ is equal to __________.


**Answer:** 56

<details><summary>Solution</summary>

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-baqh{text-align:center;vertical-align:top}

  
    $$x$$
    0
    1
    2
    3
  

  
    $$P(x)$$
    $$
\frac{{ }^7 C_5}{{ }^{10} C_5}=\frac{1}{12}
$$
    $$
\frac{C_4 \cdot{ }^3 C_1}{{ }^{10} C_5}=\frac{5}{12}
$$
    $$
\frac{{ }^7 C_3 \cdot{ }^3 C_2}{{ }^{10} C_5}=\frac{5}{12}
$$
    $$
\frac{{ }^7 C_2 \cdot{ }^3 C_3}{{ }^{10} C_5}=\frac{1}{12}
$$
  
  
    $$xP(x)$$
    0
    $$\frac{5}{12}$$
    $$\frac{10}{12}$$
    $$\frac{3}{12}$$
  

$$\begin{aligned}
& \mu=\sum x P(x)=0+\frac{5}{12}+\frac{10}{12}+\frac{3}{12}=\frac{3}{2} \\
& \sigma^2=\sum(x-\mu) P(x)=\sum\left(x-\frac{3}{2}\right)^2 P(x) \\
& =\frac{9}{4} \times \frac{1}{12}+\frac{1}{4} \times \frac{5}{12}+\frac{1}{4} \times \frac{5}{12}+\frac{9}{4} \times \frac{1}{12}=\frac{7}{12}
\end{aligned}$$

$$\Rightarrow \sigma^2 \cdot 96=8 \times 7=56$$

</details>

---

### Q67. (JEE MAIN 2024 · medium)

In a tournament, a team plays 10 matches with probabilities of winning and losing each match as $$\frac{1}{3}$$ and $$\frac{2}{3}$$ respectively. Let $$x$$ be the number of matches that the team wins, and $y$ be the number of matches that team loses. If the probability $$\mathrm{P}(|x-y| \leq 2)$$ is $$p$$, then $$3^9 p$$ equals _________.


**Answer:** 8288

<details><summary>Solution</summary>

$$\begin{aligned}
& x+y=10 \\
& A=x-y \\
& P(|A|(1) $$A=0 \Rightarrow x=5=y$$

$$P(A=0)={ }^{10} C_5\left(\frac{1}{3}\right)^5\left(\frac{2}{3}\right)^5$$

(2) $$A=-2$$

$$\Rightarrow x=4$$ and $$y=6$$

$$P(A=-2)={ }^{10} C_4 \cdot\left(\frac{1}{3}\right)^4\left(\frac{2}{3}\right)^6$$ and

$$\begin{aligned}
& \text { Similarly, } P(A=2)={ }^{10} C_6\left(\frac{1}{3}\right)^6\left(\frac{2}{3}\right)^4 \\
& \Rightarrow P(|A| \leq 2) 3^9=3\left({ }^{10} C_5 \cdot 2^5+{ }^{10} C_4 \cdot 2^6+{ }^{10} C_6 \cdot 2^4\right) \\
& =8288
\end{aligned}$$

</details>

---

### Q68. (JEE MAIN 2024 · medium)

A group of 40 students appeared in an examination of 3 subjects - Mathematics, Physics and Chemistry. It was found that all students passed in atleast one of the subjects, 20 students passed in Mathematics, 25 students passed in Physics, 16 students passed in Chemistry, atmost 11 students passed in both Mathematics and Physics, atmost 15 students passed in both Physics and Chemistry, atmost 15 students passed in both Mathematics and Chemistry. The maximum number of students passed in all the three subjects is _________.


**Answer:** 10

<details><summary>Solution</summary>

$\begin{aligned} & n(M)=20 \\\\ & n(P)=25 \\\\ & n(C)=16 \\\\ & n(M \cap P)=11 \\\\ & n(P \cap C)=15 \\\\ & n(M \cap C)=15\end{aligned}$

![](https://app-content.cdn.examgoal.net/image/6y3zli1lsqnvub5/791e93e6-65e8-4ec4-acf1-6dac1a0eab27/74eb5a10-cde5-11ee-a0d3-7b75c4537559/file-6y3zli1lsqnvub6.png)

$$
\begin{aligned}
& n(C \cup P \cup M) \leq n(U)=40 . \\\\
& n(C)+n(P)+n(M)-n(C \cap M)-n(P \cap M)-n(C \cap \\\\
& P)+n(C \cap P \cap M) \leq 40 \\\\
& 20+25+16-11-15-15+x \leq 40 \\\\
& x \leq 20
\end{aligned}
$$

But $11-x \geq 0$ and $15-x \geq 0$

$$
\Rightarrow x \geq 11
$$

</details>

---

### Q69. (JEE MAIN 2024 · medium)

A fair die is tossed repeatedly until a six is obtained. Let $X$ denote the number of tosses required and let 

$a=P(X=3), b=P(X \geqslant 3)$ and $c=P(X \geqslant 6 \mid X>3)$. Then $\frac{b+c}{a}$ is equal to __________.


**Answer:** 12

<details><summary>Solution</summary>

To solve this problem, we need to compute the probabilities $a$, $b$, and $c$, and then plug those values into the expression $\frac{b+c}{a}$.

Let's begin by defining each of the variables:

- $a = P(X=3)$: This is the probability that the first six appears on the third toss.

- $b = P(X \geqslant 3)$: This is the probability that the first six appears on the third toss or later.

- $c = P(X \geqslant 6 \mid X>3)$: This is the probability that the first six appears on the sixth toss or later, given that it has not appeared in the first three tosses.

Since we're dealing with a fair die, each side has an equal probability of $\frac{1}{6}$ of landing face up. Let's find the probabilities step by step:

**Calculating $a$:**

The probability of rolling anything other than a six is $\frac{5}{6}$. So for the first six to show up exactly on the third roll, the sequence of rolls must be NN6, where N is anything but a six (i.e., the results of the first two rolls). Thus,

$a = P(X=3) = \left(\frac{5}{6}\right) \cdot \left(\frac{5}{6}\right) \cdot \left(\frac{1}{6}\right)$

**Calculating $b$:**

For the first six to appear on the third roll or later, we can think of two cases: when the first six appears on the third roll (which we've already calculated, $a$), and when it appears after the third roll. To combine these probabilities, we can use the fact that $P(X \geqslant 3) = 1 - P(X $ P(X $ P(X Thus,

$ b = P(X \geqslant 3) = 1 - P(X **Calculating $c$:**

This is the probability that the first six appears on or after the sixth roll, given that it hasn't appeared in the first three rolls. Since $X>3$, the first three outcomes must not be a six, which occurs with probability $\left(\frac{5}{6}\right)^3$. The subsequent outcomes until (and including) the fifth roll also must not be a six. So,

$c = P(X \geqslant 6 \mid X>3) = \left(\frac{5}{6}\right)^2$

Notice here, we did not include the probability of rolling a six, because we are looking for the probability that we have not yet rolled a six after the fifth roll.

Now we can calculate $a$, $b$, and $c$:

$a = \left(\frac{5}{6}\right)^2 \cdot \frac{1}{6}$

$b = 1 - \left[ \left(\frac{1}{6}\right) + \left(\frac{5}{6}\right)\cdot\left(\frac{1}{6}\right) \right]$

$c = \left(\frac{5}{6}\right)^2$

Now we'll substitute to find $\frac{b+c}{a}$:

$\frac{b+c}{a} = \frac{1 - \left[ \left(\frac{1}{6}\right) + \left(\frac{5}{6}\right)\cdot\left(\frac{1}{6}\right) \right] + \left(\frac{5}{6}\right)^2}{\left(\frac{5}{6}\right)^2 \cdot \frac{1}{6}}$

Simplifying the numerator:

$1 - \left[ \left(\frac{1}{6}\right) + \left(\frac{5}{6}\right)\cdot\left(\frac{1}{6}\right) \right] + \left(\frac{5}{6}\right)^2$

$= 1 - \left[\frac{1}{6} + \frac{5}{36}\right] + \frac{25}{36}$

$= 1 - \left[\frac{6}{36} + \frac{5}{36}\right] + \frac{25}{36}$

$= 1 - \frac{11}{36} + \frac{25}{36}$

$= \frac{36}{36} - \frac{11}{36} + \frac{25}{36}$

$= \frac{50}{36}$

Now, substitute this back into the expression and solve:

$\frac{b+c}{a} = \frac{\frac{50}{36}}{\left(\frac{5}{6}\right)^2 \cdot \frac{1}{6}}$

$\frac{b+c}{a} = \frac{50}{36} \cdot \frac{6}{\left(\frac{5}{6}\right)^2}$

$\frac{b+c}{a} = \frac{50 \cdot 6}{25}$

$\frac{b+c}{a} = \frac{300}{25}$

$\frac{b+c}{a} = 12$

Therefore, $\frac{b+c}{a} = 12$.

</details>

---

### Q70. (JEE ADVANCED 2024 · medium)

A student appears for a quiz consisting of only true-false type questions and answers all the questions. The student knows the answers of some questions and guesses the answers for the remaining questions. Whenever the student knows the answer of a question, he gives the correct answer. Assume that the probability of the student giving the correct answer for a question, given that he has guessed it, is $\frac{1}{2}$. Also assume that the probability of the answer for a question being guessed, given that the student's answer is correct, is $\frac{1}{6}$. Then the probability that the student knows the answer of a randomly chosen question is :

A. $\frac{1}{12}$
B. $\frac{1}{7}$
C. $\frac{5}{7}$
D. $\frac{5}{12}$

**Answer:** C

<details><summary>Solution</summary>

We can solve this problem using Bayes' theorem. Let's define the following events :

$A$: The student knows the answer of a randomly chosen question.

$B$: The student guesses the answer of a randomly chosen question.

$C$: The student gives the correct answer to a question.

We are asked to find the probability that the student knows the answer of a randomly chosen question, i.e., $P(A | C)$. According to Bayes' theorem,

$$ P(A | C) = \frac{P(C | A) \cdot P(A)}{P(C)} $$

We need to find the values of $P(C | A)$, $P(A)$, and $P(C)$. Let's proceed step by step :

1. $P(C | A)$ is the probability that the student gives the correct answer given that he knows the answer. Since he knows the answer, he will definitely give the correct answer. Therefore,

$$ P(C | A) = 1 $$

2. $P(A)$ is the probability that the student knows the answer of a randomly chosen question. We don't have this value directly, and we will denote it as $P(A)$. Likewise, the probability that the student guesses the answer is $P(B) = 1 - P(A)$.

3. $P(C)$ is the total probability that the student gives the correct answer. This can be calculated using the Law of Total Probability :

$$ P(C) = P(C | A) \cdot P(A) + P(C | B) \cdot P(B) $$

Where:

$$ P(C | B) = \frac{1}{2} $$

(The probability that the student gives the correct answer given that he guessed it), and

$$ P(B | C) = \frac{1}{6} $$

(The probability that the answer was guessed given the student's answer is correct).

We also have the relation :

$$ P(B | C) = \frac{P(C | B) \cdot P(B)}{P(C)} $$

Substitute the known values and simplify :

$$ \frac{1}{6} = \frac{\frac{1}{2} \cdot P(B)}{P(C)} $$

Solving for $P(C)$ gives :

$$ P(C) = 3 \cdot P(B) $$

From $P(B) = 1 - P(A)$, we get :

$$ P(C) = 3 \cdot (1 - P(A)) $$

We also know from our Law of Total Probability calculation :

$$ P(C) = P(A) + \frac{1}{2} \cdot (1 - P(A)) $$

Equate the two expressions for $P(C)$ :

$$ P(A) + \frac{1}{2} \cdot (1 - P(A)) = 3 \cdot (1 - P(A)) $$

Simplify this equation:

$$ P(A) + \frac{1}{2} - \frac{1}{2} \cdot P(A) = 3 - 3 \cdot P(A) $$

$$ P(A) - \frac{1}{2} \cdot P(A) + \frac{1}{2} = 3 - 3 \cdot P(A) $$

$$ \frac{1}{2} \cdot P(A) + \frac{1}{2} = 3 - 3 \cdot P(A) $$

$$ \frac{7}{2} \cdot P(A) = \frac{5}{2} $$

$$ P(A) = \frac{5}{7} $$

Thus, the probability that the student knows the answer of a randomly chosen question is :

$$ \boxed{\frac{5}{7}} $$

</details>

---

### Q71. (JEE ADVANCED 2024 · medium)

A bag contains $N$ balls out of which 3 balls are white, 6 balls are green, and the remaining balls are blue. Assume that the balls are identical otherwise. Three balls are drawn randomly one after the other without replacement. For $i=1,2,3$, let $W_i, G_i$, and $B_i$ denote the events that the ball drawn in the $i^{\text {th }}$ draw is a white ball, green ball, and blue ball, respectively. If the probability $P\left(W_1 \cap G_2 \cap B_3\right)=\frac{2}{5 N}$ and the conditional probability $P\left(B_3 \mid W_1 \cap G_2\right)=\frac{2}{9}$, then $N$ equals ________.


**Answer:** 11

<details><summary>Solution</summary>

3 White

6 Green

$$(\mathrm{N}-9)$$ Blue

$$\begin{aligned}
& \text { Given } P\left(W_1 \cap G_2 \cap B_3\right)=\frac{2}{5 N} \\
& \text { and } P\left(B_3 \mid W_1 \cap G_2\right)=\frac{2}{9} \\
& \Rightarrow \frac{P\left(B_3 \cap W_1 \cap G_2\right)}{P\left(W_1 \cap G_2\right)}=\frac{2}{9} \\
& \Rightarrow \frac{2}{5 N} \times \frac{N \times(N-1)}{3 \times 6}=\frac{2}{9} \\
& \Rightarrow N=11
\end{aligned}$$

</details>

---

### Q72. (JEE ADVANCED 2024 · medium)

Let $X$ be a random variable, and let $P(X=x)$ denote the probability that $X$ takes the value $x$. Suppose that the points $(x, P(X=x)), x=0,1,2,3,4$, lie on a fixed straight line in the $x y$-plane, and $P(X=x)=0$ for all $x \in \mathbb{R}-\{0,1,2,3,4\}$. If the mean of $X$ is $\frac{5}{2}$, and the variance of $X$ is $\alpha$, then the value of $24 \alpha$ is _____________.


**Answer:** 42

<details><summary>Solution</summary>

Let equation of line is $$\mathrm{y=mx+c}$$

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-baqh{text-align:center;vertical-align:top}

  
    $$\mathrm{x}$$
    0
    1
    2
    3
    4
    $$\mathrm{R-\{0,1,2,3,4\}}$$
  

  
    $$\mathrm{P(x)}$$
    $$\mathrm{c}$$
    $$\mathrm{m+c}$$
    $$\mathrm{2m+c}$$
    $$\mathrm{3m+c}$$
    $$\mathrm{4m+c}$$
    0
  

$$\sum_{x=0}^4(m x+c)=1 \Rightarrow 10 m+5 c=1 \Rightarrow 2 m+c=\frac{1}{5}\quad \text{.... (i)}$$

$$\begin{aligned}
& \text { mean }=\sum x_i P_i=\sum_{i=0}^4\left(m x_i+c\right) \cdot x_i=30 m+10 c=\frac{5}{2} \\
& \therefore 3 m+c=\frac{1}{4} \ldots(2) \\
& \text { from (1) and (2) } \mathrm{m}=\frac{1}{20}, \mathrm{c}=\frac{1}{10} \\
& \Sigma \mathrm{P}_{\mathrm{i}} \mathrm{x}_{\mathrm{i}}^2=\sum_{\mathrm{i}=0}^4\left(\mathrm{mx}_{\mathrm{i}}+\mathrm{c}\right) \mathrm{x}_1^2 \\
& =\sum_{\mathrm{i}=0}^4\left(\mathrm{mx}_{\mathrm{i}}^3+c \mathrm{x}_{\mathrm{i}}^2\right) \Rightarrow 100 \mathrm{~m}+30 \mathrm{c}(\text { Now putting } \mathrm{m} \text { and } \mathrm{c}) \\
& \Rightarrow \Sigma \mathrm{P}_{\mathrm{i}}^2=5+3=8 \\
& \text { Variance }=\Sigma \mathrm{P}_{\mathrm{i}} \mathrm{x}_{\mathrm{i}}^2-\left(\Sigma \mathrm{P}_{\mathrm{i}} \mathrm{x}_{\mathrm{i}}\right)^2=8-\left(\frac{5}{2}\right)^2=\frac{7}{4} \\
& \therefore 24 \alpha=42
\end{aligned}$$

</details>

---

### Q73. (JEE MAIN 2023 · medium)

A bag contains 6 white and 4 black balls. A die is rolled once and the number of balls equal to the number obtained on the die are drawn from the bag at random. The probability that all the balls drawn are white is :

A. $\frac{1}{4}$
B. $\frac{9}{50}$
C. $\frac{1}{5}$
D. $\frac{11}{50}$

**Answer:** C

<details><summary>Solution</summary>

Let $X$ be the number rolled on the die, and let $W$ be the event that all balls drawn are white. We want to find the probability $P(W)$, which can be calculated using the law of total probability as follows :

$$P(W) = \sum\limits_{x=1}^{6} P(W|X=x)P(X=x)$$

The probability of rolling any number from 1 to 6 on the die is equal, so $P(X=x) = \frac{1}{6}$ for all $x \in \{1, 2, 3, 4, 5, 6\}$. 

Now let's calculate the conditional probabilities $P(W|X=x)$ for each possible value of $x$ :

1. $P(W|X=1) = {{{}^6{C_1}} \over {{}^{10}{C_1}}}= \frac{6}{10} = \frac{3}{5}$, since there are 6 white balls out of a total of 10 balls.

2. $P(W|X=2) = {{{}^6{C_2}} \over {{}^{10}{C_2}}} = \frac{15}{45} = \frac{1}{3}$, since there are 15 ways to choose 2 white balls out of 6, and 45 ways to choose 2 balls out of 10.

3. $P(W|X=3) = {{{}^6{C_3}} \over {{}^{10}{C_3}}} = \frac{20}{120} = \frac{1}{6}$, since there are 20 ways to choose 3 white balls out of 6, and 120 ways to choose 3 balls out of 10.

4. $P(W|X=4) = {{{}^6{C_4}} \over {{}^{10}{C_4}}} = \frac{15}{210} = \frac{1}{14}$, since there are 15 ways to choose 4 white balls out of 6, and 210 ways to choose 4 balls out of 10.

5. $P(W|X=5) = {{{}^6{C_5}} \over {{}^{10}{C_5}}} = \frac{6}{252} = \frac{1}{42}$, since there are 6 ways to choose 5 white balls out of 6, and 252 ways to choose 5 balls out of 10.

6. $P(W|X=6) = {{{}^6{C_6}} \over {{}^{10}{C_6}}} = \frac{1}{210}$, since there are 1 ways to choose 6 white balls out of 6, and 210 ways to choose 6 balls out of 10.

Using the law of total probability, we have :

$$P(W) = \frac{1}{6} \left(P(W|X=1) + P(W|X=2) + P(W|X=3) + P(W|X=4) + P(W|X=5) + P(W|X=6)\right)$$

$$P(W) = \frac{1}{6} \left(\frac{3}{5} + \frac{1}{3} + \frac{1}{6} + \frac{1}{14} + \frac{1}{42} + \frac{1}{210}\right)$$

To simplify this expression, find a common denominator :

$$P(W) = \frac{1}{6} \left(\frac{126}{210} + \frac{70}{210} + \frac{35}{210} + \frac{15}{210} + \frac{5}{210} + \frac{1}{210}\right)$$

Add the fractions :

$$P(W) = \frac{1}{6}\left(\frac{126+70+35+15+5+1}{210}\right)=\frac{42}{210}=\frac{1}{5}$$

</details>

---

### Q74. (JEE MAIN 2023 · medium)

The random variable $$\mathrm{X}$$ follows binomial distribution $$\mathrm{B}(\mathrm{n}, \mathrm{p})$$, for which the difference of the mean and the variance is 1 . If $$2 \mathrm{P}(\mathrm{X}=2)=3 \mathrm{P}(\mathrm{X}=1)$$, then $$n^{2} \mathrm{P}(\mathrm{X}>1)$$ is equal to :

A. 15
B. 12
C. 11
D. 16

**Answer:** C

<details><summary>Solution</summary>

$$
\begin{aligned}
& n p-n p q=1 \\\\
\Rightarrow & n p(1-q)=1 \\\\
\Rightarrow & n p^2=1
\end{aligned}
$$

$$
\begin{aligned}
& 2 P(X=2)=3 P(X=1) \\\\
& 2 \cdot{ }^n C_2 p^2 q{ }^{n-2}=3 \cdot{ }^n C_1 p \cdot q^{n-1} \\\\
\Rightarrow & 2 \cdot \frac{n \cdot(n-1)}{2} \cdot p=3 \cdot n \cdot q \\\\
\Rightarrow & (n-1) p=3(1-p) \\\\
\Rightarrow & \left(\frac{1}{p^2}-1\right) p=3(1-p) \\\\
\Rightarrow & \frac{(1-p)(1+p)}{p}=3(1-p) \\\\
\Rightarrow & 1+p=3 p \\\\
\Rightarrow & p=\frac{1}{2} \\\\
\therefore & n=4
\end{aligned}
$$

$$
\begin{aligned}
n^2 P(x>1) & =n^2(1-P(x=1)-P(x=0)) \\\\
& =16\left(1-{ }^4 C_1 \cdot\left(\frac{1}{2}\right)^4-\left(\frac{1}{2}\right)^4\right)=11
\end{aligned}
$$

</details>

---

### Q75. (JEE MAIN 2023 · medium)

A coin is biased so that the head is 3 times as likely to occur as tail. This coin is tossed until a head or three tails occur. If $$\mathrm{X}$$ denotes the number of tosses of the coin, then the mean of $$\mathrm{X}$$ is :

A. $$\frac{81}{64}$$
B. $$\frac{37}{16}$$
C. $$\frac{21}{16}$$
D. $$\frac{15}{16}$$

**Answer:** C

<details><summary>Solution</summary>

The given probabilities for getting a head (H) and a tail (T) are as follows:

$$ P(H) = \frac{3}{4}, \quad P(T) = \frac{1}{4} $$

The random variable X can take the values 1, 2, or 3. These correspond to the following events:

- X = 1 : A head is obtained on the first toss. This happens with probability $P(H) = \frac{3}{4}$.

- X = 2 : A tail is obtained on the first toss and a head on the second. This happens with probability $P(T)P(H) = \frac{1}{4} \times \frac{3}{4}$.

- X = 3 : Either two tails and then a head are obtained, or three tails are obtained.

 This happens with probability $P(T)P(T)P(H) + P(T)P(T)P(T) = \left(\frac{1}{4}\right)^2 \times \frac{3}{4} + \left(\frac{1}{4}\right)^3$.

Now, we calculate the mean (expected value) of X:

$$
\begin{aligned}
E(X) & = 1 \cdot P(X = 1) + 2 \cdot P(X = 2) + 3 \cdot P(X = 3) \\\\
& = 1 \cdot \frac{3}{4} + 2 \cdot \left(\frac{1}{4} \times \frac{3}{4}\right) + 3 \cdot \left[\left(\frac{1}{4}\right)^2 \times \frac{3}{4} + \left(\frac{1}{4}\right)^3\right] \\\\
& = \frac{3}{4} + \frac{3}{8} + 3 \cdot \left(\frac{1}{64} + \frac{3}{64}\right) \\\\
& = \frac{3}{4} + \frac{3}{8} + \frac{3}{16} \\\\
& = 3 \cdot \left(\frac{7}{16}\right) \\\\
& = \frac{21}{16}.
\end{aligned}
$$

</details>

---

### Q76. (JEE MAIN 2023 · medium)

Two dice A and B are rolled. Let  the numbers obtained on A and B be $$\alpha$$ and $$\beta$$ respectively. If the variance of $$\alpha-\beta$$ is $$\frac{p}{q}$$, where $$p$$ and $$q$$ are co-prime, then the sum of the positive divisors of $$p$$ is equal to :

A. 48
B. 31
C. 72
D. 36

**Answer:** A

<details><summary>Solution</summary>

$$
\begin{array}{|c|l|c|}
\hline \alpha-\beta & {\text { Case }} & \mathbf{P} \\
\hline 5 & (6,1) & 1 / 36 \\
\hline 4 & (6,2)(5,1) & 2 / 36 \\
\hline 3 & (6,3)(5,2)(4,1) & 3 / 36 \\
\hline 2 & (6,4)(5,3)(4,3)(3,1) & 4 / 36 \\
\hline 1 & (6,5)(5,4)(4,3)(3,2)(2,1) & 5 / 36 \\
\hline 0 & (6,6)(5,5) \ldots \ldots(1,1) & 6 / 36 \\
\hline-1 & ----- & 5 / 36 \\
\hline-2 & -----& 4 / 36 \\
\hline-3 & ----- & 3 / 36 \\
\hline-4 & (2,6)(1,5) & 2 / 36 \\
\hline-5 & (1,6) & 1 / 36 \\
\hline
\end{array}
$$

$$E[X^2] = \sum\limits_{i=-5}^{5} (x_i)^2 P(x_i)$$ 

Substituting the values from table :

$$E[X^2] = 2\left[\frac{25}{36}+\frac{32}{36}+\frac{27}{36}+\frac{16}{36}+\frac{5}{36}\right] = \frac{105}{18} = \frac{35}{6}$$ 

Next, we calculate the expected value of the differences. The expected value is calculated as the sum of the products of each outcome and its corresponding probability. Given that the table is symmetric around 0, the expected value is 0.

$$E[X] = \sum\limits_{i=-5}^{5} x_i P(x_i) = 0$$ 

Now, we can calculate the variance, which is the expected value of the squared differences minus the square of the expected value of the differences :

$$Var[X] = E[X^2] - (E[X])^2 = \frac{35}{6} - 0^2 = \frac{35}{6}$$ 

Here, $$p = 35$$ and $$q = 6$$, and they are co-prime.

The positive divisors of 35 are 1, 5, 7, and 35. The sum of these divisors is $$1 + 5 + 7 + 35 = 48$$.

</details>

---

### Q77. (JEE MAIN 2023 · medium)

Let $$S=\left\{M=\left[a_{i j}\right], a_{i j} \in\{0,1,2\}, 1 \leq i, j \leq 2\right\}$$ be a sample space and $$A=\{M \in S: M$$ is invertible $$\}$$ be an event. Then $$P(A)$$ is equal to :

A. $$\frac{47}{81}$$
B. $$\frac{49}{81}$$
C. $$\frac{50}{81}$$
D. $$\frac{16}{27}$$

**Answer:** C

<details><summary>Solution</summary>

We have, $S=\left\{M=\left[a_{i j}\right], a_{i j} \in\{0,1,2\}, 1 \leq i, j \leq 2\right\}$

Let $M=\left[\begin{array}{ll}a & b \\ c & d\end{array}\right]$, where $a, b, c, d \in\{0,1,2\}$

$$
n(s)=3^4=81
$$

If $A$ is invertible, then $|A| \neq 0$

Now, if $|A|=0$, then $|M|=0$

$\therefore a d-b c=0$ or $a d=b c$

**Case I :** When $a d=b c=0$, then 

There are five ways when $a d=0$ i.e., 

$(a, d)=(0,0),(0,1),(0,2),(1,0),(2,0)$

Similarly, there are again five ways, when $b c=0$

$\therefore$ There are total $5 \times 5=25$ ways, when $a d=b c=0$

**Case II :** When $a d=b c=1$

There is only one way, when $a d=b c=1$

$$
\text { i.e. } \quad a=b=c=d=1
$$

**Case III :** When $a d=b c=2$

There are two ways, when $a d=2$, i.e.

$$
(a, d)=(1,2) \text { or }(2,1)
$$

Similarly, there are two ways

when $b c=2$ i.e., $(b, c)=(1,2)$ or $(2,1)$

**Case IV :** When $a d-b c=4$

There is only way, when $a d=b c=4$

$$
\text { i.e., } a=b=c=d=2
$$

$\therefore$ Total number of ways, when

$$
\begin{aligned}
& (\bar{A})=\frac{31}{81}|A|=0 \text { is } 25+1+4+1=31 \\\\
& \text { Hence, } P(A)=1-P(\bar{A})=1-\frac{31}{81}=\frac{50}{81}
\end{aligned}
$$

</details>

---

### Q78. (JEE MAIN 2023 · medium)

Let a die be rolled $$n$$ times. Let the probability of getting odd numbers seven times be equal to the probability of getting odd numbers nine times. If the probability of getting even numbers twice is $$\frac{k}{2^{15}}$$, then $$\mathrm{k}$$ is equal to :

A. 15
B. 60
C. 30
D. 90

**Answer:** B

<details><summary>Solution</summary>

Given that,

$\mathrm{P}($ odd number seven times $)=\mathrm{P}($ Odd number nine times)

$$
\begin{aligned}
& \Rightarrow{ }^n \mathrm{C}_7\left(\frac{1}{2}\right)^7\left(\frac{1}{2}\right)^{n-7}={ }^n \mathrm{C}_9\left(\frac{1}{2}\right)^9\left(\frac{1}{2}\right)^{n-9} \\\\
& \Rightarrow{ }^n \mathrm{C}_7={ }^n \mathrm{C}_9 \\\\
& \Rightarrow n=7+9=16
\end{aligned}
$$

$$
\begin{aligned}
& \text { Hence, } \mathrm{P}(\text { Even number twice })=\frac{k}{2^{15}} \\\\
& \Rightarrow{ }^{16} \mathrm{C}_2\left(\frac{1}{2}\right)^2\left(\frac{1}{2}\right)^{16-2}=\frac{k}{2^{15}} \\\\
& \Rightarrow \frac{16 \times 15}{2} \times \frac{1}{2^{16}}=\frac{k}{2^{15}} \Rightarrow k=60
\end{aligned}
$$

</details>

---

### Q79. (JEE MAIN 2023 · medium)

Let N denote the sum of the numbers obtained when two dice are rolled. If the probability that $${2^N} < N!$$ is $${m \over n}$$, where m and n are coprime, then $$4m-3n$$ is equal to :

A. 12
B. 6
C. 8
D. 10

**Answer:** C

<details><summary>Solution</summary>

$N$ denote the sum of the numbers obtained when two dice are rolled.

Such that $2^N < N$!

$$
\text { i.e., } 4 \leq N \leq 12 \text { i.e., } N \in\{4,5,6, \ldots 12\}
$$

Now, $P(N=2)+P(N=3)=\frac{1}{36}+\frac{2}{36}=\frac{3}{36}=\frac{1}{12}$

So, required probability $=1-\frac{1}{12}=\frac{11}{12}=\frac{m}{n}$

$$
4 m-3 n=4 \times 11-3 \times 12=44-36=8
$$

</details>

---

### Q80. (JEE MAIN 2023 · medium)

If the probability that the random variable $$\mathrm{X}$$ takes values $$x$$ is given by $$\mathrm{P}(\mathrm{X}=x)=\mathrm{k}(x+1) 3^{-x}, x=0,1,2,3, \ldots$$, where $$\mathrm{k}$$ is a constant, then $$\mathrm{P}(\mathrm{X} \geq 2)$$ is equal to :

A. $$\frac{7}{18}$$
B. $$\frac{20}{27}$$
C. $$\frac{7}{27}$$
D. $$\frac{11}{18}$$

**Answer:** C

<details><summary>Solution</summary>

As, we know that sum of all the probabilities $=1$

$$
\begin{aligned}
& \text { So, } \sum_{x=1}^{\infty} \mathrm{P}(\mathrm{X}=x)=1 \\\\
& \Rightarrow k\left[1+2 \cdot 3^{-1}+3 \cdot 3^{-2}+\ldots . \infty\right]=1
\end{aligned}
$$

$$
\begin{aligned}
& \text { Let } S=1+\frac{2}{3}+\frac{3}{3^2}+\ldots .+\infty \\\\
& \Rightarrow \frac{S}{3}=0+\frac{1}{3}+\frac{2}{3^2}+\frac{3}{3^3}+\ldots .+\infty
\end{aligned}
$$

On subtracting, we get

$$
\begin{aligned}
& \frac{2 S}{3}=1+\frac{1}{3}+\frac{1}{3^2}+\ldots .+\infty \\\\
& \Rightarrow \frac{2 S}{3}=\frac{1}{1-\frac{1}{3}}=\frac{1}{\frac{2}{3}} \\\\
& \Rightarrow \frac{2 S}{3}=\frac{3}{2} \\\\
& \Rightarrow S=\frac{9}{4}
\end{aligned}
$$

$$
\begin{aligned}
& \text { So, } k \times \frac{9}{4}=1 \Rightarrow k=\frac{4}{9} \\\\
& \text { Now, } \mathrm{P}(\mathrm{X} \geq 2)=1-\mathrm{P}(\mathrm{X}<2) \\\\
& =1-\mathrm{P}(\mathrm{X}=0)-\mathrm{P}(\mathrm{X}=1) \\\\
& =1-\frac{4}{9}(1)-\frac{4}{9} \times \frac{2}{3} \\\\
& =1-\frac{4}{9}-\frac{8}{27}=\frac{27-12-8}{27}=\frac{7}{27}
\end{aligned}
$$

</details>

---

### Q81. (JEE MAIN 2023 · medium)

In a bolt factory, machines $$A, B$$ and $$C$$ manufacture respectively $$20 \%, 30 \%$$ and $$50 \%$$ of the total bolts. Of their output 3, 4 and 2 percent are respectively defective bolts. A bolt is drawn at random from the product. If the bolt drawn is found the defective, then the probability that it is manufactured by the machine $$C$$ is :

A. $$\frac{2}{7}$$
B. $$\frac{9}{28}$$
C. $$\frac{5}{14}$$
D. $$\frac{3}{7}$$

**Answer:** C

<details><summary>Solution</summary>

Given : $P(A)=\frac{20}{100}=\frac{2}{10}$

$$
P(B)=\frac{30}{100}=\frac{3}{10} $$

$$ P(C)=\frac{50}{100}=\frac{5}{10}
$$

Let $\mathrm{E} \rightarrow$ Event that the bolt is defective.

$$
\text { So, } P(E / A)=\frac{3}{100}, $$

$$P\left(\frac{E}{B}\right)=\frac{4}{100}, P\left(\frac{E}{C}\right)=\frac{2}{100}
$$

So, $\mathrm{P}(\mathrm{C} / \mathrm{E})$

$$
\begin{aligned}
& =\frac{P\left(\frac{E}{C}\right) \times P(C)}{P\left(\frac{E}{A}\right) \times P(A)+P\left(\frac{E}{B}\right) \times P(B)+P\left(\frac{E}{C}\right) \times P(C)} \\\\
& =\frac{\frac{5}{10} \times \frac{2}{100}}{\frac{3}{100} \times \frac{2}{10}+\frac{4}{100} \times \frac{3}{10}+\frac{2}{100} \times \frac{5}{10}} \\\\
& =\frac{10}{6+12+10}=\frac{10}{28}=\frac{5}{14}
\end{aligned}
$$

</details>

---

### Q82. (JEE MAIN 2023 · easy)

Three dice are rolled. If the probability of getting different numbers on the three dice is $$\frac{p}{q}$$, where $$p$$ and $$q$$ are co-prime, then $$q-p$$ is equal to :

A. 3
B. 4
C. 1
D. 2

**Answer:** B

<details><summary>Solution</summary>

Total number of outcomes $=6 \times 6 \times 6=216$

Number of outcomes getting different numbers on the three dice are ${ }^6 P_3=\frac{6 !}{3 !}=120$

$\therefore$ Required probability $=\frac{120}{216}=\frac{5}{9}$

$\therefore p=5$ and $q=9$

$\therefore q-p=9-5=4$

</details>

---

### Q83. (JEE MAIN 2023 · medium)

A pair of dice is thrown 5 times. For each throw, a total of 5 is considered a success. If the probability of at least 4 successes is $$\frac{k}{3^{11}}$$, then $$k$$ is equal to :

A. 82
B. 164
C. 123
D. 75

**Answer:** C

<details><summary>Solution</summary>

Given, a pair of dice is thrown once, then number of outcomes $=6 \times 6=36$

A total of 5 are $\{(1,4),(2,3),(4,1),(3,2)\}$

$$
\begin{aligned}
& \therefore p  =p(\text { success })=\frac{4}{36}=\frac{1}{9} \\\\
& q  =1-\frac{1}{9}=\frac{8}{9}
\end{aligned}
$$

Let $X$ represent the number of success

$$
\begin{aligned}
& \therefore P(\text { at least } 4 \text { success }) \\\\
&=P(X=4)+P(X=5) \\\\
&={ }^5 C_4 p^4 q+{ }^5 C_5 p^5 q^{5-5} \\\\
&=5\left(\frac{1}{9}\right)^4\left(\frac{8}{9}\right)+\left(\frac{1}{9}\right)^5 \\\\
&=\frac{40+1}{\left(3^2\right)^5}=\frac{41}{310} \\\\
&=\frac{41 \times 3}{3^{11}}=\frac{123}{3^{11}} \\\\
& \therefore k=123
\end{aligned}
$$

</details>

---

### Q84. (JEE MAIN 2023 · medium)

Two dice are thrown independently. Let $$\mathrm{A}$$ be the event that the number appeared on the $$1^{\text {st }}$$ die is less than the number appeared on the $$2^{\text {nd }}$$ die, $$\mathrm{B}$$ be the event that the number appeared on the $$1^{\text {st }}$$ die is even and that on the second die is odd, and $$\mathrm{C}$$ be the event that the number appeared on the $$1^{\text {st }}$$ die is odd and that on the $$2^{\text {nd }}$$ is even. Then :

A. A and B are mutually exclusive
B. the number of favourable cases of the events A, B and C are 15, 6 and 6 respectively
C. B and C are independent
D. the number of favourable cases of the event $$(\mathrm{A\cup B)\cap C}$$ is 6

**Answer:** D

<details><summary>Solution</summary>

$\begin{aligned} & A=\{(1,2),(1,3),(1,4),(1,5),(1,6),(2,3),(2,4),(2,5),(2,6),(3,4),(3,5),(3,6),(4,5),(4,6),(5,6)\} \\\\ & n(A)=15 \\\\ & B=\{(2,1),(2,3),(2,5),(4,1),(4,3),(4,5),(6,1),(6,3),(6,5)\} \\\\ & n(B)=9 \\\\ & C=\{(1,2),(1,4),(1,6),(3,2),(3,4),(3,6),(5,2),(5,4),(5,6)\} \\\\ & n(C)=9\end{aligned}$

$$
(4,5) \in A \text { and }(4,5) \in B
$$

$\therefore A$ and $B$ are not exclusive events

$$
\begin{aligned}
& n((A \cup B) \cap C)=n(A \cap C)+n(B \cap C)-n(A \cap B \cap C) \\\\
= & 3+3-0 \\\\
= & 6
\end{aligned}
$$

Option (D) is correct.

$$
\begin{aligned}
& n(B)=\frac{9}{36}, n(C)=\frac{9}{36}, n(B \cap C)=0 \\\\
& \Rightarrow  n(B) \cdot n(C) \neq n(B \cap C) \\\\
& \therefore  B \text { and } C \text { are not independent. }
\end{aligned}
$$

</details>

---

### Q85. (JEE MAIN 2023 · medium)

In a binomial distribution $$B(n,p)$$, the sum and the product of the mean and the variance are 5 and 6 respectively, then $$6(n+p-q)$$ is equal to :

A. 52
B. 50
C. 51
D. 53

**Answer:** A

<details><summary>Solution</summary>

$$
\begin{aligned}
& \text { Given } \\\\
& \mathrm{np}+\mathrm{npq}=5 \\\\
& \Rightarrow \mathrm{np}(1+\mathrm{q})=5 ........(i) \\\\
& \text { and (np) (npq) }=6 \\\\
& \Rightarrow \mathrm{n}^2 \mathrm{p}^2 \mathrm{q}=6 ........(ii) \\\\
& (\mathrm{i})^2 \div(\mathrm{ii}) \\\\
& \frac{(1+q)^2}{9}=\frac{25}{6} \\\\
& \Rightarrow 6 \mathrm{q}^2-13 \mathrm{q}+6=0 \\\\
& \Rightarrow \mathrm{q}=\frac{2}{3}, \frac{3}{2} \text { (rejected) } \\\\
& \mathrm{p}=1-\frac{2}{3}=\frac{1}{3} \\\\
& \frac{n}{3}\left(1+\frac{2}{3}\right)=5 \\\\
& \Rightarrow \mathrm{n}=9 \\\\
& 6(\mathrm{n}+\mathrm{p}-\mathrm{q})=52
\end{aligned}
$$

</details>

---

### Q86. (JEE MAIN 2023 · medium)

A bag contains 6 balls. Two balls are drawn from it at random and both are found to be black. The probability that the bag contains at least 5 black balls is :

A. $$\frac{3}{7}$$
B. $$\frac{5}{6}$$
C. $$\frac{5}{7}$$
D. $$\frac{2}{7}$$

**Answer:** C

<details><summary>Solution</summary>

Let $E_{i} \rightarrow$ Bag have at least $i$ black balls 

$E \rightarrow 2$ balls are drawn & both black

$$
\begin{aligned}
& \therefore P\left(\frac{E_{5} \text { or } E_{6}}{E}\right)=\frac{P\left(\frac{E}{E_{5}}\right)+P\left(\frac{E}{E_{6}}\right)}{\sum\limits_{i=1}^{6} P\left(\frac{E}{E_{i}}\right)} \\\\
& =\frac{\frac{{ }^{5} C_{2}}{{ }^{6} C_{2}}+\frac{{ }^{6} C_{2}}{{ }^{6} C_{2}}}{0+\frac{{ }^{2} C_{2}}{{ }^{6} C_{2}}+\frac{{ }^{3} C_{2}}{{ }^{6} C_{2}}+\frac{{ }^{4} C_{2}}{{ }^{6} C_{2}}+\frac{{ }^{5} C_{2}}{{ }^{6} C_{2}}+\frac{{ }^{6} C_{2}}{{ }^{6} C_{2}}} \\\\
& =\frac{10+15}{1+3+6+10+15}=\frac{25}{35}=\frac{5}{7}
\end{aligned}
$$

</details>

---

### Q87. (JEE MAIN 2023 · medium)

If an unbiased die, marked with $$-2,-1,0,1,2,3$$ on its faces, is thrown five times, then the probability that the product of the outcomes is positive, is :

A. $$\frac{27}{288}$$
B. $$\frac{521}{2592}$$
C. $$\frac{440}{2592}$$
D. $$\frac{881}{2592}$$

**Answer:** B

<details><summary>Solution</summary>

$${}^5{C_0} \times {3^5} = 243$$

$${}^5{C_2} \times {2^2} \times {3^3} = 1080$$

$${}^5{C_4} \times {2^4}\,.\,3 = 240$$

$$\therefore$$ required probability

$$ = {{243 + 1080 + 240} \over {6 \times 6 \times 6 \times 6 \times 6}} = {{521} \over {2592}}$$

</details>

---

### Q88. (JEE MAIN 2023 · medium)

Let $$\mathrm{S} = \{ {w_1},{w_2},......\} $$ be the sample space associated to a random experiment. Let $$P({w_n}) = {{P({w_{n - 1}})} \over 2},n \ge 2$$. Let $$A = \{ 2k + 3l:k,l \in N\} $$ and $$B = \{ {w_n}:n \in A\} $$. Then P(B) is equal to :

A. $$\frac{3}{32}$$
B. $$\frac{1}{32}$$
C. $$\frac{1}{16}$$
D. $$\frac{3}{64}$$

**Answer:** D

<details><summary>Solution</summary>

$$P({w_1}) + {{P({w_1})} \over 2} + {{P({w_1})} \over {{2^2}}}\, + \,..... = 1$$

$$\therefore$$ $$P({w_1}) = {1 \over 2}$$

Hence, $$P({w_n}) = {1 \over {{2^n}}}$$

Every number except 1, 2, 3, 4, 6 is representable in the form

$$2k + 3l$$ where $$k,l \in N$$.

$$\therefore$$ $$P(B) = 1 - P({w_1}) - P({w_2}) - P({w_3}) - P({w_4}) - P({w_6})$$

$$ = {3 \over {64}}$$

</details>

---

### Q89. (JEE MAIN 2023 · hard)

Fifteen football players of a club-team are given 15 T-shirts with their names written on the backside. If the players pick up the T-shirts randomly, then the probability that at least 3 players pick the correct T-shirt is :

A. $$\frac{1}{6}$$
B. $$\frac{2}{15}$$
C. $$\frac{5}{24}$$
D. 0.08

**Answer:** D

<details><summary>Solution</summary>

Required probability $=1-\frac{D_{(15)}+{ }^{15} C_1 \cdot D_{(14)}+{ }^{15} C_2 D_{(13)}}{15 !}$

Taking $\mathrm{D}_{(15)}$ as $\frac{15 !}{e}$

$\mathrm{D}_{(14)}$ as $\frac{14 \text { ! }}{e}$

$\mathrm{D}_{(13)}$ as $\frac{13 \text { ! }}{e}$

$$
\text { We get, } \text { Required probability } = 1-\left(\frac{\frac{15 !}{e}+15 \cdot \frac{14 !}{e}+\frac{15 \times 14}{2} \times \frac{13 !}{e}}{15 !}\right)
$$

$$
=1-\left(\frac{1}{e}+\frac{1}{e}+\frac{1}{2 e}\right)=1-\frac{5}{2 e} \approx .08
$$

</details>

---

### Q90. (JEE MAIN 2023 · medium)

Let N be the sum of the numbers appeared when two fair dice are rolled and let the probability that $$N-2,\sqrt{3N},N+2$$ are in geometric progression be $$\frac{k}{48}$$. Then the value of k is :

A. 8
B. 16
C. 2
D. 4

**Answer:** D

<details><summary>Solution</summary>

$n-2, \sqrt{3 n}, n+2 \rightarrow$ G.P.

$3 n=n^{2}-4$

$\Rightarrow n^{2}-3 n-4=0$

$\Rightarrow n=4,-1$ (rejected)

$P(S=4)=\frac{3}{36}=\frac{1}{12}=\frac{4}{48}$

$\therefore k=4$

</details>

---

### Q91. (JEE MAIN 2023 · medium)

Let M be the maximum value of the product of two positive integers when their sum is 66. Let the sample space $$S = \left\{ {x \in \mathbb{Z}:x(66 - x) \ge {5 \over 9}M} \right\}$$ and the event $$\mathrm{A = \{ x \in S:x\,is\,a\,multiple\,of\,3\}}$$. Then P(A) is equal to :

A. $$\frac{1}{3}$$
B. $$\frac{1}{5}$$
C. $$\frac{7}{22}$$
D. $$\frac{15}{44}$$

**Answer:** A

<details><summary>Solution</summary>

$x+y=66$

$$
\begin{aligned}
& \frac{x+y}{2} \geq \sqrt{x y} \\\\
\Rightarrow & 33 \geq \sqrt{x y} \\\\
\Rightarrow & x y \leq 1089 \\\\
\therefore & M=1089 \\\\
S: & x(66-x) \geq \frac{5}{9} \cdot 1089 \\\\
& 66 x-x^{2} \geq 605 \\\\
\Rightarrow & x^{2}-66 x+605 \leq 0
\end{aligned}
$$

$\Rightarrow(x-55)(x-11) \leq 0 ; 11 \leq x \leq 55$

Therefore $S=\{11,12,13 \ldots 55\} $

$\Rightarrow n(S)=45$

Elements of $S$ which are multiple of 3 are

$$
\begin{aligned}
& 12+(n-1) 3=54 \Rightarrow 3(n-1)=42 \Rightarrow n=15 \\\\
& n(A)=15
\end{aligned}
$$

$\Rightarrow P(A)=\frac{15}{45}=\frac{1}{3}$

</details>

---

### Q92. (JEE MAIN 2023 · medium)

Let N denote the number that turns up when a fair die is rolled. If the probability that the system of equations

$$x + y + z = 1$$

$$2x + \mathrm{N}y + 2z = 2$$

$$3x + 3y + \mathrm{N}z = 3$$

has unique solution is $${k \over 6}$$, then the sum of value of k and all possible values of N is :

A. 18
B. 21
C. 20
D. 19

**Answer:** C

<details><summary>Solution</summary>

For unique solution $\Delta \neq 0$

i.e. $\left|\begin{array}{ccc}1 & 1 & 1 \\ 2 & N & 2 \\ 3 & 3 & N\end{array}\right| \neq 0$

$\Rightarrow\left(N^{2}-6\right)-(2 N-6)+(6-3 N) \neq 0$

$\Rightarrow N^{2}-5 N+6 \neq 0$

$\therefore N \neq 2$ and $N \neq 3$

$\therefore $ Probability of not getting 2 or 3 in a throw of dice $=\frac{2}{3}$

As given $\frac{2}{3}=\frac{k}{6} \Rightarrow k=4$

$\therefore$ Required value $=1+4+5+6+4=20$

</details>

---

### Q93. (JEE MAIN 2023 · medium)

Let $$\Omega$$ be the sample space and $$\mathrm{A \subseteq \Omega}$$ be an event.

Given below are two statements :

(S1) : If P(A) = 0, then A = $$\phi$$

(S2) : If P(A) = 1, then A = $$\Omega$$

Then :

A. both (S1) and (S2) are true
B. both (S1) and (S2) are false
C. only (S2) is true
D. only (S1) is true

**Answer:** B

<details><summary>Solution</summary>

$\Omega=$ sample space

$\mathrm{A}=$ be an event

$ \Omega$ = A wire of length 1 which starts at point 0 and ends at point 1 on the coordinate axis  = $[0,1]$

$\mathrm{A}=\left\{\frac{1}{2}\right\}$ = Selecting a point on the wire which is at $\left\{\frac{1} {2}\right\}$ or 0.5

As wire is an 1-D object so from geometrical probability

$P(A)=\frac{\text { Favourable Length }}{\text { Total Length }}$

Here total length of wire = 1 unit

and point has zero length  so point A at $\left\{\frac{1} {2}\right\}$ or 0.5 has length = 0.

$$ \therefore $$ Favorable length = 0

$$ \therefore $$ $\mathrm{P}(\mathrm{A})=0 {\text { but }} \mathrm{A} \neq \phi$

Now $\overline{\mathrm{A}}$ = $[0,1]$ - $\left\{\frac{1} {2}\right\}$

So, length of $\overline{\mathrm{A}}$ = Length of entire wire - Length of point A = 1

$$ \therefore $$ $\mathrm{P}(\overline{\mathrm{A}})=1 {\text { but }} \overline{\mathrm{A}} \neq \Omega$.

Then both statements are false.

**Attention :** According to NTA option A is correct. Which is wrong. That is proven here using geometrical probability.

**Note :**

Geometrical probability :

1. For 1-D object, $P(A)=\frac{\text { Favourable Length }}{\text { Total Length }}$

2. For 2-D object, $P(A)=\frac{\text { Favourable Area }}{\text { Total Area }}$

3. For 2-D object, $P(A)=\frac{\text { Favourable volume }}{\text { Total volume }}$

</details>

---

### Q94. (JEE MAIN 2023 · hard)

A fair $$n(n > 1)$$ faces die is rolled repeatedly until a number less than $$n$$ appears. If the mean of the number of tosses required is $$\frac{n}{9}$$, then $$n$$ is equal to ____________.


**Answer:** 10

<details><summary>Solution</summary>

In this case, the success is defined as getting a number less than $n$ when rolling an $n$-sided die. The probability of success, $p$, in each roll is then $(n-1)/n$, and the probability of failure, $q = 1 - p$, is $1/n$.

$$
\text { Mean }=\sum\limits_{i=1}^{\infty} p_i x_i=1 \cdot \frac{n-1}{n}+\frac{2}{n} \cdot\left(\frac{n-1}{n}\right)+\frac{3}{n^2}\left(\frac{n-1}{n}\right)+\ldots
$$

$$
\frac{n}{9}=\left(1-\frac{1}{n}\right) S
$$ ......(1)

where

$$
\begin{aligned}
& S=1+\frac{2}{n}+\frac{3}{n^2}+\frac{4}{n^3}+\ldots \\\\
& \frac{1}{n} S=\frac{1}{n}+\frac{2}{n^2}+\frac{3}{n^3}+\ldots \\\\
& ----------------\\\\
& \left(1-\frac{1}{n}\right) S=1+\frac{1}{n}+\frac{1}{n^2}+\frac{1}{n^3}+\ldots
\end{aligned}
$$

$$
\begin{aligned}
& \Rightarrow \left(1-\frac{1}{n}\right) S=\frac{1}{1-\frac{1}{n}} \\\\
& \Rightarrow  \frac{n}{9}=\left(1-\frac{1}{n}\right) \times \frac{1}{\left(1-\frac{1}{n}\right)^2}=\frac{n}{n-1}
\end{aligned}
$$

$$ \Rightarrow $$ n = 10

</details>

---

### Q95. (JEE MAIN 2023 · medium)

Let the probability of getting head for a biased coin be $$\frac{1}{4}$$. It is tossed repeatedly until a head appears. Let $$\mathrm{N}$$ be the number of tosses required. If the probability that the equation $$64 \mathrm{x}^{2}+5 \mathrm{Nx}+1=0$$ has no real root is $$\frac{\mathrm{p}}{\mathrm{q}}$$, where $$\mathrm{p}$$ and $$\mathrm{q}$$ are coprime, then $$q-p$$ is equal to ________.


**Answer:** 27

<details><summary>Solution</summary>

We have the quadratic equation $64x^2 + 5Nx + 1 = 0$. For it to have no real roots, the discriminant ($b^2 - 4ac$) should be less than 0. Here, $a = 64$, $b = 5N$, and $c = 1$. 

This gives us :

$(5N)^2 - 4\times64\times1 < 0$

$\Rightarrow 25N^2 < 256$

$\Rightarrow N^2 < \frac{256}{25}$

$\Rightarrow N < \sqrt{\frac{256}{25}} = \frac{16}{5}$

Since $N$ must be an integer (as it represents the number of tosses), the possible values of $N$ are 1, 2, or 3. 

The probability of getting the first head on the $n$-th toss (given the probability of getting a head is $1/4$) is given by the geometric distribution formula, $(1 - p)^{n-1}\times p$.

So, the probability for our specific values of $N$ is:

$P(N=1) = (1 - 1/4)^{1-1}\times(1/4) = 1/4$

$P(N=2) = (1 - 1/4)^{2-1}\times(1/4) = 3/4 \times 1/4 = 3/16$

$P(N=3) = (1 - 1/4)^{3-1}\times(1/4) = (3/4)^2 \times 1/4 = 9/64$

Therefore, the total probability (p/q) is :

$p/q = P(N=1) + P(N=2) + P(N=3)$ 

$= 1/4 + 3/16 + 9/64$

$= 16/64 + 12/64 + 9/64$

$= 37/64$

So, $p = 37$, $q = 64$ and $q-p = 64 - 37 = 27$. 

Therefore, $q-p$ is equal to $27$.

</details>

---

### Q96. (JEE MAIN 2023 · medium)

Let A be the event that the absolute difference between two randomly choosen real numbers in the sample space $[0,60]$ is less than or equal to a . If $\mathrm{P}(\mathrm{A})=\frac{11}{36}$, then $\mathrm{a}$ is equal to _______.


**Answer:** 10

<details><summary>Solution</summary>

$$
\begin{aligned}
& |\mathrm{x}-\mathrm{y}|<\mathrm{a} \Rightarrow-\mathrm{a}<\mathrm{x}-\mathrm{y}<\mathrm{a} \\\\
& \Rightarrow \mathrm{x}-\mathrm{y}<\mathrm{a} \text { and } \mathrm{x}-\mathrm{y}>-\mathrm{a}
\end{aligned}
$$

![](https://app-content.cdn.examgoal.net/image/1leeeen4s/b4b3dede-ba28-4c8d-af23-57eb35c25759/f55c2dc0-b1fb-11ed-afd2-4f73ef263f1c/file-1leeeen4t.png)

$$
\begin{aligned}
& \mathrm{P}(\mathrm{A})=\frac{\operatorname{ar}(\mathrm{OACDEG})}{(\mathrm{OBDF})} \\\\
& =\frac{\operatorname{ar}(\mathrm{OBDF})-\operatorname{ar}(\mathrm{ABC})-\operatorname{ar}(\mathrm{EFG})}{\operatorname{ar}(\mathrm{OBDF})} \\\\
& \Rightarrow \frac{11}{36}=\frac{(60)^2-\frac{1}{2}(60-\mathrm{a})^2-\frac{1}{2}(60-\mathrm{a})^2}{3600} \\\\
& \Rightarrow  1100=3600-(60-\mathrm{a})^2 \\\\
& \Rightarrow (60-\mathrm{a})^2=2500 \Rightarrow 60-\mathrm{a}=50 \\\\
& \Rightarrow  \mathrm{a}=10
\end{aligned}
$$

</details>

---

### Q97. (JEE MAIN 2023 · medium)

A bag contains six balls of different colours. Two balls are drawn in succession with replacement. The probability that both the balls are of the same colour is p. Next four balls are drawn in succession with replacement and the probability that exactly three balls are of the same colour is $q$. If $p: q=m: n$, where $m$ and $n$ are coprime, then $m+n$ is equal to :


**Answer:** 14

<details><summary>Solution</summary>

$$p = {6 \over {36}} = {1 \over 6}$$

$$q = {{{}^6{C_1} \times {}^5{C_1} \times {{4!} \over {3!}}} \over {{6^4}}} = {{120} \over {1296}} = {5 \over {54}}$$

$${p \over q} = {{{1 \over 6}} \over {{5 \over {54}}}} = {{54} \over {6 \times 5}} = {9 \over 5} = {m \over n}$$

$$m + n = 14$$

</details>

---

### Q98. (JEE MAIN 2023 · medium)

25% of the population are smokers. A smoker has 27 times more chances to develop lung cancer than a non smoker. A person is diagnosed with lung cancer and the probability that this person is a smoker is $$\frac{k}{10}%$$. Then the value of k is __________.


**Answer:** 9

<details><summary>Solution</summary>

Probability of a person being smoker $=\frac{1}{4}$

Probability of a person being non-smoker $=\frac{3}{4}$

$P\left(\frac{\text { Person is smoker }}{\text { Person diagonsed with cancer }}\right)=\frac{\frac{1}{4} \cdot 27 P}{\frac{1}{4} \cdot 27 P+\frac{3 P}{4}}$

$=\frac{9}{10}=\frac{k}{10}$

$\Rightarrow k=9$

</details>

---

### Q99. (JEE MAIN 2023 · hard)

Three urns A, B and C contain 4 red, 6 black; 5 red, 5 black; and $$\lambda$$ red, 4 black balls respectively. One of the urns is selected at random and a ball is drawn. If the ball drawn is red and the probability that it is drawn from urn C is 0.4 then the square of the length of the side of the largest equilateral triangle, inscribed in the parabola $$y^2=\lambda x$$ with one vertex at the vertex of the parabola, is :


**Answer:** 432

<details><summary>Solution</summary>

$E_{1}$ : Ball is drawn from urn $A(4 R+6 B)$

$E_{2}:$ Ball is drawn from urn $B(5 R+5 B)$

$E_{3}$ : Ball is drawn from urn $C(\lambda R+4 B)$

$A \rightarrow$ Ball drawn is red.

Required probability $=P\left(\frac{E_{3}}{A}\right)$

$=\frac{\frac{1}{3} \times \frac{\lambda}{\lambda+4}}{\frac{1}{3} \times \frac{4}{10}+\frac{1}{3} \times \frac{5}{10}+\frac{1}{3} \times \frac{\lambda}{\lambda+4}}=\frac{2}{5}$

$\Rightarrow\frac{10 \lambda}{19 \lambda+36}=\frac{2}{5}$

$\Rightarrow \lambda=6$

So, parabola $y^2=6 x$

Let side length of the triangle be $l$.

![](https://app-content.cdn.examgoal.net/image/1lfq9svjl/bc19241f-0f31-4930-9f1d-f97a67d8717c/92b63210-cc4f-11ed-8d1a-d560c3385a80/file-1lfq9svjm.png)

$$
\begin{aligned}
& \tan 30^{\circ}=\frac{3 t} {\frac{3}{2} t^2} \\\\
& \Rightarrow  \frac{1}{\sqrt{3}}=\frac{2}{t} \\\\
& \therefore  t=2 \sqrt{3} \\\\
& \text { So, }\left(\frac{3}{2} t^2, 3 t\right) \\\\
& =(18,6 \sqrt{3})
\end{aligned}
$$

$$
\text { Now, } l^2=18^2+(6 \sqrt{3})^2=324+108=432
$$

</details>

---

### Q100. (JEE ADVANCED 2023 · hard)

Consider an experiment of tossing a coin repeatedly until the outcomes of two consecutive tosses are same. If the probability of a random toss resulting in head is $\frac{1}{3}$, then the probability that the experiment stops with head is :

A. $\frac{1}{3}$
B. $\frac{5}{21}$
C. $\frac{4}{21}$
D. $\frac{2}{7}$

**Answer:** B

<details><summary>Solution</summary>

We are given a biased coin with the probability of getting heads (H) as $\frac{1}{3}$ and thus, the probability of getting tails (T) is $\frac{2}{3}$ (since the total probability of getting either heads or tails should sum to 1). 

The experiment involves tossing this coin repeatedly until we obtain two identical outcomes in a row. We are interested in the case where the experiment ends with two consecutive heads.

Let's consider two different scenarios for the sequences of coin tosses :

- Sequences that begin with a head and end with HH (like HH, HTHH, HTHTHH, and so on).

- Sequences that begin with a tail and end with HH (like THH, THTHH, THTHTHH, and so on).

Both types of sequences will result in the experiment ending, so we need to consider both in our final probability calculation.

Scenario 1 : Sequences beginning with H

The simplest sequence is getting HH right away. The probability of this event is $(\frac{1}{3})^2 = \frac{1}{9}$. 

The next sequence is getting a head, then a tail, and then HH (i.e., HTHH). The probability of this sequence is $\frac{1}{3} \cdot \frac{2}{3} \cdot (\frac{1}{3})^2 = \frac{2}{81}$.

We can see a pattern in these sequences. Each sequence in this scenario can be described as getting one head, followed by some number of "tail, head" pairs, and ending with HH. 

Hence, the sequences in this scenario form a geometric series, where the ratio between consecutive terms is $r = P(HT) = \frac{1}{3} \cdot \frac{2}{3} = \frac{2}{9}$. 

The sum of an infinite geometric series is given by the formula $\frac{a}{1 - r}$, where $a$ is the first term of the series and $r$ is the common ratio.

In this scenario, the first term is the probability of getting HH immediately, which is $\frac{1}{9}$. So, the sum of this series is :

$$S_1 = \frac{1/9}{1 - 2/9} = \frac{1/9}{7/9} = \frac{1}{7}.$$

Scenario 2 : Sequences beginning with T

In this scenario, we first get a tail, and then we follow the same pattern as in the first scenario.

The simplest sequence is THH, with a probability of $\frac{2}{3} \cdot (\frac{1}{3})^2 = \frac{2}{27}$.

The next sequence is getting a tail, a head, another tail, and then HH (i.e., THTHH). The probability of this sequence is $\frac{2}{3} \cdot \frac{1}{3} \cdot \frac{2}{3} \cdot (\frac{1}{3})^2 = \frac{4}{243}$.

As before, these sequences form a geometric series, with the ratio between consecutive terms is $r = P(TH) = \frac{2}{9}$.

In this scenario, the first term is the probability of getting THH, which is $\frac{2}{27}$. So, the sum of this series is :

$$S_2 = \frac{2/27}{1 - 2/9} = \frac{2/27}{7/9} = \frac{2}{21}.$$

Finally, to calculate the total probability of the experiment ending with two consecutive heads, we need to sum up the probabilities calculated in both scenarios:

$$P(\text{HH}) = S_1 + S_2 = \frac{1}{7} + \frac{2}{21} = \frac{5}{21}.$$

So, the answer to the problem is $\frac{5}{21}$ (Option B).

</details>

---

### Q101. (JEE ADVANCED 2023 · hard)

Let $X=\left\{(x, y) \in \mathbb{Z} \times \mathbb{Z}: \frac{x^2}{8}+\frac{y^2}{20}<1\right.$ and $\left.y^2<5 x\right\}$. Three distinct points $P, Q$ and $R$ are randomly chosen from $X$. Then the probability that $P, Q$ and $R$ form a triangle whose area is a positive integer, is :

A. $\frac{71}{220}$
B. $\frac{73}{220}$
C. $\frac{79}{220}$
D. $\frac{83}{220}$

**Answer:** B

<details><summary>Solution</summary>

$$
\frac{x^2}{8}+\frac{y^2}{20}<1 \text { and } y^2<5 x
$$

Let $ \frac{x^2}{8}+\frac{y^2}{20}=1$ ........(1)

and
$$
y^2=5 x
$$ .........(2)

On solving (1) and (2), we get

$$
\begin{aligned}
& \frac{x^2}{8}+\frac{5 x}{20}=1 \\\\
& \frac{x^2}{8}+\frac{x}{4}=1
\end{aligned}
$$

$\begin{aligned}  x^2+2 x  =8 \\\\ \Rightarrow  x^2+2 x-8  =0 \\ \\\Rightarrow  (x+4)(x-2)  =0 \\\\ \Rightarrow  x  =-4, 2 \\\\ \Rightarrow x  =2(-4 \text { is not possible }) \\\\ \Rightarrow y^2  =10 \\\\ \Rightarrow  y  = \pm \sqrt{10}\end{aligned}$

![](https://app-content.cdn.examgoal.net/image/6y3zli1lrzc8tq0/f5861873-ce80-49cc-8723-4650654db073/c6e66870-bede-11ee-a481-bbee97356f8c/file-6y3zli1lrzc8tq1.png)

$\begin{aligned} X=\{(1,1),(1,0),(1,-1),(1,2),(1,-2),(2,1),(2-1), \\ (2,3),(2,3),(2,-3),(2,-2),(2,2),(2,0)\}\end{aligned}$

Let $S$ be the sample space and $E$ be the event $n(S)={ }^{12} C_3$

For E :

Selecting 3 points in which 2 points are either or $\mathrm{x}=1$ and $ \mathrm{x}=2$ but distance between them is even.

Triangles with base 2 :

$$
=3 \times 7+5 \times 5=46
$$

Triangles with base 4 :

$$
=1 \times 7+3 \times 5=22
$$

Triangles with base 6 :

$$
=1 \times 5=5
$$

$P(E)=\frac{46+22+5}{{ }^{12} C_3}=\frac{73}{220}$

</details>

---

### Q102. (JEE ADVANCED 2023 · hard)

Let $X$ be the set of all five digit numbers formed using 1,2,2,2,4,4,0. For example, 22240 is in $X$ while 02244 and 44422 are not in $X$. Suppose that each element of $X$ has an equal chance of being chosen. Let $p$ be the conditional probability that an element chosen at random is a multiple of 20 given that it is a multiple of 5 . Then the value of $38 p$ is equal to :


**Answer:** 31

<details><summary>Solution</summary>

Number of elements in $\mathrm{X}$ which are multiple of 5

![](https://app-content.cdn.examgoal.net/image/6y3zli1ltxtd4vs/76088ac3-a427-4789-9e24-76814a3a0e8d/97699070-e5a0-11ee-b6cf-cfad6f5d435f/file-6y3zli1ltxtd4vt.png)

Among these 38 elements, let us calculate when element is not divisible by 20

![](https://app-content.cdn.examgoal.net/image/6y3zli1ltxtewfh/2365dc4b-8231-4441-8bf3-8443a5b90eda/c88065d0-e5a0-11ee-b6cf-cfad6f5d435f/file-6y3zli1ltxtewfi.png)

$\therefore p=\frac{38-7}{38} $

$
 \therefore 38 p=31$

</details>

---

### Q103. (JEE ADVANCED 2023 · medium)

Let $p_i$ be the probability that a randomly chosen point has $i$ many friends, $i=0,1,2,3,4$. Let $X$ be a random variable such that for $i=0,1,2,3,4$, the probability $P(X=i)=p_i$. Then the value of $7 E(X)$ is :


**Answer:** 24

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/6y3zli1ltvqd5t4/896298b7-edc0-4b39-bd34-5aa36254fc6e/4b712280-e47b-11ee-8ec8-3f9a88cdc034/file-6y3zli1ltvqd5t5.png)

Number of points having 0 friend $=0$

Number of points having 1 friend $=0$

Number of points having 2 friends $=4$

Number of points having 3 friends $=5 \times 4=20$

Number of points having 4 friends $=49-24=25$

$\mathrm{P}_{\mathrm{i}}=$ Probability that randomly selected points has friends 

$\mathrm{P}_0=0$ (0 friends) 

$\mathrm{P}_1=0$ (exactly 1 friends)

$\mathrm{P}_2=\frac{{ }^4 \mathrm{C}_1}{{ }^{49} \mathrm{C}_1}=\frac{4}{9}$ (exactly 2 friends)

$\mathrm{P}_3=\frac{{ }^{20} \mathrm{C}_1}{{ }^{49} \mathrm{C}_1}=\frac{20}{49}$ (exactly 3 friends)

$\mathrm{P}_4=\frac{{ }^{25} \mathrm{C}_1}{{ }^{49} \mathrm{C}_1}=\frac{25}{49}$ (exactly 4 friends)

$$
\begin{array}{|c|c|c|c|c|c|}
\hline x & 0 & 1 & 2 & 3 & 4 \\
\hline P(x) & 0 & 0 & \frac{4}{49} & \frac{20}{49} & \frac{25}{49} \\
\hline
\end{array}
$$

$\begin{aligned} & \text { Mean }=E(x)=\sum x_i P_i=0+0+\frac{8}{49}+\frac{60}{49}+\frac{100}{49}=\frac{168}{49} \\\\ & 7(E(x))=\frac{168}{49} \times 7=24\end{aligned}$

</details>

---

### Q104. (JEE ADVANCED 2023 · medium)

Two distinct points are chosen randomly out of the points $A_1, A_2, \ldots, A_{49}$. Let $p$ be the probability that they are friends. Then the value of $7 p$ is :


**Answer:** 0.50

<details><summary>Solution</summary>

Total number of ways of selecting 2 persons $={ }^{49} \mathrm{C}_2$

Number of ways in which 2 friends are selected $=6 \times 7 \times 2=84$

$$7 \mathrm{P}=\frac{84 \times 2}{49 \times 48} \times 7=\frac{1}{2}$$

</details>

---

### Q105. (JEE MAIN 2022 · medium)

Bag I contains 3 red, 4 black and 3 white balls and Bag II contains 2 red, 5 black and 2 white balls. One ball is transferred from Bag I to Bag II and then a ball is drawn from Bag II. The ball so drawn is found to be black in colour. Then the probability, that the transferred ball is red, is :

A. $$\frac{4}{9}$$
B. $$\frac{5}{18}$$
C. $$\frac{1}{6}$$
D. $$\frac{3}{10}$$

**Answer:** B

<details><summary>Solution</summary>

Let $E \rightarrow$ Ball drawn from Bag II is black.

$E_{R} \rightarrow$ Bag I to Bag II red ball transferred.

$E_{B} \rightarrow$ Bag I to Bag II black ball transferred.

$E_{w} \rightarrow$ Bag I to Bag II white ball transferred.

$P\left(E_{R} / E\right)=\frac{P\left(E / E_{R}\right) \cdot P\left(E_{R}\right)}{P\left(E / E_{R}\right) P\left(E_{R}\right)+P\left(E / E_{B}\right) P\left(E_{B}\right)+P\left(E / E_{W}\right) P\left(E_{W}\right)}$

Here,

$P\left(E_{R}\right)=3 / 10, \quad P\left(E_{B}\right)=4 / 10, \quad P\left(E_{W}\right)=3 / 10$

and

$$
\begin{aligned}
& P\left(E / E_{R}\right)=5 / 10, \quad P\left(E / E_{B}\right)=6 / 10, \quad P\left(E / E_{W}\right)=5 / 10 \\\\
& \therefore \quad P\left(E_{R} / E\right)=\frac{15 / 100}{15 / 100+24 / 100+15 / 100} \\\\
& =\frac{15}{54}=\frac{5}{18}
\end{aligned}
$$

</details>

---

### Q106. (JEE MAIN 2022 · medium)

Let $$S=\{1,2,3, \ldots, 2022\}$$. Then the probability, that a randomly chosen number n from the set S such that $$\mathrm{HCF}\,(\mathrm{n}, 2022)=1$$, is :

A. $$\frac{128}{1011}$$
B. $$\frac{166}{1011}$$
C. $$\frac{127}{337}$$
D. $$\frac{112}{337}$$

**Answer:** D

<details><summary>Solution</summary>

S = {1, 2, 3, .......... 2022}

HCF (n, 2022) = 1

$$\Rightarrow$$ n and 2022 have no common factor

Total elements = 2022

2022 = 2 $$\times$$ 3 $$\times$$ 337

M : numbers divisible by 2.

{2, 4, 6, ........, 2022}$$\,\,\,\,$$ n(M) = 1011

N : numbers divisible by 3.

{3, 6, 9, ........, 2022}$$\,\,\,\,$$ n(N) = 674

L : numbers divisible by 6.

{6, 12, 18, ........, 2022}$$\,\,\,\,$$ n(L) = 337

n(M $$\cup$$ N) = n(M) + n(N) $$-$$ n(L)

= 1011 + 674 $$-$$ 337

= 1348

0 = Number divisible by 337 but not in M $$\cup$$ N

{337, 1685}

Number divisible by 2, 3 or 337

= 1348 + 2 = 1350

Required probability $$ = {{2022 - 1350} \over {2022}}$$

$$ = {{672} \over {2022}}$$

$$ = {{112} \over {337}}$$

</details>

---

### Q107. (JEE MAIN 2022 · medium)

Let $$\mathrm{A}$$ and $$\mathrm{B}$$ be two events such that $$P(B \mid A)=\frac{2}{5}, P(A \mid B)=\frac{1}{7}$$ and $$P(A \cap B)=\frac{1}{9} \cdot$$ Consider

(S1) $$P\left(A^{\prime} \cup B\right)=\frac{5}{6}$$,

(S2) $$P\left(A^{\prime} \cap B^{\prime}\right)=\frac{1}{18}$$

Then :

A. Both (S1) and (S2) are true
B. Both (S1) and (S2) are false
C. Only (S1) is true
D. Only (S2) is true

**Answer:** A

<details><summary>Solution</summary>

$$P(A/B) = {1 \over 7} \Rightarrow {{P(A \cap B)} \over {P(B)}} = {1 \over 7}$$

$$ \Rightarrow P(B) = {7 \over 9}$$

$$P(B/A) = {2 \over 5} \Rightarrow {{P(A \cap B)} \over {P(A)}} = {2 \over 5}$$

$$P(A) = {5 \over 2}\,.\,{1 \over 9} = {5 \over {18}}$$

$$S2:P(A' \cap B') = {1 \over {18}}$$

$$S1:$$ and $$P(A' \cup B) = {1 \over 9} + {6 \over 9} + {1 \over {18}} = {5 \over 6}.$$

</details>

---

### Q108. (JEE MAIN 2022 · medium)

Out of $$60 \%$$ female and $$40 \%$$ male candidates appearing in an exam, $$60 \%$$ candidates qualify it. The number of females qualifying the exam is twice the number of males qualifying it. A candidate is randomly chosen from the qualified candidates. The probability, that the chosen candidate is a female, is :

A. $$\frac{2}{3}$$
B. $$\frac{11}{16}$$
C. $$\frac{23}{32}$$
D. $$\frac{13}{16}$$

**Answer:** A

<details><summary>Solution</summary>

P (Female) $$ = {{60} \over {100}} = {3 \over 5}$$

P (Male) $$ = {2 \over 5}$$

P (Female/Qualified) $$ = {{40} \over {60}} = {2 \over 3}$$

P (Male/qualified) $$ = {{20} \over {60}} = {1 \over 3}$$

</details>

---

### Q109. (JEE MAIN 2022 · medium)

Let X have a binomial distribution B(n, p) such that the sum and the product of the mean and variance of X are 24 and 128 respectively. If $$P(X>n-3)=\frac{k}{2^{n}}$$, then k is equal to :

A. 528
B. 529
C. 629
D. 630

**Answer:** B

<details><summary>Solution</summary>

Mean $$ = np = 16$$

Variance $$ = npq = 8$$

$$ \Rightarrow q = p = {1 \over 2}$$ and $$n = 32$$

$$P(x > n - 3) = p(x = n - 2) + p(x = n - 1) + p(x = n)$$

$$ = \left( {{}^{32}{C_2} + {}^{32}{C_1} + {}^{32}{C_0}} \right)\,.\,{1 \over {{2^n}}}$$

$$ = {{529} \over {{2^n}}}$$

</details>

---

### Q110. (JEE MAIN 2022 · medium)

A six faced die is biased such that

$$3 \times \mathrm{P}($$a prime number$$)\,=6 \times \mathrm{P}($$a composite number$$)\,=2 \times \mathrm{P}(1)$$.

Let X be a random variable that counts the number of times one gets a perfect square on some throws of this die. If the die is thrown twice, then the mean of X is :

A. $$\frac{3}{11}$$
B. $$\frac{5}{11}$$
C. $$\frac{7}{11}$$
D. $$\frac{8}{11}$$

**Answer:** D

<details><summary>Solution</summary>

Let P(a prime number) = $$\alpha$$

P(a composite number) = $$\beta$$

and P(1) = $$\gamma$$

$$\because$$ $$3\alpha  = 6\beta  = 2\gamma  = k$$ (say)

and $$3\alpha  + 2\beta  + \gamma  = 1$$

$$ \Rightarrow k + {k \over 3} + {k \over 2} = 1 \Rightarrow k = {6 \over {11}}$$

Mean = np where n = 2

and p = probability of getting perfect square

$$ = P(1) + P(4) = {k \over 2} + {k \over 6} = {4 \over {11}}$$

So, mean $$ = 2\,.\,\left( {{4 \over {11}}} \right) = {8 \over {11}}$$

</details>

---

### Q111. (JEE MAIN 2022 · medium)

Let $$S$$ be the sample space of all five digit numbers. It $$p$$ is the probability that a randomly selected number from $$S$$, is a multiple of 7 but not divisible by 5 , then $$9 p$$ is equal to :

A. 1.0146
B. 1.2085
C. 1.0285
D. 1.1521

**Answer:** C

<details><summary>Solution</summary>

Among the 5 digit numbers,

First number divisible by 7 is 10003 and last is 99995.

$$\Rightarrow$$ Number of numbers divisible by 7.

$$ = {{99995 - 10003} \over 7} + 1$$

$$ = 12857$$

First number divisible by 35 is 10010 and last is 99995.

$$\Rightarrow$$ Number of numbers divisible by 35

$$ = {{99995 - 10010} \over {35}} + 1$$

$$ = 2572$$

Hence number of number divisible by 7 but not by 5

$$ = 12857 - 2572$$

$$ = 10285$$

$$9P. = {{10285} \over {90000}} \times 9$$

$$ = 1.0285$$

</details>

---

### Q112. (JEE MAIN 2022 · medium)

Let $$X$$ be a binomially distributed random variable with mean 4 and variance $$\frac{4}{3}$$. Then, $$54 \,P(X \leq 2)$$ is equal to :

A. $$\frac{73}{27}$$
B. $$\frac{146}{27}$$
C. $$\frac{146}{81}$$
D. $$\frac{126}{81}$$

**Answer:** B

<details><summary>Solution</summary>

Mean $$ = 4 = \mu  = np$$

Variance $$ = {\sigma ^2} = np(1 - P) = {4 \over 3}$$

$$4(1 - P) = {4 \over 3}$$

$$P = {2 \over 3}$$

$$n \times {2 \over 3} = 4$$

$$n = 6$$

$$P(X = k) = {}^n{C_k}\,{P^k}{(1 - P)^{n - k}}$$

$$P(X \le 2) = P(X = 0) + P(X = 1) + P(X = 2)$$

$$ = {}^6{C_0}{P^0}{(1 - P)^6} + {}^6{C_1}{P^1}{(1 - P)^5} + {}^6{C_2}{P^2}{(1 - P)^4}$$

$$ = {}^6{C_0}{\left( {{1 \over 3}} \right)^6} + {}^6{C_1}\left( {{2 \over 3}} \right){\left( {{1 \over 3}} \right)^5} + {}^6{C_2}{\left( {{2 \over 3}} \right)^2}{\left( {{1 \over 3}} \right)^4}$$

$$ = {\left( {{1 \over 3}} \right)^6}[1 + 12 + 60] = {{73} \over {{3^6}}}$$

$$54P\,(X \le 2) = {{73} \over {{3^6}}} \times 54 = {{146} \over {27}}$$

</details>

---

### Q113. (JEE MAIN 2022 · medium)

The mean and variance of a binomial distribution are $$\alpha$$ and $$\frac{\alpha}{3}$$ respectively. If $$\mathrm{P}(X=1)=\frac{4}{243}$$, then $$\mathrm{P}(X=4$$ or 5$$)$$ is equal to :

A. $$\frac{5}{9}$$
B. $$\frac{64}{81}$$
C. $$\frac{16}{27}$$
D. $$\frac{145}{243}$$

**Answer:** C

<details><summary>Solution</summary>

Given, mean $$ = np = \alpha $$.

and variance $$ = npq = {\alpha  \over 3}$$

$$ \Rightarrow q = {1 \over 3}$$ and $$p = {2 \over 3}$$

$$P(X = 1) = n.{p^1}.{q^{n - 1}} = {4 \over {243}}$$

$$ \Rightarrow n.{2 \over 3}.{\left( {{1 \over 3}} \right)^{n - 1}} = {4 \over {243}}$$

$$ \Rightarrow n = 6$$

$$P(X = 4\,\mathrm{or}\,5) = {}^6{C_4}\,.\,{\left( {{2 \over 3}} \right)^4}\,.\,{\left( {{1 \over 3}} \right)^2} + {}^6{C_5}\,.\,{\left( {{2 \over 5}} \right)^5}\,.\,{1 \over 3}$$

$$ = {{16} \over {27}}$$

</details>

---

### Q114. (JEE MAIN 2022 · medium)

Let $$\mathrm{E}_{1}, \mathrm{E}_{2}, \mathrm{E}_{3}$$ be three mutually exclusive events such that $$\mathrm{P}\left(\mathrm{E}_{1}\right)=\frac{2+3 \mathrm{p}}{6}, \mathrm{P}\left(\mathrm{E}_{2}\right)=\frac{2-\mathrm{p}}{8}$$ and $$\mathrm{P}\left(\mathrm{E}_{3}\right)=\frac{1-\mathrm{p}}{2}$$. If the maximum and minimum values of $$\mathrm{p}$$ are $$\mathrm{p}_{1}$$ and $$\mathrm{p}_{2}$$, then $$\left(\mathrm{p}_{1}+\mathrm{p}_{2}\right)$$ is equal to :

A. $$\frac{2}{3}$$
B. $$\frac{5}{3}$$
C. $$\frac{5}{4}$$
D. 1

**Answer:** B

<details><summary>Solution</summary>

$$0 \le {{2 + 3P} \over 6} \le 1 \Rightarrow P \in \left[ { - {2 \over 3},{4 \over 3}} \right]$$

$$0 \le {{2 - P} \over 8} \le 1 \Rightarrow P \in [ - 6,2]$$

$$0 \le {{1 - P} \over 2} \le 1 \Rightarrow P \in [ - 1,1]$$

$$0 $$0 $$P \in \left[ {{2 \over 3},{{26} \over 3}} \right]$$

Taking intersection of all

$$P \in \left[ {{2 \over 3},1} \right)$$

$${P_1} + {P_2} = {5 \over 3}$$

</details>

---

### Q115. (JEE MAIN 2022 · medium)

If $$A$$ and $$B$$ are two events such that $$P(A)=\frac{1}{3}, P(B)=\frac{1}{5}$$ and $$P(A \cup B)=\frac{1}{2}$$, then $$P\left(A \mid B^{\prime}\right)+P\left(B \mid A^{\prime}\right)$$ is equal to :

A. $$\frac{3}{4}$$
B. $$\frac{5}{8}$$
C. $$\frac{5}{4}$$
D. $$\frac{7}{8}$$

**Answer:** B

<details><summary>Solution</summary>

$$P(A) = {1 \over 3},\,P(B) = {1 \over 5}$$ and $$P\left( {A \cup B} \right) = {1 \over 2}$$

$$\therefore$$ $$P\left( {A \cap B} \right) = {1 \over 3} + {1 \over 5} - {1 \over 2} = {1 \over {30}}$$

![](https://app-content.cdn.examgoal.net/image/1l7buiqub/55e764a3-4414-4eff-841a-7ce0120a8c5f/1bed5420-25ff-11ed-9c74-c5a04899a045/file-1l7buiquc.png)

Now, $$P\left( {A|B'} \right) + P\left( {B|A'} \right) = {{P\left( {A \cap B'} \right)} \over {P\left( {B'} \right)}} + {{P\left( {B \cap A'} \right)} \over {P\left( {A'} \right)}}$$

$$ = {{{9 \over {30}}} \over {{4 \over 5}}} + {{{5 \over {30}}} \over {{2 \over 3}}} = {5 \over 8}$$

</details>

---

### Q116. (JEE MAIN 2022 · medium)

If the sum and the product of mean and variance of a binomial distribution are 24 and 128 respectively, then the probability of one or two successes is :

A. $$
\frac{33}{2^{32}}
$$
B. $$\frac{33}{2^{29}}$$
C. $$\frac{33}{2^{28}}$$
D. $$\frac{33}{2^{27}}$$

**Answer:** C

<details><summary>Solution</summary>

If $n$ is number of trails, $p$ is probability of success and $q$ is probability of unsuccess then,

$$
\begin{aligned}
& \text { Mean }=n p \text { and variance }=n p q \text {. } \\\\
& \text { Here }\\\\
&  n p+n p q=24 \quad \dots(i)\\\\
& n p . n p q=128 \quad \dots(ii)\\\\
&\text { and } q=1-p \quad \dots(iii)
\end{aligned}
$$

from eq. (i), (ii) and (iii) : $p=q=\frac{1}{2}$ and $n=32$.

$\therefore$ Required probability $=p(X=1)+p(X=2)$

$$
\begin{aligned}
& ={ }^{32} C_{1} \cdot\left(\frac{1}{2}\right)^{32}+{ }^{32} C_{2} \cdot\left(\frac{1}{2}\right)^{32} \\\\
& =\left(32+\frac{32 \times 31}{2}\right) \cdot \frac{1}{2^{32}} \\\\
& =\frac{33}{2^{28}}
\end{aligned}
$$

</details>

---

### Q117. (JEE MAIN 2022 · medium)

If the numbers appeared on the two throws of a fair six faced die are $$\alpha$$ and $$\beta$$, then the probability that $$x^{2}+\alpha x+\beta>0$$, for all $$x \in \mathbf{R}$$, is :

A. $$\frac{17}{36}$$
B. $$
\frac{4}{9}
$$
C. $$\frac{1}{2}$$
D. $$\frac{19}{36}$$

**Answer:** A

<details><summary>Solution</summary>

For $x^{2}+\alpha x+\beta>0 \forall x \in R$ to hold, we should have $\alpha^{2}-4 \beta<0$

If $\alpha=1, \beta$ can be 1, 2, 3, 4, 5, 6 i.e., 6 choices

If $\alpha=2, \beta$ can be 2, 3, 4, 5, 6 i.e., 5 choices

If $\alpha=3, \beta$ can be $3,4,5,6$ i.e., 4 choices

If $\alpha=4, \beta$ can be 5 or 6 i.e., 2 choices

If $\alpha=6$, No possible value for $\beta$ i.e., 0 choices

Hence total favourable outcomes

$$
\begin{aligned}
&=6+5+4+2+0+0 \\\\
&=17
\end{aligned}
$$

Total possible choices for $\alpha$ and $\beta=6 \times 6=36$

Required probability $=\frac{17}{36}$

</details>

---

### Q118. (JEE MAIN 2022 · easy)

If a random variable X follows the Binomial distribution B(5, p) such that P(X = 0) = P(X = 1), then $${{P(X = 2)} \over {P(X = 3)}}$$ is equal to :

A. 1
B. 10
C. 25
D. 5

**Answer:** D

<details><summary>Solution</summary>

Given,

$$n = 5$$

and $$P(X = 0) = P(X = 1)$$

We know, $$p(x = r) = {}^n{C_r}\,.\,{p^r}\,.\,{q^{n - r}}$$

where $$p + q = 1$$

$$\therefore$$ $$P(X = 0) = P(X = 1)$$

$$ \Rightarrow {}^5{C_0}\,.\,{p^0}\,.\,{q^5} = {}^5{C_1}\,.\,{p^1}\,.\,{q^4}$$

$$ \Rightarrow 1\,.\,1\,.\,{(1 - p)^5} = 5\,.\,p\,.\,{(1 - p)^4}$$

$$ \Rightarrow 1 - p = 5p$$

$$ \Rightarrow 6p = 1$$

$$ \Rightarrow p = {1 \over 6}$$

$$\therefore$$ $$q = 1 - p = 1 - {1 \over 6} = {5 \over 6}$$

Now, $${{P(X = 2)} \over {P(X = 3)}} = {{{}^5{C_2}\,.\,{p^2}\,.\,{q^3}} \over {{}^5{C_3}\,.\,{p^3}\,.\,{q^2}}}$$

$$ = {{10\,.\,q} \over {10\,.\,p}}$$

$$ = {5 \over 6} \times {6 \over 1}$$

$$ = 5$$

</details>

---

### Q119. (JEE MAIN 2022 · easy)

The probability that a relation R from {x, y} to {x, y} is both symmetric and transitive, is equal to :

A. $${5 \over {16}}$$
B. $${9 \over {16}}$$
C. $${11 \over {16}}$$
D. $${13 \over {16}}$$

**Answer:** A

<details><summary>Solution</summary>

Total number of relations $=2^{2^{2}}=2^{4}=16$

Relations that are symmetric as well as transitive are

$\phi,\{(x, x)\},\{(y, y)\},\{(x, x),(x, y),(y, y),(y, x)\},\{(x, x),(y, y)\}$

$\therefore \quad$ favourable cases $=5$

$\therefore \quad P_{r}=\frac{5}{16}$

</details>

---

### Q120. (JEE MAIN 2022 · medium)

The probability that a randomly chosen 2 $$\times$$ 2 matrix with all the entries from the set of first 10 primes, is singular, is equal to :

A. $${{133} \over {{{10}^4}}}$$
B. $${{18} \over {{{10}^3}}}$$
C. $${{19} \over {{{10}^3}}}$$
D. $${{271} \over {{{10}^4}}}$$

**Answer:** C

<details><summary>Solution</summary>

First 10 prime numbers are

={2, 3, 5, 7, 11, 13, 17, 19, 23, 29}

Let A is a 2 $$\times$$ 2 matrix,

$$A = \left[ {\matrix{
   a & b  \cr 
   c & d  \cr 

 } } \right]$$

Given that matrix A is singular.

$$\therefore$$ | A | = 0

$$ \Rightarrow \left| {\matrix{
   a & b  \cr 
   c & d  \cr 

 } } \right| = 0$$

$$ \Rightarrow ad = bc$$

Case I :

ad = bc condition satisfy when a = b = c = d.

For ex when a = 2, b = 2, c = 2, d = 2, then ad = bc satisfy.

Now there are 10 prime numbers.

We can choose any one of the 10 prime number in $${}^{10}C_{1}$$ = 10 ways and put them in the four positions of the matrix and matrix will be singular.

$$\therefore$$ In this case, total favorable case = 10

Case 2 :

ad = bc condition satisfies when

(1)

a = 2, d - 3 then

(a) b = 2, c = 3

(b) b = 3, c = 2

or

a = 3, d = 2 then

(a) b = 2, c = 3

(b) b = 3, c = 2

So you can see for two different prime number for a and d there are 4 possible value of b and c which satisfy ad = bc condition.

Two different values of a and d can be chosen from 10 prime numbers = $${}^{10}C_{2}$$ ways

And for each combination of a and d there are 4 possible values of b and c.

$$\therefore$$ Total possible values = $${}^{10}C_{2}$$ $$\times$$ 4

From case I and case II total possible values of 10 prime numbers which satisfy ad = bc condition

= 10 + $${}^{10}C_{2}$$ $$\times$$ 4

For sample space,

Number of ways to fill element a of matrix A = chose any prime number among 10 available prime number = $${}^{10}C_{1}$$ ways

Similarly,

For element b of matrix A = $${}^{10}C_{1}$$ ways

For element c of matrix A = $${}^{10}C_{1}$$ ways

For element d of matrix A = $${}^{10}C_{1}$$ ways

$$\therefore$$ Sample space = $${}^{10}C_{1}$$ $$\times$$ $${}^{10}C_{1}$$ $$\times$$ $${}^{10}C_{1}$$ $$\times$$ $${}^{10}C_{1}$$ = 10^{4}

$$\therefore$$ Probability $$ = {{10 + {{}^{10}C_{2}} \times 4} \over {{{10}^4}}}$$

$$ = {{10 + 180} \over {{{10}^4}}}$$

$$ = {{190} \over {{{10}^4}}}$$

$$ = {{19} \over {{{10}^3}}}$$

</details>

---

### Q121. (JEE MAIN 2022 · medium)

The probability that a randomly chosen one-one function from the set {a, b, c, d} to the set {1, 2, 3, 4, 5} satisfies f(a) + 2f(b) $$-$$ f(c) = f(d) is :

A. $${1 \over {24}}$$
B. $${1 \over {40}}$$
C. $${1 \over {30}}$$
D. $${1 \over {20}}$$

**Answer:** D

<details><summary>Solution</summary>

Number of one-one function from $\{a, b, c, d\}$ to set $\{1,2,3,4,5\}$ is ${ }^{5} P_{4}=120 n(s)$.

The required possible set of value (f(a), $f(b), f(c), f(d))$ such that $f(a)+2 f(b)-f(c)=f(d)$ are $(5,3,2,1),(5,1,2,3),(4,1,3,5),(3,1,4,5)$, $(5,4,3,2)$ and $(3,4,5,2)$

$\therefore n(E)=6$

$\therefore $ Required probability $=\frac{n(E)}{n(S)}=\frac{6}{120}=\frac{1}{20}$

</details>

---

### Q122. (JEE MAIN 2022 · medium)

The probability, that in a randomly selected 3-digit number at least two digits are odd, is :

A. $${{19} \over {36}}$$
B. $${{15} \over {36}}$$
C. $${{13} \over {36}}$$
D. $${{23} \over {36}}$$

**Answer:** A

<details><summary>Solution</summary>

At least two digits are odd = exactly two digits are odd + exactly there 3 digits
are odd 

For exactly three digits are odd 

![](https://app-content.cdn.examgoal.net/image/1lc8eefiq/e8de7882-e991-47ff-999d-2ea9ce2e3c3f/ccd33f20-8716-11ed-92bb-e57e64e1a06d/file-1lc8eefir.png)

For exactly two digits odd :

If 0 is used then $: 2 \times 5 \times 5=50$

If 0 is not used then : ${ }^3 \mathrm{C}_1 \times 4 \times 5 \times 5=300$

Required Probability $=\frac{475}{900}=\frac{19}{36}$

</details>

---

### Q123. (JEE MAIN 2022 · medium)

If a point A(x, y) lies in the region bounded by the y-axis, straight lines 2y + x = 6 and 5x $$-$$ 6y = 30, then the probability that y < 1 is :

A. $${1 \over 6}$$
B. $${5 \over 6}$$
C. $${2 \over 3}$$
D. $${6 \over 7}$$

**Answer:** B

<details><summary>Solution</summary>

The required probability

![](https://app-content.cdn.examgoal.net/image/1l5p7g5yy/9381a58a-1f21-4b26-abca-dc94a3e72b11/6c8ce9a0-05bf-11ed-8617-d71e6444d1a0/file-1l5p7g5yz.png)

$$ = {\text{Area of  Region PQCAP} \over \text{Area of Region ABCA}}$$

$$ = {{{1 \over 2} \times 8 \times 6 - {1 \over 2} \times 2 \times 4} \over {{1 \over 2} \times 8 \times 6}}$$

$$ = {5 \over 6}$$

</details>

---

### Q124. (JEE MAIN 2022 · medium)

Five numbers $${x_1},{x_2},{x_3},{x_4},{x_5}$$ are randomly selected from the numbers 1, 2, 3, ......., 18 and are arranged in the increasing order $$({x_1} < {x_2} < {x_3} < {x_4} < {x_5})$$. The probability that $${x_2} = 7$$ and $${x_4} = 11$$ is :

A. $${1 \over {136}}$$
B. $${1 \over {72}}$$
C. $${1 \over {68}}$$
D. $${1 \over {34}}$$

**Answer:** C

<details><summary>Solution</summary>

No. of ways to select and arrange $\mathrm{x}_1, \mathrm{x}_2, \mathrm{x}_3, \mathrm{x}_4, \mathrm{x}_5$ from $1,2,3$.......18

$$
\begin{aligned}
& \mathrm{n}(\mathrm{s})={ }^{18} \mathrm{C}_5 \\\\
& \begin{array}{lllll}
x_1 & \underset{7}{\left(x_2\right)} & x_3 & \underset{11}{\left(x_4\right)} & x_5
\end{array} \\\\
& \mathrm{n}(\mathrm{E})={ }^6 \mathrm{C}_1 \times{ }^3 \mathrm{C}_1 \times{ }^7 \mathrm{C}_1 \\\\
& P(E)=\frac{6 \times 3 \times 7}{{ }^{18} C_5} \\\\
& \frac{1}{17 \times 4}=\frac{1}{68} \\\\
\end{aligned}
$$

</details>

---

### Q125. (JEE MAIN 2022 · medium)

Let X be a random variable having binomial distribution B(7, p). If P(X = 3) = 5P(x = 4), then the sum of the mean and the variance of X is :

A. $${105 \over {16}}$$
B. $${7\over {16}}$$
C. $${77\over {36}}$$
D. $${49\over {16}}$$

**Answer:** C

<details><summary>Solution</summary>

Given P(X = 3) = 5P(X = 4) and n = 7

$$ \Rightarrow {}^7{C_3}{p^3}{q^4} = 5\,.\, \Rightarrow {}^7{C_4}{p^4}{q^3}$$

$$ \Rightarrow q = 5p$$ and also $$p + q = 1$$

$$ \Rightarrow p = {1 \over 6}$$ and $$q = {5 \over 6}$$

Mean $$ = {7 \over 6}$$ and variance $$ = {{35} \over {36}}$$

Mean + Variance $$ = {7 \over 6} + {{35} \over {36}} = {{77} \over {36}}$$

</details>

---

### Q126. (JEE MAIN 2022 · medium)

Let a biased coin be tossed 5 times. If the probability of getting 4 heads is equal to the probability of getting 5 heads, then the probability of getting atmost two heads is :

A. $${{275} \over {{6^5}}}$$
B. $${{36} \over {{5^4}}}$$
C. $${{181} \over {{5^5}}}$$
D. $${{46} \over {{6^4}}}$$

**Answer:** D

<details><summary>Solution</summary>

Coin is tossed 5 times, so n = 5

Let, p = probability of getting heads

q = probability of getting tails.

$$\therefore$$ p + q = 1 ...... (1)

$$\therefore$$ Probability of getting 4 heads

= ^{5}C_{4} . p^{4} . q

And probability of getting 5 heads

= ^{5}C_{5} . p^{5}

Given, ^{5}C_{4} . p^{4} . q = ^{5}C_{5} . p^{5}

$$\Rightarrow$$ 5q = p ....... (2)

From equation (1) and (2), we get,

5q + q = 1

$$\Rightarrow$$ 6q = 1

$$\Rightarrow$$ q = $${1 \over 6}$$

$$\therefore$$ p = 1 $$-$$ $${1 \over 6}$$ = $${5 \over 6}$$

Now, probability of getting atmost two heads

= p (x = 0) + p (x = 1) + p (x = 2)

p (x = 0) = Getting zero head in 5 trials

= ^{5}C_{0} . p^{0} . q^{5}

p (x = 1) = Getting one head in 5 trials

= ^{5}C_{1} . p^{1} . q^{4}

p (x = 2) = Getting two heads in 5 trials

= ^{5}C_{2} . p^{2} . q^{3}

= ^{5}C_{0} . q^{5} + ^{5}C_{1} . pq^{4} + ^{5}C_{2} . p^{2}q^{3}

$$ = {\left( {{1 \over 6}} \right)^5} + 5\,.\,{5 \over 6}\,.\,{\left( {{1 \over 6}} \right)^4} + 10\,.\,{\left( {{5 \over 6}} \right)^2}\,.\,{\left( {{1 \over 6}} \right)^3}$$

$$ = {{1 + 25 + 250} \over {{6^5}}} = {{276} \over {{6^5}}}$$ = $${{46} \over {{6^4}}}$$

</details>

---

### Q127. (JEE MAIN 2022 · medium)

A biased die is marked with numbers 2, 4, 8, 16, 32, 32 on its faces and the probability of getting a face with mark n is $${1 \over n}$$. If the die is thrown thrice, then the probability, that the sum of the numbers obtained is 48, is :

A. $${7 \over {{2^{11}}}}$$
B. $${7 \over {{2^{12}}}}$$
C. $${3 \over {{2^{10}}}}$$
D. $${{13} \over {{2^{12}}}}$$

**Answer:** D

<details><summary>Solution</summary>

There are only two ways to get sum 48, which are (32, 8, 8) and (16, 16, 16)

So, required probability

$$ = 3\left( {{2 \over {32}}\,.\,{1 \over 8}\,.\,{1 \over 8}} \right) + \left( {{1 \over {16}}\,.\,{1 \over {16}}\,.\,{1 \over {16}}} \right)$$

$$ = {3 \over {{2^{10}}}} + {1 \over {{2^{12}}}}$$

$$ = {{13} \over {{2^{12}}}}$$

</details>

---

### Q128. (JEE MAIN 2022 · medium)

Let E_{1} and E_{2} be two events such that the conditional probabilities $$P({E_1}|{E_2}) = {1 \over 2}$$, $$P({E_2}|{E_1}) = {3 \over 4}$$ and $$P({E_1} \cap {E_2}) = {1 \over 8}$$. Then :

A. $$P({E_1} \cap {E_2}) = P({E_1})\,.\,P({E_2})$$
B. $$P(E{'_1} \cap E{'_2}) = P(E{'_1})\,.\,P(E{_2})$$
C. $$P({E_1} \cap E{'_2}) = P({E_1})\,.\,P({E_2})$$
D. $$P(E{'_1} \cap {E_2}) = P({E_1})\,.\,P({E_2})$$

**Answer:** C

<details><summary>Solution</summary>

$$P\left( {{{{E_1}} \over {{E_2}}}} \right) = {1 \over 2} \Rightarrow {{P({E_1} \cap {E_2})} \over {P({E_2})}} = {1 \over 2}$$

$$P\left( {{{{E_2}} \over {{E_1}}}} \right) = {3 \over 4} \Rightarrow {{P({E_2} \cap {E_1})} \over {P({E_1})}} = {3 \over 4}$$

$$P({E_1} \cap {E_2}) = {1 \over 8}$$

$$P({E_2}) = {1 \over 4},\,P({E_1}) = {1 \over 6}$$

(A) $$P({E_1} \cap {E_2}) = {1 \over 8}$$ and $$P({E_1})\,.\,P({E_2}) = {1 \over {24}}$$

$$ \Rightarrow P({E_1} \cap {E_2}) \ne P({E_1})\,.\,P({E_2})$$

(B) $$P(E{'_1} \cap E{'_2}) = 1 - P({E_1} \cup {E_2})$$

$$ = 1 - \left[ {{1 \over 4} + {1 \over 6} - {1 \over 8}} \right] = {{17} \over {24}}$$

$$P(E{'_1}) = {3 \over 4} \Rightarrow P(E{'_1})P({E_2}) = {3 \over {24}}$$

$$ \Rightarrow P(E{'_1} \cap E{'_2}) \ne P(E{'_1})\,.\,P({E_2})$$

(C) $$P({E_1} \cap E{'_2}) = P({E_1}) - P({E_1} \cap {E_2})$$

$$ = {1 \over 6} - {1 \over 8} = {1 \over {24}}$$

$$P({E_1})\,.\,P({E_2}) = {1 \over {24}}$$

$$ \Rightarrow P({E_1} \cap E{'_2}) = P({E_1})\,.\,P({E_2})$$

(D) $$P(E{'_1} \cap {E_2}) = P({E_2}) - P({E_1} \cap {E_2})$$

$$ = {1 \over 4} - {1 \over 8} = {1 \over 8}$$

$$P({E_1})P({E_2}) = {1 \over {24}}$$

$$ \Rightarrow P(E{'_1} \cap {E_2}) \ne P({E_1})\,.\,P({E_2})$$

</details>

---

### Q129. (JEE MAIN 2022 · easy)

A random variable X has the following probability distribution :

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-c3ow{border-color:inherit;text-align:center;vertical-align:top}

  
    X
    0
    1
    2
    3
    4
  

  
    P(X)
    k
    2k
    4k
    6k
    8k
  

The value of P(1 < X < 4 | X $$\le$$ 2) is equal to :

A. $${4 \over 7}$$
B. $${2 \over 3}$$
C. $${3 \over 7}$$
D. $${4 \over 5}$$

**Answer:** A

<details><summary>Solution</summary>

$$\because$$ x is a random variable

$$\therefore$$ $$k + 2k + 4k + 6k + 8k = 1$$

$$\therefore$$ $$k = {1 \over {21}}$$

Now, $$P(1 < x < 4\,|\,x \le 2) = {{4k} \over {7k}} = {4 \over 7}$$

</details>

---

### Q130. (JEE MAIN 2022 · medium)

Bag A contains 2 white, 1 black and 3 red balls and bag B contains 3 black, 2 red and n white balls. One bag is chosen at random and 2 balls drawn from it at random, are found to be 1 red and 1 black. If the probability that both balls come from Bag A is $${6 \over {11}}$$, then n is equal to __________.

A. 13
B. 6
C. 4
D. 3

**Answer:** C

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l8la6rik/8b350f4d-948a-4095-a004-5c8116776062/a60740c0-3efb-11ed-8e30-11b9f1cb84fb/file-1l8la6ril.png)
$$
\begin{aligned}
&P(1 R \text { and } 1 B)=P(A) \cdot P\left(\frac{1 R 1 B}{A}\right)+P(B) \cdot P\left(\frac{1 R 1 B}{B}\right) \\\\
&=\frac{1}{2} \cdot \frac{{ }^{3} C_{1} \cdot{ }^{1} C_{1}}{{ }^{6} C_{2}}+\frac{1}{2} \cdot \frac{{ }^{2} C_{1} \cdot{ }^{3} C_{1}}{{ }^{n+5} C_{2}} \\\\
&P\left(\frac{1 R 1 B}{A}\right)=\frac{\frac{1}{2} \cdot \frac{3}{15}}{\frac{1}{2} \cdot \frac{3}{15}+\frac{1}{2} \cdot \frac{6 \cdot 2}{(n+5)(n+4)}}=\frac{6}{11} \\\\
&\Rightarrow \frac{\frac{1}{10}}{\frac{1}{10}+\frac{6}{(n+5)(n+4)}}=\frac{6}{11}
\end{aligned}
$$

$$
\begin{aligned}
&\Rightarrow \frac{11}{10}=\frac{6}{10}+\frac{36}{(n+5)(n+4)} \\\\
&\Rightarrow \frac{5}{10 \times 36}=\frac{1}{(n+5)(n+4)} \\\\
&\Rightarrow n^{2}+9 n-52=0 \\\\
&\Rightarrow n=4 \text { is only possible value }
\end{aligned}
$$

</details>

---

### Q131. (JEE MAIN 2022 · medium)

If a random variable X follows the Binomial distribution B(33, p) such that 

$$3P(X = 0) = P(X = 1)$$, then the value of $${{P(X = 15)} \over {P(X = 18)}} - {{P(X = 16)} \over {P(X = 17)}}$$ is equal to :

A. 1320
B. 1088
C. $${{120} \over {1331}}$$
D. $${{1088} \over {1089}}$$

**Answer:** A

<details><summary>Solution</summary>

$3 P(X=0)=P(X=1)$

$$
\begin{aligned}
&3 \cdot{ }^{n} C_{0} P^{0}(1-P)^{n}={ }^{n} C_{1} P^{1}(1-P)^{n-1} \\\\
&\frac{3}{n}=\frac{P}{1-P} \Rightarrow \frac{1}{11}=\frac{P}{1-P} \\\\
&\Rightarrow 1-P=11 P \\\\
&\Rightarrow P=\frac{1}{12}
\end{aligned}
$$

$$
\frac{P(X=15)}{P(X=18)}-\frac{P(X=16)}{P(X=17)}
$$

$$
\begin{aligned}
&\Rightarrow \frac{{ }^{33} C_{15} P^{15}(1-P)^{18}}{{ }^{33} C_{18} P^{18}(1-P)^{15}}-\frac{{ }^{33} C_{16} P^{16}(1-P)^{17}}{{ }^{33} C_{17} P^{17}(1-P)^{16}} \\\\
&\Rightarrow\left(\frac{1-P}{P}\right)^{3}-\left(\frac{1-P}{P}\right) \\\\
&\Rightarrow \quad 11^{3}-11=1320
\end{aligned}
$$

</details>

---

### Q132. (JEE MAIN 2022 · medium)

The sum and product of the mean and variance of a binomial distribution are 82.5 and 1350 respectively. Then the number of trials in the binomial distribution is ____________.


**Answer:** 96

<details><summary>Solution</summary>

Let two roots of a quadratic equation are mean = np and variance = npq.

Given $n p+n p q=82.5$

and $n p(n p q)=1350$

$$ \therefore $$ Quadratic equation is 

$ x^{2}-82.5 x+1350=0$

$\Rightarrow x^{2}-22.5 x-60 x+1350=0$

$\Rightarrow x-(x-22.5)-60(x-22.5)=0$

Mean $=60$ and Variance $=22.5$

$$
n p=60, n p q=22.5
$$

$$
\Rightarrow q=\frac{9}{24}=\frac{3}{8}, p=\frac{5}{8}
$$

$$
\therefore \quad n \frac{5}{8}=60 \quad \Rightarrow n=96
$$

</details>

---

### Q133. (JEE MAIN 2022 · easy)

A bag contains 4 white and 6 black balls. Three balls are drawn at random from the bag. Let $$\mathrm{X}$$ be the number of white balls, among the drawn balls. If $$\sigma^{2}$$ is the variance of $$\mathrm{X}$$, then $$100 \sigma^{2}$$ is equal to ________.


**Answer:** 57

<details><summary>Solution</summary>

$$X = $$ Number of white ball drawn

$$P(X = 0) = {{{}^6{C_3}} \over {{}^{10}{C_3}}} = {1 \over 6}$$

$$P(X = 1) = {{{}^6{C_2} \times {}^4{C_1}} \over {{}^{10}{C_3}}} = {1 \over 2},$$

$$P(X = 2) = {{{}^6{C_1} \times {}^4{C_2}} \over {{}^{10}{C_3}}} = {3 \over {10}}$$

and $$P(X = 3) = {{{}^6{C_0} \times {}^4{C_3}} \over {{}^{10}{C_3}}} = {1 \over {30}}$$

Variance $$ = {\sigma ^2} = \sum {{P_i}X_i^2 - {{\left( {\sum {{P_i}{X_i}} } \right)}^2}} $$

$${\sigma ^2} = {1 \over 2} + {{12} \over {10}} + {3 \over {10}} - {\left( {{1 \over 2} + {6 \over {10}} + {1 \over {10}}} \right)^2}$$

$$ = {{56} \over {100}}$$

$$100{\sigma ^2} = 56.$$

</details>

---

### Q134. (JEE MAIN 2022 · medium)

The probability distribution of X is :

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-baqh{text-align:center;vertical-align:top}

  
    X
    0
    1
    2
    3
  

  
    P(X)
    $${{1 - d} \over 4}$$
    $${{1 + 2d} \over 4}$$
    $${{1 - 4d} \over 4}$$
    $${{1 + 3d} \over 4}$$
  

For the minimum possible value of d, sixty times the mean of X is equal to _______________.


**Answer:** 75

<details><summary>Solution</summary>

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-baqh{text-align:center;vertical-align:top}

  
    X
    0
    1
    2
    3
  

  
    $$P(x)$$
    $${{1 - d} \over 4}$$
    $${{1 + 2d} \over 4}$$
    $${{1 - 4d} \over 4}$$
    $${{1 + 3d} \over 4}$$
  

We know, $$0 \le P(x) \le 1$$

$$\therefore$$ $$0 \le {{1 - d} \over 4} \le 1$$

$$ \Rightarrow 0 \le 1 - d \le 4$$

$$ \Rightarrow  - 1 \le  - d \le 3$$

$$ \Rightarrow 1 \ge d \ge  - 3$$

Also,

$$0 \le {{1 + 2d} \over 4} \le 1$$

$$ \Rightarrow 0 \le 1 + 2d \le 4$$

$$ \Rightarrow  - 1 \le 2d \le 3$$

$$ \Rightarrow  - {1 \over 2} \le d \le {3 \over 2}$$

Also,

$$0 \le {{1 - 4d} \over 4} \le 1$$

$$ \Rightarrow 0 \le 1 - 4d \le 4$$

$$ \Rightarrow  - 1 \le  - 4d \le 3$$

$$ \Rightarrow 1 \ge 4d \ge  - 3$$

$$ \Rightarrow {1 \over 4} \ge d \ge  - {3 \over 4}$$

And,

$$0 \le {{1 + 3d} \over 4} \le 1$$

$$ \Rightarrow 0 \le 1 + 3d \le 4$$

$$ \Rightarrow  - 1 \le 3d \le 3$$

$$ \Rightarrow  - {1 \over 3} \le d \le 1$$

![](https://app-content.cdn.examgoal.net/image/1l6dn1sg2/70ac6607-e35b-496d-816f-33268be95f9a/3e6d8930-132f-11ed-941a-4dd6502f33e3/file-1l6dn1sg3.png)

Common range is $$ =  - {1 \over 3}$$ to $${1 \over 4}$$

$$\therefore$$ $$d\, \in \left[ { - {1 \over 3},{1 \over 4}} \right]$$

$$\therefore$$ Minimum value of $$d =  - {1 \over 3}$$

We know, mean

$$E(x) = \sum {x\,.\,P(x)} $$

$$ = 0 \times {{1 - d} \over 4} + 1 \times {{1 + 2d} \over 4} + 2 \times {{1 - 4d} \over 4} + 3 \times {{1 + 3d} \over 4}$$

$$ = {{1 + 2d + 2 - 8d + 3 + 9d} \over 4}$$

$$ = {{6 + 3d} \over 4}$$

For $$d =  - {1 \over 3}$$, $$E(x) = {{6 + 3 \times  - {1 \over 3}} \over 4} = {5 \over 4}$$

$$\therefore$$ $$60E(x) = 60 \times {5 \over 4} = 75$$

</details>

---

### Q135. (JEE MAIN 2022 · medium)

Let S = {E_{1}, E_{2}, ........., E_{8}} be a sample space of a random experiment such that $$P({E_n}) = {n \over {36}}$$ for every n = 1, 2, ........, 8. Then the number of elements in the set $$\left\{ {A \subseteq S:P(A) \ge {4 \over 5}} \right\}$$ is ___________.


**Answer:** 19

<details><summary>Solution</summary>

Here $$P({E_n}) = {n \over {36}}$$ for n = 1, 2, 3, ......, 8

Here $$P(A) = {{Any\,possible\,sum\,of\,(1,2,3,\,...,\,8)( = a\,say)} \over {36}}$$

$$\because$$ $${a \over {36}} \ge {4 \over 5}$$

$$\therefore$$ $$a \ge 29$$

If one of the number from {1, 2, ......, 8} is left then total $$a \ge 29$$ by 3 ways.

Similarly by leaving terms more 2 or 3 we get 16 more combinations.

$$\therefore$$ Total number of different set A possible is 16 + 3 = 19

</details>

---

### Q136. (JEE MAIN 2022 · hard)

If the probability that a randomly chosen 6-digit number formed by using digits 1 and 8 only is a multiple of 21 is p, then 96 p is equal to _______________.


**Answer:** 33

<details><summary>Solution</summary>

Total number of numbers from given

Condition = n(s) = 2^{6}.

Every required number is of the form

A = 7 . (10^{a_{1}} + 10^{a_{2}} + 10^{a_{3}} + .......) + 111111

Here 111111 is always divisible by 21.

$$\therefore$$ If A is divisible by 21 then

10^{a_{1}} + 10^{a_{2}} + 10^{a_{3}} + ....... must be divisible by 3.

For this we have ^{6}C_{0} + ^{6}C_{3} + ^{6}C_{6} cases are there

$$\therefore$$ n(E) = ^{6}C_{0} + ^{6}C_{3} + ^{6}C_{6} = 22

$$\therefore$$ Required probability = $${{22} \over {{2^6}}} = p$$

$$\therefore$$ $${{11} \over {32}} = p$$

$$\therefore$$ $$96p = 33$$

</details>

---

### Q137. (JEE MAIN 2022 · medium)

In an examination, there are 10 true-false type questions. Out of 10, a student can guess the answer of 4 questions correctly with probability $${3 \over 4}$$ and the remaining 6 questions correctly with probability $${1 \over 4}$$. If the probability that the student guesses the answers of exactly 8 questions correctly out of 10 is $${{{{27}k}} \over {{4^{10}}}}$$, then k is equal to ___________.


**Answer:** 479

<details><summary>Solution</summary>

Student guesses only two wrong. So there are three possibilities.

(i) Student guesses both wrong from 1^{st} section

(ii) Student guesses both wrong from 2^{nd} section

(iii) Student guesses two wrong one from each section

Required probabilities

$$ = {}^4{C_2}{\left( {{3 \over 4}} \right)^2}{\left( {{1 \over 4}} \right)^2}{\left( {{1 \over 6}} \right)^6} + {}^6{C_2}{\left( {{3 \over 4}} \right)^2}{\left( {{1 \over 4}} \right)^4}{\left( {{3 \over 4}} \right)^4} + {}^4{C_1}\,.\,{}^6{C_1}\left( {{3 \over 4}} \right)\left( {{1 \over 4}} \right){\left( {{3 \over 4}} \right)^3}{\left( {{1 \over 4}} \right)^5}$$

$$ = {1 \over {{4^{10}}}}\left[ {6 \times 9 + 15 \times {9^4} + 24 \times {9^2}} \right]$$

$$ = {{27} \over {{4^{10}}}}\left[ {2 + 27 \times 15 + 72} \right]$$

$$ = {{27 \times 479} \over {{4^{10}}}}$$

</details>

---

### Q138. (JEE ADVANCED 2022 · medium)

Suppose that

Box-I contains 8 red, 3 blue and 5 green balls, 

Box-II contains 24 red, 9 blue and 15 green balls,

 Box-III contains 1 blue, 12 green and 3 yellow balls, 

Box-IV contains 10 green, 16 orange and 6 white balls.

A ball is chosen randomly from Box-I; call this ball $b$. If $b$ is red then a ball is chosen randomly from Box-II, if $b$ is blue then a ball is chosen randomly from Box-III, and if $b$ is green then a ball is chosen randomly from Box-IV. The conditional probability of the event 'one of the chosen balls is white' given that the event 'at least one of the chosen balls is green' has happened, is equal to

A. $\frac{15}{256}$
B. $\frac{3}{16}$
C. $\frac{5}{52}$
D. $\frac{1}{8}$

**Answer:** C

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1lf7eal5l/f663bc89-971f-46fb-a721-e6e69f397a52/3f6da180-c1ee-11ed-95f7-c39ec72dbbcf/file-1lf7eal5m.png)

A (one of the chosen ball is white)

B (at least one of the chosen ball is green)

$$
\begin{aligned}
P\left(\frac{A}{B}\right) & =\frac{P(A \cap B)}{P(B)} \\\\
& =\frac{\frac{5}{16} \times \frac{6}{32}}{\frac{5}{16} \times 1+\frac{8}{16} \times \frac{15}{48}+\frac{3}{16} \times \frac{12}{16}} \\\\
& =\frac{15}{156}=\frac{5}{52}
\end{aligned}
$$

</details>

---

### Q139. (JEE ADVANCED 2022 · hard)

Two players, $$P_{1}$$ and $$P_{2}$$, play a game against each other. In every round of the game, each player rolls a fair die once, where the six faces of the die have six distinct numbers. Let $$x$$ and $$y$$ denote the readings on the die rolled by $$P_{1}$$ and $$P_{2}$$, respectively. If $$x>y$$, then $$P_{1}$$ scores 5 points and $$P_{2}$$ scores 0 point. If $$x=y$$, then each player scores 2 points. If $$x 
.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-amwm{font-weight:bold;text-align:center;vertical-align:top}
.tg .tg-0lax{text-align:left;vertical-align:top}

  
    List-I
    List-II
  

  
    (I) Probability of $$\left(X_{2} \geq Y_{2}\right)$$ is
    (P) $$\frac{3}{8}$$
  
  
    (II) Probability of $$\left(X_{2}>Y_{2}\right)$$ is
    (Q) $$\frac{11}{16}$$
  
  
    (III) Probability of $$\left(X_{3}=Y_{3}\right)$$ is
    (R) $$\frac{5}{16}$$
  
  
    (IV) Probability of $$\left(X_{3}>Y_{3}\right)$$ is
    (S) $$\frac{355}{864}$$
  
  
    
    (T) $$\frac{77}{432}$$
  

The correct option is:

A. (I) $$\rightarrow$$ (Q); (II) $$\rightarrow$$ (R); (III) $$\rightarrow$$ (T); (IV) $$\rightarrow(S)$$
B. (I) $$\rightarrow$$ (Q); (II) $$\rightarrow$$ (R); (III) $$\rightarrow$$ (T); (IV) $$\rightarrow$$ (T)
C. (I) $$\rightarrow$$ (P); (II) $$\rightarrow$$ (R); (III) $$\rightarrow(\mathrm{Q}) ;(\mathrm{IV}) \rightarrow(\mathrm{S})$$
D. (I) $$\rightarrow$$ (P); (II) $$\rightarrow$$ (R); (III) $$\rightarrow$$ (Q); (IV) $$\rightarrow$$ (T)

**Answer:** A

<details><summary>Solution</summary>

Given, 

$$
\begin{aligned}
& P(\text { draw in } 1 \text { round })=\frac{6}{36}=\frac{1}{6} \\\\
& P(\text { win in } 1 \text { round })=\frac{1}{2}\left(1-\frac{1}{6}\right)=\frac{5}{12} \\\\
& P(\text { loss in } 1 \text { round })=\frac{5}{12}
\end{aligned}
$$

Now finding the probability of all we get.

$$
\begin{aligned}
& \mathrm{P}\left(\mathrm{X}_2>\mathrm{Y}_2\right)=\mathrm{P}(10,0)+\mathrm{P}(7,2) \\\\
& =\frac{5}{12} \times \frac{5}{12}+\frac{5}{12} \times \frac{1}{6} \times 2 \\\\
& =\frac{45}{144}=\frac{5}{16} \rightarrow \mathrm{R} \\\\
& \mathrm{P}\left(\mathrm{X}_2=\mathrm{Y}_2\right)=\mathrm{P}(5,5)+\mathrm{P}(4,4) \\\\
& =\frac{5}{12} \times \frac{5}{12} \times 2+\frac{1}{6} \times \frac{1}{6} \\\\
& =\frac{25+2}{72}=\frac{3}{8} \\\\
& \mathrm{P}\left(\mathrm{X}_3=\mathrm{Y}_3\right)=\mathrm{P}(6,6)+\mathrm{P}(7,7) \\\\
& =\frac{1}{6 \times 6 \times 6}+\frac{5}{12} \times \frac{1}{6} \times \frac{5}{12} \times \frac{1}{6} \\\\
& =\frac{77}{432} \rightarrow \mathrm{F} \\\\
& \mathrm{P}\left(\mathrm{X}_3>\mathrm{Y}_3\right)=\frac{1}{2}\left(1-\frac{77}{432}\right)=\frac{355}{864} \rightarrow \mathrm{S} \\\\
& P\left(X_2 \geq Y_2\right)=\frac{5}{16}+\frac{3}{8}=\frac{11}{16} \rightarrow \mathrm{Q}
\end{aligned}
$$

</details>

---

### Q140. (JEE ADVANCED 2022 · medium)

In a study about a pandemic, data of 900 persons was collected. It was found that

190 persons had symptom of fever,

220 persons had symptom of cough,

220 persons had symptom of breathing problem,

330 persons had symptom of fever or cough or both,

350 persons had symptom of cough or breathing problem or both,

340 persons had symptom of fever or breathing problem or both,

30 persons had all three symptoms (fever, cough and breathing problem).

If a person is chosen randomly from these 900 persons, then the probability that the person has at most one symptom is ____________.


**Answer:** 0.79TO0.81

<details><summary>Solution</summary>

Let person had symptom of fever $=n(F)=190$

Person had symptom of cough $=n(\mathrm{C})=220$

Person had symptom of breathing $=n(\mathrm{~B})=220$

Person had symptom of fever or cough

$$
=n(\mathrm{~F} \cup \mathrm{C})=330
$$

Person had symptom of cough or breathing

$$
=n(\mathrm{C} \cup \mathrm{B})=350
$$

Person had symptom of fever or breathing

$$
=n(\mathrm{~F} \cup \mathrm{B})=340
$$

Person had symptom of fever, cough and breathing $=n(\mathrm{~F} \cap \mathrm{C} \cup \mathrm{B})=30$

So $n(\mathrm{~F} \cap \mathrm{C})=n(\mathrm{~F})+n(\mathrm{C})-n(\mathrm{~F} \cup \mathrm{C})$

$=190+220-330$

$=80$

and

$ n(\mathrm{F} \cap \mathrm{B}) =n(\mathrm{~F})+n(\mathrm{~B})-n(\mathrm{~F} \cup \mathrm{B}) $

$ =190+220-340 $

$ =70  $

and $ n(\mathrm{C} \cap \mathrm{B})  =n(\mathrm{C})+n(\mathrm{~B})-n(\mathrm{C} \cap \mathrm{B}) $

$ =220+220-350 $

$ =90$

Number of people having at most one symptom

$$
 =70+80+90+480 
 =720

$$

![](https://app-content.cdn.examgoal.net/image/1ldgx1xgk/1361f80a-da08-4418-bdc4-6a7811d1b62e/3b314640-9f92-11ed-a6b8-a539df442656/file-1ldgx1xgl.png)

Required probability $=\frac{720}{900}=0.80$

</details>

---

### Q141. (JEE MAIN 2021 · medium)

Two squares are chosen at random on a chessboard (see figure). The probability that they have a side in common is :

![](https://app-content.cdn.examgoal.net/image/1kwopqwt8/53a242ba-5b14-4b13-9b8a-ba804d9acc5a/40a444d0-534c-11ec-9cbb-695a838b20fb/file-1kwopqwt9.png)

A. $${2 \over 7}$$
B. $${1 \over 18}$$
C. $${1 \over 7}$$
D. $${1 \over 9}$$

**Answer:** B

<details><summary>Solution</summary>

Total ways of choosing square = $${}^{64}{C_2}$$

$$ = {{64 \times 63} \over {2 \times 1}} = 32 \times 63$$

ways of choosing two squares having common side = 2 (7 $$\times$$ 8) = 112

Required probability $$ = {{112} \over {32 \times 63}} = {{16} \over {32 \times 9}} = {1 \over {18}}$$.

Ans. (b)

</details>

---

### Q142. (JEE MAIN 2021 · easy)

Let S = {1, 2, 3, 4, 5, 6}. Then the probability that a randomly chosen onto function g from S to S satisfies g(3) = 2g(1) is :

A. $${1 \over {10}}$$
B. $${1 \over {15}}$$
C. $${1 \over {5}}$$
D. $${1 \over {30}}$$

**Answer:** A

<details><summary>Solution</summary>

g(3) = 2g(1) can be defined in 3 ways

number of onto functions in this condition = 3 $$\times$$ 4!

Total number of onto functions = 6!

Required probability = $${{3 \times 4!} \over {6!}} = {1 \over {10}}$$

</details>

---

### Q143. (JEE MAIN 2021 · easy)

Each of the persons A and B independently tosses three fair coins. The probability that both of them get the same number of heads is :

A. $${1 \over 8}$$
B. $${5 \over 8}$$
C. $${5 \over 16}$$
D. 1

**Answer:** C

<details><summary>Solution</summary>

Let x be the number of heads obtained by A, and y be the number of heads obtained by B.

Note that x and y are binomial variable with parameters n = 3 and p = $${1 \over 2}$$

$$\therefore$$ Probability that both A and B obtained the same number of heads is

$$ = P(x = 0)\,.\,P(y = 0) + P(x = 1)\,.\,P(y = 1) + P(x = 2)\,.\,P(y = 2) + P(x = 3)\,.\,P(y = 3)$$

$$ = {\left[ {{3_{{C_0}}}{{\left( {{1 \over 2}} \right)}^3}} \right]^2} + {\left[ {{3_{{C_1}}}{{\left( {{1 \over 2}} \right)}^3}} \right]^2} + {\left[ {{3_{{C_2}}}{{\left( {{1 \over 2}} \right)}^3}} \right]^2} + {\left[ {{3_{{C_3}}}{{\left( {{1 \over 2}} \right)}^3}} \right]^2}$$

$$ = {\left( {{1 \over 2}} \right)^6}\left[ {1 + 9 + 9 + 1} \right]$$

$$ = {{20} \over {64}}$$

$$ = {5 \over {16}}$$

</details>

---

### Q144. (JEE MAIN 2021 · medium)

When a certain biased die is rolled, a particular face occurs with probability $${1 \over 6} - x$$ and its opposite face occurs with probability $${1 \over 6} + x$$. All other faces occur with probability $${1 \over 6}$$. Note that opposite faces sum to 7 in any die. If 0 < x < $${1 \over 6}$$, and the probability of obtaining total sum = 7, when such a die is rolled twice, is $${13 \over 96}$$, then the value of x is :

A. $${1 \over 16}$$
B. $${1 \over 8}$$
C. $${1 \over 9}$$
D. $${1 \over 12}$$

**Answer:** B

<details><summary>Solution</summary>

Probability of obtaining total sum 7 = probability of getting opposite faces.

Probability of getting opposite faces

$$ = 2\left[ {\left( {{1 \over 6} - x} \right)\left( {{1 \over 6} + x} \right) + {1 \over 6} \times {1 \over 6} + {1 \over 6} \times {1 \over 6}} \right]$$

$$ \Rightarrow 2\left[ {\left( {{1 \over 6} - x} \right)\left( {{1 \over 6} + x} \right) + {1 \over 6} \times {1 \over 6} + {1 \over 6} \times {1 \over 6}} \right] = {{13} \over {96}}$$ (given)

$$ \Rightarrow $$ $$x = {1 \over 8}$$

</details>

---

### Q145. (JEE MAIN 2021 · medium)

A fair die is tossed until six is obtained on it. Let x be the number of required tosses, then the conditional probability P(x $$\ge$$ 5 | x > 2) is :

A. $${{125} \over {216}}$$
B. $${{11} \over {36}}$$
C. $${{5} \over {6}}$$
D. $${{25} \over {36}}$$

**Answer:** D

<details><summary>Solution</summary>

P(x $$\ge$$ 5 | x > 2) = $${{P(x \ge 5)} \over {P(x > 2)}}$$

= $${{{{\left( {{5 \over 6}} \right)}^4}.{1 \over 6} + {{\left( {{5 \over 6}} \right)}^5}.{1 \over 6} + ....... + \infty } \over {{{\left( {{5 \over 6}} \right)}^2}.{1 \over 6} + {{\left( {{5 \over 6}} \right)}^3}.{1 \over 6} + ...... + \infty }}$$

=$${{{{{{\left( {{5 \over 6}} \right)}^4}.{1 \over 5}} \over {1 - {5 \over 6}}}} \over {{{{{\left( {{5 \over 6}} \right)}^2}.{1 \over 6}} \over {1 - {5 \over 6}}}}} = {\left( {{5 \over 6}} \right)^2} = {{25} \over {36}}$$

</details>

---

### Q146. (JEE MAIN 2021 · medium)

Two fair dice are thrown. The numbers on them are taken as $$\lambda$$ and $$\mu$$, and a system of linear equations

x + y + z = 5

x + 2y + 3z = $$\mu$$ 

x + 3y + $$\lambda$$z = 1

is constructed. If p is the probability that the system has a unique solution and q is the probability that the system has no solution, then :

A. $$p = {1 \over 6}$$ and $$q = {1 \over 36}$$
B. $$p = {5 \over 6}$$ and $$q = {5 \over 36}$$
C. $$p = {5 \over 6}$$ and $$q = {1 \over 36}$$
D. $$p = {1 \over 6}$$ and $$q = {5 \over 36}$$

**Answer:** B

<details><summary>Solution</summary>

$$D \ne 0 \Rightarrow \left| {\matrix{
   1 & 1 & 1  \cr 
   1 & 2 & 3  \cr 
   1 & 3 & \lambda   \cr 

 } } \right| \ne 0 \Rightarrow \lambda  \ne 5$$

For no solution D = 0 $$\Rightarrow$$ $$\lambda$$ = 5

$${D_1} = \left| {\matrix{
   1 & 1 & 5  \cr 
   1 & 2 & \mu   \cr 
   1 & 3 & 1  \cr 

 } } \right| \ne 0 \Rightarrow \mu  \ne 3$$

$$p = {5 \over 6}$$

$$q = {1 \over 6} \times {5 \over 6} = {5 \over {36}}$$

Option (b).

</details>

---

### Q147. (JEE MAIN 2021 · medium)

Let A and B be independent events such that P(A) = p, P(B) = 2p. The largest value of p, for which P (exactly one of A, B occurs) = $${5 \over 9}$$, is :

A. $${1 \over 3}$$
B. $${2 \over 9}$$
C. $${4 \over 9}$$
D. $${5 \over 12}$$

**Answer:** D

<details><summary>Solution</summary>

P (Exactly one of A or B)

$$ = P\left( {A \cap \overline B } \right) + \left( {\overline A  \cap B} \right) = {5 \over 9}$$

$$ = P(A)P(\overline B ) + P(\overline A )P(B) = {5 \over 9}$$

$$ \Rightarrow P(A)(1 - P(B)) + (1 - P(A))P(B) = {5 \over 9}$$

$$ \Rightarrow p(1 - 2p) + (1 - p)2p = {5 \over 9}$$

$$ \Rightarrow 36{p^2} - 27p + 5 = 0$$

$$ \Rightarrow p = {1 \over 3}$$ or $${5 \over {12}}$$

$${p_{\max }} = {5 \over {12}}$$

</details>

---

### Q148. (JEE MAIN 2021 · medium)

A student appeared in an examination consisting of 8 true-false type questions. The student guesses the answers with equal probability. 
the smallest value of n, so that the probability of guessing at least 'n' correct answers is less than $${1 \over 2}$$, is :

A. 5
B. 6
C. 3
D. 4

**Answer:** A

<details><summary>Solution</summary>

$$P(E) < {1 \over 2}$$

$$ \Rightarrow \sum\limits_{r = n}^8 {{}^8{C_r}} {\left( {{1 \over 2}} \right)^{8 - r}}{\left( {{1 \over 2}} \right)^r} < {1 \over 2}$$

$$ \Rightarrow \sum\limits_{r = n}^8 {{}^8{C_r}} {\left( {{1 \over 2}} \right)^8} < {1 \over 2}$$

$$ \Rightarrow {}^8{C_n} + {}^8{C_{n + 1}} + .... + {}^8{C_8} < 128$$

$$ \Rightarrow 256 - \left( {{}^8{C_0} + {}^8{C_1} + ... + {}^8{C_{n - 1}}} \right) < 128$$

$$ \Rightarrow {}^8{C_0} + {}^8{C_1} + .... + {}^8{C_{n - 1}} > 128$$

$$ \Rightarrow n - 1 \ge 4$$

$$ \Rightarrow n \ge 5$$

</details>

---

### Q149. (JEE MAIN 2021 · medium)

The probability that a randomly selected 2-digit number belongs to the set {n $$\in$$ N : (2^{n} $$-$$ 2) is a multiple of 3} is equal to :

A. $${1 \over 6}$$
B. $${2 \over 3}$$
C. $${1 \over 2}$$
D. $${1 \over 3}$$

**Answer:** C

<details><summary>Solution</summary>

Total number of cases = $${}^{90}{C_1} = 90$$

Now, $${2^n} - 2 = {(3 - 1)^n} - 2$$

$${}^n{C_0}{3^n} - {}^n{C_1}{.3^{n - 1}} + .... + {( - 1)^{n - 1}}.{}^n{C_{n - 1}}3 + {( - 1)^n}.{}^n{C_n} - 2$$

= $$3\left( {{3^{n - 1}} - n{3^{n - 2}} + ... + {{( - 1)}^{n - 1}}.n} \right) + {( - 1)^n} - 2$$

$$({2^n} - 2)$$ is multiply of 3 only when n is odd

Required Probability $$ = {{45} \over {90}} = {1 \over 2}$$

</details>

---

### Q150. (JEE MAIN 2021 · medium)

Let X be a random variable such that the probability function of a distribution is given by $$P(X = 0) = {1 \over 2},P(X = j) = {1 \over {{3^j}}}(j = 1,2,3,...,\infty )$$. Then the mean of the distribution and P(X is positive and even) respectively are :

A. $${3 \over 8}$$ and $${1 \over 8}$$
B. $${3 \over 4}$$ and $${1 \over 8}$$
C. $${3 \over 4}$$ and $${1 \over 9}$$
D. $${3 \over 4}$$ and $${1 \over 16}$$

**Answer:** B

<details><summary>Solution</summary>

Mean = $$\sum {{X_i}{P_i}}  = \sum\limits_{r = 0}^\infty  {r.{1 \over {{3^r}}} = {3 \over 4}} $$

P(X is even) $$ = {1 \over {{3^2}}} + {1 \over {{3^4}}} + ...\infty $$

$$ = {{{1 \over 9}} \over {1 - {1 \over 9}}} = {{1/9} \over {8/9}} = {1 \over 8}$$

</details>

---

### Q151. (JEE MAIN 2021 · medium)

Let 9 distinct balls be distributed among 4 boxes, B_{1}, B_{2}, B_{3} and B_{4}. If the probability than B_{3} contains exactly 3 balls is $$k{\left( {{3 \over 4}} \right)^9}$$ then k lies in the set :

A. {x $$\in$$ R : |x $$-$$ 3| < 1}
B. {x $$\in$$ R : |x $$-$$ 2| $$\le$$ 1}
C. {x $$\in$$ R : |x $$-$$ 1| < 1}
D. {x $$\in$$ R : |x $$-$$ 5| $$\le$$ 1}

**Answer:** A

<details><summary>Solution</summary>

Required probability = $${{{}^9{C_3}{{.3}^6}} \over {{4^9}}}$$

$$ = {{{}^9{C_3}} \over {27}}.{\left( {{3 \over 4}} \right)^9}$$

$$ = {{28} \over 9}.{\left( {{3 \over 4}} \right)^9} \Rightarrow k = {{28} \over 9}$$

Which satisfies $$\left| {x - 3} \right| < 1$$

</details>

---

### Q152. (JEE MAIN 2021 · hard)

Four dice are thrown simultaneously and the numbers shown on these dice are recorded in 2 $$\times$$ 2 matrices. The probability that such formed matrix have all different entries and are non-singular, is :

A. $${{45} \over {162}}$$
B. $${{21} \over {81}}$$
C. $${{22} \over {81}}$$
D. $${{43} \over {162}}$$

**Answer:** D

<details><summary>Solution</summary>

$$A = \left| {\matrix{
   a & b  \cr 
   c & d  \cr 

 } } \right|$$

| A | = ad $$-$$ bc

Total case = 6^{4}

For non-singular matrix | A | $$\ne$$ 0 $$\Rightarrow$$ ad $$-$$ bc $$\ne$$ 0

$$\Rightarrow$$ ad $$\ne$$ bc

And a, b, c, d are all different numbers in the set {1, 2, 3, 4, 5, 6}

Now for ad = bc

(i) 6 $$\times$$ 1 = 2 $$\times$$ 3

$$\Rightarrow$$ $$\left. \matrix{
  a = 6,b = 2,c = 3,d = 1 \hfill \cr 
  or\,a = 1,b = 2,c = 3,d = 6 \hfill \cr 
  : \hfill \cr 
  : \hfill \cr}  \right\}$$ 8 each cases

(ii) 6 $$\times$$ 2 = 3 $$\times$$ 4

$$\Rightarrow$$ $$\left. \matrix{
  a = 6,b = 3,c = 4,d = 2 \hfill \cr 
  or\,a = 2,b = 3,c = 4,d = 6 \hfill \cr 
  : \hfill \cr 
  : \hfill \cr}  \right\}$$ 8 such cases

favourable cases

= $$^6C_4 \times 4!  - 16$$

required probability 

$$ = {{{^6C_4 \times 4!} - 16} \over {{6^4}}} = {{43} \over {162}}$$

</details>

---

### Q153. (JEE MAIN 2021 · medium)

Let A, B and C be three events such that the probability that exactly one of A and B occurs is (1 $$-$$ k), the probability that exactly one of B and C occurs is (1 $$-$$ 2k), the probability that exactly one of C and A occurs is (1 $$-$$ k) and the probability of all A, B and C occur simultaneously is k^{2}, where 0 < k < 1. Then the probability that at least one of A, B and C occur is :

A. greater than $${1 \over 8}$$ but less than $${1 \over 4}$$
B. greater than $${1 \over 2}$$
C. greater than $${1 \over 4}$$ but less than $${1 \over 2}$$
D. exactly equal to $${1 \over 2}$$

**Answer:** B

<details><summary>Solution</summary>

$$P(\overline A  \cap B) + P(A \cap \overline B ) = 1 - k$$

$$P(\overline A  \cap C) + P(A \cap \overline C ) = 1 - 2k$$

$$P(\overline B  \cap C) + P(B \cap \overline C ) = 1 - k$$

$$P(A \cap B \cap C) = {k^2}$$

$$P(A) + P(B) - 2P(A \cap B) = 1 - k$$ .....(i)

$$P(B) + P(C) - 2P(B \cap C) = 1 - k$$ ..... (ii)

$$P(C) + P(A) - 2P(A \cap C) = 1 - 2k$$ ..... (iii)

$$(i) + (ii) + (iii)$$

$$P(A) + P(B) + P(C) - P(A \cap B) - P(B \cap C) - P(C \cap A) = {{ - 4k + 3} \over 2}$$

So,

$$P(A \cup B \cup C) = {{ - 4k + 3} \over 2} + {k^2}$$

$$P(A \cup B \cup C) = {{2{k^2} - 4k + 3} \over 2}$$

$$ = {{2{{(k - 1)}^2} + 1} \over 2}$$

$$P(A \cup B \cup C) > {1 \over 2}$$

</details>

---

### Q154. (JEE MAIN 2021 · easy)

Words with or without meaning are to be formed using all the letters of the word EXAMINATION. The probability that the letter M appears at the fourth position in any such word is :

A. $${1 \over {66}}$$
B. $${1 \over {11}}$$
C. $${1 \over {9}}$$
D. $${2 \over {11}}$$

**Answer:** B

<details><summary>Solution</summary>

AAEIIMNNOTX

----------------M----------------

Total words with M at fourth Place = $${{10!} \over {2!2!2!}}$$

Total words = $${{11!} \over {2!2!2!}}$$

Required probability = $${{10!} \over {11!}}$$ = $${{1} \over {11}}$$

</details>

---

### Q155. (JEE MAIN 2021 · medium)

The probability of selecting integers a$$\in$$[$$-$$ 5, 30] such that x^{2} + 2(a + 4)x $$-$$ 5a + 64 > 0, for all x$$\in$$R, is :

A. $${7 \over {36}}$$
B. $${2 \over {9}}$$
C. $${1 \over {6}}$$
D. $${1 \over {4}}$$

**Answer:** B

<details><summary>Solution</summary>

D < 0

$$\Rightarrow$$ 4(a + 4)^{2} $$-$$ 4($$-$$5a + 64) < 0

$$\Rightarrow$$ a^{2} + 16 + 8a + 5a $$-$$ 64 < 0

$$\Rightarrow$$ a^{2} + 13a $$-$$ 48 < 0

$$\Rightarrow$$ (a + 16) (a $$-$$ 3) < 0

$$\Rightarrow$$ a $$\in$$ ($$-$$16, 3)

$$\therefore$$ Possible a : {$$-$$5, $$-$$4, ............., 3}

$$\therefore$$ Required probability = $${8 \over {36}}$$ = $${2 \over {9}}$$

</details>

---

### Q156. (JEE MAIN 2021 · medium)

Let in a Binomial distribution, consisting of 5 independent trials, probabilities of exactly 1 and 2 successes be 0.4096 and 0.2048 respectively. Then the probability of getting exactly 3 successes is equal to :

A. $${{40} \over {243}}$$
B. $${{128} \over {625}}$$
C. $${{80} \over {243}}$$
D. $${{32} \over {625}}$$

**Answer:** D

<details><summary>Solution</summary>

$${}^5{C_1}{p^1}{q^4}$$ = 0.4096 ..... (1)

$${}^5{C_2}{p^2}{q^3}$$ = 0.2048 ..... (2)

$${{(1)} \over {(2)}} \Rightarrow {q \over {2p}} = 2 \Rightarrow q = 4p$$

$$p + q = 1 \Rightarrow P = {1 \over 5},q = {4 \over 5}$$

P (exactly 3) = $${}^5{C_3}{(p)^3}{(q)^2} = {}^5{C_3}{\left( {{1 \over 5}} \right)^3}{\left( {{4 \over 5}} \right)^2}$$

$$ = 10 \times {1 \over {125}} \times {{16} \over {25}} = {{32} \over {625}}$$

</details>

---

### Q157. (JEE MAIN 2021 · medium)

Let a computer program generate only the digits 0 and 1 to form a string of binary numbers with probability of occurrence of 0 at even places be $${1 \over 2}$$ and probability of occurrence of 0 at the odd place be $${1 \over 3}$$. Then the probability that '10' is followed by '01' is equal to :

A. $${1 \over 18}$$
B. $${1 \over 3}$$
C. $${1 \over 9}$$
D. $${1 \over 6}$$

**Answer:** C

<details><summary>Solution</summary>

P(0 at even place) = $${1 \over 2}$$

P(0 at odd place) = $${1 \over 3}$$

 P(1 at even place) = $${1 \over 2}$$

P(1 at odd place) = $${2 \over 3}$$

P(10 is followed by 01)

= $$\left( {{2 \over 3} \times {1 \over 2} \times {1 \over 3} \times {1 \over 2}} \right) + \left( {{1 \over 2} \times {1 \over 3} \times {1 \over 2} \times {2 \over 3}} \right)$$

= $${1 \over {18}} + {1 \over {18}}$$

= $${1 \over 9}$$

</details>

---

### Q158. (JEE MAIN 2021 · easy)

Two dies are rolled. If both dices have six faces numbered 1, 2, 3, 5, 7 and 11, then the probability that the sum of the numbers on the top faces is less than or equal to 8 is :

A. $${4 \over 9}$$
B. $${1 \over 2}$$
C. $${5 \over {12}}$$
D. $${17 \over {36}}$$

**Answer:** D

<details><summary>Solution</summary>

n(S) = 36

possible ordered pair :

 (1, 1), (1, 2), (1, 3), (1, 5), (1, 7), 
(2, 1), (2, 2), (2, 3), (2, 5), 
(3, 1), (3, 2), (3, 3), (3, 5), 
(5, 1), (5, 2), (5, 3), 
(7, 1)

Number of favourable outcomes = 17

Probability = $${{17} \over {36}}$$

</details>

---

### Q159. (JEE MAIN 2021 · medium)

Let A denote the event that a 6-digit integer formed by 0, 1, 2, 3, 4, 5, 6 without repetitions, be divisible by 3. Then probability of event A is equal to :

A. $${4 \over {9}}$$
B. $${9 \over {56}}$$
C. $${11 \over {27}}$$
D. $${3 \over {7}}$$

**Answer:** A

<details><summary>Solution</summary>

Total cases :

$$\underline 6 $$ . $$\underline 6 $$ . $$\underline 5 $$ . $$\underline 4 $$ . $$\underline 3 $$ . $$\underline 2 $$

n(s) = 6 . 6!

Favourable cases :

Number divisible by 3 $$ \equiv $$ Sum of digits must be divisible by 3

Case - I

1, 2, 3, 4, 5, 6

Number of ways = 6!

Case - II

0, 1, 2, 4, 5, 6

Number of ways = 5 . 5!

Case - III

0, 1, 2, 3, 4, 5

Number of ways = 5 . 5!

n(favourable) = 6! + 2 . 5 . 5!

$$P = {{6! + 2.\,5.\,5!} \over {6\,.\,6!}} = {4 \over 9}$$

</details>

---

### Q160. (JEE MAIN 2021 · medium)

A pack of cards has one card missing. Two cards are drawn randomly and are found to be spades. The probability that the missing card is not a spade, is :

A. $${{39} \over {50}}$$
B. $${{3} \over {4}}$$
C. $${{22} \over {425}}$$
D. $${{52} \over {867}}$$

**Answer:** A

<details><summary>Solution</summary>

Consider the events,

E_{1} = missing card is spade

E_{2} = missing card is not a spade

A = Two spade cards are drawn

$$P\left( {{E_1}} \right) = {1 \over 4}$$

$$P\left( {{E_2}} \right) = {3 \over 4}$$

$$P\left( {{A \over {{E_1}}}} \right) = {{{}^{12}{C_2}} \over {{}^{51}{C_2}}}$$

$$P\left( {{A \over {{E_2}}}} \right) = {{{}^{13}{C_2}} \over {{}^{51}{C_2}}}$$

$$P\left( {{{{E_2}} \over A}} \right) = {{P\left( {{A \over {{E_2}}}} \right).P\left( {{E_2}} \right)} \over {P\left( {{A \over {{E_1}}}} \right).P\left( {{E_1}} \right) + P\left( {{A \over {{E_2}}}} \right).P\left( {{E_2}} \right)}}$$

$$ = {{{{{}^{13}{C_2}} \over {{}^{51}{C_2}}}.{3 \over 4}} \over {{{{}^{12}{C_2}} \over {{}^{51}{C_2}}}.{1 \over 4} + {{{}^{13}{C_2}} \over {{}^{51}{C_2}}}.{3 \over 4}}}$$

= $${{39} \over {50}}$$

</details>

---

### Q161. (JEE MAIN 2021 · easy)

A seven digit number is formed using digits 3, 3, 4, 4, 4, 5, 5. The probability, that number so formed is divisible by 2, is :

A. $${1 \over 7}$$
B. $${4 \over 7}$$
C. $${6 \over 7}$$
D. $${3 \over 7}$$

**Answer:** D

<details><summary>Solution</summary>

Digits = 3, 3, 4, 4, 4, 5, 5

Total 7 digit numbers = $${{7!} \over {2!2!3!}}$$

Number of 7 digit number divisible by 2 $$ \Rightarrow $$ last digit = 4

 ![](https://imagex.cdn.examgoal.net/1kmg8posq/25d8327b-51fa-4743-a7f2-4d704a16cab7/347622a0-88a9-11eb-b86e-cb3577c30dae/file-1kmg8posr-1940w.jpeg) 

Now 7 digit numbers which are divisible by 2 = $${{6!} \over {2!2!2!}}$$

Required probability = $${{{{6!} \over {2!2!2!}}} \over {{{7!} \over {3!2!2!}}}} = {3 \over 7}$$

</details>

---

### Q162. (JEE MAIN 2021 · medium)

A fair coin is tossed a fixed number of times. If the probability of getting 7 heads is equal to probability of getting 9 heads, then the probability of getting 2 heads is :

A. $${{15} \over {{2^8}}}$$
B. $${{15} \over {{2^{12}}}}$$
C. $${{15} \over {{2^{13}}}}$$
D. $${{15} \over {{2^{14}}}}$$

**Answer:** C

<details><summary>Solution</summary>

Let the coin be tossed n-times

$$P(H) = P(T) = {1 \over 2}$$

P(7 heads) = $${}^n{C_7}{\left( {{1 \over 2}} \right)^{n - 7}}{\left( {{1 \over 2}} \right)^7} = {{{}^n{C_7}} \over {{2^n}}}$$

P(9 heads) = $${}^n{C_9}{\left( {{1 \over 2}} \right)^{n - 9}}{\left( {{1 \over 2}} \right)^9} = {{{}^n{C_9}} \over {{2^n}}}$$

P(7 heads) = P(9 heads)

$${}^n{C_7} = {}^n{C_9} \Rightarrow n = 16$$

P(2 heads) = $${}^{16}{C_2}{\left( {{1 \over 2}} \right)^{14}}{\left( {{1 \over 2}} \right)^2} = {{15 \times 8} \over {{2^{16}}}}$$

P(2 heads) $$ = {{15} \over {{2^{13}}}}$$

</details>

---

### Q163. (JEE MAIN 2021 · medium)

Let A be a set of all 4-digit natural numbers whose exactly one digit is 7. Then the probability that a randomly chosen element of A leaves remainder 2 when divided by 5 is :

A. $${2 \over 9}$$
B. $${1 \over 5}$$
C. $${122 \over 297}$$
D. $${97 \over 297}$$

**Answer:** D

<details><summary>Solution</summary>

n(s) = n(when 7 appears on thousands place)

+ n (7 does not appear on thousands place)

= 9 $$\times$$ 9 $$\times$$ 9 + 8 $$\times$$ 9 $$\times$$ 9 $$\times$$ 3

= 33 $$\times$$ 9 $$\times$$ 9

n(E) = n(last digit 7 & 7 appears once)

+n(last digit 2 when 7 appears once)

= 8 $$\times$$ 9 $$\times$$ 9 + (3 $$\times$$ 9 $$\times$$ 9 - 2 $$\times$$ 9)

$$\therefore$$ $$P(E) = {{8 \times 9 \times 9 + 9 \times 25} \over {33 \times 9 \times 9}} = {{97} \over {297}}$$

</details>

---

### Q164. (JEE MAIN 2021 · medium)

In a group of 400 people, 160 are smokers and non-vegetarian; 100 are smokers and vegetarian and the remaining 140 are non-smokers and vegetarian. Their chances of getting a particular chest disorder are 35%, 20% and 10% respectively. A person is chosen from the group at random and is found to be suffering from the chest disorder. The probability that the selected person is a smoker and non-vegetarian is :

A. $${{14} \over {45}}$$
B. $${{8} \over {45}}$$
C. $${{7} \over {45}}$$
D. $${{28} \over {45}}$$

**Answer:** D

<details><summary>Solution</summary>

Consider following events

A : Person chosen is a smoker and non vegetarian.

B : Person chosen in a smoker and vegetarian.

C : Person chosen is a non-smoker and vegetarian.

E : Person chosen has a chest disorder

Given 

$$P(A) = {{160} \over {400}}$$

$$P(B) = {{100} \over {400}}$$

$$P(C) = {{140} \over {400}}$$

$$P\left( {{E \over A}} \right) = {{35} \over {100}}$$

$$P\left( {{E \over B}} \right) = {{20} \over {100}}$$

$$P\left( {{E \over C}} \right) = {{10} \over {100}}$$

To find

$$P\left( {{A \over E}} \right) = {{P(A)P\left( {{E \over A}} \right)} \over {P(A).P\left( {{E \over A}} \right) + P(B).P\left( {{E \over B}} \right) + P(C).P\left( {{E \over C}} \right)}}$$

$$ = {{{{160} \over {400}} \times {{35} \over {100}}} \over {{{160} \over {400}} \times {{35} \over {100}} \times {{100} \over {400}} \times {{20} \over {200}} + {{140} \over {400}} \times {{10} \over {100}}}}$$

$$ = {{28} \over {45}}$$

</details>

---

### Q165. (JEE MAIN 2021 · easy)

When a missile is fired from a ship, the probability that it is intercepted is $${1 \over 3}$$ and the probability that the missile hits the target, given that it is not intercepted, is $${3 \over 4}$$. If three missiles are fired independently from the ship, then the probability that all three hit the target, is :

A. $${3 \over 4}$$
B. $${3 \over 8}$$
C. $${1 \over 27}$$
D. $${1 \over 8}$$

**Answer:** D

<details><summary>Solution</summary>

Probability of not getting intercepted = $${2 \over 3}$$

When it is not intercepted, probability of missile hitting target = $${3 \over 4}$$

$$\therefore$$ So when such 3 missiles launched
then P (all 3 hitting the target) 

= $${\left( {{2 \over 3} \times {3 \over 4}} \right)} $$ $$ \times $$ $${\left( {{2 \over 3} \times {3 \over 4}} \right)} $$ $$ \times $$ $${\left( {{2 \over 3} \times {3 \over 4}} \right)} $$  

$$= {1 \over 8}$$

</details>

---

### Q166. (JEE MAIN 2021 · medium)

The coefficients a, b and c of the quadratic equation, ax^{2} + bx + c = 0 are obtained by throwing a dice three times. The probability that this equation has equal roots is :

A. $${1 \over {72}}$$
B. $${5 \over {216}}$$
C. $${1 \over {36}}$$
D. $${1 \over {54}}$$

**Answer:** B

<details><summary>Solution</summary>

ax^{2} + bx + c = 0

a, b, c $$ \in $$ {1,2,3,4,5,6}

n(s) = 6 × 6 × 6 = 216

For equal roots, D = 0 $$ \Rightarrow $$ b^{2} = 4ac

$$ \Rightarrow $$ ac = $${{{b^2}} \over 4}$$

Favourable case :

If b = 2, ac = 1 $$ \Rightarrow $$ a = 1, c = 1

If b = 4, ac = 4 :

a = 1, c = 4

a = 4, c = 1

a = 2, c = 2

If b = 6, ac = 9 $$ \Rightarrow $$ a = 3, c = 3

$$ \therefore $$ Favorable cases = 5

$$ \therefore $$ Required probability = $${5 \over {216}}$$

</details>

---

### Q167. (JEE MAIN 2021 · medium)

The probability that two randomly selected subsets of the set {1, 2, 3, 4, 5} have exactly two elements in their intersection, is :

A. $${{135} \over {{2^9}}}$$
B. $${{65} \over {{2^8}}}$$
C. $${{65} \over {{2^7}}}$$
D. $${{35} \over {{2^7}}}$$

**Answer:** A

<details><summary>Solution</summary>

Given, set P = {1, 2, 3, 4, 5}

Let the two subsets be A and B

Then, n (A $$\cap$$ B) = 2 (as given in question)

We can choose two elements from set P in ^{5}C_{2} ways.

After choosing two common elements for set A and B, each of remaining three elements from set P have three choice (1) It can go to set A (2) It can go to set B (3) It don't go to any sets it stays at set P.

$$ \therefore $$ Total ways for the three elements = 3 $$ \times $$ 3 $$ \times $$ 3 = 3^{3}

$$\therefore$$ Required probability = $${{{}^5{C_2} \times {3^3}} \over {\left( {{2^5}} \right)\left( {{2^5}} \right)}}$$ = $${{{}^5{C_2} \times {3^3}} \over {{4^5}}} = {{10 \times 27} \over {{2^{10}}}} = {{135} \over {{2^9}}}$$

</details>

---

### Q168. (JEE MAIN 2021 · medium)

An ordinary dice is rolled for a certain number of times. If the probability of getting an odd
number 2 times is equal to the probability of getting an even number 3 times, then the
probability of getting an odd number for odd number of times is :

A. $${5 \over {36}}$$
B. $${3 \over {16}}$$
C. $${1 \over 2}$$
D. $${1 \over {32}}$$

**Answer:** C

<details><summary>Solution</summary>

P(odd no. twice) = P(even no. thrice)

$$ \Rightarrow {}^n{C_2}{\left( {{1 \over 2}} \right)^n} = {}^n{C_3}{\left( {{1 \over 2}} \right)^n} \Rightarrow n = 5$$

Success is getting an odd number then P(odd successes) = P(1) + P(3) + P(5)

$$ = {}^5{C_1}{\left( {{1 \over 2}} \right)^5} + {}^5{C_3}{\left( {{1 \over 2}} \right)^5} + {}^5{C_5}{\left( {{1 \over 2}} \right)^5}$$

$$ = {{16} \over {{2^5}}} = {1 \over 2}$$

</details>

---

### Q169. (JEE MAIN 2021 · medium)

Let X be a random variable with distribution.

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-baqh{text-align:center;vertical-align:top}

  
    x
    $$ - $$2
    $$ - $$1
    3
    4
    6
  

  
    P(X = x)
    $${1 \over 5}$$
    a
    $${1 \over 3}$$
    $${1 \over 5}$$
    b
  

If the mean of X is 2.3 and variance of X is $$\sigma$$^{2}, then 100 $$\sigma$$^{2} is equal to :


**Answer:** 781

<details><summary>Solution</summary>

x
    $$ - $$2
    $$ - $$1
    3
    4
    6
  

  
    P(X = x)
    $${1 \over 5}$$
    a
    $${1 \over 3}$$
    $${1 \over 5}$$
    b
  

$$\overline X $$ = 2.3

$$-$$a + 6b = $${9 \over {10}}$$ ..... (1)

$$\sum {{P_i} = {1 \over 5} + a + {1 \over 3} + {1 \over 5} + b = 1} $$

$$a + b = {4 \over {15}}$$ .... (2)

From equation (1) and (2)

$$a = {1 \over {10}},b = {1 \over 6}$$

$${\sigma ^2} = \sum {{p_i}x_i^2 - {{(\overline X )}^2}} $$

$${1 \over 5}(4) + a(1) + {1 \over 3}(9) + {1 \over 5}(16) + b(36) - {(2.3)^2}$$

$$ = {4 \over 5} + a + 3 + {{16} \over 5} + 36b - {(2.3)^2}$$

$$ = 4 + a + 3 + 36b - {(2.3)^2}$$

$$ = 7 + a + 36b - {(2.3)^2}$$

$$ = 7 + {1 \over {10}} + 6 - {(2.3)^2}$$

$$ = 13 + {1 \over {10}} - {\left( {{{23} \over {10}}} \right)^2}$$

$$ = {{131} \over {10}} - {\left( {{{23} \over {10}}} \right)^2}$$

$$ = {{1310 - {{(23)}^2}} \over {100}}$$

$$ = {{1310 - 529} \over {100}}$$

$${\sigma ^2} = {{781} \over {100}}$$

$$100{\sigma ^2} = 781$$

</details>

---

### Q170. (JEE MAIN 2021 · medium)

An electric instrument consists of two units. Each unit must function independently for the instrument to operate. The probability that the first unit functions is 0.9 and that of the second unit is 0.8. The instrument is switched on and it fails to operate. If the probability that only the first unit failed and second unit is functioning is p, then 98 p is equal to _____________.


**Answer:** 28

<details><summary>Solution</summary>

I_{1} = first unit is functioning

I_{2} = second unit is functioning

P(I_{1}) = 0.9, P(I_{2}) = 0.8

P($$\overline {{I_1}} $$) = 0.1, P($$\overline {{I_2}} $$) = 0.2

$$P = {{0.8 \times 0.1} \over {0.1 \times 0.2 + 0.9 \times 0.2 + 0.1 \times 0.8}} = {8 \over {28}}$$

$$98P = {8 \over {28}} \times 98 = 28$$

</details>

---

### Q171. (JEE MAIN 2021 · easy)

The probability distribution of random variable X is given by :

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-0lax{text-align:left;vertical-align:top}

  
    X
    1
    2
    3
    4
    5
  

  
    P(X)
    K
    2K
    2K
    3K
    K
  

Let p = P(1 < X < 4 | X < 3). If 5p = $$\lambda$$K, then $$\lambda$$ equal to ___________.


**Answer:** 30

<details><summary>Solution</summary>

$$\sum {P(X) = 1 \Rightarrow k + 2k + 3} k + k = 1$$

$$ \Rightarrow k = {1 \over 9}$$

Now, $$p = P\left( {{{kx < 4} \over {X < 3}}} \right) = {{P(X = 2)} \over {P(X < 3)}} = {{{{2k} \over {9k}}} \over {{k \over {9k}} + {{2k} \over {9k}}}} = {2 \over 3}$$

$$ \Rightarrow p = {2 \over 3}$$

Now, $$5p = \lambda k$$

$$ \Rightarrow (5)\left( {{2 \over 3}} \right) = \lambda (1/9)$$

$$ \Rightarrow \lambda  = 30$$

</details>

---

### Q172. (JEE MAIN 2021 · easy)

A fair coin is tossed n-times such that the probability of getting at least one head is at least 0.9. Then the minimum value of n is ______________.


**Answer:** 4

<details><summary>Solution</summary>

P(Head) = $${1 \over 2}$$

1 $$-$$ P(All tail) $$\ge$$ 0.9

$$1 - {\left( {{1 \over 2}} \right)^n}$$ $$\ge$$ 0.9

$$ \Rightarrow {\left( {{1 \over 2}} \right)^n} \le {1 \over {10}}$$

$$\Rightarrow$$ n_{min} = 4

</details>

---

### Q173. (JEE MAIN 2021 · medium)

Let there be three independent events E_{1}, E_{2} and E_{3}. The probability that only E_{1} occurs is $$\alpha$$, only E_{2} occurs is $$\beta$$ and only E_{3} occurs is $$\gamma$$. Let 'p' denote the probability of none of events occurs that satisfies the equations 
($$\alpha$$ $$-$$ 2$$\beta$$)p = $$\alpha$$$$\beta$$ and ($$\beta$$ $$-$$ 3$$\gamma$$)p = 2$$\beta$$$$\gamma$$. All the given probabilities are assumed to lie in the interval (0, 1).

Then, $$\frac{Probability\  of\  occurrence\  of\  E_{1}}{Probability\  of\  occurrence\  of\  E_{3}}  $$ is equal to _____________.


**Answer:** 6

<details><summary>Solution</summary>

Let P(E_{1}) = x, P(E_{2}) = y and P(E_{3}) = z

$$\alpha $$ = P$$\left( {{E_1} \cap {{\overline E }_2} \cap {{\overline E }_3}} \right)$$ = $$P\left( {{E_1}} \right).P\left( {{{\overline E }_2}} \right).P\left( {{{\overline E }_3}} \right)$$

$$ \Rightarrow $$ $$\alpha $$ = x(1 $$-$$ y) (1 $$-$$ z)  ......(i)

Similarly

β = (1 – x).y(1 – z) ...(ii)

$$\gamma $$ = (1 – x)(1 – y).z ...(iii)

p = (1 – x)(1 – y)(1 – z) ...(iv)

From (i) and (iv)

$${x \over {1 - x}} = {\alpha  \over p}$$

$$ \Rightarrow $$ x = $${\alpha  \over {\alpha  + p}}$$

From (iii) and (iv)

$${z \over {1 - z}} = {\gamma  \over p}$$

$$ \Rightarrow $$ z = $${\gamma  \over {\gamma  + p}}$$

$$ \therefore $$ $${{P\left( {{E_1}} \right)} \over {P\left( {{E_3}} \right)}} = {x \over z} = {{{\alpha  \over {\alpha  + p}}} \over {{\gamma  \over {\gamma  + p}}}}$$ $$ = {{{{\gamma  + p} \over \gamma }} \over {{{\alpha  + p} \over \alpha }}} = {{1 + {p \over \gamma }} \over {1 + {p \over \alpha }}}$$ ..(v)

Also given,

($$\alpha$$ $$-$$ 2$$\beta$$)p = $$\alpha$$$$\beta$$ $$ \Rightarrow $$ $$\alpha $$p = ($$\alpha $$ + 2p)$$\beta $$ ....(vi)

$$\beta$$ $$-$$ 3$$\gamma$$)p = 2$$\beta$$$$\gamma$$ $$ \Rightarrow $$ 3$$\gamma $$p = (p - 2$$\gamma $$)$$\beta $$ .....(vii)

From (vi) and (vii),

$${\alpha  \over {3\gamma }} = {{\alpha  + 2p} \over {p - 2\gamma }}$$

$$ \Rightarrow $$ p$$\alpha $$ - 6p$$\gamma $$ = 5$$\gamma $$$$\alpha $$

$$ \Rightarrow $$ $${p \over \gamma } - {{6p} \over \alpha } = 5$$

$$ \Rightarrow $$ $${p \over \gamma } + 1 = 6\left( {{p \over \alpha } + 1} \right)$$ ....(viii)

Now from (v) and (viii),

$${{P\left( {{E_1}} \right)} \over {P\left( {{E_3}} \right)}}$$ = 6

</details>

---

### Q174. (JEE MAIN 2021 · medium)

Let B_{i} (i = 1, 2, 3) be three independent events in a sample space. The probability that only B_{1} occur is $$\alpha $$, only B_{2} occurs is $$\beta $$ and only B_{3} occurs is $$\gamma $$. Let p be the probability that none of the events B_{i} occurs and these 4 probabilities satisfy the equations $$\left( {\alpha  - 2\beta } \right)p = \alpha \beta $$ and $$\left( {\beta  - 3\gamma } \right)p = 2\beta \gamma $$ (All the probabilities are assumed to lie in the interval (0, 1)).
 Then $${{P\left( {{B_1}} \right)} \over {P\left( {{B_3}} \right)}}$$ is equal to ________.


**Answer:** 6

<details><summary>Solution</summary>

Let x, y, z be probability of B_{1}, B_{2}, B_{3} respectively

$$\alpha $$ = P(B_{1} $$ \cap $$ $$\overline {{B_2}}  \cap \overline {{B_3}} $$) = $$P\left( {{B_1}} \right)P\left( {\overline {{B_2}} } \right)P\left( {\overline {{B_3}} } \right)$$

$$ \Rightarrow $$ x(1 $$-$$ y)(1 $$-$$ z) = $$\alpha$$

Similarly, y(1 $$-$$ x)(1 $$-$$ z) = $$\beta$$

 z(1 $$-$$ x)(1 $$-$$ y) = $$\gamma$$

and (1 $$-$$ x)(1 $$-$$ y)(1 $$-$$ z) = p

($$\alpha$$ $$-$$ 2$$\beta$$)p = $$\alpha$$$$\beta$$

(x(1 $$-$$ y)(1 $$-$$ z) $$-$$2y(1 $$-$$ x)(1 $$-$$ z)) (1 $$-$$ x)(1 $$-$$ y)(1 $$-$$ z) = xy(1 $$-$$ x)(1 $$-$$ y)(1 $$-$$ z)

x $$-$$ xy $$-$$ 2y + 2xy = xy

x = 2y ...... (1)

Similarly ($$\beta$$ $$-$$ 3$$\gamma $$)p = 2$$\beta$$$$\gamma $$

$$ \Rightarrow $$ y = 3z .... (2)

From (1) & (2)

x = 6z

Now 

$${x \over z} = 6$$

</details>

---

### Q175. (JEE ADVANCED 2021 · hard)

Consider three sets E_{1} = {1, 2, 3}, F_{1} = {1, 3, 4} and G_{1} = {2, 3, 4, 5}. Two elements are chosen at random, without replacement, from the set E_{1}, and let S_{1} denote the set of these chosen elements. Let E_{2} = E_{1} $$-$$ S_{1} and F_{2} = F_{1} $$\cup$$ S_{1}. Now two elements are chosen at random, without replacement, from the set F_{2} and let S_{2} denote the set of these chosen elements.

Let G_{2} = G_{1} $$\cup$$ S_{2}. Finally, two elements are chosen at random, without replacement, from the set G_{2} and let S_{3} denote the set of these chosen elements.

Let E_{3} = E_{2} $$\cup$$ S_{3}. Given that E_{1} = E_{3}, let p be the conditional probability of the event S_{1} = {1, 2}. Then the value of p is

A. $${1 \over 5}$$
B. $${3 \over 5}$$
C. $${1 \over 2}$$
D. $${2 \over 5}$$

**Answer:** A

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1kxvpf6y0/ffd17516-ff98-4845-ad4d-2266d43894fd/aeaef680-6af0-11ec-b350-33e20cd86462/file-1kxvpf6y1.png) 
To find : Probability P = $${{P({S_1} \cap ({E_1} = {E_3}))} \over {P({E_1} = {E_3})}} = {{P({A_{1,2}})} \over {P(A)}}$$

where $$P(A) = P({A_{1,2}}) + P({A_{1,3}}) + P({A_{2,3}})$$

Also, A_{1, 2} represents 1, 2 chosen at start and similarly others.

Now, $$P({A_{1,2}}) = {1 \over 3} \times {{1 \times {}^3{C_1}} \over {{}^4{C_2}}} \times {1 \over {{}^5{C_2}}} = {1 \over 3} \times {3 \over 6} \times {1 \over {10}} = {1 \over 3} \times {1 \over 2} \times {1 \over {10}}$$

$$P({A_{1,3}}) = {1 \over 3} \times {{1 \times {}^2{C_1}} \over {{}^4{C_2}}} \times {1 \over {{}^5{C_2}}} = {1 \over 3} \times {2 \over 3} \times {1 \over {10}}$$

$$P({A_{2,3}}) = {1 \over 3} \times \left[ {{{{}^3{C_2} \times 1} \over {{}^4{C_2}}} \times {1 \over {{}^4{C_2}}} + {{1 \times {}^3{C_1}} \over {{}^4{C_2}}} \times {1 \over {{}^5{C_2}}}} \right]$$

$$ = {1 \over 3} \times \left[ {{3 \over 6} \times {1 \over 6} + {3 \over 6} \times {1 \over {10}}} \right] = {1 \over 3}\left[ {{1 \over 2} \times {1 \over 6} + {1 \over 2} \times {1 \over {10}}} \right]$$

$$P(A) = {1 \over 3}\left[ {{1 \over 2} \times {1 \over {10}} + {1 \over 2} \times 0 + {1 \over 2} \times {1 \over {10}} + {1 \over 2} \times {1 \over 6} + {2 \over 3} \times {1 \over {10}} + {1 \over 3} \times 0} \right]$$

$$ = {1 \over 3}\left[ {{1 \over 4}} \right] = {1 \over {12}}$$

$$\therefore$$ Required probability $$ = {{{1 \over 3}\left( {{1 \over 2} \times {1 \over {10}}} \right)} \over {{1 \over {12}}}}$$ [$$\because$$ $$P = {{P({A_{1,2}})} \over {P(A)}}$$]

$$ = {1 \over {60}} \times {{12} \over 1} = {1 \over 5}$$

</details>

---

### Q176. (JEE ADVANCED 2021 · easy)

A number of chosen at random from the set {1, 2, 3, ....., 2000}. Let p be the probability that the chosen number is a multiple of 3 or a multiple of 7. Then the value of 500p is __________.


**Answer:** 214

<details><summary>Solution</summary>

Given, set = {1, 2, 3, ...., 2000}

Let E_{1} = Event that it is a multiple of 3 = {3, 6, 9, ...., 1998}

$$\therefore$$ n(E_{1}) = 666

and E_{2} = Event that it is a multiple of 7 = {7, 14, ..., 1995}

$$\therefore$$ n(E_{2}) = 285

$${E_1} \cap {E_2}$$ = multiple of 21 = {21, 42, ....., 1995}

$$n({E_1} \cap {E_2}) = 95$$

$$\therefore$$ $$P({E_1} \cup {E_2}) = P({E_1}) + P({E_2}) - P({E_1} \cap {E_2})$$

$$P({E_1} \cup {E_2}) = {{666 + 285 - 95} \over {2000}} = {{856} \over {2000}} = p$$ (given)

Hence, $$500p = 500 \times {{856} \over {2000}} = {{856} \over 4} = 214$$

</details>

---

### Q177. (JEE ADVANCED 2021 · medium)

Three numbers are chosen at random, one after another with replacement, from the set S = {1, 2, 3, ......, 100}. Let p_{1} be the probability that the maximum of chosen numbers is at least 81 and p_{2} be the probability that the minimum of chosen numbers is at most 40.

The value of $${{625} \over 4}{p_1}$$ is ___________.


**Answer:** 76.25

<details><summary>Solution</summary>

p_{1} = 1 $$-$$ p (all 3 numbers are $$\le$$ 80)

$$ = 1 - {\left( {{{80} \over {100}}} \right)^3} = {{125 - 64} \over {125}} = {{61} \over {125}}$$

So, $${{625{p_1}} \over 4} = {{625} \over 4} \times {{61} \over {125}} = {5 \over 4} \times 61 = 76.25$$

</details>

---

### Q178. (JEE ADVANCED 2021 · medium)

Three numbers are chosen at random, one after another with replacement, from the set S = {1, 2, 3, ......, 100}. Let p_{1} be the probability that the maximum of chosen numbers is at least 81 and p_{2} be the probability that the minimum of chosen numbers is at most 40.

The value of $${{125} \over 4}{p_2}$$ is ___________.


**Answer:** 24.5

<details><summary>Solution</summary>

p_{2} = 1 $$-$$ p (all three numbers are > 40)

$$ = 1 - {\left( {{{60} \over {100}}} \right)^3} = 1 - {{27} \over {125}} = {{98} \over {125}}$$

So, $${{125{p_2}} \over 4} = {{125} \over 4} \times {{98} \over {125}} = {{98} \over 4} = 24.50$$

</details>

---

### Q179. (JEE ADVANCED 2021 · medium)

Let E, F and G be three events having probabilities $$P(E) = {1 \over 8}$$, $$P(F) = {1 \over 6}$$ and $$P(G) = {1 \over 4}$$, and let P (E $$\cap$$ F $$\cap$$ G) = $${1 \over {10}}$$. For any event H, if H^{c} denotes the complement, then which of the following statements is (are) TRUE?

A. $$P(E \cap F \cap {G^c}) \le {1 \over {40}}$$
B. $$P({E^c} \cap F \cap G) \le {1 \over {15}}$$
C. $$P(E \cup F \cup G) \le {{13} \over {24}}$$
D. $$P({E^c} \cup {F^c} \cup {G^c}) \le {5 \over {12}}$$

**Answer:** A

<details><summary>Solution</summary>

For option (a)

$$P(E \cap F \cap {G^C}) = P(E \cap F) - P(E \cap F \cap G) \le P(E) - P(E \cap F \cap G)$$

$$ = {1 \over 8} - {1 \over {10}} = {1 \over {40}}$$

For option (b)

$$P({E^C} \cap F \cap G) = P(F \cap G) - P(E \cap F \cap G) \le P(F) - P(E \cap F \cap G)$$

$$ = {1 \over 6} - {1 \over {10}} = {1 \over {15}}$$

For option (c)

$$P(E \cup F \cup G) \le P(E) + P(F) + P(G)$$

$$ = {1 \over 8} + {1 \over 6} + {1 \over 4} = {{3 + 4 + 6} \over {24}} = {{13} \over {24}}$$

For option (d)

$$P({E^C} \cap {F^C} \cap {G^C}) = 1 - P(E \cap F \cap G) \ge 1 - {{13} \over {24}}$$

$$P({E^C} \cap {F^C} \cap {G^C}) \ge {{11} \over {24}} > {5 \over {12}}$$

</details>

---

### Q180. (JEE MAIN 2020 · medium)

The probabilities of three events A, B and C are
given by 
P(A) = 0.6, P(B) = 0.4 and P(C) = 0.5.

If P(A$$ \cup $$B) = 0.8, P(A$$ \cap $$C) = 0.3, P(A$$ \cap $$B$$ \cap $$C) = 0.2,
P(B$$ \cap $$C) = $$\beta $$
 and P(A$$ \cup $$B$$ \cup $$C) = $$\alpha $$, where
0.85 $$ \le \alpha \le $$ 0.95, then $$\beta $$ lies in the interval :

A. [0.35, 0.36]
B. [0.20, 0.25]
C. [0.25, 0.35]
D. [0.36, 0.40]

**Answer:** C

<details><summary>Solution</summary>

P(A $$ \cup $$ B) = P(A) + P(B) – P(A $$ \cup $$ B)

$$ \Rightarrow $$ 0.8 = 0.6 + 0.4 – P(A $$ \cap $$ B)

$$ \Rightarrow $$ P(A $$ \cap $$ B) = 0.2

P(A$$ \cup $$B$$ \cup $$C) = P(A) + P(B) + P(C) – P(A $$ \cap $$ B) – P(B $$ \cap $$ C) –P(C $$ \cap $$ A) + P(A $$ \cap $$ B $$ \cap $$ C)

$$ \Rightarrow $$ $$\alpha $$ = 0.6 + 0.4 + 0.5 - 0.2 - $$\beta $$ - 0.3 + 0.2

$$ \Rightarrow $$ $$\alpha $$ + $$\beta $$ = 1.2

$$ \Rightarrow $$ $$\alpha $$ = 1.2 - $$\beta $$

Given, 0.85 $$ \le \alpha \le $$ 0.95

$$ \Rightarrow $$ 0.85 $$ \le $$ 1.2 - $$\beta $$ $$ \le $$ 0.95

$$ \Rightarrow $$ 0.25 $$ \le \beta \le $$ 0.35

</details>

---

### Q181. (JEE MAIN 2020 · medium)

Out of 11 consecutive natural numbers if three numbers are selected at random (without repetition), then the probability that they are in A.P. with positive common difference, is :

A. $${{10} \over {99}}$$
B. $${{5} \over {33}}$$
C. $${{15} \over {101}}$$
D. $${{5} \over {101}}$$

**Answer:** B

<details><summary>Solution</summary>

Out of 11 consecutive natural numbers either
6 even and 5 odd numbers or 5 even and 6
odd numbers.

Let, E = Even

O = Odd

**Case-1 :**

E, O, E, O, E, O, E, O, E, O, E

2b = a + c $$ \Rightarrow $$ Even

$$ \Rightarrow $$ Both a and c should be either even or odd.

P = $${{{}^6{C_2} + {}^5{C_2}} \over {{}^{11}{C_3}}}$$ = $${5 \over {33}}$$

**Case -2 :**

O, E, O, E, O, E, O, E, O, E, O

P = $${{{}^5{C_2} + {}^6{C_2}} \over {{}^{11}{C_3}}}$$ = $${5 \over {33}}$$

Total probability = $${1 \over 2} \times {5 \over {33}}$$ + $${1 \over 2} \times {5 \over {33}}$$ = $${5 \over {33}}$$

</details>

---

### Q182. (JEE MAIN 2020 · medium)

In a game two players A and B take turns in throwing a pair of fair dice starting with player A and total of scores on the two dice, in each throw is noted. A wins the game if he throws total a of 6 before B throws a total of 7 and B wins the game if he throws a total of 7 before A throws a total of six. The game stops as soon as either of the players wins. The probability of A winning the game is :

A. $${5 \over {6}}$$
B. $${5 \over {31}}$$
C. $${31 \over {61}}$$
D. $${30 \over {61}}$$

**Answer:** D

<details><summary>Solution</summary>

Sum total 6 = {(1,5)(2,4)(3,3)(4,2)(5,1)}

$$P(6) = {5 \over 36}$$

Sum total 7 = {(1,6)(2,5)(3,4)(4,3)(5,2)(6,1)}

$$\,P(7) = {6 \over {36}}$$  = $${1 \over 6}$$

Game ends and A wins if A throws 6 in 1^{st}
throw or A don’t throw 6 in 1^{st} throw, B don’t
throw 7 in 1^{st} throw and then A throw 6 in his
2
^{nd} chance and so on.

P(A) = A + $$\overline A \overline B A$$ + $$\overline A \overline B \overline A \overline B A$$

= $${5 \over {36}} + \left( {{{31} \over {36}}} \right)\left( {{{30} \over {36}}} \right)\left( {{5 \over {36}}} \right) + $$ ..... $$\infty $$

= $${{{5 \over {36}}} \over {1 - \left( {{{31} \over {36}}} \right)\left( {{{30} \over {36}}} \right)}}$$

= $${{5 \times 36} \over {36 \times 36 - 31 \times 30}}$$

= $${30 \over {61}}$$

</details>

---

### Q183. (JEE MAIN 2020 · medium)

The probability that a randomly chosen 5-digit
number is made from exactly two digits is :

A. $${{150} \over {{{10}^4}}}$$
B. $${{134} \over {{{10}^4}}}$$
C. $${{121} \over {{{10}^4}}}$$
D. $${{135} \over {{{10}^4}}}$$

**Answer:** D

<details><summary>Solution</summary>

Sample space = 9 $$ \times $$ 10^{4}

Case - I

Out of exactly two digits selected one is zero then favourable cases = $${}^9{C_1}({2^4} - 1)$$

Case - II

Both selected digits are non-zero then favourable cases = $${}^9{C_2}({2^5} - 2)$$

Probability = $${{9({2^4} - 1) + {{9.8} \over 2}({2^5} - 2)} \over {9 \times {{10}^4}}}$$

$$ = {{15 + 120} \over {{{10}^4}}} = {{135} \over {{{10}^4}}}$$

</details>

---

### Q184. (JEE MAIN 2020 · medium)

A dice is thrown two times and the sum of the
scores appearing on the die is observed to be
a multiple of 4. Then the conditional probability
that the score 4 has appeared atleast once is :

A. $${1 \over 8}$$
B. $${1 \over 9}$$
C. $${1 \over 4}$$
D. $${1 \over 3}$$

**Answer:** B

<details><summary>Solution</summary>

Let A is the event for getting score a multiple
of 4.

So, A = { (1, 3), (3, 1), (2, 2), (2, 6), (6, 2),
(3, 5), (5, 3), (4, 4), (6, 6) } = 09

n(A) = 9

B : Score of 4 has appeared at least once.

B = {(4, 4)}

So, Required probability = $${1 \over 9}$$

</details>

---

### Q185. (JEE MAIN 2020 · medium)

Let E^{C} denote the complement of an event E.
Let E_{1}
, E_{2}
 and E_{3}
 be any pairwise independent
events with P(E_{1}) > 0 

and P(E_{1} $$ \cap $$ E_{2} $$ \cap $$ E_{3}) = 0.

Then P($$E_2^C \cap E_3^C/{E_1}$$) is equal to :

A. $$P\left( {E_3^C} \right)$$ - P(E_{2})
B. $$P\left( {E_2^C} \right)$$ + P(E_{3})
C. $$P\left( {E_3^C} \right)$$ - $$P\left( {E_2^C} \right)$$
D. P(E_{3}) - $$P\left( {E_2^C} \right)$$

**Answer:** A

<details><summary>Solution</summary>

Given E_{1} , E_{2} , E_{3} are pairwise indepedent events

so P(E_{1} $$ \cap $$ E_{2} ) = P(E_{1} ).P(E_{2} )

and P(E_{2} $$ \cap $$  E_{3} ) = P(E_{2} ).P(E_{3} )

and P(E_{3} $$ \cap $$ E_{1} ) = P(E_{3} ).P(E_{1} )

and P(E_{1} $$ \cap $$ E_{2} $$ \cap $$ E_{3}) = 0

Now $$P\left( {{{E_2^C \cap E_3^C} \over {{E_1}}}} \right)$$

$$ = {{P\left[ {{E_1} \cap \left( {E_2^C \cap E_3^C} \right)} \right]} \over {P\left( {{E_1}} \right)}}$$

$$ = {{P\left( {{E_1}} \right) - \left[ {P\left( {{E_1} \cap {E_2}} \right) + P\left( {{E_1} \cap {E_3}} \right) - P\left( {{E_1} \cap {E_2} \cap {E_3}} \right)} \right]} \over {P\left( {{E_1}} \right)}}$$

$$ = {{P\left( {{E_1}} \right) - P\left( {{E_1}} \right).P\left( {{E_2}} \right) - P\left( {{E_1}} \right).P\left( {{E_3}} \right) - 0} \over {P\left( {{E_1}} \right)}}$$

$$ = 1 - P\left( {{E_2}} \right) - P\left( {{E_3}} \right)$$

$$ = 1 - P\left( {{E_3}} \right) - P\left( {{E_2}} \right)$$

$$ = P\left( {E_3^C} \right) - P\left( {{E_2}} \right)$$

</details>

---

### Q186. (JEE MAIN 2020 · medium)

Box I contains 30 cards numbered 1 to 30 and
Box II contains 20 cards numbered 31 to 50. A
box is selected at random and a card is drawn
from it. The number on the card is found to be
a non-prime number. The probability that the
card was drawn from Box I is :

A. $${8 \over {17}}$$
B. $${2 \over 3}$$
C. $${2 \over 5}$$
D. $${4 \over {17}}$$

**Answer:** A

<details><summary>Solution</summary>

Let B_{1} be the event where Box-I is selected.

And B_{2} be the event where Box-II is selected.

P(B_{1}) = P(B_{2}) = $${1 \over 2}$$

Let E be the event where selected card is non prime.

For B_{1} : Prime numbers: {2, 3, 5, 7, 11, 13, 17, 19, 23, 29}

For B_{2} : Prime numbers: {31, 37, 41, 43, 47}

P(E) = P(B_{1}) $$ \times $$ $$P\left( {{E \over {{B_1}}}} \right)$$ +  P(B_{2}) $$ \times $$ $$P\left( {{E \over {{B_2}}}} \right)$$

= $${1 \over 2} \times {{20} \over {30}}$$ + $${1 \over 2} \times {{15} \over {20}}$$

Required probability :

$$P\left( {{{{B_1}} \over E}} \right)$$ = $${{P\left( {{B_2}} \right).P\left( {{E \over {{B_1}}}} \right)} \over {P\left( E \right)}}$$

= $${{{1 \over 2} \times {{20} \over {30}}} \over {{1 \over 2} \times {{20} \over {30}} + {1 \over 2}{{15} \over {20}}}}$$

= $${{{2 \over 3}} \over {{2 \over 3} + {3 \over 4}}}$$

= $${8 \over {17}}$$

</details>

---

### Q187. (JEE MAIN 2020 · easy)

A random variable X has the following
probability distribution :

.tg  {border-collapse:collapse;border-spacing:0;width:100%}
.tg td{font-family:Arial, sans-serif;font-size:14px;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:black;}
.tg th{font-family:Arial, sans-serif;font-size:14px;font-weight:normal;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:black;}
.tg .tg-baqh{text-align:center;vertical-align:top}
.tg .tg-wa1i{font-weight:bold;text-align:center;vertical-align:middle}
.tg .tg-nrix{text-align:center;vertical-align:middle}

  
    X:
    1
    2
    3
    4
    5
  
  
    P(X):
    K^{2}
    2K
    K
    2K
    5K^{2}
  

Then P(X > 2) is equal to :

A. $${1 \over {6}}$$
B. $${7 \over {12}}$$
C. $${1 \over {36}}$$
D. $${23 \over {36}}$$

**Answer:** D

<details><summary>Solution</summary>

$$\sum\limits_{i = 1}^5 {P(X)} $$ = 1

$$ \Rightarrow $$ K^{2}
 + 2K + K + 2K + 5K^{2}
 = 1

$$ \Rightarrow $$ 6K^{2}
 + 5K – 1 = 0

$$ \Rightarrow $$ (6K - 1)(k + 1) = 0

$$ \Rightarrow $$ K = $${1 \over 6}$$ and K = -1(rejected)

$$ \therefore $$ P(X $$ > $$ 2)

=  K + 2K + 5K^{2}

= $${1 \over 6} + {2 \over 6} + {5 \over {36}}$$

= $${{23} \over {36}}$$

</details>

---

### Q188. (JEE MAIN 2020 · medium)

If 10 different balls are to be placed in 4 distinct
boxes at random, then the probability that two
of these boxes contain exactly 2 and 3 balls is :

A. $${{965} \over {{2^{11}}}}$$
B. $${{965} \over {{2^{10}}}}$$
C. $${{945} \over {{2^{11}}}}$$
D. $${{945} \over {{2^{10}}}}$$

**Answer:** D

<details><summary>Solution</summary>

Total ways of distribution = 4^{10} = 2^{20}

Number of ways selecting two boxes out of four = ^{4}C_{2}

Then number of ways selecting 5 balls out of 10 = ^{10}C_{5}

Then no of ways of distributing 5 balls into two groups of 2 balls and 3 balls = ^{5}C_{3}.2!

Then number of ways to distributing remaining balls into two boxes = 2^{5}

Number of ways placing exactly 2 and 3 balls in two of these boxes 

= ^{4}C_{2} $$ \times $$ ^{10}C_{5} $$ \times $$ ^{5}C_{3}.2! $$ \times $$ 2^{5}

= $${{{{6.252.10.2.2}^5}} \over {{2^{20}}}}$$

= $${{945} \over {{2^{10}}}}$$

</details>

---

### Q189. (JEE MAIN 2020 · medium)

In a box, there are 20 cards, out of which 10
are lebelled as A and the remaining 10 are
labelled as B. Cards are drawn at random, one
after the other and with replacement, till a
second A-card is obtained. The probability that
the second A-card appears before the third
B-card is :

A. $${{13} \over {16}}$$
B. $${{11} \over {16}}$$
C. $${{15} \over {16}}$$
D. $${{9} \over {16}}$$

**Answer:** B

<details><summary>Solution</summary>

Possibilities that the second A card appears before the third B card are 

=AA + ABA + BAA + ABBA + BBAA + BABA

= $${\left( {{1 \over 2}} \right)^2}$$ + $${\left( {{1 \over 2}} \right)^3}$$ + $${\left( {{1 \over 2}} \right)^3}$$ + $${\left( {{1 \over 2}} \right)^4}$$ + $${\left( {{1 \over 2}} \right)^4}$$ + $${\left( {{1 \over 2}} \right)^4}$$

= $${1 \over 4}$$ + $${1 \over 8}$$ + $${1 \over 8}$$ + $${1 \over {16}}$$ + $${1 \over {16}}$$ + $${1 \over {16}}$$

= $${{11} \over {16}}$$

</details>

---

### Q190. (JEE MAIN 2020 · easy)

Let A and B be two events such that the
probability that exactly one of them occurs is $${2 \over 5}$$ and the probability that A or B occurs is $${1 \over 2}$$ ,
then the probability of both of them occur
together is :

A. 0.20
B. 0.02
C. 0.01
D. 0.10

**Answer:** D

<details><summary>Solution</summary>

Probability that exactly one of them occurs

P(A) + P(B) – 2P (A $$ \cap $$ B) = $${2 \over 5}$$ .....(1)

Probability
that A or B occurs is

P(A) + P(B) – P(A $$ \cap $$ B) = $${1 \over 2}$$ ......(2)

Doing (2) - (1)

P(A $$ \cap $$ B) = $${1 \over 2} - {2 \over 5}$$ = 0.10

</details>

---

### Q191. (JEE MAIN 2020 · medium)

Let A and B be two independent events such
that
 P(A) = $${1 \over 3}$$ and P(B) = $${1 \over 6}$$.
 Then, which of
the following is TRUE?

A. $$P\left( {{A \over {A \cup B}}} \right) = {1 \over 4}$$
B. $$P\left( {{A \over B}} \right) = {2 \over 3}$$
C. $$P\left( {{{A'} \over {B'}}} \right) = {1 \over 3}$$
D. $$P\left( {{A \over {B'}}} \right) = {1 \over 3}$$

**Answer:** D

<details><summary>Solution</summary>

Given  P(A) = $${1 \over 3}$$ and P(B) = $${1 \over 6}$$

A and B are independent

So P(A$$ \cap $$B) = $${1 \over 3} \times {1 \over 6}$$ = $${1 \over {18}}$$

P(A$$ \cup $$B) =  P(A) + P(B) – P(A $$ \cap $$ B)

= $${1 \over 3}$$ + $${1 \over 6}$$ - $${1 \over {18}}$$

= $${4 \over 9}$$

$$P\left( {{A \over {B'}}} \right)$$

= $${{P\left( {A \cap B'} \right)} \over {P\left( {B'} \right)}}$$

= $${{P\left( A \right) - P\left( {A \cap B} \right)} \over {1 - P\left( B \right)}}$$

= $${{{1 \over 3} - {1 \over {18}}} \over {1 - {1 \over 6}}}$$ = $${{1 \over 3}}$$

</details>

---

### Q192. (JEE MAIN 2020 · medium)

In a workshop, there are five machines and the probability of any one of them to be out of service on a day is $${{1 \over 4}}$$
. If the probability that at most two machines will be out of service on the same day is $${\left( {{3 \over 4}} \right)^3}k$$, then k is equal to :

A. $${{{17} \over 4}}$$
B. $${{{17} \over 2}}$$
C. $${{{17} \over 8}}$$
D. 4

**Answer:** C

<details><summary>Solution</summary>

Probablity of at most two machines will be out of service = $${\left( {{3 \over 4}} \right)^3}k$$

$$ \Rightarrow $$ ^{5}C_{0}$${\left( {{3 \over 4}} \right)^5}$$ + ^{5}C_{1}$$\left( {{1 \over 4}} \right){\left( {{3 \over 4}} \right)^5}$$ + ^{5}C_{2}$${\left( {{1 \over 4}} \right)^2}{\left( {{3 \over 4}} \right)^5}$$ = $${\left( {{3 \over 4}} \right)^3}k$$

$$ \Rightarrow $$ $${{17} \over 8}{\left( {{3 \over 4}} \right)^3}$$ = $${\left( {{3 \over 4}} \right)^3}k$$

$$ \Rightarrow $$ k = $${{17} \over 8}$$

</details>

---

### Q193. (JEE MAIN 2020 · medium)

An unbiased coin is tossed 5 times. Suppose that a variable X is assigned the value of k when k
consecutive heads are obtained for k = 3, 4, 5, otherwise X takes the value -1. Then the expected
value of X, is :

A. $$ - {3 \over {16}}$$
B. $$ - {1 \over 8}$$
C. $${1 \over 8}$$
D. $${3 \over {16}}$$

**Answer:** C

<details><summary>Solution</summary>

Number of ways 3 consecutive heads can appers

(1) HHHT_

(2) _THHH

(3) THHHT

$$ \therefore $$ Probablity of getting 3 consecutive heads

= $${2 \over {32}}$$ + $${2 \over {32}}$$ + $${1 \over {32}}$$ = $${5 \over {32}}$$

Number of ways 4 consecutive heads can appers

(1) HHHHT

(2) THHHH

$$ \therefore $$ Probablity of getting 4 consecutive heads

= $${1 \over {32}}$$ + $${1 \over {32}}$$ = $${2 \over {32}}$$

Number of ways 5 consecutive heads can appers

(1) HHHHH

$$ \therefore $$ Probablity of getting 5 consecutive heads

= $${1 \over {32}}$$

Now Probablity of getting 0, 1, and 2 consecutive heads

= 1 - $$\left( {{5 \over {32}} + {2 \over {32}} + {1 \over {32}}} \right)$$ = $${{{24} \over {32}}}$$

Now, Expectation

= (-1) $$ \times $$ $${{{24} \over {32}}}$$ + 3 $$ \times $$ $${{{5} \over {32}}}$$ + 4 $$ \times $$ $${{{2} \over {32}}}$$ + 5 $$ \times $$ $${{{1} \over {32}}}$$

= $${1 \over 8}$$

</details>

---

### Q194. (JEE MAIN 2020 · medium)

In a bombing attack, there is 50% chance that
a bomb will hit the target. Atleast two
independent hits are required to destroy the
target completely. Then the minimum number
of bombs, that must be dropped to ensure that
there is at least 99% chance of completely
destroying the target, is __________.


**Answer:** 11

<details><summary>Solution</summary>

Let n is total no. of bombs being dropped

at least 2 bombs should hit.

P(x > 2) $$ \ge $$ 0.99

$$ \Rightarrow $$ 1 - p(x < 2) $$ \ge $$ 0.99

$$ \Rightarrow $$ 1 - (p(x = 0) + p(x = 1)) $$ \ge $$ 0.99

$$ \Rightarrow $$ 1 - ^{n}C_{0}$${\left( {{1 \over 2}} \right)^0}{\left( {{1 \over 2}} \right)^n}$$ - ^{n}C_{1}.$${\left( {{1 \over 2}} \right)^1}{\left( {{1 \over 2}} \right)^{n - 1}}$$ $$ \ge $$ 0.99

$$ \Rightarrow $$ 1 - $${1 \over {{2^n}}}$$ - $${n \over {{2^n}}}$$ $$ \ge $$ $${{99} \over {100}}$$

$$ \Rightarrow $$ $${1 \over {100}}$$ $$ \ge $$ $${{n + 1} \over {{2^n}}}$$

$$ \Rightarrow $$ 2^{n} $$ \ge $$ 100(n + 1)

Now checking for value of n, we get

n = 11

</details>

---

### Q195. (JEE MAIN 2020 · easy)

The probability of a man hitting a target is $${1 \over {10}}$$. The least number of shots required, so that the
probability of his hitting the target at least once is greater than $${1 \over {4}}$$, is ____________.


**Answer:** 3

<details><summary>Solution</summary>

We have, $$1 - $$(probability of all shots results in failure out of n trials) > $${1 \over 4}$$

$$ \Rightarrow 1 - {\left( {{9 \over {10}}} \right)^n} > {1 \over 4}$$

$$ \Rightarrow {3 \over 4} > {\left( {{9 \over {10}}} \right)^n} \Rightarrow n \ge 3$$

</details>

---

### Q196. (JEE ADVANCED 2020 · medium)

Let C_{1} and C_{2} be two biased coins such that the probabilities of getting head in a single toss are $${{2 \over 3}}$$ and $${{1 \over 3}}$$, respectively. Suppose $$\alpha $$ is the number of heads that appear when C_{1} is tossed twice, independently, and suppose $$\beta $$ is the number of heads that appear when C_{2} is tossed twice, independently. Then the probability that the roots of the quadratic polynomial x^{2} $$-$$ ax + $$\beta $$ are real and equal, is

A. $${{40} \over {81}}$$
B. $${{20} \over {81}}$$
C. $${{1} \over {2}}$$
D. $${{1} \over {4}}$$

**Answer:** B

<details><summary>Solution</summary>

It is given that $$\alpha $$ is the number of heads that appear when C_{1} is tossed twice, the probability distribution of random variable $$\alpha $$ is

 ![](https://imagex.cdn.examgoal.net/1ks7kst1n/22c2d495-8f8e-4403-9267-13da64064b70/b7260db0-faae-11eb-8c22-2f14dd80798f/file-1ks7kst1o.jpeg) 

Similarly, it is given that $$\beta $$ is the number of heads that appear when C_{2} is tossed twice, so probability distribution of random variable $$\beta $$ is

 ![](https://imagex.cdn.examgoal.net/1ks7ku0rs/17b631d0-ec1e-4c33-9e76-d75579802e47/d8ed3590-faae-11eb-8c22-2f14dd80798f/file-1ks7ku0rt.jpeg) 

Now, as the roots of quadratic polynomial x^{2} $$-$$ $$\alpha $$x + $$\beta $$ are real and equal, so D = $$\alpha $$^{2} $$-$$ 4$$\beta $$ = 0 and it is possible if ($$\alpha $$, $$\beta $$) = (0, 0) or (2, 1)

$$ \therefore $$ Required probability

= $${\left( {{1 \over 3}} \right)^2}{\left( {{2 \over 3}} \right)^2} + {\left( {{2 \over 3}} \right)^2}\left( {{4 \over 9}} \right)$$

= $${{4 \over {81}}}$$ + $${{16 \over {81}}}$$ = $${{20 \over {81}}}$$

</details>

---

### Q197. (JEE ADVANCED 2020 · medium)

The probability that a missile hits a target successfully is 0.75. In order to destroy the target completely, at least three successful hits are required. Then the minimum number of missiles that have to be fired so that the probability of completely destroying the target is NOT less than 0.95, is ............


**Answer:** 6

<details><summary>Solution</summary>

It is given that the probability, a missile hits a target successfully $$p = {3 \over 4}$$, so the probability to not hits the target is $${1 \over 4}$$. And it is also given that to destroy the target completely, at least three successful hits are required.

Now, according to the question, let the minimum number of missiles required to fired is n, so

$$^n{C_3}{p^3}{q^{n - 3}}{ + ^n}{C_4}{p^4}{q^{n - 4}} + ...{ + ^n}{C_n}{p^n}\, \ge \,0.95$$

$$ \Rightarrow 1 - \left\{ {^n{C_0}{{\left( {{1 \over 4}} \right)}^n}{ + ^n}{C_1}\left( {{3 \over 4}} \right){{\left( {{1 \over 4}} \right)}^{n - 1}}{ + ^n}{C_2}{{\left( {{3 \over 4}} \right)}^2}{{\left( {{1 \over 4}} \right)}^{n - 2}}} \right\}\, \ge \,0.95$$

$$ \Rightarrow 1 - {{95} \over {100}}\, \ge \,{1 \over {{4^n}}} + {{3n} \over {{4^n}}} + {{n(n - 1)} \over 2}{9 \over {{4^n}}}$$

$$ \Rightarrow {{{4^n}} \over {20}}\, \ge \,{{2 + 6n + 9{n^2} - 9n} \over 2}$$

$$ \Rightarrow 10(9{n^2} - 3n + 2)\, \le \,{4^n}$$

Now, at n = 3, LHS = 720, RHS = 64

at n = 4, LHS = 1340, RHS = 256

at n = 5, LHS = 2120, RHS = 1024

at n = 6, LHS = 3080, RHS = 4096

Hence, n = 6 missiles should be fired.

</details>

---

### Q198. (JEE ADVANCED 2020 · medium)

Two fair dice, each with faces numbered 1, 2, 3, 4, 5 and 6, are rolled together and the sum of the numbers on the faces is observed. This process is repeated till the sum is either a prime number or a perfect square. Suppose the sum turns out to be a perfect square before it turns out to be a prime number. If p is the probability that this perfect square is an odd number, then the value of 14p is ..........


**Answer:** 8

<details><summary>Solution</summary>

Let an event E of sum of outputs are perfect square (i.e., 4 or 9), so

E = {(1, 3), (2, 2), (3, 1), (3, 6), (4, 5), (5, 4), (6, 3)}

and an event F of sum of outputs are prime numbers

(i.e., 2, 3, 5, 7, 11) so

F = {(1, 1), (1, 2), (2, 1), (1, 4), (2, 3), (3, 2), (4, 1), (1, 6), (2, 5), (3, 4), (4, 3), (5, 2), (6, 1), (5, 6), (6, 5)}

and event T of sum of outputs are odd numbers

(i.e., 3, 5, 7, 9, 11)

T = {(1, 2), (2, 1), (1, 4), (2, 3), (3, 2), (4, 1), (1, 6), (2, 5), (3, 4), (4, 3), (5, 2), (6, 1), (3, 6), (4, 5), (5, 4), (6, 3), (5, 6), (6, 5)}

Now, required probability $$p = P(T/E)$$

$$ = {{P(T \cap E)} \over {P(E)}}$$

where, $${P(T \cap E)}$$ = probability of occurring perfect square odd number before prime

$$ = \left( {{4 \over {36}}} \right) + \left( {{{14} \over {36}}} \right)\left( {{4 \over {36}}} \right) + {\left( {{{14} \over {36}}} \right)^2}\left( {{4 \over {36}}} \right) + ....\infty $$

$$ = {{{4 \over {36}}} \over {1 - {{14} \over {36}}}} = {4 \over {22}} = {2 \over {11}}$$

and P(E) = probability of occurring perfect square before prime

$$ = \left( {{7 \over {36}}} \right) + \left( {{{14} \over {36}}} \right)\left( {{7 \over {36}}} \right) + {\left( {{{14} \over {36}}} \right)^2}\left( {{7 \over {36}}} \right) + ....\infty $$

$$ = {{{7 \over {36}}} \over {1 - {{14} \over {36}}}} = {7 \over {22}}$$

$$ \therefore $$ $$P(T/E) = {{{2 \over {11}}} \over {{7 \over {22}}}} = {4 \over 7} = p \Rightarrow 14p = 8$$

</details>

---

### Q199. (JEE MAIN 2019 · easy)

A person throws two fair dice. He wins Rs. 15 for throwing a doublet (same numbers on the two dice), wins
Rs. 12 when the throw results in the sum of 9, and loses Rs. 6 for any other outcome on the throw. Then the
expected gain/loss (in Rs.) of the person is :

A. $${1 \over 4}$$ loss
B. $${1 \over 2}$$ gain
C. $${1 \over 2}$$ loss
D. 2 gain

**Answer:** C

<details><summary>Solution</summary>

When two dice are thrown then sample space will {(1, 1), (2, 2) ....... (6, 6)} contain total 36 elements number of cases.

Then the expectation will be $${6 \over {36}} \times 15 \times {4 \over {36}} \times 12 - {{26} \over {36}} \times 6$$

$${{90 + 48 - 156} \over {36}} =  - {1 \over 2}$$ = $$ {1 \over 2}$$ loss

</details>

---

### Q200. (JEE MAIN 2019 · medium)

For an initial screening of an admission test, a candidate is given fifty problems to solve. If the probability
that the candidate solve any problem is $${4 \over 5}$$
, then the probability that he is unable to solve less than two
problems is :

A. $${{164} \over {25}}{\left( {{1 \over 5}} \right)^{48}}$$
B. $${{316} \over {25}}{\left( {{4 \over 5}} \right)^{48}}$$
C. $${{201} \over 5}{\left( {{1 \over 5}} \right)^{49}}$$
D. $${{54} \over 5}{\left( {{4 \over 5}} \right)^{49}}$$

**Answer:** D

<details><summary>Solution</summary>

There are 50 questions in an exam.

So Probability of each question to be correct is p = $${4 \over 5}$$

and also probability of each question to be incorrect is q = $${1 \over 5}$$

Let Y is the number of correct question in 50 questions, hence required probability is 

$${\left( {{4 \over 5}} \right)^{50}} + {}^{50}{C_1}\left( {{1 \over 5}} \right){\left( {{4 \over 5}} \right)^{49}}$$

= $${\left( {{4 \over 5}} \right)^{49}} + \left( {{4 \over 5} + 10} \right)\left( {{4 \over 5}} \right)$$

= $${{54} \over 5}{\left( {{4 \over 5}} \right)^{49}}$$

</details>

---

### Q201. (JEE MAIN 2019 · easy)

If three of the six vertices of a regular hexagon are chosen at random, then the probability that the triangle
formed with these chosen vertices is equilateral is :

A. $${1 \over {10}}$$
B. $${3 \over {10}}$$
C. $${3 \over {20}}$$
D. $${1 \over {5}}$$

**Answer:** A

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/3rsa0w4kejxtbv0gn/cbaba235-9788-4365-aab6-26c15ead6ffa/4bdff270-a0ea-11e9-a4ff-cd603c22e5ad/file-3rsa0w4kejxtbv0go.jpg)

Choosing vertices of a regular hexagon alternate, here A_{1}, A_{3}, A_{5} or A_{2}, A_{4}, A_{6} will result in an equilateral triangle.

Hence the required probability = $${2 \over {{}^6{C_3}}}$$ = $${1 \over {10}}$$

</details>

---

### Q202. (JEE MAIN 2019 · medium)

Let a random variable X have a binomial distribution with mean 8 and variance 4. If $$P\left( {X \le 2} \right) = {k \over {{2^{16}}}}$$, then k
is equal to :

A. 17
B. 1
C. 137
D. 121

**Answer:** C

<details><summary>Solution</summary>

Let number of trials be n and probability of success = p, probability of failure = q

Given np = 8, npq = 4

$$ \Rightarrow $$ q = $${1 \over 2}$$, p = $${1 \over 2}$$, n = 16 (as p + q = 1)

p$$\left( {x \le 2} \right)$$ = $${{{}^{16}{C_0} + {}^{16}{C_1} + {}^{16}{C_2}} \over {{2^{16}}}} = {{1 + 16 + 120} \over {{2^{16}}}} = {{137} \over {{2^{16}}}}$$

</details>

---

### Q203. (JEE MAIN 2019 · easy)

Minimum number of times a fair coin must be tossed so that the probability of getting at least one head is
more than 99% is :

A. 6
B. 5
C. 8
D. 7

**Answer:** D

<details><summary>Solution</summary>

$$1 - {\left( {{1 \over 2}} \right)^n} > {{99} \over {100}}$$

$${\left( {{1 \over 2}} \right)^n} < {1 \over {100}}$$

$$ \Rightarrow $$ n = 7

</details>

---

### Q204. (JEE MAIN 2019 · medium)

Assume that each born child is equally likely to be a boy or a girl. If two families have two children each,
then the conditional probability that all children are girls given that at least two are girls is :

A. $${1 \over {10}}$$
B. $${1 \over {17}}$$
C. $${1 \over {11}}$$
D. $${1 \over {12}}$$

**Answer:** C

<details><summary>Solution</summary>

A = At least two girls

B =  All girls

$$P\left( {{B \over A}} \right) = {{P\left( {B \cap A} \right)} \over {P\left( A \right)}}$$

$$ \Rightarrow {{P(B)} \over {P(A)}} = {{{{\left( {{1 \over 4}} \right)}^2}} \over {1 - {}^4{C_0}{{\left( {{1 \over 2}} \right)}^4} - {}^4{C_1}{{\left( {{1 \over 2}} \right)}^4}}}$$

$$ \Rightarrow {1 \over {16 - 1 - 4}} = {1 \over {11}}$$

</details>

---

### Q205. (JEE MAIN 2019 · easy)

Four persons can hit a target correctly with
probabilities
$${1 \over 2}$$, $${1 \over 3}$$, $${1 \over 4}$$ and
$${1 \over 8}$$ respectively. if all hit
at the target independently, then the probability that
the target would be hit, is :

A. $${{25} \over {32}}$$
B. $${{25} \over {192}}$$
C. $${{1} \over {192}}$$
D. $${{7} \over {32}}$$

**Answer:** A

<details><summary>Solution</summary>

Let four persons are A, B, C and D.

Probablity of hitting a target by them,

P(A) = $${1 \over 2}$$

P(B) = $${1 \over 3}$$

P(C) = $${1 \over 4}$$

P(D) = $${1 \over 8}$$

Probablity of hitting target atleast once = 1 - Probablity of not hitting by anybody

P(Hit) = 1 - $$P\left( {\overline A  \cap \overline B  \cap \overline C  \cap \overline D } \right)$$

= 1 - $$P\left( {\overline A } \right).P\left( {\overline B } \right).P\left( {\overline C } \right).P\left( {\overline D } \right)$$

= 1 - $${1 \over 2}.{2 \over 3}.{3 \over 4}.{7 \over 8}$$

= $${{25} \over {32}}$$

</details>

---

### Q206. (JEE MAIN 2019 · easy)

The minimum number of times one has to toss a
fair coin so that the probability of observing at least
one head is at least 90% is :

A. 2
B. 3
C. 4
D. 5

**Answer:** C

<details><summary>Solution</summary>

Probablity of getting head P(H) = $${1 \over 2}$$

Probablity of getting tail P(T) = 1 - $${1 \over 2}$$ = $${1 \over 2}$$

Probability of observing at least one head out of n tosses

= 1 - Probability of observing no head occurs out of n tosses

= 1 - $${\left( {{1 \over 2}} \right)^n}$$

According to the question,

1 - $${\left( {{1 \over 2}} \right)^n}$$ $$ \ge $$ $${{90} \over {100}}$$

$$ \Rightarrow $$ $${\left( {{1 \over 2}} \right)^n} \le {1 \over {10}}$$

$$ \Rightarrow $$ $${2^n} \ge 10$$

As 2^{3} = 8

2^{4} = 16

$$ \therefore $$ Minimum value of n = 4

</details>

---

### Q207. (JEE MAIN 2019 · easy)

Let A and B be two non-null events such that
A $$ \subset $$ B . Then, which of the following statements
is always correct?

A. P(A|B) = 1
B. P(A|B) = P(B) – P(A)
C. P(A|B) $$ \le $$ P(A)
D. P(A|B) $$ \ge $$ P(A)

**Answer:** D

<details><summary>Solution</summary>

$$P\left( {{A \over B}} \right) = {{P\left( {A \cap B} \right)} \over {P\left( B \right)}}$$

As A $$ \subset $$ B,

then P(A$$ \cap $$B) = P(A)

$$ \therefore $$ $$P\left( {{A \over B}} \right) = {{P\left( A \right)} \over {P\left( B \right)}}$$

As P(B) $$ \le $$ 1

$$ \therefore $$ $${{P\left( A \right)} \over {P\left( B \right)}}$$ $$ \ge $$ P(A)

</details>

---

### Q208. (JEE MAIN 2019 · medium)

In a game, a man wins Rs. 100 if he gets 5 or 6 on a throw of a fair die and loses Rs. 50 for getting any other number on the die. If he decides to throw the die either till he gets a five or a six or to a maximum of three throws, then his expected gain/loss (in rupees) is :

A. $${{400} \over 3}$$ loss
B. 0
C. $${{400} \over 9}$$ loss
D. $${{400} \over 3}$$ gain

**Answer:** B

<details><summary>Solution</summary>

Expected Gain/Loss = 

= w $$ \times $$ 100 + Lw($$-$$ 50 + 100) 

       + L^{2}w ($$-$$ 50 $$-$$ 50 + 100) + L^{3}($$-$$ 150)

= $${1 \over 3} \times 100 + {2 \over 3}.{1 \over 3}\left( {50} \right) + {\left( {{2 \over 3}} \right)^2}\left( {{1 \over 3}} \right)\left( 0 \right)$$

        $$ + {\left( {{2 \over 3}} \right)^3}\left( { - 150} \right) = 0$$

here w denotes probability that outcome 5 or 6 (w = $${2 \over 6} = {1 \over 3}$$)

here L denotes probability that outcome

1,2,3,4  (L = $${4 \over 6}$$ = $${2 \over 3}$$)

</details>

---

### Q209. (JEE MAIN 2019 · easy)

In a class of 60 students, 40 opted for NCC, 30 opted for NSS and 20 opted for both NCC and NSS. If one of these students is selected at random, then the probability that the students selected has opted neither for NCC
nor for NSS is :

A. $${1 \over 3}$$
B. $${1 \over 6}$$
C. $${2 \over 3}$$
D. $${5 \over 6}$$

**Answer:** B

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/gzBMMIxospqT4HNwh/BUnC14akPqhoJ4gY8ci7q6HDierBY/kIQrLtSLQxiflN3vjGyoQg/image.png)

A $$ \to $$ opted NCC

B $$ \to $$ opted NSS

$$ \therefore $$  P (nither A nor B) $$=$$ $${{10} \over {60}} = z{1 \over 6}$$

</details>

---

### Q210. (JEE MAIN 2019 · medium)

In a random experiment, a fair die is rolled until two fours are obtained in succession. The probability that the experiment will end in the fifth throw of the die is equal to :

A. $${{200} \over {{6^5}}}$$
B. $${{225} \over {{6^5}}}$$
C. $${{150} \over {{6^5}}}$$
D. $${{175} \over {{6^5}}}$$

**Answer:** D

<details><summary>Solution</summary>

$$\underline {} \,\,\,\underline {} \,\,\,\underline {} \,\,\underline 4 \,\,\underline 4 $$

$${1 \over {{6^2}}}\left( {{{{5^3}} \over {{6^3}}} + {{2{C_1}{{.5}^2}} \over {{6^3}}}} \right) = {{175} \over {{6^5}}}$$

</details>

---

### Q211. (JEE MAIN 2019 · medium)

Let  S = {1, 2, . . .  . . ., 20}. A subset B of S is said to be "nice", if the sum of the elements of B is 203. Then the probability that a randonly chosen subset of S is "nice" is :

A. $${5 \over {{2^{20}}}}$$
B. $${7 \over {{2^{20}}}}$$
C. $${4 \over {{2^{20}}}}$$
D. $${6 \over {{2^{20}}}}$$

**Answer:** A

<details><summary>Solution</summary>

We can solve this problem by counting the number of "nice" subsets in the set S = {1, 2, $\ldots$, 20 }, and then dividing that number by the total number of possible subsets of S.

The sum of all elements in S is :

1 + 2 + $\ldots$ + 20 = $\frac{{20 \times 21}}{2}$ = 210

Since a "nice" subset must sum to 203, the elements not in the subset must sum to 210 - 203 = 7.

Now we need to find the ways to make the sum of 7 using the elements of S. The combinations are :

- 1. 7

- 2. 1 + 6

- 3. 2 + 5

- 4. 3 + 4

- 5. 1 + 2 + 4

- 6. 1 + 3 + 3(This doesn't work since 3 is repeated)

- 7. 2 + 2 + 3(This doesn't work since 2 is repeated)

So, there are 5 "nice" subsets.

Since the set S has 20 elements, there are $2^{20}$ possible subsets (including the empty set and the set itself). The probability of randomly choosing a "nice" subset is therefore :

![](https://imagex.cdn.examgoal.net/my2xRi7ZFGGmuESCF/nSUvAgfQyrvldLL9wgipBkqITyR9K/aJBM5MCF9krbfmSU0Nq7oz/image.png)

</details>

---

### Q212. (JEE MAIN 2019 · easy)

A bag contains 30 white balls and 10 red balls. 16 balls are drawn one by one randomly from the bag with replacement. If X be the number of white balls drawn, then $$\left( {{{mean\,\,of\,X} \over {s\tan dard\,\,deviation\,\,of\,X}}} \right)$$   is equal to :

A. 4
B. $$3\sqrt 2 $$
C. $${{4\sqrt 3 } \over 3}$$
D. $$4\sqrt 3 $$

**Answer:** D

<details><summary>Solution</summary>

p (probability of getting white ball) = $${{30} \over {40}}$$

q = $${1 \over 4}$$ and n = 16

mean = np = 16.$${3 \over 4}$$ = 12

and standard diviation

= $$\sqrt {npq} $$ = $$\sqrt {16.{3 \over 4}.{1 \over 4}}  = \sqrt 3 $$

$$ \because $$ $$mean \over standard\,deviation$$ = $$12\over{\sqrt3}$$ = $$4{\sqrt3}$$

</details>

---

### Q213. (JEE MAIN 2019 · medium)

Two integers are selected at random from the set {1, 2, ...., 11}. Given that the sum of selected numbers is even, the conditional probability that both the numbers are even is :

A. $${2 \over 5}$$
B. $${1 \over 2}$$
C. $${7 \over 10}$$
D. $${3 \over 5}$$

**Answer:** A

<details><summary>Solution</summary>

Since sum of two numbers is even so either both are odd or both  are even. Hence number of elements in reduced samples space = ^{5}C_{2} + ^{6}C_{2}

So, required probability = $${{{}^5{C_2}} \over {{}^5{C_2} + {}^6{C_2}}}$$ = $${2 \over 5}$$

</details>

---

### Q214. (JEE MAIN 2019 · easy)

If the probability of hitting a target by a shooter, in any shot, is $${1 \over 3}$$, then the minimum number of independent
shots at the target required by him so that the probability of hitting the target atleast once is greater than $${5 \over 6}$$ is :

A. 4
B. 6
C. 5
D. 3

**Answer:** C

<details><summary>Solution</summary>

$$1 - {}^n{C_0}{\left( {{1 \over 3}} \right)^0}{\left( {{2 \over 3}} \right)^n} > {5 \over 6}$$

$${1 \over 6} > {\left( {{2 \over 3}} \right)^n}\,\, \Rightarrow \,\,0.1666 > {\left( {{2 \over 3}} \right)^n}$$

$${n_{\min }} = 5$$

</details>

---

### Q215. (JEE MAIN 2019 · medium)

An unbiased coin is tossed. If the outcome is a head then a pair of unbiased dice is rolled and the sum of the numbers obtained on them is noted. If the toss of the coin results in tail then a card from a well-shuffled pack of nine cards numbered 1, 2, 3, ……, 9 is randomly picked and the number on the card is noted. The probability that the noted number is either 7 or 8 is :

A. $${{19} \over {36}}$$
B. $${{15} \over {72}}$$
C. $${{13} \over {36}}$$
D. $${{19} \over {72}}$$

**Answer:** D

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/bI7E4RshlKcIu2wdV/xIqwrYt1hS4IELTl3VCkgmR4vmaYU/DfHML9XD7Sf69KWebbyL46/image.png)

$$P\left( A \right) = {1 \over 2} \times {{11} \over {36}} + {1 \over 2} \times {2 \over 9} = {{19} \over {72}}$$

</details>

---

### Q216. (JEE MAIN 2019 · medium)

An urn contains 5 red and 2 green balls. A ball is drawn at random from the urn. If the drawn ball is green, then a red ball is added to the urn and if the drawn ball is red, then a green ball is added to the urn; the original ball is not returned to the urn. Now, a second ball is drawn at random from it. The probability that the second ball is red, is :

A. $${{21} \over {49}}$$
B. $${{27} \over {49}}$$
C. $${{26} \over {49}}$$
D. $${{32} \over {49}}$$

**Answer:** D

<details><summary>Solution</summary>

5 Red and 2 green balls

P(one red ball) = $${5 \over 7}$$

P(one green ball) = $${2 \over 7}$$

**Case I : **

If drawn ball is green than a red ball is added

$$\left( {\matrix{
   {6{\mathop{\rm Re}\nolimits} d}  \cr 
   {1\,Green}  \cr 

 } } \right)$$ P (red ball) = $${6 \over 7}$$

**Case II : **

If drawn ball is red than a green ball is added

$$\left( {\matrix{
   {4{\mathop{\rm Re}\nolimits} d}  \cr 
   {3\,Green}  \cr 

 } } \right)$$ P (red ball) = $${4 \over 7}$$

P (2^{nd} red ball) = $${5 \over 7}$$ $$ \times {4 \over 7} + {2 \over 7} \times {6 \over 7}$$ = $${{32} \over {49}}$$

</details>

---

### Q217. (JEE MAIN 2019 · easy)

Two cards are drawn successively with replacement from a well-shuffled deck of 52 cards. Let X denote the random variable of number of aces obtained in the two drawn cards. Then  P(X = 1) + P (X = 2) equals :

A. $$25 \over 169$$
B. $$49\over 169$$
C. $$24 \over 169$$
D. $$52 \over 169$$

**Answer:** A

<details><summary>Solution</summary>

P (X = 1) means out of two drawn cards one card is ace. 

and P(X = 2) means both the drawn cards are ace.

$$ \therefore $$  P(X = 1) = first card is ace or 2nd card is ace.

= A _ $$+$$ _ A

= $${4 \over {52}} \times {{48} \over {52}} + {{48} \over {52}} \times {4 \over {52}}$$

= $$2 \times {4 \over {52}} \times {{48} \over {52}}$$

P(X = 2) = First and second both cards arc ace.

= A   A

= $${4 \over {52}} \times {4 \over {52}}$$

$$ \therefore $$  P(X = 1) + P(X = 2)

= $$2 \times {4 \over {52}} \times {{48} \over {52}} + {4 \over {52}} \times {4 \over {52}}$$

= $${{25} \over {169}}$$

</details>

---

### Q218. (JEE ADVANCED 2019 · hard)

Let S be the sample space of all 3 $$ \times $$ 3 matrices with entries from the set {0, 1}. Let the events E_{1} and E_{2} be given by

E_{1} = {A$$ \in $$S : det A = 0} and

E_{2} = {A$$ \in $$S : sum of entries of A is 7}.

If a matrix is chosen at random from S, then the conditional probability P(E_{1} | E_{2}) equals ...............


**Answer:** 0.5

<details><summary>Solution</summary>

Given sample space (S) of al 3 $$ \times $$ 3 matrices with entries from the set {0, 1} and events

E_{1} = {A$$ \in $$S : det(A) = 0} and

E_{2} = {A$$ \in $$S : sum of entries of A is 7}.

For event E_{2}, means sum of entries of matrix A is 7, then we need seven 1s and two 0s.

$$ \therefore $$ Number of different possible matrices = $${{9!} \over {7!2!}}$$

$$ \Rightarrow $$ n(E_{2}) = 36

For event E_{1}, |A| = 0, both the zeroes must be in same row/column.

$$ \therefore $$ Number of matrices such that their determinant is zero = $$6 \times {{3!} \over {2!}}$$ = 18 = $$n({E_1} \cap {E_2})$$

$$ \therefore $$ Required probability,

$$P\left( {{{{E_1}} \over {{E_2}}}} \right) = {{n({E_1} \cap {E_2})} \over {n({E_2})}}$$

$$ = {{18} \over {36}}$$

$$ = {1 \over 2} = 0.50$$

</details>

---

### Q219. (JEE ADVANCED 2019 · medium)

There are three bags B_{1}, B_{2} and B_{3}. The bag B_{1} contains 5 red and 5 green balls, B_{2} contains 3 red and 5 green balls, and B_{3} contains 5 red and 3 green balls. Bags B_{1}, B_{2} and B_{3} have probabilities $${3 \over {10}}$$, $${3 \over {10}}$$ and $${4 \over {10}}$$ respectively of being chosen. A bag is selected at random and a ball is chosen at random from the bag. Then which of the following options is/are correct?

A. Probability that the chosen ball is green, given that the selected bag is B_{3}, equals $${3 \over 8}$$.
B. Probability that the selected bag is B_{3}, given that the chosen ball is green, equals $${5 \over 13}$$.
C. Probability that the chosen ball is green equals $${39 \over 80}$$.
D. Probability that the selected bag is B_{3} and the chosen ball is green equals $${3 \over 10}$$.

**Answer:** A

<details><summary>Solution</summary>

It is given that there are three bags B_{1}, B_{2} and B_{3} and probabilities of being chosen B_{1}, B_{2} and B_{3} are respectively.

$$ \therefore $$ $$P({B_1}) = {3 \over {10}},\,P({B_2}) = {3 \over {10}}$$ and $$P({B_3}) = {4 \over {10}}$$.

 ![](https://imagex.cdn.examgoal.net/1kswgu50b/c947dfee-8913-45ad-9961-1a6ce7d0f9ea/cfeb11c0-085e-11ec-b113-c51967274113/file-1kswgu50c.jpeg) 

Now, probability that the chosen ball is green, given that selected bag is

$${B_3} = P\left( {{G \over {{B_3}}}} \right) = {3 \over 8}$$

Now, probability that the selected bag is B_{3}, given that the chosen ball is green = $$P\left( {{{{B_3}} \over G}} \right)$$

$$ = {{P\left( {{G \over {{B_3}}}} \right)P({B_3})} \over {P\left( {{G \over {{B_1}}}} \right)P({B_1}) + P\left( {{G \over {{B_2}}}} \right)P({B_2}) + P\left( {{G \over {{B_3}}}} \right)P({B_3})}}$$

[by Baye's theorem]

= $${{\left( {{3 \over 8} \times {4 \over {10}}} \right)} \over {\left( {{5 \over {10}} \times {3 \over {10}}} \right) + \left( {{5 \over 8} \times {3 \over {10}}} \right) + \left( {{3 \over 8} \times {4 \over {10}}} \right)}}$$

$$ = {{{1 \over 2}} \over {{1 \over 2} + {5 \over 8} + {1 \over 2}}} = {4 \over {13}}$$

Now, probability that the chosen ball is green = P(G)

= $$P({B_1})P\left( {{G \over {{B_1}}}} \right) + P({B_2})P\left( {{G \over {{B_2}}}} \right) + P({B_3})P\left( {{G \over {{B_3}}}} \right)$$

[By using theorem of total probability]

= $$\left( {{3 \over {10}} \times {5 \over {10}}} \right) + \left( {{3 \over {10}} \times {5 \over 8}} \right) + \left( {{4 \over {10}} \times {3 \over 8}} \right)$$

= $${3 \over {20}} + {3 \over {16}} + {3 \over {20}} = {{12 + 15 + 12} \over {80}} = {{39} \over {80}}$$

Now, probability that the selected bag is B_{3} and the chosen ball is green

= $$P({B_3}) \times P\left( {{G \over {{B_3}}}} \right) = {4 \over {10}} \times {3 \over 8} = {3 \over {20}}$$

Hence, options (a) and (c) are correct.

</details>

---

### Q220. (JEE MAIN 2018 · medium)

Two different families A and B are blessed with equal numbe of children. There are 3 tickets to be distributed amongst the children of these families so that no child gets more than one ticket. If the probability that all the tickets go to the children of the family B is $${1 \over {12}},$$ then the number of children in each family is :

A. 3
B. 4
C. 5
D. 6

**Answer:** C

<details><summary>Solution</summary>

Let the number of children in each  family  be x. 

Thus the total number of children in both  the families are 2x 

Now, it is given that 3 tickets are distributed amongst  the children of these two families. 

Thus, the probability  that all the three tickets go to the children in family B

= $${{{}^x{C_3}} \over {{}^{2x}{C_3}}}$$ = $${1 \over {12}}$$

$$ \Rightarrow $$ $$\,\,\,$$  $${{x\left( {x - 1} \right)\left( {x - 2} \right)} \over {2x\left( {2x - 1} \right)\left( {2x - 2} \right)}}$$ = $${1 \over {12}}$$

$$ \Rightarrow $$  $${{\left( {x - 2} \right)} \over {\left( {2x - 1} \right)}}$$ = $${1 \over 6}$$

Thus,  the number of children in each family is 5.

</details>

---

### Q221. (JEE MAIN 2018 · medium)

Let A, B and C be three events, which are pair-wise independent and $$\overrightarrow E $$ denotes the completement of an event E. If $$P\left( {A \cap B \cap C} \right) = 0$$ and $$P\left( C \right) > 0,$$ then $$P\left[ {\left( {\overline A  \cap \overline B } \right)\left| C \right.} \right]$$ is equal to :

A. $$P\left( {\overline A } \right) - P\left( B \right)$$
B. $$P\left( A \right) + P\left( {\overline B } \right)$$
C. $$P\left( {\overline A } \right) - P\left( {\overline B } \right)$$
D. $$P\left( {\overline A } \right) + P\left( {\overline B } \right)$$

**Answer:** A

<details><summary>Solution</summary>

Here, $$P\left( {\overline A  \cap \overline B \left| C \right.} \right) = {{P\left( {\overline A  \cap \overline B  \cap C} \right)} \over {P\left( C \right)}}$$

= $${{P\left[ {\left( {\overline {A \cup B} } \right) \cap C} \right]} \over {P\left( C \right)}}$$

= $${{P\left[ {C - \left( {A \cup B} \right)} \right]} \over {P\left( C \right)}}$$

= $${{P\left( C \right) - P\left( {A \cap C} \right) - P\left( {B \cap C} \right) + P\left( {A \cap B \cap C} \right)} \over {P\left( C \right)}}$$

= $${{P\left( C \right) - P\left( {A \cap C} \right) - P\left( {B \cap C} \right)} \over {P\left( C \right)}}$$ ($$ \because $$$$\left. {P\left( {A \cap B \cap C} \right) = 0} \right)$$ 

= $${{P\left( C \right) - P\left( A \right).P(C) - P\left( B \right).P(C)} \over {P\left( C \right)}}$$

[$$ \because $$ A, B and C are independent events]

= 1 - P(A) - P(B)

= $$P\left( {\overline A } \right)$$ - P(B) or $$P\left( {\overline B } \right)$$ - P(A)

</details>

---

### Q222. (JEE MAIN 2018 · medium)

A bag contains 4 red and 6 black balls. A ball is drawn at random from the bag, its colour is observed and
this ball along with two additional balls of the same colour are returned to the bag. If now a ball is drawn at
random from the bag, then the probability that this drawn ball is red, is :

A. $${3 \over 4}$$
B. $${3 \over 10}$$
C. $${2 \over 5}$$
D. $${1 \over 5}$$

**Answer:** C

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/FRHuFr5edm6Tja4Gu/yJLnWIShoB9ykwqjLQu8SsxaY6a5c/8HbYlkf1aBJy58JNefAXaD/image.png) 

If we follow path 1, then probability of getting 1st ball black $$ = {6 \over {10}}$$ and probability of getting 2nd ball red when there is 4 R and 8 B balls = $${4 \over {12}}$$.

So, the probability of getting 1st ball black and 2nd ball red = $${6 \over {10}} \times {4 \over {12}}$$.

If we follow path 2, then the probability of getting 1st ball red $$ = {4 \over {10}}$$ and probability of getting 2nd ball red when in the bag there is 6 red and 6 black balls = $${6 \over {12}}$$

$$\therefore\,\,\,$$  Probability of getting 2nd ball as red 

$$ = {6 \over {10}} \times {4 \over {12}} + {4 \over {10}} \times {6 \over {12}}$$

$$ = {1 \over 5} + {1 \over 5}$$

$$ = {2 \over 5}$$

</details>

---

### Q223. (JEE MAIN 2018 · medium)

A player X has a biased coin whose probability of showing heads is p and a player Y has a fair coin. They start playing a game with their own coins and play alternately. The player who throws a head first is a winner. If X starts the game, and the probability of winning the game by both the players is equal, then the value of 'p' is :

A. $${1 \over 5}$$
B. $${1 \over 3}$$
C. $${2 \over 5}$$
D. $${1 \over 4}$$

**Answer:** B

<details><summary>Solution</summary>

P(X getting head) = p

$$ \therefore $$ P(X getting tail) = 1 - p

P(Y getting head) = P(Y getting tail) = $${1 \over 2}$$

P(X wins) = p + (1 - p)$${1 \over 2}$$p + (1 - p)$${1 \over 2}$$(1 - p)$${1 \over 2}$$p + ...

= $${p \over {1 - \left( {{{1 - p} \over 2}} \right)}}$$

= $${{2p} \over {1 + p}}$$

P(Y win) = (1 - p)$${1 \over 2}$$ + (1 - p)$${1 \over 2}$$(1 - p)$${1 \over 2}$$ + ...

= $$\left( {{{1 - p} \over 2}} \right).{p \over {1 - \left( {{{1 - p} \over 2}} \right)}} = {{1 - p} \over {1 + p}}$$

According to question,

P(X wins) = P(Y wins)

$$ \therefore $$ $${{2p} \over {1 + p}}$$ = $${{1 - p} \over {1 + p}}$$

$$ \Rightarrow $$ 3p = 1

$$ \Rightarrow $$ p = $${1 \over 3}$$

</details>

---

### Q224. (JEE MAIN 2018 · medium)

A box 'A' contains $$2$$ white, $$3$$ red and $$2$$ black balls. Another box 'B' contains $$4$$ white, $$2$$ red and $$3$$ black balls. If two balls are drawn at random, without eplacement, from a randomly selected box and one ball turns out to be white while the other ball turns out to be red,  then the probability that both balls are drawn from box 'B' is :

A. $${9 \over {16}}$$
B. $${7 \over {16}}$$
C. $${9 \over {32}}$$
D. $${7 \over {8}}$$

**Answer:** B

<details><summary>Solution</summary>

Probability of drawing a white ball and then a red ball 

from bag  B is given by 
$${{{}^4{C_1} \times {}^2{C_1}} \over {{}^9{C_2}}}$$ = $${2 \over 9}$$

Probability of drawing a white ball and then a red ball 

from bag A is given by $${{{}^2{C_1} \times {}^3{C_1}} \over {{}^7{C_2}}}$$ = $${2 \over 7}$$

Hence, the probability of drawing a white ball and then 

a red ball from bag B = $${{{2 \over 9}} \over {{2 \over 7} + {2 \over 9}}}$$ = $${{2 \times 7} \over {18 + 14}}$$ = $${7 \over {16}}$$

</details>

---

### Q225. (JEE ADVANCED 2018 · medium)

There are five students S_{1}, S_{2}, S_{3}, S_{4} and S_{5} in a music class and for them there are five seats R_{1}, R_{2}, R_{3}, R_{4} and R_{5} arranged in a row, where initially the seat R_{i} is allotted to the student S_{i}, i = 1, 2, 3, 4, 5. But, on the examination day, the five students are randomly allotted the five seats.

(There are two questions based on Paragraph "A", the question given below is one of them)

The probability that, on the examination day, the student S_{1} gets the previously allotted seat R_{1}, and NONE of the remaining students gets the seat previously allotted to him/her is

A. $${3 \over {40}}$$
B. $${1 \over 8}$$
C. $${7 \over 40}$$
D. $${1 \over 5}$$

**Answer:** A

<details><summary>Solution</summary>

Here, five students S_{1}, S_{1}, S_{3}, S_{4} and S_{5} and five seats R_{1}, R_{2}, R_{3}, R_{4} and R_{5}

$$ \therefore $$ Total number of arrangement of sitting five students is 5! = 120

Here, S_{1} gets previously allotted seat R_{1}

$$ \therefore $$ S_{2}, S_{3}, S_{4} and S_{5} not get previously seats. 

Total number of way S_{2}, S_{3}, S_{4} and S_{5} not get previously seats is

$$4!\left( {1 - {1 \over {1!}} + {1 \over {2!}} - {1 \over {3!}} + {1 \over {4!}}} \right)$$

$$ = 24\left( {1 - 1 + {1 \over 2} - {1 \over 6} + {1 \over {24}}} \right)$$

$$ = 24\left( {{{12 - 4 + 1} \over {24}}} \right) = 9$$

$$ \therefore $$ Required probability = $${9 \over {120}} = {3 \over {40}}$$

</details>

---

### Q226. (JEE ADVANCED 2018 · hard)

There are five students S_{1}, S_{2}, S_{3}, S_{4} and S_{5} in a music class and for them there are five seats R_{1}, R_{2}, R_{3}, R_{4} and R_{5} arranged in a row, where initially the seat R_{i} is allotted to the student S_{i}, i = 1, 2, 3, 4, 5. But, on the examination day, the five students are randomly allotted the five seats.

(There are two questions based on Paragraph "A", the question given below is one of them)

For i = 1, 2, 3, 4, let T_{i} denote the event that the students S_{i} and S_{i+1} do NOT sit adjacent to each other on the day of the examination. Then, the probability of the event $${T_1} \cap {T_2} \cap {T_3} \cap {T_4}$$ is

A. $${1 \over {15}}$$
B. $${1 \over {10}}$$
C. $${7 \over {60}}$$
D. $${1 \over {5}}$$

**Answer:** C

<details><summary>Solution</summary>

Here, $$n({T_1} \cap {T_2} \cap {T_3} \cap {T_4})$$ = Total $$ - n(\overline {{T_1}}  \cup \overline {{T_2}}  \cup \overline {{T_3}}  \cup \overline {{T_4}} )$$

$$ \Rightarrow $$ $$n({T_1} \cap {T_2} \cap {T_3} \cap {T_4})$$

$$ = 5! - [{}^4{C_1}4!2!\, - ({}^3{C_1}3!2! + {}^3{C_1}3!2!2!) + ({}^2{C_1}2!2!\, + \,{}^4{C_1}2.2!) - 2]$$

$$ \Rightarrow $$ $$n({T_1} \cap {T_2} \cap {T_3} \cap {T_4})$$

$$ = 120 - [192 - (36 + 72) + (8 + 16) - 2]$$

$$ = 120 - [192 - 108 + 24 - 2] = 14$$

$$ \therefore $$ Required probability = $${{14} \over {120}} = {7 \over {60}}$$

</details>

---

### Q227. (JEE MAIN 2017 · medium)

Let E and F be two independent events. The probability that both E and F happen is $${1 \over {12}}$$ and the probability that neither E nor F happens is $${1 \over {2}}$$, then a value of $${{P\left( E \right)} \over {P\left( F \right)}}$$ is :

A. $${4 \over 3}$$
B. $${3 \over 2}$$
C. $${1 \over 3}$$
D. $${5 \over 12}$$

**Answer:** A

<details><summary>Solution</summary>

Let P(E) = x and P(F) = y

Now, $$P(E \cap F) = {1 \over {12}}$$

$$ \Rightarrow P(E)P(F) = {1 \over {12}}$$

$$ \Rightarrow xy = {1 \over {12}}$$

Also, $$P(E' \cap F') = {1 \over 2}$$

$$ \Rightarrow (1 - P(E))(1 - P(F)) = {1 \over 2}$$

$$ \Rightarrow (1 - x)(1 - y) = {1 \over 2}$$

$$ \Rightarrow 1 - x - y + xy = {1 \over 2}$$

$$ \Rightarrow x + y = 1 + xy - {1 \over 2}$$

$$ \Rightarrow x + y = 1 + {1 \over {12}} - {1 \over 2}$$

$$ \Rightarrow x + y = {1 \over 2} + {1 \over {12}} = {7 \over {12}}$$ ........ (1)

Now,

$${(x - y)^2} = {(x + y)^2} - 4xy$$

$$ \Rightarrow {(x - y)^2} = {{49} \over {144}} - {1 \over 3} \Rightarrow {{49 - 98} \over {144}} \Rightarrow {1 \over {144}}$$

$$ \Rightarrow (x - y) = {1 \over {12}} \Rightarrow x - y = {1 \over 2}$$ ........ (2)

From Eqs. (1) and (2), we get

$$(x + y)(x - y) = {7 \over {12}} + {1 \over {12}}$$

$$ \Rightarrow x = {4 \over {12}};y = {3 \over {12}}$$

$$ \Rightarrow {x \over y} = {4 \over 3} = {{P(E)} \over {P(F)}}$$

</details>

---

### Q228. (JEE MAIN 2017 · medium)

From a group of 10 men and 5 women, four member committees are to be formed each of which must contain at least one woman. Then the probability for these committees to have more women than men, is :

A. $${{21} \over {220}}$$
B. $${{3} \over {11}}$$
C. $${{1} \over {11}}$$
D. $${{2} \over {23}}$$

**Answer:** C

<details><summary>Solution</summary>

The number of ways to form a committee having at least one woman is

$$ = {}^5{C_1} \times {}^{10}{C_3} + {}^5{C_2} \times {}^{10}{C_2} + {}^5{C_3} \times {}^{10}{C_1} + {}^5{C_4}$$

$$ = {{5!} \over {4!}} \times {{10!} \over {7! \times 3!}} + {{5!} \over {2!3!}} \times {{10!} \over {8!2!}} + {{5!} \over {3!2!}} \times {{10!} \over {9!1!}} + {{5!} \over {4!}}$$

$$ = 5 \times {{10 \times 9 \times 8} \over {3 \times 2}} + {{5 \times 4} \over {2 \times 1}} \times {{10 \times 9} \over 2} + {{5 \times 4} \over {2 \times 1}} \times 10 + 5$$

$$ = 600 + 450 + 100 + 5 = 1155$$

The number of ways to form a committee having more women than men is

$${}^5{C_2} \times {}^{10}{C_2} + {}^5{C_4} = {{5!} \over {6!2!}} \times {{10!} \over {9!}} + {{5!} \over {4!}}$$

$$ = 10 \times 10 + 5 = 105$$

Therefore, the probability for the committees to have more women than men is

$${{105} \over {1155}} = {1 \over {11}}$$

</details>

---

### Q229. (JEE MAIN 2017 · easy)

An unbiased coin is tossed eight times. The probability of obtaining at least one head and at least one tail is :

A. $${{255} \over {256}}$$
B. $${{127} \over {128}}$$
C. $${{63} \over {64}}$$
D. $${{1} \over {2}}$$

**Answer:** B

<details><summary>Solution</summary>

An unbiased coin is tossed 8 times which is same as 8 coins tossed 1 times. 

$$\therefore\,\,\,$$ Possible no. of out come = 2^{8}

$$\therefore\,\,\,$$ Sample space = 2^{8}

Here in this condition, all head or all tail out come is not acceptable.

No. of times all head can occur 

(H H H H H H H H) = 1

$$\therefore\,\,\,$$ Probability (all head) = $${1 \over {{2^8}}}$$ = $${1 \over {256}}$$ 

No. of times all tail can occur 

(T T T T T T T T) = 1

$$\therefore\,\,\,$$ Probability (all tail) = $${1 \over {{2^8}}}$$ = $${{1 \over {256}}}$$

$$\therefore\,\,\,$$ Required probability 

= 1 $$-$$ (P (All head)  + P (All tail))

= 1 $$-$$ ( $${{1 \over {256}}}$$ + $${{1 \over {256}}}$$)

= 1 $$-$$ $${{1 \over {128}}}$$

= $${{127} \over {128}}$$

</details>

---

### Q230. (JEE MAIN 2017 · easy)

Three persons P, Q and R independently try to hit a target. I the probabilities of their hitting the target are $${3 \over 4},{1 \over 2}$$ and $${5 \over 8}$$ respectively, then the probability that the target is hit by P or Q but not by R is :

A. $${{21} \over {64}}$$
B. $${{9} \over {64}}$$
C. $${{15} \over {64}}$$
D. $${{39} \over {64}}$$

**Answer:** A

<details><summary>Solution</summary>

We have the following probabilities:

$$\bullet$$ The probability that the target is hit by the person P is $${3 \over 4}$$.

$$\bullet$$ The probability that the target is not hit by the person P is $$1 - {3 \over 4} = {1 \over 4}$$.

$$\bullet$$ The probability that the target is hit by the person Q is $${1 \over 2}$$.

$$\bullet$$ The probability that the target is not hit by the person Q is $$1 - {1 \over 2} = {1 \over 2}$$.

$$\bullet$$ The probability that the target is hit by the person R is $${5 \over 8}$$.

$$\bullet$$ The probability that the target is not hit by the person R is $$1 - {5 \over 8} = {3 \over 8}$$.

Here, we have used the fact that if the probability of occurrence of an event is p, then the probability of non-occurrence of an event is $$q = 1 - p$$.

Therefore, the probability that the target is hit by P or Q and not by R is

(Probability that the target is hit by P and not by Q and R) + (Probability that the target is hit by Q and not by P and R) + (Probability that the target is hit by both P and Q and not by R)

$$ = \left( {{3 \over 4}} \right)\left( {{1 \over 2}} \right)\left( {{3 \over 8}} \right) + \left( {{1 \over 4}} \right)\left( {{1 \over 2}} \right)\left( {{3 \over 8}} \right) + \left( {{3 \over 4}} \right)\left( {{1 \over 2}} \right)\left( {{3 \over 8}} \right)$$

$$ = {9 \over {64}} + {3 \over {64}} + {9 \over {64}} = {{9 + 3 + 9} \over {64}} = {{21} \over {64}}$$

</details>

---

### Q231. (JEE MAIN 2017 · medium)

For three events A, B and C, 

P(Exactly one of A or B occurs) 
= P(Exactly one of B or C occurs) 
= P
(Exactly one of C or A occurs) = $${1 \over 4}$$
 
and P(All the three events occur simultaneously) = $${1 \over {16}}$$.

 Then the
probability that at least one of the events occurs, is :

A. $${7 \over {16}}$$
B. $${7 \over {64}}$$
C. $${3 \over {16}}$$
D. $${7 \over {32}}$$

**Answer:** A

<details><summary>Solution</summary>

Given, P (A $$ \cap $$ B $$ \cap $$ C) = $${1 \over {16}}$$

P (exactly one of A or B occurs)

= P(A) + P (B) – 2P (A $$ \cap $$ B) = $${1 \over 4}$$ .....(1)

P (Exactly one of B or C occurs)

= P(B) + P (C) – 2P (B $$ \cap $$ C) = $${1 \over 4}$$ .....(2)

P (Exactly one of C or A occurs)

= P(C) + P(A) – 2P (C $$ \cap $$ A) = $${1 \over 4}$$ .....(3)

Adding (1), (2) and (3),we get

2[ P(A) + P(B) + P (C) - P (A $$ \cap $$ B)

- P (B $$ \cap $$ C) - P (C $$ \cap $$ A)] = $${3 \over 4}$$

$$ \Rightarrow $$ P(A) + P(B) + P (C) - P (A $$ \cap $$ B)

- P (B $$ \cap $$ C) - P (C $$ \cap $$ A) = $${3 \over 8}$$

$$ \therefore $$ P(atleast one event occurs)

=  P (A $$ \cup $$ B $$ \cup $$ C)

= P(A) + P(B) + P (C) - P (A $$ \cap $$ B)

- P (B $$ \cap $$ C) - P (C $$ \cap $$ A) + P (A $$ \cap $$ B $$ \cap $$ C)

= $${3 \over 8} + {1 \over {16}}$$ = $${7 \over {16}}$$

</details>

---

### Q232. (JEE MAIN 2017 · easy)

A box contains 15 green and 10 yellow balls. If 10 balls are randomly drawn, one-by-one, with
replacement, then the variance of the number of green balls drawn is :

A. 6
B. 4
C. $${6 \over {25}}$$
D. $${{12} \over 5}$$

**Answer:** D

<details><summary>Solution</summary>

We can apply binomial probability distribution

n = 10

p = Probability of drawing a green ball = $${{15} \over {25}}$$ = $${3 \over 5}$$

Also q = 1 - $${3 \over 5}$$ = $${2 \over 5}$$

Variance = npq

= $$10 \times {3 \over 5} \times {2 \over 5}$$ = $${{12} \over 5}$$

</details>

---

### Q233. (JEE MAIN 2017 · medium)

If two different numbers are taken from the set {0, 1, 2, 3, ........, 10}; then the probability that their sum as
well as absolute difference are both multiple of 4, is :

A. $${{12} \over {55}}$$
B. $${{14} \over {45}}$$
C. $${{7} \over {55}}$$
D. $${{6} \over {55}}$$

**Answer:** D

<details><summary>Solution</summary>

Let A = {0, 1, 2, 3, 4, ......., 10}

Total number of ways of selecting 2 different numbers from A is

n (S) = ^{11}C_{2} = 55, where 'S' denotes sample space

Let E be the given event

$$ \therefore $$ E = {(0, 4), (0, 8), (2, 6), (2, 10), (4, 8), (6, 10)}

$$ \Rightarrow $$ n (E) = 6

$$ \therefore $$ P(E) = $${{n\left( E \right)} \over {n\left( S \right)}}$$ = $${6 \over {55}}$$

</details>

---

### Q234. (JEE ADVANCED 2017 · medium)

Three randomly chosen nonnegative integers x, y and z are found to satisfy the equation x + y + z = 10. Then the probability that z is even, is

A. $${1 \over {2}}$$
B. $${36 \over {55}}$$
C. $${6 \over {11}}$$
D. $${5 \over {11}}$$

**Answer:** C

<details><summary>Solution</summary>

To solve this problem, we need to find the total number of possible solutions to the equation $ x + y + z = 10 $ where $ x, y, $ and $ z $ are nonnegative integers.

First, we employ the "stars and bars" method to determine the number of nonnegative integer solutions to this equation. This method states that the number of ways to partition $ n $ identical items (our sum) into $ k $ distinct groups (our variables) is given by:

$$ \binom{n + k - 1}{k - 1} $$

For $ x + y + z = 10 $, we have $ n = 10 $ and $ k = 3 $. Plugging into the formula, we get:

$$ \binom{10 + 3 - 1}{3 - 1} = \binom{12}{2} $$

We calculate the binomial coefficient:

$$ \binom{12}{2} = \frac{12 \times 11}{2 \times 1} = 66 $$

So, there are 66 possible solutions to the equation $ x + y + z = 10 $.

Next, we need to find the number of solutions for which $ z $ is even. Let $ z = 2k $ where $ k $ is a nonnegative integer. Then the equation becomes:

$$ x + y + 2k = 10 $$

Rearranging it, we get:

$$ x + y = 10 - 2k $$

Here, $ 10 - 2k $ must be nonnegative, so $ k $ can take values $ 0, 1, 2, 3, 4, 5 $ making total 6 possible values of k.

For each value of $ k $, $ x + y $ must equal the corresponding $ 10 - 2k $. The number of nonnegative integer solutions to $ x + y = m $ for any nonnegative integer $ m $ is given by:

$$ \binom{m + 1}{1} = m + 1 $$

We will sum the solutions for each valid $ k $:

When $ k = 0 $: $ x + y = 10 $, the number of solutions is $ 11 $.

When $ k = 1 $: $ x + y = 8 $, the number of solutions is $ 9 $.

When $ k = 2 $: $ x + y = 6 $, the number of solutions is $ 7 $.

When $ k = 3 $: $ x + y = 4 $, the number of solutions is $ 5 $.

When $ k = 4 $: $ x + y = 2 $, the number of solutions is $ 3 $.

When $ k = 5 $: $ x + y = 0 $, the number of solutions is $ 1 $.

Summing these, we get:

$$ 11 + 9 + 7 + 5 + 3 + 1 = 36 $$

Thus, there are 36 solutions where $ z $ is even out of a total of 66 solutions. Hence, the probability that $ z $ is even is given by:

$$ \frac{36}{66} = \frac{6}{11} $$

Thus, the correct answer is:

Option C: $$ \frac{6}{11} $$

</details>

---

### Q235. (JEE ADVANCED 2017 · easy)

Let X and Y be two events such that $$P(X) = {1 \over 3}$$, $$P(X|Y) = {1 \over 2}$$ and $$P(Y|X) = {2 \over 5}$$. Then

A. $$P(Y) = {4 \over {15}}$$
B. $$P(X'|Y) = {1 \over 2}$$
C. $$P(X \cup Y) = {2 \over 5}$$
D. $$P(X \cap Y) = {1 \over 5}$$

**Answer:** A

<details><summary>Solution</summary>

$$P(X) = {1 \over 3}$$

$$P\left( {{X \over Y}} \right) = {{P(X \cap Y)} \over {P(Y)}} = {1 \over 2}$$

$$P\left( {{Y \over X}} \right) = {{P(X \cap Y)} \over {P(X)}} = {2 \over 5}$$

$$P(X \cap Y) = {2 \over {15}}$$

$$P(Y) = {4 \over {15}}$$

$$P\left( {{{X'} \over Y}} \right) = {{P(Y) - P(X \cap Y)} \over {P(Y)}}$$

$$ = {{{4 \over {15}} - {2 \over {15}}} \over {{4 \over {15}}}} = {1 \over 2}$$

$$P(X \cup Y) = $$$${1 \over 3} + {4 \over {15}} - {2 \over {15}}$$

$$ = {7 \over {15}} = {7 \over {15}}$$

</details>

---

### Q236. (JEE MAIN 2016 · easy)

An experiment succeeds twice as often as it fails. The probability of at least 5 successes in the six trials of this experiment is :

A. $${{240} \over {729}}$$
B. $${{192} \over {729}}$$
C. $${{256} \over {729}}$$
D. $${{496} \over {729}}$$

**Answer:** C

<details><summary>Solution</summary>

Probability of fail, P(F) = p

$$ \therefore $$   Probability of success, P(S) = 2p

We know, 

p + 2Pp = 1

$$ \Rightarrow $$   p = $${1 \over 3}$$

$$ \therefore $$   Now, probability of at least 5 success in 6 trials,

P(x $$ \ge $$ 5)

= P(x = 5) + P (x = 6)

= ^{6}C_{5} $${\left( {{2 \over 3}} \right)^5}{\left( {{1 \over 3}} \right)^1}{ + ^6}{C_6}{\left( {{2 \over 3}} \right)^6}{\left( {{1 \over 3}} \right)^o}$$

= $${\left( {{2 \over 3}} \right)^5}\left( {{6 \over 3} + {2 \over 3}} \right)$$

= $${{256} \over {729}}$$

</details>

---

### Q237. (JEE MAIN 2016 · medium)

If A and B are any two events such that P(A) = $${2 \over 5}$$ and P (A $$ \cap $$ B) = $${3 \over {20}}$$, hen the conditional probability,  P(A $$\left| {} \right.$$(A' $$ \cup $$ B')), where A' denotes the complement of A, is equal to :

A. $${1 \over 4}$$
B. $${5 \over 17}$$
C. $${8 \over 17}$$
D. $${11 \over 20}$$

**Answer:** B

<details><summary>Solution</summary>

$$P\left( {{A \over {A' \cup B'}}} \right)$$

$$ = {{P\left[ {A \cap \left( {A' \cup B'} \right)} \right]} \over {P\left( {A' \cap B'} \right)}}$$

$$ = {{P\left[ {\left( {A \cap A'} \right) \cup \left( {A \cap B'} \right)} \right]} \over {P\left( {A \cap B} \right)'}}$$

$$\left[ \, \right.$$As   $$\left. {\left( {A \cap B} \right)' = A' \cap B'} \right]$$

$$ = {{P\left( {A \cap B'} \right)} \over {P\left( {A \cap B} \right)'}}$$

As   $$A \cap A' = \phi $$

$$ \therefore $$   $$\phi  \cup \left( {A \cap B'} \right) = A \cap B'$$

$$ = {{P\left( A \right) - P\left( {A \cap B} \right)} \over {1 - P\left( {A \cap B} \right)}}$$

$$\left[ \, \right.$$As   $$A \cap B' = A - \left( {A \cap B} \right)$$

and   $$\left. {\left( {A \cap B} \right)' = 1 - \left( {A \cap B} \right)} \right]$$

Given  $$P\left( A \right) = {2 \over 5}$$

and   $$P\left( {A \cap B} \right) = {3 \over {20}}$$

$$ = {{{2 \over 5} - {3 \over {20}}} \over {1 - {3 \over {20}}}}$$

$$ = {{{{8 - 3} \over {20}}} \over {{{17} \over {20}}}}$$

$$ = {5 \over {17}}$$

</details>

---

### Q238. (JEE MAIN 2016 · medium)

Let two fair six-faced dice $$A$$ and $$B$$ be thrown simultaneously. If $${E_1}$$ is the event that die $$A$$ shows up four, $${E_2}$$ is the event that die $$B$$ shows up two and $${E_3}$$ is the event that the sum of numbers on both dice is odd, then which of the following statements is $$NOT$$ true?

A. $${E_1}$$ and $${E_2}$$ are independent.
B. $${E_2}$$ and $${E_3}$$ are independent.
C. $${E_1}$$ and $${E_3}$$ are independent.
D. $${E_1},$$ $${E_2}$$ and $${E_3}$$ are independent.

**Answer:** D

<details><summary>Solution</summary>

Total possible outcome with two six faced dice = 6^{2} = 36

When dice A shows up 4, the possible cases are

E_{1} = { (4, 1) (4, 2) (4, 3) (4, 4) (4, 5) (4, 6) } = 6 cases

$$\therefore$$ $$P\left( {{E_1}} \right) = {6 \over {36}} = {1 \over 6}$$

 When dice B shows up 2, the possible cases are

E_{2} = { (1, 2) (2, 2) (3, 2) (4, 2) (5, 2) (6, 2) } = 6 cases

$$P\left( {{E_2}} \right) = {6 \over {36}} = {1 \over 6}$$

$${E_1} \cap {E_2}$$ = Common in both in E_{1} and E_{2} = { (4, 2) }

$$P\left( {{E_1} \cap {E_2}} \right) = {1 \over {36}}$$

And $$P\left( {{E_1}} \right)$$.$$P\left( {{E_2}} \right)$$ = $${1 \over 6}$$.$${1 \over 6}$$ = $${1 \over 36}$$

$$\therefore$$$$P\left( {{E_1} \cap {E_2}} \right)$$ = $$P\left( {{E_1}} \right)$$.$$P\left( {{E_2}} \right)$$

$$\therefore$$ E_{1} and E_{2} are independent.

$${E_3}$$ = [ (1, 2), (1, 4), (1, 6),

           (2, 1), (2, 3), (2, 5),

           (3, 2), (3, 4),  (3, 6),

           (4, 1), (4, 3), (4, 5),

           (5, 2), (5, 4), (5, 6),

           (6, 1),  (6, 3), (6, 5) ] = 18 cases

$${E_1} \cap {E_3}$$ = { (4, 1) (4, 3) (4, 5) } = 3 cases

$$\therefore$$ $$P\left( {{E_1} \cap {E_3}} \right) = {3 \over {36}} = {1 \over {12}}$$ = $${1 \over 6} \times {1 \over 2}$$ = $$P\left( {{E_1}} \right)$$ $$ \times $$ $$P\left( {{E_3}} \right)$$

$$\therefore$$ E_{1} and E_{3} are independent.

$${E_2} \cap {E_3}$$ = { (1, 2) (3, 2) (5, 2) } = 3 cases

$$\therefore$$ $$P\left( {{E_2} \cap {E_3}} \right) = {3 \over {36}} = {1 \over {12}}$$ = $${1 \over 6} \times {1 \over 2}$$ = $$P\left( {{E_2}} \right)$$ $$ \times $$ $$P\left( {{E_3}} \right)$$

$$\therefore$$ E_{2} and E_{3} are independent.

$${E_1} \cap {E_2} \cap {E_3}$$ = 0

$$\therefore$$ $$P\left( {{E_1} \cap {E_2} \cap {E_3}} \right)$$ = 0

$$P\left( {{E_1}} \right) \times $$ $$P\left( {{E_2}} \right) \times $$$$P\left( {{E_3}} \right)$$ = $${1 \over 6}$$ $$ \times $$ $${1 \over 6}$$ $$ \times $$ $${1 \over 2}$$ = $${1 \over {72}}$$

$$\therefore$$ $${E_1},$$ $${E_2}$$ and $${E_3}$$ are not independent.

$$\therefore$$ Option (D) is correct.

</details>

---

### Q239. (JEE ADVANCED 2016 · medium)

Football teams $${T_1}$$ and $${T_2}$$ have to play two games against each other. It is assumed that the outcomes of the two games are independent. The probabilities of $${T_1}$$ winning, drawing and losing a game against $${T_2}$$ are $${1 \over 2},{1 \over 6}$$ and $${1 \over 3}$$  respectively. Each team gets $$3$$ points for a win, $$1$$ point for a draw and $$0$$ point for a loss in a game. Let $$X$$ and $$Y$$ denote the total points scored by teams $${T_1}$$  and $${T_2}$$  respectively after two games.
$$\,\,\,\,P\,\left( {X > Y} \right)$$ is

A. $${1 \over 4}$$
B. $${5 \over 12}$$
C. $${1 \over 2}$$
D. $${7 \over 12}$$

**Answer:** B

<details><summary>Solution</summary>

$$\bullet$$ Probability of wining of T_{1} against T_{2} is = 1/2.

$$\bullet$$ Probability of drawing of T_{1} against T_{2} is = 1/6.

$$\bullet$$ Probability of losing of T_{1} against T_{2} is = 1/3.

$$\bullet$$3 points for win.

$$\bullet$$1 point for draw.

$$\bullet$$ 0 point for loss.

Here, P(X > Y) = P(T_{1} win) P(T_{1} win) + P(T_{1} win) P(draw) + P(draw) P(T_{1} win)

$$ = \left( {{1 \over 2} \times {1 \over 2}} \right) + \left( {{1 \over 2} \times {1 \over 6}} \right) + \left( {{1 \over 6} \times {1 \over 2}} \right) = {5 \over {12}}$$

</details>

---

### Q240. (JEE ADVANCED 2016 · medium)

Football teams $${T_1}$$ and $${T_2}$$ have to play two games against each other. It is assumed that the outcomes of the two games are independent. The probabilities of $${T_1}$$ winning, drawing and losing a game against $${T_2}$$ are $${1 \over 2},{1 \over 6}$$ and $${1 \over 3}$$  respectively. Each team gets $$3$$ points for a win, $$1$$ point for a draw and $$0$$ point for a loss in a game. Let $$X$$ and $$Y$$ denote the total points scored by teams $${T_1}$$  and $${T_2}$$  respectively after two games.
$$P\,\left( {X = Y} \right)$$ is

A. $${{11} \over {36}}$$
B. $${{1} \over {3}}$$
C. $${{13} \over {36}}$$
D. $${{1} \over {2}}$$

**Answer:** C

<details><summary>Solution</summary>

$$\bullet$$ Probability of wining of T_{1} against T_{2} = 1/2.

$$\bullet$$ Probability of drawing of T_{1} against T_{2} is = 1/6.

$$\bullet$$ Probability of losing of T_{1} against T_{2} is = 1/3.

$$\bullet$$ 3 points for win.

$$\bullet$$ 1 point for draw.

$$\bullet$$ 0 point for loss.

P[X = Y] = P(draw) . P(draw) + P(T_{1} win) P(T_{2} win) + P(T_{2} win) . P(T_{1} win)

= (1/6 $$\times$$ 1/6) + (1/2 $$\times$$ 1/3) + (1/3 $$\times$$ 1/2) = 13/36

</details>

---

### Q241. (JEE ADVANCED 2016 · medium)

A computer producing factory has only two plants $${T_1}$$ and $${T_2}.$$ Plant $${T_1}$$ produces $$20$$% and plant $${T_2}$$ produces $$80$$% of the total computers produced. $$7$$% of computers produced in the factory turn out to be defective.  It is known that $$P$$ (computer turns out to be defective given that it is produced in plant $${T_1}$$)

$$ = 10P$$ (computer turns out to be defective given that it is produced in plant $${T_2}$$),

where $$P(E)$$ denotes the probability of an event $$E$$. A computer produced in the factory is randomly selected and it does not turn out to be defective. Then the probability that it is produced in plant $${T_2}$$ is

A. $${{36} \over {73}}$$
B. $${{47} \over {79}}$$
C. $${{78} \over {93}}$$
D. $${{75} \over {83}}$$

**Answer:** C

<details><summary>Solution</summary>

Let $P_1$ be the defective computers that are produced from plant $T_1$ and $P_2$ be that from plant $T_2$.

The total percentage of the defective computers produced is $7 \%$.

Now, $P_1=10 P$ and $P_2=P$.

The computers produced that are defective:

$$
\begin{gathered}
\frac{20}{100} \times P_1+\frac{80}{100} \times P_2=\frac{7}{100} \\\\
20 P_1+80 P_2=7 \\\\
200 P+80 P=7 \\\\
P=\frac{7}{280}=\frac{1}{40}
\end{gathered}
$$

Now, the probability of the defective products is calculated as follows:

$$
\frac{20}{100} P_1+\frac{80}{100} P_2=\frac{20}{100} \times \frac{1}{4}+\frac{80}{100} \times \frac{1}{40}=\frac{28}{400}=\frac{7}{100}
$$

The probability of producing NOT defective computers is

$$
1-\frac{7}{100}=\frac{93}{100}
$$

The probability that plant $T_2$ produces NOT defective computers is calculated as follows:

$$
\frac{(80 / 100) \times(39 / 40)}{(93 / 100)}=\frac{78}{93}
$$

</details>

---

### Q242. (JEE MAIN 2015 · medium)

If $$12$$ different balls are to be placed in $$3$$ identical boxes, then the probability that one of the boxes contains exactly $$3$$ balls is :

A. $$220{\left( {{1 \over 3}} \right)^{12}}$$
B. $$22{\left( {{1 \over 3}} \right)^{11}}$$
C. $${{55} \over 3}{\left( {{2 \over 3}} \right)^{11}}$$
D. $$55{\left( {{2 \over 3}} \right)^{10}}$$

**Answer:** C

<details><summary>Solution</summary>

1^{st} ball can go any of the 3 boxes. So total choices for 1^{st} ball = 3

2^{nd} ball can also go any of the 3 boxes. So total choices for 2^{nd} ball = 3

.

.

.

.

12^{th} ball can go any of the 3 boxes. So total choices for 12^{th} ball = 3

Total choices for all 12 balls = $$3 \times $$$$3 \times $$$$3 \times $$.................12 times = 3^{12}.

Now question says choose 3 balls from 12 balls. So no of ways = $${}^{12}{C_3}$$ ways.

And then put it in a box. No of ways we can put = $${}^{12}{C_3} \times 1$$ ways.

Now we have 9 balls left and we have to put those 9 balls in the remaining 2 boxes.

Each ball can go to any of the 2 boxes, so for each ball there is 2 choices.

$$\therefore$$ Total ways for 9 balls = 2^{9}

$$\therefore$$ Total ways we can put those 12 balls in the boxes = $${}^{12}{C_3} \times 1 \times {2^9}$$

$$\therefore$$ Required probability = $${{{}^{12}{C_3} \times 1 \times {2^9}} \over {{3^{12}}}}$$ = $${{55} \over 3}{\left( {{2 \over 3}} \right)^{11}}$$

So option (C) is correct.

</details>

---

### Q243. (JEE ADVANCED 2015 · medium)

The minimum number of times a fair coin needs to be tossed, so that the probability of getting at least two heads is at least $$0.96,$$ is


**Answer:** 8

<details><summary>Solution</summary>

Let the coin is tossed $$n$$ times.

$$\because p$$ (at least 2 heads) $$=1-[p$$ (one heads) $$+p$$ (No heads)$$\}$$

As we know, by binominal probability theorem the probability of getting $$r$$ success in $$n$$ trials with $$p$$ being the probability of success and $$q$$ be the probability of failure, is given by $${ }^n \mathrm{C}_r(p)^r(q)^{n-r}$$.

Let head be considered as the success and tail be the failure probability of getting head in a toss $$=p=\frac{1}{2}$$ and probability of getting tail in a toss $$=q=\frac{1}{2}$$

$$\begin{aligned}
& \therefore \mathrm{P}(\text { one head })={ }^n \mathrm{C}_1\left(\frac{1}{2}\right)^1\left(\frac{1}{2}\right)^{n-1} \\
& ={ }^n \mathrm{C}_1\left(\frac{1}{2}\right)^n \\
& \Rightarrow \mathrm{P} \text { (one head) }=n\left(\frac{1}{2}\right)^n \\
& \text { Similarly, } \mathrm{P}(\text {No heads})={ }^n \mathrm{C}_0\left(\frac{1}{2}\right)^0\left(\frac{1}{2}\right)^n \\
& \Rightarrow \mathrm{P}(\text { No heads })=\left(\frac{1}{2}\right)^n \quad\left\{\because n_{c_o}=1\right\} \\
& \therefore \mathrm{P} \text { (at least } 2 \text { heads) }=1-\left\{n\left(\frac{1}{2}\right)^n+\left(\frac{1}{2}\right)^n\right\}
\end{aligned}$$

$$\begin{aligned}
& \qquad=1-\frac{(n+1)}{2^n} \\
& \because P(\text { at least } 2 \text { heads }) \geq 0.96 \\
& \Rightarrow 1-\frac{(n+1)}{2^n} \geq 0.96 \\
& \Rightarrow 0.04 \geq \frac{n+1}{2^n} \\
& \Rightarrow \frac{1}{25} \geq \frac{n+1}{2^n} \\
& \Rightarrow \frac{2^n}{n+1} \geq 25 \\
& \Rightarrow n \geq 8
\end{aligned}$$

So, the minimum number of times a fair coin to be tossed is 8.

Hint:

(i) P (at least 2 heads) $$=1-\{\mathrm{P}$$ (one head} + $$\mathrm{P}$$(No heads)}

(ii) Use binomial probability theorem and simplify it.

</details>

---

### Q244. (JEE ADVANCED 2015 · medium)

Let $${n_1}$$ and $${n_2}$$ be the number of red and black balls, respectively, in box $${\rm I}$$.  Let $${n_3}$$ and $${n_4}$$ be the number of red and black balls, respectively, in box $${\rm I}{\rm I}.$$
A ball is drawn at random from box $${\rm I}$$ and transferred to box $${\rm I}$$$${\rm I}.$$  If the probability of drawing a red ball from box $${\rm I},$$  after this transfer, is $${1 \over 3},$$ then the correct option(s) with the possible values of $${n_1}$$ and $${n_2}$$ is(are)

A. $${n_1} = 4$$ and $${n_2} = 6$$
B. $${n_1} = 2$$ and $${n_2} = 3$$
C. $${n_1} = 10$$ and $${n_2} = 20$$
D. $${n_1} = 3$$ and $${n_2} = 6$$

**Answer:** C

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l0why4o7/2f40fe1a-7d7e-4794-9fde-81248187b1ff/e30e5190-a6c4-11ec-b979-0d1c868c8af2/file-1l0why4o9.png)

$$\therefore$$ P (drawing red ball from B_{1}) = $${1 \over 3}$$

$$ \Rightarrow \left( {{{{n_1} - 1} \over {{n_1} + {n_2} - 1}}} \right)\left( {{{{n_1}} \over {{n_1} + {n_2}}}} \right) + \left( {{{{n_2}} \over {{n_1} + {n_2}}}} \right)\left( {{{{n_1}} \over {{n_1} + {n_2} - 1}}} \right) = {1 \over 3}$$

$$ \Rightarrow {{n_1^2 + {n_1}{n_2} - {n_1}} \over {({n_1} + {n_2})({n_1} + {n_2} - 1)}} = {1 \over 3}$$

Clearly, options (c) and (d) satisfy.

</details>

---

### Q245. (JEE ADVANCED 2015 · medium)

Let $${n_1}$$ and $${n_2}$$ be the number of red and black balls, respectively, in box $${\rm I}$$.  Let $${n_3}$$ and $${n_4}$$ be the number of red and black balls, respectively, in box $${\rm I}{\rm I}.$$
One of the two boxes, box $${\rm I}$$ and box  $${\rm I}{\rm I},$$ was selected at random and a ball was drawn randomly out of this box. The ball was found to be red. If the probability that this red ball was drawn from box $${\rm I}{\rm I}$$ is $${1 \over 3},$$ then the correct option(s) with the possible values of $${n_1}$$ $${n_2},$$ $${n_3}$$ and $${n_4}$$ is (are)

A. $${n_1} = 3,{n_2} = 3,{n_3} = 5,{n_4} = 15$$
B. $${n_1} = 3,{n_2} = 6,{n_3} = 10,{n_4} = 50$$
C. $${n_1} = 8,{n_2} = 6,{n_3} = 5,{n_4} = 20$$
D. $${n_1} = 6,{n_2} = 12,{n_3} = 5,{n_4} = 20$$

**Answer:** A

<details><summary>Solution</summary>

Box I : red balls $$\to$$ n_{1}

black balls $$\to$$ n_{2}

Box II : red balls $$\to$$ n_{3}

black balls $$\to$$ n_{4}

$$P(R) = {1 \over 2}.{{{n_1}} \over {{n_1} + {n_2}}} + {1 \over 2}.{{{n_3}} \over {{n_3} + {n_4}}}$$

P(Box II / R) $$ = {{{1 \over 2}.{{{n_3}} \over {{n_3} + {n_4}}}} \over {{1 \over 2}.{{{n_1}} \over {{n_1} + {n_2}}} + {1 \over 2}.{{{n_3}} \over {{n_3} + {n_4}}}}}$$

$$ = {1 \over {1 + \left( {{{{{{n_1}} \over {{n_1} + {n_2}}}} \over {{{{n_3}} \over {{n_3} + {n_4}}}}}} \right)}} = {1 \over 3}$$

Thus, $${{{n_1}} \over {{n_1} + {n_2}}} = 2{{{n_3}} \over {{n_3} + {n_4}}}$$

i.e. $$2\left( {1 + {{{n_2}} \over {{n_1}}}} \right) = 1 + {{{n_4}} \over {{n_3}}}$$ i.e. $${{{n_4}} \over {{n_3}}} - 2{{{n_2}} \over {{n_1}}} = 1$$

</details>

---

### Q246. (JEE MAIN 2014 · medium)

Let $$A$$ and $$B$$ be two events such that $$P\left( {\overline {A \cup B} } \right) = {1 \over 6},\,P\left( { {A \cap B} } \right) = {1 \over 4}$$ and $$P\left( {\overline A } \right) = {1 \over 4},$$ where $$\overline A $$ stands for the complement of the event $$A$$. Then the events $$A$$ and $$B$$ are :

A. independent but not equally likely.
B. independent and equally likely.
C. mutually exclusive and independent.
D. equally likely but not independent.

**Answer:** A

<details><summary>Solution</summary>

$$P(\overline {A \cup B} ) = {1 \over 6}$$

or, $$1 - P(A \cup B) = {1 \over 6}$$

$$\therefore$$ $$P(A \cup B) = 1 - {1 \over 6} = {5 \over 6};$$ $$P(A \cap B) = {1 \over 4}$$; and $$P(\overline A ) = {1 \over 4};$$

$$\therefore$$ $$P(A) = 1 - P(\overline A ) = 1 - {1 \over 4} = {3 \over 4}$$

We know, $$P(A \cup B) = P(A) + P(B) - P(A \cap B)$$

or, $${5 \over 6} = {3 \over 4} + P(B) - {1 \over 4}$$

or, $$P(B) = {5 \over 6} - {1 \over 2} = {1 \over 3}$$

Now, $$P(A)\,.\,P(B) = {3 \over 4}.\,{1 \over 3} = {1 \over 4} = P(A \cap B)$$

i.e., events A and B are mutually independent.

Since the probability of A and B are different, so they are not equally likely events.

Therefore, (A) is the correct option.

</details>

---

### Q247. (JEE ADVANCED 2014 · medium)

Three boys and two girls stand in a queue.  The probability, that the number of boys ahead of every girl is at least one more than the number of girls ahead of her, is

A. $${1 \over 2}$$
B. $${1 \over 3}$$
C. $${2 \over 3}$$
D. $${3 \over 4}$$

**Answer:** A

<details><summary>Solution</summary>

Given, 3 boys and 2 girls stand in a queue.

Sample space $$n(s)=\left| \!{\underline {\,
  {5} \,}} \right.=120$$

According to the given condition, following cases may arise.

BGGBB $$\quad \left| \!{\underline {\,
  {3} \,}} \right. \left| \!{\underline {\,
  {2} \,}} \right.$$

GGBBB $$\quad \left| \!{\underline {\,
  {3} \,}} \right. \left| \!{\underline {\,
  {2} \,}} \right.$$

GBGBB $$\quad \left| \!{\underline {\,
  {3} \,}} \right. \left| \!{\underline {\,
  {2} \,}} \right.$$

GBBGB $$\quad \left| \!{\underline {\,
  {3} \,}} \right. \left| \!{\underline {\,
  {2} \,}} \right.$$

BGBGB $$\quad \left| \!{\underline {\,
  {3} \,}} \right. \left| \!{\underline {\,
  {2} \,}} \right.$$

So, number of favorable ways $$=5\left| \!{\underline {\,
  {3} \,}} \right. \left| \!{\underline {\,
  {2} \,}} \right.=60$$

Required probability $$=\frac{60}{120}=\frac{1}{2}$$

</details>

---

### Q248. (JEE ADVANCED 2014 · medium)

Box $$1$$ contains three cards bearing numbers $$1,2,3;$$ box $$2$$ contains five cards bearing numbers $$1,2,3,4,5;$$ and box $$3$$ contains seven cards bearing numbers $$1,2,3,4,5,6,7.$$ A card is drawn from each of the boxes. Let $${x_i}$$ be number on the card drawn from the $${i^{th}}$$ box, $$i=1,2,3.$$
The probability that $${x_1} + {x_2} + {x_3}$$ is odd, is

A. $${{29} \over {105}}$$
B. $${{53} \over {105}}$$
C. $${{57} \over {105}}$$
D. $${{1} \over {2}}$$

**Answer:** B

<details><summary>Solution</summary>

Given three Boxes:

![](https://app-content.cdn.examgoal.net/image/jaoe38c1lzqnnm2e/e55dba28-b1b7-4ef0-9016-729b59e167bd/13bb2160-587a-11ef-8932-d58c32ea8111/file-jaoe38c1lzqnnm2f.png)

Given, that a card is drow from each Box and $$x_i$$ denote the number on the card drawn from $$i^{\text {tht }}$$ box, $$i=1,2,3$$.

Sample space $$={ }^3 \mathrm{C}_1 .{ }^5 \mathrm{C}_1 .{ }^7 \mathrm{C}_1=3 \cdot 5 \cdot 7=105$$.

Let A be the event when $$x_1+x_2+x_3$$ is odd.

Case I: When all $$x_1, x_2, x_3$$ are odd

No. of ways $$={ }^2 \mathrm{C}_1 .{ }^3 \mathrm{C}_1 .{ }^4 \mathrm{C}_1=2.3 \cdot 4=24$$

Case II: When $$x_1$$ is odd and $$x_2, x_3$$ are even

No. of ways $$={ }^2 \mathrm{C}_1 .{ }^2 \mathrm{C}_1 .{ }^3 \mathrm{C}_1=12$$

Case III: When $$x_2$$ is odd and $$x_1, x_3$$ are even

No. of ways $$={ }^1 \mathrm{C}_1 .{ }^3 \mathrm{C}_1 .{ }^3 \mathrm{C}_1=9$$

Case IV: When $$x_3$$ is odd and $$x_1, x_2$$ are even

No. of ways $$={ }^1 \mathrm{C}_1 .{ }^2 \mathrm{C}_1 . \mathrm{C}_1 \mathrm{C}_1=8$$

No. of favorable cases for A is

$$\begin{aligned}
24+12+9+8 & =53 \\
\text { Required Probability } & =\mathrm{P}(\mathrm{A})=\frac{53}{105}
\end{aligned}$$

Hint:

Recall that sum of three numbers is odd only when

(i) All three numbers are odd.

(ii) Two numbers are even and one is odd.

</details>

---

### Q249. (JEE ADVANCED 2014 · medium)

Box $$1$$ contains three cards bearing numbers $$1,2,3;$$ box $$2$$ contains five cards bearing numbers $$1,2,3,4,5;$$ and box $$3$$ contains seven cards bearing numbers $$1,2,3,4,5,6,7.$$ A card is drawn from each of the boxes. Let $${x_i}$$ be number on the card drawn from the $${i^{th}}$$ box, $$i=1,2,3.$$
The probability that $${x_1},$$, $${x_2},$$ $${x_3}$$ are in an arithmetic progression, is

A. $${{9} \over {105}}$$
B. $${{10} \over {105}}$$
C. $${{11} \over {105}}$$
D. $${{7} \over {105}}$$

**Answer:** C

<details><summary>Solution</summary>

Given three Boxes :

![](https://app-content.cdn.examgoal.net/image/jaoe38c1lzqnnm2e/e55dba28-b1b7-4ef0-9016-729b59e167bd/13bb2160-587a-11ef-8932-d58c32ea8111/file-jaoe38c1lzqnnm2f.png)

Given, that a card is drow from each box and $$x_i$$ denote the number on the card drawn from $$i^{\text {th }}$$ box, $$i=1,2,3$$.

Sample Space $$={ }^3 \mathrm{C}_1 .{ }^5 \mathrm{C}_1 .{ }^7 \mathrm{C}_1=3 \cdot 5 \cdot 7=105$$.

Let B be the event when $$x_1, x_2, x_3$$ are in A.P.

$$\Rightarrow 2 x_2=x_1+x_3$$

Here, $$x_1+x_3$$ is even number and for every even value of $$x_1+x_3$$ there is only one possible value of $$x_2$$

$$x_1+x_2$$ is even in two cases

Case I: When both $$x_1$$ and $$x_2$$ are even

No. of ways $$={ }^1 \mathrm{C}_1$$. $${ }^3 \mathrm{C}_{1=}=3$$

Case II: When both $$x_1$$ and $$x_2$$ are odd

No. of ways $$={ }^2 \mathrm{C}_1 .{ }^4 \mathrm{C}_1=2 \times 4=8$$

Number of favorable cases for $$\mathrm{B}=3+8=11$$

Required probability $$=\frac{11}{105}$$

Hint:

$$2 x_2=x_1+x_3$$ indicate, $$x_1+x_3$$ is even and for every even value of $$x_1+x_3$$ there is only one possible value of $$x_2$$. Now, $$x_1+x_3$$ is even in two cases:

(i) When both $$x_1$$ and $$x_2$$ are even.

(ii) When both $$x_1$$ and $$x_2$$ are odd.

</details>

---

### Q250. (JEE MAIN 2013 · easy)

A multiple choice examination has $$5$$ questions. Each question has three alternative answers of which exactly one is correct. The probability that a student will get $$4$$ or more correct answers just by guessing is :

A. $${{17} \over {{3^5}}}$$
B. $${{13} \over {{3^5}}}$$
C. $${{11} \over {{3^5}}}$$
D. $${{10} \over {{3^5}}}$$

**Answer:** C

<details><summary>Solution</summary>

Each question has 3 alternative and exactly one is correct.

$$\therefore$$ Probability of giving correct answer P(correct) = $${1 \over 3}$$

$$\therefore$$ Probability of giving wrong answer P(wrong) = $${2 \over 3}$$

Here student give 4 or more correct answer.

$$\therefore$$ Student give either 4 correct answer or 5 correct answer.

Using Binomial Distribution,

Required probability = $${}^5{C_4}{\left( {{1 \over 3}} \right)^4}{\left( {{2 \over 3}} \right)^1}$$ + $${}^5{C_5}{\left( {{1 \over 3}} \right)^5}{\left( {{2 \over 3}} \right)^0}$$ = $${{11} \over {{3^5}}}$$

</details>

---

### Q251. (JEE ADVANCED 2013 · medium)

A box $${B_1}$$ contains $$1$$ white ball, $$3$$ red balls and $$2$$ black balls. Another box $${B_2}$$ contains $$2$$ white balls, $$3$$ red balls and $$4$$ black balls. A third box $${B_3}$$ contains $$3$$ white balls, $$4$$ red balls and $$5$$ black balls.
If $$1$$ ball is drawn from each of the boxex $${B_1},$$ $${B_2}$$ and $${B_3},$$ the probability that all $$3$$ drawn balls are of the same colour is

A. $${{82} \over {648}}$$
B. $${{90} \over {648}}$$
C. $${{558} \over {648}}$$
D. $${{566} \over {648}}$$

**Answer:** A

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1lzs0mr4d/4b39c2e8-8581-4db8-94cd-557fe19eccaf/9b27a7d0-5939-11ef-8ba0-f97c84f62bab/file-jaoe38c1lzs0mr4e.png)

$$\begin{aligned}
& \text { Let } \mathrm{P} \text { be the probability of same colour balls } \\
& \text { drawn from each boxes } \mathrm{B}_1, \mathrm{~B}_2, \mathrm{~B}_3 \\
& \therefore \quad \mathrm{P}=\mathrm{P} \text { (all are white) }+\mathrm{P} \text { (all are red) }+\mathrm{P} \text { (all } \\
& \quad \text { are Black) } \\
& \Rightarrow P=\frac{1}{6} \times \frac{2}{9} \times \frac{3}{12}+\frac{3}{6} \times \frac{3}{9} \times \frac{4}{12}+\frac{2}{6} \times \frac{4}{9} \times \frac{5}{12} \\
& \Rightarrow P=\frac{6}{648}+\frac{36}{648}+\frac{40}{648} \\
& \Rightarrow P=\frac{82}{648}
\end{aligned}$$

Hints:

The probability of one ball is drawn from each boxes $$B_1, B_2, B_3$$ is equal to the sum of probabilities of all are white balls, all are red balls and all are Black balls.

</details>

---

### Q252. (JEE ADVANCED 2013 · medium)

A box $${B_1}$$ contains $$1$$ white ball, $$3$$ red balls and $$2$$ black balls. Another box $${B_2}$$ contains $$2$$ white balls, $$3$$ red balls and $$4$$ black balls. A third box $${B_3}$$ contains $$3$$ white balls, $$4$$ red balls and $$5$$ black balls.
 If $$2$$ balls are drawn (without replacement) from a randomly selected box and one of the balls is white and the other ball is red, the probability that these $$2$$ balls are drawn from box $${B_2}$$ is

A. $${{116} \over {181}}$$
B. $${{126} \over {181}}$$
C. $${{65} \over {181}}$$
D. $${{55} \over {181}}$$

**Answer:** D

<details><summary>Solution</summary>

Let $$E$$ be the event of one white and one red balls $$A_1, A_2, A_3$$ be the events of both balls are from box $$\mathrm{B}_1, \mathrm{~B}_2, \mathrm{~B}_3$$ respectively

Now, the probability of one white and one red both balls are drawn from box $$B_2$$ is $$P\left(\frac{A_2}{E}\right)$$.

$$\Rightarrow P\left(\frac{A_2}{E}\right)=\frac{P\left(A_2 \cap E\right)}{P(E)}$$

$$\begin{aligned}
& \Rightarrow P\left(\frac{A_2}{E}\right)=\frac{P\left(A_2\right) \cdot P\left(\frac{E}{A_2}\right)}{P\left(A_1\right) \cdot P\left(\frac{E}{A_1}\right)+P\left(A_2\right).\mathrm{P}\left(\frac{\mathrm{E}}{\mathrm{A}_2}\right)+\mathrm{P}\left(\mathrm{A}_3\right) \cdot \mathrm{P}\left(\frac{\mathrm{E}}{\mathrm{A}_3}\right)} \\
& \Rightarrow \mathrm{P}\left(\frac{\mathrm{A}_2}{\mathrm{E}}\right)=\frac{\frac{1}{3} \times \frac{{ }^2 \mathrm{C}_1 \cdot{ }^3 \mathrm{C}_1}{{ }^9 \mathrm{C}_2}}{\frac{1}{3} \times \frac{{ }^1 \mathrm{C}_1 \cdot{ }^3 \mathrm{C}_1}{{ }^6 \mathrm{C}_2}+\frac{1}{3} \times \frac{{ }^2 \mathrm{C}_1 \cdot{ }^3 \mathrm{C}_1}{{ }^9 \mathrm{C}_2}+\frac{1}{3} \times \frac{{ }^3 \mathrm{C}_1 \cdot{ }^4 \mathrm{C}_1}{{ }^{12} \mathrm{C}_2} } \\
& \Rightarrow \mathrm{P}\left(\frac{\mathrm{A}_2}{\mathrm{E}}\right)=\frac{\frac{1}{6}}{\frac{1}{5}+\frac{1}{6}+\frac{2}{11}} \\
& \Rightarrow \mathrm{P}\left(\frac{\mathrm{A}_2}{\mathrm{E}}\right)=\frac{55}{181} \\
\end{aligned}$$

Hints:

$$\Rightarrow$$ Recall the Bay's theorem

$$
\begin{gathered}
P\left(\frac{A_2}{E}\right)=\frac{P\left(A_2\right) \cdot P\left(\frac{E}{A_2}\right)}{P\left(A_1\right) \cdot P\left(\frac{E}{A}\right)+P\left(A_2\right) \cdot P\left(\frac{E}{A_2}\right)+P\left(A_3\right) \cdot P\left(\frac{E}{A_3}\right)}\\
\end{gathered}$$

</details>

---

### Q253. (JEE ADVANCED 2013 · easy)

Four persons independently solve a certain problem correctly with probabilities $${1 \over 2},{3 \over 4},{1 \over 4},{1 \over 8}.$$ Then the probability that the problem is solved correctly by at least one of them is

A. $${{235} \over {256}}$$
B. $${{21} \over {256}}$$
C. $${{3} \over {256}}$$
D. $${{253} \over {256}}$$

**Answer:** A

<details><summary>Solution</summary>

Let A, B, C, D are the events of solving a problem.

Given: $$\mathrm{P}(\mathrm{A})=\frac{1}{2}, \mathrm{P}(\mathrm{B})=\frac{3}{4}, \mathrm{P}(\mathrm{C})=\frac{1}{4}, \mathrm{P}(\mathrm{D})=\frac{1}{8}$$

Also given A, B, C, D are independent events.

Let P is the probability of solved by at least one person.

$$\Rightarrow \mathrm{P}=1-$$ (Probability that none of the person can solve the problem)

$$\begin{aligned}
& \Rightarrow \mathrm{P}=1-\mathrm{P}(\overline{\mathrm{A}} \cap \overline{\mathrm{B}} \cap \overline{\mathrm{C}} \cap \overline{\mathrm{D}}) \\
& \Rightarrow \mathrm{P}=1-\mathrm{P}(\overline{\mathrm{A}}) \cdot \mathrm{P}(\overline{\mathrm{B}}) \cdot \mathrm{P}(\overline{\mathrm{C}}) \cdot \mathrm{P}(\overline{\mathrm{D}}) \\
& \Rightarrow \mathrm{P}=1-(1-\mathrm{P}(\mathrm{A}))(1-\mathrm{P}(\mathrm{B}))(1-\mathrm{P}(\mathrm{C}))(1-\mathrm{P}(\mathrm{D})) \\
& \Rightarrow \mathrm{P}=1-\left(1-\frac{1}{2}\right)\left(1-\frac{3}{4}\right)\left(1-\frac{1}{4}\right)\left(1-\frac{1}{8}\right) \\
& \Rightarrow \mathrm{P}=1-\frac{1}{2} \times \frac{1}{4} \times \frac{3}{4} \times \frac{7}{8} \\
& \Rightarrow \mathrm{P}=1-\frac{21}{256}\\
& \Rightarrow \mathrm{P}=\frac{235}{256}
\end{aligned}$$

Hints:

$$\Rightarrow$$ (i) If $$A$$ and $$B$$ are independent events, then

$$\begin{aligned}
& \rightarrow \mathrm{P}(\mathrm{A} \cap \mathrm{B})=\mathrm{P}(\mathrm{A}) \cdot \mathrm{P}(\mathrm{B}) \\
& \rightarrow \mathrm{P}(\overline{\mathrm{A}} \cap \overline{\mathrm{B}})=\mathrm{P}(\overline{\mathrm{A}}) \cdot \mathrm{P}(\overline{\mathrm{B}})=(1-\mathrm{P}(\mathrm{A}))(1-\mathrm{P}(\mathrm{B})) \\
& \rightarrow \mathrm{P}(\overline{\mathrm{A}} \cap \mathrm{B})=\mathrm{P}(\overline{\mathrm{A}}) \cdot \mathrm{P}(\mathrm{B})=(1-\mathrm{P}(\mathrm{A})) \mathrm{P}(\mathrm{B}) \\
& \rightarrow \mathrm{P}(\mathrm{A} \cap \overline{\mathrm{B}})=\mathrm{P}(\mathrm{A}) \cdot \mathrm{P}(\overline{\mathrm{B}})=\mathrm{P}(\mathrm{A}) \cdot(1-\mathrm{P}(\mathrm{B}))
\end{aligned}$$

(ii) Probability of at least one person can solve the problem $$= 1-$$ Probability that none of the persons can solve that problem.

</details>

---

### Q254. (JEE ADVANCED 2013 · hard)

Of the three independent events $${E_1},{E_2}$$ and $${E_3},$$ the probability that only $${E_1}$$ occurs is $$\alpha ,$$ only $${E_2}$$ occurs is $$\beta $$ and only $${E_3}$$ occurs is $$\gamma .$$ Let the probability $$p$$ that none of events $${E_1},{E_2}$$ or  $${E_3}$$ occurs satisfy the equations $$\left( {\alpha -2\beta } \right)p = \alpha \beta $$ and $$\left( {\beta  - 3\gamma } \right)p = 2\beta \gamma .$$  All the given probabilities are assumed to lie in the interval $$(0, 1)$$. 
Then $${{\Pr obability\,\,of\,\,occurrence\,\,of\,\,{E_1}} \over {\Pr obability\,\,of\,\,occurrence\,\,of\,\,{E_3}}}$$


**Answer:** 6

<details><summary>Solution</summary>

Given, three independent events $$\mathrm{E}_1, \mathrm{E}_2$$ and $$\mathrm{E}_3$$.

Probability that only

$$\mathrm{E}_1 \text { occurs }=\mathrm{P}\left(\mathrm{E}_1 \cap \overline{\mathrm{E}}_2 \cap \overline{\mathrm{E}}_3\right)=\alpha$$

Probability that only

$$\mathrm{E}_2 \text { occurs }=\mathrm{P}\left(\mathrm{E}_1 \cap \overline{\mathrm{E}}_2 \cap \overline{\mathrm{E}}_3\right)=\beta$$

Probability that only

$$\mathrm{E}_3 \text { occurs }=P\left(\bar{E}_1 \cap \bar{E}_2 \cap E_3\right)=\gamma$$

Probability that none of $$E_1, E_2$$ or $$E_3$$ occurs

$$=P\left(\overline{\mathrm{E}}_1 \cap \overline{\mathrm{E}}_2 \cap \overline{\mathrm{E}}_3\right)=\rho$$

$$\begin{aligned}
& \text { Let } \mathrm{P}\left(\mathrm{E}_1\right)=x, \mathrm{P}\left(\mathrm{E}_2\right)=y \text { and } \mathrm{P}\left(\mathrm{E}_3\right)=z \\
& \alpha=\mathrm{P}\left(\mathrm{E}_1\right) \cdot \mathrm{P}\left(\overline{\mathrm{E}}_2\right) \cdot \mathrm{P}\left(\overline{\mathrm{E}}_3\right) \\
& \Rightarrow \quad \alpha=x(1-y)(1-z) \quad \text{... (i)}\\
& \beta=\mathrm{P}\left(\overline{\mathrm{E}}_1\right) \cdot \mathrm{P}\left(\mathrm{E}_2\right) \cdot \mathrm{P}\left(\overline{\mathrm{E}}_3\right) \\
& \Rightarrow \quad \beta=(1-x) \cdot(y)(1-z) \quad \text{... (ii)}\\
& \gamma=\mathrm{P}\left(\overline{\mathrm{E}}_1\right) \cdot \mathrm{P}\left(\overline{\mathrm{E}}_2\right) \cdot \mathrm{P}\left(\mathrm{E}_3\right) \\
& \Rightarrow \quad \gamma=(1-x)(1-y) z \quad \text{... (iii)}\\
& \rho=\mathrm{P}\left(\overline{\mathrm{E}}_1\right) \cdot \mathrm{P}\left(\overline{\mathrm{E}}_2\right) \cdot \mathrm{P}\left(\overline{\mathrm{E}}_3\right) \\
& \Rightarrow \quad \rho=(1-x)(1-y)(1-z) \quad \text{... (iv)}\\
\end{aligned}$$

Given $$(\alpha-2 \beta) \rho=a \beta$$ and $$(\beta-3 \gamma) \rho=2 b \gamma$$

$$\begin{aligned}
\Rightarrow \quad & {[x(1-y)(1-z)-2(1-x) y(1-z)](1-x) } \\
& (1-y)(1-z) \\
& =x(1-y)(1-z) \cdot(1-x) y(1-z) \text { and } \\
& {[(1-x) y(1-z)-3(1-x)(1-y) z](1-x) } \\
& (1-y)(1-z) \\
& =2(1-x) y(1-z) \cdot(1-x)(1-y) z \\
\Rightarrow \quad & {[x-x y-2 y+2 x y](1-x)(1-y)(1-z)^2 } \\
& =x y(1-x)(1-y)(1-z)^2 \text { and } \\
& {[y-y z-3 z+3 y z](1-x)^2(1-y)(1-z) } \\
& =2 y z(1-x)^2(1-y)(1-z) \\
\Rightarrow \quad & (x-2 y+x y)=x y \text { and }(y-3 z+2 y z)=2 y z \\
\Rightarrow \quad & x=2 y \text { and } y=3 z \\
\Rightarrow \quad & \frac{x}{2}=y=3 z \\
\Rightarrow \quad & \frac{x}{Z}=6
\end{aligned}$$

$$\Rightarrow \frac{\text { Probability of occurrence of } E_1}{\text { Probability of occurrence of } E_3}=\frac{x}{Z}=6$$

Hints :

If $$\mathrm{A}, \mathrm{B}, \mathrm{C}$$ are independent events, then probability of occurrence of only event A

$$=\mathrm{P}(\mathrm{A} \cap \overline{\mathrm{B}} \cap \overline{\mathrm{C}})=\mathrm{P}(\mathrm{A}) \cdot \mathrm{P}(\overline{\mathrm{B}}) \cdot \mathrm{P}(\overline{\mathrm{C}})$$.

</details>

---

### Q255. (JEE MAIN 2012 · medium)

Three numbers are chosen at random without replacement from $$\left\{ {1,2,3,..8} \right\}.$$ The probability that their minimum is $$3,$$ given that their maximum is $$6,$$ is :

A. $${3 \over 8}$$
B. $${1 \over 5}$$
C. $${1 \over 4}$$
D. $${2 \over 5}$$

**Answer:** B

<details><summary>Solution</summary>

Given set S = $$\left\{ {1,2,3,..8} \right\}$$

Choosing 3 numbers from 8 numbers can be done $${{}^8{C_3}}$$ ways.

Choosing 3 numbers from 8 numbers while minimum no is 3 can be done $$1 \times {}^5{C_2}$$ ways.

$$\therefore$$ Probablity P(min = 3) = $${{1 \times {}^5{C_2}} \over {{}^8{C_3}}}\,$$

Choosing 3 numbers from 8 numbers while maximum no is 6 can be done $$1 \times {}^5{C_2}$$ ways.

$$\therefore$$ Probablity P(max = 6) = $${{1 \times {}^5{C_2}} \over {{}^8{C_3}}}\,$$

Choosing 3 numbers from 8 numbers while minimum number 3 and maximum no is 6 can be done $$1 \times {}^2{C_1} \times 1$$ ways.

$$\therefore$$ $$P\left( {\min  = 3 \cap \max  = 6} \right)$$ = $${{1 \times {}^2{C_1} \times 1} \over {{}^8{C_3}}}$$

The probability that their minimum is $$3,$$ given that their maximum is $$6,$$ is :

$$P\left( {{{\min  = 3} \over {\max  = 6}}} \right)$$ 

 
= $${{P\left( {\min  = 3 \cap \max  = 6} \right)} \over {P\left( {\max  = 6} \right)}}$$

= $${{{{{}^2{C_1}} \over {{}^8{C_3}}}} \over {{{{}^5{C_2}} \over {{}^8{C_3}}}}}$$

 = $${{{}^2{C_1}} \over {{}^5{C_2}}}$$

= $${{1 \over 5}}$$

</details>

---

### Q256. (JEE ADVANCED 2012 · easy)

Four fair dice $${D_1,}$$ $${D_2,}$$ $${D_3}$$ and $${D_4}$$ ; each having six faces numbered $$1, 2, 3, 4, 5$$ and $$6$$ are rolled simultaneously. The probability that $${D_4}$$ shows a number appearing on one of $${D_1},$$ $${D_2}$$ and $${D_3}$$ is

A. $${{91} \over {216}}$$
B. $${{108} \over {216}}$$
C. $${{125} \over {216}}$$
D. $${{127} \over {216}}$$

**Answer:** A

<details><summary>Solution</summary>

For the given condition, the sample space $$=6^4$$

For favourable condition

Case I : For $$D_4$$ there are $${ }^6 C_1$$ way. Now, it appears on any one of $$D_1, D_2, D_3$$ i.e. $${ }^3 C_1 \cdot 1$$, for other two there are $$5 \times 5$$ ways.

$$\Rightarrow{ }^6 \mathrm{C}_1 \cdot{ }^3 \mathrm{C}_1 \cdot 1 \cdot 5^2=450 \text { Ways }$$

Case II : For $$\mathrm{D}_4$$ there are $${ }^6 \mathrm{C}_1$$ ways. Now, it appears on any two of $$D_1, D_2, D_3$$ i.e. $${ }^3 \mathrm{C}_2 .1 .1$$, for other one there are 5 ways.

$$\Rightarrow{ }^6 \mathrm{C}_1 \cdot{ }^3 \mathrm{C}_2 \cdot 1^2 \cdot 5=90 \text { Ways }$$

Case III : For $$\mathrm{D}_4$$ there are $${ }^6 \mathrm{C}_1$$ ways. Now, it appears on all i.e. $$1^3$$.

$$\Rightarrow{ }^6 \mathrm{C}_1 \cdot 1^3=6$$

Total number of favourable cases

$$\begin{aligned}
& =450+90+6 \\
& =546 \text { ways }
\end{aligned}$$

Thus, Probability $$=\frac{546}{6^4}=\frac{91}{216}$$

</details>

---

### Q257. (JEE ADVANCED 2012 · easy)

Let $$X$$ and $$Y$$ be two events such that $$P\left( {X|Y} \right) = {1 \over 2},$$ $$P\left( {Y|X} \right) = {1 \over 3}$$ and $$P\left( {X \cap Y} \right) = {1 \over 6}.$$ Which of the following is (are) correct ?

A. $$P\left( {X \cup Y} \right) = {2 \over 3}$$
B. $$X$$ and $$Y$$ are independent
C. $$X$$ and $$Y$$ are not independent
D. $$P\left( {{X^c} \cap Y} \right) = {1 \over 3}$$

**Answer:** A

<details><summary>Solution</summary>

Let's analyze the given conditions and evaluate which options are correct.

Given:

- $$ P(X|Y) = \frac{1}{2} $$

- $$ P(Y|X) = \frac{1}{3} $$

- $$ P(X \cap Y) = \frac{1}{6} $$

Now, let's proceed step by step through each option.

**Option A:** $$ P(X \cup Y) = \frac{2}{3} $$

We can use the formula for the union of two events:

$$ P(X \cup Y) = P(X) + P(Y) - P(X \cap Y) $$

To find $$ P(X) $$ and $$ P(Y) $$, we use the definitions of conditional probability:

$$ P(X|Y) = \frac{P(X \cap Y)}{P(Y)} $$

$$ \frac{1}{2} = \frac{\frac{1}{6}}{P(Y)} $$

$$ P(Y) = \frac{1}{6} \times 2 = \frac{1}{3} $$

Similarly,

$$ P(Y|X) = \frac{P(X \cap Y)}{P(X)} $$

$$ \frac{1}{3} = \frac{\frac{1}{6}}{P(X)} $$

$$ P(X) = \frac{1}{6} \times 3 = \frac{1}{2} $$

Now, substituting these values into the union formula:

$$ P(X \cup Y) = \frac{1}{2} + \frac{1}{3} - \frac{1}{6} $$

To add these fractions, we need a common denominator. The common denominator is 6:

$$ P(X \cup Y) = \frac{3}{6} + \frac{2}{6} - \frac{1}{6} = \frac{4}{6} = \frac{2}{3} $$

Hence, **Option A is correct**.

**Option B:** $$ X $$ and $$ Y $$ are independent

For two events $$ X $$ and $$ Y $$ to be independent, the following condition should hold:

$$ P(X \cap Y) = P(X) \times P(Y) $$

We already found that:

$$ P(X) = \frac{1}{2} $$

$$ P(Y) = \frac{1}{3} $$

$$ P(X \cap Y) = \frac{1}{6} $$

Checking the independence condition:

$$ P(X) \times P(Y) = \frac{1}{2} \times \frac{1}{3} = \frac{1}{6} $$

Since this is equal to $$ P(X \cap Y) $$, $$ X $$ and $$ Y $$ are indeed independent.

Hence, **Option B is correct**.

**Option C:** $$ X $$ and $$ Y $$ are not independent

From the previous analysis, we have shown that $$ X $$ and $$ Y $$ are independent.

Hence, **Option C is not correct**.

**Option D:** $$ P((X^c) \cap Y) = \frac{1}{3} $$

To find $$ P((X^c) \cap Y) $$, we use the fact that:

$$ P(Y) = P((X \cap Y) \cup (X^c \cap Y)) $$

Since $$ (X \cap Y) $$ and $$ (X^c \cap Y) $$ are disjoint events, we can write:

$$ P(Y) = P(X \cap Y) + P(X^c \cap Y) $$

Given:

$$ P(Y) = \frac{1}{3} $$

$$ P(X \cap Y) = \frac{1}{6} $$

Substituting these,

$$ \frac{1}{3} = \frac{1}{6} + P(X^c \cap Y) $$

Solving for $$ P(X^c \cap Y) $$:

$$ P(X^c \cap Y) = \frac{1}{3} - \frac{1}{6} = \frac{2}{6} - \frac{1}{6} = \frac{1}{6} $$

This contradicts Option D, as it says $$ \frac{1}{3} $$.

Hence, **Option D is not correct**.

In conclusion:

**Option A and Option B are correct.**

**Option C and Option D are not correct.**

</details>

---

### Q258. (JEE ADVANCED 2012 · hard)

A ship is fitted with three engines $${E_1},{E_2}$$ and $${E_3}$$. The engines function independently of each other with respective probabilities $${1 \over 2},{1 \over 4}$$ and $${1 \over 4}$$. For the ship to be operational at least two of its engines must function. Let $$X$$ denote the event that the ship is operational and Let $${X_1},{X_2}$$ and $${X_3}$$ denote respectively the events that the engines $${E_1},{E_2}$$ and $${E_3}$$ are functioning. Which of the following is (are) true?

A. $$P\left[ {X_1^c|X} \right] = {3 \over {16}}$$
B. $$P$$ [exactly two engines of the ship are functioning $$\left. {|X} \right] = {7 \over 8}$$
C. $$P\left[ {X|{X_2}} \right] = {5 \over {16}}$$
D. $$P\left[ {X|{X_1}} \right] = {7 \over {16}}$$

**Answer:** D

<details><summary>Solution</summary>

$$\begin{array}{r}
\text { Given, } \mathrm{P}\left(\mathrm{X}_1\right)=\frac{1}{2} \Rightarrow \mathrm{P}\left(\overline{\mathrm{X}}_1\right)=1-\frac{1}{2}=\frac{1}{2} \\
\mathrm{P}\left(\mathrm{X}_2\right)=\frac{1}{4} \Rightarrow \mathrm{P}\left(\bar{X}_2\right)=1-\frac{1}{4}=\frac{3}{4} \\
\mathrm{P}\left(\mathrm{X}_3\right)=\frac{1}{4} \Rightarrow \mathrm{P}\left(\bar{X}_3\right)=1-\frac{1}{4}=\frac{3}{4}
\end{array}$$

$$\begin{aligned}
& \text { Now, } P(X)=P\left(E_1 E_2 E_3\right)+P\left(\bar{E}_1 E_2 E_3\right)+P\left(E_1\right. \\
& \left.\overline{\mathrm{E}}_2 \mathrm{E}_3\right)+\mathrm{P}\left(\mathrm{E}_1 \mathrm{E}_2 \overline{\mathrm{E}}_3\right) \\
& =\frac{1}{2} \cdot \frac{1}{4} \cdot \frac{1}{4}+\frac{1}{2} \cdot \frac{1}{4} \cdot \frac{1}{4}+\frac{1}{2} \cdot \frac{3}{4} \cdot \frac{1}{4}+\frac{1}{2} \cdot \frac{1}{4} \cdot \frac{3}{4} \\
\end{aligned}$$

$$\begin{aligned}
& P(X)=\frac{1}{32}+\frac{1}{32}+\frac{3}{32}+\frac{3}{32} \\
& P(X)=\frac{1}{4}
\end{aligned}$$

(i) $$\mathrm{P}\left(\frac{\mathrm{X}_1^c}{\mathrm{X}}\right)=\frac{\mathrm{P}\left(\mathrm{X}_1^c \cap \mathrm{X}\right)}{\mathrm{P}(\mathrm{X})}$$

Now, $$X_1^c \cap X$$ indicates the event that the ship is operational but $$\mathrm{E}_1$$ is not functioning.

$$\begin{aligned}
& \therefore \quad \mathrm{P}\left(\mathrm{X}_1^c \cap \mathrm{X}\right)=\frac{1}{2} \times \frac{1}{4} \times \frac{1}{4}=\frac{1}{32} \\
& \therefore \mathrm{P}\left(\frac{\mathrm{X}_1^c}{\mathrm{X}}\right)=\frac{\frac{1}{32}}{\frac{1}{4}}=\frac{1}{8}
\end{aligned}$$

(ii) P (Exactly two engines of the ship are functioning $$\mid X$$)

$$\begin{aligned}
& =\frac{\mathrm{P}\left(\overline{\mathrm{E}}_1 \mathrm{E}_2 \mathrm{E}_3\right)+\mathrm{P}\left(\mathrm{E}_1 \overline{\mathrm{E}}_2 \mathrm{E}_3\right)+1\left(\mathrm{E}_1 \mathrm{E}_2 \overline{\mathrm{E}}_3\right)}{\mathrm{P}(\mathrm{X})} \\
& =\frac{\frac{1}{2} \times \frac{1}{4} \times \frac{1}{4}+\frac{1}{2} \times \frac{3}{4} \times \frac{1}{4}+\frac{1}{2} \times \frac{1}{4} \times \frac{3}{4}}{\frac{1}{4}} \\
& =\frac{7}{8}
\end{aligned}$$

$$\begin{aligned}
\text { (iii) } & P\left(X \mid X_2\right)=\frac{P\left(X \cap X_2\right)}{P\left(X_2\right)} \\
& =\frac{P\left(E_1 E_2 E_3\right)+P\left(\bar{E}_1 E_2 E_3\right)+P\left(E_1 E_2 \bar{E}_3\right)}{P\left(X_2\right)} \\
& =\frac{\frac{1}{2} \times \frac{1}{4} \times \frac{1}{4}+\frac{1}{2} \times \frac{1}{4} \times \frac{1}{4}+\frac{1}{2} \times \frac{1}{4} \times \frac{3}{4}}{\frac{1}{4}} \\
& =\frac{5}{8}
\end{aligned}$$

$$\begin{aligned}
\text { (iv) } & P\left(X \mid X_1\right)=\frac{P\left(X \cap X_1\right)}{P\left(X_1\right)} \\
= & \frac{P\left(E_1 E_2 E_3\right)+P\left(E_1 \bar{E}_2 E_3\right)+P\left(E_1 E_2 \bar{E}_3\right)}{P\left(X_1\right)} \\
= & \frac{\frac{1}{2} \times \frac{1}{4} \times \frac{1}{4}+\frac{1}{2} \times \frac{3}{4} \times \frac{1}{4}+\frac{1}{2} \times \frac{1}{4} \times \frac{3}{4}}{\frac{1}{2}} \\
= & \frac{7}{16}
\end{aligned}$$

</details>

---

### Q259. (JEE MAIN 2011 · easy)

If $$C$$ and $$D$$ are two events such that $$C \subset D$$ and $$P\left( D \right) \ne 0,$$ then the correct statement among the following is :

A. $$P\left( {{C \over D}} \right)$$$$ \ge P\left( C \right)$$
B. $$P\left( {{C \over D}} \right)$$$$ < P\left( C \right)$$
C. $$P\left( {{C \over D}} \right)$$$$ = {{P\left( D \right)} \over {P\left( C \right)}}$$
D. $$P\left( {{C \over D}} \right)$$$$ = P\left( C \right)$$

**Answer:** A

<details><summary>Solution</summary>

Given that $$C \subset D$$ means $$C$$ is present entirely inside $$D$$. Which is shown below.
![](https://imagex.cdn.examgoal.net/Fyl9Vf0KWiyB0u0XJ/tctGFeitNT0FkdGQUNU4VngNUHo8n/XoAkkZjSps5tTrqaC7VVGN/image.svg)

$$P\left( {{C \over D}} \right)$$ = $${{P\left( {C \cap D} \right)} \over {P\left( D \right)}}$$ = $${{P\left( C \right)} \over {P\left( D \right)}}$$

As $$C \cap D$$ means common part of events C and D which is equal to C.
![](https://imagex.cdn.examgoal.net/3cwPhLtSMMbYWfmCP/EDmxTKI6c4GYJb2RPfMLqbjGkhNpF/mgqePz0BAb9zmlk9xrkpWi/image.svg)

 $$0 \le P\left( D \right) \le 1$$

$$\therefore$$ $${{P\left( C \right)} \over {P\left( D \right)}} \ge P\left( C \right)$$

**Note:** Here we are dividing with $${P\left( D \right)}$$ which is $$ \le 1$$ and $$ \ge 0$$, as we know on dividing with a number n in the range $$0 \le n \le 1$$ we get always more than or equal to the original number.

</details>

---

### Q260. (JEE MAIN 2011 · medium)

Consider $$5$$ independent Bernoulli's trials each with probability of success $$p.$$ If the probability of at least one failure is greater than or equal to $${{31} \over 32},$$  then $$p$$ lies in the interval :

A. $$\left( {{3 \over 4},{{11} \over {12}}} \right]$$
B. $$\left[ {0,{1 \over 2}} \right]$$
C. $$\left( {{11 \over 12},1} \right]$$
D. $$\left( {{1 \over 2},{{3} \over {4}}} \right]$$

**Answer:** B

<details><summary>Solution</summary>

Here is 5 trials.

So according to Bernoulli trial n = 5

P( at least one failure) = 1 - P( no failure)

According to question,

1 - P( no failure) $$ \ge {{31} \over {32}}$$

$$ \Rightarrow $$ 1 - P( x = 5 ) $$ \ge {{31} \over {32}}$$

[**Note:** no failure = all success]

$$ \Rightarrow $$ 1 - $${}^5{C_5}\,{p^5}$$ $$ \ge {{31} \over {32}}$$
 

$$ \Rightarrow $$ 1 - $${p^5}$$ $$ \ge {{31} \over {32}}$$

$$ \Rightarrow $$ $${p^5}$$ $$ \le $$ $${1 \over {32}}$$

$$ \Rightarrow $$ $$p$$ $$ \le $$ $${1 \over {2}}$$

$$\therefore$$ $$p$$ $$ \in $$ $$\left[ {0,{1 \over 2}} \right]$$

**Note:** $$p$$ can not be less than 0 as probability is always $$\ge$$ 0 and $$\le$$ 1.

</details>

---

### Q261. (JEE ADVANCED 2011 · medium)

The probability  of the drawn ball from $${U_2}$$ being white is

A. $${{13} \over {30}}$$
B. $${{23} \over {30}}$$
C. $${{19} \over {30}}$$
D. $${{11} \over {30}}$$

**Answer:** B

<details><summary>Solution</summary>

H $$\to$$ One ball from U_{1} to U_{2}.

T $$\to$$ Two balls from U_{1} to U_{2}.

E : One ball drawn from U_{2}.

P/W from

$${U_2} = {1 \over 2} \times \left( {{3 \over 5} \times 1} \right) + {1 \over 2} \times \left( {{2 \over 5} \times {1 \over 2}} \right) + {1 \over 2} \times \left( {{{{}^3{C_2}} \over {{}^5{C_2}}} \times 1} \right) + {1 \over 2} \times \left( {{{{}^2{C_2}} \over {{}^5{C_2}}} \times {1 \over 3}} \right) + {1 \over 2} \times \left( {{{{}^3{C_1}\,.\,{}^2{C_1}} \over {{}^5{C_2}}} \times {2 \over 3}} \right) = {{23} \over {30}}$$

</details>

---

### Q262. (JEE ADVANCED 2011 · medium)

Given that the drawn ball from $${U_2}$$ is white, the probability that head appeared on the coin is

A. $${{17} \over {23}}$$
B. $${{11} \over {23}}$$
C. $${{15} \over {23}}$$
D. $${{12} \over {23}}$$

**Answer:** D

<details><summary>Solution</summary>

$$P\left( {{H \over W}} \right) = {{P(W/H) \times P(H)} \over {P(W/T)\,.\,P(T) + (W/H)\,.\,P(H)}}$$

$$ = {{{1 \over 2}\left( {{3 \over 5} \times 1 + {2 \over 5} \times {1 \over 2}} \right)} \over {23/30}} = {{12} \over {23}}$$

</details>

---

### Q263. (JEE ADVANCED 2011 · medium)

Let $$E$$ and $$F$$ be two independent events. The probability that exactly one of them occurs is $$\,{{11} \over {25}}$$ and the probability of none of them occurring is $$\,{{2} \over {25}}$$. If $$P(T)$$ denotes the probability of occurrence of the event $$T,$$ then

A. $$P\left( E \right) = {4 \over 5},P\left( F \right) = {3 \over 5}$$
B. $$P\left( E \right) = {1 \over 5},P\left( F \right) = {2 \over 5}$$
C. $$P\left( E \right) = {2 \over 5},P\left( F \right) = {1 \over 5}$$
D. $$P\left( E \right) = {3 \over 5},P\left( F \right) = {4 \over 5}$$

**Answer:** A

<details><summary>Solution</summary>

Let $$P(E) = e$$ and $$P(F) = f$$.

$$P(E \cup F) - P(E \cap F) = {{11} \over {25}}$$

$$ \Rightarrow e + f - 2ef = {{11} \over {25}}$$ ...... (1)

$$P(\overline E  \cap \overline F ) = {2 \over {25}}$$

$$ \Rightarrow (1 - e)(1 - f) = {2 \over {25}}$$

$$ \Rightarrow 1 - e - f + ef = {2 \over {25}}$$ ...... (2)

From Eqs. (1) and (2), we get

$$ef = {{12} \over {25}}$$ and $$e + f = {7 \over 5}$$

Solving, we get

$$e = {4 \over 5},\,f = {3 \over 5}$$ or $$e = {3 \over 5},\,f = {4 \over 5}$$

</details>

---

### Q264. (JEE MAIN 2010 · easy)

An urn contains nine balls of which three are red, four are blue and two are green. Three balls are drawn at random without replacement from the urn.  The probability that the three balls have different colours is :

A. $${2 \over 7}$$
B. $${1 \over 21}$$
C. $${1 \over 23}$$
D. $${1 \over 3}$$

**Answer:** A

<details><summary>Solution</summary>

Out of nine balls three balls can be chosen = $${}^9{C_3}$$ ways

$$\therefore$$ Sample space = $${}^9{C_3}$$ = $${{9!} \over {3!6!}}$$ = $${{9 \times 8 \times 7} \over 6}$$ = 84

According to the question, all three ball should be different. So out of 3 red balls 1 is chosen and out of 4 blue 1 is chosen and out of 2 green 1 is chosen.

$$\therefore$$ Total cases = $${}^3{C_1} \times {}^4{C_1} \times {}^2{C_1}$$ = 3 $$ \times $$ 4 $$ \times $$ 2 = 24

$$\therefore$$ Probability = $${{24} \over {84}}$$ = $${{2} \over {7}}$$

</details>

---

### Q265. (JEE MAIN 2010 · medium)

Four numbers are chosen at random (without replacement) from the set $$\left\{ {1,2,3,....20} \right\}.$$ 

**Statement - 1:** The probability that the chosen numbers when arranged in some order will form an AP is $${1 \over {85}}.$$
**Statement - 2:**  If the four chosen numbers form an AP, then the set of all possible values of common difference is $$\left( { \pm 1, \pm 2, \pm 3, \pm 4, \pm 5} \right).$$

A. Statement - 1 is true, Statement - 2 is true; Statement - 2 is **not** a correct explanation for Statement - 1.
B. Statement - 1 is true, Statement - 2 is false.
C. Statement - 1 is false, Statement -2 is true.
D. Statement - 1 is true, Statement - 2 is true; Statement - 2 is a correct explanation for Statement - 1.

**Answer:** B

<details><summary>Solution</summary>

Four numbers can be chosen $${}^{20}{C_4}$$ ways.

When common difference  d = 1 then the possible sets are (1, 2, 3, 4) (2, 3, 4, 5) (3, 4, 5, 6) ................. (17, 18, 19, 20) = 17 sets

So when d = 1 then 17 different AP's are possible with 4 numbers.

Now let's create a table of all possible sets -

.tg  {border-collapse:collapse;border-spacing:0;border-color:#999;}
.tg td{font-family:Arial, sans-serif;font-size:14px;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:#999;color:#444;background-color:#F7FDFA;}
.tg th{font-family:Arial, sans-serif;font-size:14px;font-weight:normal;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:#999;color:#fff;background-color:#26ADE4;}
.tg .tg-s6z2{text-align:center}
.tg .tg-baqh{text-align:center;vertical-align:top}
.tg .tg-wyy1{background-color:#26ade4;text-align:center}

  
    Common 
Difference
(d)
    Possible Sets 
    No of AP
  
  
    d = 1
    (1, 2, 3, 4) (2, 3, 4, 5) (3, 4, 5, 6) ................. (17, 18, 19, 20)
    17
  
  
    d = 2
    (1, 3, 5, 7) (2, 4, 6, 8) (3, 5, 7, 9) ................. (14, 16, 18, 20)
    14
  
  
    d = 3
    (1, 4, 7, 10) (2, 5, 8, 11) (3, 6, 9, 12) ................. (11, 14, 17, 20)
    11
  
  
    d = 4
    (1, 5, 9, 13) (2, 6, 10, 14) (3, 7, 11, 15) ................. (8, 12, 16, 20)
    8
  
  
    d = 5
    (1, 6, 11, 16) (2, 7, 12, 17) (3, 8, 13, 18) (4, 9, 14, 19) (5, 10, 15, 20)
    5
  
  
    d = 6
    (1, 7, 13, 19) (2, 8, 14, 20)
    2
  

$$\therefore$$ Total no of AP = 17 + 14 + 11 + 8 + 5 + 2 = 57

$$\therefore$$ Required probability = $${{57} \over {{}^{20}{C_4}}}$$ = $${1 \over {85}}$$

$$\therefore$$ **Statement - 1:** is true.

$$\therefore$$ **Statement - 2:** is false as common difference can also be $$ \pm 6$$.

</details>

---

### Q266. (JEE ADVANCED 2010 · medium)

Let $$\omega $$ be a complex cube root of unity with $$\omega  \ne 1.$$ A fair die is thrown three times. If $${r_1},$$ $${r_2}$$ and $${r_3}$$ are the numbers obtained on the die, then the probability that $${\omega ^{{r_1}}} + {\omega ^{{r_2}}} + {\omega ^{{r_3}}} = 0$$ is

A. $${1 \over 18}$$
B. $${1 \over 9}$$
C. $${2 \over 9}$$
D. $${1 \over 36}$$

**Answer:** C

<details><summary>Solution</summary>

Sample space A dice is thrown thrice, $$n(s) = 6 \times 6 \times 6$$.

Favorable events $${\omega ^{{r_1}}} + {\omega ^{{r_2}}} + {\omega ^{{r_3}}} = 0$$

i.e. $$({r_1},{r_2},{r_3})$$ are ordered 3-triples which can take values,

$$\left. {\matrix{
   {(1,2,3),} & {(1,5,3),} & {(4,2,3),} & {(4,5,3)}  \cr 
   {(1,2,6),} & {(1,5,6),} & {(4,2,6),} & {(4,5,6)}  \cr 

 } } \right\}$$

i.e. 8 ordered pairs and each can be arranged in 3! ways = 6

$$\therefore$$ $$n(E) = 8 \times 6$$

$$ \Rightarrow P(E) = {{8 \times 6} \over {6 \times 6 \times 6}} = {2 \over 9}$$

</details>

---

### Q267. (JEE ADVANCED 2010 · medium)

A signal which can be green or red with probability $${4 \over 5}$$ and $${1 \over 5}$$ respectively, is received by station A and then transmitted to station $$B$$. The probability of each station receving the signal correctly is $${3 \over 4}$$. If the signal received at atation $$B$$ is green, then the probability that the original signal was green is

A. $${3 \over 5}$$
B. $${6 \over 7}$$
C. $${20 \over 23}$$
D. $${9 \over 20}$$

**Answer:** C

<details><summary>Solution</summary>

From the tree-diagram it follows that

![](https://app-content.cdn.examgoal.net/image/1l6an8g0e/5fe034e1-904d-44b9-9adc-972dc9dc2835/9d8982e0-1189-11ed-be43-e3f2ba4dcf27/file-1l6an8g0f.png)

$$P({B_G}) = {{46} \over {80}}$$

$$P({B_G}|G) = {{10} \over {16}} = {5 \over 8}$$

$$\therefore$$ $$P({B_G} \cap G) = {5 \over 8} \times {4 \over 5} = {1 \over 2}$$

$$P(G|{B_G}) = {{{1 \over 2}} \over {P({B_G})}} = {1 \over 2} \times {{80} \over {46}} = {{20} \over {23}}$$

</details>

---

### Q268. (JEE MAIN 2009 · medium)

In a binomial distribution $$B\left( {n,p = {1 \over 4}} \right),$$  if the probability of at least one success is greater than or equal to $${9 \over {10}},$$ then $$n$$ is greater than :

A. $${1 \over {\log _{10}^4 + \log _{10}^3}}$$
B. $${9 \over {\log _{10}^4 - \log _{10}^3}}$$
C. $${4 \over {\log _{10}^4 - \log _{10}^3}}$$
D. $${1 \over {\log _{10}^4 - \log _{10}^3}}$$

**Answer:** D

<details><summary>Solution</summary>

Given that, no of trials = n

Probability of success (p) = $${{1 \over 4}}$$

$$\therefore$$ Probability of no success = 1 - $${{1 \over 4}}$$ = $${{3 \over 4}}$$

As we know, probability of at least one success = 1 - probability of no success

$$\therefore$$ According to the question,

1 - (Probability of no success in n trials) $$\ge$$ $${9 \over {10}}$$

$$ \Rightarrow $$ 1 - P(x = 0) $$\ge$$ $${9 \over {10}}$$

$$ \Rightarrow $$ 1 - $${}^n{C_0}$$$${\left( {{1 \over 4}} \right)^0}$$$${\left( {{3 \over 4}} \right)^n}$$ $$\ge$$ $${9 \over {10}}$$

$$ \Rightarrow $$ 1 - $${\left( {{3 \over 4}} \right)^n}$$ $$\ge$$ $${9 \over {10}}$$

$$ \Rightarrow $$ $${\left( {{3 \over 4}} \right)^n}$$ $$\le$$ $${1 \over {10}}$$

$$ \Rightarrow $$ $${\left( {{4 \over 3}} \right)^n}$$ $$\ge$$ $$10$$

[Taking log on both sides]

$$ \Rightarrow $$ $$n\left( {\log _{10}^4 - \log _{10}^3} \right)$$ $$\ge$$ $${\log _{10}^{10}}$$

$$ \Rightarrow $$ $$n\left( {\log _{10}^4 - \log _{10}^3} \right)$$ $$\ge$$ $$1$$

$$ \Rightarrow $$ $$n$$ $$\ge$$ $${1 \over {\left( {\log _{10}^4 - \log _{10}^3} \right)}}$$

$$\therefore$$ Option (D) is correct.

</details>

---

### Q269. (JEE MAIN 2009 · medium)

One ticket is selected at random from $$50$$ tickets numbered $$00, 01, 02, ...., 49.$$ Then the probability that the sum of the digits on the selected ticket is $$8$$, given that the product of these digits is zer, equals :

A. $${1 \over 7}$$
B. $${5 \over 14}$$
C. $${1 \over 50}$$
D. $${1 \over 14}$$

**Answer:** D

<details><summary>Solution</summary>

Sample space = {00, 01, 02, 03, ..........49} = 50 tickets

n(S) = 50

n(Sum = 8) = { 08, 17, 26, 35, 44 } = 5

n(Product = 0) = { 00, 01, 02, 03, 04, 05, 06, 07, 08, 09, 10, 20, 30, 40 } = 14

$$\therefore$$ Probability when product is 0 = P(Product = 0) = $${14 \over {50}}$$

n(Sum = 8 $$ \cap $$ Product = 0) = { 08 } = 1

$$\therefore$$ Probability when sum is 8 and product is 0 = P(Sum = 8 $$ \cap $$ Product = 0) = $${1 \over {50}}$$

Required probability,
 $$P\left( {{{Sum = 8} \over {Product = 0}}} \right)$$ 

= $${{P\left( {Sum = 8 \cap Product = 0} \right)} \over {P\left( {Product = 0} \right)}}$$

= $${{{1 \over {50}}} \over {{{14} \over {50}}}}$$

=$${1 \over {14}}$$

$$\therefore$$ Option (D) is correct.

</details>

---

### Q270. (JEE ADVANCED 2009 · medium)

The conditional probability that $$X\ge6$$ given $$X>3$$ equals :

A. $${{125} \over {216}}$$
B. $${{25} \over {216}}$$
C. $${{5} \over {36}}$$
D. $${{25} \over {36}}$$

**Answer:** D

<details><summary>Solution</summary>

$$X \ge 6$$: The probability for

$${{{5^5}} \over {{6^6}}} + {{{5^6}} \over {{6^7}}}\, + \,...\, + \,\infty  = {{{5^5}} \over {{6^6}}}\left( {{1 \over {1 - 5/6}}} \right) = {\left( {{5 \over 6}} \right)^5}$$

For $$X>3$$, we have

$${{{5^3}} \over {{6^4}}} + {{{5^4}} \over {{6^5}}}\, + {{{5^5}} \over {{6^6}}}\, + ...\, + \,\infty  = {\left( {{5 \over 6}} \right)^3}$$
Hence, the conditional probability is

$${{{{(5/6)}^6}} \over {{{(5/6)}^3}}} = {{25} \over {36}}$$

</details>

---

### Q271. (JEE ADVANCED 2009 · easy)

The probability that $$X\ge3$$ equals :

A. $${{125} \over {216}}$$
B. $${{25} \over {36}}$$
C. $${{5} \over {36}}$$
D. $${{25} \over {216}}$$

**Answer:** B

<details><summary>Solution</summary>

The probability $$P(X \ge 3)$$ is nothing but the probability of $$P(X \le 2)$$:

$${1 \over 6} + {5 \over 6} \times {1 \over 6} = {{11} \over {36}}$$

The required probability is

$$1 - {{11} \over {36}} = {{25} \over {36}}$$

</details>

---

### Q272. (JEE ADVANCED 2009 · easy)

The probability that X = 3 equals

A. $${{25} \over {216}}$$
B. $${{25} \over {36}}$$
C. $${{5} \over {36}}$$
D. $${{125} \over {216}}$$

**Answer:** A

<details><summary>Solution</summary>

The required probability is $$P(X = 3)$$

$$\left( {{5 \over 6}} \right)\left( {{5 \over 6}} \right){1 \over 6} = {{25} \over {216}}$$

</details>

---

### Q273. (JEE MAIN 2008 · easy)

A die is thrown. Let $$A$$ be the event that the number obtained is greater than $$3.$$ Let $$B$$ be the event that the number obtained is less than $$5.$$ Then $$P\left( {A \cup B} \right)$$ is :

A. $${3 \over 5}$$
B. $$0$$
C. $$1$$
D. $${2 \over 5}$$

**Answer:** C

<details><summary>Solution</summary>

No of outcome for a die = { 1, 2, 3, 4, 5, 6 }

According to the question,

A = { 4, 5, 6 }

$$\therefore$$ P(A) = $${3 \over 6}$$

B = { 1, 2, 3, 4 }

$$\therefore$$ P(A) = $${4 \over 6}$$

A $$ \cap $$ B = { 4 }

So P(A $$ \cap $$ B) = $${1 \over 6}$$

We know, $$P\left( {A \cup B} \right)$$ = $$P\left( A \right)$$ + $$P\left( B \right)$$ - $$P\left( {A \cap B} \right)$$

$$\therefore$$ $$P\left( {A \cup B} \right)$$ = $${3 \over 6}$$ + $${4 \over 6}$$ - $${1 \over 6}$$ = $${{7 - 1} \over 6}$$ = $${6 \over 6}$$ = 1

$$\therefore$$ Option (C) is correct.

</details>

---

### Q274. (JEE MAIN 2008 · easy)

It is given that the events $$A$$ and $$B$$ are such that 

$$P\left( A \right) = {1 \over 4},P\left( {A|B} \right) = {1 \over 2}$$ and $$P\left( {B|A} \right) = {2 \over 3}.$$ Then $$P(B)$$ is :

A. $${1 \over 6}$$
B. $${1 \over 3}$$
C. $${2 \over 3}$$
D. $${1 \over 2}$$

**Answer:** B

<details><summary>Solution</summary>

Given that,

$$P\left( {{A \over B}} \right) = {1 \over 2}$$

$$ \Rightarrow $$ $${{P\left( {A \cap B} \right)} \over {P\left( B \right)}}$$ = $${1 \over 2}$$.............. equation (1)

$$P\left( {{B \over A}} \right) = {2 \over 3}$$

$$ \Rightarrow $$ $${{P\left( {A \cap B} \right)} \over {P\left( A \right)}}$$ = $${2 \over 3}$$.............. equation (2)

Dividing equation (1) by equation (2) we get,

$${{P\left( A \right)} \over {P\left( B \right)}}$$ = $${3 \over 4}$$

$$ \Rightarrow $$ $${P\left( B \right)}$$ = $${4 \over 3}$$ $$ \times $$ $${P\left( A \right)}$$

                   = $${4 \over 3}$$ $$ \times $$ $${1 \over 4}$$

                   = $${1 \over 3}$$

$$\therefore$$ Option (B) is correct.

</details>

---

### Q275. (JEE ADVANCED 2008 · easy)

An experiment has 10 equally likely outcomes. Let A and B be two non-empty events of the experiment. If A consists of 4 outcomes, the number of outcomes that B must have so that A and B are independent is :

A. 2, 4 or 8
B. 3, 6 or 9
C. 4 or 8
D. 5 or 10

**Answer:** D

<details><summary>Solution</summary>

Given,

An experiment has 10 equally likely outcomes,

Let B have n no of outcomes,

So, $$P(B) = {n \over {10}}$$

$$P(A) = {4 \over {10}}$$

$$P(A \cap B) = {4 \over {10}} \times {n \over {10}} = {{{{2n} \over 5}} \over {10}}$$

Since, A and B are independent

n is an integer

n = 5 or 10

</details>

---

### Q276. (JEE ADVANCED 2008 · medium)

Consider the system of equations $$ax+by=0; cx+dy=0,$$ 

where $$a,b,c,d$$ $$ \in \left\{ {0,1} \right\}$$

**STATEMENT - 1 :** The probability that the system of equations has a unique solution is $${3 \over 8}.$$ and 

**STATEMENT - 2 :**  The probability that the system of equations has a solution is $$1.$$

A. STATEMENT - 1 is True, STATEMENT - 2 is True; STATEMENT - 2 is a correct explanation for STATEMENT - 1
B. STATEMENT - 1 is True, STATEMENT - 2 is True; STATEMENT - 2 is **NOT** a correct explanation for STATEMENT - 1
C. STATEMENT - 1 is True, STATEMENT - 2 is False.
D. STATEMENT - 1 is False, STATEMENT - 2 is True.

**Answer:** B

<details><summary>Solution</summary>

We have,

$$ax + by = 0$$

$$cx + dy = 0$$

since, the system of homogeneous equation is always consistent and has a solution.

Therefore, statement 2 is true.

Now, $$\Delta  = \left| {\matrix{
   a & b  \cr 
   c & d  \cr 

 } } \right|$$ and $$a,b,c,d \in \{ 0,1\} $$

$$ = ad - bc$$

No. of ways of selecting $$a,b,c,d$$ from the set {0, 1} is 2 $$\times$$ 2 $$\times$$ 2 $$\times$$ 2 = 16

If the system has unique solution,

Then $$\Delta\ne0$$

$$\Rightarrow$$ either $$ad = 1,bc = 0$$ or $$ad = 0,bc = 1$$ favourable case = 6

Therefore, probability that system of equation has unique solution is $${6 \over {16}} = {3 \over 8}$$. Statement 1 is True.

Hence, the Statement 2 is True but is not a correct explanation of statement 1.

</details>

---

### Q277. (JEE MAIN 2007 · medium)

Two aeroplanes $${\rm I}$$ and $${\rm I}$$$${\rm I}$$ bomb a target in succession. The probabilities of $${\rm I}$$ and $${\rm I}$$$${\rm I}$$ scoring a hit correctly are $$0.3$$ and $$0.2,$$ respectively. The second plane will bomb only if the first misses the target. The probability that the target is hit by the second plane is :

A. $$0.2$$
B. $$0.7$$
C. $$0.06$$
D. 0.32

**Answer:** D

<details><summary>Solution</summary>

The desired probability

= (0.7) (0.2) + (0.7) (0.8) (0.7) (0.2) + (0.7) (0.8) (0.7) (0.8) (0.7) (0.2) + .......

= 0.14 [1 + (0.56) + (0.56)^{2} + .......]

= 0.14 $$\left( {{1 \over {1 - 0.56}}} \right) = {{0.14} \over {0.44}} = {7 \over {22}}$$ = 0.32

</details>

---

### Q278. (JEE MAIN 2007 · medium)

A pair of fair dice is thrown independently three times. The probability of getting a score of exactly $$9$$ twice is :

A. $$8/729$$
B. $$8/243$$
C. $$1/729$$
D. $$8/9.$$

**Answer:** B

<details><summary>Solution</summary>

Probability of getting score 9 in a single throw

$$ = {4 \over {36}} = {1 \over 9}.$$

Probability of getting score 9 exactly twice

$$ = {}^3{C_2} \times {\left( {{1 \over 9}} \right)^2} \times {8 \over 9} = {8 \over {243}}.$$

</details>

---

### Q279. (JEE ADVANCED 2007 · medium)

One Indian and four American men and their wives are to be seated randomly around a circular table. Then the conditional probability that the Indian man is seated adjacent to his wife given that each American man is seated adjacent to his wife is

A. $${1 \over 2}$$
B. $${1 \over 3}$$
C. $${2 \over 5}$$
D. $${1 \over 5}$$

**Answer:** C

---

### Q280. (JEE ADVANCED 2007 · medium)

Let $${H_1},{H_2},....,{H_n}$$ be mutually exclusive and exhaustive events with $$P\left( {{H_1}} \right) > 0,i = 1,2,.....,n.$$ Let $$E$$ be any other event with $$0 < P\left( E \right) < 1.$$ 

**STATEMENT-1:**

$$P\left( {{H_1}|E} \right) > P\left( {E|{H_1}} \right).P\left( {{H_1}} \right)$$ for $$i=1,2,....,n$$ **because**
**STATEMENT-2:** $$\sum\limits_{i = 1}^n {P\left( {{H_i}} \right)}  = 1.$$

A. Statement-1 is True, Statement-2 is True; Statement-2 is a correct explanation for Statement-1.
B. Statement-1 is True, Statement-2 is True; Statement-2 is NOT a correct explanation for Statement-1.
C. Statement-1 is True, Statement-2 is False.
D. Statement-1 is False, Statement-2 is True

**Answer:** D

---

### Q281. (JEE ADVANCED 2007 · medium)

Let $${E^c}$$ denote the complement of an event $$E.$$ Let $$E, F, G$$ be pairwise independent events with $$P\left( G \right) > 0$$ and $$P\left( {E \cap F \cap G} \right) = 0.$$ Then $$P\left( {{E^c} \cap {F^c}|G} \right)$$ equals

A. $$P\left( {{E^c}} \right) + P\left( {{F^c}} \right)$$
B. $$P\left( {{E^c}} \right) - P\left( {{F^c}} \right)$$
C. $$P\left( {{E^c}} \right) - P\left( F \right)$$
D. $$P\left( E \right) - P\left( {{F^c}} \right)$$

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& \mathrm{E}_{1} f_{1} G \text { are pairwise independent events. } \\\\
& \therefore \quad \mathrm{P}(\mathrm{E} \cap \mathrm{F})=\mathrm{P}(\mathrm{E}) \cdot \mathrm{P}(\mathrm{F}) \\\\
& \mathrm{P}(\mathrm{F} \cap \mathrm{G})=\mathrm{P}(\mathrm{F}) \cdot \mathrm{P}(\mathrm{G}) \\\\
& \mathrm{P}(\mathrm{G} \cap \mathrm{E})=\mathrm{P}(\mathrm{G}) \cdot \mathrm{P}(\mathrm{E}) \\\\
& \mathrm{P}\left(\frac{\mathrm{E}^{\mathrm{c}} \cap \mathrm{F}^{\mathrm{c}}}{\mathrm{G}}\right)=\mathrm{P}\left(\frac{\left(E^{\mathrm{c}} \cap \mathrm{F}^{\mathrm{c}}\right) \cap G}{\mathrm{P}(\mathrm{G})}\right) \\\\
&=\frac{\mathrm{P}(\mathrm{G})-\mathrm{P}(\mathrm{G} \cap \mathrm{E})-\mathrm{P}(\mathrm{G} \cap \mathrm{F})}{\mathrm{P}(\mathrm{G})} \\\\
&=1-\mathrm{P}(\mathrm{E})-\mathrm{P}(\mathrm{F}) \\\\
&=\mathrm{P}\left(\mathrm{E}^{\mathrm{c}}\right)-\mathrm{P}(\mathrm{F}) .
\end{aligned}$$

</details>

---

### Q282. (JEE ADVANCED 2007 · )

One Indian and four American men and their wives are to be seated randomly around a circular table. Then the conditional probability that the Indian man is seated adjacent to his wife given that each American man is seated adjacent to his wife is

A. $$\frac{1}{2}$$
B. $$\frac{1}{3}$$
C. $$\frac{2}{5}$$
D. $$\frac{1}{5}$$

**Answer:** C

<details><summary>Solution</summary>

Let E = event when each American man is seated adjacent to his wife and

A = event when Indian man is seated adjacent to his wife.

Now,

$$n(A\cap E)=(4!)\times(2!)^5$$

Event when each American man is seated adjacent to his wife.

Again $$n(E)=(5!)\times(2!)^4$$

$$p\left( {{A \over E}} \right) = {{n(A \cap E)} \over {n(E)}}$$

$$ = {{(4!) \times {{(2!)}^5}} \over {(5!) \times {{(2!)}^4}}} = {2 \over 5}$$

</details>

---

### Q283. (JEE ADVANCED 2007 · )

Let H$$_1$$, H$$_2$$, ..., H$$_n$$ be mutually exclusive and exhaustive events with P(H$$_i$$) > 0, i = 1, 2, ..., n. Let E be any other event with 0 Statement 1 : P(H$$_i$$ | E) > P(E | H$$_i$$). P(H$$_i$$) for $$i=1,2,...,n$$.

Statement 2 : $$\sum\limits_{i = 1}^n {P({H_i}) = 1} $$.

A. Statement 1 is True, Statement 2 is True, Statement 2 is a CORRECT explanation for Statement 1
B. Statement 1 is True, Statement 2 is True, Statement 2 is NOT a CORRECT explanation for Statement 1
C. Statement 1 is True, Statement 2 is False
D. Statement 1 is False, Statement 2 is True

**Answer:** D

<details><summary>Solution</summary>

Statement 1 : If P(H$$_i$$ $$\cap$$ E) = O for some, then

$$P\left( {{{{H_i}} \over E}} \right) = P\left( {{E \over {{H_i}}}} \right) = 0$$

If P(H$$_i$$ $$\cap$$ E) $$\ne o~\forall i=1,2,3.......,n$$ then

$$P\left( {{{{H_i}} \over E}} \right) = {{P({H_i} \cap E)} \over {P({H_i})}} \times {{P({H_i})} \over {P(E)}}$$

$$ = {{P\left( {{E \over {{H_i}}}} \right) \times P({H_i})} \over {P(E)}}$$

$$ > P\left( {{E \over {{H_i}}}} \right) \times P({H_i})$$

Hence, statement 1 may not always be true.

Statement 2 : Clearly, we can write as

H$$_1$$ $$\cup$$ H$$_2$$ $$\cup$$ H$$_1$$ $$\cup$$ ------------------ $$\cup$$ H$$_n$$ = S

$$\Rightarrow$$ P(H$$_1$$) + P(H$$_2$$) + ---------------- + P(H$$_n$$) = 1

Hence, statement 2 is true.

</details>

---

### Q284. (JEE MAIN 2006 · easy)

At a telephone enquiry system the number of phone cells regarding relevant enquiry follow Poisson distribution with an average of $$5$$ phone calls during $$10$$ minute time intervals. The probability that there is at the most one phone call during a $$10$$-minute time period is :

A. $${6 \over {{5^e}}}$$
B. $${5 \over 6}$$
C. $${6 \over 55}$$
D. $${6 \over {{e^5}}}$$

**Answer:** D

<details><summary>Solution</summary>

Required probability

$$ = P(X = 0) + P(X = 1)$$

$$ = {{{e^{ - 5}}} \over {0!}}{5^0} + {{{e^{ - 5}}} \over {1!}}{5^1}$$

$$ = {e^{ - 5}} + 5{e^{ - 5}}$$

$$ = {6 \over {{e^5}}}$$

</details>

---

### Q285. (JEE ADVANCED 2006 · )

If $$\mathrm{P}\left(u_{i}\right) \propto i$$, where $$i=1,2,3, \ldots n$$, then $$\lim_\limits{n \rightarrow \infty} \mathrm{P}(w)$$ is equal to:

A. 1
B. $$\frac{2}{3}$$
C. $$\frac{3}{4}$$
D. $$\frac{1}{4}$$

**Answer:** B

<details><summary>Solution</summary>

$$\because \mathrm{P}\left(u_{i}\right) \propto i$$

$$\mathrm{P}\left(u_{i}\right)=\mathrm{K} i$$

We know that $$\sum \mathrm{P}\left(\mathrm{u}_{i}\right)=1$$

$$\begin{aligned}
\mathrm{K} \frac{n(n+1)}{2} & =1 \\
\mathrm{~K} & =\frac{2}{n(n+1)} \\
\mathrm{P}\left(u_{i}\right) & =\frac{2 i}{n(n+1)} \\
\mathrm{P}\left(\frac{w}{u_{2 i}}\right) & =\frac{2 i}{n+1}
\end{aligned}$$

Now, $$\quad \mathrm{P}(w)=\sum_\limits{1^{i}=1}^{n} \mathrm{P}\left(u_{i}\right) \cdot \mathrm{P}\left(\frac{w}{u_{i}}\right)$$

$$ = \sum\limits_{{1^i} = 1}^n {{{2i} \over {n(n + 1)}}{i \over {(n + 1)}}} $$

$$ = \sum\limits_{{1^i} = 1}^n {{{2{i^2}} \over {n{{(n + 1)}^2}}}} $$

$$ = {2 \over {n{{(n + 1)}^2}}}\sum\limits_{{1^i} = 1}^n {{i^2}} $$

$$ = {2 \over {n{{(n + 1)}^2}}}{{n(n + 1)(2n + 1)} \over 6}$$

$$ = {{2n + 1} \over {3(n + 1)}}$$

Now, $$\mathop {\lim }\limits_{n \to \infty } {{2n + 1} \over {3(n + 1)}} = \mathop {\lim }\limits_{n \to \infty } {{\left( {2 + {1 \over n}} \right)} \over {3\left( {{1 \over n} + 1} \right)}} = {2 \over 3}$$

</details>

---

### Q286. (JEE ADVANCED 2006 · )

If $$\mathrm{P}\left(u_{i}\right)=c$$, where $$c$$ is a constant then $$\mathrm{P}\left(u_{n} / w\right)$$ is equal to:

A. $$\frac{2}{n+1}$$
B. $$\frac{1}{n+1}$$
C. $$\frac{n}{n+1}$$
D. $$\frac{1}{2}$$

**Answer:** A

<details><summary>Solution</summary>

Since, $$\mathrm{P}\left(u_{i}\right)=\mathrm{C}$$ means

All events are equally likely

$$\mathrm{P}\left(u_{i}\right)=\mathrm{C}=\frac{1}{n} \quad$$ for $$i=1,2,3, \ldots . n$$

$$\mathrm{P}(u_n)=\frac{1}{n}$$

$$\mathrm{P}\left(\frac{w}{u_{n}}\right)=\frac{n}{n+1}$$

$$\begin{aligned}
\mathrm{P}(w) & =\sum \mathrm{P}\left(u_{i}\right) \cdot \mathrm{P}\left(\frac{w}{u_{n}}\right) \\
& =\sum\left(\frac{1}{n} \frac{2^{i}}{(n+1)}\right)=\frac{1}{n(n+1)} \cdot \frac{n(n+1)}{2}=\frac{1}{2} \\
\mathrm{P}\left(\frac{u_{\mathrm{n}}}{w}\right) & =\frac{\mathrm{P}\left(u_{\mathrm{n}}\right) \times \mathrm{P}\left(\frac{w}{u_{\mathrm{n}}}\right)}{\mathrm{P}(w)} \\
& =\frac{\frac{1}{n} \times \frac{n}{(n+1)}}{\frac{1}{2}}=\frac{2}{n+1}
\end{aligned}$$

</details>

---

### Q287. (JEE ADVANCED 2006 · )

If $$n$$ is even and E denotes the event of choosing even numbered urn $$\left(\mathrm{P}\left(u_{i}\right)=\frac{1}{n}\right)$$,
then the value of $$\mathrm{P}(w / \mathrm{E})$$ is :

A. $$\frac{n+2}{2 n+1}$$
B. $$\frac{n+2}{2(n+1)}$$
C. $$\frac{n}{n+1}$$
D. $$\frac{1}{n+1}$$

**Answer:** B

<details><summary>Solution</summary>

Total number of ball

Even numbered urns $$=\frac{n}{2}(n+1)$$

Total no. of white balls = $$2+4+6+....+n$$.

$$=2(1+2+3+...+m)$$

where $$m=\frac{n}{2}$$

$$=2 \times \frac{m(m+1)}{2}$$

$$=\frac{n}{2} \cdot\left(\frac{n}{2}+1\right)=\frac{n(n+2)}{4}$$

$$\therefore \quad \mathrm{P}\left(\frac{w}{\mathrm{E}}\right)=\frac{\frac{n}{4}(n+2)}{\frac{n}{2}(n+1)}$$

$$=\frac{(n+2)}{2(n+1)}$$

</details>

---

### Q288. (JEE MAIN 2005 · easy)

Three houses are available in a locality. Three persons apply for the houses. Each applies for one house without consulting others. The probability that all the three apply for the same house is :

A. $${2 \over 9}$$
B. $${1 \over 9}$$
C. $${8 \over 9}$$
D. $${7 \over 9}$$

**Answer:** B

<details><summary>Solution</summary>

Person 1st has three options to apply.

Similarly, person 2nd has three options t apply

and person 3rd has three options to apply.

Total cases = 3^{3}

Now, favourable cases = 3 (An either all has applied for house 1 or 2 or 3)

So, probability $$ = {3 \over {{3^3}}} = {1 \over 9}$$.

</details>

---

### Q289. (JEE MAIN 2005 · medium)

Let $$A$$ and $$B$$ two events such that $$P\left( {\overline {A \cup B} } \right) = {1 \over 6},$$ $$P\left( {A \cap B} \right) = {1 \over 4}$$ and $$P\left( {\overline A } \right) = {1 \over 4},$$  where $${\overline A }$$ stands for complement of event $$A$$. Then events $$A$$ and $$B$$ are :

A. equally likely and mutually exclusive
B. equally likely but not independent
C. independent but not equally likely
D. mutually exclusive and independent

**Answer:** C

<details><summary>Solution</summary>

Given that,

$$P(\overline {A \cup B} ) = {1 \over 6}$$, $$P(A \cap B) = {1 \over 4}$$, $$P(\overline A ) = {1 \over 4}$$

$$\because$$ $$P(\overline {A \cup B} ) = {1 \over 6}$$

$$ \Rightarrow 1 - P(A \cup B) = {1 \over 6}$$

$$ \Rightarrow 1 - P(A) - P(B) + P(A \cap B) = {1 \over 6}$$

$$ \Rightarrow P(\overline A ) - P(B) + {1 \over 4} = {1 \over 6}$$

$$ \Rightarrow P(B) = {1 \over 4} + {1 \over 4} - {1 \over 6}$$

$$ \Rightarrow P(B) = {1 \over 3}$$ and $$P(A) = {3 \over 4}$$

Clearly, $$P(A \cap B) = P(A)P(B)$$,

so, the events A and B are independent events but not equally likely.

</details>

---

### Q290. (JEE MAIN 2005 · easy)

A random variable $$X$$ has Poisson distribution with mean $$2$$. 

Then $$P\left( {X > 1.5} \right)$$ equals :

A. $${2 \over {{e^2}}}$$
B. $$0$$
C. $$1 - {3 \over {{e^2}}}$$
D. $${3 \over {{e^2}}}$$

**Answer:** C

<details><summary>Solution</summary>

In a position distribution,

$$P(X = r) = {{{e^{ - \lambda }}{\lambda ^r}} \over {r!}}$$ ($$\lambda$$ = mean).

Now, $$P(X = r > 1.5) = P(2) + P(3) + $$ ..... $$\infty$$

$$ = 1 - \{ P(0) + P(1)\} $$

$$ = 1 - \left( {{e^{ - 2}} + {{{e^{ - 2}} \times 2} \over 1}} \right) = 1 - {3 \over {{e^2}}}$$

</details>

---

### Q291. (JEE ADVANCED 2005 · medium)

A six faced fair dice is thrown until $$1$$ comes, then the probability that $$1$$ comes in even no. of trials is

A. $$5/11$$
B. $$5/6$$
C. $$6/11$$
D. $$1/6$$

**Answer:** A

---

### Q292. (JEE ADVANCED 2005 · )

A person goes office either by car, scooter, bus or train, proability of which being $$\frac{1}{7}, \frac{3}{2}, \frac{2}{7}$$ and $$\frac{1}{7}$$, respectively. Probability that he reaches office late, if he takes car, scooter, bus or train is $$\frac{2}{9}, \frac{1}{9}, \frac{4}{9}$$ and $$\frac{1}{9}$$, respectively. Given that he reached office in time, then what is the probability that he travelled by a car?

A. $$\frac{1}{7}$$
B. $$\frac{1}{8}$$
C. $$\frac{3}{7}$$
D. $$\frac{3}{8}$$

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
P\left(E_{\text {car }}\right)=\frac{1}{7} \quad & P\left(E_{S_{\text {cooter }}}\right)=\frac{3}{2} \\
P\left(E_{\text {bus}}\right)=\frac{2}{7} \quad & P\left(E_{\text {train }}\right)=\frac{1}{7} \\
P\left(\frac{E_{\text {late }}}{E_{\text {car }}}\right) & =\frac{2}{9} \\
P\left(\frac{E_{\text {late }}}{E_{\text {scooter }}}\right) & =\frac{1}{9} \\
E\left(\frac{E_{\text {late }}}{E_{\text {bus }}}\right) & =\frac{4}{9} \\
E\left(\frac{E_{\text {late }}}{E_{\text {train }}}\right) & =\frac{1}{9}\end{aligned}$$

Using Total probability theorem.

$$\begin{aligned}
& P\left(E_{\text {late }}\right)=P\left(E_{\text {car }}\right) \times P\left(\frac{E_{\text {late }}}{E_{\text {car }}}\right)+P\left(E_{\text {scooter }}\right) \\
& \times P\left(\frac{E_{\text {late }}}{E_{\text {scooter }}}\right)+P\left(E_{\text {Bus }}\right) \times P\left(\frac{E_{\text {late }}}{E_{\text {Bus }}}\right) \\
& +P\left(E_{\text {train }}\right) \times P\left(\frac{E_{\text {late }}}{E_{\text {train }}}\right) \\
& =\frac{1}{7} \times \frac{2}{9}+\frac{3}{2} \times \frac{1}{9}+\frac{2}{7} \times \frac{4}{9}+\frac{1}{7} \times \frac{1}{9} \\
& =\frac{2}{63}+\frac{3}{18}+\frac{8}{63}+\frac{1}{63}=\frac{11}{63}+\frac{3}{18}=\frac{43}{126} \\
& \mathrm{P}\left(\mathrm{E}_{\text {ontime }}\right)=1-\frac{43}{126}=\frac{83}{126} \\
& P\left(\frac{E_{\text {car }}}{E_{\text {ontime }}}\right)=\frac{P\left(E_{\text {car }} \cap E_{\text {ontime }}\right)}{P\left(E_{\text {ontime }}\right)} \\
& =\frac{P\left(E_{\text {car }}\right) \times P\left(E_{\text {ontime }}\right)}{P\left(E_{\text {ontime }}\right)}=P\left(E_{\text {car }}\right)=\frac{1}{7}
\end{aligned}$$

</details>

---

### Q293. (JEE ADVANCED 2005 · medium)

A person goes to office either by car, scooter, bus or train, the probability of which being $${1 \over 7},{3 \over 7},{2 \over 7}$$ and $${1 \over 7}$$ respectively.  Probability that he reaches office late, if he takes car, scooter, bus or train is $${2 \over 9},{1 \over 9},{4 \over 9}$$ and $${1 \over 9}$$ respectively. Given that he reached office in time, then what is the probability that he travelled by a car.


**Answer:** $${1 \over 7}$$

---

### Q294. (JEE MAIN 2004 · easy)

The probability that $$A$$ speaks truth is $${4 \over 5},$$  while the probability for $$B$$ is $${3 \over 4}.$$ The probability that they contradict each other when asked to speak on a fact is :

A. $${4 \over 5}$$
B. $${1 \over 5}$$
C. $${7 \over 20}$$
D. $${3 \over 20}$$

**Answer:** C

<details><summary>Solution</summary>

The probability of speaking truth by A, P(A) = $${4 \over 5}$$. The probability of not speaking truth by A, P($$\overline A $$) = 1 $$-$$ $${4 \over 5} = {1 \over 5}$$.

The probability of speaking truth by B, P(B) = $${3 \over 4}$$. The probability of not speaking truth of B, P($$\overline B $$) $$ = {1 \over 4}$$.

The probability that they contradict each other

$$ = P(A) \times P(\overline B ) + P(\overline A ) \times P(B)$$

$$ = {4 \over 5} \times {1 \over 4} + {1 \over 5} \times {3 \over 4}$$

$$ = {1 \over 5} + {3 \over {20}} = {7 \over {20}}$$

</details>

---

### Q295. (JEE MAIN 2004 · easy)

The mean and the variance of a binomial distribution are $$4$$ and $$2$$ respectively. Then the probability of $$2$$ successes is :

A. $${28 \over 256}$$
B. $${219 \over 256}$$
C. $${128 \over 256}$$
D. $${37 \over 256}$$

**Answer:** A

<details><summary>Solution</summary>

Given that mean = 4 = np = 4 and variance = 2

npq = 2 $$\Rightarrow$$ 4q = 2

$$ \Rightarrow q = {1 \over 2}$$

$$\therefore$$ $$p = 1 - q = 1 - {1 \over 2} = {1 \over 2}$$

Also, n = 8

Probability of 2 successes $$ = P(X = 2) = {}^8{C_2}{p^2}{q^6}$$

$$ = {{8!} \over {2! \times 6!}} \times {\left( {{1 \over 2}} \right)^2} \times {\left( {{1 \over 2}} \right)^6} = 28 \times {1 \over {{2^8}}}$$

$$ = {{28} \over {256}}$$

</details>

---

### Q296. (JEE ADVANCED 2004 · medium)

If three distinct numbers are chosen randomly from the first $$100$$ natural numbers, then the probability that all three of them are divisible by both $$2$$ and $$3$$ is

A. $$4/25$$
B. $$4/35$$
C. $$4/33$$
D. $$4/1155$$

**Answer:** D

---

### Q297. (JEE ADVANCED 2004 · hard)

$$A$$ and $$B$$ are two independent events. $$C$$ is even in which exactly one of $$A$$ or $$B$$ occurs. Prove that $$P\left( C \right) \ge P\left( {A \cup B} \right)P\left( {\overline A  \cap \overline B } \right)$$


**Answer:** Solve it.

---

### Q298. (JEE ADVANCED 2004 · hard)

A box contains $$12$$ red and $$6$$ white balls. Balls are drawn from the box one at a time without replacement. If in $$6$$ draws there are at least $$4$$ white balls, find the probability that exactly one white is drawn in the next two draws. (binomial coefficients can be left as such)


**Answer:** <img class="question-image" src="https://imagex.cdn.examgoal.net/r3yIiW32oClH1Ip2G/QNz79hshQVDYMLKOiHGajvVEQt8Nz/41RpeyHlHrSzgzx2n7SUoe/uploadfile.jpg" loading="lazy" alt="IIT-JEE 2004 Mathematics - Probability Question 56 English Answer"> 

---

### Q299. (JEE MAIN 2003 · easy)

The mean and variance of a random variable $$X$$ having binomial distribution are $$4$$ and $$2$$ respectively, then $$P(X=1)$$ is :

A. $${1 \over 4}$$
B. $${1 \over 32}$$
C. $${1 \over 16}$$
D. $${1 \over 8}$$

**Answer:** B

<details><summary>Solution</summary>

Mean = $$np$$ = 4

Variance = $$npq$$ = 2

$$ \Rightarrow 4 \times q$$ = 2

$$ \Rightarrow$$ $$q$$ = $${1 \over 2}$$

p = 1 - q = 1 - $${1 \over 2}$$ = $${1 \over 2}$$

n = 8

Now P(X = 1) = $${}^8{C_1}{\left( {{1 \over 2}} \right)^1}{\left( {{1 \over 2}} \right)^{8 - 1}}$$

                        = $$8 \times {1 \over {{2^8}}}$$

                        = $${1 \over {32}}$$

</details>

---

### Q300. (JEE MAIN 2003 · medium)

Events $$A, B, C$$ are mutually exclusive events such that $$P\left( A \right) = {{3x + 1} \over 3},$$ $$P\left( B \right) = {{1 - x} \over 4}$$ and $$P\left( C \right) = {{1 - 2x} \over 2}$$ The set of possible values of $$x$$ are in the interval.

A. $$\left[ {0,1} \right]$$
B. $$\left[ {{1 \over 3},{1 \over 2}} \right]$$
C. $$\left[ {{1 \over 3},{2 \over 3}} \right]$$
D. $$\left[ {{1 \
3},{13 \over 3}} \right]$$

**Answer:** B

<details><summary>Solution</summary>

Given $$P\left( A \right) = {{3x + 1} \over 3},$$ $$P\left( B \right) = {{1 - x} \over 4}$$ and $$P\left( C \right) = {{1 - 2x} \over 2}$$

We know for any event X, $$0 \le P\left( X \right) \le 1$$

$$\therefore$$ $$0 \le {{3x + 1} \over 3} \le 1$$

$$ \Rightarrow  - 1 \le 3x \le 2$$

$$ \Rightarrow  - {1 \over 3} \le x \le {2 \over 3}$$

 $$0 \le {{1 - x} \over 4} \le 1$$

$$ \Rightarrow  - 3 \le x \le 1$$

 $$0 \le {{1 - 2x} \over 2} \le 1$$

$$ \Rightarrow  - 1 \le 2x \le 1$$

$$ \Rightarrow  - {1 \over 2} \le x \le {1 \over 2}$$

In the question given that A, B and C are mutually exclusive

So $$P\left( {A \cup B \cup C} \right)$$ = $$P\left( {A} \right)$$ + $$P\left( {B} \right)$$ + $$P\left( {C} \right)$$

 
$$ \Rightarrow P\left( {A \cup B \cup C} \right)$$ = $${{3x + 1} \over 3}$$ + $${{1 - x} \over 4}$$ + $${{1 - 2x} \over 2}$$

$$\therefore$$ 0 $$ \le $$ $${{3x + 1} \over 3}$$ + $${{1 - x} \over 4}$$ + $${{1 - 2x} \over 2}$$ $$ \le $$ 1

0 $$ \le $$ 13 - 3$$x$$ $$ \le $$ 12

$$ \Rightarrow {1 \over 3} \le x \le {{13} \over 3}$$

From all those relations, we get

$$\max \left\{ { - {1 \over 3}, - 3, - {1 \over 2},{1 \over 3}} \right\}$$ $$ \le $$ $$x$$ $$ \le $$ $$\min \left\{ {{2 \over 3},1,{1 \over 2},{{13} \over 3}} \right\}$$

So, $${1 \over 3} \le x \le {1 \over 2}$$

$$ \Rightarrow $$ $$ \Rightarrow x \in \left[ {{1 \over 3},{1 \over 2}} \right]$$

</details>

---

### Q301. (JEE MAIN 2003 · easy)

Five horses are in a race. Mr. A selects two of the horses at random and bets on them. The probability that Mr. A selected the winning horse is :

A. $${{2 \over 5}}$$
B. $${{4 \over 5}}$$
C. $${{3 \over 5}}$$
D. $${{1 \over 5}}$$

**Answer:** A

<details><summary>Solution</summary>

X : Mr. A selected wining horse

$$\overline X $$ : Mr. A did not select wining horse

Mr. A selected two horses, now probability of not wining the first horse which Mr. A choses = $${4 \over 5}$$

And probability of not wining the second horse also which Mr. A choses = $${3 \over 4}$$ (Here Mr. A out of remaining 4 horses choses one horse among 3 horses which did not win)

$$\therefore$$ $$P(\overline X ) = {4 \over 5} \times {3 \over 4}$$

$$\therefore$$ $$P(X) = 1 - P(\overline X )$$

$$ = 1 - {4 \over 5} \times {3 \over 4}$$

$$ = 1 - {3 \over 5}$$

$$ = {2 \over 5}$$

</details>

---

### Q302. (JEE ADVANCED 2003 · easy)

Two numbers are selected randomly from the set $$S = \left\{ {1,2,3,4,5,6} \right\}$$ without replacement one by one. The probability that minimum of the two numbers is less than $$4$$ is

A. $$1/15$$
B. $$14/15$$
C. $$1/5$$
D. $$4/5$$

**Answer:** D

---

### Q303. (JEE ADVANCED 2003 · easy)

If $$P\left( B \right) = {3 \over 4},P\left( {A \cap B \cap \overline C } \right) = {1 \over 3}$$ and 

$$P\left( {\overline A  \cap B \cap \overline C } \right) = {1 \over 3},\,\,$$ then $$P\left( {B \cap C} \right)$$  is

A. $$1/12$$
B. $$1/6$$
C. $$1/15$$
D. $$1/9$$

**Answer:** A

---

### Q304. (JEE ADVANCED 2003 · medium)

$$A$$ is targeting to $$B, B$$ and $$C$$ are targeting to $$A.$$ Probability of hitting the target by $$A,B$$ and $$C$$ are  $${2 \over 3},{1 \over 2}$$ and $${1 \over 3}$$ respectively. If $$A$$ is hit then find the probability that $$B$$ hits the target and $$C$$ does not.


**Answer:** $${1 \over 2}$$ 

---

### Q305. (JEE ADVANCED 2003 · medium)

For a student to qualify, he must pass at least two out of three exams. The probability that he will pass the 1^{st} exam is $$p.$$ If he fails in one of the exams then the probability of his passing in the next exam is $${p \over 2}$$ otherwise it remains the same. Find the probability that he will qualify.


**Answer:** $$2{p^2} - {p^3}$$ 

---

### Q306. (JEE MAIN 2002 · easy)

A problem in mathematics is given to three students $$A,B,C$$ and their respective probability of solving the problem is $${1 \over 2},{1 \over 3}$$ and $${1 \over 4}.$$  Probability that the problem is solved is :

A. $${3 \over 4}$$
B. $${1 \over 2}$$
C. $${2 \over 3}$$
D. $${1 \over 3}$$

**Answer:** A

<details><summary>Solution</summary>

Given $$P\left( A \right) = {1 \over 2}$$, $$P\left( B \right) = {1 \over 3}$$, $$P\left( C \right) = {1 \over 4}$$

So, $$P\left( {\overline A } \right) = {1 \over 2}$$ (Probablity that the problem can't be solve by A)

$$P\left( {\overline B } \right) = {2 \over 3}$$ (Probablity that the problem can't be solve by B)

and $$P\left( {\overline C } \right) = {3 \over 4}$$ (Probablity that the problem can't be solve by C)

Now the probablity that the problem is solved by any one student of A, B and C = 1 - the probablity that the problem is solved by none of the students of A, B and C

$$P\left( {A \cup B \cup C} \right)$$ = 1 - $$P\left( {\overline A } \right)P\left( {\overline B } \right)P\left( {\overline C } \right)$$

$$ = 1 - {1 \over 2} \times {2 \over 3} \times {3 \over 4}$$

$$=$$ $${3 \over 4}$$

</details>

---

### Q307. (JEE MAIN 2002 · easy)

$$A$$ and $$B$$ are events such that $$P\left( {A \cup B} \right) = 3/4$$,$$P\left( {A \cap B} \right) = 1/4,$$ 

$$P\left( {\overline A } \right) = 2/3$$ then $$P\left( {\overline A  \cap B} \right)$$ is :

A. $$5/12$$
B. $$3/8$$
C. $$5/8$$
D. $$1/4$$

**Answer:** A

<details><summary>Solution</summary>

Given $$P\left( {A \cup B} \right) = 3/4$$,

$$P\left( {A \cap B} \right) = 1/4,$$ 

$$P\left( {\overline A } \right) = 2/3$$

We know, $$P\left( A \right)$$ = 1 - $$P\left( {\overline A } \right)$$

$$\therefore$$ $$P\left( A \right)$$ = 1 - $${2 \over 3}$$ = $${1 \over 3}$$

We know $$P\left( {A \cup B} \right)$$ = $$P\left( A \right)$$ + $$P\left( B \right)$$ - $$P\left( {A \cap B} \right)$$

$$ \Rightarrow $$$${3 \over 4}$$ = $${1 \over 3}$$ + $$P\left( B \right)$$ - $${1 \over 3}$$

$$ \Rightarrow $$ 1 = $${1 \over 3}$$ + $$P\left( B \right)$$

$$ \Rightarrow $$ $$P\left( B \right)$$ = $${2 \over 3}$$

We know $$P\left( {\overline A  \cap B} \right)$$ = $$P\left( B \right)$$ - $$P\left( {A \cap B} \right)$$

So $$P\left( {\overline A  \cap B} \right)$$ = $${2 \over 3}$$ - $${1 \over4}$$ = $${5 \over 12}$$

</details>

---

### Q308. (JEE MAIN 2002 · easy)

A dice is tossed $$5$$ times. Getting an odd number is considered a success. Then the variance of distribution of success is :

A. $$8/3$$
B. $$3/8$$
C. $$4/5$$
D. $$5/4$$

**Answer:** D

<details><summary>Solution</summary>

Total no of trials = 5

$$\therefore$$ n = 5

Odd no possibe are = {1, 3, 5} =3

Sample space = {1, 2, 3, 4, 5, 6} = 6

Probablity of getting odd number = $${3 \over 6}$$ = $${1 \over 2}$$

$$\therefore$$ p = $${1 \over 2}$$

Formula for variance = npq

where q = 1 - p = 1 - $${1 \over 2}$$ = $${1 \over 2}$$

$$\therefore$$ Variance = $$5 \times {1 \over 2} \times {1 \over 2}$$ = $${5 \over 4}$$

</details>

---

### Q309. (JEE ADVANCED 2002 · medium)

A box contains $$N$$ coins, $$m$$ of which are fair and the rest are biased. The probability of getting a head when a fair coin is tossed is $$1/2$$, while it is $$2/3$$ when a biased coin is tossed. A coin is drawn from the box at random and is tossed twice. The first time it shows head and the second time it shows tail. what is the probability that the coin drawn is fair?


**Answer:** $${{9m} \over {m + 8N}}$$ 

---

### Q310. (JEE ADVANCED 2001 · medium)

An urn contains $$m$$ white and $$n$$ black balls. A ball is drawn at random and is put back into the urn along with $$k$$ additional balls of the same colour as that of the ball drawn. A ball is again drawn  at random. What is the probability that the ball drawn now is white?


**Answer:** $$\,{m \over {m + n}}$$ 

---

### Q311. (JEE ADVANCED 2001 · hard)

An unbiased die, with faces numbered $$1,2,3,4,5,6,$$ is thrown $$n$$ times and the list of $$n$$ numbers showing up is noted. What is the probability that, among the numbers $$1,2,3,4,5,6,$$ only three numbers appear in this list?


**Answer:** $${{6{c_3}\left[ {{3^n} - 3\left( {{2^n}} \right) + 3} \right]} \over {{6^n}}}$$ 

---

### Q312. (JEE ADVANCED 2000 · medium)

A coin has probability $$p$$ of showing head when tossed. It is tossed $$n$$ times. Let $${p_n}$$ denote the probability that no two (or more) consecutive heads occur. Prove that $${p_1} = 1,{p_2} = 1 - {p^2}$$ and $${p_n} = \left( {1 - p} \right).\,\,{p_{n - 1}} + p\left( {1 - p} \right){p_{n - 2}}$$ for all $$n \ge 3.$$


**Answer:** Solve it.

---

### Q313. (JEE ADVANCED 1999 · medium)

If the integers $$m$$ and $$n$$ are chosen at random from $$1$$ to $$100$$, then the probability that a number of the form $${7^m} + {7^n}$$ is divisible by $$5$$ equals

A. $$1/4$$
B. $$1/7$$
C. $$1/8$$
D. $$1/49$$

**Answer:** A

---

### Q314. (JEE ADVANCED 1999 · medium)

The probabilities that a student passes in Mathematics, Physics and Chemistry are $$m, p$$ and $$c,$$ respectively. Of these subjects, the student has a $$75%$$ chance of passing in at least one, a $$50$$% chance of passing in at least two, and a $$40$$% chance of passing in exactly two. Which of the following relations are true?

A. $$p+m+c=19/20$$
B. $$p+m+c=27/20$$
C. $$pmc=1/10$$
D. $$pmc=1/4$$

**Answer:** C

---

### Q315. (JEE ADVANCED 1999 · medium)

Eight players $${P_1},{P_2},.....{P_8}$$ play a knock-out tournament. It is known that whenever the players $${P_i}$$ and $${P_j}$$ play, the player $${P_i}$$ will win if $$i < j.$$ Assuming that the players are paired at random in each round, what is the probability that the player $${P_4}$$ reaches the final?


**Answer:** $$4/35$$

---

### Q316. (JEE ADVANCED 1998 · easy)

There are four machines and it is known that exactly two of them are faulty. They are tested, one by one, in a random order till both the faulty machines are identified. Then the probability that only two tests are needed is

A. $$1/3$$
B. $$1/6$$
C. $$1/2$$
D. $$1/4$$

**Answer:** B

---

### Q317. (JEE ADVANCED 1998 · easy)

A fair coin is tossed repeatedly. If the tail appears on first four tosses, then the probability of the head appearing on the fifth toss equals

A. $$1/2$$
B. $$1/32$$
C. $$31/32$$
D. $$1/5$$

**Answer:** A

---

### Q318. (JEE ADVANCED 1998 · easy)

Seven white balls and three black balls are randomly placed in a row. The probability that no two black balls are placed adjacently equals

A. $$1/2$$
B. $$7/15$$
C. $$2/15$$
D. $$1/3$$

**Answer:** B

---

### Q319. (JEE ADVANCED 1998 · medium)

If $$E$$ and $$F$$ are events with $$P\left( E \right) \le P\left( F \right)$$ and $$P\left( {E \cap F} \right) > 0,$$ then

A. occurrence of $$E$$ $$ \Rightarrow $$ occurrence of $$F$$
B. occurrence of $$F$$ $$ \Rightarrow $$ occurrence of $$E$$
C. non-occurrence of $$E$$ $$ \Rightarrow $$ non-occurrence of $$F$$
D. none of the above implications holds

**Answer:** D

---

### Q320. (JEE ADVANCED 1998 · medium)

If from each of the three boxes containing $$3$$ white and $$1$$ black, $$2$$ white and $$2$$ black, $$1$$ white and $$3$$ black balls, one ball is drawn at random, then the probability that $$2$$ white and $$1$$ black ball will be drawn is

A. $$13/32$$
B. $$1/4$$
C. $$1/32$$
D. $$3/16$$

**Answer:** A

---

### Q321. (JEE ADVANCED 1998 · easy)

If $$\overline E $$ and $$\overline F  $$ are the complementary events of events $$E$$ and $$F$$ respectively and if $$0 < P\left( F \right) < 1,$$ then

A. $$P\left( {E/F} \right) + P\left( {\overline E /F} \right) = 1$$
B. $$P\left( {E/F} \right) + P\left( {E/\overline F } \right) = 1$$
C. $$P\left( {\overline E /F} \right) + P\left( {E/\overline F } \right) = 1$$
D. $$P\left( {E/\overline F } \right) + P\left( {\overline E /\overline F } \right) = 1$$

**Answer:** D

---

### Q322. (JEE ADVANCED 1998 · hard)

Let $${C_1}$$ and $${C_2}$$ be the graphs of the functions $$y = {x^2}$$ and $$y = 2x,$$ $$0 \le x \le 1$$ respectively. Let $${C_3}$$ be the graph of a function $$y=f(x),$$ $$0 \le x \le 1,$$ $$f(0)=0.$$ For a point $$P$$ on $${C_1},$$ let the lines through $$P,$$ parallel to the axes, meet $${C_2}$$ and $${C_3}$$ at $$Q$$ and $$R$$ respectively (see figure.) If for every position of $$P$$ (on $${C_1}$$ ), the areas of the shaded regions $$OPQ$$ and $$ORP$$ are equal, determine the function$$f(x).$$
![](https://gateclass.cdn.examgoal.net/S0nOnVhkgLrcMGzcP/G4lOA5uLQIPmf9yrrasuI3reyGp1L/sEKwTLZerI7gxzuYJdJL8S/uploadfile.jpg)


**Answer:** $$f\left( x \right) = {x^3} - {x^2}$$ 

---

### Q323. (JEE ADVANCED 1998 · medium)

Three players, $$A,B$$ and $$C,$$ toss a coin cyclically in that order (that is $$A, B, C, A, B, C, A, B,...$$) till a head shows. Let $$p$$ be the probability that the coin shows a head. Let $$\alpha ,\,\,\,\beta $$ and $$\gamma $$ be, respectively, the probabilities that $$A, B$$ and $$C$$ gets the first head. Prove that $$\beta  = \left( {1 - p} \right)\alpha $$ Determine $$\alpha ,\beta $$ and $$\gamma $$ (in terms of $$p$$).


**Answer:** $$\alpha  = {p \over {1 - {{\left( {1 - p} \right)}^3}}},$$ $$\beta  = {{\left( {1 - p} \right)p} \over {1 - {{\left( {1 - p} \right)}^3}}},$$ $$\gamma  = {{p{{\left( {1 - p} \right)}^2}} \over {1 - {{\left( {1 - p} \right)}^3}}}\,\,$$

---

### Q324. (JEE ADVANCED 1997 · medium)

If $$p$$ and $$q$$ are chosen randomly from the set $$\left\{ {1,2,3,4,5,6,7,8,9,10} \right\},$$ with replacement, determine the probability that the roots of the equation $${x^2} + px + q = 0$$ are real.


**Answer:** $$0.62$$

---

### Q325. (JEE ADVANCED 1996 · medium)

For the three events $$A, B,$$ and $$C,P$$ (exactly one of the events $$A$$ or $$B$$ occurs) $$=P$$ (exactly one of the two events $$B$$ or $$C$$ occurs)$$=P$$ (exactly one of the events $$C$$ or $$A$$ occurs)$$=p$$ and $$P$$ (all the three events occur simultaneously) $$ = {p^2},$$ where $$0 < p < 1/2.$$ Then the probability of at least one of the three  events $$A,B$$ and $$C$$ occurring is

A. $${{3p + 2{p^2}} \over 2}$$
B. $${{p + 3{p^2}} \over 4}$$
C. $${{p + 3{p^2}} \over 2}$$
D. $${{3p + 2{p^2}} \over 4}$$

**Answer:** A

---

### Q326. (JEE ADVANCED 1996 · medium)

In how many ways three girls and nine boys can be seated in two vans, each having  numbered seats, $$3$$ in the front and $$4$$ at the back? How many seating arrangements are possible if $$3$$ girls should sit together in a back row on adjacent seats? Now, if all the seating arrangements are equally likely, what is the probability of $$3$$ girls sitting together in a back row on adjacent seats?


**Answer:** $$7\left( {13!} \right),12!,1/9!$$ 

---

### Q327. (JEE ADVANCED 1995 · easy)

The probability of India winning a test match against West Indies is  $$1/2$$. Assuming independence from match to match the probability that in a $$5$$ match series India's second win occurs at third test is

A. $$1/8$$
B. $$1/4$$
C. $$1/2$$
D. $$2/3$$

**Answer:** B

---

### Q328. (JEE ADVANCED 1995 · easy)

Three of six vertices of a regular hexagon are chosen at random. The probability that the triangle with three vertices is equilateral, equals

A. $$1/2$$
B. $$1/5$$
C. $$1/10$$
D. $$1/20$$

**Answer:** C

---

### Q329. (JEE ADVANCED 1995 · medium)

Let $$0 < P\left( A \right) < 1,0 < P\left( B \right) < 1$$ and 

$$P\left( {A \cup B} \right) = P\left( A \right) + P\left( B \right) - P\left( A \right)P\left( B \right)$$ then

A. $$P\left( {B/A} \right) = P\left( B \right) - P\left( A \right)$$
B. $$P\left( {A' - B'} \right) = P\left( {A'} \right) - P\left( {B'} \right)$$
C. $$P\left( {A \cup B} \right)' = P\left( {A'} \right) - P\left( {B'} \right)$$
D. $$P\left( {A/B} \right) = P\left( A \right)$$

**Answer:** C

---

### Q330. (JEE ADVANCED 1994 · medium)

Let $$A, B, C$$ be three mutually independent events. Consider the two statements $${S_1}$$ and $${S_2}$$

$${S_1}\,:\,A$$ and $$B \cup C$$ are independent 

$${S_2}\,:\,A$$ and $$B \cap C$$ are independent

Then,

A. Both $${S_1}$$ and $${S_2}$$ are true
B. Only $${S_1}$$ is true
C. Only $${S_2}$$ is true
D. Neither $${S_1}$$ nor $${S_2}$$ is true

**Answer:** A

---

### Q331. (JEE ADVANCED 1994 · medium)

An unbiased coin is tossed. If the result is a head, a pair of unbiased dice is rolled and the number obtained by adding the numbers on the two faces is noted. If the result is a tail, a card from a well shuffled pack of eleven cards numbered $$2, 3,4,.....12$$ is picked and the number on the card is noted. What is the probability that the noted number is either $$7$$ or $$8$$?


**Answer:** $$0.2436$$

---

### Q332. (JEE ADVANCED 1994 · medium)

If two events $$A$$ and $$B$$ are such that $$P\,\,\left( {{A^c}} \right)\,\, = \,\,0.3,\,\,P\left( B \right) = 0.4$$ and $$P\left( {A \cap {B^c}} \right) = 0.5,$$  then $$P\left( {B/\left( {A \cup {B^c}} \right)} \right.$$$$\left. \, \right] = $$ ............


**Answer:** $$1/4$$

---

### Q333. (JEE ADVANCED 1993 · easy)

An unbiased die with faces marked $$1,2,3,4,5$$ and $$6$$ is rolled four times. Out of four face values obtained, the probability that the minimum face value is not less than $$2$$ and the maximum face value is not greater than $$5,$$ is then:

A. $$16/81$$
B. $$1/81$$
C. $$80/81$$
D. $$65/81$$

**Answer:** A

---

### Q334. (JEE ADVANCED 1993 · medium)

$$E$$ and $$F$$ are two independent events. The probability that both $$E$$ and $$F$$ happen is $$1/12$$ and the probability that neither $$E$$ nor $$F$$ happens is $$1/2.$$ Then,

A. $$\,P\left( E \right) = 1/3,P\left( F \right) = 1/4$$
B. $$\,P\left( E \right) = 1/2,P\left( F \right) = 1/6$$
C. $$\,P\left( E \right) = 1/6,P\left( F \right) = 1/2$$
D. $$\,P\left( E \right) = 1/4,P\left( F \right) = 1/3$$

**Answer:** D

---

### Q335. (JEE ADVANCED 1993 · medium)

Numbers are selected at random, one at a time, from the two- digit numbers $$00, 01, 02 ......, 99$$ with replacement. An event $$E$$ occurs if only if the product of the two digits of a selected number is $$18$$. If four numbers are selected, find probability that the event $$E$$ occurs at least $$3$$ times.


**Answer:** $${{97} \over {{{\left( {25} \right)}^4}}}$$ 

---

### Q336. (JEE ADVANCED 1992 · medium)

India plays two matches each with West Indies and Australia. In any match the probabilities of India getting, points $$0,$$ $$1$$ and $$2$$ are $$0.45,  0.05$$ and $$0.50$$ respectively. Assuming that the outcomes are independent, the probability of India getting at least $$7$$ points is

A. $$0.8750$$
B. $$0.0875$$
C. $$0.0625$$
D. $$0.0250$$

**Answer:** B

---

### Q337. (JEE ADVANCED 1992 · medium)

A lot contains $$50$$ defective and $$50$$ non defective bulbs. Two bulbs are drawn at random, one at a time, with replacement. The events $$A, B, C$$ are defined as 

$$A=$$ (the first bulbs is defective)

$$B=$$ (the second bulbs is non-defective)

$$C=$$ (the two bulbs are both defective or both non defective) 

Determine whether 

(i) $$\,\,\,\,\,$$ $$A, B, C$$ are pairwise independent

(ii)$$\,\,\,\,\,$$ $$A, B, C$$ are independent


**Answer:** $$A, B, C$$ are pairwise independent but $$A, B, C$$ are dependent.

---

### Q338. (JEE ADVANCED 1992 · easy)

Three faces of a  fair die are yellow, two faces red and one blue. The die is tossed three times. The probability that the colours, yellow, red and blue, appear in the first, second and the third tosses respectively is ...............


**Answer:** $$1/36$$

---

### Q339. (JEE ADVANCED 1991 · medium)

For any two events $$A$$ and $$B$$ in a simple space

A. $$P\left( {A/B} \right) \ge {{P\left( A \right) + P\left( B \right) - 1} \over {P\left( B \right)}},P\left( B \right) \ne 0$$  is always true
B. $$P\left( {A \cap \overline B } \right) = P\left( A \right) - P\left( {A \cap B} \right)\,\,$$ does not hold
C. $$P\left( {A \cup B} \right) = 1 - P\left( {\overline A } \right)P\left( {\overline B } \right),$$ if $$A$$ and $$B$$ are independent
D. $$P\left( {A \cup B} \right) = 1 - P\left( {\overline A } \right)P\left( {\overline B } \right),$$ if $$A$$ and $$B$$ are disjoint.

**Answer:** A

---

### Q340. (JEE ADVANCED 1991 · medium)

In a test an examine either guesses or copies or knows the answer to a multiple choice question with four choices. The probability that he make a guess is $$1/3$$ and the probability that he  copies the answer is $$1/6$$. The probability that his answer is correct given that he copied it, is $$1/8$$. Find the probability that he knew the answer to the questions given that he correctly answered it.


**Answer:** $$24/29$$

---

### Q341. (JEE ADVANCED 1991 · medium)

If the mean and the variance of binomial variate $$X$$ are $$2$$ and $$1$$ respectively, then the probability that $$X$$ takes a value greater than one is equal to ...............


**Answer:** $$11/16$$

---

### Q342. (JEE ADVANCED 1990 · easy)

A is a set containing $$n$$ elements. $$A$$ subset $$P$$ of $$A$$ is chosen at random. The set $$A$$ is reconstructed by replacing the elements of $$P.$$ $$A$$ subset $$Q$$ of $$A$$ is again chosen at random. Find the probability that $$P$$ and $$Q$$ have no common elements.


**Answer:** $${\left( {{3 \over 4}} \right)^n}$$ 

---

### Q343. (JEE ADVANCED 1990 · easy)

Let $$A$$ and $$B$$ be two events such that $$P\,\,\left( A \right)\,\, = \,\,0.3$$ and $$P\left( {A \cup B} \right) = 0.8.$$ If $$A$$ and $$B$$ are independent events then $$P(B)=$$ ................


**Answer:** $$5/7$$

---

### Q344. (JEE ADVANCED 1989 · easy)

If $$E$$ and $$F$$ are independent events such that $$0 < P\left( E \right) < 1$$ and $$0 < P\left( F \right) < 1,$$ then

A. $$E$$ and $$F$$ are mutually exclusive
B. $$E$$ and $${F^c}$$ (the complement of the event $$F$$) are independent
C. $${E^c}$$ and $${F^c}$$ are independent
D. $$P\left( {E|F} \right) + P\left( {{E^c}|F} \right) = 1.$$

**Answer:** C

---

### Q345. (JEE ADVANCED 1989 · medium)

Suppose the probability for A to win a game against B is $$0.4.$$ If $$A$$ has an option of playing either a "best of $$3$$ games" or a "best of $$5$$ games" match against $$B$$, which option should be choose so that the probability of his winning the match is higher ? (No game ends in a draw).


**Answer:** best of $$3$$ games

---

### Q346. (JEE ADVANCED 1989 · medium)

A pair of fair dice is rolled together till a sum of either $$5$$ or $$7$$ is obtained. Then the probability that $$5$$ comes before $$7$$ is ...............


**Answer:** $$2/5$$

---

### Q347. (JEE ADVANCED 1989 · easy)

If the probability for $$A$$ to fail in an examination is $$0.2$$ and that for $$B$$ is $$0.3$$, then the probability that either $$A$$ or $$B$$ fails is $$0.5$$

A. TRUE
B. FALSE

**Answer:** B

---

### Q348. (JEE ADVANCED 1988 · medium)

One hundred identical coins, each with probability, $$p,$$ of showing up heads are tossed once. If $$0 < p < 1$$ and the probability of heads showing on $$50$$ coins is equal to that of heads showing on $$51$$ coins, then the value of $$p$$ is

A. $$1/2$$
B. $$49/101$$
C. $$50/101$$
D. $$51/101.$$

**Answer:** D

---

### Q349. (JEE ADVANCED 1988 · easy)

For two given events $$A$$ and $$B,$$ $$P\left( {A \cap B} \right)$$

A. not less than $$P\left( A \right) + P\left( B \right) - 1$$
B. not greater than $$P\left( A \right) + P\left( B \right)$$
C. equal to $$P\left( A \right) + P\left( B \right) - P\left( {A \cup B} \right)\,\,$$
D. $$P\left( A \right) + P\left( B \right) + P\left( {A \cup B} \right)\,\,$$

**Answer:** B

---

### Q350. (JEE ADVANCED 1988 · hard)

A box contains $$2$$ fifty paise coins, $$5$$ twenty five paise coins and a certain fixed number $$N\,\,\left( { \ge 2} \right)$$ of ten and five paise coins. Five coins are taken out of the box at random. Find the probability that the total value of these $$5$$ coins is less than one rupee and fifty paise.


**Answer:** $$\,1 - {{10\left( {N + 2} \right)} \over {N + 7{c_5}}}$$ 

---

### Q351. (JEE ADVANCED 1988 · medium)

Urn $$A$$ contains $$6$$ red and $$4$$ black balls and urn $$B$$ contains $$4$$ red and $$6$$ black balls. One ball is drawn at random from urn $$A$$ and placed in urn $$B$$. The one ball is drawn at random from urn $$B$$ and placed in urn $$A$$. If one ball is now drawn at random from urn $$A$$, the probability that it is found to be red is ................


**Answer:** $$32/55$$

---

### Q352. (JEE ADVANCED 1987 · medium)

A man takes a step forward with probability $$0.4$$ and backwards with probability $$0.6$$ Find the probability that at the end of eleven steps he is one step away from the starting point.


**Answer:** $$0.37$$

---

### Q353. (JEE ADVANCED 1986 · easy)

The probability that at least one of the events $$A$$ and $$B$$ occurs is $$0.6$$. If $$A$$ and $$B$$ occur simultaneously with probability $$0.2,$$ then $$P\left( {\overline A } \right) + P\left( {\overline B } \right)$$ is

A. $$0.4$$
B. $$0.8$$
C. $$1.2$$
D. $$1.4$$

**Answer:** C

---

### Q354. (JEE ADVANCED 1986 · medium)

A student appears for tests, $$I$$, $$II$$ and $$III$$. The student is successful if he passes either in tests $$I$$ and $$II$$ or tests $$I$$ and $$III$$. The probabilities of student passing in tests $$I$$, $$II$$ and $$III$$ are $$p, q$$ and $${1 \over 2}$$ respectively. If the probability that the student is successful is $${1 \over 2}$$, then

A. $$p=q=1$$
B. $$p = q = {1 \over 2}$$
C. $$p=1,$$ $$q=0$$
D. $$p = 1,q = {1 \over 2}$$

**Answer:** C

---

### Q355. (JEE ADVANCED 1986 · hard)

A lot contains $$20$$ articles. The probability that the lot contains exactly $$2$$ defective articles is $$0.4$$ and the probability that the lot contains exactly $$3$$ defective articles is $$0.6$$. Articles are drawn from the lot at random one by one without replacement and are tested till all defective articles are found. What is the probability that the testing procedure ends at the twelth testing.


**Answer:** $$99/1900$$

---

### Q356. (JEE ADVANCED 1986 · medium)

If $${{1 + 3p} \over 3},\,\,\,{{1 - p} \over 4}$$ and $$\,{{1 - 2p} \over 2}$$ are the probabilities of three mutually exclusive events, then the set of all values of $$p$$ is ..............


**Answer:** $${1 \over 3} \le p \le {1 \over 2}$$ 

---

### Q357. (JEE ADVANCED 1985 · medium)

In a multiple-choice question there are four alternative answers, of which one or more are correct. A candidate will get marks in the question only if he ticks the correct answers. The candidate decides to tick the answers at random, If he is allowed upto three chances to answer the questions, find the probability that he will get marks in the questions.


**Answer:** $$1/5$$

---

### Q358. (JEE ADVANCED 1985 · easy)

$$P\left( {A \cup B} \right) = P\left( {A \cap B} \right)$$ if and only if the relation between $$P(A)$$ and $$P(B)$$ is .............


**Answer:** $$P(A)$$ $$=$$ $$P(B)$$

---

### Q359. (JEE ADVANCED 1985 · medium)

A box contains $$100$$ tickets numbered $$1, 2, ....., 100.$$ Two tickets are chosen at random. It is given that the maximum number on the two chosen tickets is not more than $$10.$$ The minimum number on them is $$5$$ with probability ........


**Answer:** $$1/9$$

---

### Q360. (JEE ADVANCED 1984 · easy)

Three identical dice are rolled. The probability that the same number will appear on each of them is

A. $$1/6$$
B. $$1/36$$
C. $$1/18$$
D. $$3/28$$

**Answer:** B

---

### Q361. (JEE ADVANCED 1984 · medium)

A box contains $$24$$ identical balls of which $$12$$ are white and $$12$$ are black. The balls are drawn at random from the box one at a time with replacement. The probability that a white ball is drawn for the $$4$$th time on the $$7$$th draw is

A. $$5/64$$
B. $$27/32$$
C. $$5/32$$
D. $$1/2$$

**Answer:** C

---

### Q362. (JEE ADVANCED 1984 · easy)

If $$M$$ and $$N$$ are any two events, the probability that exactly one of them occurs is

A. $$P\left( M \right) + P\left( N \right) - 2P\left( {M \cap N} \right)$$
B. $$P\left( M \right) + P\left( N \right) - P\left( {M \cap N} \right)$$
C. $$P\left( {{M^c}} \right) + P\left( {{N^c}} \right) - 2P\left( {{M^c} \cap {N^c}} \right)$$
D. $$P\left( {M \cap {N^c}} \right) + P\left( {{M^c} \cap N} \right)$$

**Answer:** A

---

### Q363. (JEE ADVANCED 1984 · medium)

In a certain city only two newspapers $$A$$ and $$B$$ are published, it is known that $$25$$% of the city population reads $$A$$ and $$20$$% reads $$B$$ while $$8$$% reads both $$A$$ and $$B$$. It is also known that $$30$$% of those who read $$A$$ but not $$B$$ look into advertisements and $$40$$% of those who read $$B$$ but not $$A$$ look into advertisements while $$50$$% of those who read both $$A$$ and $$B$$ look into advertisements. What is the percentage of the population that reads an advertisement?


**Answer:** $$13.9$$%

---

### Q364. (JEE ADVANCED 1983 · medium)

Fifteen coupons are numbered $$1, 2 ........15,$$ respectively. Seven coupons are selected at random one at a time with replacement. The probability that the largest number appearing on a selected coupon is $$9,$$ is

A. $${\left( {{9 \over {16}}} \right)^6}$$
B. $${\left( {{18 \over {15}}} \right)^7}$$
C. $${\left( {{3 \over {5}}} \right)^7}$$
D. none of these

**Answer:** C

---

### Q365. (JEE ADVANCED 1983 · medium)

$$A, B, C$$ are events such that

$$P\left( A \right) = 0.3,P\left( B \right) = 0.4,P\left( C \right) = 0.8$$

$$P\left( {AB} \right) = 0.08,P\left( {AC} \right) = 0.28;\,\,P\left( {ABC} \right) = 0.09$$
If $$P\left( {A \cup B \cup C} \right) \ge 0.75,$$ then show that $$P$$ $$(BC)$$ lies in the interval $$0.23 \le x \le 0.48$$


**Answer:** Solve it.

---

### Q366. (JEE ADVANCED 1983 · hard)

Cards are drawn one by one at random from a well - shuffled full pack of $$52$$ playing cards until $$2$$ aces are obtained for the first time. If $$N$$ is the number of cards required to be drawn, then show that $${P_r}\left\{ {N = n} \right\} = {{\left( {n - 1} \right)\left( {52 - n} \right)\left( {51 - n} \right)} \over {50 \times 49 \times 17 \times 13}}$$ where $$2 \le n \le 50$$


**Answer:** Solve it.

---

### Q367. (JEE ADVANCED 1983 · medium)

If the letters of the word "Assassin" are written down at random in a row, the probability that no two S's occur together is $$1/35$$

A. TRUE
B. FALSE

**Answer:** B

---

### Q368. (JEE ADVANCED 1982 · easy)

If $$A$$ and $$B$$ are two events such that $$P\left( A \right) > 0,$$ and $$P\left( B \right) \ne 1,$$ then $$P\left( {{{\overline A } \over {\overline B }}} \right)$$ is equal to

A. $$1 - P({A \over B})$$ (Here $$\overline A $$ and $$\overline B $$ are complements of $$A$$ and $$B$$ respectively).
B. $$1 - P({{\overline A } \over B})$$ (Here $$\overline A $$ and $$\overline B $$ are complements of $$A$$ and $$B$$ respectively).
C. $${{1 - P\left( {A \cup B} \right)} \over {P\left( {\overline B } \right)}}$$ (Here $$\overline A $$ and $$\overline B $$ are complements of $$A$$ and $$B$$ respectively).
D. $${{P\left( {\overline A } \right)} \over {P\left( {\overline B } \right)}}$$ (Here $$\overline A $$ and $$\overline B $$ are complements of $$A$$ and $$B$$ respectively).

**Answer:** C

---

### Q369. (JEE ADVANCED 1982 · medium)

$$A$$ and $$B$$ are two candidates seeking admission in $$IIT.$$ The probability that $$A$$ is selected is $$0.5$$ and the probability that both $$A$$ and $$B$$ are selected is atmost $$0.3$$. Is it possible that the  probability of $$B$$ getting selected is $$0.9$$ ?


**Answer:** No.

---

### Q370. (JEE ADVANCED 1981 · easy)

An anti-aircraft gun can take a maximum of four shots at an enemy plane moving away from  it. The probabilities of hitting the plane at the  first, second, third and fourth shot are $$0.4, 0.3, 0.2$$ and $$0.1$$ respectively. What is the probability that the gun hits the plane?


**Answer:** $$0.69$$

---

### Q371. (JEE ADVANCED 1981 · easy)

For a biased die the probabilities for the different faces to turn up are given below :
![](https://gateclass.cdn.examgoal.net/9PAdvaEcM5xxzIcNg/njAIqL940xuW6ox9oZMo0QXgTeBBt/H9KnSoBmSyklVRflVL2A7D/image.svg) 
This die tossed and you are told that either face $$1$$ or face $$2$$ has turned up. Then the probability that it is face $$1$$ is ...............


**Answer:** $${5 \over {21}}$$ 

---

### Q372. (JEE ADVANCED 1980 · easy)

Two events $$A$$ and $$B$$ have probabilities $$0.25$$ and $$0.50$$ respectively. The probability that both $$A$$ and $$B$$ occur simultaneously is $$0.14$$. Then the probability that neither $$A$$ nor $$B$$ occurs is

A. $$0.39$$
B. $$0.25$$
C. $$0.11$$
D. none of these

**Answer:** A

---

### Q373. (JEE ADVANCED 1980 · easy)

The probability that an event $$A$$ happens in one trial of an experiment is $$0.4.$$ Three independent trials of the experiment are performed. The probability that the event $$A$$ happens at least once is

A. $$0.936$$
B. $$0.784$$
C. $$0.904$$
D. none of these

**Answer:** B

---

### Q374. (JEE ADVANCED 1979 · easy)

Two fair dice are tossed. Let $$x$$ be the event that the first die shows an even number and $$y$$ be the event that the second die shows an odd number. The two events $$x$$ and $$y$$ are:

A. Mutually exclusive
B. Independent and mutually exclusive
C. Dependent
D. None of these.

**Answer:** D

---

### Q375. (JEE ADVANCED 1979 · medium)

Six boys and six girls sit in a row randomly. Find the probability that 

(i) the six girls sit together 

(ii) the boys and girls sit alternately.


**Answer:** (i) $${1 \over {132}}$$
<br>(ii) $${1 \over {462}}$$

---

### Q376. (JEE ADVANCED 1978 · easy)

Balls are drawn one-by-one without replacement from a box containing $$2$$ black, $$4$$ white and $$3$$ red balls till all the balls are drawn. Find the probability that the balls drawn are in the order $$2$$ black, $$4$$ white and $$3$$ red.


**Answer:** $${1 \over {1260}}$$ 

---

# Probability — Formula Sheet

| # | Formula | When to use |
|---|---------|-------------|
| 1 | $P(E)=\dfrac{n(E)}{n(S)}$ | Equally likely outcomes — count favourable over total |
| 2 | $0\le P(E)\le 1,\quad P(S)=1,\quad P(\varnothing)=0$ | Basic axiom bounds; validity check on assignments |
| 3 | $\sum_i p(\omega_i)=1$ with each $p(\omega_i)\in[0,1]$ | Check a given probability assignment is legal |
| 4 | $P(A')=1-P(A)$ | Complement; "at least one" = $1-P(\text{none})$ |
| 5 | $P(A\cup B)=P(A)+P(B)-P(A\cap B)$ | Probability of "$A$ or $B$" (addition rule) |
| 6 | $P(A\cup B)=P(A)+P(B)$ | Only when $A,B$ are mutually exclusive |
| 7 | $P(A\cup B\cup C)=\sum P(A)-\sum P(A\cap B)+P(A\cap B\cap C)$ | Three-event inclusion–exclusion |
| 8 | $P(A'\cap B')=1-P(A\cup B)$ | "Neither $A$ nor $B$" (De Morgan) |
| 9 | $P(E\mid F)=\dfrac{P(E\cap F)}{P(F)},\ P(F)\neq 0$ | Conditional probability of $E$ given $F$ |
| 10 | $P(E'\mid F)=1-P(E\mid F)$ | Complement inside a conditional |
| 11 | $P(E\cap F)=P(E)\,P(F\mid E)=P(F)\,P(E\mid F)$ | Multiplication rule; "without replacement" draws |
| 12 | $P(E\cap F\cap G)=P(E)P(F\mid E)P(G\mid E\cap F)$ | Chained multiplication for three events |
| 13 | $P(A\cap B)=P(A)\,P(B)$ | Definition/test of independence |
| 14 | $P(A\cup B)=1-P(A')P(B')$ | "At least one" of two independent events |
| 15 | $A,B,C$ mutually independent: all pairs multiply **and** $P(A\cap B\cap C)=P(A)P(B)P(C)$ | Verifying independence of three events |
| 16 | $P(A)=\sum_j P(E_j)\,P(A\mid E_j)$ | Total probability over a partition $\{E_j\}$ |
| 17 | $P(E_i\mid A)=\dfrac{P(E_i)P(A\mid E_i)}{\sum_j P(E_j)P(A\mid E_j)}$ | Bayes' theorem — reverse/posterior probability |
| 18 | $\mu=E(X)=\sum_i x_i p_i$ | Mean (expectation) of a discrete random variable |
| 19 | $\operatorname{Var}(X)=\sum_i x_i^2 p_i-\mu^2=E(X^2)-[E(X)]^2$ | Variance of a random variable |
| 20 | $\sigma=\sqrt{\operatorname{Var}(X)}$ | Standard deviation |
| 21 | $P(X=r)=\binom{n}{r}p^r q^{\,n-r},\ q=1-p$ | Binomial: $r$ successes in $n$ Bernoulli trials |
| 22 | Binomial mean $=np$, variance $=npq$ | Quick mean/variance for $n$ independent trials |

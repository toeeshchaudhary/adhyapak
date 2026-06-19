# Probability

> When a doctor reads a "positive" cancer test, the patient's real chance of having the disease can still be under $10\%$ — and the only way to know that is **probability**. This is the maths of reasoning under uncertainty: dice, cards, medical tests, spam filters, and every JEE question that begins "a ball is drawn at random…"

**Prerequisites:** [[math-05-permutations-combinations]]

## The big idea

You can't predict the next coin toss. But you *can* predict that over many tosses, heads will come up about **half** the time. Probability is the number we attach to "how likely?" — a value between $0$ (impossible) and $1$ (certain) that captures the long-run fraction of times an event happens.

The whole subject grows from one childishly simple idea. List every outcome that *could* happen — the **sample space**. If all outcomes are equally likely, then the probability of an event is just **counting**:

$$P(E) = \frac{\text{number of outcomes favourable to } E}{\text{total number of outcomes}} = \frac{n(E)}{n(S)}.$$

A die has $6$ equally likely faces; the event "even number" is $\{2,4,6\}$, so its probability is $\tfrac{3}{6}=\tfrac12$. That's it. Everything else in this chapter — conditional probability, independence, Bayes' theorem — is built on top of this counting picture, plus a few rules for combining events. The "counting" itself is exactly the [[math-05-permutations-combinations]] you already know, which is why half of JEE probability is really a combinatorics problem wearing a disguise.

## Build-up

### Sample space and events

A **random experiment** is one whose outcome you can't predict in advance but whose *set* of possible outcomes you can list. That set is the **sample space** $S$. Each member is a **sample point**.

- Tossing two coins: $S=\{HH, HT, TH, TT\}$, so $n(S)=4$.
- Throwing two dice: $S=\{(x,y): x,y\in\{1,\dots,6\}\}$, so $n(S)=36$.

An **event** is any *subset* $E\subseteq S$. Because events are sets, the whole language of [[math-01-sets-relations-functions]] applies directly:

- **Impossible event:** $\varnothing$ (e.g. a die showing $7$). **Sure event:** $S$ itself.
- **Simple (elementary) event:** one sample point, like $\{HH\}$.
- **Compound event:** more than one point, like "at least one head."
- **Complement** "not $A$": $A' = S - A$.
- **"$A$ or $B$":** $A\cup B$.  **"$A$ and $B$":** $A\cap B$.  **"$A$ but not $B$":** $A - B = A\cap B'$.

Two events are **mutually exclusive** (disjoint) if they can't happen together: $A\cap B=\varnothing$. Events $E_1,\dots,E_n$ are **exhaustive** if at least one always occurs: $E_1\cup\cdots\cup E_n = S$. If they are *both* pairwise disjoint *and* exhaustive, they form a **partition** of $S$ — think of it as slicing $S$ into non-overlapping pieces that together cover everything. (The simplest partition is $\{A, A'\}$.)

### The axioms — what "probability" legally means

Rather than always counting, we define probability abstractly. A probability $P$ assigns to every event a number obeying three **axioms** (Kolmogorov, 1933):

1. $P(E)\ge 0$ for every event $E$.
2. $P(S)=1$.
3. If $A$ and $B$ are mutually exclusive, $P(A\cup B)=P(A)+P(B)$.

From these alone, $P(\varnothing)=0$ and $0\le P(E)\le 1$. If you assign a probability $p(\omega_i)$ to each sample point with $\sum p(\omega_i)=1$, then $P(A)=\sum_{\omega_i\in A}p(\omega_i)$. When all $n$ points are **equally likely**, each gets $\tfrac1n$ and we recover the counting formula $P(A)=n(A)/n(S)$.

> **Validity check (a JEE favourite):** an assignment is legal only if *every* number is in $[0,1]$ **and** they sum to $1$. A list like $0.1, 0.2, 0.3, 0.4, 0.5, 0.6$ fails — it sums to $2.1$.

### The addition rule

What's $P(A\cup B)$? If you add $P(A)+P(B)$ you count the overlap $A\cap B$ **twice**, so subtract it once:

$$\boxed{P(A\cup B) = P(A) + P(B) - P(A\cap B).}$$

This is the **inclusion–exclusion** principle for probability. For three events it extends to

$$P(A\cup B\cup C) = P(A)+P(B)+P(C) - P(A\cap B) - P(B\cap C) - P(C\cap A) + P(A\cap B\cap C).$$

Two consequences you'll use constantly:

- **Complement rule:** since $A$ and $A'$ partition $S$, $\;P(A') = 1 - P(A)$. Whenever a problem says "at least one," compute $1 - P(\text{none})$ instead — it's almost always faster.
- **De Morgan in probability:** $P(A'\cap B') = P\big((A\cup B)'\big) = 1 - P(A\cup B)$ ("neither $A$ nor $B$").

### Conditional probability — updating on information

Here is where probability gets *interesting*. Suppose you toss three coins and I tell you "the first coin is a tail." Does that change the chance of "at least two heads"? Yes — the information **shrinks the sample space** to only the outcomes consistent with what you learned.

The **conditional probability of $E$ given $F$** (read "$E$ given $F$") is

$$\boxed{P(E\mid F) = \frac{P(E\cap F)}{P(F)}}, \qquad P(F)\neq 0.$$

Intuition: $F$ is your new universe. Within it, the favourable outcomes for $E$ are exactly those in $E\cap F$. Dividing top and bottom by $n(S)$ turns the count $\dfrac{n(E\cap F)}{n(F)}$ into the probability form above. Properties (all inherited from the axioms applied inside $F$):

- $P(S\mid F) = P(F\mid F) = 1$,
- $P(E'\mid F) = 1 - P(E\mid F)$,
- $P\big((A\cup B)\mid F\big) = P(A\mid F) + P(B\mid F) - P\big((A\cap B)\mid F\big)$.

### The multiplication rule

Rearranging the definition of conditional probability gives the probability of *both* events happening:

$$P(E\cap F) = P(E)\,P(F\mid E) = P(F)\,P(E\mid F).$$

This is the engine for **"draw without replacement"** problems. Drawing two black balls from an urn of $10$ black and $5$ white:

$$P(\text{both black}) = \underbrace{\frac{10}{15}}_{P(E)}\cdot\underbrace{\frac{9}{14}}_{P(F\mid E)} = \frac{3}{7}.$$

For three events it chains: $P(E\cap F\cap G) = P(E)\,P(F\mid E)\,P(G\mid E\cap F)$.

### Independence

Sometimes learning $F$ tells you **nothing** about $E$ — like drawing a card and asking "is it a spade?" versus "is it an ace?" Then $P(E\mid F)=P(E)$, and the multiplication rule collapses to the clean test:

$$\boxed{A \text{ and } B \text{ independent} \iff P(A\cap B) = P(A)\,P(B).}$$

If $A,B$ are independent, so are $A,B'$; $A',B$; and $A',B'$. **Do not confuse independence with mutual exclusivity** — they are near opposites. Mutually exclusive events with nonzero probability *can't* be independent (if one happens, the other definitely doesn't, which is maximal dependence). Three events $A,B,C$ are **mutually independent** only if all four conditions hold: each pair multiplies *and* $P(A\cap B\cap C)=P(A)P(B)P(C)$. Pairwise independence alone is not enough.

For independent $A,B$, "at least one occurs" is cleanest via the complement: $P(A\cup B) = 1 - P(A')P(B')$.

### Total probability — averaging over causes

Let $E_1,\dots,E_n$ **partition** $S$ (disjoint, exhaustive, each with nonzero probability). Any event $A$ can be sliced along this partition, $A = (A\cap E_1)\cup\cdots\cup(A\cap E_n)$, and since those pieces are disjoint:

$$\boxed{P(A) = \sum_{j=1}^{n} P(E_j)\,P(A\mid E_j).}$$

Read it as a **weighted average**: the overall chance of $A$ is the average of its chance under each scenario $E_j$, weighted by how likely that scenario is. (E.g. "ball drawn is red" averaged over "which bag it came from.")

### Bayes' theorem — reversing the conditioning

Total probability goes *forward* (cause $\to$ effect: given the bag, find $P(\text{red})$). Bayes goes *backward* (effect $\to$ cause: given red, which bag?). Combine the definition of conditional probability with the multiplication and total-probability rules:

$$\boxed{P(E_i\mid A) = \frac{P(E_i)\,P(A\mid E_i)}{\displaystyle\sum_{j=1}^{n} P(E_j)\,P(A\mid E_j)}.}$$

The terms have names: $P(E_i)$ is the **prior** (before evidence), $P(E_i\mid A)$ is the **posterior** (after evidence $A$), and $P(A\mid E_i)$ is the **likelihood**. Bayes is "the formula for the probability of causes" — it tells you which hypothesis most likely produced the observed evidence. The famous counter-intuitive result: a $90\%$-accurate test for a disease that only $0.1\%$ of people have still leaves a positive-tester with under a $10\%$ real chance of being sick, because the huge healthy majority generates many false positives. Don't trust your gut here — trust the formula.

### Random variables

So far events are *yes/no*. A **random variable** $X$ is a real-valued function on the sample space — it attaches a *number* to each outcome. Toss two coins and let $X=$ "number of heads": $X(HH)=2$, $X(HT)=X(TH)=1$, $X(TT)=0$.

A (discrete) random variable's behaviour is captured by its **probability distribution**: a table of each value $x_i$ with $P(X=x_i)=p_i$, where every $p_i\ge 0$ and $\sum p_i = 1$.

$$
\begin{array}{c|ccc}
X & x_1 & x_2 & \cdots & x_n\\\hline
P & p_1 & p_2 & \cdots & p_n
\end{array}
$$

### Mean and variance of a random variable

Two numbers summarise a distribution. The **mean** (or **expectation** $E(X)$, denoted $\mu$) is the long-run *average* value — a probability-weighted sum:

$$\mu = E(X) = \sum_{i} x_i\,p_i.$$

The **variance** measures *spread* — how far values typically land from the mean:

$$\sigma^2 = \operatorname{Var}(X) = \sum_i (x_i-\mu)^2 p_i = \underbrace{\sum_i x_i^2 p_i}_{E(X^2)} - \mu^2.$$

The second form, $\operatorname{Var}(X)=E(X^2)-[E(X)]^2$, is the one you'll actually compute with. The **standard deviation** is $\sigma=\sqrt{\operatorname{Var}(X)}$, in the same units as $X$. (This is the same mean/variance machinery you meet again with grouped data in [[math-21-statistics]] — there the weights are frequencies; here they're probabilities.)

### The binomial distribution

The headline named distribution. Suppose you repeat an experiment $n$ times, where each trial is **independent** and has only two outcomes — "success" (prob. $p$) or "failure" (prob. $q=1-p$). These are **Bernoulli trials**. Let $X$ = number of successes. Then

$$\boxed{P(X=r) = \binom{n}{r} p^{r} q^{\,n-r}, \qquad r=0,1,2,\dots,n.}$$

*Why?* Any one specific sequence with $r$ successes and $n-r$ failures has probability $p^r q^{n-r}$ (independence multiplies). There are $\binom{n}{r}$ such sequences (choose which trials succeed — pure [[math-05-permutations-combinations]]). Add them up. Notice these probabilities are exactly the terms of $(q+p)^n$ — the [[math-06-binomial]] expansion — which is *why* it's called the binomial distribution, and it automatically guarantees $\sum_r P(X=r)=(q+p)^n=1$. For this distribution:

$$\text{Mean } \mu = np, \qquad \text{Variance } \sigma^2 = npq.$$

(Note $\sigma^2 = npq < np = \mu$ always, since $q<1$ — a quick sanity check.) Use binomial whenever you see "a coin tossed $n$ times," "a die rolled $n$ times and count the sixes," or "probability that *at least* $k$ of $n$ items are defective" (sum the relevant terms, or use the complement).

## Worked examples

**Example 1 — addition rule with complements.** Two students Anil and Ashima sit an exam. $P(\text{Anil qualifies})=0.05$, $P(\text{Ashima qualifies})=0.10$, $P(\text{both})=0.02$. Find the probability that (a) neither qualifies, (b) exactly one qualifies.

Let $E,F$ be the qualifying events. First,
$$P(E\cup F)=P(E)+P(F)-P(E\cap F)=0.05+0.10-0.02=0.13.$$
(a) "Neither" is $(E\cup F)'$, so $P=1-0.13=0.87$.
(b) "Exactly one" $=P(E)-P(E\cap F) + P(F)-P(E\cap F) = (0.05-0.02)+(0.10-0.02)=0.11.$

**Example 2 — conditional probability by shrinking the sample space.** A die is thrown twice and the sum is $6$. Given this, what is the probability that $4$ appeared at least once?

Let $F=$ "sum is $6$" $=\{(1,5),(2,4),(3,3),(4,2),(5,1)\}$, so $n(F)=5$. Let $E=$ "$4$ appears at least once." Then $E\cap F=\{(2,4),(4,2)\}$, $n(E\cap F)=2$. Working inside the reduced sample space $F$:
$$P(E\mid F)=\frac{n(E\cap F)}{n(F)}=\frac{2}{5}.$$

**Example 3 — Bayes' theorem (the defective-bolt classic).** Machines $A,B,C$ make $25\%, 35\%, 40\%$ of the bolts, with defect rates $5\%, 4\%, 2\%$. A randomly chosen bolt is defective. Probability it came from $B$?

Let $D=$ "defective." Priors $P(A)=0.25,P(B)=0.35,P(C)=0.40$; likelihoods $P(D\mid A)=0.05,\,P(D\mid B)=0.04,\,P(D\mid C)=0.02$. By total probability the denominator is
$$P(D)=0.25(0.05)+0.35(0.04)+0.40(0.02)=0.0125+0.0140+0.0080=0.0345.$$
Then by Bayes,
$$P(B\mid D)=\frac{0.35\times 0.04}{0.0345}=\frac{0.0140}{0.0345}=\frac{28}{69}\approx 0.41.$$

**Example 4 — binomial distribution, mean and "at least."** A fair die is rolled $6$ times; "success" = getting a six, so $p=\tfrac16,\;q=\tfrac56,\;n=6$. Find (a) the probability of exactly $2$ sixes, (b) the expected number of sixes, (c) the probability of at least one six.

(a) $\displaystyle P(X=2)=\binom{6}{2}\left(\tfrac16\right)^2\left(\tfrac56\right)^4 = 15\cdot\frac{1}{36}\cdot\frac{625}{1296}=\frac{9375}{46656}\approx 0.201.$
(b) Mean $=np = 6\cdot\tfrac16 = 1$ six, on average.
(c) "At least one" via the complement: $P(X\ge 1)=1-P(X=0)=1-\left(\tfrac56\right)^6 = 1-\dfrac{15625}{46656}=\dfrac{31031}{46656}\approx 0.665.$

## Common traps

- **Confusing $P(E\mid F)$ with $P(F\mid E)$.** These are different numbers ("probability you're sick given a positive test" $\neq$ "probability of a positive test given you're sick"). Bayes is precisely the tool that converts one into the other — never equate them.
- **Mutually exclusive $\neq$ independent.** Disjoint events with nonzero probability are *maximally dependent*, not independent. Use $P(A\cup B)=P(A)+P(B)$ only when disjoint; use $P(A\cap B)=P(A)P(B)$ only when independent.
- **Forgetting to subtract the overlap.** $P(A\cup B)=P(A)+P(B)$ is **wrong** unless $A\cap B=\varnothing$. Always subtract $P(A\cap B)$.
- **"At least one" the hard way.** Summing many cases invites arithmetic errors. Use $1-P(\text{none})$.
- **With/without replacement.** *With* replacement → independent trials (multiply unchanged probabilities). *Without* → the second probability changes (use conditional / multiplication rule). Read the problem carefully.
- **Order matters in counting.** Whether the sample space uses ordered pairs (two *distinct* dice) or unordered selections (a committee) decides $n(S)$. Match your favourable count to the same convention — a [[math-05-permutations-combinations]] decision.
- **Pairwise independence isn't mutual independence.** For three events you must also check $P(A\cap B\cap C)=P(A)P(B)P(C)$.
- **Variance shortcut sign.** It's $E(X^2)-[E(X)]^2$, never $[E(X)]^2-E(X^2)$ (variance can't be negative).

## Checkpoints

<details class="check"><summary>Checkpoint 1 — A card is drawn from a standard $52$-card deck. Are the events "the card is a spade" and "the card is an ace" independent?</summary>

Yes. $P(\text{spade})=\tfrac{13}{52}=\tfrac14$, $P(\text{ace})=\tfrac{4}{52}=\tfrac1{13}$, and $P(\text{ace of spades})=\tfrac1{52}$. Since $\tfrac14\cdot\tfrac1{13}=\tfrac1{52}=P(\text{spade}\cap\text{ace})$, the test $P(A\cap B)=P(A)P(B)$ holds — independent.

</details>

<details class="check"><summary>Checkpoint 2 — A family has two children; assume each is equally likely a boy or girl. Given that at least one is a boy, what is the probability both are boys?</summary>

$\tfrac13$. Sample space $\{BB,BG,GB,GG\}$. The condition $F=$ "at least one boy" $=\{BB,BG,GB\}$ has $3$ outcomes; $E\cap F=\{BB\}$ has $1$. So $P(E\mid F)=\tfrac13$ — not $\tfrac12$, because conditioning shrinks the sample space and $GG$ is eliminated, not the symmetry you'd guess.

</details>

<details class="check"><summary>Checkpoint 3 — A biased coin has $P(\text{head})=\tfrac13$. It is tossed $4$ times. What are the mean and variance of the number of heads?</summary>

This is binomial with $n=4,\,p=\tfrac13,\,q=\tfrac23$. Mean $=np=4\cdot\tfrac13=\tfrac43$. Variance $=npq=4\cdot\tfrac13\cdot\tfrac23=\tfrac89$. (Sanity check: variance $\tfrac89 <$ mean $\tfrac43$, as it must for a binomial.)

</details>

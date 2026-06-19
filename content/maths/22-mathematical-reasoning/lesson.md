# Mathematical Reasoning

> Every "if it rains, the match is cancelled" headline, every "you can have cake **or** ice cream" deal, every proof you'll ever write — runs on a tiny algebra of truth and falsehood. This chapter turns sentences into symbols you can compute with, so a tricky "negate this statement" JEE problem becomes pure mechanical truth-table arithmetic.

**Prerequisites:** [[math-01-sets-relations-functions]]

## The big idea

Ordinary language is slippery. "He is tall" — compared to whom? "Today is hot" — it changes by afternoon. Mathematics can't reason with sentences like that. So we keep **only** the sentences for which "true" or "false" is a settled, unambiguous question. We call such a sentence a **statement** (or *proposition*).

- "$2 + 2 = 4$" — a statement (true).
- "The sun rises in the west" — a statement (false).
- "Close the door!" / "What time is it?" / "$x > 3$" (depends on $x$) / "She is clever" — **not** statements: they have no fixed truth value.

Once a sentence is a statement, we can attach a single bit to it: $T$ or $F$. And here's the magic — when we glue statements together with words like **and**, **or**, **not**, **if…then**, the truth value of the whole is a *deterministic function* of the truth values of the parts. That function is a **truth table**. So reasoning becomes arithmetic on bits, exactly like the set operations $\cup, \cap, {}'$ you met in [[math-01-sets-relations-functions]] — statements are to logic what sets are to membership.

## Build-up

### Statements and their negation

Denote statements by letters $p, q, r, \dots$ The simplest operation is **negation**: the statement "**not** $p$", written $\sim p$ (sometimes $\neg p$). It just flips the truth value.

$$
\begin{array}{c|c}
p & \sim p \\ \hline
T & F \\
F & T
\end{array}
$$

To negate in words, **don't** just bolt "It is not the case that…" mechanically — find the natural opposite. The negation of "$\sqrt 2$ is rational" is "$\sqrt 2$ is *not* rational". The negation of "Every student passed" is "Some student did **not** pass" — quantifiers flip (we'll make this precise below). Note that $\sim(\sim p) = p$: a double negative returns you home, just like $(A')' = A$ for sets.

### Compound statements and connectives

A **compound statement** is built from simpler statements joined by **connectives**. Each new statement is a *component*. The four core connectives:

**Conjunction "and"** — $p \wedge q$, true **only when both** are true.

$$
\begin{array}{cc|c}
p & q & p\wedge q \\ \hline
T & T & T \\
T & F & F \\
F & T & F \\
F & F & F
\end{array}
$$

This is the logical twin of set **intersection** $A \cap B$.

**Disjunction "or"** — $p \vee q$, true when **at least one** is true. This is the *inclusive* or (mathematics always means inclusive unless it says "either…or…but not both").

$$
\begin{array}{cc|c}
p & q & p\vee q \\ \hline
T & T & T \\
T & F & T \\
F & T & T \\
F & F & F
\end{array}
$$

The twin of set **union** $A \cup B$. Notice $p \wedge q$ has a single $T$, $p \vee q$ has a single $F$ — they are mirror images, a clue to De Morgan's laws coming up.

### The conditional "if … then"

The richest connective is the **implication** $p \Rightarrow q$ ("if $p$ then $q$"), where $p$ is the *hypothesis* (antecedent) and $q$ the *conclusion* (consequent). The truth table is the one students misjudge most:

$$
\begin{array}{cc|c}
p & q & p\Rightarrow q \\ \hline
T & T & T \\
T & F & F \\
F & T & T \\
F & F & T
\end{array}
$$

The only way an implication is **false** is a true hypothesis with a false conclusion ($T \Rightarrow F$). When the hypothesis is false, the implication is **vacuously true** — "if the moon is cheese, then $2=3$" is a *true* implication. Think of $p \Rightarrow q$ as a promise: "if you score 100, I'll buy you a phone." You only broke the promise if you scored 100 **and** got no phone. If you didn't score 100, the promise stands regardless.

The single most useful identity in this chapter:

$$\boxed{\,p \Rightarrow q \;\equiv\; \sim p \vee q\,}$$

(Check: $p\Rightarrow q$ is false only at $TF$; $\sim p \vee q$ is false only when $\sim p = F$ and $q = F$, i.e. $TF$. Same column.) From this everything else flows.

### Converse, inverse, contrapositive

Given $p \Rightarrow q$, three relatives:

| Name | Statement | Equivalent to original? |
|---|---|---|
| Converse | $q \Rightarrow p$ | **No** |
| Inverse | $\sim p \Rightarrow \sim q$ | **No** |
| Contrapositive | $\sim q \Rightarrow \sim p$ | **Yes** |

The **contrapositive is logically equivalent to the original** — this is the bedrock of "proof by contrapositive." Watch: $\sim q \Rightarrow \sim p \equiv \sim(\sim q) \vee (\sim p) \equiv q \vee \sim p \equiv \sim p \vee q \equiv p \Rightarrow q$. The converse and inverse are equivalent to *each other* (each is the contrapositive of the other) but **not** to the original. Confusing a statement with its converse ("all squares are rectangles" $\not\Rightarrow$ "all rectangles are squares") is a classic logical sin.

### The biconditional "if and only if"

$p \Leftrightarrow q$ ("$p$ iff $q$") means $p$ and $q$ always share their truth value — true when both agree:

$$
\begin{array}{cc|c}
p & q & p\Leftrightarrow q \\ \hline
T & T & T \\
T & F & F \\
F & T & F \\
F & F & T
\end{array}
$$

It packages both directions: $p \Leftrightarrow q \equiv (p \Rightarrow q) \wedge (q \Rightarrow p)$. This is exactly the structure of a definition or an "if and only if" theorem — you must prove both arrows.

### Tautologies and contradictions

Build a compound statement, fill out its full truth table:

- If the final column is **all $T$**, it's a **tautology** — always true, regardless of components. Example: $p \vee \sim p$ (law of excluded middle), and $(p \Rightarrow q) \Leftrightarrow (\sim q \Rightarrow \sim p)$.
- If **all $F$**, it's a **contradiction** (fallacy) — always false. Example: $p \wedge \sim p$.
- Otherwise it's a **contingency**.

Two statements are **logically equivalent**, written $\equiv$, when they have identical truth columns — equivalently, $p \equiv q$ exactly when $p \Leftrightarrow q$ is a *tautology*. A favourite JEE question hands you an ugly compound and asks "this is equivalent to which of the following?" — you just race down both truth tables and match.

### The algebra of logic — laws you compute with

Truth tables always work, but for $n$ components a table has $2^n$ rows; with $3$ statements that's $8$ rows, manageable, with $4$ it's $16$. Often it's faster to *simplify* using these laws (each provable by a truth table). They are the **Boolean-algebra** mirror of the set laws from [[math-01-sets-relations-functions]] — swap $\cup \leftrightarrow \vee$, $\cap \leftrightarrow \wedge$, $\varnothing \leftrightarrow F$ (a contradiction), universal set $\leftrightarrow T$ (a tautology):

- **Idempotent:** $p \vee p \equiv p$, $\quad p \wedge p \equiv p$
- **Commutative / Associative:** for both $\vee$ and $\wedge$
- **Distributive:** $p \wedge (q \vee r) \equiv (p\wedge q)\vee(p\wedge r)$, and dually
- **Identity / Domination:** $p \vee F \equiv p$, $\;p \wedge T \equiv p$, $\;p \vee T \equiv T$, $\;p \wedge F \equiv F$
- **Complement:** $p \vee \sim p \equiv T$ (tautology), $\;p \wedge \sim p \equiv F$ (contradiction)
- **De Morgan's laws** (the workhorses for negating compounds):

$$\sim(p \wedge q) \equiv \sim p \vee \sim q, \qquad \sim(p \vee q) \equiv \sim p \wedge \sim q$$

To **negate a conditional**, combine $p\Rightarrow q \equiv \sim p \vee q$ with De Morgan:

$$\boxed{\,\sim(p \Rightarrow q) \equiv p \wedge \sim q\,}$$

"It is **not** true that *if it rains the match is cancelled*" means "it rains **and** the match is **not** cancelled." And negating a biconditional gives the *exclusive or*: $\sim(p \Leftrightarrow q) \equiv (p \wedge \sim q)\vee(\sim p \wedge q) \equiv p \oplus q$.

### Quantifiers and their negation

Some statements range over a whole collection — they use **quantifiers**:

- **Universal** $\forall$ ("for all", "every", "each"): "$\forall x \in \mathbb{R},\ x^2 \ge 0$."
- **Existential** $\exists$ ("there exists", "some", "at least one"): "$\exists x \in \mathbb{R},\ x^2 = 2$."

The crucial rule is how negation flips them — **a quantifier swaps to its opposite, and the inner statement is negated**:

$$\sim(\forall x,\ p(x)) \equiv \exists x,\ \sim p(x), \qquad \sim(\exists x,\ p(x)) \equiv \forall x,\ \sim p(x)$$

So the negation of "**every** student passed" is "**there exists** a student who did **not** pass" — *not* "no student passed." This is the natural-language version of De Morgan's laws (a $\forall$ is a big "and", an $\exists$ is a big "or").

### Validating statements — methods of proof

How do you *establish* a statement is true? The standard JEE-Main techniques:

1. **Direct method:** to prove $p \Rightarrow q$, assume $p$, deduce $q$.
2. **Contrapositive method:** prove $\sim q \Rightarrow \sim p$ instead (logically equivalent, sometimes far easier). E.g. to show "if $n^2$ is even then $n$ is even," prove "if $n$ is odd then $n^2$ is odd."
3. **Contradiction (*reductio ad absurdum*):** to prove $p$, assume $\sim p$ and derive a contradiction (something of the form $r \wedge \sim r$). The classic: $\sqrt 2$ is irrational.
4. **Counterexample:** to *disprove* a universal "$\forall x,\ p(x)$," exhibit **one** $x$ with $\sim p(x)$. One counterexample kills a "for all" claim; no number of examples can *prove* one. ("$n^2 - n + 41$ is prime for all $n$" fails at $n = 41$.)
5. **"If and only if" claims** require proving **both** directions $p \Rightarrow q$ and $q \Rightarrow p$.

## Worked examples

**Example 1 — Negating a compound statement.** Write the negation of "$2$ is a prime number **and** $\sqrt 2$ is irrational."

Let $p$: "$2$ is prime", $q$: "$\sqrt 2$ is irrational". The statement is $p \wedge q$. By De Morgan, $\sim(p \wedge q) \equiv \sim p \vee \sim q$:

> "$2$ is **not** a prime number **or** $\sqrt 2$ is **not** irrational (i.e. is rational)."

The "and" flips to "or" — the commonest single mark dropped in this chapter.

**Example 2 — Negating a conditional (JEE-style).** Negate: "If $x$ is an even integer, then $x^2$ is divisible by $4$."

This is $p \Rightarrow q$ with $p$: "$x$ is even", $q$: "$x^2$ is divisible by $4$." Use $\sim(p\Rightarrow q)\equiv p \wedge \sim q$:

> "$x$ is an even integer **and** $x^2$ is **not** divisible by $4$."

No "if…then" survives — a negated implication is a conjunction. (Aside: the original statement is in fact *true*, but its negation is a perfectly well-formed statement regardless.)

**Example 3 — Equivalence via truth table.** Show $(p \wedge \sim q) \vee (\sim p \wedge q) \vee (\sim p \wedge \sim q)$ is equivalent to $\sim(p \wedge q)$.

Build the table over the $4$ rows. The first expression is **false** only when *all three* disjuncts are false — and the only row where none of $\{p\wedge\sim q,\ \sim p \wedge q,\ \sim p\wedge\sim q\}$ holds is $p=T, q=T$. So the expression is $T,T,T$ on the other three rows and $F$ at $TT$:

$$
\begin{array}{cc|c|c}
p & q & \text{LHS} & \sim(p\wedge q)\\ \hline
T&T& F & F\\
T&F& T & T\\
F&T& T & T\\
F&F& T & T
\end{array}
$$

The columns match, so LHS $\equiv \sim(p \wedge q) \equiv \sim p \vee \sim q$. (This is exactly the JEE pattern: an intimidating triple-disjunction collapses to a clean De Morgan form.)

**Example 4 — Is it a tautology? Plus contrapositive.** Decide whether $(p \Rightarrow q) \Leftrightarrow (\sim p \vee q)$ is a tautology, and state the contrapositive of "If a number is divisible by $6$, then it is divisible by $3$."

For the first part, recall $p \Rightarrow q \equiv \sim p \vee q$ identically — so the biconditional connects two equivalent statements and its column is **all $T$**: it is a **tautology**.

For the contrapositive of $p \Rightarrow q$ (where $p$: "divisible by $6$", $q$: "divisible by $3$"), use $\sim q \Rightarrow \sim p$:

> "If a number is **not** divisible by $3$, then it is **not** divisible by $6$."

This is logically equivalent to the original (and, like it, true) — whereas the *converse* "if divisible by $3$ then divisible by $6$" is false ($9$ is a counterexample), driving home that converse $\ne$ contrapositive.

## Common traps

- **De Morgan on negation:** $\sim(p \wedge q)$ is $\sim p \vee \sim q$ (the connective flips!), **not** $\sim p \wedge \sim q$. Likewise $\sim(p \vee q) \equiv \sim p \wedge \sim q$.
- **Negating an implication gives a conjunction:** $\sim(p \Rightarrow q) \equiv p \wedge \sim q$ — there is **no** "if…then" and **no** "or" left in the answer.
- **Converse $\ne$ contrapositive.** Only the *contrapositive* $(\sim q \Rightarrow \sim p)$ is equivalent to $p \Rightarrow q$. The converse $(q \Rightarrow p)$ and inverse $(\sim p \Rightarrow \sim q)$ are equivalent to each other, not to the original.
- **The vacuous-truth row.** $p \Rightarrow q$ is **true** whenever $p$ is false. Forgetting that $F \Rightarrow F$ and $F \Rightarrow T$ are both $T$ corrupts the whole truth table.
- **"Or" is inclusive.** $p \vee q$ is true when both are true. The *exclusive* "or" (one but not both) is $\sim(p\Leftrightarrow q)$, a different beast.
- **Quantifier negation flips the quantifier.** Negation of "for all… holds" is "there exists… fails," not "for all… fails."
- **A counterexample disproves but examples never prove** a universal claim — checking $n = 1,2,3$ is not a proof of "$\forall n$."
- **"$x > 5$" is not a statement** until $x$ is fixed — open sentences have no truth value, so they can't be negated as statements.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — Write the negation of "Every real number is either positive or negative."</summary>

"There exists a real number that is neither positive nor negative." ($\sim\forall \to \exists$, and $\sim(p \vee q)\equiv \sim p \wedge \sim q$.) And indeed $0$ witnesses it, so the original is false.

</details>

<details class="check"><summary>Checkpoint 2 — Simplify $\sim(\sim p \Rightarrow q)$.</summary>

$\sim p \Rightarrow q \equiv \sim(\sim p) \vee q \equiv p \vee q$, so its negation is $\sim(p \vee q) \equiv \sim p \wedge \sim q$. Why: negate an implication with $\sim(a\Rightarrow b)\equiv a\wedge \sim b$ on $a=\sim p,\ b=q$ to get $\sim p \wedge \sim q$ directly — same answer.

</details>

<details class="check"><summary>Checkpoint 3 — Is $(p \wedge q)\Rightarrow p$ a tautology, contradiction, or contingency?</summary>

A **tautology**. Whenever the hypothesis $p\wedge q$ is true, $p$ is true, so the conditional is never $T\Rightarrow F$; every row gives $T$.

</details>

# Mathematical Reasoning — Formula Sheet

| # | Formula | When to use |
|---|---------|-------------|
| 1 | Negation: $\sim p$ flips $T\leftrightarrow F$; $\sim(\sim p)\equiv p$ | Forming/undoing negations |
| 2 | Conjunction $p\wedge q$ is $T$ **only** when both are $T$ | "and" statements (mirror of $\cap$) |
| 3 | Disjunction $p\vee q$ is $F$ **only** when both are $F$ (inclusive or) | "or" statements (mirror of $\cup$) |
| 4 | Conditional truth: $p\Rightarrow q$ is $F$ **only** at $T\Rightarrow F$ | Evaluating "if…then"; vacuously true when $p$ false |
| 5 | $p\Rightarrow q \equiv \sim p \vee q$ | Converting/simplifying any implication |
| 6 | Contrapositive $\sim q\Rightarrow\sim p \equiv p\Rightarrow q$ | Proof by contrapositive; equivalence checks |
| 7 | Converse $q\Rightarrow p$ and Inverse $\sim p\Rightarrow\sim q$ are equivalent to each other, **not** to $p\Rightarrow q$ | Distinguishing the three relatives |
| 8 | $\sim(p\Rightarrow q)\equiv p\wedge\sim q$ | Negating a conditional (answer is a conjunction) |
| 9 | $p\Leftrightarrow q \equiv (p\Rightarrow q)\wedge(q\Rightarrow p)$; $T$ when $p,q$ agree | Biconditionals / "iff" definitions |
| 10 | $\sim(p\Leftrightarrow q)\equiv (p\wedge\sim q)\vee(\sim p\wedge q)$ = exclusive or | Negating "iff" |
| 11 | De Morgan: $\sim(p\wedge q)\equiv\sim p\vee\sim q$, $\;\sim(p\vee q)\equiv\sim p\wedge\sim q$ | Negating compound and/or statements |
| 12 | Distributive: $p\wedge(q\vee r)\equiv(p\wedge q)\vee(p\wedge r)$ and dual | Simplifying nested compounds |
| 13 | Complement: $p\vee\sim p\equiv T$, $\;p\wedge\sim p\equiv F$ | Recognising tautology / contradiction |
| 14 | Identity/Domination: $p\vee F\equiv p$, $p\wedge T\equiv p$, $p\vee T\equiv T$, $p\wedge F\equiv F$ | Collapsing expressions with $T/F$ |
| 15 | Idempotent: $p\vee p\equiv p$, $\;p\wedge p\equiv p$ | Removing duplicate components |
| 16 | Tautology = all $T$ column; Contradiction = all $F$; else Contingency | Classifying a compound statement |
| 17 | $p\equiv q$ iff $p\Leftrightarrow q$ is a tautology | Proving logical equivalence |
| 18 | $\sim(\forall x,\,p(x))\equiv \exists x,\,\sim p(x)$ | Negating "for all" statements |
| 19 | $\sim(\exists x,\,p(x))\equiv \forall x,\,\sim p(x)$ | Negating "there exists" statements |
| 20 | A single counterexample disproves $\forall x,\,p(x)$; examples never prove it | Disproving universal claims |
| 21 | $n$ components $\Rightarrow 2^n$ truth-table rows | Sizing a truth table before building |

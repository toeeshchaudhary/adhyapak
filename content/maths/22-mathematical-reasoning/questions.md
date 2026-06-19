# Mathematical Reasoning — Previous-Year Questions

_122 questions · scraped from ExamSide_

### Q1. (JEE MAIN 2023 · medium)

Negation of $p \wedge(q \wedge \sim(p \wedge q))$ is :

A. $(\sim(p \wedge q)) \wedge q$
B. $(\sim(p \wedge q)) \vee p$
C. $p \vee q$
D. $\sim(p \vee q)$

**Answer:** B

<details><summary>Solution</summary>

The given statement is:

$p \wedge (q \wedge \sim(p \wedge q))$

We want to find the negation of this statement. To do that, we negate the whole expression:

$\sim (p \wedge (q \wedge \sim(p \wedge q)))$

Now, we will use De Morgan's laws to simplify the expression. De Morgan's laws state:

- $\sim (A \wedge B) \equiv \sim A \vee \sim B$

- $\sim (A \vee B) \equiv \sim A \wedge \sim B$

Applying the first De Morgan's law to the outer conjunction of the negated expression:

$\sim p \vee \sim (q \wedge \sim (p \wedge q))$

Now we need to address the inner conjunction $(q \wedge \sim (p \wedge q))$. To simplify this part of the expression, we again apply the first De Morgan's law:

$\sim p \vee (\sim q \vee (p \wedge q))$

Distribute the disjunction over the inner conjunction:

$$
\sim \mathrm{p} \vee((\sim \mathrm{q} \vee \mathrm{p}) \wedge(\sim \mathrm{q} \vee \mathrm{q}))
$$

Apply the law of excluded middle (A ∨ ¬A = T) on the last term:

$$
\sim \mathrm{p} \vee(\sim \mathrm{q} \vee \mathrm{p})
$$

 Apply De Morgan's law on the inner disjunction:

$$
\sim(\mathrm{p} \wedge \mathrm{q}) \vee \mathrm{p}
$$

Now, comparing this with the provided options, it matches with Option B :

$(\sim(p \wedge q)) \vee p$

So, the negation of the given statement is :

$(\sim(p \wedge q)) \vee p$

</details>

---

### Q2. (JEE MAIN 2023 · easy)

The statement $$(p \wedge(\sim q)) \vee((\sim p) \wedge q) \vee((\sim p) \wedge(\sim q))$$ is equivalent to _________.

A. $$(\sim p) \vee(\sim q)$$
B. $$p \vee(\sim q)$$
C. $$\mathrm{p} \vee \mathrm{q}$$
D. $$(\sim p) \vee q$$

**Answer:** A

<details><summary>Solution</summary>

$$
\begin{array}{|c|c|c|c|c|c|c|}
\hline \mathbf{p} & \mathbf{q} & \sim \mathbf{q} & \sim \mathbf{p} & \mathbf{p} \wedge \sim \mathbf{q} & \mathbf{\sim p} \wedge \mathbf{q} & \mathbf{\sim p} \wedge \mathbf{\sim q} \\
\hline T & T & F & F & F & F & F \\
T & F & T & F & T & F & F \\
F & T & F & T & F & T & F \\
F & F & T & T & F & F & T \\
\hline
\end{array}
$$

Using the truth table, we can see that the given statement is equivalent to $$(\sim p) \vee(\sim q)$$.

**Alternate Method :**

The given statement $$(p \wedge(\sim q)) \vee((\sim p) \wedge q) \vee((\sim p) \wedge(\sim q))$$ can be simplified using the following steps:

$$
\begin{aligned}
&(p \wedge(\sim q)) \vee((\sim p) \wedge q) \vee((\sim p) \wedge(\sim q)) \\\\
&= \left(p \wedge(\sim q)\right) \vee \left((\sim p) \wedge (q \vee (\sim q))\right) \\\\
&= \left(p \wedge(\sim q)\right) \vee \left((\sim p) \wedge t\right) \\\\
&= \left(p \wedge(\sim q)\right) \vee (\sim p) \\\\
&= (\sim p) \vee \left(p \wedge (\sim q)\right) \\\\
&= (\sim p \vee p) \wedge (\sim p \vee \sim q) \\\\
&= t \wedge (\sim p \vee \sim q) \\\\
&= \sim p \vee \sim q
\end{aligned}
$$

Therefore, the given statement is equivalent to $$(\sim p) \vee (\sim q)$$.

</details>

---

### Q3. (JEE MAIN 2023 · medium)

The negation of the statement $$((A \wedge(B \vee C)) \Rightarrow(A \vee B)) \Rightarrow A$$ is

A. equivalent to $$B ~\vee \sim C$$
B. equivalent to $$\sim A$$
C. equivalent to $$\sim C$$
D. a fallacy

**Answer:** B

<details><summary>Solution</summary>

$$((A \wedge(B \vee C)) \Rightarrow(A \vee B)) \Rightarrow A$$

$$ \equiv $$ $$
[\sim(\mathrm{A} \wedge(\mathrm{B} \vee \mathrm{C})) \vee(\mathrm{A} \vee \mathrm{B})] \Rightarrow \mathrm{A}
$$

$$ \equiv $$ $$
\sim(\sim(A \wedge(B \vee C)) \vee(A \vee B)) \vee A
$$

$$ \equiv $$ $$
(A \wedge(B \vee C)) \wedge \sim(A \vee B) \vee A
$$

$$ \equiv $$ $$
(f \vee A)=A
$$

$$
\therefore \text { Negation of statement }=\sim A
$$

</details>

---

### Q4. (JEE MAIN 2023 · easy)

Among the two statements

$$(\mathrm{S} 1):(p \Rightarrow q) \wedge(p \wedge(\sim q))$$ is a contradiction and

$$(\mathrm{S} 2):(p \wedge q) \vee((\sim p) \wedge q) \vee(p \wedge(\sim q)) \vee((\sim p) \wedge(\sim q))$$ is a tautology

A. both are false.
B. only (S1) is true.
C. both are true.
D. only (S2) is true.

**Answer:** C

<details><summary>Solution</summary>

$$
\begin{aligned}
S_1: & (p \Rightarrow q) \wedge(p \wedge \sim q) \\\\
& \equiv(\sim p \vee q) \wedge(p \wedge \sim q) \\\\
& \equiv(\sim p \wedge p \wedge \sim q) \vee(q \wedge p \wedge \sim q) \\\\
& \equiv(f \wedge \sim q) \vee(f \wedge p) \\\\
& \equiv f \vee f \equiv f \\\\
S_2: & (p \wedge q) \vee(\sim p \wedge q) \vee(p \wedge \sim q) \vee(\sim p \wedge \sim q) \\\\
& \equiv((p \vee \sim p) \wedge q) \vee((p \vee \sim p) \wedge \sim q) \\\\
& \equiv(t \wedge q) \vee(t \wedge \sim q) \equiv q \vee \sim q \equiv t
\end{aligned}
$$

</details>

---

### Q5. (JEE MAIN 2023 · easy)

The converse of $$((\sim p) \wedge q) \Rightarrow r$$ is

A. $$((\sim p) \vee q) \Rightarrow r$$
B. $$(\sim \mathrm{r}) \Rightarrow \mathrm{p} \wedge \mathrm{q}$$
C. $$(\mathrm{p} \vee(\sim \mathrm{q})) \Rightarrow(\sim \mathrm{r})$$
D. $$(\sim \mathrm{r}) \Rightarrow((\sim \mathrm{p}) \wedge \mathrm{q})$$

**Answer:** C

<details><summary>Solution</summary>

Converse of $((\sim p) \wedge q) \Rightarrow r$

$$
\begin{aligned}
& \equiv \mathrm{r} \Rightarrow(\sim \mathrm{p} \wedge \mathrm{q}) \\\\
& \equiv \sim \mathrm{r} \vee(\sim \mathrm{p} \wedge \mathrm{q}) \\\\
& \equiv \sim \mathrm{r} \vee(\mathrm{p} \vee \sim \mathrm{q}) \equiv(\mathrm{p} \vee \sim \mathrm{q}) \Rightarrow \sim \mathrm{r}
\end{aligned}
$$

</details>

---

### Q6. (JEE MAIN 2023 · easy)

The statement $$\sim[p \vee(\sim(p \wedge q))]$$ is equivalent to :

A. $$(\sim(p \wedge q)) \wedge q$$
B. $$\sim(p \vee q)$$
C. $$(p \wedge q) \wedge(\sim p)$$
D. $$\sim(p \wedge q)$$

**Answer:** C

<details><summary>Solution</summary>

$$
\begin{array}{|c|c|c|c|c|c|c|c|c|}
\hline p & q & p \wedge q & \sim(p \wedge q) & \begin{array}{c}
p \vee \sim \\
(p \wedge q)
\end{array} & \begin{array}{l}
\sim[p \vee \sim \\
(p \wedge q)]
\end{array} & p \vee q & \begin{array}{l}
\sim(p \\
\vee q)
\end{array} & \begin{array}{l}
(p \wedge q) \wedge \\
\quad(\sim p)
\end{array} \\
\hline \mathrm{T} & \mathrm{T} & \mathrm{T} & \mathrm{F} & \mathrm{T} & \mathrm{F} & \mathrm{T} & \mathrm{F} & \mathrm{F} \\
\hline \mathrm{T} & \mathrm{F} & \mathrm{F} & \mathrm{T} & \mathrm{T} & \mathrm{F} & \mathrm{T} & \mathrm{F} & \mathrm{F} \\
\hline \mathrm{F} & \mathrm{T} & \mathrm{F} & \mathrm{T} & \mathrm{T} & \mathrm{F} & \mathrm{T} & \mathrm{F} & \mathrm{F} \\
\hline \mathrm{F} & \mathrm{F} & \mathrm{F} & \mathrm{T} & \mathrm{T} & \mathrm{F} & \mathrm{F} & \mathrm{T} & \mathrm{F} \\
\hline
\end{array}
$$

$$
\therefore \sim[p \vee(\sim(p \wedge q))]=\sim p \wedge(p \wedge q)
$$

</details>

---

### Q7. (JEE MAIN 2023 · easy)

The negation of the statement $$(p \vee q) \wedge (q \vee ( \sim r))$$ is :

A. $$(( \sim p) \vee r)) \wedge ( \sim q)$$
B. $$(p \vee r) \wedge ( \sim q)$$
C. $$(( \sim p) \vee ( \sim q)) \vee ( \sim r)$$
D. $$(( \sim p) \vee ( \sim q)) \wedge ( \sim r)$$

**Answer:** A

<details><summary>Solution</summary>

The negation of the statement $(p \vee q) \wedge(q \vee(\sim r))$ is

$$
\begin{aligned}
& =\sim[(p \vee q) \wedge(q \vee(\sim r))] \\\\
& =\sim[(p \vee q) \vee \sim(q \vee(\sim r)] \\\\
& =((\sim p) \wedge \sim q)) \vee((\sim q) \wedge r))
\end{aligned}
$$

Apply distribution law,

$$
\begin{aligned}
& =\sim q \wedge((\sim p) \vee r)) \\\\
& =((\sim p) \vee r) \wedge(\sim q)
\end{aligned}
$$

</details>

---

### Q8. (JEE MAIN 2023 · easy)

The negation of $$(p \wedge(\sim q)) \vee(\sim p)$$ is equivalent to :

A. $$p \wedge q$$
B. $$p \wedge(\sim q)$$
C. $$p \wedge(q \wedge(\sim p))$$
D. $$p \vee(q \vee(\sim p))$$

**Answer:** A

<details><summary>Solution</summary>

$$
\begin{aligned}
& (p \wedge(\sim q)) \vee(\sim p) \\\\
& \equiv(p \vee \sim p) \wedge(\sim q \vee \sim p) \\\\
& \equiv \mathrm{T} \wedge(\sim q \vee \sim p) \\\\
& \equiv \sim q \vee \sim p \text { negation } p \wedge q
\end{aligned}
$$

</details>

---

### Q9. (JEE MAIN 2023 · medium)

Negation of $$(p \Rightarrow q) \Rightarrow(q \Rightarrow p)$$ is :

A. $$(\sim q) \wedge p$$
B. $$q \wedge(\sim p)$$
C. $$p \vee(\sim q)$$
D. $$(\sim p) \vee q$$

**Answer:** B

<details><summary>Solution</summary>

Given: $(p \rightarrow q) \rightarrow(q \rightarrow p)$ 

Negation of above statement is :

$$
\begin{aligned}
& \sim[(p \rightarrow q) \rightarrow(q \rightarrow p)] \\\\
& \equiv \sim[\sim p \rightarrow q \wedge q \rightarrow p] \\\\
& \equiv p \rightarrow q \wedge \sim q \rightarrow p \\\\
& \equiv \sim p \vee q \wedge q \wedge \sim p] \\\\
& \equiv q \wedge(\sim p)
\end{aligned}
$$

</details>

---

### Q10. (JEE MAIN 2023 · medium)

Among the statements

(S1) : $$(p \Rightarrow q) \vee((\sim p) \wedge q)$$ is a tautology

(S2) : $$(q \Rightarrow p) \Rightarrow((\sim p) \wedge q)$$ is a contradiction

A. neither (S1) and (S2) is True
B. only (S2) is True
C. both $$(\mathrm{S} 1)$$ and $$(\mathrm{S} 2)$$ are True
D. only (S1) is True

**Answer:** A

<details><summary>Solution</summary>

(S1) : $$(p \Rightarrow q) \vee((\sim p) \wedge q)$$

$$
\begin{array}{|c|c|c|c|c|c|}
\hline \mathrm{P} & \mathrm{Q} & \sim p & \sim p \wedge q & p \Rightarrow q & \begin{array}{c}
(p \Rightarrow q) \vee \\
(\sim p \wedge q)
\end{array} \\
\hline \mathrm{T} & \mathrm{T} & \mathrm{F} & \mathrm{F} & \mathrm{T} & \mathrm{T} \\
\hline \mathrm{T} & \mathrm{F} & \mathrm{F} & \mathrm{F} & \mathrm{F} & \mathrm{F} \\
\hline \mathrm{F} & \mathrm{T} & \mathrm{T} & \mathrm{T} & \mathrm{T} & \mathrm{T} \\
\hline \mathrm{F} & \mathrm{F} & \mathrm{T} & \mathrm{F} & \mathrm{T} & \mathrm{T} \\
\hline
\end{array}
$$

Here, for every value of components compound statement (last column) are not true. Hence, $S_1$ is not a tautology. 

$S_2:(q \Rightarrow p) \Rightarrow((\sim p) \wedge q)$

</details>

---

### Q11. (JEE MAIN 2023 · easy)

Statement $$\mathrm{(P \Rightarrow Q) \wedge(R \Rightarrow Q)}$$ is logically equivalent to :

A. $$(P \Rightarrow R) \wedge(Q \Rightarrow R)$$
B. $$(P \Rightarrow R) \vee(Q \Rightarrow R)$$
C. $$(P \wedge R) \Rightarrow Q$$
D. $$(P \vee R) \Rightarrow Q$$

**Answer:** D

<details><summary>Solution</summary>

We have, $(P \Rightarrow Q) \wedge(R \Rightarrow Q)$

$$
\begin{aligned}
& \equiv(\sim P \vee Q) \wedge(\sim R \vee Q) \\\\
& \equiv(\sim P \wedge \sim R) \vee Q \text { (by distributive law) }\\\\
& \equiv \sim(P \vee R) \vee Q \\\\
& \equiv(P \vee R) \Rightarrow Q
\end{aligned}
$$

</details>

---

### Q12. (JEE MAIN 2023 · easy)

Which of the following statements is a tautology?

A. $$\mathrm{p\vee(p\wedge q)}$$
B. $$(\mathrm{p\wedge(p\to q))\to\,\sim q}$$
C. $$\mathrm{p\to (p\wedge (p\to q))}$$
D. $$(\mathrm{p\wedge q)\to(\sim (p)\to q)}$$

**Answer:** D

<details><summary>Solution</summary>

$\begin{aligned} & \sim p \rightarrow q \equiv \sim(\sim p) \vee q \equiv p \vee q \\\\ & p \wedge q \rightarrow(\sim p \rightarrow q) \\\\ & \equiv p \wedge q \rightarrow(p \vee q) \\\\ & \equiv \sim(p \wedge q) \vee(p \vee q) \\\\ & \equiv(\sim p \vee \sim q) \vee(p \vee q) \\\\ & \equiv(\sim p \vee(p \vee q)) \vee(\sim q \vee(p \vee q)) \\\\ & \equiv T \vee T \\\\ & \equiv T\end{aligned}$

</details>

---

### Q13. (JEE MAIN 2023 · easy)

The negation of the expression $$q \vee \left( {( \sim \,q) \wedge p} \right)$$ is equivalent to

A. $$( \sim \,p) \wedge ( \sim \,q)$$
B. $$( \sim \,p) \vee q$$
C. $$p \wedge ( \sim \,q)$$
D. $$( \sim \,p) \vee ( \sim \,q)$$

**Answer:** A

<details><summary>Solution</summary>

$q \vee(\sim q \wedge p)$

$\Rightarrow(q \vee \sim q) \wedge(q \vee p)$

$\Rightarrow T \wedge(q \vee p)$

$\Rightarrow q \vee p$

Now,

$\sim(q \vee p)$

$=\sim q \wedge \sim p$

</details>

---

### Q14. (JEE MAIN 2023 · medium)

The number of values of $\mathrm{r} \in\{\mathrm{p}, \mathrm{q}, \sim \mathrm{p}, \sim \mathrm{q}\}$ for which $((\mathrm{p} \wedge \mathrm{q}) \Rightarrow(\mathrm{r} \vee \mathrm{q})) \wedge((\mathrm{p} \wedge \mathrm{r}) \Rightarrow \mathrm{q})$ is a tautology, is :

A. 2
B. 1
C. 4
D. 3

**Answer:** A

<details><summary>Solution</summary>

$((p \wedge q) \Rightarrow(r \vee q)) \wedge((p \wedge r) \Rightarrow q) \equiv T$ (given)

$\equiv((\sim p \vee \sim q) \vee(r \vee q)) \wedge(\sim p \vee \sim r \vee q)$

$\equiv((\sim p \vee r) \vee(\sim q \vee q)) \wedge(\sim p \vee \sim r \vee q)$

$\equiv \sim p \vee \sim r \vee q$

For above statement to be tautology

$r$ can be $\sim p$ or $q$

$\therefore $ Two values of $r$ are possible.

</details>

---

### Q15. (JEE MAIN 2023 · medium)

$$(\mathrm{S} 1)~(p \Rightarrow q) \vee(p \wedge(\sim q))$$ is a tautology

$$(\mathrm{S} 2)~((\sim p) \Rightarrow(\sim q)) \wedge((\sim p) \vee q)$$ is a contradiction.

Then

A. only (S2) is correct
B. both (S1) and (S2) are correct
C. only (S1) is correct
D. both (S1) and (S2) are wrong

**Answer:** C

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1lek3mdx9/896912c9-3981-4e34-b46a-5223559fea7c/7c31fad0-b51e-11ed-accc-792fddd82133/file-1lek3mdxa.png)

$\therefore \mathrm{S} 1$ is correct.

![](https://app-content.cdn.examgoal.net/image/1lek3nk24/09e41b34-c9d0-4e6b-a3aa-b005fb90770b/9cbe58c0-b51e-11ed-8c61-834212db4998/file-1lek3nk25.png)

$\therefore \mathrm{S} 2$ is incorrect.

</details>

---

### Q16. (JEE MAIN 2023 · easy)

Consider the following statements:

P : I have fever

Q: I will not take medicine

$\mathrm{R}$ : I will take rest.

The statement "If I have fever, then I will take medicine and I will take rest" is equivalent to :

A. $((\sim P) \vee \sim Q) \wedge((\sim P) \vee \sim R)$
B. $(P \vee \sim Q) \wedge(P \vee \sim R)$
C. $((\sim P) \vee \sim Q) \wedge((\sim P) \vee R)$
D. $(P \vee Q) \wedge((\sim P) \vee R)$

**Answer:** C

<details><summary>Solution</summary>

The given expression is

$$P \to  \sim Q \wedge R$$

$$ \equiv ( \sim P) \vee ( \sim Q \wedge R)$$

$$ \equiv ( \sim P \vee  \sim Q) \wedge ( \sim P \vee R)$$

</details>

---

### Q17. (JEE MAIN 2023 · easy)

Among the statements :

$$(\mathrm{S} 1)~((\mathrm{p} \vee \mathrm{q}) \Rightarrow \mathrm{r}) \Leftrightarrow(\mathrm{p} \Rightarrow \mathrm{r})$$

$$(\mathrm{S} 2)~((\mathrm{p} \vee \mathrm{q}) \Rightarrow \mathrm{r}) \Leftrightarrow((\mathrm{p} \Rightarrow \mathrm{r}) \vee(\mathrm{q} \Rightarrow \mathrm{r}))$$

A. only (S1) is a tautology
B. neither (S1) nor (S2) is a tautology
C. both (S1) and (S2) are tautologies
D. only (S2) is a tautology

**Answer:** B

<details><summary>Solution</summary>

$${S1}:\left( {(p \vee q) \Rightarrow r} \right) \Leftrightarrow (p \Rightarrow r)$$

$${S2}:\left( {(p \vee q) \Rightarrow r} \right) \Leftrightarrow \left( {(p \Rightarrow r) \vee (q \Rightarrow r)} \right)$$

In $$S1:$$ If $$p=F, q=T, r=F$$ then $$S_1$$ is false

In $$S2:$$ If $$p=T, q=F, r=F$$ then $$S_2$$ is false

$$\therefore$$ Neither S1 nor S2 is a tautology

</details>

---

### Q18. (JEE MAIN 2023 · easy)

If $$p,q$$ and $$r$$ are three propositions, then which of the following combination of truth values of $$p,q$$ and $$r$$ makes the logical expression $$\left\{ {(p \vee q) \wedge \left( {( \sim p) \vee r} \right)} \right\} \to \left( {( \sim q) \vee r} \right)$$ false?

A. $$p = F,q = T,r = F$$
B. $$p = T,q = T,r = F$$
C. $$p = T,q = F,r = T$$
D. $$p = T,q = F,r = F$$

**Answer:** A

<details><summary>Solution</summary>

.tg  {border-collapse:collapse;border-spacing:0;width:100%}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-c3ow{border-color:inherit;text-align:center;vertical-align:top}
.tg .tg-7btt{border-color:inherit;font-weight:bold;text-align:center;vertical-align:top}

  
    
    $\mathrm{p}$
    $\mathrm{q}$
    $\mathrm{r}$
    $(p \vee q) \wedge((\sim p) \vee r)$
    $\sim \mathrm{q} \vee \mathrm{r}$
  

  
    $(1)$
    $\mathrm{T}$
    $\mathrm{F}$
    $\mathrm{T}$
    $\mathrm{T}$
    $\mathrm{T}$
  
  
    $(2)$
    $\mathrm{T}$
    $\mathrm{T}$
    $\mathrm{F}$
    $\mathrm{F}$
    $\mathrm{F}$
  
  
    $(3)$
    $\mathrm{F}$
    $\mathrm{T}$
    $\mathrm{F}$
    $\mathrm{T}$
    $\mathrm{F}$
  
  
    $(4)$
    $\mathrm{T}$
    $\mathrm{F}$
    $\mathrm{F}$
    $\mathrm{F}$
    $\mathrm{T}$
  

So, $(p \vee q) \wedge(\sim q \vee r) \rightarrow(\sim p \vee r)$ will be False.

</details>

---

### Q19. (JEE MAIN 2023 · medium)

Let $$\Delta ,\nabla  \in \{  \wedge , \vee \} $$ be such that $$\mathrm{(p \to q)\Delta (p\nabla q)}$$ is a tautology. Then

A. $$\Delta  =  \vee ,\nabla  =  \vee $$
B. $$\Delta  =  \vee ,\nabla  =  \wedge $$
C. $$\Delta  =  \wedge ,\nabla  =  \wedge $$
D. $$\Delta  =  \wedge ,\nabla  =  \vee $$

**Answer:** A

<details><summary>Solution</summary>

$(p \longrightarrow q) \Delta(p \nabla q)$

$\Rightarrow \left(p^{\prime} \vee q\right) \Delta(p \nabla q)\quad...(i)$

$$
\text { If } \Delta=v, \nabla=v
$$

(i) becomes $\left(p^{\prime} \vee q\right) \vee(p \vee q) \equiv T$

</details>

---

### Q20. (JEE MAIN 2023 · easy)

The statement $$\left( {p \wedge \left( { \sim q} \right)} \right) \Rightarrow \left( {p \Rightarrow \left( { \sim q} \right)} \right)$$ is

A. a tautology
B. equivalent to $$\left( { \sim p} \right) \vee \left( { \sim q} \right)$$
C. a contradiction
D. $$p \vee q$$

**Answer:** A

<details><summary>Solution</summary>

Making truth table (Let $(p \wedge \sim q) \Rightarrow(p \Rightarrow \sim q)=E$ )

.tg  {border-collapse:collapse;border-spacing:0;width:100%}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-c3ow{border-color:inherit;text-align:center;vertical-align:top}

  
    $p$
    $q$
    $\sim p$
    $\sim q$
    $p \wedge \sim q$
    $p \Rightarrow \sim q$
    $E$
  

  
    $\mathrm{T}$
    $\mathrm{T}$
    $\mathrm{F}$
    $\mathrm{F}$
    $\mathrm{F}$
    $\mathrm{F}$
    $\mathrm{T}$
  
  
    $\mathrm{T}$
    $\mathrm{F}$
    $\mathrm{F}$
    $\mathrm{T}$
    $\mathrm{T}$
    $\mathrm{T}$
    $\mathrm{T}$
  
  
    $\mathrm{F}$
    $\mathrm{T}$
    $\mathrm{T}$
    $\mathrm{F}$
    $\mathrm{F}$
    $\mathrm{T}$
    $\mathrm{T}$
  
  
    $\mathrm{F}$
    $\mathrm{F}$
    $\mathrm{T}$
    $\mathrm{T}$
    $\mathrm{F}$
    $\mathrm{T}$
    $\mathrm{T}$
  

$\therefore E$ is a tautology

</details>

---

### Q21. (JEE MAIN 2023 · easy)

Let p and q be two statements. Then $$ \sim \left( {p \wedge (p \Rightarrow \, \sim q)} \right)$$ is equivalent to

A. $$\left( { \sim p} \right) \vee q$$
B. $$p \vee \left( {p \wedge ( \sim q)} \right)$$
C. $$p \vee \left( {p \wedge q} \right)$$
D. $$p \vee \left( {\left( { \sim p} \right) \wedge q} \right)$$

**Answer:** A

<details><summary>Solution</summary>

Making truth table $(E \equiv \sim(p \wedge(p \Rightarrow \sim q))$

.tg  {border-collapse:collapse;border-spacing:0;width:100%}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-0pky{border-color:inherit;text-align:left;vertical-align:top}

  
    $p$
    $q$
    $\sim p$
    $\sim q$
    $p \vee q$
    $p \wedge q$
    $\begin{aligned}p \Rightarrow p \sim q\end{aligned}$
    $p \wedge (p \Rightarrow \sim q)$
    $\mathrm{E}$
  

  
    $\mathrm{T}$
    $\mathrm{T}$
    $\mathrm{F}$
    $\mathrm{F}$
    $\mathrm{T}$
    $\mathrm{T}$
    $\mathrm{F}$
    $\mathrm{F}$
    $\mathrm{T}$
  
  
    $\mathrm{T}$
    $\mathrm{F}$
    $\mathrm{F}$
    $\mathrm{T}$
    $\mathrm{T}$
    $\mathrm{F}$
    $\mathrm{T}$
    $\mathrm{T}$
    $\mathrm{F}$
  
  
    $\mathrm{F}$
    $\mathrm{T}$
    $\mathrm{T}$
    $\mathrm{F}$
    $\mathrm{T}$
    $\mathrm{F}$
    $\mathrm{T}$
    $\mathrm{F}$
    $\mathrm{T}$
  
  
    $\mathrm{F}$
    $\mathrm{F}$
    $\mathrm{T}$
    $\mathrm{T}$
    $\mathrm{F}$
    $\mathrm{F}$
    $\mathrm{T}$
    $\mathrm{F}$
    $\mathrm{T}$
  

$\&$

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-0pky{border-color:inherit;text-align:left;vertical-align:top}

  
    $\sim p \vee q$
    $p \vee(\sim p \wedge q)$
    $p \vee(p \wedge q)$
    $p \vee(p \wedge \sim q)$
  

  
    $\mathrm{T}$
    $\mathrm{T}$
    $\mathrm{T}$
    $\mathrm{T}$
  
  
    $\mathrm{F}$
    $\mathrm{T}$
    $\mathrm{T}$
    $\mathrm{T}$
  
  
    $\mathrm{T}$
    $\mathrm{T}$
    $\mathrm{F}$
    $\mathrm{F}$
  
  
    $\mathrm{T}$
    $\mathrm{F}$
    $\mathrm{F}$
    $\mathrm{F}$
  

$\therefore \sim(p \wedge(p \Rightarrow \sim q))$ is equivalent to $\sim p \vee q$

**Other Method :**

$$ \sim \left( {p \vee \left( {p \to  \sim q} \right.} \right)$$

$$ =  \sim p \vee  \sim \left( {p \to  \sim q} \right)$$

$$ =  \sim p \vee  \sim \left( { \sim p \vee  \sim q} \right)$$

$$= \sim p \vee \left( {p \wedge q} \right)$$

$$ = \left( { \sim p \vee p} \right) \wedge \left( { \sim p \vee q} \right)$$

$$ = t \wedge \left( { \sim p \vee q} \right)$$

$$ =  \sim p \vee q$$

</details>

---

### Q22. (JEE MAIN 2023 · medium)

The compound statement $$\left( { \sim (P \wedge Q)} \right) \vee \left( {( \sim P) \wedge Q} \right) \Rightarrow \left( {( \sim P) \wedge ( \sim Q)} \right)$$ is equivalent to

A. $$(( \sim P) \vee Q) \wedge ( \sim Q)$$
B. $$( \sim Q) \vee P$$
C. $$(( \sim P) \vee Q) \wedge (( \sim Q) \vee P)$$
D. $$( \sim P) \vee Q$$

**Answer:** C

<details><summary>Solution</summary>

$$
\begin{aligned}
&(\sim(P \wedge Q)) \vee((\sim P) \wedge Q) \Rightarrow((\sim P) \wedge(\sim Q)) \\\\
&(\sim P \vee \sim Q) \vee(\sim P \wedge Q) \Rightarrow(\sim P \wedge \sim Q) \\\\
& \Rightarrow(\sim P \vee \sim Q \vee \sim P) \wedge(\sim P \vee \sim Q \vee Q) \Rightarrow(\sim P \wedge \sim Q) \\\\
& \Rightarrow(\sim P \vee \sim Q) \wedge(T) \Rightarrow(\sim P \wedge \sim Q) \\\\
& \Rightarrow(\sim P \vee \sim Q) \Rightarrow(\sim P \wedge \sim Q) \\\\
& \Rightarrow \sim(\sim P \vee \sim Q) \vee(\sim P \wedge \sim Q) \\\\
& \Rightarrow(P \wedge Q) \vee(\sim P \wedge \sim Q) \Rightarrow(\sim P \vee Q) \wedge(\bullet Q \vee P)
\end{aligned}
$$

</details>

---

### Q23. (JEE MAIN 2023 · easy)

The number of ordered triplets of the truth values of $$p, q$$ and $$r$$ such that the truth value of the statement $$(p \vee q) \wedge(p \vee r) \Rightarrow(q \vee r)$$ is True, is equal to ___________.


**Answer:** 7

<details><summary>Solution</summary>

$$
\begin{array}{|c|c|c|c|c|c|c|c|}
\hline \boldsymbol{p} & \boldsymbol{q} & \boldsymbol{r} & \boldsymbol{p} \vee \boldsymbol{q} & \boldsymbol{p} \vee \boldsymbol{r} & \begin{array}{c}
(\boldsymbol{p} \vee \boldsymbol{q}) \wedge \\
(\boldsymbol{p} \vee \boldsymbol{r})
\end{array} & \boldsymbol{q} \vee \boldsymbol{r} & \begin{array}{c}
(\boldsymbol{p} \vee \boldsymbol{q}) \wedge(\boldsymbol{p} \vee \boldsymbol{r}) \\
\Rightarrow(\boldsymbol{q} \vee \boldsymbol{r})
\end{array} \\
\hline \mathrm{T} & \mathrm{T} & \mathrm{T} & \mathrm{T} & \mathrm{T} & \mathrm{T} & \mathrm{T} & \mathrm{T} \\
\hline \mathrm{T} & \mathrm{T} & \mathrm{F} & \mathrm{T} & \mathrm{T} & \mathrm{T} & \mathrm{T} & \mathrm{T} \\
\hline \mathrm{T} & \mathrm{F} & \mathrm{T} & \mathrm{T} & \mathrm{T} & \mathrm{T} & \mathrm{T} & \mathrm{T} \\
\hline \mathrm{T} & \mathrm{F} & \mathrm{F} & \mathrm{T} & \mathrm{T} & \mathrm{T} & \mathrm{F} & \mathrm{F} \\
\hline \mathrm{F} & \mathrm{T} & \mathrm{T} & \mathrm{T} & \mathrm{T} & \mathrm{T} & \mathrm{T} & \mathrm{T} \\
\hline \mathrm{F} & \mathrm{T} & \mathrm{F} & \mathrm{T} & \mathrm{F} & \mathrm{F} & \mathrm{T} & \mathrm{T} \\
\hline \mathrm{F} & \mathrm{F} & \mathrm{T} & \mathrm{F} & \mathrm{T} & \mathrm{F} & \mathrm{T} & \mathrm{T} \\
\hline \mathrm{F} & \mathrm{F} & \mathrm{F} & \mathrm{F} & \mathrm{F} & \mathrm{F} & \mathrm{F} & \mathrm{T} \\
\hline
\end{array}
$$

Hence, the total number of ordered triplets are 7.

</details>

---

### Q24. (JEE MAIN 2023 · medium)

The statement $$B \Rightarrow \left( {\left( { \sim A} \right) \vee B} \right)$$ is equivalent to :

A. $$B \Rightarrow \left( {\left( { \sim A} \right) \Rightarrow B} \right)$$
B. $$A \Rightarrow \left( {A \Leftrightarrow B} \right)$$
C. $$A \Rightarrow \left( {\left( { \sim A} \right) \Rightarrow B} \right)$$
D. $$B \Rightarrow \left( {A \Rightarrow B} \right)$$

**Answer:** A

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1lfq8buii/842105db-2a88-4b01-bc04-d2093d4bdf40/d00809a0-cc49-11ed-b18d-8994bf82aa9d/file-1lfq8buij.png)
![](https://app-content.cdn.examgoal.net/image/1lfq8cntz/beed2e58-b43d-4388-abf6-ef1deae3f8c5/e6adeb70-cc49-11ed-b18d-8994bf82aa9d/file-1lfq8cnu0.png)

</details>

---

### Q25. (JEE MAIN 2022 · medium)

The statement $$(p \Rightarrow q) \vee(p \Rightarrow r)$$ is NOT equivalent to

A. $$(p \wedge(\sim r)) \Rightarrow q$$
B. $$(\sim q) \Rightarrow((\sim r) \vee p)$$
C. $$p \Rightarrow(q \vee r)$$
D. $$(p \wedge(\sim q)) \Rightarrow r$$

**Answer:** B

<details><summary>Solution</summary>

$(\mathrm{A})(p \wedge(\sim r)) \Rightarrow q$

$$
\begin{aligned}
&\sim(p \wedge \sim r) \vee q \\\\
&\equiv(\sim p \vee r) \vee q \\\\
&\equiv \sim p \vee(r \vee q) \\\\
&\equiv p \rightarrow(q \vee r) \\\\
&\equiv(p \Rightarrow q) \vee(p \Rightarrow r)
\end{aligned}
$$

(C) $p \Rightarrow(q \vee r)$

$$
\begin{aligned}
&\equiv \sim p \vee(q \vee r) \\\\
&\equiv(\sim p \vee q) \vee(\sim p \vee r) \\\\
&\equiv(p \rightarrow q) \vee(p \rightarrow r)
\end{aligned}
$$

(D) $(p \wedge \sim q) \Rightarrow r$

$$
\equiv p \Rightarrow(q \vee r)
$$

$$
\begin{aligned}
& \equiv(p \Rightarrow q) \vee(p \Rightarrow r)
\end{aligned}
$$

</details>

---

### Q26. (JEE MAIN 2022 · easy)

The statement $$(p \wedge q) \Rightarrow(p \wedge r)$$ is equivalent to :

A. $$q \Rightarrow(p \wedge r)$$
B. $$p\Rightarrow(\mathrm{p} \wedge \mathrm{r})$$
C. $$(\mathrm{p} \wedge \mathrm{r}) \Rightarrow(\mathrm{p} \wedge \mathrm{q})$$
D. $$(p \wedge q) \Rightarrow r$$

**Answer:** D

<details><summary>Solution</summary>

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-baqh{text-align:center;vertical-align:top}

  
    $$p$$
    $$q$$
    $$r$$
    $$A = p\, \wedge q$$
    $$B = p\, \wedge r$$
    $$A \to B$$
    $$q \to B$$
    $$p \to B$$
    $$B \to A$$
    $$A \to r$$
  

  
    T
    T
    T
    T
    T
    T
    T
    T
    T
    T
  
  
    T
    F
    T
    F
    T
    T
    T
    T
    F
    T
  
  
    F
    T
    T
    F
    F
    T
    F
    T
    T
    T
  
  
    F
    F
    T
    F
    F
    T
    T
    T
    T
    T
  
  
    T
    T
    F
    T
    F
    F
    F
    F
    T
    F
  
  
    T
    F
    F
    F
    F
    T
    T
    F
    T
    T
  
  
    F
    T
    F
    F
    F
    T
    F
    T
    T
    T
  
  
    F
    F
    F
    F
    F
    T
    T
    T
    T
    T
  

$$(p\, \wedge \,q) \Rightarrow (p\, \wedge \,r)$$ is equivalent to $$(p\, \wedge \,q) \Rightarrow r$$

</details>

---

### Q27. (JEE MAIN 2022 · easy)

Let

$$\mathrm{p}$$ : Ramesh listens to music.

$$\mathrm{q}$$ : Ramesh is out of his village.

$$\mathrm{r}$$ : It is Sunday.

$$\mathrm{s}$$ : It is Saturday.

Then the statement "Ramesh listens to music only if he is in his village and it is Sunday or Saturday" can be expressed as

A. $$((\sim q) \wedge(r \vee s)) \Rightarrow p$$
B. $$(\mathrm{q} \wedge(\mathrm{r} \vee \mathrm{s})) \Rightarrow \mathrm{p}$$
C. $$p \Rightarrow(q \wedge(r \vee s))$$
D. $$\mathrm{p} \Rightarrow((\sim \mathrm{q}) \wedge(\mathrm{r} \vee \mathrm{s}))$$

**Answer:** D

<details><summary>Solution</summary>

p : Ramesh listens to music

q : Ramesh is out of his village

r : It is Sunday

s : It is Saturday

p $$\to$$ q conveys the same p only if q

Statement "Ramesh listens to music only if he is in his village and it is Sunday or Saturday"

$$p \Rightarrow (( \sim \,q)\, \wedge \,(r\, \vee \,s))$$

</details>

---

### Q28. (JEE MAIN 2022 · medium)

Let the operations $$*, \odot \in\{\wedge, \vee\}$$. If $$(\mathrm{p} * \mathrm{q}) \odot(\mathrm{p}\, \odot \sim \mathrm{q})$$ is a tautology, then the ordered pair $$(*, \odot)$$ is :

A. $$(\vee, \wedge)$$
B. $$(\vee, \vee)$$
C. $$(\wedge, \wedge)$$
D. $$(\wedge, \vee)$$

**Answer:** B

<details><summary>Solution</summary>

$$ * ,\, \odot  \in \{  \wedge ,\, \vee \} $$

Now for $$(p * q) \odot (p \odot  \sim q)$$ is tautology

(A) $$( \vee , \wedge ):(p \vee q) \wedge (p \wedge  \sim q)$$ not a tautology

(B) $$( \vee , \vee ):(p \vee q) \vee (p \vee  \sim q)$$

$$ = P \vee T$$ is tautology

(C) $$( \wedge , \wedge ):(p \wedge q) \wedge (p \wedge  \sim q)$$

$$ = (p \wedge p) \wedge (q \wedge  \sim q) = p \wedge F$$ not a tautology (Fallasy)

(D) $$( \wedge , \vee ):(p \wedge q) \vee (p \vee  \sim q)$$ not a tautology

</details>

---

### Q29. (JEE MAIN 2022 · easy)

If the truth value of the statement $$(P \wedge(\sim R)) \rightarrow((\sim R) \wedge Q)$$ is F, then the truth value of which of the following is $$\mathrm{F}$$ ?

A. $$\mathrm{P} \vee \mathrm{Q} \rightarrow \,\sim \mathrm{R}$$
B. $$\mathrm{R} \vee \mathrm{Q} \rightarrow \,\sim \mathrm{P}$$
C. $$\sim(\mathrm{P} \vee \mathrm{Q}) \rightarrow \sim \mathrm{R}$$
D. $$\sim(\mathrm{R} \vee \mathrm{Q}) \rightarrow \,\sim \mathrm{P}$$

**Answer:** D

<details><summary>Solution</summary>

$\mathrm{X} \Rightarrow \mathrm{Y}$ is a false

when $X$ is true and $Y$ is false

So, $\mathrm{P} \rightarrow \mathrm{T}, \mathrm{Q} \rightarrow \mathrm{F}, \mathrm{R} \rightarrow \mathrm{F}$

(A) $\mathrm{P} \vee \mathrm{Q} \rightarrow \sim \mathrm{R}$ is $\mathrm{T}$

(B) $\mathrm{R} \vee \mathrm{Q} \rightarrow \sim \mathrm{P}$ is $\mathrm{T}$

(C) $\sim(\mathrm{P} \vee \mathrm{Q}) \rightarrow \sim \mathrm{R}$ is $\mathrm{T}$

(D) $\sim(\mathrm{R} \vee \mathrm{Q}) \rightarrow \sim \mathrm{P}$ is $\mathrm{F}$

</details>

---

### Q30. (JEE MAIN 2022 · medium)

$$(p \wedge r) \Leftrightarrow(p \wedge(\sim q))$$ is equivalent to $$(\sim p)$$ when $$r$$ is

A. $$p$$
B. $$\sim p$$
C. $$q$$
D. $$\sim q$$

**Answer:** C

<details><summary>Solution</summary>

The truth table

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-c3ow{border-color:inherit;text-align:center;vertical-align:top}

  
    p
    q
    $$ \sim $$ p
    $$ \sim $$ q
    p $$ \wedge $$ q
    p $$ \wedge $$  $$ \sim $$ q
    p $$ \wedge $$ q $$ \Leftrightarrow $$ p $$ \wedge $$ $$ \sim $$ q
  

  
    T
    T
    F
    F
    T
    F
    F
  
  
    T
    F
    F
    T
    F
    T
    F
  
  
    F
    T
    T
    F
    F
    F
    T
  
  
    F
    F
    T
    T
    F
    F
    T
  

Clearly p $$\wedge$$ q $$\Leftrightarrow$$ p $$\wedge$$ $$\sim$$ q $$\equiv$$ $$\sim$$ p

$$\therefore$$ r = q

</details>

---

### Q31. (JEE MAIN 2022 · medium)

Negation of the Boolean expression $$p \Leftrightarrow(q \Rightarrow p)$$ is

A. $$(\sim p) \wedge q$$
B. $$p \wedge(\sim q)$$
C. $$(\sim p) \vee(\sim q)$$
D. $$(\sim p) \wedge(\sim q)$$

**Answer:** D

<details><summary>Solution</summary>

$$p \Leftrightarrow (q \Rightarrow p)$$

$$ \sim (p \Leftrightarrow (q \Leftrightarrow p))$$

$$ \equiv p \Leftrightarrow \, \sim (q \Rightarrow p)$$

$$ \equiv p \Leftrightarrow (q \wedge  \sim p)$$

$$ \equiv (p \Rightarrow (q \wedge  \sim p)) \wedge ((q \wedge  \sim p) \Rightarrow p))$$

$$ \equiv ( \sim p \vee (q \wedge  \sim p)) \wedge (( \sim q \vee p) \vee p))$$

$$ \equiv (( \sim p \vee q) \wedge  \sim p) \wedge ( \sim q \vee p)$$

$$ \equiv  \sim p \wedge ( \sim q \vee p)$$

$$ \equiv ( \sim p \wedge  \sim q) \vee ( \sim p \wedge p)$$

$$ \equiv ( \sim p \wedge  \sim q) \vee c$$

$$ \equiv ( \sim p \wedge  \sim q)$$

</details>

---

### Q32. (JEE MAIN 2022 · easy)

The statement $$(\sim(\mathrm{p} \Leftrightarrow \,\sim \mathrm{q})) \wedge \mathrm{q}$$ is :

A. a tautology
B. a contradiction
C. equivalent to $$(p \Rightarrow q) \wedge q$$
D. equivalent to $$(p \Rightarrow q) \wedge p$$

**Answer:** D

<details><summary>Solution</summary>

$$\sim$$ (p $$ \Leftrightarrow $$ $$\sim$$ q) $$\wedge$$ q

= (p $$ \Leftrightarrow $$ q) $$\wedge$$ q

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-baqh{text-align:center;vertical-align:top}

  
    p
    q
    p $$ \leftrightarrow $$ q
    (p$$ \to $$ q) $$ \wedge $$ q
    (p $$ \to $$ q)
    (p $$ \to $$ q) $$ \wedge $$ q
    (p $$ \to $$ q) $$ \wedge $$ p
  

  
    T
    T
    T
    T
    T
    T
    T
  
  
    T
    F
    F
    F
    F
    F
    F
  
  
    F
    T
    F
    F
    T
    T
    F
  
  
    F
    F
    T
    F
    T
    F
    F
  

$$\therefore$$ ($$\sim$$ (p $$ \Leftrightarrow $$ $$\sim$$ q)) $$\wedge$$ q is equivalent to (p $$ \Rightarrow $$ q) $$\wedge$$ p.

</details>

---

### Q33. (JEE MAIN 2022 · medium)

Consider the following statements:

P : Ramu is intelligent.

Q : Ramu is rich.

R : Ramu is not honest.

The negation of the statement "Ramu is intelligent and honest if and only if Ramu is not rich" can be expressed as:

A. $$((P \wedge(\sim R)) \wedge Q) \wedge((\sim Q) \wedge((\sim P) \vee R))$$
B. $$((P \wedge R) \wedge Q) \vee((\sim Q) \wedge((\sim P) \vee(\sim R)))$$
C. $$((P \wedge R) \wedge Q) \wedge((\sim Q) \wedge((\sim P) \vee(\sim R)))$$
D. $$((P \wedge(\sim R)) \wedge Q) \vee((\sim Q) \wedge((\sim P) \vee R))$$

**Answer:** D

<details><summary>Solution</summary>

P : Ramu is intelligent

Q : Ramu is rich

R : Ramu is not honest

Given statement, "Ramu is intelligent and honest if and only if Ramu is not rich"

$$ = (P \wedge  \sim R) \Leftrightarrow \, \sim Q$$

So, negation of the statement is

$$ \sim [(P \wedge  \sim R) \Leftrightarrow \, \sim Q]$$

$$ =  \sim [\{  \sim (P \wedge  \sim R) \vee \, \sim Q\}  \wedge \{ Q \vee (P \wedge  \sim R)\} ]$$

$$ = ((P \wedge  \sim R) \wedge Q) \vee ( \sim Q \wedge ( \sim P \vee R))$$

</details>

---

### Q34. (JEE MAIN 2022 · easy)

Which of the following statements is a tautology ?

A. $$((\sim \mathrm{p}) \vee \mathrm{q}) \Rightarrow \mathrm{p}$$
B. $$p \Rightarrow((\sim p) \vee q)$$
C. $$((\sim p) \vee q) \Rightarrow q$$
D. $$q \Rightarrow((\sim p) \vee q)$$

**Answer:** D

<details><summary>Solution</summary>

Truth Table

![](https://app-content.cdn.examgoal.net/image/1l97slo37/df9ec0ac-a06c-4e60-b3b5-9f73d35cb598/e7215830-4b5c-11ed-bfde-e1cb3fafe700/file-1l97slo38.png)

</details>

---

### Q35. (JEE MAIN 2022 · easy)

The conditional statement

$$((p \wedge q) \to (( \sim p) \vee r)) \vee ((( \sim p) \vee r) \to (p \wedge q))$$ is :

A. a tautology
B. a contadiction
C. equivalent to $$p \wedge q$$
D. equivalent to $$( \sim p) \vee r$$

**Answer:** A

<details><summary>Solution</summary>

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-baqh{text-align:center;vertical-align:top}

  
    p
    q
    r
    $$ \sim $$ p
    A =
p $$ \wedge $$ q
    B =
$$ \sim $$ p $$ \vee $$ r
    C =
(A $$ \to $$ B)
    D =
(B $$ \to $$ A)
    C $$ \vee $$ D
  

  
    T
    T
    T
    F
    T
    T
    T
    T
    T
  
  
    T
    T
    F
    F
    T
    F
    T
    T
    T
  
  
    T
    F
    T
    F
    F
    T
    T
    F
    T
  
  
    T
    F
    F
    F
    F
    F
    T
    T
    T
  
  
    F
    T
    T
    T
    F
    T
    T
    F
    T
  
  
    F
    T
    F
    T
    F
    T
    T
    F
    T
  
  
    F
    F
    T
    T
    F
    T
    T
    F
    T
  
  
    F
    F
    F
    T
    F
    T
    T
    F
    T
  

$$\therefore$$ Given statement is a tautology.

</details>

---

### Q36. (JEE MAIN 2022 · easy)

Negation of the Boolean statement (p $$\vee$$ q) $$\Rightarrow$$ (($$\sim$$ r) $$\vee$$ p) is equivalent to :

A. p $$\wedge$$ ($$\sim$$ q) $$\wedge$$ r
B. ($$\sim$$ p) $$\wedge$$ ($$\sim$$ q) $$\wedge$$ r
C. ($$\sim$$ p) $$\wedge$$ q $$\wedge$$ r
D. p $$\wedge$$ q $$\wedge$$ ($$\sim$$ r)

**Answer:** C

<details><summary>Solution</summary>

Given,

(p $$\vee$$ q) $$\Rightarrow$$ (($$\sim$$ r) $$\vee$$ p)

Negation is

$$\sim$$ ((p $$\vee$$ q) $$\Rightarrow$$ ($$\sim$$ r) $$\vee$$ p))

= (p $$\vee$$ q) $$\wedge$$ $$\sim$$ (($$\sim$$ r) $$\vee$$ p)

= (p $$\vee$$ q) $$\wedge$$ (r $$\wedge$$ $$\sim$$ p)

[(p $$\wedge$$ $$\sim$$ p) $$\vee$$ (q $$\wedge$$ $$\sim$$ p)] $$\wedge$$ r

= q $$\wedge$$ $$\sim$$ p $$\wedge$$ r

</details>

---

### Q37. (JEE MAIN 2022 · medium)

Let $$\Delta$$ $$\in$$ {$$\wedge$$, $$\vee$$, $$\Rightarrow$$, $$\Leftrightarrow$$} be such that (p $$\wedge$$ q) $$\Delta$$ ((p $$\vee$$ q) $$\Rightarrow$$ q) is a tautology. Then $$\Delta$$ is equal to :

A. $$\wedge$$
B. $$\vee$$
C. $$\Rightarrow$$
D. $$\Leftrightarrow$$

**Answer:** C

<details><summary>Solution</summary>

$(p \vee q) \Rightarrow q$

$$
\begin{aligned}
& \sim(p \vee q) \vee q \\\\
& =(\sim p \wedge \sim q) \vee q \\\\
& =(\sim p \vee q) \wedge(\sim q \vee q) \\\\
& =(\sim p \vee q) \wedge T \\\\
& =\sim p \vee q
\end{aligned}
$$

Now $(p \wedge q) \Delta(\sim p \vee q)$

$$
\begin{array}{cccccc}
p & q & \sim p & p \wedge q & \sim p \vee q & (p \wedge q) \Delta(\sim p \vee q) \\
T & T & F & T & T & T \\
T & F & F & F & F & T \\
F & T & T & F & T & T \\
F & F & T & F & T & T
\end{array}
$$

$\therefore \Delta=\Rightarrow$

</details>

---

### Q38. (JEE MAIN 2022 · medium)

Let p, q, r be three logical statements. Consider the compound statements

$${S_1}:(( \sim p) \vee q) \vee (( \sim p) \vee r)$$ and

$${S_2}:p \to (q \vee r)$$

Then, which of the following is NOT true?

A. If S_{2} is True, then S_{1} is True
B. If S_{2} is False, then S_{1} is False
C. If S_{2} is False, then S_{1} is True
D. If S_{1} is False, then S_{2} is False

**Answer:** C

<details><summary>Solution</summary>

$${S_1}:( \sim p \vee q) \vee ( \sim p \vee r)$$

$$ \cong ( \sim p \vee q \vee r)$$

$${S_2}: \sim p \vee (q \vee r)$$

Both are same

So, option (C) is incorrect.

</details>

---

### Q39. (JEE MAIN 2022 · easy)

Which of the following statement is a tautology?

A. $$(( \sim q) \wedge p) \wedge q$$
B. $$(( \sim q) \wedge p) \wedge (p \wedge ( \sim p))$$
C. $$(( \sim q) \wedge p) \vee (p \vee ( \sim p))$$
D. $$(p \wedge q) \wedge ( \sim p \wedge q))$$

**Answer:** C

<details><summary>Solution</summary>

$$\because$$ (($$\sim$$ q) $$\wedge$$ p) $$\vee$$ (p $$\vee$$ ($$\sim$$ p))

= ($$\sim$$ q $$\wedge$$ p) $$\vee$$ t (t is tautology)

$$\equiv$$ t

$$\therefore$$ option (C) is correct.

</details>

---

### Q40. (JEE MAIN 2022 · easy)

The boolean expression $$( \sim (p \wedge q)) \vee q$$ is equivalent to :

A. $$q \to (p \wedge q)$$
B. $$p \to q$$
C. $$p \to (p \to q)$$
D. $$p \to (p \vee q)$$

**Answer:** D

<details><summary>Solution</summary>

Making truth table

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-baqh{text-align:center;vertical-align:top}

  
    p
    q
    p $$ \wedge $$ q
    $$ \sim $$ p $$ \wedge $$ q
    ($$ \sim $$ (p $$ \wedge $$ q)) $$ \vee $$ q
    p $$ \vee $$ q
    p $$ \to $$ q
    p $$ \to $$ (p $$ \vee $$ q)
  

  
    T
    T
    T
    F
    T
    T
    T
    T
  
  
    T
    F
    F
    T
    T
    T
    F
    T
  
  
    F
    F
    F
    T
    T
    T
    T
    T
  
  
    F
    F
    F
    T
    T
    F
    T
    T
  
  
    
    
    
    
    Tautology
    
    
    Tautology
  

$$\therefore$$ ($$\sim$$ (p $$\wedge$$ q)) $$\vee$$ q $$\equiv$$ p $$\to$$ (p $$\vee$$ q)

</details>

---

### Q41. (JEE MAIN 2022 · easy)

Let r $$\in$$ {p, q, $$\sim$$p, $$\sim$$q} be such that the logical statement

r $$\vee$$ ($$\sim$$p) $$\Rightarrow$$ (p $$\wedge$$ q) $$\vee$$ r

is a tautology. Then r is equal to :

A. p
B. q
C. $$\sim$$p
D. $$\sim$$q

**Answer:** C

<details><summary>Solution</summary>

Clearly r must be equal to $$\sim$$ p

$$\because$$ $$\sim$$ p $$\vee$$ $$\sim$$ p = $$\sim$$ p

and (p  $$\wedge$$ q) $$\vee$$ $$\sim$$ p = p

$$\therefore$$ $$\sim$$ p $$\Rightarrow$$ p = tautology.

</details>

---

### Q42. (JEE MAIN 2022 · medium)

Let $$\Delta$$, $$\nabla $$ $$\in$$ {$$\wedge$$, $$\vee$$} be such that p $$\nabla$$ q $$\Rightarrow$$ ((p $$\Delta$$ q) $$\nabla$$ r) is a tautology. Then (p $$\nabla$$ q) $$\Delta$$ r is logically equivalent to :

A. (p $$\Delta$$ r) $$\vee$$ q
B. (p $$\Delta$$ r) $$\wedge$$ q
C. (p $$\wedge$$ r) $$\Delta$$ q
D. (p $$\nabla$$ r) $$\wedge$$ q

**Answer:** A

<details><summary>Solution</summary>

**Case-I**

If $\nabla$ is same as $\wedge$

Then $(p \wedge q) \Rightarrow((p \Delta q) \wedge r)$

 is equivalent to $\sim(p \wedge q) \vee$ $((p \Delta q) \wedge r)$

 is equivalent to $(\sim(p \wedge q) \vee(p \Delta q)) \wedge(\sim(p \wedge$ $q) \vee r)$

Which cannot be a tautology

For both $\Delta$ (i.e. $\vee$ or $\wedge$ )

**Case-II**

If $\nabla$ is same as $v$

Then $(p \vee q) \Rightarrow((p \Delta q) \vee r)$ is equivalent to $\sim(p \vee q) \vee(p \Delta q) \vee r$

 which can be a tautology if $\Delta$ is also same as $\vee$.

Hence both $\Delta$ and $\nabla$ are same as $v$.

Now $(p \nabla q) \Delta r$ is equivalent to $(p \vee q \vee r)$.

</details>

---

### Q43. (JEE MAIN 2022 · easy)

The negation of the Boolean expression (($$\sim$$ q) $$\wedge$$ p) $$\Rightarrow$$ (($$\sim$$ p) $$\vee$$ q) is logically equivalent to :

A. $$p \Rightarrow q$$
B. $$q \Rightarrow p$$
C. $$ \sim (p \Rightarrow q)$$
D. $$ \sim (q \Rightarrow p)$$

**Answer:** C

<details><summary>Solution</summary>

Let $$S:(( \sim q) \wedge p) \Rightarrow (( \sim p) \vee q)$$

$$ \Rightarrow S:\, \sim (( \sim q) \wedge p) \vee (( \sim p) \vee q)$$

$$ \Rightarrow S:(q \vee ( \sim p)) \vee (( \sim p) \vee q)$$

$$ \Rightarrow S:( \sim p) \vee q$$

$$ \Rightarrow S:p \Rightarrow q$$

So, negation of S will be $$ \sim (p \Rightarrow q)$$

</details>

---

### Q44. (JEE MAIN 2022 · medium)

Consider the following two propositions:

$$P1: \sim (p \to  \sim q)$$

$$P2:(p \wedge  \sim q) \wedge (( \sim p) \vee q)$$

If the proposition $$p \to (( \sim p) \vee q)$$ is evaluated as FALSE, then :

A. P1 is TRUE and P2 is FALSE
B. P1 is FALSE and P2 is TRUE
C. Both P1 and P2 are FALSE
D. Both P1 and P2 are TRUE

**Answer:** C

<details><summary>Solution</summary>

Given $p \rightarrow(\sim p \vee q)$ is false 

$\Rightarrow \sim p \vee q$ is false and $p$ is true

Now $p=$ True.

$\sim T \vee q=F$

$F \vee q=F \Rightarrow q$ is false

$P 1: \sim(T \rightarrow \sim F) \equiv \sim(T \rightarrow T) \equiv$ False.

$$
\begin{aligned}
P 2:(T \wedge \sim F) \wedge(\sim T \vee F) & \equiv(T \wedge T) \wedge(F \vee F) \\\\
& \equiv T \wedge F \equiv \text { False }
\end{aligned}
$$

</details>

---

### Q45. (JEE MAIN 2022 · easy)

Consider the following statements:

A : Rishi is a judge.

B : Rishi is honest.

C : Rishi is not arrogant.

The negation of the statement "if Rishi is a judge and he is not arrogant, then he is honest" is

A. B $$\to$$ (A $$\vee$$ C)
B. ($$\sim$$B) $$\wedge$$ (A $$\wedge$$ C)
C. B $$\to$$ (($$\sim$$A) $$\vee$$ ($$\sim$$C))
D. B $$\to$$ (A $$\wedge$$ C)

**Answer:** B

<details><summary>Solution</summary>

$$\because$$ Given statement is

(A $$\wedge$$ C) $$\to$$ B

Then its negation is

$$\sim$$ {(A $$\wedge$$ C) $$\to$$ B}

or $$\sim$$ {$$\sim$$ (A $$\wedge$$ C) $$\vee$$ B}

$$\therefore$$ (A $$\wedge$$ C) $$\wedge$$ ($$\sim$$ B)

or ($$\sim$$ B) $$\wedge$$ (A $$\wedge$$ C)

</details>

---

### Q46. (JEE MAIN 2022 · medium)

The number of choices for $$\Delta  \in \{  \wedge , \vee , \Rightarrow , \Leftrightarrow \} $$, such that 

$$(p\Delta q) \Rightarrow ((p\Delta  \sim q) \vee (( \sim p)\Delta q))$$ is a tautology, is :

A. 1
B. 2
C. 3
D. 4

**Answer:** B

<details><summary>Solution</summary>

Let $x:(p \Delta q) \Rightarrow(p \Delta \sim q) \vee(\sim p \Delta q)$

**Case-I**

When $\Delta$ is same as $v$

Then $(p \Delta \sim q) \vee(\sim p \Delta q)$ becomes

$(p \vee \sim q) \vee(\sim p \vee q)$ which is always true, so $x$ becomes a tautology.

**Case-II**

When $\Delta$ is same as $\wedge$

Then $(p \wedge q) \Rightarrow(p \wedge \sim q) \vee(\sim p \wedge q)$

If $p \wedge q$ is $T$, then $(p \wedge \sim q) \vee(\sim p \wedge q)$ is $F$

so $x$ cannot be a tautology.

**Case-III**

When $\Delta$ is same as $\Rightarrow$

Then $(p \Rightarrow \sim q) \vee(\sim p \Rightarrow q)$ is same at $(\sim p \vee \sim q) \vee$ $(p \vee q)$, which is always true, so $x$ becomes a tautology.

**Case-IV**

When $\Delta$ is same as $\Leftrightarrow$

Then $(p \Leftrightarrow q) \Rightarrow(p \Leftrightarrow \sim q) \vee(\sim p \Leftrightarrow q)$

$p \Leftrightarrow q$ is true when $p$ and $q$ have same truth values, then $p \Leftrightarrow \sim q$ and $\sim p \Leftrightarrow q$ both are false. Hence $x$ cannot be a tautology.

So finally $x$ can be $\vee$ or $\Rightarrow$.

</details>

---

### Q47. (JEE MAIN 2022 · medium)

The maximum number of compound propositions, out of p$$\vee$$r$$\vee$$s, p$$\vee$$r$$\vee$$$$\sim$$s, p$$\vee$$$$\sim$$q$$\vee$$s, $$\sim$$p$$\vee$$$$\sim$$r$$\vee$$s, $$\sim$$p$$\vee$$$$\sim$$r$$\vee$$$$\sim$$s, $$\sim$$p$$\vee$$q$$\vee$$$$\sim$$s, q$$\vee$$r$$\vee$$$$\sim$$s, q$$\vee$$$$\sim$$r$$\vee$$$$\sim$$s, $$\sim$$p$$\vee$$$$\sim$$q$$\vee$$$$\sim$$s that can be made simultaneously true by an assignment of the truth values to p, q, r and s, is equal to __________.


**Answer:** 9

<details><summary>Solution</summary>

There are total 9 compound propositions, out of which 6 contain $\sim s$. So if we assign $s$ as false, these 6 propositions will be true.

In remaining 3 compound propositions, two contain $p$ and the third contains $\sim r$. So if we assign $p$ and $r$ as true and false respectively, these 3 propositions will also be true.

Hence maximum number of propositions that can be true are 9.

</details>

---

### Q48. (JEE MAIN 2021 · easy)

Which of the following is equivalent to the Boolean expression p $$\wedge$$ $$\sim$$ q ?

A. $$\sim$$ (q $$\to$$ p)
B. $$\sim$$ p $$\to$$ $$\sim$$ q
C. $$\sim$$ (p $$\to$$ $$\sim$$ q)
D. $$\sim$$ (p $$\to$$ q)

**Answer:** D

<details><summary>Solution</summary>

p
    q
    $$ \sim $$ p
    $$ \sim $$ q
    p $$ \to $$ q
    $$ \sim $$ (p $$ \to $$ q)
    q $$ \to $$ p
    $$ \sim $$ (q $$ \to $$ p)
  

  
    T
    T
    F
    F
    T
    F
    T
    F
  
  
    T
    F
    F
    T
    F
    T
    T
    F
  
  
    F
    T
    T
    F
    T
    F
    F
    T
  
  
    F
    F
    T
    T
    T
    F
    T
    F
  

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-baqh{text-align:center;vertical-align:top}

  
    p $$ \wedge $$ $$ \sim $$ q
    $$ \sim $$ p $$ \to $$ $$ \sim $$ q
    p $$ \to $$ $$ \sim $$ q
    $$ \sim $$ (p $$ \to $$ $$ \sim $$ q)
  

  
    F
    T
    F
    T
  
  
    T
    T
    T
    F
  
  
    F
    F
    T
    F
  
  
    F
    T
    T
    F
  

p $$\wedge$$ $$\sim$$ q $$ \equiv $$ $$\sim$$ (p $$\to$$ q)

Option (d)

</details>

---

### Q49. (JEE MAIN 2021 · easy)

Negation of the statement (p $$\vee$$ r) $$\Rightarrow$$ (q $$\vee$$ r) is :

A. p $$\wedge$$ $$\sim$$ q $$\wedge$$ $$\sim$$ r
B. $$\sim$$ p $$\wedge$$ q $$\wedge$$ $$\sim$$ 4
C. $$\sim$$ p $$\wedge$$ q $$\wedge$$ r
D. p $$\wedge$$ q $$\wedge$$ r

**Answer:** A

<details><summary>Solution</summary>

Negative of (p $$\vee$$ r) $$\Rightarrow$$ (q $$\vee$$ r)

$$ \equiv $$ $$\sim$$ ((p $$\vee$$ r) $$\Rightarrow$$ (q $$\vee$$ r)) $$\equiv$$ (p $$\vee$$ r) $$ \wedge $$ ($$\sim$$ (q $$\vee$$ r))

$$\equiv$$ (p $$\vee$$ r) $$\wedge$$ ($$\sim$$ q $$\wedge$$ $$\sim$$ r) $$\equiv$$ (p $$\vee$$ r) $$\wedge$$ $$\sim$$ r) $$\wedge$$ $$\sim$$ q

$$\equiv$$ ((p $$\wedge$$ $$\sim$$ r)) $$\vee$$ (r $$\wedge$$ $$\sim$$ r) $$\wedge$$ $$\sim$$ q $$\equiv$$ (p $$\wedge$$ $$\sim$$ r) $$\wedge$$ f) $$\wedge$$ $$\sim$$ q

$$\equiv$$ (p $$\wedge$$ $$\sim$$ r) $$\wedge$$ ($$\sim$$ q) $$\equiv$$ p $$\wedge$$ $$\sim$$ q $$\wedge$$ $$\sim$$ r

</details>

---

### Q50. (JEE MAIN 2021 · medium)

Let *, ▢ $$\in$${$$\wedge$$, $$\vee$$} be such that the Boolean expression (p * $$\sim$$ q) $$\Rightarrow$$ (p ▢ q) is a tautology. Then :

A. * = $$\vee$$, ▢ = $$\vee$$
B. * = $$\wedge$$, ▢ = $$\wedge$$
C. * = $$\wedge$$, ▢ = $$\vee$$
D. * = $$\vee$$, ▢ = $$\wedge$$

**Answer:** C

<details><summary>Solution</summary>

(p $$\wedge$$ $$\sim$$ q) $$\to$$ (p $$\vee$$ q) is tautology

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-baqh{text-align:center;vertical-align:top}

  
    p
    q
    $$ \sim $$ q
    p $$ \wedge $$ $$ \sim $$ q
    p $$ \vee $$ q
    (p $$ \wedge $$ $$ \sim $$ q) $$ \to $$ (p $$ \vee $$ q)
  

  
    T
    T
    F
    F
    T
    T
  
  
    T
    F
    T
    T
    T
    T
  
  
    F
    T
    F
    F
    T
    T
  
  
    F
    F
    T
    F
    F
    T

</details>

---

### Q51. (JEE MAIN 2021 · easy)

The Boolean expression (p $$\wedge$$ q) $$\Rightarrow$$ ((r $$\wedge$$ q) $$\wedge$$ p) is equivalent to :

A. (p $$\wedge$$ q) $$\Rightarrow$$ (r $$\wedge$$ q)
B. (q $$\wedge$$ r) $$\Rightarrow$$ (p $$\wedge$$ q)
C. (p  $$\wedge$$ q) $$\Rightarrow$$ (r $$\vee$$ q)
D. (p $$\wedge$$ r) $$\Rightarrow$$ (p $$\wedge$$ q)

**Answer:** A

<details><summary>Solution</summary>

given statement says

"if p and q both happen then p and q and r will happen"

it simply implies "If p and q both happen then 'r' too will happen"

i.e.

"if p and q both happen then r and p too will happen

i.e.

(p $$\wedge$$ q) $$\Rightarrow$$ (r $$\wedge$$ p)

</details>

---

### Q52. (JEE MAIN 2021 · easy)

The statement (p $$ \wedge $$ (p $$\to$$ q) $$\wedge$$ (q $$\to$$ r)) $$\to$$ r is :

A. a tautology
B. equivalent to p $$\to$$ $$\sim$$ r
C. a fallacy
D. equivalent to q $$\to$$ $$\sim$$ r

**Answer:** A

<details><summary>Solution</summary>

(p $$ \wedge $$ (p $$\to$$ q) $$\wedge$$ (q $$\to$$ r)) $$\to$$ r

$$\equiv$$ (p $$\wedge$$ ($$\sim$$ p $$\vee$$ q) $$\vee$$ ($$\sim$$ q $$\vee$$ r)) $$\to$$ r

$$\equiv$$ ((p $$\wedge$$ q) $$\wedge$$ ($$\sim$$ p $$\vee$$ r)) $$\to$$ r

$$\equiv$$ (p $$\wedge$$ q $$\wedge$$ r) $$\to$$ r

$$\equiv$$ $$\sim$$ (p $$\wedge$$ q $$\wedge$$ r) $$\vee$$ r

$$\equiv$$ ($$\sim$$ p) $$\vee$$ ($$\sim$$ q) $$\vee$$ ($$\sim$$ r) $$\vee$$ r

$$\Rightarrow$$ tautology

</details>

---

### Q53. (JEE MAIN 2021 · easy)

Consider the two statements :

(S1) : (p $$\to$$ q) $$ \vee $$ ($$ \sim $$ q $$\to$$ p) is a tautology .

(S2) : (p $$ \wedge $$ $$ \sim $$ q) $$ \wedge $$ ($$\sim$$ p $$\wedge$$ q) is a fallacy.

Then :

A. only (S1) is true.
B. both (S1) and (S2) are false.
C. both (S1) and (S2) are true.
D. only (S2) is true.

**Answer:** C

<details><summary>Solution</summary>

S_{1} : ($$\sim$$ p $$ \vee $$ q) $$ \vee $$ (q $$ \vee $$ p) = (q $$ \vee $$ $$\sim$$ p) $$ \vee $$ (q $$ \vee $$ p)

S_{1} = q $$ \vee $$ ($$\sim$$ p $$ \vee $$ p) = qvt = t = tautology

S_{2} : (p $$ \wedge $$ $$\sim$$ q) $$ \wedge $$ ($$\sim$$ p $$\vee$$ q) = (p $$ \wedge $$ $$\sim$$ q) $$ \wedge $$ $$\sim$$ (p $$ \wedge $$ $$\sim$$ q) = C = fallacy

</details>

---

### Q54. (JEE MAIN 2021 · medium)

If the truth value of the Boolean expression $$\left( {\left( {p \vee q} \right) \wedge \left( {q \to r} \right) \wedge \left( { \sim r} \right)} \right) \to \left( {p \wedge q} \right)$$ is false, then the truth values of the statements p, q, r respectively can be :

A. T F T
B. F  F T
C. T F F
D. F T F

**Answer:** C

<details><summary>Solution</summary>

p
    q
    r
    $$\underbrace {p \vee q}_a$$
    $$\underbrace {q \to r}_b$$
    $${a \wedge b}$$
    $${ \sim r}$$
    $$\underbrace {a \wedge b \wedge ( \sim r)}_c$$
    $$\underbrace {p \wedge q}_d$$
    $$c \to d$$
  

  
    T
    F
    T
    T
    T
    T
    F
    F
    F
    T
  
  
    F
    F
    T
    F
    T
    F
    F
    F
    F
    T
  
  
    T
    F
    F
    T
    T
    T
    T
    T
    F
    F
  
  
    F
    T
    F
    T
    F
    F
    T
    F
    F
    T

</details>

---

### Q55. (JEE MAIN 2021 · easy)

Which of the following is the negation of the statement "for all M > 0, there exists x$$\in$$S such that x $$\ge$$ M" ?

A. there exists M > 0, such that x < M for all x$$\in$$S
B. there exists M > 0, there exists x$$\in$$S such that x $$\ge$$ M
C. there exists M > 0, there exists x$$\in$$S such that x < M
D. there exists M > 0, such that x $$\ge$$ M for all x$$\in$$S

**Answer:** A

<details><summary>Solution</summary>

P : for all M > 0, there exists x$$\in$$S such that x $$\ge$$ M.

$$ \sim $$ P : there exists M > 0, for all x$$\in$$S

Such that x < M

Negation of 'there exists' is 'for all'.

</details>

---

### Q56. (JEE MAIN 2021 · easy)

The compound statement $$(P \vee Q) \wedge ( \sim P) \Rightarrow Q$$ is equivalent to :

A. $$P \vee Q$$
B. $$P \wedge  \sim Q$$
C. $$ \sim (P \Rightarrow Q)$$
D. $$ \sim (P \Rightarrow Q) \Leftrightarrow P \wedge  \sim Q$$

**Answer:** D

<details><summary>Solution</summary>

Using Truth Table :

 ![](https://imagex.cdn.examgoal.net/1ks25jko2/e97fad3e-ea2f-4ab8-b7de-b0df54e998c9/2235f420-f7b3-11eb-b37d-c3b778e1195d/file-1ks25jko3.jpeg)

</details>

---

### Q57. (JEE MAIN 2021 · easy)

Consider the statement "The match will be played only if the weather is good and ground is not wet". Select the correct negation from the following :

A. The match will not be played and weather is not good and ground is wet.
B. If the match will not be played, then either weather is not good or ground is wet.
C. The match will be played and weather is not good or ground is wet.
D. The match will not be played or weather is good and ground is not wet.

**Answer:** C

<details><summary>Solution</summary>

p : weather is good

q : ground is not wet

$$\sim$$ (p $$ \wedge $$ q) $$ \equiv $$ $$\sim$$ p $$ \vee $$ $$\sim$$ q

$$\equiv$$ weather is not good or ground is wet

</details>

---

### Q58. (JEE MAIN 2021 · medium)

The Boolean expression $$(p \Rightarrow q) \wedge (q \Rightarrow  \sim p)$$ is equivalent to :

A. $$ \sim $$ q
B. q
C. p
D. $$ \sim $$ p

**Answer:** D

<details><summary>Solution</summary>

$$(p \to q) \wedge (q \to  \sim p)$$

$$ \equiv ( \sim p \vee q) \wedge ( \sim q \vee  \sim p)\{ p \to q \equiv  \sim p \vee q\} $$

$$ \equiv ( \sim p \vee q) \wedge ( \sim p \vee q)$$ {commutative property}

$$ \equiv  \sim p \vee (q \wedge  \sim q)$$ {distributive property}

$$ \equiv  \sim p$$

</details>

---

### Q59. (JEE MAIN 2021 · medium)

Which of the following Boolean expressions is not a tautology?

A. (p $$\Rightarrow$$ q) $$ \vee $$ ($$ \sim $$ q $$\Rightarrow$$ p)
B. (q $$\Rightarrow$$ p) $$ \vee $$ ($$ \sim $$ q $$\Rightarrow$$ p)
C. (p $$\Rightarrow$$ $$ \sim $$ q) $$ \vee $$ ($$ \sim $$ q $$\Rightarrow$$ p)
D. ($$ \sim $$ p $$\Rightarrow$$ q) $$ \vee $$ ($$\sim$$ q $$\Rightarrow$$ p)

**Answer:** D

<details><summary>Solution</summary>

(1) (p $$\to$$ q) $$\vee$$ ($$\sim$$ q $$\to$$ p)

= ($$\sim$$ p $$\vee$$ q) $$\vee$$ (q $$\vee$$ p)

= ($$\sim$$ p $$\vee$$ p) $$\vee$$ q

= t $$\vee$$ q = t

(2) (q $$\to$$ p) $$\vee$$ ($$\sim$$ q $$\to$$ p)

= ($$\sim$$ q $$\vee$$ p) $$\vee$$ (q $$\vee$$ p)

= ($$\sim$$ q $$\vee$$ q) $$\vee$$ p

= t $$\vee$$ p = t

(3) (p $$\to$$ $$\sim$$ q) $$\vee$$ ($$\sim$$ q $$\to$$ p)

= ($$\sim$$ p $$\vee$$ $$\sim$$ p) $$\vee$$ (q $$\vee$$ p)

= ($$\sim$$ p $$\vee$$ p) $$\vee$$ ($$\sim$$ q $$\vee$$ q)

= t $$\vee$$ t = t

(4) ($$\sim$$ q $$\to$$ q) $$\vee$$ ($$\sim$$ q $$\to$$ p)

= (p $$\vee$$ q) $$\vee$$ (q $$\vee$$ p)

= (p $$\vee$$ p) $$\vee$$ (q $$\vee$$ p)

= p $$\vee$$ q

Which is not a tautology.

</details>

---

### Q60. (JEE MAIN 2021 · easy)

Consider the following three statements :

(A) If 3 + 3 = 7 then 4 + 3 = 8

(B) If 5 + 3 = 8 then earth is flat.

(C) If both (A) and (B) are true then 5 + 6 = 17.

Then, which of the following statements is correct?

A. (A) is false, but (B) and (C) re true
B. (A) and (C) are true while (B) is false
C. (A) is true while (B) and (C) are false
D. (A) and (B) are false while (C) is true

**Answer:** B

<details><summary>Solution</summary>

Truth Table 

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-baqh{text-align:center;vertical-align:top}

  
    P
    q
    P$$ \to $$q
  

  
    T
    T
    T
  
  
    T
    F
    F
  
  
    F
    T
    T
  
  
    F
    F
    T

</details>

---

### Q61. (JEE MAIN 2021 · easy)

The Boolean expression $$(p \wedge  \sim q) \Rightarrow (q \vee  \sim p)$$ is equivalent to :

A. $$q \Rightarrow p$$
B. $$p \Rightarrow q$$
C. $$ \sim q \Rightarrow p$$
D. $$p \Rightarrow \, \sim q$$

**Answer:** B

<details><summary>Solution</summary>

p
    q
    $$ \sim p$$
    $$ \sim q$$
    $$p \wedge  \sim q$$
    $$q \vee  \sim p$$
    $$(p \wedge  \sim q) \Rightarrow (q \vee  \sim p)$$
    $$p \Rightarrow q$$
  

  
    T
    F
    F
    T
    T
    F
    F
    F
  
  
    F
    T
    T
    F
    F
    T
    T
    T
  
  
    T
    T
    F
    F
    F
    T
    T
    T
  
  
    F
    F
    T
    T
    F
    T
    T
    T
  

$$\therefore$$ $$(p \wedge  \sim q) \Rightarrow (q \vee  \sim p)$$

$$ \equiv p \Rightarrow q$$

So, option (2) is correct

</details>

---

### Q62. (JEE MAIN 2021 · medium)

If P and Q are two statements, then which of the following compound statement is a tautology?

A. ((P $$ \Rightarrow $$ Q) $$ \wedge $$ $$ \sim $$ Q) $$ \Rightarrow $$ (P $$ \wedge $$ Q)
B. ((P $$ \Rightarrow $$ Q) $$ \wedge $$ $$ \sim $$ Q) $$ \Rightarrow $$ Q
C. ((P $$ \Rightarrow $$ Q) $$ \wedge $$ $$ \sim $$ Q) $$ \Rightarrow $$ P
D. ((P $$ \Rightarrow $$ Q) $$ \wedge $$ $$ \sim $$ Q) $$ \Rightarrow $$ $$ \sim $$ P

**Answer:** D

<details><summary>Solution</summary>

LHS of all the options are same i.e.

$$((P \to Q) \wedge  \sim Q)$$

$$ \equiv ( \sim P \vee Q) \wedge  \sim Q$$

$$ \equiv ( \sim P \wedge  \sim Q) \vee (Q \wedge  \sim Q)$$

$$ \equiv  \sim P \wedge  \sim Q$$

(A) $$( \sim P \wedge  \sim Q) \to Q$$

$$ \equiv  \sim ( \sim P \wedge  \sim Q) \vee Q$$

$$ \equiv (P \vee Q) \vee Q \ne $$ Tautology

(B) $$( \sim P \wedge  \sim Q) \to P$$

$$ \equiv  \sim ( \sim P \wedge  \sim Q) \vee  \sim P$$

$$ \equiv (P \vee Q) \vee  \sim P$$

![](https://app-content.cdn.examgoal.net/image/1l3b0mtai/207863b7-e6a3-4fcf-9b41-05c186319670/5daac9b0-d659-11ec-9a06-bd4ec5b93eb4/file-1l3b0mtaj.png)

(C) $$( \sim P \wedge  \sim Q) \to P$$

$$ \equiv (P \wedge Q) \wedge P \ne $$ Tautology

(D) $$( \sim P \wedge  \sim Q) \to (P \vee Q)$$

$$ \equiv (P \wedge Q) \wedge (P \vee Q) \ne $$ Tautology

</details>

---

### Q63. (JEE MAIN 2021 · medium)

If the Boolean expression $$(p \wedge q) \odot (p \otimes q)$$ is a tautology, then $$ \odot $$ and $$ \otimes $$ are respectively given by :

A. $$ \vee , \to $$
B. $$ \to $$, $$ \to $$
C. $$ \wedge $$, $$ \vee $$
D. $$ \wedge $$, $$ \to $$

**Answer:** B

<details><summary>Solution</summary>

$$(p \wedge q)\, \to \,(p \to q)$$

$$(p \wedge q)\, \to \,( \sim p \vee q)$$

$$( \sim p \vee  \sim q)\, \vee ( \sim p \vee q)$$

$$ \sim p \vee ( \sim q \vee q) \Rightarrow $$ Tautology

$$ \Rightarrow  \odot  \Rightarrow  \to $$

$$ \otimes  \Rightarrow  \to $$

</details>

---

### Q64. (JEE MAIN 2021 · medium)

If the Boolean expression (p $$ \Rightarrow $$ q) $$ \Leftrightarrow $$ (q * ($$ \sim $$p) is a tautology, then the boolean expression (p * ($$ \sim $$q)) is equivalent to :

A. q $$ \Rightarrow $$ p
B. p $$ \Rightarrow $$ q
C. p $$ \Rightarrow $$ $$ \sim $$ q
D. $$ \sim $$q $$ \Rightarrow $$ p

**Answer:** A

<details><summary>Solution</summary>

The Boolean expression

$(p \Rightarrow q) \Leftrightarrow\left(q^*(\sim p)\right)$ is a tautology.

Making the truth table for this

.tg  {border-collapse:collapse;border-spacing:0;width:100%}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-c3ow{border-color:inherit;text-align:center;vertical-align:top}

  
    p
    q
    $p \rightarrow q$
    $q^* \sim p$
    $\sim q$
    $-q \wedge p$
    $\sim(\sim {q} \wedge p)$
  

  
    $\mathrm{T}$
    $\mathrm{T}$
    $\mathrm{T}$
    $\mathrm{T}$
    $\mathrm{F}$
    $\mathrm{F}$
    $\mathrm{T}$
  
  
    T
    F
    F
    F
    T
    T
    F
  
  
    F
    T
    T
    T
    F
    F
    T
  
  
    F
    F
    T
    T
    T
    F
    T
  

$\therefore \quad \sim(\sim q \wedge p)=q \vee \sim p=\sim p \vee q$

$\therefore{ }^*$ is equivalent to $v$.

So, $\quad p^* \sim q=p \vee \sim q=\sim q \vee p$

$=q \Rightarrow p$

</details>

---

### Q65. (JEE MAIN 2021 · easy)

Which of the following Boolean expression is a tautology?

A. (p $$ \wedge $$ q) $$ \vee $$ (p $$ \to $$ q)
B. (p $$ \wedge $$ q) $$ \vee $$ (p $$\vee$$ q)
C. (p $$ \wedge $$ q) $$ \to $$ (p $$ \to $$ q)
D. (p $$ \wedge $$ q) $$ \wedge $$ (p $$ \to $$ q)

**Answer:** C

<details><summary>Solution</summary>

$$\matrix{
   p & q & {p \wedge q} & {p \vee q} & {p \to q} & {(p \wedge q) \to (p \to q)}  \cr 
   T & T & T & T & T & T  \cr 
   F & T & F & T & T & T  \cr 
   T & F & F & T & F & T  \cr 
   F & F & F & F & T & T  \cr 

 } $$

</details>

---

### Q66. (JEE MAIN 2021 · medium)

Let F_{1}(A, B, C) = (A $$ \wedge $$ $$ \sim $$ B) $$ \vee $$ [$$\sim$$C $$\wedge$$ (A $$\vee$$ B)] $$\vee$$ $$\sim$$ A and 
F_{2}(A, B) = (A $$\vee$$ B) $$\vee$$ (B $$ \to $$ $$\sim$$A) be two logical expressions. Then :

A. Both F_{1} and F_{2} are not tautologies
B. F_{1} and F_{2} both are tautologies
C. F_{1} is not a tautology but F_{2} is a tautology
D. F_{1} is a tautology but F_{2} is not a tautology

**Answer:** C

<details><summary>Solution</summary>

Truth table for F_{1} :

 ![](https://imagex.cdn.examgoal.net/1km1x70d0/8340dcfe-e562-4bab-b135-f966bf0fa965/2f81f540-80c9-11eb-87d5-bb923adfd561/file-1km1x70d1-1940w.jpeg)
$$ \therefore $$ F_{1} is not a tautology.

Truth table for F_{2} :

 ![](https://imagex.cdn.examgoal.net/1km1xjcid/64362bbf-853a-413f-aded-ffb6e5efb47d/869a2450-80ca-11eb-87d5-bb923adfd561/file-1km1xjcie-1940w.jpeg)

 $$ \therefore $$ F_{2} is a tautology.

</details>

---

### Q67. (JEE MAIN 2021 · easy)

The contrapositive of the statement "If you will work, you will earn money" is :

A. If you will not earn money, you will not work
B. If you will earn money, you will work
C. You will earn money, if you will not work
D. To earn money, you need to work

**Answer:** A

<details><summary>Solution</summary>

Contrapositive of p $$ \to $$ q is ~q $$ \to $$ ~p

p : you will work

q : you will earn money

~q : you will not earn money

~p : you will not work

$$ \therefore $$ ~q $$ \to $$ ~p : If you will not earn money, you will not work

</details>

---

### Q68. (JEE MAIN 2021 · easy)

The statement A $$ \to $$ (B $$ \to $$ A) is equivalent to :

A. A $$ \to $$ (A $$\mathrel{\mathop{\kern0pt\longleftrightarrow}
\limits_{}} $$ B)
B. A $$ \to $$ (A $$ \vee $$ B)
C. A $$ \to $$ (A $$ \wedge $$ B)
D. A $$ \to $$ (A $$ \to $$ B)

**Answer:** B

<details><summary>Solution</summary>

$$A \to (B \to A)$$

$$ \Rightarrow A \to ( \sim B \vee A)$$

$$ \Rightarrow \, \sim A \vee ( \sim B \vee A)$$

$$ \Rightarrow \, \sim B \vee ( \sim A \vee A)$$

$$ \Rightarrow \, \sim B \vee t$$

= t (tantology)

From options :

(B) $$A \to (A \vee B)$$

$$ \Rightarrow \, \sim A \vee (A \vee B)$$

$$ \Rightarrow ( \sim A \vee A) \vee B$$

$$ \Rightarrow t \vee B$$

$$ \Rightarrow t$$

</details>

---

### Q69. (JEE MAIN 2021 · easy)

The negation of the statement 

$$ \sim p \wedge (p \vee q)$$ is :

A. $$p \vee  \sim q$$
B. $$ \sim p \vee q$$
C. $$ \sim p \wedge q$$
D. $$p \wedge  \sim q$$

**Answer:** A

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1krh70sq6/bc7e722e-a27a-4fda-a205-bcc8c7ef5d39/74aeeff0-ec2c-11eb-a11d-51ef7b2852da/file-1krh70sq7.png)

$$ \therefore $$ $$ \sim $$ p $$ \wedge $$ (p $$ \vee $$ q) $$ \equiv $$ p $$ \vee $$ $$ \sim $$ q

</details>

---

### Q70. (JEE MAIN 2021 · medium)

For the statements p and q, consider the following compound statements :

(a) $$( \sim q \wedge (p \to q)) \to  \sim p$$

(b) $$((p \vee q) \wedge  \sim p) \to q$$

Then which of the following statements is correct?

A. (b) is a tautology but not (a).
B. (a) and (b) both are not tautologies.
C. (a) and (b) both are tautologies.
D. (a) is a tautology but not (b).

**Answer:** C

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1krh6367i/8c7a10eb-c8c1-4008-b798-a63113def03a/cd962bf0-ec28-11eb-ac03-4d74161d9b3d/file-1krh6367j.png)

(b) is tautologies

$$ \therefore $$ a & b are both tautologies.

</details>

---

### Q71. (JEE MAIN 2021 · easy)

The statement among the following that is a tautology is :

A. $$B \to \left[ {A \wedge \left( {A \to B} \right)} \right]$$
B. $$\left[ {A \wedge \left( {A \to B} \right)} \right] \to B$$
C. $$\left[ {A \wedge \left( {A \vee B} \right)} \right]$$
D. $$\left[ {A \vee \left( {A \wedge B} \right)} \right]$$

**Answer:** B

<details><summary>Solution</summary>

Given, $$\left[ {A \wedge \left( {A \to B} \right)} \right] \to B$$

= $$A \wedge \left( { \sim A \vee B} \right) \to B$$

= $$\left[ {\left( {A \wedge  \sim A} \right) \vee \left( {A \wedge B} \right)} \right] \to B$$

= $$\left( {A \wedge B} \right) \to B$$

= $${ \sim A \vee  \sim B \vee B}$$

= t

Hence, $$\left[ {A \wedge \left( {A \to B} \right)} \right] \to B$$ is a tautology.

</details>

---

### Q72. (JEE MAIN 2020 · easy)

Consider the statement : 
‘‘For an integer n, if n^{3} – 1 is even, then n is odd.’’
 The contrapositive statement of this statement is :

A. For an integer n, if n is even, then n^{3} – 1 is even.
B. For an integer n, if n^{3} – 1 is not even, then n is not odd.
C. For an integer n, if n is odd, then n^{3} – 1 is even.
D. For an integer n, if n is even, then n^{3} – 1 is odd.

**Answer:** D

<details><summary>Solution</summary>

Let,
p : n^{3}–1 is even, 

q : n is odd

Contrapositive of p $$ \to $$ q = $$ \sim $$q $$ \to $$ $$ \sim $$p

$$ \Rightarrow $$ If n is not odd then n^{3} – 1 is not even.

$$ \Rightarrow $$ For an integer n, if n is even, then n^{3} – 1 is odd.

</details>

---

### Q73. (JEE MAIN 2020 · easy)

The negation of the Boolean expression p $$ \vee $$ (~p $$ \wedge $$ q) is equivalent to :

A. $$p \wedge  \sim q$$
B. $$ \sim $$$$p \vee \sim q$$
C. $$ \sim p \wedge q$$
D. $$ \sim p \wedge  \sim q$$

**Answer:** D

<details><summary>Solution</summary>

p $$ \vee $$ (~p $$ \wedge $$ q)

= (p $$ \vee $$ ~p) $$ \wedge $$ (p $$ \vee $$ q)

= (T) $$ \wedge $$ (p $$ \vee $$ q)

= (p $$ \vee $$ q)

Now negation of (p $$ \vee $$ q) is

$$ \sim $$(p $$ \vee $$ q) = $$ \sim p \wedge  \sim q$$

</details>

---

### Q74. (JEE MAIN 2020 · easy)

The statement

$$\left( {p \to \left( {q \to p} \right)} \right) \to \left( {p \to \left( {p \vee q} \right)} \right)$$ is :

A. a tautology
B. a contradiction
C. equivalent to (p $$ \vee $$ q) $$ \wedge $$ ($$ \sim $$ p)
D. equivalent to (p $$ \wedge $$ q) $$ \vee $$ ($$ \sim $$ q)

**Answer:** A

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/jgy2xukh0imuzm/97072154-57c2-4168-a57a-5acafc65045b/61d2b420-1d06-11eb-8293-3b6cc591631c/file-jgy2xukh0imuzn-320w.png)

So it is tautology.

</details>

---

### Q75. (JEE MAIN 2020 · easy)

The negation of the Boolean expression x $$ \leftrightarrow $$  ~ y is equivalent to :

A. $$\left( {x \wedge y} \right) \vee \left( { \sim x \wedge  \sim y} \right)$$
B. $$\left( { \sim x \wedge y} \right) \vee \left( { \sim x \wedge  \sim y} \right)$$
C. $$\left( {x \wedge y} \right) \wedge \left( { \sim x \vee  \sim y} \right)$$
D. $$\left( {x \wedge  \sim y} \right) \vee \left( { \sim x \wedge y} \right)$$

**Answer:** A

<details><summary>Solution</summary>

We know, p $$ \leftrightarrow $$  q $$ \equiv $$ $$\left( {p \to q} \right) \wedge \left( {q \to p} \right)$$

$$ \therefore $$ x $$ \leftrightarrow $$  ~ y $$ \equiv $$ $$\left( {x \to  \sim y} \right) \wedge \left( { \sim y \to x} \right)$$

[ Also $$p \to q \equiv  \sim p \vee q$$ ]

$$ \Rightarrow $$ x $$ \leftrightarrow $$  ~ y $$ \equiv $$ $$\left( { \sim x \vee  \sim y} \right) \wedge \left( {y \vee x} \right)$$

$$ \therefore $$ $$ \sim \left( {x \leftrightarrow  \sim y} \right) \equiv \left( {x \wedge y} \right) \vee \left( { \sim y \wedge  \sim x} \right)$$

</details>

---

### Q76. (JEE MAIN 2020 · easy)

Contrapositive of the statement :

‘If a function f is differentiable at a, then it is also continuous at a’, is:

A. If a function f is continuous at a, then it is not differentiable at a.
B. If a function f is not continuous at a, then it is differentiable at a.
C. If a function f is not continuous at a, then it is not differentiable at a.
D. If a function f is continuous at a, then it is differentiable at a.

**Answer:** C

<details><summary>Solution</summary>

p = function is differentiable at a

q = function is continuous at a

Contrapositive of statements p $$ \to $$ q is

$$ \sim $$q $$ \to $$ $$ \sim $$p

$$ \therefore $$ Contrapositive statement is :

 If a function f is not continuous at a, then it is not differentiable at a.

</details>

---

### Q77. (JEE MAIN 2020 · easy)

Given the following two statements:

$$\left( {{S_1}} \right):\left( {q \vee p} \right) \to \left( {p \leftrightarrow  \sim q} \right)$$ is a tautology

$$\left( {{S_2}} \right):  \,\,\sim q \wedge \left( { \sim p \leftrightarrow q} \right)$$  is a fallacy. Then:

A. both (S_{1}) and (S_{2}) are not correct
B. only (S_{1}) is correct
C. only (S_{2}) is correct
D. both (S_{1}) and (S_{2}) are correct

**Answer:** A

<details><summary>Solution</summary>

**Truth table for S_{1} :

**
.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-baqh{text-align:center;vertical-align:top}
.tg .tg-amwm{font-weight:bold;text-align:center;vertical-align:top}

  
    p
    q
    ~q
    $${q \vee p}$$
    $${p \leftrightarrow  \sim q}$$
    $$\left( {q \vee p} \right) \to \left( {p \leftrightarrow  \sim q} \right)$$
  

  
    T
    T
    F
    T
    F
    F
  
  
    T
    F
    T
    T
    T
    T
  
  
    F
    T
    F
    T
    T
    T
  
  
    F
    F
    T
    F
    F
    T
  

$$ \therefore $$ S_{1}
 is not correct.

**Truth table for S_{2} :**

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-baqh{text-align:center;vertical-align:top}
.tg .tg-amwm{font-weight:bold;text-align:center;vertical-align:top}

  
    p
    q
    ~q
    ~p
    $${ \sim p \leftrightarrow q}$$
    $$ \sim q \wedge \left( { \sim p \leftrightarrow q} \right)$$
  

  
    T
    T
    F
    F
    F
    F
  
  
    T
    F
    T
    F
    T
    T
  
  
    F
    T
    F
    T
    T
    F
  
  
    F
    F
    T
    T
    F
    F
  

$$ \therefore $$ S_{2}
 is also not correct.

</details>

---

### Q78. (JEE MAIN 2020 · medium)

Let p, q, r be three statements such that the
truth value of 
(p $$ \wedge $$ q) $$ \to $$ ($$ \sim $$q $$ \vee $$ r) is F. Then the
truth values of p, q, r are respectively :

A. T, F, T
B. F, T, F
C. T, T, T
D. T, T, F

**Answer:** D

<details><summary>Solution</summary>

Given, (p $$ \wedge $$ q) $$ \to $$ ($$ \sim $$q $$ \vee $$ r) is false.

This statement is false when

p $$ \wedge $$ q = T

and ($$ \sim $$q $$ \vee $$ r) = F

Now, p $$ \wedge $$ q = T when

both p and q are True.

As q = T

$$ \therefore $$ $$ \sim $$q = F

Now, ($$ \sim $$q $$ \vee $$ r) = F when

r = F as $$ \sim $$q is already false.

$$ \therefore $$ p = T

q = T

r = F

</details>

---

### Q79. (JEE MAIN 2020 · easy)

The proposition p
$$ \to $$ ~ (p
$$ \wedge $$ ~q) is equivalent
to :

A. ($$ \sim $$p) $$ \vee $$ q
B. q
C. ($$ \sim $$p) $$ \wedge $$ q
D. ($$ \sim $$p) $$ \vee $$ ($$ \sim $$q)

**Answer:** A

<details><summary>Solution</summary>

$$p \to \, \sim (p \wedge  \sim q)$$

$$ \equiv p \to ( \sim p \vee q)$$

$$ \equiv \, \sim p \vee ( \sim p \vee q)$$

$$ \equiv \, \sim p \vee q$$

</details>

---

### Q80. (JEE MAIN 2020 · easy)

Which of the following is a tautology ?

A. $$\left( { \sim p} \right) \wedge \left( {p \vee q} \right) \to q$$
B. $$\left( {q \to p} \right) \vee  \sim \left( {p \to q} \right)$$
C. $$\left( {p \to q} \right) \wedge \left( {q \to p} \right)$$
D. $$\left( { \sim q} \right) \vee \left( {p \wedge q} \right) \to q$$

**Answer:** A

<details><summary>Solution</summary>

~ p $$ \wedge $$ (p $$ \vee $$ q) $$ \to $$ q

$$ \equiv $$ (~ p $$ \wedge $$ p) $$ \vee $$ (~ p $$ \wedge $$ q) $$ \to $$ q

$$ \equiv $$ C $$ \vee $$ (~ p $$ \wedge $$ q) $$ \to $$ q    [C = contradiction]

$$ \equiv $$ (~ p $$ \wedge $$ q) $$ \to $$ q

$$ \equiv $$ ~ (~ p $$ \wedge $$ q) $$ \vee $$ q

$$ \equiv $$ (p $$ \vee $$ ~ q) $$ \vee $$ q

$$ \equiv $$ (p $$ \vee $$ q) $$ \vee $$ (~ q $$ \vee $$ q)

$$ \equiv $$ (p $$ \vee$$ q) $$ \vee $$ t

so ~ p $$ \wedge $$ (p $$ \vee $$ q) $$ \to $$ q is a tautology

</details>

---

### Q81. (JEE MAIN 2020 · easy)

The contrapositive of the statement 
"If I reach the
station in time, then I will catch the train" is :

A. If I will catch the train, then I reach the station
in time.
B. If I do not reach the station in time, then I will
not catch the train.
C. If I will not catch the train, then I do not reach
the station in time.
D. If I do not reach the station in time, then I will
catch the train.

**Answer:** C

<details><summary>Solution</summary>

Let p denotes statement

p : I reach the station in time.

q : I will catch the train.

Contrapositive of p $$ \to $$ q
is $$ \sim $$q $$ \to $$ $$ \sim $$p

$$ \sim $$q $$ \to $$ $$ \sim $$p :  If I will not catch the train, then I do not reach the station in time.

</details>

---

### Q82. (JEE MAIN 2020 · easy)

If p $$ \to $$ (p $$ \wedge $$ ~q) is false, then the truth values
of p and q are respectively :

A. T, T
B. T, F
C. F, T
D. F, F

**Answer:** A

<details><summary>Solution</summary>

p $$ \to $$ (p $$ \wedge $$ ~q) will be false only when p is true and (p $$ \wedge $$ ~q) is false.

So, p = T, q = T

</details>

---

### Q83. (JEE MAIN 2020 · easy)

Negation of the statement :

$$\sqrt 5 $$ is an integer or 5 is an irrational is :

A. $$\sqrt 5 $$ is not an integer and 5 is not irrational.
B. $$\sqrt 5 $$ is irrational or 5 is an integer.
C. $$\sqrt 5 $$ is an integer and 5 is irrational.
D. $$\sqrt 5 $$ is not an integer or 5 is not irrational.

**Answer:** A

<details><summary>Solution</summary>

p = $$\sqrt 5 $$ is an integer.

q : 5 is irrational

$$ \sim $$$$\left( {p \vee q} \right)$$ $$ \equiv $$ $$ \sim $$p $$ \wedge $$ $$ \sim $$q

= $$\sqrt 5 $$ is not an integer and 5 is not irrational.

</details>

---

### Q84. (JEE MAIN 2020 · easy)

Which of the following statements is a tautology?

A. ~(p $$ \wedge $$ ~q) $$ \to $$ p $$ \vee $$ q
B. ~(p $$ \vee $$ ~q) $$ \to $$ p $$ \vee $$ q
C. ~(p $$ \vee $$ ~q) $$ \to $$ p $$ \wedge $$ q
D. p $$ \vee $$ (~q) $$ \to $$ p $$ \wedge $$ q

**Answer:** B

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/7kd4dk73s5ucz/79eb6d80-23bd-44cb-8b49-61ff1d475fa4/d4085430-58d7-11ea-b62d-51ccc5d4afb6/file-7kd4dk73s5ud0-500w.jpg)

</details>

---

### Q85. (JEE MAIN 2020 · easy)

Which one of the following is a tautology?

A. P $$ \wedge $$ (P $$ \vee $$ Q)
B. P $$ \vee $$ (P $$ \wedge $$ Q)
C. Q $$ \to $$ (P $$ \wedge $$ (P $$ \to $$ Q))
D. (P $$ \wedge $$ (P $$ \to $$ Q)) $$ \to $$ Q

**Answer:** D

<details><summary>Solution</summary>

**Option A :**

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{font-family:Arial, sans-serif;font-size:14px;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:black;}
.tg th{font-family:Arial, sans-serif;font-size:14px;font-weight:normal;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:black;}
.tg .tg-baqh{text-align:center;vertical-align:top}
.tg .tg-wa1i{font-weight:bold;text-align:center;vertical-align:middle}
.tg .tg-amwm{font-weight:bold;text-align:center;vertical-align:top}

  
    P
    Q
    P $$ \vee $$ Q
    P $$ \wedge $$ (P $$ \vee $$ Q)
  
  
    T
    T
    T
    T
  
  
    T
    F
    T
    T
  
  
    F
    T
    T
    F
  
  
    F
    F
    F
    F
  

**Option B :**

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{font-family:Arial, sans-serif;font-size:14px;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:black;}
.tg th{font-family:Arial, sans-serif;font-size:14px;font-weight:normal;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:black;}
.tg .tg-baqh{text-align:center;vertical-align:top}
.tg .tg-wa1i{font-weight:bold;text-align:center;vertical-align:middle}
.tg .tg-amwm{font-weight:bold;text-align:center;vertical-align:top}

  
    P
    Q
    P $$ \wedge $$ Q
    P $$ \vee $$ (P $$ \wedge $$ Q)
  
  
    T
    T
    T
    T
  
  
    T
    F
    F
    T
  
  
    F
    T
    F
    F
  
  
    F
    F
    F
    F
  

**Option C :**

Q $$ \to $$ (P $$ \wedge $$ (P $$ \to $$ Q))

$$ \equiv $$ ~ Q $$ \vee $$ (P $$ \wedge $$ (P $$ \to $$ Q))

$$ \equiv $$ ~ Q $$ \vee $$ (P $$ \wedge $$ (~P $$ \vee $$ Q))

$$ \equiv $$ ~ Q $$ \vee $$ (P $$ \wedge $$ ~P) $$ \vee $$ (P $$ \wedge $$ Q))

$$ \equiv $$ ~ Q $$ \vee $$ (ƒ $$ \vee $$ (P $$ \wedge $$ Q))

$$ \equiv $$ ~ Q $$ \vee $$ (P $$ \wedge$$ Q)

$$ \equiv $$ (~Q $$ \vee $$ P) $$ \wedge $$ (~Q $$ \vee $$ Q)

$$ \equiv $$ (~ Q $$ \vee $$ P) $$ \wedge $$ t

$$ \equiv $$ ~ Q $$ \vee $$ P

**Option D :**

(P $$ \wedge $$ (P $$ \to $$ Q)) $$ \to $$ Q

$$ \equiv $$  (P $$ \wedge $$ (~P $$ \vee $$ Q)) $$ \to $$ Q

$$ \equiv $$ ((P $$ \wedge $$ ~P) $$ \vee $$ (P $$ \wedge $$ Q)) $$ \to $$ Q

$$ \equiv $$ (ƒ $$ \vee $$ (P $$ \wedge $$ Q)) $$ \to $$ Q

$$ \equiv $$ P $$ \wedge $$ Q $$ \to $$ Q

$$ \equiv $$ ~ (P $$ \wedge $$ Q) $$ \vee $$ Q

$$ \equiv $$ (~ P) $$ \vee $$ (~Q) $$ \vee $$ Q

$$ \equiv $$ (~ P) $$ \vee $$ t

$$ \equiv $$ t

</details>

---

### Q86. (JEE MAIN 2020 · easy)

Let A, B, C and D be four non-empty sets. The contrapositive statement of "If A $$ \subseteq $$ B and B $$ \subseteq $$ D,
then A $$ \subseteq $$ C" is :

A. If A ⊈ C, then A ⊈ B or B ⊈ D
B. If A ⊈ C, then A ⊈ B and B $$ \subseteq $$ D
C. If A $$ \subseteq $$ C, then B $$ \subset $$ A or D $$ \subset $$ B
D. If A ⊈ C, then A $$ \subseteq $$ B and B $$ \subseteq $$ D

**Answer:** A

<details><summary>Solution</summary>

Contrapositive of p $$ \to $$ q is ~q $$ \to $$ ~p

If A $$ \subseteq $$ B and B $$ \subseteq $$ D,
then A $$ \subseteq $$ C means

(A $$ \subseteq $$ B) $$ \wedge $$ (B $$ \subseteq $$ D) $$ \to $$ (A $$ \subseteq $$ C)

Contrapositive is

$$ \sim $$(A $$ \subseteq $$ C) $$ \to $$ $$ \sim $$(A $$ \subseteq $$ B) $$ \vee $$ $$ \sim $$(B $$ \subseteq $$ D)

$$ \Rightarrow $$ A ⊈ C $$ \to $$ (A ⊈ B) $$ \vee $$ (B ⊈ D)

</details>

---

### Q87. (JEE MAIN 2020 · easy)

The logical statement (p $$ \Rightarrow $$ q) $$\Lambda $$ ( q $$ \Rightarrow $$ ~p) is equivalent to :

A. q
B. $$ \sim $$p
C. p
D. $$ \sim $$q

**Answer:** B

<details><summary>Solution</summary>

(p $$ \Rightarrow $$ q) $$\Lambda $$ ( q $$ \Rightarrow $$ ~p)

$$ \equiv $$ $$\left( { \sim p \vee q} \right) \wedge \left( { \sim q \vee  \sim p} \right)$$

$$ \equiv $$ $$ \sim p \vee \left( {q \wedge  \sim q} \right)$$

$$ \equiv $$ $$ \sim $$p

As $${q \wedge  \sim q}$$ is a fallacy.

</details>

---

### Q88. (JEE MAIN 2019 · easy)

The Boolean expression ~(p $$ \Rightarrow $$ (~q)) is equivalent to :

A. p $$ \wedge $$ q
B. q $$ \Rightarrow $$ ~p
C. p $$ \vee $$ q
D. (~p) $$ \Rightarrow $$ q

**Answer:** A

<details><summary>Solution</summary>

$$ \sim \left( {p \to  \sim q} \right) \Rightarrow  \sim \left( { \sim p \vee  \sim q} \right) \Rightarrow p \wedge q$$

</details>

---

### Q89. (JEE MAIN 2019 · easy)

If the truth value of the statement p $$ \to $$ (~q $$ \vee $$ r) is false (F), then the truth values of the statements p, q, r are
respectively :

A. T, F, T
B. F, T, T
C. T, T, F
D. T, F, F

**Answer:** C

<details><summary>Solution</summary>

p $$ \to $$ ( ~ q $$ \vee $$ r) $$ \equiv $$ ~ p $$ \wedge $$ ( ~ q $$ \vee $$ r) $$ \equiv $$ ( ~ p $$ \vee $$ ~ q) $$ \vee $$ r $$ \equiv $$ ~ ( p $$ \wedge $$ q ) $$ \vee $$ r

.tg  {border-collapse:collapse;border-spacing:0;width: 100%}
.tg td{font-family:Arial, sans-serif;font-size:14px;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:black;}
.tg th{font-family:Arial, sans-serif;font-size:14px;font-weight:normal;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:black;}
.tg .tg-s6z2{text-align:center}
.tg .tg-baqh{text-align:center;vertical-align:top}
.tg .tg-hgcj{font-weight:bold;text-align:center}
.tg .tg-amwm{font-weight:bold;text-align:center;vertical-align:top}

  
    p
    q
    r
    (p $$ \wedge $$ q) $$ \vee $$ r 
  
  
    T
    T
    T
    T
  
  
    T
    T
    F
    F
  
  
    T
    F
    T
    T
  
  
    T
    F
    F
    T
  
  
    F
    T
    T
    T
  
  
    F
    T
    F
    T
  
  
    F
    F
    T
    T
  
  
    F
    F
    F
    T

</details>

---

### Q90. (JEE MAIN 2019 · easy)

The negation of the Boolean expression ~ s $$ \vee $$ (~r $$ \wedge $$ s) is equivalent to :

A. ~ s $$ \wedge $$ ~ r
B. r
C. s $$ \vee $$ r
D. s $$ \wedge $$ r

**Answer:** D

<details><summary>Solution</summary>

~ s $$ \vee $$ ( ~ r $$ \wedge $$ s)

$$ \equiv $$ (~s $$ \vee $$ ~r) $$ \wedge $$ (~s $$ \vee $$ s)

$$ \equiv $$ ( ~s $$ \vee $$ ~r) $$ \wedge $$ t

$$ \equiv $$ ~s $$ \vee $$ ~ r $$ \equiv $$ ~ (s $$ \wedge $$ r)

$$ \therefore $$ Negation of ~s $$ \vee $$ (~r $$ \wedge $$ s) is s $$ \wedge $$ r

</details>

---

### Q91. (JEE MAIN 2019 · easy)

Which one of the following Boolean expressions is a tautology?

A. (p $$ \vee $$ q) $$ \wedge $$ (~ p $$ \vee $$  ~ q)
B. (p $$ \vee $$ q) $$ \vee $$ ( p $$ \vee $$  ~ q)
C. (p $$ \wedge $$ q) $$ \vee $$ ( p $$ \wedge $$  ~ q)
D. (p $$ \vee $$ q) $$ \wedge $$ ( p $$ \vee $$  ~ q)

**Answer:** B

<details><summary>Solution</summary>

(p $$ \vee $$ q) $$ \vee $$ (p $$ \vee $$ ~ q)

= p $$ \vee $$ (q $$ \vee $$ p) $$ \vee $$ ~ q

= (p $$ \vee $$ p) $$ \vee $$ (q $$ \vee $$ ~ q)

= p $$ \vee $$ T

= T so first statement is tautology

</details>

---

### Q92. (JEE MAIN 2019 · easy)

If p $$ \Rightarrow $$ (q $$ \vee $$ r) is false, then the truth values of p,
q, r are respectively :-

A. F, F, F
B. T, F, F
C. F, T, T
D. T, T, F

**Answer:** B

<details><summary>Solution</summary>

p $$ \to $$ (q $$ \vee $$ r)

= $$ \sim $$ p $$ \vee $$ (q $$ \vee $$ r)

$$ \sim $$ p $$ \vee $$ (q $$ \vee $$ r) is false when

(1) $$ \sim $$ p = False $$ \Rightarrow $$ P = True

and (2) (q $$ \vee $$ r) is false $$ \Rightarrow $$ q and r both are false.

</details>

---

### Q93. (JEE MAIN 2019 · easy)

For any two statements p and q, the negation of
the expression 

p $$ \vee $$ (~p $$ \wedge $$ q) is :

A. p$$ \leftrightarrow $$q
B. ~p$$ \wedge $$~q
C. p$$ \wedge $$q
D. ~p$$ \vee $$~q

**Answer:** B

<details><summary>Solution</summary>

$$ \sim $$[p $$ \vee $$ (~p $$ \wedge $$ q)]

= $$ \sim $$ p $$ \wedge $$ ($$ \sim $$($$ \sim $$ p $$ \vee $$ $$ \sim $$q)

= $$ \sim $$ p $$ \wedge $$ ( p $$ \vee $$ $$ \sim $$q)

= ( $$ \sim $$ p $$ \wedge $$ p ) $$ \vee $$ ($$ \sim $$ p $$ \wedge $$ $$ \sim $$q)

= ($$ \sim $$ p $$ \wedge $$ $$ \sim $$q) [ as $$ \sim $$ p $$ \wedge $$ p is always false)

</details>

---

### Q94. (JEE MAIN 2019 · medium)

Which one of the following statements is not a
tautology?

A. (p $$ \wedge $$ q) $$ \to $$ (~ p) $$ \vee $$ q
B. (p $$ \wedge $$ q) $$ \to $$ p
C. ( p $$ \vee $$ q)  $$ \to $$  ( p $$ \vee $$ (~q))
D. p $$ \to $$ ( p $$ \vee $$ q)

**Answer:** C

<details><summary>Solution</summary>

Here you have to check all the options.

We know,  p $$ \to $$ q = $$ \sim $$ p $$ \vee $$ q

(A) (p $$ \wedge $$ q) $$ \to $$ (~ p) $$ \vee $$ q

= $$ \sim $$ (p $$ \wedge $$ q) $$ \vee $$ ((~ p) $$ \vee $$ q)

= ($$ \sim $$ p $$ \vee $$ $$ \sim $$ q) $$ \vee $$ ((~ p) $$ \vee $$ q)

= $$ \sim $$ p $$ \vee $$ (q $$ \vee $$ $$ \sim $$ q)

= $$ \sim $$ p $$ \vee $$ t 

[(q $$ \vee $$ $$ \sim $$ q) = t (tautology)]

= t

(B) (p $$ \wedge $$ q) $$ \to $$ p

= $$ \sim $$ (p $$ \wedge $$ q) $$ \vee $$ p

= $$ \sim $$ p $$ \vee $$ $$ \sim $$ q $$ \vee $$ p

= t $$ \vee $$ $$ \sim $$ q

= t

(C) ( p $$ \vee $$ q)  $$ \to $$  ( p $$ \vee $$ (~q))

= $$ \sim $$ ( p $$ \vee $$ q)  $$ \vee $$  ( p $$ \vee $$ (~q))

= ($$ \sim $$ p $$ \wedge $$ $$ \sim $$ q) $$ \vee $$ ( p $$ \vee $$ (~q))

= $$ \sim $$ q $$ \wedge $$ (p $$ \vee $$ $$ \sim $$p)

= $$ \sim $$ q $$ \wedge $$ t

= $$ \sim $$ q (not tautology)

(D) p $$ \to $$ ( p $$ \vee $$ q)

= $$ \sim $$ p $$ \vee $$ ( p $$ \vee $$ q)

= t $$ \vee $$ q

= t

</details>

---

### Q95. (JEE MAIN 2019 · easy)

The contrapositive of the statement "If you are
born in India, then you are a citizen of India", is :

A. If you are not a citizen of India, then you are
not born in India.
B. If you are born in India, then you are not a
citizen of India.
C. If you are a citizen of India, then you are born
in India.
D. If you are not born in India, then you are not
a citizen of India

**Answer:** A

<details><summary>Solution</summary>

Let p = you are born in India.

q = you are a citizen of India.

$$ \therefore $$ $$ \sim $$ p = you are not born in India.

$$ \sim $$ q = you are not a citizen of India.

We know Contrapositive of p $$ \to $$ q is ~q $$ \to $$ ~p

So contrapositive of statement will be :

“If you are not a citizen of India, then you are
not born in India.”

</details>

---

### Q96. (JEE MAIN 2019 · easy)

The expression $$ \sim $$ ($$ \sim $$ p $$ \to $$ q) is logically equivalent to :

A. p $$ \wedge $$ q
B. $$ \sim $$ p $$ \wedge $$ $$ \sim $$ q
C. p $$ \wedge $$ $$ \sim $$ q
D. $$ \sim $$ p $$ \wedge $$ q

**Answer:** B

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/3dzmOObAHLYlYJDXM/IrxMXw8iCOjZOpA1KUsyD6X7uEdjz/oL8Wh4cTDJ5v7PFXAZWfWa/image.png)

</details>

---

### Q97. (JEE MAIN 2019 · medium)

The Boolean expression ((p $$ \wedge $$ q) $$ \vee $$ (p $$ \vee $$ $$ \sim $$ q)) $$ \wedge $$ ($$ \sim $$ p $$ \wedge $$ $$ \sim $$ q) is equivalent to :

A. p $$ \wedge $$ q
B. p $$ \wedge $$ ($$ \sim $$ q)
C. p $$ \vee $$ ($$ \sim $$ q)
D. ($$ \sim $$ p) $$ \wedge $$ ($$ \sim $$ q)

**Answer:** D

<details><summary>Solution</summary>

((p $$ \wedge $$ q) $$ \vee $$ (p $$ \vee $$ $$ \sim $$ q)) $$ \wedge $$ ($$ \sim $$ p $$ \wedge $$ $$ \sim $$ q)

$$ \equiv $$ $$\left( {\left( {\left( {p \vee \left( {p \vee  \sim q} \right)} \right)} \right) \wedge \left( {q \vee \left( {p \vee  \sim q} \right)} \right)} \right) \wedge \left( { \sim p \wedge  \sim q} \right)$$

$$ \equiv $$ $$\left( {\left( {p \vee  \sim q} \right) \wedge \left( {q \vee  \sim q \vee p} \right)} \right) \wedge \left( { \sim p \wedge  \sim q} \right)$$

$$ \equiv $$ $$\left( {\left( {p \vee  \sim q} \right) \wedge \left( {t \vee p} \right)} \right) \wedge \left( { \sim p \wedge  \sim q} \right)$$

$$ \equiv $$ $$\left( {\left( {p \vee  \sim q} \right) \wedge t} \right) \wedge \left( { \sim p \wedge  \sim q} \right)$$

$$ \equiv $$ $$\left( {p \vee  \sim q} \right) \wedge \left( { \sim p \wedge  \sim q} \right)$$

$$ \equiv $$ $$\left( {p \wedge  \sim p \wedge  \sim q} \right) \vee \left( { \sim q \wedge  \sim p \wedge  \sim q} \right)$$

$$ \equiv $$ $$\left( {f \wedge  \sim q} \right) \vee \left( { \sim q \wedge  \sim p} \right)$$

$$ \equiv $$ $$f' \vee \left( { \sim q \wedge  \sim p} \right)$$

$$ \equiv $$ $$\left( { \sim q \wedge  \sim p} \right)$$

</details>

---

### Q98. (JEE MAIN 2019 · easy)

Contrapositive of the statement " If two numbers are not equal, then their squares are not equal." is :

A. If the squares of two numbers are equal, then the numbers are not equal
B. If the squares of two numbers are equal, then the numbers are equal
C. If the squares of two numbers are not equal, then the numbers are equal
D. If the squares of two numbers are not equal, then the numbers are not equal

**Answer:** B

<details><summary>Solution</summary>

Let,

p : two numbers are not equal

q : squares of two numbers are not equal

Contrapositive of p $$ \to $$ q is $$ \sim $$q $$ \to $$ $$ \sim $$p.

$$ \therefore $$ $$ \sim $$q $$ \to $$ $$ \sim $$p means "If the squares of two numbers are equal, then the numbers are equal".

</details>

---

### Q99. (JEE MAIN 2019 · medium)

If q is false and p $$ \wedge $$ q $$ \leftrightarrow $$ r  is true, then which one of the following statements is a tautology  ?

A. P $$ \wedge $$ r
B. (p $$ \vee $$ r) $$ \to $$ (p $$ \wedge $$ r)
C. p $$ \vee $$ r
D. (p $$ \wedge $$ r) $$ \to $$ (p $$ \vee $$ r)

**Answer:** D

<details><summary>Solution</summary>

Given q is F and (p $$ \wedge $$ q) $$ \leftrightarrow $$ r is T

$$ \Rightarrow $$  p $$ \wedge $$ q is F which implies that r is F

$$ \Rightarrow $$  q is F and r is F

$$ \Rightarrow $$  (p $$ \wedge $$ r) is always F

$$ \Rightarrow $$  (p $$ \wedge $$ r) $$ \to $$ (p $$ \vee $$ r) is tautology.

</details>

---

### Q100. (JEE MAIN 2019 · easy)

Consider the following three statements :

P : 5 is a prime number

Q : 7 is a factor of 192

R : L.C.M. of 5 and 7 is 35

Then the truth value of which one of the following statements is true ?

A. (P $$ \wedge $$ Q) $$ \vee $$ ($$ \sim $$ R)
B. P $$ \vee $$ ($$ \sim $$ Q $$ \wedge $$ R)
C. (~ P) $$ \wedge $$ ($$ \sim $$ Q $$ \wedge $$ R)
D. ($$ \sim $$ P) $$ \vee $$ (Q $$ \wedge $$ R)

**Answer:** B

<details><summary>Solution</summary>

It is obvious

</details>

---

### Q101. (JEE MAIN 2019 · easy)

Consider the statement : "P(n) : n^{2} – n + 41 is prime". Then which one of the following is true ?

A. P(5) is false but P(3) is true
B. Both P(3) and P(5) are true
C. P(3) is false but P(5) is true
D. Both P(3) and P(5) are false

**Answer:** B

<details><summary>Solution</summary>

P(n) : n^{2} $$-$$ n + 41 is prime

P(5) = 61 which is prime

P(3) = 47 which is also prime

</details>

---

### Q102. (JEE MAIN 2019 · easy)

The logical statement

[ $$ \sim $$ ( $$ \sim $$ p $$ \vee $$ q) $$ \vee $$ (p $$ \wedge $$ r)] $$ \wedge $$ ($$ \sim $$ q $$ \wedge $$ r) is equivalent to :

A. ( $$ \sim $$ p $$ \wedge $$ $$ \sim $$ q) $$ \wedge $$ r
B. $$ \sim $$ p $$ \vee $$ r
C. (p $$ \wedge $$ r) $$ \wedge $$ $$ \sim $$ q
D. (p $$ \wedge $$ $$ \sim $$ q) $$ \vee $$ r

**Answer:** C

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/lFylFg1JYcRX1XbGB/a0FZOTrKwOA6UxbCOWke8CwdAuSUT/TA6LXWVx5BZdfRfZ39xBln/image.png)

</details>

---

### Q103. (JEE MAIN 2019 · medium)

If the Boolean expression 

(p $$ \oplus $$ q) $$\wedge$$ (~ p $$ \odot $$ q)  is equivalent

 to p $$\wedge$$ q,  where $$ \oplus , \odot  \in \left\{ { \wedge , \vee } \right\}$$, then the 

ordered pair $$\left( { \oplus , \odot } \right)$$ is  :

A. $$\left( { \vee , \wedge } \right)$$
B. $$\left( { \vee , \vee } \right)$$
C. $$\left( { \wedge , \vee } \right)$$
D. $$\left( { \wedge , \wedge } \right)$$

**Answer:** C

<details><summary>Solution</summary>

![](https://gateclass.cdn.examgoal.net/qTCfGCsgnLJmurfJO/mTRBMelO4xBQhIbdNCj3SfmvgSIpr/yQ9Y64EkKKeaEzp8Qw7Tue/uploadfile.jpg)

Given that, (p $$ \oplus $$ q) $$\wedge$$ (~ p $$ \odot $$ q) $$ \equiv $$  p $$\wedge$$ q.

From the truth table you can see this equivalence only hold when ordered pair $$\left( { \oplus , \odot } \right)$$ is = $$\left( { \wedge , \vee } \right)$$

</details>

---

### Q104. (JEE MAIN 2018 · easy)

If p $$ \to $$ ($$ \sim $$ p$$ \vee $$ $$ \sim $$ q) is false, then the truth values of p and q are respectively :

A. F, F
B. T, F
C. F, T
D. T, T

**Answer:** D

<details><summary>Solution</summary>

p
    q
    ~p
    ~q
    ~p $$ \vee $$ ~q
    p $$ \to $$ (~p $$\vee$$ ~q)
  
  
    T
    T
    F
    F
    F
    F
  
  
    T
    F
    F
    T
    T
    T
  
  
    F
    T
    T
    F
    T
    T
  
  
    F
    F
    T
    T
    T
    T
  

From the truth table,

p $$ \to $$ (~p $$\vee$$ ~q) is false only when p and q both are true.

</details>

---

### Q105. (JEE MAIN 2018 · easy)

The Boolean expression

$$ \sim \left( {p \vee q} \right) \vee \left( { \sim p \wedge q} \right)$$ is equvalent to :

A. $${ \sim q}$$
B. $${ \sim p}$$
C. p
D. q

**Answer:** B

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/KGQBy2KN1RaOQNdxV/Z8k8WzVsSw3uP7Xz3EOFNCMgVcNdk/RUXOyGUFoplWNFCOiPHXfu/uploadfile.jpg)

From the table you can see ~p and

 ~(p $$ \vee $$ q) $$ \vee $$ (~p $$ \wedge $$ q) are equivalent.

</details>

---

### Q106. (JEE MAIN 2018 · medium)

Consider the following two statements : 

**Statement p :**

The value of sin 120^{o} can be derived by taking $$\theta  = {240^o}$$  in the equation 

2sin$${\theta  \over 2} = \sqrt {1 + \sin \theta }  - \sqrt {1 - \sin \theta } $$

**Statement q :**

The angles A, B, C and D of any quadrilateral ABCD satisfy the equation 

cos$$\left( {{1 \over 2}\left( {A + C} \right)} \right) + \cos \left( {{1 \over 2}\left( {B + D} \right)} \right) = 0$$

Then the truth values of p and q are respectively :

A. F, T
B. T, F
C. T, T
D. F, F

**Answer:** A

<details><summary>Solution</summary>

**Statement p :**

sin 120^{o} = cos 30^{o} = $${{\sqrt 3 } \over 2}$$ $$ \Rightarrow $$ 2 sin 120^{o} = $$\sqrt 3 $$

So, $$\sqrt {1 + \sin {{240}^o}}  - \sqrt {1 - \sin {{240}^o}} $$

 $$ = \sqrt {{{1 - \sqrt 3 } \over 2}}  - \sqrt {{{1 + \sqrt 3 } \over 2}}  \ne \sqrt 3 $$

**Statement q :**

So,   A + B + C + D = 2$$\pi $$ 

$$ \Rightarrow $$ $${{A + C} \over 2} + {{B + D} \over 2} = \pi $$

$$ \Rightarrow $$  cos$$\left( {{{A + C} \over 2}} \right) + \cos \left( {{{B + D} \over 2}} \right)$$

= cos $$\left( {{{A + C} \over 2}} \right)$$ $$-$$ cos$$\left( {{{A + C} \over 2}} \right) = 0$$

Therefore, statement p is false and statement q is true.

</details>

---

### Q107. (JEE MAIN 2018 · easy)

If (p $$ \wedge $$ $$ \sim $$ q) $$ \wedge $$ (p $$ \wedge $$ r) $$ \to $$ $$ \sim $$ p $$ \vee $$ q is false, then the truth values of $$p, q$$ and $$r$$ are, respectively :

A. F, T, F
B. T, F, T
C. T, T, T
D. F, F, F

**Answer:** B

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/7Vb95b7k85ys9ytPy/eO9UER3yNPy9PZQx4zFFfN43uZDei/n16iicGVbGeZ2opyA7QykZ/uploadfile.jpg)

From the truth table you can see (p $$ \wedge $$ ~q) $$ \wedge $$ (p $$ \wedge $$ r) $$\to$$ ~p $$\vee$$ q is **false** only when values of (p, q, r) is (T, F, T).

</details>

---

### Q108. (JEE MAIN 2017 · easy)

Contrapositive of the statement

‘If two numbers are not equal, then their squares are not equal’, is :

A. If the squares of two numbers are equal, then the numbers are equal.
B. If the squares of two numbers are equal, then the numbers are not equal.
C. If the squares of two numbers are not equal, then the numbers are not equal.
D. If the squares of two numbers are not equal, then the numbers are equal.

**Answer:** A

<details><summary>Solution</summary>

Let,

p : two numbers are not equal

q : squares of two numbers are not equal

Contrapositive of p $$ \to $$ q is $$ \sim $$q $$ \to $$ $$ \sim $$p.

$$ \therefore $$ $$ \sim $$q $$ \to $$ $$ \sim $$p means "If the squares of two numbers are equal, then the numbers are equal".

</details>

---

### Q109. (JEE MAIN 2017 · easy)

The proposition $$\left( { \sim p} \right) \vee \left( {p \wedge  \sim q} \right)$$ is equivalent to :

A. p $$ \vee $$ ~ q
B. p $$ \to $$ ~ q
C. p $$ \wedge $$ ~ q
D. q $$ \to $$ p

**Answer:** B

<details><summary>Solution</summary>

![](https://gateclass.static.cdn.examgoal.net/5zTbH8zwu0wJZaFke/tyBqLcGYS9Pq5EOlU5qNL491PuOUh/gEmh8rTirgAroJSmV6GPRz/uploadfile.jpg)

</details>

---

### Q110. (JEE MAIN 2017 · easy)

The following statement

$$\left( {p \to q} \right) \to \left[ {\left( { \sim p \to q} \right) \to q} \right]$$ is :

A. equivalent to $${ \sim p \to q}$$
B. equivalent to $${p \to  \sim q}$$
C. a fallacy
D. a tautology

**Answer:** D

<details><summary>Solution</summary>

We have

.tg  {border-collapse:collapse;border-spacing:0;width:100%}
.tg td{font-family:Arial, sans-serif;font-size:14px;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:black;}
.tg th{font-family:Arial, sans-serif;font-size:14px;font-weight:normal;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:black;}
.tg .tg-s6z2{text-align:center}
.tg .tg-hgcj{font-weight:bold;text-align:center}

  
    p
    q
    ~p
    p$$\to$$q
    ~p$$\to$$q
    (~p$$\to$$q)$$\to$$q
    (p$$\to$$q)$$\to$$((~p$$\to$$q)$$\to$$q)
  
  
    T
    F
    F
    F
    T
    F
    T
  
  
    T
    T
    F
    T
    T
    T
    T
  
  
    F
    F
    T
    T
    F
    T
    T
  
  
    F
    T
    T
    T
    T
    T
    T
  

$$ \therefore $$ It is tautology.

</details>

---

### Q111. (JEE MAIN 2016 · easy)

The contrapositive of the following statement, 

“If the side of a square doubles, then its area increases four times”, is :

A. If the side of a square is not doubled, then its area does not increase four times.
B. If the area of a square increases four times, then its side is doubled.
C. If the area of a square increases four times, then its side is not doubled.
D. If the area of a square does not increase four times, then its side is not doubled.

**Answer:** D

<details><summary>Solution</summary>

Contrapositive of  p $$ \to $$ q is $$ \sim $$q $$ \to $$ $$ \sim $$p.

Here,

Let

   p = Side of a square is doubles.

   q =  Area of square increases four times.

$$ \therefore $$   $$ \sim $$q $$ \to $$ $$ \sim $$p = If the area of a square does not increase four times, then its side is not doubled.

</details>

---

### Q112. (JEE MAIN 2016 · easy)

Consider the following two statements : 

**P :**     If 7 is an odd number, then 7 is
divisible by 2.

**Q :**    If 7 is a prime number, then 7 is an
odd number

If  V_{1} is the truth value of the contrapositive of P and V_{2} is the truth value of contrapositive of Q, then the ordered pair (V_{1} , V_{2}) equals :

A. (T, T)
B. (T, F)
C. (F, T)
D. (F, F)

**Answer:** C

<details><summary>Solution</summary>

Contrapositive of P : If 7 is not divisible by 2, 
then 7 is not an odd number.

This statement is false.

$$ \therefore $$    V_{1} = False (F)

Contrapositive of Q : If 7 is not an odd number 
,then 7 is not a prime number.

This statement is true.

$$ \therefore $$   V_{2} = True (T)

$$ \therefore $$   (V_{1}, V_{2}) = (F, T).

</details>

---

### Q113. (JEE MAIN 2016 · easy)

The Boolean expression

$$\left( {p \wedge  \sim q} \right) \vee q \vee \left( { \sim p \wedge q} \right)$$ is equivalent to :

A. $${ \sim p \wedge q}$$
B. $${p \wedge q}$$
C. $$p \vee q$$
D. $$p \vee  \sim q$$

**Answer:** C

<details><summary>Solution</summary>

![](https://gateclass.cdn.examgoal.net/W3iUUKAK091ok1iYR/8HSPWtDptuwd7CcOkhxrHgDo4hy7f/t0aUb5WYW03FsXNGzU2q58/uploadfile.jpg)

From the table you can see for both p $$\vee$$ q and (p $$\wedge$$ ~q) $$\vee$$ q $$\vee$$ (~p $$\wedge$$ q) truth table matches so they are equivalent.

</details>

---

### Q114. (JEE MAIN 2015 · easy)

The negation of $$ \sim s \vee \left( { \sim r \wedge s} \right)$$ is equivalent to :

A. $$s \vee \left( {r \vee  \sim s} \right)$$
B. $$s \wedge r$$
C. $$s \wedge  \sim r$$
D. $$s \wedge \left( {r \wedge  \sim s} \right)$$

**Answer:** B

<details><summary>Solution</summary>

![](https://gateclass.static.cdn.examgoal.net/2OAgJSCgoisOIuHQi/0RUPnVokAM5r5pw4wQPIququqMxsm/6RBqA2leE55pxx7XCRommU/uploadfile.jpg)

From the table you can see (s $$\wedge$$ r) and negation of ~s $$\vee$$ (~r $$\wedge$$ s)  have same truth value. So they are equivalent.

</details>

---

### Q115. (JEE MAIN 2014 · easy)

The statement $$ \sim \left( {p \leftrightarrow  \sim q} \right)$$ is :

A. equivalent to $${ \sim p \leftrightarrow q}$$
B. a tautology
C. a fallacy
D. equivalent to $${p \leftrightarrow q}$$

**Answer:** D

<details><summary>Solution</summary>

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-baqh{text-align:center;vertical-align:top}

  
    p
    q
    $$ \sim p$$
    $$ \sim q$$
    $$p \leftrightarrow q$$
    $$p \leftrightarrow  \sim q$$
    $$ \sim p \leftrightarrow q$$
    $$ \sim (p \leftrightarrow  \sim q)$$
  

  
    T
    F
    F
    T
    F
    T
    T
    F
  
  
    F
    T
    T
    F
    F
    T
    T
    F
  
  
    T
    T
    F
    F
    T
    F
    F
    T
  
  
    F
    F
    T
    T
    T
    F
    F
    T
  

From the truth table we can say that given statement is equivalent to $$p \leftrightarrow q$$.

</details>

---

### Q116. (JEE MAIN 2013 · easy)

Consider :

**Statement − I :** $$\left( {p \wedge  \sim q} \right) \wedge \left( { \sim p \wedge q} \right)$$ is a fallacy.

**Statement − II :**$$\left( {p \to q} \right) \leftrightarrow \left( { \sim q \to  \sim p} \right)$$ is a tautology.

A. Statement - I is True; Statement -II is true; Statement-II is not a correct explanation for Statement-I
B. Statement -I is True; Statement -II is False.
C. Statement -I is False; Statement -II is True
D. Statement -I is True; Statement -II is True; Statement-II is a correct explanation for Statement-I

**Answer:** A

<details><summary>Solution</summary>

Statement - I : $$(p \wedge  \sim q) \wedge ( \sim p \wedge q)$$

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-baqh{text-align:center;vertical-align:top}

  
    p
    q
    $$ \sim p$$
    $$ \sim q$$
    $$p \wedge  \sim q$$

    $$ \sim p \wedge q$$

    $$(p \wedge  \sim q) \wedge ( \sim p \wedge q)$$

  

  
    T
    T
    F
    F
    F
    F
    F
  
  
    T
    F
    F
    T
    T
    F
    F
  
  
    F
    T
    T
    F
    F
    T
    F
  
  
    F
    F
    T
    T
    F
    F
    F
  

Hence, statement-I is a fallacy.

Statement - II : $$(p \to q) \leftrightarrow ( \sim q \to  \sim p)$$

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-baqh{text-align:center;vertical-align:top}

  
    p
    q
    $$ \sim p$$
    $$ \sim q$$
    $$p \to q$$

    $$ \sim q \to  \sim p$$

    $$(p \to q) \leftrightarrow ( \sim q \to  \sim p)$$

  

  
    T
    T
    F
    F
    T
    T
    T
  
  
    T
    F
    F
    T
    F
    F
    T
  
  
    F
    T
    T
    F
    T
    T
    T
  
  
    F
    F
    T
    T
    T
    T
    T
  

Hence, statement - II is a tautology.

Now, statement-II does not depend on statement-I.

</details>

---

### Q117. (JEE MAIN 2012 · easy)

The negation of the statement “If I become a teacher, then I will open a school” is :

A. I will become a teacher and I will not open a school
B. Either I will not become a teacher or I will not open a school
C. Neither I will become a teacher nor I will open a school
D. I will not become a teacher or I will open a school

**Answer:** A

<details><summary>Solution</summary>

Let, p : I become a teacher

q : I will open a school

$$\therefore$$ "If I become a teacher, then I will open a school", is p $$\to$$ q

So, negation of $$(p \to q) =  \sim (p \to q) = p \wedge  \sim q$$ = I will become a teacher and I will not open a school

</details>

---

### Q118. (JEE MAIN 2011 · easy)

Consider the following statements
 
P : Suman is brilliant
 
Q : Suman is rich
 
R : Suman is honest
 
The negation of the statement,

“Suman is brilliant and dishonest if and only if Suman is rich” can be
expressed as :

A. $$ \sim \left[ {Q \leftrightarrow \left( {P \wedge  \sim R} \right)} \right]$$
B. $$ \sim Q \leftrightarrow P \wedge R$$
C. $$ \sim \left( {P \wedge  \sim R} \right) \leftrightarrow Q$$
D. $$ \sim P \wedge \left( {Q \leftrightarrow  \sim R} \right)$$

**Answer:** A

<details><summary>Solution</summary>

"Suman is brilliant and dishonest" an be expressed as : $${P \wedge  \sim R}$$

So “Suman is brilliant and dishonest if and only if Suman is rich” can be expressed as :

$$\left( {P \wedge  \sim R} \right) \leftrightarrow Q$$

Now negation of this = $$ \sim \left[ {\left( {P \wedge  \sim R} \right) \leftrightarrow Q} \right]$$

You should know, $$p \leftrightarrow q \equiv q \leftrightarrow p$$

So, $$ \sim \left[ {\left( {P \wedge  \sim R} \right) \leftrightarrow Q} \right] \equiv  \sim \left[ {Q \leftrightarrow \left( {P \wedge  \sim R} \right)} \right]$$

</details>

---

### Q119. (JEE MAIN 2010 · easy)

Let S be a non-empty subset of R. Consider the following statement:

P : There is a rational number x ∈ S such that x > 0.

Which of the following statements is the negation of the statement P?

A. There is no rational number x ∈ S such that x ≤ 0
B. Every rational number x ∈ S satisfies x ≤ 0
C. x ∈ S and x ≤ 0 $$ \Rightarrow $$ x is not rational
D. There is a rational number x ∈ S such that x ≤ 0

**Answer:** B

<details><summary>Solution</summary>

Given that S is a non-empty subset of R.

$$\bullet$$ P : There is a rational number x $$\in$$ S such that x > 0.

Now, we need to find the negation of P. Clearly, P is equivalent to saying that "There is a positive rational number in S.

So, its negation ($$\sim$$ P) is "There is no positive rational number in S".

Thus, for $$\sim$$ P : There exists no positive rational number in S.

$$\bullet$$ $$\Leftrightarrow$$ $$\sim$$ P : Every rational number x $$\in$$ S satisfies x $$\le$$ 0.

</details>

---

### Q120. (JEE MAIN 2009 · medium)

**Statement-1 :** $$ \sim \left( {p \leftrightarrow  \sim q} \right)$$ is equivalent to $${p \leftrightarrow q}$$.

**Statement-2 :** $$ \sim \left( {p \leftrightarrow  \sim q} \right)$$ is a tautology.

A. Statement-1 is true, Statement-2 is true; Statement-2 is a correct explanation for Statement-1
B. Statement-1 is true, Statement-2 is true; Statement-2 is not a correct explanation for Statement-1
C. Statement-1 is true, Statement-2 is false
D. Statement-1 is false, Statement-2 is true

**Answer:** C

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l3fdb05p/c9d4c926-25a7-47f2-b2d6-27e5c7d3dd72/0e89a3d0-d8be-11ec-bed7-8f98fee06619/file-1l3fdb05q.png)
Therefore, S1 is true and S2 is false.

</details>

---

### Q121. (JEE MAIN 2008 · medium)

Let p be the statement “x is an irrational number”, q be the statement “y is a transcendental number”,
and r be the statement “x is a rational number iff y is a transcendental number”.

 **Statement –1:** r is equivalent to either q or p.
 

**Statement –2:** r is equivalent to $$ \sim \left( {p \leftrightarrow  \sim q} \right)$$

A. Statement − 1 is false, Statement − 2 is false
B. Statement −1 is false, Statement −2 is true
C. Statement −1 is true, Statement −2 is true, Statement −2 is a correct explanation for Statement −1
D. Statement −1 is true, Statement −2 is true; Statement −2 is not a correct explanation for
Statement −1

**Answer:** A

<details><summary>Solution</summary>

p : x is an irrational number

q : y is a transcendental number

r : x is a rational number, if y is a transcendental number

$$\Rightarrow$$ r : $$\sim$$ p $$\leftrightarrow$$ q

S_{1} : r $$\equiv$$ q $$\vee$$ p

and S_{2} : r $$\equiv$$ $$\sim$$ (p $$\leftrightarrow$$ $$\sim$$ q)

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-baqh{text-align:center;vertical-align:top}

  
    p
    q
    $$ \sim p$$
    $$ \sim q$$
    r
$$ \sim p \leftrightarrow q$$

    Statement I
$$q \vee p$$

    $$(p \leftrightarrow  \sim q)$$
    Statement II
$$ \sim (p \leftrightarrow  \sim q)$$

  

  
    T
    T
    F
    F
    F
    T
    F
    T
  
  
    T
    F
    F
    T
    T
    T
    T
    F
  
  
    F
    T
    T
    F
    T
    T
    T
    F
  
  
    F
    F
    T
    T
    F
    F
    F
    T
  

It is clear from the table that r is not equivalent to either of the statements.

Therefore, both statements are false.

</details>

---

### Q122. (JEE MAIN 2008 · easy)

The statement $$p \to \left( {q \to p} \right)$$ is equivalent to

A. $$p \to \left( {p \leftrightarrow q} \right)$$
B. $$p \to \left( {p \to q} \right)$$
C. $$p \to \left( {p \vee q} \right)$$
D. $$p \to \left( {p \wedge q} \right)$$

**Answer:** C

<details><summary>Solution</summary>

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-baqh{text-align:center;vertical-align:top}

  
    q
    p
    $$q \to p$$
    $$p \to (q \to p)$$
    $$(p \vee q)$$
    $$p \to (p \vee q)$$
  

  
    T
    T
    T
    T
    T
    T
  
  
    T
    F
    F
    T
    T
    T
  
  
    F
    T
    T
    T
    T
    T
  
  
    F
    F
    T
    T
    F
    T
  

$$\therefore$$ Statement p $$\to$$ (q $$\to$$ p) is equivalent to p $$\to$$ (p $$\vee$$ q).

</details>

---

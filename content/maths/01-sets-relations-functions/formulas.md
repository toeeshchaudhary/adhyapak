# Sets, Relations & Functions — Formula Sheet

| # | Formula | When to use |
|---|---------|-------------|
| 1 | $a\in A,\ b\notin A$ | Membership: object is / isn't an element of a set |
| 2 | $A\subseteq B \iff (x\in A \Rightarrow x\in B)$ | Subset test; $\varnothing\subseteq A$ and $A\subseteq A$ always |
| 3 | $A=B \iff A\subseteq B \text{ and } B\subseteq A$ | Proving two sets equal (double inclusion) |
| 4 | $n(\mathcal{P}(A)) = 2^n$, where $n=n(A)$ | Number of subsets (power set size) |
| 5 | Proper subsets $=2^n-1$; non-empty subsets $=2^n-1$ | Counting subsets excluding $A$ itself / excluding $\varnothing$ |
| 6 | $A\cup B=\{x: x\in A \text{ or } x\in B\}$ | Union — everything in either set |
| 7 | $A\cap B=\{x: x\in A \text{ and } x\in B\}$ | Intersection — common elements; $\varnothing$ ⇒ disjoint |
| 8 | $A-B=\{x: x\in A,\ x\notin B\}$ | Difference; note $A-B\ne B-A$ |
| 9 | $A'=U-A=\{x\in U: x\notin A\}$ | Complement w.r.t. universal set $U$ |
| 10 | $A\triangle B=(A-B)\cup(B-A)=(A\cup B)-(A\cap B)$ | Symmetric difference — in exactly one set |
| 11 | $A\cup A'=U,\quad A\cap A'=\varnothing,\quad (A')'=A$ | Complement laws |
| 12 | $\varnothing'=U,\quad U'=\varnothing$ | Complements of the trivial sets |
| 13 | $A\cup B=B\cup A,\ \ A\cap B=B\cap A$ | Commutative laws of $\cup,\cap$ |
| 14 | $(A\cup B)\cup C=A\cup(B\cup C)$; same for $\cap$ | Associative laws |
| 15 | $A\cap(B\cup C)=(A\cap B)\cup(A\cap C)$ | Distributive ($\cap$ over $\cup$) |
| 16 | $A\cup(B\cap C)=(A\cup B)\cap(A\cup C)$ | Distributive ($\cup$ over $\cap$) |
| 17 | $(A\cup B)'=A'\cap B'$ | De Morgan — complement of a union |
| 18 | $(A\cap B)'=A'\cup B'$ | De Morgan — complement of an intersection |
| 19 | $A\cup\varnothing=A,\ A\cap\varnothing=\varnothing,\ A\cup U=U,\ A\cap U=A$ | Identity / domination laws |
| 20 | $n(A\cup B)=n(A)+n(B)-n(A\cap B)$ | Cardinality of a union (2 sets) |
| 21 | $n(A\cup B\cup C)=\sum n(A) - \sum n(A\cap B) + n(A\cap B\cap C)$ | Inclusion–exclusion (3 sets) |
| 22 | $n(A-B)=n(A)-n(A\cap B)$ | Count of "$A$ only" |
| 23 | $n(A'\cap B')=n(U)-n(A\cup B)$ | Count of "neither" (De Morgan) |
| 24 | $(a,b)=(c,d)\iff a=c \text{ and } b=d$ | Equality of ordered pairs |
| 25 | $A\times B=\{(a,b): a\in A,\ b\in B\}$ | Cartesian product (order matters: $A\times B\ne B\times A$) |
| 26 | $n(A\times B)=n(A)\cdot n(B)=pq$ | Number of ordered pairs |
| 27 | Relation $R\subseteq A\times B$ | A relation is any subset of the product |
| 28 | Number of relations $A\to B = 2^{pq}$ | Count of relations (subsets of $A\times B$) |
| 29 | Reflexive: $aRa\ \forall a$; Symmetric: $aRb\Rightarrow bRa$; Transitive: $aRb,bRc\Rightarrow aRc$ | Classifying a relation on a set |
| 30 | Equivalence $=$ reflexive $+$ symmetric $+$ transitive | Partitions a set into disjoint equivalence classes |
| 31 | $f:A\to B$ is a function $\iff$ every $a\in A$ has exactly one image | Function test (vertical-line test) |
| 32 | range $\subseteq$ codomain | Range = actual outputs; codomain = declared target |
| 33 | Number of functions $A\to B = q^p$ | $p=n(A),\ q=n(B)$ |
| 34 | One-one (injective): $f(x_1)=f(x_2)\Rightarrow x_1=x_2$ | Distinct inputs → distinct outputs (horizontal-line test) |
| 35 | Onto (surjective): range $=$ codomain | Every target value is attained |
| 36 | Bijective $=$ injective $+$ surjective | Required for an inverse to exist |
| 37 | Number of one-one functions $=\dfrac{q!}{(q-p)!}$ (need $p\le q$); bijections $=p!$ (need $p=q$) | Counting injections / bijections, finite sets |
| 38 | Even: $f(-x)=f(x)$; Odd: $f(-x)=-f(x)$ | Symmetry classification (domain symmetric about 0) |
| 39 | $f(x)=\underbrace{\tfrac12[f(x)+f(-x)]}_{\text{even}}+\underbrace{\tfrac12[f(x)-f(-x)]}_{\text{odd}}$ | Splitting any function into even + odd parts |
| 40 | $(f\circ g)(x)=f(g(x))$ — apply $g$ first | Composition; not commutative, is associative |
| 41 | $f^{-1}(f(x))=x,\quad f(f^{-1}(y))=y$ | Defining property of the inverse (exists iff bijection) |
| 42 | $(f\circ g)^{-1}=g^{-1}\circ f^{-1}$ | Inverse of a composition (reverse order) |
| 43 | Graph of $f^{-1}$ = reflection of $f$ across $y=x$ | Sketching inverses |
| 44 | $\sqrt{\,\cdot\,}\ge 0 \Rightarrow$ argument $\ge 0$; $\log(\cdot)\Rightarrow$ argument $>0$; denominator $\ne 0$ | Finding a function's domain |
| 45 | $\sqrt{x^2}=\lvert x\rvert$ | Principal root is non-negative — never just $x$ |
| 46 | $\lvert x\rvert=\begin{cases}x,&x\ge0\\-x,&x<0\end{cases}$; $\lfloor x\rfloor=$ greatest integer $\le x$ | Modulus & greatest-integer definitions |
| 47 | $a^x$: domain $\mathbb{R}$, range $(0,\infty)$; $\log_a x$: domain $(0,\infty)$, range $\mathbb{R}$ | Exponential and log — inverses of each other |

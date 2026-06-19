# Sets, Relations & Functions

> Every limit, derivative, and integral you will ever compute is a statement *about a function*. Before you can ask "what does $f$ do as $x \to 2$?" you have to know what a function **is** — and a function is just a very well-behaved kind of *relation*, which is itself a subset of a *Cartesian product* of *sets*. This chapter pours the entire foundation of calculus in one go. Master it and the rest of analysis is just decoration.

**Prerequisites:** [[found-06-basic-algebra]]

## The big idea

A **set** is a well-defined collection of objects — "well-defined" meaning that for any object you can decide, yes or no, whether it's in. From sets you build **ordered pairs** $(a,b)$; collect all such pairs and you get a **Cartesian product** $A\times B$. A **relation** is any subset of that product — a chosen list of which $a$'s are linked to which $b$'s. A **function** is the special relation where *every* input gets *exactly one* output. So the whole tower is:

$$\text{sets} \;\to\; \text{Cartesian product} \;\to\; \text{relations} \;\to\; \text{functions}.$$

Each layer is the previous one plus a single extra rule. Keep that ladder in your head and nothing here can surprise you.

## Build-up

### Sets and how to write them

Denote sets by capitals $A, B, X$; their members by lowercase. "$a$ belongs to $A$" is $a \in A$; "$b$ does not" is $b \notin A$. Two ways to pin down a set:

- **Roster (list) form:** $A = \{2, 4, 6, 8\}$ — list the elements in braces.
- **Set-builder form:** $A = \{x : x \text{ is even},\ 0 < x < 10\}$ — state the defining property. Read the colon as "such that".

Two conventions that trip people up: **order doesn't matter** ($\{1,2,3\}=\{3,1,2\}$) and **repetition doesn't matter** ($\{1,2,2,3\}=\{1,2,3\}$). A set is about *membership*, nothing else.

The headline number sets, nested:

$$\mathbb{N} \subset \mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R}, \qquad \mathbb{R}\setminus\mathbb{Q} = \text{irrationals}.$$

Intervals are sets of reals: $(a,b)=\{x: a<x<b\}$ (ends excluded), $[a,b]=\{x: a\le x\le b\}$ (ends included), and half-open mixes like $[a,b)$.

### Types of sets

- **Empty set** $\varnothing$ or $\{\}$: contains nothing. (Note: $\{\varnothing\}$ is *not* empty — it's a set whose one element is $\varnothing$.)
- **Singleton:** exactly one element, e.g. $\{5\}$.
- **Finite / infinite:** by whether $n(A)$, the count of distinct elements, is a finite number.
- **Equal sets:** $A=B$ iff every element of $A$ is in $B$ and vice versa.
- **Universal set** $U$: the agreed "everything" for the problem — every other set is a subset of it.

### Subsets and the power set

$A \subseteq B$ ("$A$ is a subset of $B$") means *every* element of $A$ is also in $B$. Two free facts that fall out of the definition: $\varnothing \subseteq A$ for every $A$ (vacuously — there's no element of $\varnothing$ to violate the rule), and $A \subseteq A$. If $A\subseteq B$ but $A\ne B$, call $A$ a **proper subset**, $A \subset B$.

The **power set** $\mathcal{P}(A)$ is the set of *all* subsets of $A$. If $n(A)=n$, then

$$n(\mathcal{P}(A)) = 2^n,$$

because each element independently is either in or out of a given subset — $n$ binary choices. (Number of *proper* subsets: $2^n - 1$; non-empty subsets: $2^n - 1$.)

### Operations: union, intersection, complement, difference

Picture two overlapping circles inside a rectangle $U$.

- **Union** $A\cup B = \{x : x\in A \text{ or } x\in B\}$ — everything in either (overlap counted once).
- **Intersection** $A\cap B = \{x : x\in A \text{ and } x\in B\}$ — only the overlap. If $A\cap B=\varnothing$ the sets are **disjoint**.
- **Difference** $A - B = \{x : x\in A \text{ and } x\notin B\}$ — in $A$ but not $B$. Note $A-B \ne B-A$ in general.
- **Complement** $A' = U - A = \{x\in U : x\notin A\}$ — everything *outside* $A$.
- **Symmetric difference** $A \triangle B = (A-B)\cup(B-A) = (A\cup B)-(A\cap B)$ — in exactly one of the two, the "either but not both".

The algebra obeys commutative, associative, and **distributive** laws, the last being the workhorse:

$$A\cap(B\cup C) = (A\cap B)\cup(A\cap C), \qquad A\cup(B\cap C) = (A\cup B)\cap(A\cap C).$$

### De Morgan's laws

The two identities you will reach for constantly — a complement *flips union into intersection* and vice versa:

$$(A\cup B)' = A'\cap B', \qquad (A\cap B)' = A'\cup B'.$$

In words: "not (A or B)" is "not-A and not-B". They extend to any number of sets.

### Venn diagrams and the cardinality formula

Drawing sets as overlapping regions makes counting obvious. For two sets, if you add $n(A)$ and $n(B)$ you've counted the overlap *twice*, so subtract it once:

$$n(A\cup B) = n(A) + n(B) - n(A\cap B).$$

This is **inclusion–exclusion**. For three sets it grows the natural way:

$$n(A\cup B\cup C) = n(A)+n(B)+n(C) - n(A\cap B) - n(B\cap C) - n(C\cap A) + n(A\cap B\cap C).$$

These power almost every "how many students take at least one of..." JEE counting problem, and they connect forward to [[math-20-probability]], where $P(A\cup B)=P(A)+P(B)-P(A\cap B)$ is the very same idea.

### Cartesian product — building ordered pairs

The **ordered pair** $(a,b)$ remembers order: $(a,b)=(c,d)$ iff $a=c$ **and** $b=d$. The **Cartesian product** is every possible pairing:

$$A\times B = \{(a,b) : a\in A,\ b\in B\}.$$

If $n(A)=p$ and $n(B)=q$ then $n(A\times B)=pq$. In general $A\times B \ne B\times A$. When $A=B=\mathbb{R}$, the product $\mathbb{R}\times\mathbb{R}$ is exactly the coordinate plane — every point is an ordered pair $(x,y)$.

### Relations and their types

A **relation** $R$ from $A$ to $B$ is *any* subset of $A\times B$. Write $aRb$ or $(a,b)\in R$ for "$a$ is related to $b$". The **domain** is the set of first coordinates that actually appear; the **range** is the set of second coordinates that appear; **codomain** is the whole target set $B$ (range $\subseteq$ codomain). Since each of the $pq$ pairs is independently in or out, the **number of relations** from $A$ to $B$ is $2^{pq}$.

For a relation *on a set* $A$ (from $A$ to itself), three properties matter:

- **Reflexive:** $aRa$ for every $a$ — everyone relates to themselves. (e.g. "$=$", "$\le$".)
- **Symmetric:** $aRb \Rightarrow bRa$. (e.g. "is parallel to", "$=$".)
- **Transitive:** $aRb$ and $bRc \Rightarrow aRc$. (e.g. "$<$", "divides".)

A relation that is reflexive, symmetric, **and** transitive is an **equivalence relation**. It carves the set into disjoint **equivalence classes** — e.g. "$a-b$ is an integer" on $\mathbb{Q}$ groups numbers by their fractional part.

### Functions — the special relation

A **function** $f:A\to B$ is a relation in which **every element of $A$ has exactly one image** in $B$. Two demands: (1) *every* input is used (domain $=A$ fully), and (2) no input maps to two outputs. The vertical-line test on a graph is exactly demand (2): a vertical line may hit the graph at most once.

- **Domain** = the set of legal inputs $A$.
- **Codomain** = the declared target $B$.
- **Range** = the actual outputs $\{f(x): x\in A\}$, a subset of the codomain.

If $n(A)=p$, $n(B)=q$, the **number of functions** $A\to B$ is $q^p$ (each of $p$ inputs picks one of $q$ outputs). For these you'll soon ask the calculus questions of [[math-13-limits-continuity]].

### Types of functions: one-one, onto, bijective

- **One-one (injective):** distinct inputs give distinct outputs — $f(x_1)=f(x_2)\Rightarrow x_1=x_2$. No two arrows land on the same point. (Graph: every horizontal line cuts at most once.)
- **Onto (surjective):** range = codomain — every $y\in B$ is hit by some $x$. No point of $B$ is left out. The opposite case — when at least one $y\in B$ is missed, so range is *smaller* than the codomain — is called an **into** function. So "into" just means "not onto".
- **Bijective:** both one-one and onto — a perfect pairing. Only bijections are invertible.

For finite sets with $n(A)=p$, $n(B)=q$: the number of one-one functions is $\dfrac{q!}{(q-p)!}$ (needs $p\le q$); a bijection needs $p=q$ and there are $p!$ of them.

### Even and odd functions

Defined by symmetry, for a domain symmetric about $0$:

$$\text{even: } f(-x)=f(x) \ \ (\text{graph symmetric in the } y\text{-axis}), \qquad \text{odd: } f(-x)=-f(x)\ \ (\text{symmetric about the origin}).$$

$x^2, \cos x, |x|$ are even; $x^3, \sin x, x$ are odd. Most functions are neither. Any function on a symmetric domain splits uniquely as even-part + odd-part: $f(x)=\tfrac12[f(x)+f(-x)]+\tfrac12[f(x)-f(-x)]$.

### Composition and inverse

**Composition** chains two functions: $(f\circ g)(x) = f\big(g(x)\big)$ — do $g$ first, then $f$. It needs the range of $g$ to sit inside the domain of $f$, and it is **not** commutative: $f\circ g \ne g\circ f$ in general. It *is* associative: $f\circ(g\circ h)=(f\circ g)\circ h$.

The **inverse** $f^{-1}$ exists iff $f$ is a **bijection**, and it undoes $f$:

$$f^{-1}(f(x))=x \quad\text{and}\quad f(f^{-1}(y))=y.$$

To find it, set $y=f(x)$ and solve for $x$ in terms of $y$. The graph of $f^{-1}$ is the reflection of the graph of $f$ across the line $y=x$. A useful flip: $(f\circ g)^{-1}=g^{-1}\circ f^{-1}$ (socks-then-shoes, reversed). The inverse trig functions of [[math-09-inverse-trig]] exist *only* because we restrict $\sin,\cos,\tan$ to intervals where they become bijective.

### Algebra of functions — adding, subtracting, multiplying, dividing

Composition isn't the only way to combine functions. If $f$ and $g$ are both real-valued, you can also combine them *value by value* — feed the same $x$ into both, then do ordinary arithmetic on the two numbers that come out. This gives four new functions:

$$(f+g)(x) = f(x)+g(x),\quad (f-g)(x)=f(x)-g(x),\quad (fg)(x)=f(x)\,g(x),\quad \left(\tfrac{f}{g}\right)(x)=\frac{f(x)}{g(x)}.$$

The catch is the **domain**. For the first three, $x$ must be legal for *both* $f$ and $g$ — so the new domain is the **intersection** of the two domains, $\text{dom}(f)\cap\text{dom}(g)$. For the quotient $f/g$ you need the same intersection *and* you must throw out every $x$ where $g(x)=0$ (you can't divide by zero). You can also scale a function by a constant: $(cf)(x)=c\,f(x)$. These are exactly the "plus, minus, times, divide" you already do with numbers — just done to whole functions at once. (Don't confuse $fg$, the *product* $f(x)g(x)$, with $f\circ g$, the *composition* $f(g(x))$ — they are completely different.)

### Standard functions you must recognise on sight

| Function | Rule | Domain | Range |
|---|---|---|---|
| Polynomial | $a_0+a_1x+\dots+a_nx^n$ | $\mathbb{R}$ | depends on degree |
| Power | $x^n$ ($n$ a fixed real) | depends on $n$ | depends on $n$ |
| Modulus | $\lvert x\rvert = \begin{cases}x,&x\ge 0\\ -x,&x<0\end{cases}$ | $\mathbb{R}$ | $[0,\infty)$ |
| Greatest integer | $\lfloor x\rfloor$ = largest integer $\le x$ | $\mathbb{R}$ | $\mathbb{Z}$ |
| Exponential | $a^x,\ a>0,\ a\ne 1$ | $\mathbb{R}$ | $(0,\infty)$ |
| Logarithm | $\log_a x$ | $(0,\infty)$ | $\mathbb{R}$ |
| Signum | $\operatorname{sgn}(x)=\dfrac{x}{\lvert x\rvert}$ for $x\ne 0$, $0$ at $0$ | $\mathbb{R}$ | $\{-1,0,1\}$ |

Note $\log_a x$ and $a^x$ are **inverses** of each other (reflections across $y=x$), which is why $\log$ undoes exponentiation. The trig functions of [[math-08-trigonometry]] join this gallery.

## Worked examples

**Example 1 — Domain and range.** Find the domain and range of $f(x)=\sqrt{9-x^2}$.

For the square root to be real we need the inside $\ge 0$:
$$9 - x^2 \ge 0 \;\Rightarrow\; x^2 \le 9 \;\Rightarrow\; -3 \le x \le 3.$$
So **domain** $=[-3,3]$. As $x$ ranges over $[-3,3]$, $9-x^2$ ranges over $[0,9]$, so $\sqrt{9-x^2}$ ranges over $[0,3]$. **Range** $=[0,3]$. (Geometrically this is the upper half of the circle $x^2+y^2=9$.)

**Example 2 — One-one and onto proof.** Show $f:\mathbb{R}\to\mathbb{R}$, $f(x)=3x-7$, is a bijection and find $f^{-1}$.

*One-one:* suppose $f(x_1)=f(x_2)$. Then $3x_1-7=3x_2-7 \Rightarrow 3x_1=3x_2 \Rightarrow x_1=x_2$. Injective. ✓

*Onto:* take any $y\in\mathbb{R}$ (the codomain). Solve $y=3x-7$: $x=\dfrac{y+7}{3}$, which is a real number, and $f\!\left(\dfrac{y+7}{3}\right)=3\cdot\dfrac{y+7}{3}-7=y$. So every $y$ is hit. Surjective. ✓

Bijective $\Rightarrow$ invertible. Swapping the roles, $f^{-1}(x)=\dfrac{x+7}{3}$.

**Example 3 — Composition.** Let $f(x)=x^2+1$ and $g(x)=2x-3$. Find $(f\circ g)(x)$, $(g\circ f)(x)$, and confirm they differ.

$$(f\circ g)(x) = f(g(x)) = f(2x-3) = (2x-3)^2 + 1 = 4x^2 - 12x + 10.$$
$$(g\circ f)(x) = g(f(x)) = g(x^2+1) = 2(x^2+1) - 3 = 2x^2 - 1.$$
Different polynomials, so $f\circ g \ne g\circ f$ — order of composition matters.

**Example 4 — Counting with Venn / inclusion–exclusion.** In a class of $50$ students, $30$ play cricket, $25$ play football, and $12$ play both. How many play at least one? How many play neither?

At least one:
$$n(C\cup F) = n(C)+n(F)-n(C\cap F) = 30 + 25 - 12 = 43.$$
Neither $= 50 - 43 = 7$. (The "$-12$" undoes the double-count of the $12$ who appear in both circles.)

## Common traps

- **Codomain $\ne$ range.** $f:\mathbb{R}\to\mathbb{R}$, $f(x)=x^2$ has codomain $\mathbb{R}$ but range $[0,\infty)$. It is **not** onto. Always check "is every codomain value actually produced?" before calling a function surjective.
- **Forgetting domain restrictions.** $\sqrt{\,\cdot\,}$ needs its argument $\ge 0$; $\log(\cdot)$ needs its argument **strictly** $>0$; a denominator needs $\ne 0$. Combine all restrictions (intersect them) for the true domain.
- **$\sqrt{x^2}=\lvert x\rvert$, not $x$.** The principal square root is non-negative, so $\sqrt{(-4)^2}=\sqrt{16}=4=\lvert -4\rvert$. Writing $\sqrt{x^2}=x$ silently assumes $x\ge 0$ and loses solutions.
- **$\varnothing$ vs $\{\varnothing\}$ vs $\{0\}$.** The first is empty ($n=0$); the second has one element ($n=1$); the third has one element which is the number $0$. They are three different sets.
- **Order of composition.** $(f\circ g)(x)$ means apply $g$ *first*. Reading it left-to-right ("$f$ then $g$") is the classic sign error.
- **Reflexive needs *every* element.** A relation isn't reflexive just because *some* $a$ has $aRa$; it must hold for **all** $a$ in the set.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — If $n(A)=4$, how many subsets and how many proper subsets does $A$ have? How many relations are there from $A$ to a set $B$ with $n(B)=3$?</summary>

Subsets: $2^4 = 16$. Proper subsets: $16 - 1 = 15$ (exclude $A$ itself). Relations from $A$ to $B$: subsets of $A\times B$, and $n(A\times B)=4\times 3=12$, so $2^{12}=4096$.

</details>

<details class="check"><summary>Checkpoint 2 — Find the domain of $f(x)=\dfrac{1}{\sqrt{x-2}} + \log(5-x)$.</summary>

Two restrictions, both must hold. $\sqrt{x-2}$ in a denominator needs $x-2>0$ (strict, since it can't be $0$), i.e. $x>2$. The log needs $5-x>0$, i.e. $x<5$. Intersect: $2 < x < 5$, so domain $=(2,5)$.

</details>

<details class="check"><summary>Checkpoint 3 — Is $R=\{(a,b): a-b \text{ is even}\}$ on $\mathbb{Z}$ an equivalence relation?</summary>

Reflexive: $a-a=0$ is even. ✓ Symmetric: if $a-b$ is even then $b-a=-(a-b)$ is even. ✓ Transitive: if $a-b$ and $b-c$ are even, their sum $a-c=(a-b)+(b-c)$ is even. ✓ All three hold, so **yes** — it's an equivalence relation, splitting $\mathbb{Z}$ into two classes: evens and odds.

</details>

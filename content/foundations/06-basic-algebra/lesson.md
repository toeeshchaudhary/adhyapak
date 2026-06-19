# Basic Algebra (Expressions & Linear Equations)

> Algebra is just arithmetic done with a blindfold on — you do the same four operations you already know, but on numbers you *haven't been told yet*. That single move, **using a letter to stand for an unknown number**, is the grammar of every formula you'll ever meet: $v = u + at$, $PV = nRT$, $E = mc^2$. Learn to speak it fluently here and the rest of JEE becomes *translation*, not invention.

**Prerequisites:** [[found-02-fractions-decimals]]

## The big idea

Suppose I'm thinking of a number. I tell you: *"if you double it and add three, you get eleven."* You don't know my number yet — but you can **find** it. That mystery number deserves a name, so we call it $x$. The sentence becomes a tidy line of symbols:

$$2x + 3 = 11.$$

That's the whole of algebra in one breath: **a letter is just a number we don't know yet**, and an **equation** is a sentence claiming two things are equal.

The second picture to hold in your head is a **balance scale**. The $=$ sign is the pivot. Whatever sits on the left weighs exactly the same as whatever sits on the right. So the golden rule is simply:

> **Whatever you do to one side, do to the other** — and the scale stays level.

Take $3$ off both pans: $2x = 8$. Halve both pans: $x = 4$. Done. Every technique in this chapter is a polite way of keeping that scale balanced while you wrestle the unknown into the open.

## Build-up

### Variables and expressions

A **variable** is a letter that holds a number's place — $x$, $y$, $t$, $n$, whatever. An **expression** is any legal combination of numbers, variables, and operations *with no equals sign*: it's a recipe, not a claim. Examples: $3x$, $\;2x + 5$, $\;a^2 - b$, $\;\dfrac{p+q}{2}$.

A crucial reading habit: **$3x$ means $3 \times x$.** In algebra we drop the multiplication sign between a number and a letter (and between two letters: $xy$ means $x \times y$). The number stuck to the front, the $3$, is doing repeated addition exactly as in [[found-02-fractions-decimals]] — $3x = x + x + x$.

To **evaluate** an expression you substitute a value and compute. If $x = 4$, then $3x + 5 = 3(4) + 5 = 17$.

### Terms, coefficients, constants

Break an expression at its $+$ and $-$ signs (the sign travels *with* the piece on its right). Each chunk is a **term**:

$$7x^2 \;\underbrace{-}_{} 4x \;+\; 9.$$

- A **coefficient** is the number multiplying the variable part. In $-4x$ the coefficient is $-4$ (the sign belongs to it).
- A **constant** is a lone number with no variable — here, $9$. It never changes when $x$ changes.

So $7x^2 - 4x + 9$ has three terms, coefficients $7$ and $-4$, and constant $9$.

### Like terms and combining them

**Like terms** have the *exact same variable part* (same letters, same powers). $3x$ and $5x$ are alike; so are $2y^2$ and $-7y^2$. But $3x$ and $3x^2$ are **not** — different powers — and neither are $3x$ and $3y$.

You may only add or subtract like terms, and when you do, you just add the coefficients — because $3x + 5x$ is "three of something plus five of something" $= 8x$. (You'd never claim $3$ apples $+ 5$ apples $= 8$ *oranges*; the "apple" is the variable part and it stays put.)

$$4x + 7 - x + 2 = (4x - x) + (7 + 2) = 3x + 9.$$

Unlike terms simply stand side by side: $3x + 2y$ is already as simple as it gets.

### The distributive law and expanding brackets

The one law that powers all of expansion:

$$a(b + c) = ab + ac.$$

The factor outside *multiplies into every term inside*. Picture a $a$-tall rectangle split into a $b$-wide and a $c$-wide part: its area is $a(b+c)$, and also $ab + ac$. Same area, two names.

$$3(x + 4) = 3x + 12, \qquad 2x(x - 5) = 2x^2 - 10x.$$

**Watch the sign.** A minus outside flips *every* term inside:

$$-(x - 7) = -x + 7, \qquad -2(3x - 4) = -6x + 8.$$

Two brackets multiply term-by-term (every term in the first hits every term in the second) — "FOIL" if you like the mnemonic:

$$(x + 2)(x + 3) = x^2 + 3x + 2x + 6 = x^2 + 5x + 6.$$

### The algebraic identities

Certain expansions show up so often that you memorise them as **identities** — equalities true for *all* values. They are not new magic; each is just the distributive law tidied up, but recognising them on sight saves real time.

$$(a+b)^2 = a^2 + 2ab + b^2$$
$$(a-b)^2 = a^2 - 2ab + b^2$$
$$a^2 - b^2 = (a+b)(a-b) \quad \text{(difference of two squares)}$$
$$(a+b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$$
$$(a-b)^3 = a^3 - 3a^2b + 3ab^2 - b^3$$
$$(a+b+c)^2 = a^2 + b^2 + c^2 + 2ab + 2bc + 2ca$$

Read $(a+b)^2$ slowly: it is $(a+b)(a+b)$, and expanding term-by-term gives $a^2 + ab + ba + b^2 = a^2 + 2ab + b^2$. The middle $2ab$ is the part beginners forget — burn it in now (see Common traps). These same identities reappear the instant you meet [[found-07-quadratics-intuition]].

A quick numerical flex: $103^2 = (100+3)^2 = 10000 + 600 + 9 = 10609$, in your head.

### Factorising — running the expansions backwards

**Factorising** means writing an expression as a **product** of simpler factors — the reverse of expanding. Three tools cover most cases:

**1. Common factor.** Pull out what every term shares:
$$6x^2 + 9x = 3x(2x + 3).$$
(Both terms contain a $3$ and an $x$.) Always check for this *first*.

**2. Grouping.** When there's no single common factor, group terms in pairs:
$$x^2 + 3x + 2x + 6 = x(x+3) + 2(x+3) = (x+3)(x+2).$$
The bracket $(x+3)$ emerges as the shared factor.

**3. Using identities.** Spot a pattern and apply an identity in reverse:
$$x^2 - 16 = x^2 - 4^2 = (x+4)(x-4),$$
$$x^2 + 6x + 9 = (x+3)^2.$$

### Solving linear equations in one variable — the balance method

A **linear** equation has the variable only to the first power (no $x^2$, no $\sqrt{x}$). To solve it, undo operations *in reverse*, keeping the scale level. Solve $2x + 3 = 11$:

$$2x + 3 = 11 \quad\xrightarrow{\;-3\text{ both sides}\;}\quad 2x = 8 \quad\xrightarrow{\;\div 2\text{ both sides}\;}\quad x = 4.$$

Check by substituting back: $2(4) + 3 = 11$. ✓ Always check — it's free insurance.

### Transposition — the same move, faster

Doing the identical operation to both sides has a famous shortcut: **a term can jump across the $=$ sign if it flips its operation.** Add becomes subtract, multiply becomes divide:

$$2x + 3 = 11 \;\Rightarrow\; 2x = 11 - 3 \;\Rightarrow\; 2x = 8 \;\Rightarrow\; x = \frac{8}{2} = 4.$$

The $+3$ crossed over as $-3$; the $\times 2$ crossed over as $\div 2$. Transposition is *not* a new rule — it's the balance rule with the bookkeeping hidden. (Which is exactly why sign errors creep in; see Common traps.)

### Equations with fractions

When fractions clutter an equation, **multiply every term by the LCM of the denominators** to clear them — leaning on the fraction skills from [[found-02-fractions-decimals]]. Solve $\dfrac{x}{2} + \dfrac{x}{3} = 5$:

$$\text{LCM of }2,3 = 6: \quad 6\cdot\frac{x}{2} + 6\cdot\frac{x}{3} = 6\cdot 5 \;\Rightarrow\; 3x + 2x = 30 \;\Rightarrow\; 5x = 30 \;\Rightarrow\; x = 6.$$

### Simultaneous linear equations

Now *two* unknowns, $x$ and $y$. One equation isn't enough to pin both down — you need **two** equations holding at once. Two methods:

**Substitution** — solve one equation for one letter, plug into the other.
$$y = x + 1 \qquad\text{and}\qquad 2x + y = 7.$$
Substitute $y = x+1$ into the second: $2x + (x+1) = 7 \Rightarrow 3x + 1 = 7 \Rightarrow 3x = 6 \Rightarrow x = 2$. Then $y = 2 + 1 = 3$.

**Elimination** — add or subtract the equations to cancel one letter.
$$3x + 2y = 16 \qquad (\text{I})$$
$$x - 2y = 0 \qquad (\text{II})$$
Add (I) and (II): the $+2y$ and $-2y$ cancel, leaving $4x = 16 \Rightarrow x = 4$. Back-substitute into (II): $4 - 2y = 0 \Rightarrow y = 2$.

(When you reach [[math-01-sets-relations-functions]] and later matrices, these same systems get solved wholesale — but the idea never changes: each equation is a constraint, and you need as many constraints as unknowns.)

### A first look at inequalities

Sometimes we know one side is *bigger*, not equal: $<$ (less than), $>$ (greater than), $\le$, $\ge$. You solve inequalities almost exactly like equations — transpose freely for $+$ and $-$. There is **one** new rule:

> **Multiplying or dividing both sides by a *negative* number flips the inequality sign.**

$$-2x < 6 \;\Rightarrow\; x > -3 \quad(\text{divided by }-2,\text{ so }< \text{ became } >).$$

Why? On the number line, $3 < 5$, but their negatives reverse: $-3 > -5$. Negating mirrors the line, so "bigger" and "smaller" swap. (Adding or subtracting never flips it — only multiply/divide by a negative.)

## Worked examples

**Example 1 — expand and simplify.** Simplify $3(2x - 1) - 2(x - 4)$.

Distribute each bracket, minding the negative on the second:
$$3(2x-1) = 6x - 3, \qquad -2(x-4) = -2x + 8.$$
Combine like terms:
$$6x - 3 - 2x + 8 = (6x - 2x) + (-3 + 8) = 4x + 5.$$

**Example 2 — equation with fractions.** Solve $\dfrac{x+1}{2} - \dfrac{x-2}{3} = 2$.

LCM of $2$ and $3$ is $6$; multiply every term by $6$:
$$6\cdot\frac{x+1}{2} - 6\cdot\frac{x-2}{3} = 6\cdot 2 \;\Rightarrow\; 3(x+1) - 2(x-2) = 12.$$
Expand (careful: $-2(x-2) = -2x + 4$):
$$3x + 3 - 2x + 4 = 12 \;\Rightarrow\; x + 7 = 12 \;\Rightarrow\; x = 5.$$
Check: $\frac{6}{2} - \frac{3}{3} = 3 - 1 = 2$. ✓

**Example 3 — word problem.** *A father is three times as old as his son. In $12$ years he will be twice as old. Find their present ages.*

Translate into algebra. Let the son's age be $s$. Then the father's age is $3s$.
In $12$ years: son is $s + 12$, father is $3s + 12$, and the father is then *twice* the son:
$$3s + 12 = 2(s + 12).$$
Solve:
$$3s + 12 = 2s + 24 \;\Rightarrow\; 3s - 2s = 24 - 12 \;\Rightarrow\; s = 12.$$
So the son is $12$ and the father is $3 \times 12 = 36$. Check: in $12$ years they're $24$ and $48$ — and $48 = 2 \times 24$. ✓

**Example 4 — simultaneous equations.** Solve
$$2x + 3y = 13 \qquad (\text{I})$$
$$3x - y = 3 \qquad (\text{II}).$$

Elimination is tidiest. Multiply (II) by $3$ so the $y$-terms match in size:
$$9x - 3y = 9 \qquad (\text{II}')$$
Now add (I) and (II') — the $+3y$ and $-3y$ cancel:
$$(2x + 9x) + (3y - 3y) = 13 + 9 \;\Rightarrow\; 11x = 22 \;\Rightarrow\; x = 2.$$
Back-substitute into (II): $3(2) - y = 3 \Rightarrow 6 - y = 3 \Rightarrow y = 3.$
Check in (I): $2(2) + 3(3) = 4 + 9 = 13$. ✓ Solution: $x = 2,\; y = 3$.

## Common traps

- **$(a+b)^2 \ne a^2 + b^2$.** The square of a sum is *not* the sum of squares — you owe the middle term $2ab$. Test with numbers: $(2+3)^2 = 25$, but $2^2 + 3^2 = 13$. Whenever you "feel" the urge to square term-by-term, stop and expand the bracket honestly.
- **Sign errors on transposition.** A term must *flip* its operation as it crosses the $=$. $x + 5 = 2$ gives $x = 2 - 5 = -3$, never $x = 2 + 5$. When unsure, fall back to the balance method and actually subtract from both sides.
- **Distributing a negative.** $-(x - 3)$ is $-x + 3$, **not** $-x - 3$. The minus hits *every* term inside, flipping each sign. Same for $-2(x - 4) = -2x + 8$.
- **Combining unlike terms.** $3x + 2x^2$ is *not* $5x^3$ or $5x^2$ — different powers can't merge. Only stack terms whose variable parts are identical.
- **Forgetting to flip an inequality.** Dividing $-2x < 6$ by $-2$ gives $x > -3$, not $x < -3$. The sign flips *only* for multiply/divide by a negative.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — Expand and simplify $(x+5)^2 - (x-3)(x+3)$.</summary>

Use the identities. $(x+5)^2 = x^2 + 10x + 25$, and $(x-3)(x+3) = x^2 - 9$ (difference of squares).
$$\big(x^2 + 10x + 25\big) - \big(x^2 - 9\big) = 10x + 34.$$
The $x^2$ terms cancel; mind the minus distributing onto the $-9$, which becomes $+9$.

</details>

<details class="check"><summary>Checkpoint 2 — Solve $\dfrac{2x - 1}{3} = \dfrac{x + 4}{2}$.</summary>

Cross-multiply (or multiply both sides by $6$): $2(2x - 1) = 3(x + 4)$.
$$4x - 2 = 3x + 12 \;\Rightarrow\; 4x - 3x = 12 + 2 \;\Rightarrow\; x = 14.$$
Check: LHS $= \frac{27}{3} = 9$, RHS $= \frac{18}{2} = 9$. ✓

</details>

<details class="check"><summary>Checkpoint 3 — Solve the system $x + y = 10$, $\;x - y = 4$.</summary>

Add the two equations: the $y$-terms cancel, giving $2x = 14 \Rightarrow x = 7$.
Subtract instead (or substitute): $7 + y = 10 \Rightarrow y = 3$.
Solution: $x = 7,\; y = 3$. Check: $7 + 3 = 10$ ✓ and $7 - 3 = 4$ ✓.

</details>

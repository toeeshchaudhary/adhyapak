# Permutations & Combinations

> A suitcase number-lock with 4 wheels, digits 0–9, no repeats — how many secret codes does a thief have to try? P&C is the art of counting *enormous* sets of possibilities **without ever writing them down**, and it powers everything from password security to the [[math-20-probability]] of a poker hand.

**Prerequisites:** [[found-01-arithmetic]]

## The big idea

Counting sounds like the most childish thing in mathematics — and for small sets it is: just list them and tally. But how many ways can you seat 10 people in a row? That's $3{,}628{,}800$ arrangements. List those by hand and you'll die before you finish. The whole subject of **Permutations and Combinations** is one beautiful idea:

> **Break a complicated count into a sequence of simple choices, then multiply.**

Two questions decide *everything* you do in this chapter:

1. **Does order matter?** "AB" vs "BA" — are they different things or the same thing? If order matters you're counting **permutations** (arrangements). If it doesn't, you're counting **combinations** (selections).
2. **Can things repeat?** Can a digit be reused, can you pick the same person twice?

Get those two answers straight before you reach for any formula, and half of P&C is already won. The rest is bookkeeping.

## Build-up

### The Fundamental Principle of Counting (the multiplication rule)

Mohan owns 3 pants and 2 shirts. An outfit = one pant **and** one shirt. For each of the 3 pants he has 2 shirt-choices, so there are $3 \times 2 = 6$ outfits. That's the whole engine:

> **Multiplication principle.** If a task is done in stages, and stage 1 can happen in $m$ ways, stage 2 in $n$ ways (whatever you chose first), $\dots$, then the whole task happens in $m \times n \times \cdots$ ways.

The keyword that triggers multiplication is **"AND"** (do this *and then* that). The companion rule handles **"OR"**:

> **Addition principle.** If a task falls into *separate, non-overlapping* cases — do it *this way* **OR** *that way* — add the counts of the cases.

A 2-digit even number from $\{1,2,3,4,5\}$ with repetition allowed: the units digit must be $2$ or $4$ ($2$ ways) **and** the tens digit is anything ($5$ ways) $\Rightarrow 2\times 5 = 10$. Notice we filled the **most restricted slot first** — a habit that saves you constantly.

### Factorials — packaging a descending product

Arrange all 4 letters of ROSE: fill 4 slots. First slot $4$ ways, then $3$, then $2$, then $1$: $4\times3\times2\times1 = 24$. This descending product is so common it gets a name:

$$n! = 1 \times 2 \times 3 \times \cdots \times n, \qquad n! = n\,(n-1)!$$

We **define** $0! = 1$ — not by magic, but because it makes every formula below work cleanly (arranging zero objects: there's exactly *one* way, "do nothing"). Factorials explode fast: $5!=120$, $10!\approx 3.6$ million, $13! > 6$ billion. The trick for simplifying ratios is to *cancel from the top*:

$$\frac{7!}{5!} = \frac{7\times 6\times \cancel{5!}}{\cancel{5!}} = 42.$$

Never expand a big factorial — peel it down to the smaller one and cancel.

### Permutations of distinct objects: $^nP_r$

How many ways to fill $r$ ordered slots from $n$ distinct objects, no repeats? Slot 1: $n$ ways; slot 2: $n-1$; $\dots$; slot $r$: $n-(r-1)$. Multiply:

$$^nP_r = n(n-1)(n-2)\cdots(n-r+1) = \frac{n!}{(n-r)!}, \qquad 0 \le r \le n.$$

The $\frac{n!}{(n-r)!}$ form just "completes" the descending product and divides off the tail you didn't use. Special cases worth memorising:

$$^nP_n = n!, \qquad ^nP_0 = 1, \qquad ^nP_1 = n.$$

If **repetition is allowed**, every slot has all $n$ choices, so the count is simply $n^r$ (e.g. a 4-digit PIN, repeats allowed: $10^4 = 10000$).

### Combinations: $^nC_r$ — when order stops mattering

A *team* of 2 from $\{X,Y,Z\}$: $XY$ and $YX$ are the **same** team. Selections where order is irrelevant are **combinations**. The link to permutations is gorgeous: every *selection* of $r$ objects can be *arranged* internally in $r!$ ways, so arrangements overcount selections by a factor of $r!$:

$$^nP_r = {}^nC_r \times r! \;\Longrightarrow\; \boxed{\,^nC_r = \frac{^nP_r}{r!} = \frac{n!}{r!\,(n-r)!}\,}$$

This $\dfrac{n!}{r!(n-r)!}$ is the **binomial coefficient**, also written $\binom{n}{r}$ — and it's literally the coefficient in $(a+b)^n$, the bridge into [[math-06-binomial]].

Three identities you will use constantly:

- **Symmetry:** $^nC_r = {}^nC_{n-r}$. *Choosing* $r$ to keep is the same as *choosing* $n-r$ to throw away. So $^{50}C_{48} = {}^{50}C_{2} = 1225$ — never compute the hard one.
- **Pascal's rule:** $^nC_r + {}^nC_{r-1} = {}^{n+1}C_r$. (Fix one new object: either it's in your selection or it isn't.) This builds Pascal's triangle.
- **The "equation" trap:** $^nC_a = {}^nC_b \Rightarrow a=b \ \text{or}\ a+b=n$. Always give *both* answers.

Also handy: $^nC_0 = {}^nC_n = 1$, and the total over all sizes is $\sum_{r=0}^{n} {}^nC_r = 2^n$ — the number of **subsets** of an $n$-set (each element is in-or-out, $2$ choices each).

### Permutations with repeated (identical) objects

Arrange the letters of ROOT. The two O's are identical. Pretend they're $O_1, O_2$: that gives $4!$ arrangements, but each *real* word is counted $2!$ times (swap the O's, nothing changes). So divide:

$$\frac{4!}{2!} = 12.$$

In general, arranging $n$ objects where $p_1$ are alike of one kind, $p_2$ of another, $\dots$, $p_k$ of a $k$-th kind:

$$\frac{n!}{p_1!\,p_2!\cdots p_k!}.$$

This is the **multinomial coefficient**. INDEPENDENCE (12 letters: N×3, E×4, D×2) arranges in $\dfrac{12!}{3!\,4!\,2!} = 1{,}663{,}200$ ways.

### Circular permutations

Seating $n$ people around a *round* table: a rotation isn't a new arrangement (everyone keeps the same neighbours). Of the $n!$ linear arrangements, each circular one is counted $n$ times (one per rotation), so:

$$\text{circular arrangements} = \frac{n!}{n} = (n-1)!.$$

If the table can also be **flipped** (clockwise = anticlockwise, e.g. a necklace or garland of beads), each is counted *twice more*, giving $\dfrac{(n-1)!}{2}$.

### The toolkit of standard restriction tricks

Most JEE problems are the formulas above wrapped in a constraint. Master these moves:

- **"Together" → glue (the bundle method).** If a group of $k$ items must stay together, tie them into one super-item: arrange the $(n-k+1)$ units, then $\times\, k!$ for the internal order of the bundle. DAUGHTER with all 3 vowels together: $6!\times 3! = 4320$.
- **"Never together" → complement.** $(\text{total}) - (\text{all together})$. Vowels never together in DAUGHTER: $8! - 6!\cdot 3! = 36000$.
- **"No two together" → the gap (slot) method.** Place the unrestricted items first, then drop the restricted ones into the *gaps* between them. 5 girls, 3 boys, no two boys adjacent: seat girls in $5!$ ways, creating $6$ gaps $\times\;\_\;\times\;\_\;\times\dots$, choose 3 gaps in order $^6P_3$: total $5!\times {}^6P_3 = 14400$.
- **"At least / at most" → cases + addition,** or *complement*. "At least one" is often fastest as $(\text{total}) - (\text{none})$.
- **Forbidden leading zero.** For "how many $k$-digit numbers", subtract arrangements with $0$ in the front, or fill the leading slot with non-zero digits first.

### Distribution, division into groups & the multinomial

Counting *who gets what* is permutations/combinations in disguise.

- **Distinct objects into distinct boxes, each box any size, repetition of box allowed:** each of $n$ objects independently picks one of $r$ boxes $\Rightarrow r^n$.
- **Dividing $n$ distinct objects into groups of fixed sizes $p, q, r$ (with $p+q+r=n$):**
 - **Distinguishable groups** (e.g. labelled boxes): $\dfrac{n!}{p!\,q!\,r!}$.
 - **Indistinguishable groups of equal size:** divide further by $m!$ if $m$ groups are the same size. Splitting 6 things into 3 *unlabelled* pairs: $\dfrac{6!}{2!\,2!\,2!}\cdot\dfrac{1}{3!} = 15$.
- **Identical objects into distinct boxes (stars and bars).** Distributing $n$ *identical* items into $r$ boxes = number of non-negative integer solutions of $x_1+x_2+\cdots+x_r = n$, which is
$$^{n+r-1}C_{r-1}.$$
Require each box $\ge 1$? Hand out one to each first, then distribute the remaining $n-r$: $^{n-1}C_{r-1}$.

### Number-theory spin-offs

P&C quietly answers divisor questions. If $N = p^a q^b r^c$ (prime factorisation), then forming a divisor means choosing each prime's exponent independently ($a+1$ choices for $p$'s power $0..a$, etc.):

$$\text{number of divisors} = (a+1)(b+1)(c+1).$$

The same independence logic gives the *sum* of divisors as a product of geometric series $\big(1+p+\cdots+p^a\big)\cdots$ — a neat hand-off to [[math-04-sequences-series]].

### Derangements (no object in its own place)

How many ways can $n$ letters go into $n$ envelopes so that **no** letter lands in its correct envelope? By inclusion–exclusion:

$$D_n = n!\left(1 - \frac{1}{1!} + \frac{1}{2!} - \frac{1}{3!} + \cdots + \frac{(-1)^n}{n!}\right).$$

Small values to recognise: $D_1=0,\ D_2=1,\ D_3=2,\ D_4=9,\ D_5=44$. Inclusion–exclusion itself — $|A\cup B| = |A|+|B|-|A\cap B|$, generalised — is the universal escape hatch when "OR"-cases overlap, and it reappears throughout [[math-20-probability]] and [[math-01-sets-relations-functions]].

## Worked examples

**Example 1 — order matters, watch the leading zero.** How many numbers between $100$ and $1000$ use the digits $\{0,1,2,3,4,5\}$ with no repetition?

These are 3-digit numbers. Naively that's $^6P_3 = 120$ arrangements, but this includes "numbers" like $042$ where $0$ leads (really 2-digit). Count and remove those: fix $0$ in the hundreds slot, arrange 2 of the remaining 5 digits, $^5P_2 = 20$. So
$$^6P_3 - {}^5P_2 = 120 - 20 = 100.$$
*(Alternative front-loading: hundreds digit non-zero $5$ ways, then $5$ ways, then $4$ ways $=5\cdot5\cdot4 = 100$.)*

**Example 2 — identical letters + a "together" constraint.** In how many arrangements of INDEPENDENCE do all the vowels occur together?

The word has 12 letters: N×3, D×2, E×4, plus I, P, C (one each). The vowels are the 4 E's and the 1 I $=5$ vowels; the consonants are N,N,N,D,D,P,C $=7$ of them. Glue the 5 vowels into one bundle. Now arrange $8$ units (the bundle + those 7 consonants) — but the consonants repeat, so we divide by their repeats: $\dfrac{8!}{3!\,2!}$ (for the 3 N's and 2 D's). Inside the bundle the 5 vowels (4 E's, 1 I) arrange in $\dfrac{5!}{4!}$ ways. Multiply:
$$\frac{8!}{3!\,2!}\times\frac{5!}{4!} = 3360 \times 5 = 16800.$$

**Example 3 — combinations with "at least", by cases.** A committee of 5 is chosen from 4 girls and 7 boys, requiring **at least 3 girls**. How many committees?

Order doesn't matter → combinations. "At least 3 girls" with only 4 girls available means exactly 3 or exactly 4 girls:
- 3 girls + 2 boys: $^4C_3 \cdot {}^7C_2 = 4\cdot 21 = 84$.
- 4 girls + 1 boy: $^4C_4 \cdot {}^7C_1 = 1\cdot 7 = 7$.

By the addition principle: $84 + 7 = 91$.

**Example 4 — dictionary rank (combining everything).** If all permutations of the letters of AGAIN are listed alphabetically, what is the $50$th word?

Letters: A, A, G, I, N (A repeats). Total words $=\dfrac{5!}{2!}=60$. Go letter-by-letter from the left, alphabetical order A < G < I < N:
- Words starting with **A**: fix A, arrange A,G,I,N $=4! = 24$. (covers ranks 1–24)
- Words starting with **G**: fix G, arrange A,A,I,N $=\dfrac{4!}{2!}=12$. (ranks 25–36)
- Words starting with **I**: similarly $12$. (ranks 37–48)

So 48 words are exhausted; the 49th and 50th start with **N**. Fix N, remaining A,A,I,G alphabetical: $49$th $=$ NAAGI, $50$th $=$ **NAAIG**.

## Common traps

- **Confusing permutation with combination.** Teams, committees, handshakes, chords, subsets, selecting → **combination** (order irrelevant). Arrangements, words, rankings, numbers, seating, signals → **permutation**. Read for the word *order*.
- **Forgetting to divide out identical objects.** $^nP_r$ and $n!$ assume **distinct** items. Repeated letters/discs need the $\dfrac{n!}{p_1!\cdots p_k!}$ correction — otherwise you overcount.
- **The $^nC_a={}^nC_b$ single-answer slip.** It gives $a=b$ **OR** $a+b=n$. JEE loves the case you forget.
- **Leading zeros in "number" problems.** A 3-digit number can't start with $0$; always patch this.
- **Circular off-by-one.** Round table is $(n-1)!$, not $n!$; a *necklace/garland* (flips allowed) halves it again to $\dfrac{(n-1)!}{2}$.
- **Double-counting in "at least" by overlapping cases.** Either split into *disjoint* exact cases and add, or use the clean complement $(\text{total})-(\text{none})$ — never both halfway.
- **Equal-sized indistinguishable groups.** Dividing into groups of equal size needs the extra $\div\, m!$ for the $m$ interchangeable groups. Distributing those same groups to *named* people does **not**.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — How many 4-letter "words" (no repeats) can be formed from the 10 letters A–J, and how does that compare to selecting 4 of them?</summary>

Arrangements (order matters): $^{10}P_4 = \dfrac{10!}{6!} = 10\cdot9\cdot8\cdot7 = 5040$. Selections (order irrelevant): $^{10}C_4 = \dfrac{5040}{4!} = 210$. The factor of $4!=24$ is exactly the internal orderings of each chosen group.

</details>

<details class="check"><summary>Checkpoint 2 — In how many ways can 8 different beads be strung into a necklace?</summary>

Circular *and* flippable (a necklace can be turned over): $\dfrac{(8-1)!}{2} = \dfrac{7!}{2} = 2520$. Round table without flipping would be $7! = 5040$.

</details>

<details class="check"><summary>Checkpoint 3 — How many non-negative integer solutions does $x+y+z = 10$ have?</summary>

Identical units into 3 distinct boxes → stars and bars: $^{n+r-1}C_{r-1} = {}^{10+3-1}C_{3-1} = {}^{12}C_{2} = 66$. (If each variable had to be $\ge 1$, it'd be $^{9}C_{2}=36$.)

</details>

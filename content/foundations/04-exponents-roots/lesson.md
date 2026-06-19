# Exponents & Roots

> The universe runs on numbers that are absurdly big and absurdly small. A single spoonful of water holds about $6.022\times10^{23}$ molecules — write that out and it's a $6$ followed by twenty-three zeros. A silicon transistor is a few nanometres wide, $0.000000003$ m. Exponents are how we *tame* these monsters into something a human hand can write and a brain can compare. And when you need to run the machine **backwards** — "ten to the *what* gives me this number?" — that question is a [[found-05-logarithms|logarithm]]. Roots and logs are both ways of undoing a power. Master exponents and half of high-school algebra stops being scary.

**Prerequisites:** [[found-01-arithmetic]]

## The big idea

Multiplication was a shortcut for repeated addition — $3\times 4$ saved you writing $3+3+3+3$. An **exponent** is the *next* shortcut up: repeated **multiplication**.

$$2^5 = 2\times 2\times 2\times 2\times 2 = 32.$$

We read $2^5$ as "two to the fifth power," or just "two to the five." The small raised number counts *how many copies of the base you multiply together* — nothing more mysterious than that.

And just as subtraction undoes addition and division undoes multiplication, every operation deserves an inverse. The inverse of "raise to a power" comes in **two flavours**, depending on which piece you're hunting for:

- You know the power is $5$ and the answer is $32$, and you want the **base**: that's a **root**. $\sqrt[5]{32}=2$.
- You know the base is $2$ and the answer is $32$, and you want the **exponent**: that's a **logarithm** ($\log_2 32 = 5$), the subject of [[found-05-logarithms]].

This chapter is about exponents and the *root* inverse. Get comfortable here and logs will feel like an old friend in a new hat.

## Build-up

### Powers, base, and index

Every power has three named parts. In $a^n$:

- $a$ is the **base** — the number being multiplied.
- $n$ is the **exponent**, also called the **index** or **power** — how many copies.
- the whole thing $a^n$ is "$a$ raised to the $n$-th power."

So in $7^3 = 343$, the base is $7$, the index is $3$. A couple of special small cases worth saying out loud: $a^1 = a$ (one copy of $a$ is just $a$), and $a^2$, $a^3$ get the pet names **"$a$ squared"** and **"$a$ cubed"** — because $a^2$ is the area of a square of side $a$, and $a^3$ the volume of a cube. The geometry isn't a coincidence; it's where the names came from.

### The laws of exponents

Here's the beautiful part: because exponents are just *bookkeeping for how many copies*, every rule below is something you could rediscover by writing the copies out. Don't memorise blind — see *why* each one is forced.

**Multiplying powers of the same base — add the indices.**

$$a^m \cdot a^n = a^{m+n}$$

Why? $a^2\cdot a^3 = (a\cdot a)\,(a\cdot a\cdot a)$. Count the copies: $2 + 3 = 5$. So $a^2\cdot a^3 = a^5$. Multiplying glues the piles together, and gluing piles means *adding* their counts.

**Dividing powers of the same base — subtract the indices.**

$$\frac{a^m}{a^n} = a^{m-n}$$

Division cancels copies. $\dfrac{a^5}{a^2} = \dfrac{a\cdot a\cdot a\cdot a\cdot a}{a\cdot a} = a^3$, and indeed $5-2 = 3$.

**A power of a power — multiply the indices.**

$$\left(a^m\right)^n = a^{mn}$$

$(a^2)^3$ means "take $a^2$, three times": $(a^2)(a^2)(a^2) = a^{2+2+2}=a^6$, and $2\times 3 = 6$. Three groups of two copies is six copies.

**Be careful** — *adding* indices ($a^m a^n$) and *multiplying* them ($(a^m)^n$) are different operations for different situations. Mixing them up is the single most common slip in this whole topic.

**A power distributes over a product (and a quotient).**

$$(ab)^n = a^n b^n, \qquad \left(\frac{a}{b}\right)^n = \frac{a^n}{b^n}$$

$(2\cdot 3)^2 = 6^2 = 36$, and $2^2\cdot 3^2 = 4\cdot 9 = 36$. They agree because all you're doing is reshuffling factors.

**Anything to the zero is $1$.**

$$a^0 = 1 \quad (a\neq 0)$$

This *looks* like a convention pulled from nowhere, but the division law forces it. $\dfrac{a^3}{a^3} = a^{3-3} = a^0$. But any nonzero thing divided by itself is $1$. So $a^0$ *must* be $1$ for the rules to stay consistent. ($0^0$ is left undefined — a tug-of-war for another day.)

**Negative exponents mean "reciprocal."**

$$a^{-n} = \frac{1}{a^n}$$

Keep the pattern going downward: $2^3=8$, $2^2=4$, $2^1=2$, $2^0=1$ — each step *halves*. Keep halving: $2^{-1}=\tfrac12$, $2^{-2}=\tfrac14$. A negative index doesn't make the number negative; it flips it over into a fraction. Check it against the laws: $\dfrac{a^2}{a^5} = a^{2-5} = a^{-3}$, and writing it out, $\dfrac{a\cdot a}{a\cdot a\cdot a\cdot a\cdot a} = \dfrac{1}{a^3}$. Consistent.

### Fractional exponents are roots

We've handled whole-number and negative indices. What could $a^{1/2}$ possibly mean — half a copy? Let the laws decide. Whatever $a^{1/2}$ is, the power-of-a-power rule demands:

$$\left(a^{1/2}\right)^2 = a^{(1/2)\cdot 2} = a^1 = a.$$

So $a^{1/2}$ is *the number that squares to give $a$* — and that's exactly the **square root**. In general:

$$a^{1/n} = \sqrt[n]{a}, \qquad a^{m/n} = \sqrt[n]{a^m} = \left(\sqrt[n]{a}\right)^m.$$

The bottom of the fraction is which root; the top is the ordinary power. So $8^{2/3} = \left(\sqrt[3]{8}\right)^2 = 2^2 = 4$. Fractional exponents aren't a new idea — they're the *same* laws stretched to cover roots. That's why surds and powers talk to each other so freely.

### Square roots and cube roots

$\sqrt{a}$ (the **square root**) asks: *what number, squared, gives $a$?* $\sqrt{9}=3$ because $3^2=9$. By convention $\sqrt{\ }$ means the **non-negative** root — even though $(-3)^2$ is also $9$, we write $\sqrt9 = 3$, and reach for $-\sqrt9$ when we want the other one.

$\sqrt[3]{a}$ (the **cube root**) asks: *what number, cubed, gives $a$?* $\sqrt[3]{27}=3$. Cube roots are friendlier about signs: $\sqrt[3]{-27}=-3$, because $(-3)^3 = -27$. Odd roots happily handle negatives; even roots of negatives need imaginary numbers, a story for later.

### Surds and simplifying

A **surd** is a root that won't collapse to a tidy number — $\sqrt2$, $\sqrt3$, $\sqrt[3]{5}$. These are *irrational*: their decimals run forever without repeating, so we leave them in root form to stay **exact**. ($\sqrt2 \approx 1.414$ is a rounding; $\sqrt2$ is the truth.)

To **simplify** a surd, pull out perfect-square factors using $\sqrt{ab}=\sqrt a\,\sqrt b$:

$$\sqrt{72} = \sqrt{36\cdot 2} = \sqrt{36}\,\sqrt2 = 6\sqrt2.$$

Hunt for the *largest* perfect square hiding inside. You can only **add** surds that match — they behave like algebra's "like terms":

$$3\sqrt5 + 2\sqrt5 = 5\sqrt5, \qquad \text{but } \sqrt2 + \sqrt3 \text{ stays as it is.}$$

### Rationalising the denominator

Mathematicians dislike a surd in the *bottom* of a fraction — partly tradition, partly because $\frac{1}{1.414\ldots}$ is a nightmare to estimate by hand, while $\frac{1.414\ldots}{2}$ is easy. **Rationalising** means clearing the root out of the denominator.

For a single surd, multiply top and bottom by that surd (which is just multiplying by $1$, so the value is untouched):

$$\frac{1}{\sqrt2} = \frac{1}{\sqrt2}\cdot\frac{\sqrt2}{\sqrt2} = \frac{\sqrt2}{2}.$$

When the denominator is a *sum or difference* like $3+\sqrt2$, multiply by its **conjugate** — the same expression with the middle sign flipped, $3-\sqrt2$. This triggers the difference-of-squares pattern $(x+y)(x-y)=x^2-y^2$, and the cross-terms (and the surd) vanish:

$$\frac{1}{3+\sqrt2} = \frac{1}{3+\sqrt2}\cdot\frac{3-\sqrt2}{3-\sqrt2} = \frac{3-\sqrt2}{3^2-(\sqrt2)^2} = \frac{3-\sqrt2}{9-2} = \frac{3-\sqrt2}{7}.$$

The conjugate trick is a workhorse — it'll show up again in limits and complex numbers.

### Scientific (standard) notation

Now back to those monsters from the hook. **Scientific notation** writes any number as

$$a \times 10^n, \qquad 1 \le |a| < 10,$$

a single digit before the decimal point, times a power of ten. The exponent $n$ is just *how many places the decimal point has shifted*: positive $n$ for big numbers, negative $n$ for tiny ones.

- $6.022\times10^{23}$ — Avogadro's number, the count of particles in a mole ([[chem-01-mole-concept]]). The $10^{23}$ says "shift the point 23 places right."
- $3\times10^{-9}$ — three nanometres, "shift the point 9 places left," i.e. $0.000000003$.

**Operating with it** uses nothing but the exponent laws:

- **Multiply:** multiply the front numbers, *add* the powers of ten.
  $$(2\times10^3)(4\times10^5) = (2\cdot4)\times10^{3+5} = 8\times10^8.$$
- **Divide:** divide the fronts, *subtract* the powers.
  $$\frac{6\times10^7}{3\times10^2} = 2\times10^{5}.$$
- **Re-normalise** if the front falls outside $[1,10)$: $\;35\times10^4 = 3.5\times10^5$.

One honest reason scientists love this form: the front number $a$ openly displays the **significant figures**, while the $10^n$ carries the magnitude separately. Writing $6.0\times10^{23}$ versus $6.022\times10^{23}$ states your precision *without ambiguity* — which is the whole point of how we report measurement uncertainty in [[phy-01-units-errors]].

## Worked examples

**Example 1 — laws of exponents.** Simplify $\dfrac{x^5 \cdot x^{-2}}{x^{4}}$.

Top first: multiplying same base adds indices, $x^5\cdot x^{-2} = x^{5+(-2)} = x^3$. Now divide, subtracting indices:
$$\frac{x^3}{x^4} = x^{3-4} = x^{-1} = \frac1x.$$

**Example 2 — fractional exponents.** Evaluate $16^{3/4}$.

The bottom $4$ is the root, the top $3$ is the power. Take the easy step (the root) first to keep numbers small:
$$16^{3/4} = \left(\sqrt[4]{16}\right)^3 = 2^3 = 8,$$
since $2^4 = 16$. (Doing the power first, $16^3 = 4096$, then $\sqrt[4]{4096}=8$, gives the same answer — but who wants to fourth-root $4096$ by hand?)

**Example 3 — rationalising with a conjugate.** Rationalise $\dfrac{5}{\sqrt7 - \sqrt2}$.

The conjugate of $\sqrt7-\sqrt2$ is $\sqrt7+\sqrt2$. Multiply top and bottom by it:
$$\frac{5}{\sqrt7-\sqrt2}\cdot\frac{\sqrt7+\sqrt2}{\sqrt7+\sqrt2} = \frac{5(\sqrt7+\sqrt2)}{(\sqrt7)^2-(\sqrt2)^2} = \frac{5(\sqrt7+\sqrt2)}{7-2} = \frac{5(\sqrt7+\sqrt2)}{5} = \sqrt7+\sqrt2.$$
The denominator cleared completely — that $5$ cancelled beautifully.

**Example 4 — scientific notation.** A mole contains $6.0\times10^{23}$ molecules. If a sample has $1.5\times10^{22}$ molecules, how many moles is that?

Divide the count by molecules-per-mole — divide the fronts, subtract the powers:
$$\frac{1.5\times10^{22}}{6.0\times10^{23}} = \frac{1.5}{6.0}\times10^{22-23} = 0.25\times10^{-1}.$$
Re-normalise so the front sits in $[1,10)$: $0.25\times10^{-1} = 2.5\times10^{-2}$ moles, i.e. $0.025$ mol. Notice we never wrote a single long string of zeros.

## Common traps

- **The power does *not* split over a sum.** $(a+b)^2 \ne a^2+b^2$. Distributing the power over a *product* is fine ($(ab)^2=a^2b^2$), but over a *sum* you must expand: $(a+b)^2 = a^2 + 2ab + b^2$. The missing $2ab$ has cost more marks than any other error in this chapter. (Numerically: $(3+4)^2 = 49$, while $3^2+4^2 = 25$.)
- **A negative exponent is not a negative number.** $a^{-n} = \frac{1}{a^n}$, a *reciprocal*, not a sign change. $2^{-3} = \frac18$, a small positive number — never $-8$.
- **$\sqrt{a^2} = |a|$, not just $a$.** The radical returns the non-negative root, so $\sqrt{(-5)^2} = \sqrt{25} = 5 = |-5|$. Drop the absolute value and you'll lose sign cases in equations.
- **Adding indices vs. multiplying them.** $a^m\cdot a^n = a^{m+n}$ (multiplying powers → *add*), but $(a^m)^n = a^{mn}$ (power of a power → *multiply*). Pause and ask which situation you're in.
- **You can't add unlike surds.** $\sqrt2 + \sqrt3 \ne \sqrt5$. Roots only combine when they match: $\sqrt2+\sqrt2 = 2\sqrt2$, full stop. (Check: $\sqrt2+\sqrt3 \approx 3.15$, but $\sqrt5\approx 2.24$.)

## Checkpoints

<details class="check"><summary>Checkpoint 1 — Simplify $\dfrac{(2a^3)^2 \cdot a}{4a^4}$.</summary>

Numerator: $(2a^3)^2 = 2^2 (a^3)^2 = 4a^6$, then $\times a$ gives $4a^7$. Divide:
$$\frac{4a^7}{4a^4} = a^{7-4} = a^3.$$
(The $4$s cancel; subtract the indices.)

</details>

<details class="check"><summary>Checkpoint 2 — Rationalise $\dfrac{6}{\sqrt3}$ and simplify.</summary>

Multiply top and bottom by $\sqrt3$:
$$\frac{6}{\sqrt3}\cdot\frac{\sqrt3}{\sqrt3} = \frac{6\sqrt3}{3} = 2\sqrt3.$$

</details>

<details class="check"><summary>Checkpoint 3 — Compute $(3\times10^{-4}) \times (2\times10^{6})$, in proper scientific notation.</summary>

Multiply the fronts, add the powers: $(3\cdot2)\times10^{-4+6} = 6\times10^{2}$. The front $6$ is already in $[1,10)$, so the answer is $6\times10^2$ (that's $600$).

</details>

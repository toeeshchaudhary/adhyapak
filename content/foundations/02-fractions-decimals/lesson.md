# Fractions & Decimals

> The instant you leave whole-number counting, the world speaks in *pieces* — half a litre, a $0.5$ mole ratio, a $1$-in-$6$ probability, a slope of $\frac{3}{4}$. Fractions and decimals are the same idea in two costumes, and they hide inside almost every JEE answer you will ever write.

**Prerequisites:** [[found-01-arithmetic]]

## The big idea

Whole numbers answer *"how many?"* But ask *"how much of one thing?"* and you need a new tool. Cut a pizza into $4$ equal slices and take $3$ of them — you have $\frac{3}{4}$ of a pizza. That symbol is a **fraction**, and it carries two facts at once:

$$\frac{3}{4} \;=\; \frac{\text{how many pieces you took}}{\text{how many equal pieces the whole was cut into}}$$

The bottom number, the **denominator**, names the *size* of each piece (quarters). The top number, the **numerator**, *counts* how many of those pieces you have. So $\frac{3}{4}$ means "three quarter-sized pieces."

Here is the second costume, and the one that unlocks everything later: **a fraction is a division waiting to happen.** $\frac{3}{4}$ is literally $3 \div 4$. Share $3$ pizzas equally among $4$ friends and each gets $\frac{3}{4}$ of a pizza. *Piece of a whole* and *a division* are the same statement — that double meaning is the spine of this entire chapter.

## Build-up

### What a fraction means

A fraction $\dfrac{a}{b}$ needs $b \neq 0$ — you cannot cut a whole into "zero equal pieces," which echoes the *never divide by zero* rule from [[found-01-arithmetic]]. A few sanity anchors:

- $\frac{b}{b} = 1$. Five fifths *is* one whole: $\frac{5}{5} = 1$.
- $\frac{0}{b} = 0$. Zero pieces is nothing, whatever the piece size.
- If numerator $<$ denominator, the fraction is **less than $1$** (a *proper* fraction, $\frac{3}{4}$). If numerator $\geq$ denominator, it's **at least $1$** (an *improper* fraction, $\frac{7}{4}$ — more than a whole pizza).

Picture every fraction as a point on the same number line you already know: $\frac{1}{2}$ sits exactly halfway between $0$ and $1$. Fractions don't replace the number line — they *fill in the gaps between the integers*.

### Equivalent fractions — same point, different name

Cut the pizza into $4$ pieces and take $1$: that's $\frac{1}{4}$. Now cut each of those $4$ into $2$, giving $8$ tiny pieces; the same amount of pizza is now $2$ of them, $\frac{2}{8}$. Nothing physical changed:

$$\frac{1}{4} = \frac{2}{8} = \frac{3}{12} = \frac{25}{100}$$

These are **equivalent fractions** — different names for the *same point* on the number line. The rule behind it:

$$\frac{a}{b} = \frac{a \times k}{b \times k} \qquad (k \neq 0)$$

Multiply top and bottom by the same number and the value is unchanged — because $\frac{k}{k} = 1$, and multiplying by $1$ changes nothing. This single move powers *everything else in the chapter*: comparing, adding, and simplifying are all just "rename the fractions cleverly."

### Simplifying — using the GCD

Run the rule backwards: if top and bottom share a common factor, *divide* it out to get a simpler name. $\frac{6}{8}$: both share a factor of $2$, so $\frac{6}{8} = \frac{6 \div 2}{8 \div 2} = \frac{3}{4}$.

To simplify in one shot, divide by the **greatest common divisor (GCD)** — the biggest number dividing both. For $\frac{18}{24}$, the GCD of $18$ and $24$ is $6$:

$$\frac{18}{24} = \frac{18 \div 6}{24 \div 6} = \frac{3}{4}.$$

A fraction whose numerator and denominator share no common factor (GCD $= 1$) is in **lowest terms**. Always present answers this way — it's expected, and it makes the next computation lighter.

### Comparing fractions

Which is bigger, $\frac{3}{5}$ or $\frac{2}{3}$? You can't compare counts when the *piece sizes differ* — thirds and fifths aren't the same currency. So rename both to a **common denominator**, then just compare the numerators (now they're the same-sized pieces):

$$\frac{3}{5} = \frac{9}{15}, \qquad \frac{2}{3} = \frac{10}{15} \;\Rightarrow\; \frac{2}{3} \text{ is bigger}.$$

A fast shortcut, the **cross-multiply** test: $\frac{a}{b}$ vs $\frac{c}{d}$ — compare $a \times d$ against $b \times c$. Here $3 \times 3 = 9$ vs $5 \times 2 = 10$, so $\frac{2}{3}$ wins. (This works because it's secretly putting both over the common denominator $b \times d$.)

### Adding and subtracting — common denominators and the LCM

You can only add things measured in the *same units*. $\frac{1}{4} + \frac{2}{4}$ is easy — both are quarters — so just add the counts: $\frac{1+2}{4} = \frac{3}{4}$. **Add numerators, keep the denominator.**

When denominators differ, convert to a common one first. The smartest common denominator is the **least common multiple (LCM)** of the denominators — the smallest number both divide into. For $\frac{1}{6} + \frac{3}{8}$, the LCM of $6$ and $8$ is $24$:

$$\frac{1}{6} = \frac{4}{24}, \qquad \frac{3}{8} = \frac{9}{24} \;\Rightarrow\; \frac{4}{24} + \frac{9}{24} = \frac{13}{24}.$$

Subtraction is identical — common denominator, then subtract the numerators: $\frac{3}{8} - \frac{1}{6} = \frac{9}{24} - \frac{4}{24} = \frac{5}{24}$. (If you can't spot the LCM, $b \times d$ always works as *a* common denominator; you'll just have more to simplify at the end.)

### Multiplying — straight across

Multiplication is the easy one — no common denominator needed:

$$\frac{a}{b} \times \frac{c}{d} = \frac{a \times c}{b \times d}.$$

Why? $\frac{2}{3} \times \frac{4}{5}$ means *"two-thirds **of** four-fifths."* Take a square, shade $\frac{4}{5}$ of it across, then keep $\frac{2}{3}$ of that strip going down. You've split the square into a $3 \times 5 = 15$ grid and kept $2 \times 4 = 8$ cells: $\frac{8}{15}$. The word "of" *means* multiply.

**Cancel before you multiply** to keep numbers small: in $\frac{3}{4} \times \frac{8}{9}$, the $3$ cancels into the $9$ and the $4$ into the $8$, leaving $\frac{1}{1} \times \frac{2}{3} = \frac{2}{3}$.

### Dividing — invert and multiply (and *why*)

The rule everyone memorises: to divide by a fraction, **flip it and multiply.**

$$\frac{a}{b} \div \frac{c}{d} = \frac{a}{b} \times \frac{d}{c}.$$

But *why* does flipping work? Two ways to see it:

1. **Dividing asks "how many fit?"** $\;\;2 \div \frac{1}{4}$ asks "how many quarters fit into $2$?" — eight of them. And indeed $2 \times \frac{4}{1} = 8$. Dividing by a small piece gives a *bigger* answer, which is exactly why flipping (turning a small fraction into a big one) is right.
2. **A fraction is a division** (the big idea!). $\frac{c}{d}$ has an opposite-for-multiplication, its **reciprocal** $\frac{d}{c}$, because $\frac{c}{d} \times \frac{d}{c} = 1$. Dividing by something is the same as multiplying by its reciprocal — just like subtracting was adding the opposite back in [[found-01-arithmetic]].

So $\frac{3}{5} \div \frac{2}{7} = \frac{3}{5} \times \frac{7}{2} = \frac{21}{10}$.

### Mixed numbers ↔ improper fractions

$\frac{7}{4}$ is "seven quarters" — that's one whole pizza ($\frac{4}{4}$) plus $\frac{3}{4}$ left over, written $1\frac{3}{4}$, a **mixed number**. To convert:

- **Improper → mixed:** divide. $7 \div 4 = 1$ remainder $3$, so $\frac{7}{4} = 1\frac{3}{4}$.
- **Mixed → improper:** $\;2\frac{1}{3} = \frac{(2 \times 3) + 1}{3} = \frac{7}{3}$. (Whole $\times$ denominator, plus the numerator, all over the denominator.)

Mixed numbers read nicely to humans, but for *calculation* always switch to improper form first — multiplying and dividing mixed numbers directly is a classic source of errors.

### Decimals as fractions of powers of ten

A **decimal** is just a fraction in disguise, where the denominator is secretly a power of ten ($10, 100, 1000, \dots$). The digits after the point have shrinking place values:

$$0.346 = \frac{3}{10} + \frac{4}{100} + \frac{6}{1000} = \frac{346}{1000}.$$

Reading right of the point: **tenths, hundredths, thousandths**, each ten times smaller than the last. This is the same place-value system as whole numbers, simply continued past the units column. So $0.5 = \frac{5}{10} = \frac{1}{2}$, and $0.25 = \frac{25}{100} = \frac{1}{4}$.

### Converting fraction ↔ decimal

**Decimal → fraction:** write the digits over the matching power of ten, then simplify. $0.6 = \frac{6}{10} = \frac{3}{5}$; $\;0.125 = \frac{125}{1000} = \frac{1}{8}$.

**Fraction → decimal:** remember a fraction *is* a division — so just do the division. $\frac{3}{8} = 3 \div 8 = 0.375$. $\frac{1}{4} = 1 \div 4 = 0.25$.

### Terminating vs recurring decimals

Sometimes the division stops cleanly (**terminating**): $\frac{1}{8} = 0.125$. Other times it never stops, repeating forever (**recurring**): $\frac{1}{3} = 0.333\ldots = 0.\overline{3}$, and $\frac{2}{11} = 0.181818\ldots = 0.\overline{18}$, where the bar marks the repeating block.

There's a clean rule for *which* happens. Simplify the fraction to lowest terms and look at the denominator's prime factors:

- **Only $2$s and/or $5$s** $\to$ terminating (because you can scale it to a power of $10$). $\frac{7}{40}$: $40 = 2^3 \times 5$, so it terminates ($= 0.175$).
- **Any other prime** (like $3$ or $7$) $\to$ recurring. $\frac{1}{6}$: $6 = 2 \times 3$, that lone $3$ forces it to recur ($= 0.1\overline{6}$).

Every fraction is one or the other — and both kinds are still exact, "nice" numbers. (Decimals that *never* repeat at all, like $\sqrt{2}$, aren't fractions — those are a story for a later chapter.)

### Ordering decimals

To compare decimals, **line up the decimal points** and compare digit by digit, left to right — *not* by how many digits there are. The trap: $0.45$ vs $0.6$. The "$45$" looks bigger than "$6$," but $0.6 = 0.60$, and $60 > 45$, so $0.6$ is larger. Pad with trailing zeros so both have the same length, then it's just whole-number comparison: $0.6\underline{0} > 0.45$.

### Fractions of quantities

The payoff. *"$\frac{3}{4}$ of $20$"* means $\frac{3}{4} \times 20 = \frac{3 \times 20}{4} = \frac{60}{4} = 15$ — the word **"of" means multiply**, exactly as in the multiplication section. This is the engine behind ratios, percentages, and discounts you'll meet in [[found-03-ratio-percent]], and behind concentration and mole-ratio calculations in [[chem-01-mole-concept]]. To find $0.2$ of $35$: $0.2 \times 35 = 7$.

## Worked examples

**Example 1 — add unlike fractions.** Compute $\frac{5}{6} + \frac{3}{4}$.

LCM of $6$ and $4$ is $12$. Rename: $\frac{5}{6} = \frac{10}{12}$, $\frac{3}{4} = \frac{9}{12}$. Add the numerators:
$$\frac{10}{12} + \frac{9}{12} = \frac{19}{12} = 1\frac{7}{12}.$$
(Improper, so converting to a mixed number makes the size obvious — a bit over $1$.)

**Example 2 — multiply and divide together.** Evaluate $\frac{4}{9} \times \frac{3}{8} \div \frac{2}{3}$.

Turn the division into multiplication by the reciprocal of $\frac{2}{3}$:
$$\frac{4}{9} \times \frac{3}{8} \times \frac{3}{2}.$$
Cancel before multiplying: the $4$ cancels into the $8$ (leaving $\frac{1}{2}$), and a $3$ cancels into the $9$ (leaving $\frac{1}{3}$):
$$\frac{1}{3} \times \frac{1}{2} \times \frac{3}{2} = \frac{3}{12} = \frac{1}{4}.$$

**Example 3 — fraction of a quantity, then decimal.** A flask holds $250$ mL. You pour out $\frac{2}{5}$ of it. How much is *left*, in mL and as a decimal fraction of a litre?

Poured out: $\frac{2}{5} \times 250 = \frac{500}{5} = 100$ mL. Left: $250 - 100 = 150$ mL.
As a fraction of a litre ($1000$ mL): $\frac{150}{1000} = \frac{3}{20} = 0.15$ L.

**Example 4 — compare across costumes.** Order these from smallest to largest: $\frac{3}{5}, \; 0.55, \; \frac{7}{12}$.

Put everything in the same costume — decimals are easiest here:
$$\frac{3}{5} = 0.6, \qquad \frac{7}{12} = 7 \div 12 = 0.58\overline{3}, \qquad 0.55 = 0.55.$$
Line up the points: $0.550 < 0.583\ldots < 0.600$. So the order is $\;0.55 < \frac{7}{12} < \frac{3}{5}$.

## Common traps

- **Adding straight across.** $\frac{1}{2} + \frac{1}{3} \neq \frac{2}{5}$. You can only add same-sized pieces — find a common denominator first: $\frac{3}{6} + \frac{2}{6} = \frac{5}{6}$. (Sanity check: the answer must be *bigger* than $\frac{1}{2}$; $\frac{2}{5}$ isn't.)
- **Multiplying when you should add (or vice versa).** Multiplication goes straight across with *no* common denominator; addition *needs* one. Don't blend the two recipes.
- **Forgetting to flip — or flipping the wrong fraction.** In $\frac{a}{b} \div \frac{c}{d}$, you invert the **divisor** $\frac{c}{d}$ only, never the first fraction.
- **Decimal place-value slips.** $0.7$ is *bigger* than $0.65$ — more digits does not mean larger. Pad to equal lengths ($0.70$ vs $0.65$) before comparing.
- **Leaving a non-simplified answer.** $\frac{8}{12}$ should be written $\frac{2}{3}$. Always reduce to lowest terms.
- **Mishandling mixed numbers.** Convert $2\frac{1}{3}$ to $\frac{7}{3}$ *before* multiplying or dividing — never multiply the whole part and fractional part separately.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — Compute $\frac{5}{8} - \frac{1}{3}$ in lowest terms.</summary>

LCM of $8$ and $3$ is $24$. $\frac{5}{8} = \frac{15}{24}$, $\frac{1}{3} = \frac{8}{24}$. Subtract: $\frac{15 - 8}{24} = \frac{7}{24}$. GCD of $7$ and $24$ is $1$, so it's already in lowest terms: $\frac{7}{24}$.

</details>

<details class="check"><summary>Checkpoint 2 — Evaluate $\frac{3}{4} \div \frac{9}{10}$.</summary>

Flip the divisor and multiply: $\frac{3}{4} \times \frac{10}{9}$. Now cancel before multiplying. The $3$ on top and the $9$ on the bottom share a factor of $3$ ($3 \to 1$, $9 \to 3$); the $10$ on top and the $4$ on the bottom share a factor of $2$ ($10 \to 5$, $4 \to 2$). That leaves $\frac{1}{2} \times \frac{5}{3} = \frac{5}{6}$. (Or straight across with no cancelling: $\frac{3 \times 10}{4 \times 9} = \frac{30}{36} = \frac{5}{6}$.)

</details>

<details class="check"><summary>Checkpoint 3 — Without long division, will $\frac{9}{60}$ terminate or recur as a decimal? Then give it.</summary>

First simplify: $\frac{9}{60} = \frac{3}{20}$. Factor the denominator: $20 = 2^2 \times 5$ — only $2$s and $5$s, so it **terminates**. Value: $\frac{3}{20} = \frac{15}{100} = 0.15$.

</details>

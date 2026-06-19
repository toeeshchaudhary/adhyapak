# Ratio, Proportion & Percentage

> Mix two chemicals in the wrong **ratio** and your reaction fails. Read a salt's **concentration**, a reaction's **yield**, a coin's **probability**, a table of exam data — every one of them is a comparison dressed up as a number. This chapter teaches you to compare quantities cleanly, and it pays off in [[chem-01-mole-concept]], [[chem-12-solutions]], probability, and the data-interpretation questions of [[math-21-statistics]].

**Prerequisites:** [[found-02-fractions-decimals]]

## The big idea

A single number answers *"how much?"* But the most useful questions in science are **comparisons**: not "how much sugar?" but "how much sugar *per cup of water*?" Not "how many marks?" but "how many marks *out of the total*?"

A **ratio** is the tool for comparing two quantities of the same kind. A **proportion** says two ratios are equal — the engine behind scaling recipes, balancing equations, and the *unitary method*. And a **percentage** is just a special ratio with a fixed second number — *per hundred* — chosen because hundredths are easy to read and compare at a glance.

Here is the secret that ties the whole chapter together: **a ratio is a fraction, a proportion is two equal fractions, and a percentage is a fraction with denominator 100.** If you are comfortable with [[found-02-fractions-decimals]], you already know more than half of this. We're just giving fractions a new job: *comparing*.

## Build-up

### Ratio — comparison made into a number

Suppose a class has $12$ boys and $18$ girls. The **ratio** of boys to girls is written

$$12 : 18 \qquad \text{(read "twelve to eighteen").}$$

It means: *for every 12 boys, there are 18 girls.* A ratio is really a fraction in disguise — $12:18$ carries the same information as $\dfrac{12}{18}$. The colon just emphasises that we're **comparing two parts**, not measuring one amount.

Two things to notice right away:

- **Order matters.** $12:18$ (boys to girls) is *not* the same as $18:12$ (girls to boys). Always name what comes first.
- **Units must match.** To compare $1$ metre to $50$ cm, first convert: $100\text{ cm} : 50\text{ cm} = 100:50$. Comparing metres to centimetres directly is meaningless.

### Simplifying ratios

Because a ratio behaves like a fraction, you simplify it the same way: **divide both parts by their highest common factor.**

$$12 : 18 = \frac{12}{6} : \frac{18}{6} = 2 : 3.$$

So "12 boys to 18 girls" and "2 boys to 3 girls" describe the *same mix* — the second is just its lowest-terms form. A ratio in lowest terms is the cleanest way to state a comparison: $2:3$ tells you the *shape* of the class instantly.

You can also scale **up**: $2:3 = 4:6 = 20:30 = \dots$ Multiply or divide *both* parts by the same number and the ratio is unchanged — exactly the rule for equivalent fractions.

> A ratio of three quantities works the same way. If sand, cement and gravel are mixed $4:2:6$, divide all three by $2$ to get $2:1:3$.

### Dividing a quantity in a given ratio

This is the workhorse skill. *"Split ₹2000 between Aman and Bina in the ratio $3:2$."*

The trick: a ratio $3:2$ means there are $3 + 2 = 5$ **equal parts** in total. So:

1. Add the ratio numbers to get the total number of parts: $3 + 2 = 5$.
2. Find the value of **one part**: $\dfrac{2000}{5} = 400$.
3. Hand out the parts: Aman gets $3 \times 400 = 1200$, Bina gets $2 \times 400 = 800$.

Check: $1200 + 800 = 2000$. ✓ Always check that the shares add back to the whole — it catches almost every arithmetic slip.

The general rule: to divide $Q$ in the ratio $a:b$, give

$$\text{first share} = \frac{a}{a+b}\,Q, \qquad \text{second share} = \frac{b}{a+b}\,Q.$$

Each share is *its fraction of the total parts*, times the whole. This is the same idea that defines **mole fractions** later — a component's mole fraction is its parts over the total parts.

### Proportion — when two ratios are equal

A **proportion** is the statement that two ratios are equal:

$$a : b = c : d, \qquad\text{equivalently}\qquad \frac{a}{b} = \frac{c}{d}.$$

We say "$a$ is to $b$ as $c$ is to $d$." Here $a$ and $d$ are the **extremes** (the outer pair), $b$ and $c$ are the **means** (the inner pair).

The single most useful fact: in any proportion, **cross-multiplication** holds —

$$\frac{a}{b} = \frac{c}{d} \;\Longrightarrow\; a \cdot d = b \cdot c.$$

*(The product of the extremes equals the product of the means.)* Why? Multiply both sides of $\frac{a}{b}=\frac{c}{d}$ by $bd$: the $b$ cancels on the left, the $d$ cancels on the right, leaving $ad = cb$. This turns "find the missing piece" into a one-line solve. If $\frac{3}{4} = \frac{x}{20}$, then $4x = 60$, so $x = 15$.

### Direct proportion — they move together

Two quantities are in **direct proportion** when one *increases as the other increases, in the same factor*. More petrol $\to$ more distance. Double the petrol, double the distance. We write $y \propto x$, meaning $y = kx$ for some fixed constant $k$.

The signature you'll use: the **ratio stays constant**.

$$\frac{y_1}{x_1} = \frac{y_2}{x_2}.$$

If $5$ pens cost ₹$40$, what do $8$ pens cost? Set up the proportion $\dfrac{40}{5} = \dfrac{c}{8}$, cross-multiply: $5c = 320$, so $c = 64$.

### Inverse proportion — one up, the other down

Two quantities are in **inverse proportion** when one *decreases as the other increases*, so that their **product stays constant**. More workers $\to$ fewer days to finish the job. Faster speed $\to$ less time for a fixed trip. We write $y \propto \dfrac{1}{x}$, meaning $xy = k$.

The signature here is a **product**, not a ratio:

$$x_1 y_1 = x_2 y_2.$$

If $6$ workers build a wall in $10$ days, how long for $4$ workers (working at the same rate)? Set $6 \times 10 = 4 \times t$, so $60 = 4t$, $t = 15$ days. Fewer workers, *more* days — the direction is the sanity check. **The classic mistake is to set up a direct proportion here**; ask yourself first, *"when this goes up, does that go up or down?"*

### The unitary method — find one, then scale

Both kinds of proportion problem can be cracked without remembering any formula, using the **unitary method**: *first find the value of one unit, then multiply for the amount you want.*

> If $7$ identical books weigh $2.1$ kg, what do $12$ weigh?
> One book: $2.1 \div 7 = 0.3$ kg. Twelve books: $0.3 \times 12 = 3.6$ kg.

Find one, then scale. It's slow but bulletproof, and it's secretly what every proportion is doing under the hood.

### Percentage — a ratio out of one hundred

A **percentage** is a ratio whose second number is fixed at $100$. "Per cent" literally means *per hundred* (Latin *centum*). The symbol $\%$ is shorthand for $\div 100$:

$$p\% = \frac{p}{100}.$$

So $37\%$ means $\dfrac{37}{100}$, and $100\%$ means $\dfrac{100}{100} = 1$ — *the whole thing*. We use hundredths because they're easy to compare: telling whether $\frac{17}{40}$ beats $\frac{9}{20}$ takes a moment, but $42.5\%$ vs $45\%$ is instant. **Percentages are ratios standardised onto a common scale.**

### Converting between fraction, decimal and percentage

These are three costumes for the same number — learn to switch freely.

- **Fraction $\to$ percentage:** multiply by $100$. $\dfrac{3}{4} = \dfrac{3}{4} \times 100\% = 75\%$.
- **Decimal $\to$ percentage:** multiply by $100$ (shift the point two places right). $0.6 = 60\%$, $0.075 = 7.5\%$.
- **Percentage $\to$ fraction:** divide by $100$ and simplify. $40\% = \dfrac{40}{100} = \dfrac{2}{5}$.
- **Percentage $\to$ decimal:** divide by $100$ (shift the point two places left). $25\% = 0.25$.

A few worth memorising cold: $\frac{1}{2} = 50\%$, $\frac{1}{4} = 25\%$, $\frac{3}{4} = 75\%$, $\frac{1}{5} = 20\%$, $\frac{1}{8} = 12.5\%$, $\frac{1}{3} \approx 33.3\%$. They turn up constantly.

### Percentage of a quantity

"$p\%$ of $Q$" means **the fraction $\frac{p}{100}$ of $Q$** — and "of" means *multiply*:

$$p\% \text{ of } Q = \frac{p}{100} \times Q.$$

$20\%$ of $350 = \dfrac{20}{100} \times 350 = 0.2 \times 350 = 70$. Going the other way — *"$45$ is what percentage of $180$?"* — build the fraction and convert: $\dfrac{45}{180} = \dfrac{1}{4} = 25\%$.

### Percentage increase and decrease

When a quantity changes, we measure the change **relative to its original value** — this base is everything.

$$\text{percentage change} = \frac{\text{change}}{\text{original value}} \times 100\%.$$

If a price rises from $80$ to $100$, the change is $20$, and

$$\frac{20}{80} \times 100\% = 25\% \text{ increase}.$$

But if it *falls* from $100$ back to $80$, the change is again $20$, yet now

$$\frac{20}{100} \times 100\% = 20\% \text{ decrease}.$$

**Same gap, different percentages — because the base changed.** A $25\%$ rise and a $20\%$ fall are *not* mirror images. Burn this in; it is the single most common percentage trap.

Handy shortcut: increasing by $p\%$ multiplies by $\left(1 + \frac{p}{100}\right)$; decreasing by $p\%$ multiplies by $\left(1 - \frac{p}{100}\right)$. A $25\%$ rise is $\times 1.25$; a $20\%$ fall is $\times 0.80$.

### Successive percentage change — why you can't just add

Apply a $20\%$ rise, then a $30\%$ rise. Total rise is **not** $50\%$. The second change acts on the *already-changed* amount, not the original. Multiply the factors instead:

$$\times 1.20 \times 1.30 = \times 1.56 \;\Rightarrow\; 56\% \text{ overall increase}.$$

The extra $6\%$ is the "interest on the interest" — the second rise also lifts the first rise. The same logic gives a clean formula for two changes of $a\%$ then $b\%$ (use a minus sign for a decrease):

$$\text{net \%} = a + b + \frac{ab}{100}.$$

For $+20\%$ then $+30\%$: $20 + 30 + \frac{600}{100} = 56\%$. ✓ For a $20\%$ rise then a $20\%$ fall: $20 - 20 + \frac{20 \cdot (-20)}{100} = -4\%$ — you end up *below* where you started, never back to even.

### Where these reappear

This toolkit is everywhere downstream. **Mole fractions** in [[chem-01-mole-concept]] are parts-over-total-parts — divide-in-ratio with a chemistry label. **Concentrations** (mass %, mole %) in [[chem-12-solutions]] are percentages of a mixture. **Percentage yield** is (actual ÷ theoretical) $\times 100\%$. Probability is a ratio of favourable to total outcomes. And the data-interpretation questions of [[math-21-statistics]] are pure ratio-and-percentage reading under time pressure. Master this once; spend it forever.

## Worked examples

**Example 1 — divide in a ratio.** A $35$ cm wire is cut into three pieces in the ratio $2 : 3 : 5$. Find each length.

Total parts: $2 + 3 + 5 = 10$. One part: $\dfrac{35}{10} = 3.5$ cm. So the pieces are
$$2 \times 3.5 = 7,\quad 3 \times 3.5 = 10.5,\quad 5 \times 3.5 = 17.5 \text{ cm}.$$
Check: $7 + 10.5 + 17.5 = 35$. ✓

**Example 2 — inverse proportion.** A car covers a fixed route in $4$ hours at $60$ km/h. How long at $80$ km/h?

Speed and time for a fixed distance are *inversely* proportional (faster $\to$ less time), so the product is constant:
$$60 \times 4 = 80 \times t \;\Rightarrow\; 240 = 80t \;\Rightarrow\; t = 3 \text{ hours}.$$
Sanity check: a higher speed gave a *shorter* time — the right direction.

**Example 3 — percentage of a quantity and reverse.** In a $250$-mark exam a student scores $185$. (a) What percentage is that? (b) The pass mark is $40\%$ — by how many marks did they clear it?

(a) $\dfrac{185}{250} \times 100\% = 74\%$.
(b) Pass mark $= 40\%$ of $250 = \dfrac{40}{100} \times 250 = 100$ marks. They cleared it by $185 - 100 = 85$ marks.

**Example 4 — successive percentage change.** A shopkeeper marks a phone up $25\%$ over cost, then gives a $20\%$ discount on the marked price. What is the overall change from cost, and does she profit?

Apply the factors in turn. Markup: $\times 1.25$. Discount: $\times 0.80$. Net multiplier:
$$1.25 \times 0.80 = 1.00 \;\Rightarrow\; 0\% \text{ change}.$$
She sells at *exactly* cost — no profit, no loss. Note how a naive "$+25\% - 20\% = +5\%$" would have wrongly predicted a profit; the formula agrees: $25 - 20 + \frac{25\cdot(-20)}{100} = 5 - 5 = 0$.

## Common traps

- **Percentage-change base confusion.** Always divide the change by the **original** value, not the new one. A rise from $80$ to $100$ is $\frac{20}{80} = 25\%$, not $\frac{20}{100} = 20\%$. "Increase *from* X" $\Rightarrow$ base is X.
- **Successive changes are not additive.** $20\%$ then $30\%$ is $56\%$, not $50\%$. And a $20\%$ rise followed by a $20\%$ fall lands you at $96\%$ — a net $4\%$ *loss*, not break-even. Multiply the factors; never add the percentages.
- **Reversing a percentage incorrectly.** If a price *after* a $20\%$ rise is $120$, the original is $\frac{120}{1.20} = 100$ — divide by $1.20$, do **not** subtract $20\%$ of $120$ (which would wrongly give $96$).
- **Direct vs inverse proportion.** Before setting up, ask "when one goes up, does the other go up or down?" Up-together $\Rightarrow$ equal ratios; opposite $\Rightarrow$ equal products. Mixing these up is the top word-problem error.
- **Order and units in ratios.** $a:b \ne b:a$, and both parts must be in the **same unit** before you compare or simplify.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — Divide ₹$1200$ between A, B, C in the ratio $1 : 2 : 3$.</summary>

Total parts $= 1+2+3 = 6$. One part $= \dfrac{1200}{6} = 200$. So $A = 200$, $B = 400$, $C = 600$. Check: $200 + 400 + 600 = 1200$. ✓

</details>

<details class="check"><summary>Checkpoint 2 — A salary of ₹$40{,}000$ is increased by $10\%$ and then *decreased* by $10\%$. What is the final salary?</summary>

Multiply the factors: $40000 \times 1.10 \times 0.90 = 40000 \times 0.99 = 39{,}600$. The two $10\%$ changes do **not** cancel — you end up $1\%$ (₹$400$) below the start, because the decrease acts on the larger, raised amount.

</details>

<details class="check"><summary>Checkpoint 3 — If $9$ pipes fill a tank in $16$ minutes, how long would $12$ pipes take (same rate each)?</summary>

More pipes $\to$ less time, so it's **inverse** proportion (constant product): $9 \times 16 = 12 \times t$, giving $144 = 12t$, so $t = 12$ minutes. The answer being *smaller* than $16$ confirms we set it up the right way.

</details>

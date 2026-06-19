# Statistics

> Two batsmen each average 53 runs across ten innings — identical mean, identical median. Yet one scored $0, 5, \dots, 117$ (heart-attack inconsistency) and the other a placid $46$ to $60$. The "average" hides the whole story; **statistics** is the toolkit for measuring *how spread out* data is, and JEE loves to test exactly this gap.

**Prerequisites:** [[found-03-ratio-percent]]

## The big idea

A single number — the **mean** — tells you where a dataset is *centred*. But two datasets can share the same centre and feel completely different, because one is tightly clustered and the other is wildly scattered. To capture that difference you need a second number: a **measure of dispersion** (spread).

So every dataset gets summarised by two ideas:

1. **Central tendency** — *where* is the data? (mean, median, mode)
2. **Dispersion** — *how scattered* is it? (range, mean deviation, **variance**, **standard deviation**)

The whole chapter is: define these measures, learn to compute them for raw lists and for frequency tables, and understand how they behave when you shift or scale the data. The crown jewel for JEE is the **standard deviation** and its computational shortcut. Everything connects to [[math-20-probability]] later, where the mean and variance of a *random variable* are these same ideas dressed in probabilities.

## Build-up

### Central tendency — a one-line refresher

For $n$ observations $x_1, x_2, \dots, x_n$, the **(arithmetic) mean** is

$$\bar{x} = \frac{1}{n}\sum_{i=1}^{n} x_i.$$

The **median** is the middle value after sorting: the $\left(\tfrac{n+1}{2}\right)^{\text{th}}$ observation if $n$ is odd, and the average of the $\left(\tfrac{n}{2}\right)^{\text{th}}$ and $\left(\tfrac{n}{2}+1\right)^{\text{th}}$ if $n$ is even. The **mode** is the most frequent value. The median splits the data in half; the mean balances it like a see-saw.

### Mode of grouped data — the peak class

For raw data the mode is just whichever value appears most often. But the syllabus also asks for the mode of **grouped (continuous) data**, where individual values are hidden inside class intervals — so "the most frequent value" no longer points to a single number. Instead we find the **modal class**: the class interval with the *highest frequency* (the tallest bar of the histogram). The mode is then estimated *inside* that class by leaning toward whichever neighbour is busier:

$$\text{Mode} = l + \frac{f_1 - f_0}{2f_1 - f_0 - f_2}\times h,$$

where $l$ is the lower limit of the modal class, $f_1$ its frequency, $f_0$ the frequency of the class *just before* it, $f_2$ the frequency of the class *just after* it, and $h$ the class width. The fraction is a tug-of-war: if the preceding class ($f_0$) is heavier the estimate slides left, if the following class ($f_2$) is heavier it slides right.

A useful sanity-check relation that ties all three central measures together for moderately skewed data is the **empirical formula**:

$$\text{Mode} = 3\,\text{Median} - 2\,\text{Mean}.$$

So if any two of mean, median, mode are known, the third follows immediately — a common shortcut in objective questions.

### Range — the crudest spread

$$\text{Range} = \text{(maximum value)} - \text{(minimum value)}.$$

For batsman A: $117 - 0 = 117$; for batsman B: $60 - 46 = 14$. Range is instant but throws away everything except two extremes — one freak value wrecks it. We want a measure built from *every* deviation from the centre.

### Deviations, and why we can't just average them

The **deviation** of $x_i$ from a central value $a$ is $x_i - a$. The natural idea — average the deviations — collapses, because deviations from the mean *always sum to zero*:

$$\sum_{i=1}^{n}(x_i - \bar{x}) = \sum x_i - n\bar{x} = n\bar{x} - n\bar{x} = 0.$$

The positives and negatives cancel exactly. To stop the cancellation we have two honest fixes: take **absolute values** (→ mean deviation) or take **squares** (→ variance). Both ideas are worth knowing; squares win in the long run.

### Mean deviation — averaging the absolute deviations

The **mean deviation about $a$** is the average distance of the data from $a$:

$$\text{M.D.}(a) = \frac{1}{n}\sum_{i=1}^{n} |x_i - a|.$$

Usually $a$ is the mean or the median:

$$\text{M.D.}(\bar{x}) = \frac{1}{n}\sum_{i=1}^{n}|x_i - \bar{x}|, \qquad \text{M.D.}(M) = \frac{1}{n}\sum_{i=1}^{n}|x_i - M|.$$

A lovely fact: **mean deviation is minimised when taken about the median.** That is why the median, not the mean, is the "least-absolute-distance" centre. (The mean instead minimises the *sum of squares* — see variance below.)

**Grouped data.** If the values $x_i$ occur with frequencies $f_i$ (and $N=\sum f_i$), every formula just weights by frequency:

$$\bar{x} = \frac{1}{N}\sum f_i x_i, \qquad \text{M.D.}(\bar{x}) = \frac{1}{N}\sum f_i |x_i - \bar{x}|.$$

For a **continuous** distribution (class intervals like $10\!-\!20$), replace each class by its **mid-point** $x_i$ and proceed as above. The median of grouped continuous data uses

$$M = l + \frac{\tfrac{N}{2} - C}{f}\times h,$$

where the *median class* is the one whose cumulative frequency first reaches $\tfrac{N}{2}$; here $l$ is its lower limit, $f$ its frequency, $h$ its width, and $C$ the cumulative frequency of the class *just before* it.

Mean deviation has a flaw: absolute values can't be handled algebraically (you can't differentiate $|x|$ cleanly, can't combine groups). The square-based measure has no such problem.

### Variance — averaging the squared deviations

Square every deviation from the mean, then average. That average is the **variance**, written $\sigma^2$:

$$\boxed{\;\sigma^2 = \frac{1}{n}\sum_{i=1}^{n}(x_i - \bar{x})^2\;}$$

Squaring kills the sign problem *and* keeps the measure smooth and algebra-friendly. A subtlety NCERT highlights: the *bare sum* $\sum (x_i-\bar{x})^2$ is **not** a fair measure, because a dataset with more points can have a larger sum even though it's more tightly packed. Dividing by $n$ (taking the mean of the squares) fixes this — variance is a true per-observation spread.

### Standard deviation — back to the original units

Variance has the wrong *units*: square the data, square the units (runs become runs-squared). Take the positive square root to return to the data's own scale. That is the **standard deviation** $\sigma$:

$$\boxed{\;\sigma = \sqrt{\frac{1}{n}\sum_{i=1}^{n}(x_i - \bar{x})^2}\;}$$

This is *the* dispersion measure of choice. Smaller $\sigma$ = tighter clustering; larger $\sigma$ = more scatter. (Batsman A has a far bigger $\sigma$ than B, finally putting numbers to our intuition.)

For frequency distributions:

$$\sigma = \sqrt{\frac{1}{N}\sum_{i=1}^{n} f_i (x_i - \bar{x})^2}, \qquad N = \sum f_i.$$

### The computational shortcut — the formula you'll actually use

Computing $(x_i - \bar{x})^2$ for every point is tedious, especially when $\bar{x}$ is not a whole number. Expand the square:

$$\sigma^2 = \frac{1}{n}\sum (x_i - \bar{x})^2 = \frac{1}{n}\sum\!\big(x_i^2 - 2\bar{x}\,x_i + \bar{x}^2\big) = \frac{1}{n}\sum x_i^2 - 2\bar{x}\cdot\bar{x} + \bar{x}^2,$$

using $\tfrac{1}{n}\sum x_i = \bar{x}$. This collapses to the workhorse identity:

$$\boxed{\;\sigma^2 = \frac{1}{n}\sum x_i^2 - \bar{x}^2 = \frac{\sum x_i^2}{n} - \left(\frac{\sum x_i}{n}\right)^2\;}$$

In words: **variance = mean of the squares − square of the mean.** For grouped data, multiplying out the brackets to clear the fraction gives the form NCERT calls formula (3):

$$\sigma = \frac{1}{N}\sqrt{\,N\sum f_i x_i^2 - \Big(\sum f_i x_i\Big)^2\,}.$$

These let you sweep through a table computing $\sum x_i$ and $\sum x_i^2$ once — no separate deviation column needed.

### How $\sigma^2$ reacts to shifting and scaling — the most-tested theory

Two transformations, two clean rules. Let $y_i = x_i + a$ (a **shift**) or $y_i = k x_i$ (a **scale**).

**Adding a constant changes nothing.** If $y_i = x_i + a$, then $\bar{y} = \bar{x} + a$, so

$$y_i - \bar{y} = (x_i + a) - (\bar{x}+a) = x_i - \bar{x} \;\Rightarrow\; \sigma_y^2 = \sigma_x^2.$$

Spread is *translation-invariant* — sliding all the data left or right doesn't change how scattered it is.

**Multiplying by a constant scales variance by $k^2$.** If $y_i = k x_i$, then $\bar{y}=k\bar{x}$ and $y_i - \bar{y} = k(x_i-\bar{x})$, so

$$\sigma_y^2 = k^2\,\sigma_x^2, \qquad \sigma_y = |k|\,\sigma_x.$$

Combining both, $y_i = k x_i + a$ gives $\sigma_y = |k|\sigma_x$. This is the engine behind the **step-deviation method**: replace $x_i$ by $y_i = \tfrac{x_i - A}{h}$ (assumed mean $A$, class width $h$), compute $\sigma_y$ on the tiny integers $y_i$, then $\sigma_x = h\,\sigma_y$. Explicitly,

$$\sigma_x = \frac{h}{N}\sqrt{\,N\sum f_i y_i^2 - \Big(\sum f_i y_i\Big)^2\,}, \qquad \bar{x} = A + h\,\bar{y}.$$

### Coefficient of variation — comparing spreads fairly

Standard deviation has units, so you can't compare the spread of *heights* (cm) against *weights* (kg), or two series with very different means. The fix is a **relative**, unitless measure — the **coefficient of variation**:

$$\text{C.V.} = \frac{\sigma}{\bar{x}}\times 100 \quad (\bar{x}\neq 0).$$

The series with the **larger C.V. is more variable** (less consistent); the smaller C.V. is more stable. This is the standard JEE phrasing of "which is more consistent / homogeneous?" Note two series can have the *same mean but different variance* — distinguished by $\sigma$ alone; with *different means*, you must use C.V.

### Combined mean and variance of two groups

If group 1 has $n_1$ items with mean $\bar{x}_1$, variance $\sigma_1^2$, and group 2 has $n_2$ items with mean $\bar{x}_2$, variance $\sigma_2^2$, the **combined mean** is the weighted average:

$$\bar{x}_{12} = \frac{n_1\bar{x}_1 + n_2\bar{x}_2}{n_1 + n_2}.$$

The **combined variance** must account for both the internal spreads *and* how far each group's mean sits from the overall mean. With $d_1 = \bar{x}_1 - \bar{x}_{12}$ and $d_2 = \bar{x}_2 - \bar{x}_{12}$,

$$\sigma_{12}^2 = \frac{n_1(\sigma_1^2 + d_1^2) + n_2(\sigma_2^2 + d_2^2)}{n_1 + n_2}.$$

This appears constantly in JEE Main. Derivation idea: variance = (mean of squares) − (square of mean), and the mean of squares for the pooled group is the frequency-weighted average of each group's mean of squares, where for group $j$, $\overline{x_j^2} = \sigma_j^2 + \bar{x}_j^2$.

### Two handy closed forms

For the **first $n$ natural numbers** $1, 2, \dots, n$:

$$\bar{x} = \frac{n+1}{2}, \qquad \sigma^2 = \frac{n^2 - 1}{12}.$$

(Proof: $\sum k^2 = \tfrac{n(n+1)(2n+1)}{6}$, so $\overline{x^2} = \tfrac{(n+1)(2n+1)}{6}$, then subtract $\bar{x}^2 = \tfrac{(n+1)^2}{4}$.) These let you answer "variance of first $n$ natural numbers" instantly — a recurring objective question.

## Worked examples

**Example 1 — mean deviation about the median (ungrouped).** Find the mean deviation about the median for $3, 9, 5, 3, 12, 10, 18, 4, 7, 19, 21$.

Sort: $3, 3, 4, 5, 7, 9, 10, 12, 18, 19, 21$. There are $n=11$ (odd), so $M$ is the $6^{\text{th}}$ value $= 9$. Absolute deviations $|x_i - 9|$:
$$6, 6, 5, 4, 2, 0, 1, 3, 9, 10, 12, \quad \text{summing to } 58.$$
$$\text{M.D.}(M) = \frac{58}{11} \approx 5.27.$$

**Example 2 — variance/SD of a discrete distribution (shortcut).** Find the standard deviation of

| $x_i$ | 3 | 8 | 13 | 18 | 23 |
|---|---|---|---|---|---|
| $f_i$ | 7 | 10 | 15 | 10 | 6 |

Build $\sum f_i = 48$, $\sum f_i x_i = 21+80+195+180+138 = 614$, and $\sum f_i x_i^2 = 63+640+2535+3240+3174 = 9652$. Use the shortcut:
$$\sigma = \frac{1}{N}\sqrt{N\sum f_i x_i^2 - \big(\sum f_i x_i\big)^2} = \frac{1}{48}\sqrt{48(9652) - 614^2}.$$
$$= \frac{1}{48}\sqrt{463296 - 376996} = \frac{\sqrt{86300}}{48} = \frac{293.77}{48} \approx 6.12.$$

**Example 3 — correcting a mistaken observation.** The mean and SD of $100$ observations were computed as $40$ and $5.1$, but one value was read as $50$ instead of the true $40$. Find the corrected mean and SD.

Incorrect $\sum x_i = 100\times 40 = 4000$. Correct sum $= 4000 - 50 + 40 = 3990$, so corrected mean $= \tfrac{3990}{100} = 39.9$.

For the SD, use $\sigma^2 = \tfrac{1}{n}\sum x_i^2 - \bar{x}^2$: $\;26.01 = \tfrac{1}{100}\sum x_i^2 - 1600$, giving incorrect $\sum x_i^2 = 100(1626.01) = 162601$. Correct it:
$$\text{correct } \sum x_i^2 = 162601 - 50^2 + 40^2 = 162601 - 2500 + 1600 = 161701.$$
$$\sigma_{\text{correct}} = \sqrt{\frac{161701}{100} - (39.9)^2} = \sqrt{1617.01 - 1592.01} = \sqrt{25} = 5.$$

**Example 4 — find the missing observations from mean and variance.** The mean of $5$ observations is $4.4$ and the variance is $8.24$. Three of them are $1, 2, 6$. Find the other two.

Let them be $x, y$. Mean: $\tfrac{1+2+6+x+y}{5}=4.4 \Rightarrow x+y = 13$. 

Variance via $\sigma^2 = \tfrac{1}{n}\sum x_i^2 - \bar{x}^2$:
$$8.24 = \frac{1^2+2^2+6^2+x^2+y^2}{5} - 4.4^2 \;\Rightarrow\; \frac{41 + x^2+y^2}{5} = 8.24 + 19.36 = 27.6,$$
so $x^2 + y^2 = 138 - 41 = 97$. From $x+y=13$: $(x+y)^2 = 169 \Rightarrow 2xy = 169 - 97 = 72$. Then $(x-y)^2 = x^2+y^2 - 2xy = 25 \Rightarrow x-y = \pm 5$. Solving, $\{x,y\} = \{9, 4\}$.

## Common traps

- **Forgetting to divide by $n$.** $\sum(x_i-\bar{x})^2$ is the *sum* of squared deviations, not the variance. Variance is that sum **divided by $n$** (or $N$). JEE answer keys assume the population formula with $\tfrac{1}{n}$, **not** the sample formula with $\tfrac{1}{n-1}$.
- **Variance vs. standard deviation.** $\sigma^2$ is variance, $\sigma$ is its square root. If a question gives "standard deviation $= 4$," then variance $=16$. Squaring/forgetting-to-square errors are the #1 silly mistake here.
- **Scaling rule confusion.** Multiplying every observation by $k$ multiplies *variance* by $k^2$ but *standard deviation* by $|k|$. Adding a constant changes **neither**. Don't mix these up.
- **Mean deviation denominator for grouped data is $N=\sum f_i$, not the number of distinct values.** Always sum the frequencies.
- **Median class for continuous data needs cumulative frequency $\ge \tfrac{N}{2}$**, and the constant $C$ is the cumulative frequency of the class *before* the median class — not the median class itself.
- **C.V. needs the same sign convention and $\bar{x}\neq 0$.** "More consistent" means **smaller** C.V.; "more variable/erratic" means **larger** C.V. Reading this backwards loses easy marks.
- **Combined variance is not the average of variances.** You must add the $d_j^2$ correction terms for the gap between each group's mean and the pooled mean; ignoring them undercounts the spread.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — The variance of a dataset is $20$. Every observation is multiplied by $3$ and then $5$ is added. What is the new variance and new standard deviation?</summary>

New variance $= 3^2 \times 20 = 180$; new SD $= \sqrt{180} = 6\sqrt{5} \approx 13.42$. Adding $5$ has no effect (spread is shift-invariant); multiplying by $3$ scales variance by $3^2$.

</details>

<details class="check"><summary>Checkpoint 2 — Why do we take the *square root* of the variance to get the standard deviation, rather than just using variance directly?</summary>

To restore the original units. Squaring deviations squares the units (e.g. runs → runs²), so variance isn't directly comparable to the data; the square root brings $\sigma$ back to the same scale as the observations.

</details>

<details class="check"><summary>Checkpoint 3 — Find the variance of the first $9$ natural numbers.</summary>

$\sigma^2 = \dfrac{n^2-1}{12} = \dfrac{81-1}{12} = \dfrac{80}{12} = \dfrac{20}{3} \approx 6.67$. (Mean is $\tfrac{n+1}{2}=5$; the formula comes from $\overline{x^2}-\bar{x}^2$.)

</details>

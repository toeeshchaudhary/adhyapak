# Units, Dimensions & Errors

> When NASA's $327-million Mars Climate Orbiter burned up in 1999, the cause wasn't a faulty rocket — one team used pound-seconds, the other newton-seconds, and nobody checked the units. This chapter is the grammar of physics: it makes sure your numbers *mean* something, that your formulas can't be nonsense, and that you know exactly how much to trust the last digit you wrote down.

**Prerequisites:** [[found-05-logarithms]]

## The big idea

A measurement is **never just a number**. "The table is 3" is meaningless — 3 what? Inches? Metres? Elephants? A physical quantity is always

$$\text{quantity} = (\text{numerical value}) \times (\text{unit}).$$

That tiny "$\times \text{unit}$" carries enormous information, and it leads to three superpowers you'll use in *every* chapter of physics:

1. **Units** let you convert between systems and catch "Mars Orbiter" blunders.
2. **Dimensions** are the *skeleton* of a quantity — strip away the numbers and you're left with which powers of mass, length, time, etc. it's built from. This lets you check whether a formula is even *possible*, and sometimes guess a formula you've forgotten.
3. **Errors** are the honest admission that no measurement is exact. Knowing how error spreads through a calculation tells you how many digits in your answer are real and how many are fiction.

Master this and physics stops being a pile of formulas to memorise — it becomes a system that *polices itself*.

## Build-up

### Base quantities and the SI system

Out of the hundreds of physical quantities, almost all can be built from a small set of **base quantities**. The international standard (SI, *Système International*) chooses **seven**:

| Base quantity | Symbol | SI unit | Unit symbol |
|---|---|---|---|
| Length | $[\text{L}]$ | metre | m |
| Mass | $[\text{M}]$ | kilogram | kg |
| Time | $[\text{T}]$ | second | s |
| Electric current | $[\text{A}]$ | ampere | A |
| Temperature | $[\text{K}]$ | kelvin | K |
| Amount of substance | $[\text{mol}]$ | mole | mol |
| Luminous intensity | $[\text{cd}]$ | candela | cd |

Everything else is a **derived quantity**: speed is length/time (m s$^{-1}$), force is mass × acceleration (kg m s$^{-2}$, named the newton N), energy is N·m (the joule J), and so on. Two extra "supplementary" units, the **radian** (rad, plane angle) and **steradian** (sr, solid angle), are *dimensionless* — an angle is arc length over radius, a length divided by a length.

> For JEE you should comfortably recall the common derived SI units: $\text{N} = \text{kg m s}^{-2}$, $\text{J} = \text{kg m}^2 \text{s}^{-2}$, $\text{W} = \text{kg m}^2 \text{s}^{-3}$, $\text{Pa} = \text{kg m}^{-1}\text{s}^{-2}$, $\text{C} = \text{A s}$, $\text{V} = \text{kg m}^2 \text{s}^{-3}\text{A}^{-1}$.

**Prefixes** scale units by powers of ten — kilo ($10^3$), mega ($10^6$), giga ($10^9$); milli ($10^{-3}$), micro ($10^{-6}$), nano ($10^{-9}$), pico ($10^{-12}$). They lean entirely on [[found-04-exponents-roots]] and the powers-of-ten thinking behind [[found-05-logarithms]].

### Dimensions: the skeleton of a quantity

The **dimension** of a physical quantity records *which base quantities it is made of, and to what power* — ignoring the actual numbers and units. We write dimensions in square brackets. Since most of mechanics needs only mass, length and time, a dimensional formula looks like

$$[\text{quantity}] = [\text{M}^a\,\text{L}^b\,\text{T}^c].$$

For example, velocity is length/time:

$$[v] = [\text{M}^0\,\text{L}^1\,\text{T}^{-1}] = [\text{L T}^{-1}].$$

Acceleration is velocity/time, so $[a] = [\text{L T}^{-2}]$. Force is mass × acceleration:

$$[F] = [\text{M}][\text{L T}^{-2}] = [\text{M L T}^{-2}].$$

Build the rest the same way — *derive, don't memorise*:

- Energy / work: force × distance $\Rightarrow [\text{M L}^2\text{T}^{-2}]$. (Kinetic energy $\tfrac12 mv^2$, potential energy $mgh$, and heat all share this — a deep hint that they're the same currency, which you'll cash in at [[phy-04-work-energy-power]] and [[phy-11-thermodynamics]].)
- Power: energy/time $\Rightarrow [\text{M L}^2\text{T}^{-3}]$.
- Pressure / stress: force/area $\Rightarrow [\text{M L}^{-1}\text{T}^{-2}]$ — reused in [[phy-09-fluids]] and [[phy-08-elasticity]].
- Momentum / impulse: $mv$ and $F\,t$ $\Rightarrow [\text{M L T}^{-1}]$.

**Dimensionless quantities** have *all* exponents zero: $[\text{M}^0\text{L}^0\text{T}^0]$. Angles, refractive index, strain, relative density, coefficient of friction, and any *pure ratio of like quantities* are dimensionless. So are the **arguments of special functions** — this is a crucial rule.

> **Golden rule:** the argument of any $\sin$, $\cos$, $\tan$, $e^x$, $\ln$, or $\log$ must be **dimensionless**. In $\sin(\omega t)$, the product $\omega t$ must be a pure number, which forces angular frequency $\omega$ to have dimension $[\text{T}^{-1}]$. In $e^{-t/\tau}$, the time constant $\tau$ must itself have dimension $[\text{T}]$. You'll lean on this constantly in [[phy-13-shm]], [[phy-14-waves]], and [[phy-17-current-electricity]].

### Dimensional analysis — its three uses

**Use 1: Checking an equation (homogeneity).** You can only **add or subtract** quantities with the *same* dimensions — you cannot add a velocity to a force, just as you can't add metres to seconds. Hence the **principle of homogeneity**: every additive term in a valid physical equation has identical dimensions.

Check $x = x_0 + v_0 t + \tfrac12 a t^2$ (kinematics, which you'll meet properly in [[phy-02-kinematics]]):

$$[x_0]=[\text{L}], \quad [v_0 t]=[\text{L T}^{-1}][\text{T}]=[\text{L}], \quad [\tfrac12 a t^2]=[\text{L T}^{-2}][\text{T}^2]=[\text{L}].$$

All three terms are $[\text{L}]$ — consistent. (Note $\tfrac12$ is a *pure number* with no dimension; dimensional analysis is blind to such constants.)

> **The asymmetry to remember:** if an equation is dimensionally *wrong*, it is **certainly wrong**. If it is dimensionally *right*, it is only *possibly* right — the $\tfrac12$, a missing $2\pi$, or an extra dimensionless factor could still be off. Dimensions prove falsity, never truth.

**Use 2: Converting units between systems.** Because a physical quantity is the same reality whatever units you wrap it in, its measure changes inversely with the size of the unit. If a quantity has dimensions $[\text{M}^a\text{L}^b\text{T}^c]$, then

$$n_2 = n_1 \left(\frac{M_1}{M_2}\right)^{a}\left(\frac{L_1}{L_2}\right)^{b}\left(\frac{T_1}{T_2}\right)^{c},$$

where $n_1, n_2$ are the numerical values in the old and new systems. *Example:* convert $1\,\text{N} = 1\,\text{kg m s}^{-2}$ to the CGS unit (dyne, g cm s$^{-2}$). Here $a=1,b=1,c=-2$:

$$n_2 = 1\left(\frac{\text{kg}}{\text{g}}\right)^1\!\left(\frac{\text{m}}{\text{cm}}\right)^1\!\left(\frac{\text{s}}{\text{s}}\right)^{-2} = 1\cdot 10^3 \cdot 10^2 \cdot 1 = 10^5,$$

so $1\,\text{N} = 10^5\,\text{dyne}$.

**Use 3: Deducing a formula (the power-law method).** If you believe a quantity depends on a few others as a *product of powers*, dimensions can pin down the exponents. Suppose a simple pendulum's period $T$ depends on length $\ell$, bob mass $m$, and gravity $g$:

$$T = k\,\ell^{x} m^{y} g^{z},$$

with $k$ a dimensionless constant. Matching dimensions ($[T]$ on the left):

$$[\text{M}^0\text{L}^0\text{T}^1] = [\text{L}]^x [\text{M}]^y [\text{L T}^{-2}]^z = [\text{M}^y\,\text{L}^{x+z}\,\text{T}^{-2z}].$$

Equate exponents: $y=0$, $-2z=1\Rightarrow z=-\tfrac12$, and $x+z=0 \Rightarrow x=\tfrac12$. Therefore

$$T = k\sqrt{\frac{\ell}{g}}.$$

The method nails the *form* — mass drops out, $T\propto\sqrt{\ell/g}$ — but **cannot find** $k$ (it's $2\pi$ here; you must measure or derive it). Its limitations: it fails when a quantity depends on **more than three** unknowns (too few equations), can't handle **sums** of terms, and never recovers dimensionless constants. Still, it's a brilliant sanity check and a memory rescue you'll use in [[phy-07-gravitation]], [[phy-13-shm]], and [[phy-14-waves]].

### Measurement: least count, Vernier callipers, screw gauge

Every instrument has a **least count (LC)** — the smallest division it can resolve. It sets the precision of a single reading.

A **Vernier calliper** has a sliding scale whose $N$ divisions span $N-1$ main-scale divisions, so

$$\text{LC} = 1\,\text{MSD} - 1\,\text{VSD} = \frac{1\,\text{MSD}}{N}.$$

A typical calliper with $1\,\text{MSD}=1\,\text{mm}$ and $N=10$ gives $\text{LC}=0.1\,\text{mm}$. Reading $=$ main-scale reading $+$ (coinciding Vernier division) $\times$ LC.

A **screw gauge (micrometer)** trades a circular scale for finer resolution:

$$\text{LC} = \frac{\text{pitch}}{\text{number of circular-scale divisions}},$$

where **pitch** is the linear distance the spindle advances per full rotation. Pitch $1\,\text{mm}$ with $100$ divisions gives $\text{LC}=0.01\,\text{mm}$. Watch for **zero error**: if the instrument doesn't read zero when fully closed, every reading must be corrected (subtract a *positive* zero error, add the magnitude of a *negative* one). These instruments are the heart of [[phy-29-practical-physics]].

### Significant figures

**Significant figures** are the digits in a measurement you actually trust — all the certain digits plus the first uncertain one. The rules:

- **All non-zero digits are significant.** ($287.5$ → 4 sig figs.)
- **Zeros between non-zero digits are significant.** ($2.308$ → 4.)
- **Leading zeros are never significant** — they only fix the decimal point. ($0.00230$ → 3, namely 2,3,0.)
- **Trailing zeros after a decimal point are significant.** ($4.700$ → 4.)
- **Trailing zeros in a whole number with no decimal are ambiguous** ($4700$). The cure: **scientific notation** $4.7\times10^3$ (2 sig figs) vs $4.700\times10^3$ (4). A change of units never changes the count: $4.700\,\text{m}=470.0\,\text{cm}$ still has 4.
- **Exact numbers** (counts, and pure constants like the $2$ in $2\pi r$ or $\tfrac12$ in $\tfrac12 mv^2$) have *infinitely many* sig figs and never limit your answer.

**Arithmetic rules (memorise the distinction):**

- **Multiplication / division:** the result keeps as many *significant figures* as the input with the **fewest sig figs**. ($\frac{4.237\,\text{g}}{2.51\,\text{cm}^3}=1.69\,\text{g cm}^{-3}$ — 3 sig figs, set by the volume.)
- **Addition / subtraction:** the result keeps as many *decimal places* as the input with the **fewest decimal places**. ($436.32 + 227.2 + 0.301 = 663.8$ — one decimal, set by $227.2$.)

**Rounding off:** if the digit dropped is $>5$, round up; if $<5$, leave alone; if it's exactly $5$ (with nothing after), use the **round-to-even** convention — make the kept digit even. So $2.745 \to 2.74$ but $2.735 \to 2.74$. In multi-step work, **keep one guard digit** beyond the final precision and round only at the very end, or rounding errors accumulate.

### Errors in measurement

No measurement is perfect; the gap between the measured and true value is the **error**. Two broad kinds:

- **Systematic errors** — consistent, one-directional biases (zero error, miscalibration, parallax, a clock running fast). They can in principle be *found and corrected*.
- **Random errors** — unpredictable scatter from one trial to the next. Beaten down by **averaging many readings**.

Take $n$ readings $a_1,\dots,a_n$. The best estimate is the **mean**:

$$\bar a = \frac{1}{n}\sum_{i=1}^{n} a_i.$$

The **absolute error** of each reading is $\Delta a_i = |\bar a - a_i|$. The **mean absolute error** is

$$\overline{\Delta a} = \frac{1}{n}\sum_{i=1}^{n}|\Delta a_i|,$$

and we report the result as $a = \bar a \pm \overline{\Delta a}$. Two comparative measures:

$$\text{relative error} = \frac{\overline{\Delta a}}{\bar a}, \qquad \text{percentage error} = \frac{\overline{\Delta a}}{\bar a}\times 100\%.$$

(Connecting back to [[found-03-ratio-percent]].)

### Propagation (combination) of errors

When measured quantities are combined, their errors spread. The rules — derived by tracking the worst case:

**Sum or difference** $Z = A \pm B$: **absolute** errors add.

$$\Delta Z = \Delta A + \Delta B.$$

Notice that for a *difference* the errors still **add** while the value $A-B$ shrinks — so subtracting two close numbers is dangerous (the relative error blows up).

**Product or quotient** $Z = AB$ or $Z = A/B$: **relative** errors add.

$$\frac{\Delta Z}{Z} = \frac{\Delta A}{A} + \frac{\Delta B}{B}.$$

*Why?* For $Z=AB$, take logs (here's why logarithms earn their keep): $\ln Z = \ln A + \ln B$. Differentiating, $\frac{dZ}{Z} = \frac{dA}{A} + \frac{dB}{B}$, and we add magnitudes for the worst case. This is the workhorse of [[found-05-logarithms]] applied to physics.

**Powers** $Z = \dfrac{A^p B^q}{C^r}$: each **relative** error is multiplied by the magnitude of its exponent:

$$\frac{\Delta Z}{Z} = |p|\frac{\Delta A}{A} + |q|\frac{\Delta B}{B} + |r|\frac{\Delta C}{C}.$$

So a quantity raised to a high power is *very* sensitive to error: measuring a radius to 1% gives a volume ($\propto r^3$) good only to 3%. This single rule tells you, in any experiment, *which* measurement deserves the most careful instrument.

## Worked examples

**Example 1 — Dimensional formula and unit conversion.** Find the dimensions of gravitational constant $G$ (from $F = G\frac{m_1 m_2}{r^2}$) and convert its SI value $G = 6.67\times10^{-11}\,\text{N m}^2\,\text{kg}^{-2}$ to CGS.

From the law, $G = \dfrac{F r^2}{m_1 m_2}$, so

$$[G] = \frac{[\text{M L T}^{-2}][\text{L}^2]}{[\text{M}^2]} = [\text{M}^{-1}\text{L}^3\text{T}^{-2}].$$

With $a=-1, b=3, c=-2$ and going from SI (kg, m, s) to CGS (g, cm, s):

$$n_2 = 6.67\times10^{-11}\left(\frac{\text{kg}}{\text{g}}\right)^{-1}\!\left(\frac{\text{m}}{\text{cm}}\right)^{3}\!\left(\frac{\text{s}}{\text{s}}\right)^{-2} = 6.67\times10^{-11}\cdot (10^3)^{-1}\cdot(10^2)^3 = 6.67\times10^{-8}.$$

So $G = 6.67\times10^{-8}\,\text{cm}^3\,\text{g}^{-1}\,\text{s}^{-2}$.

**Example 2 — Deducing a formula by dimensions.** A liquid drop's oscillation period $T$ may depend on its radius $r$, density $\rho$, and surface tension $S$ (where $[S]=[\text{M T}^{-2}]$, force per length). Find $T$.

Write $T = k\,r^{x}\rho^{y}S^{z}$. Dimensionally,

$$[\text{T}] = [\text{L}]^x[\text{M L}^{-3}]^y[\text{M T}^{-2}]^z = [\text{M}^{y+z}\,\text{L}^{x-3y}\,\text{T}^{-2z}].$$

Match: $\text{T}: -2z=1\Rightarrow z=-\tfrac12$; $\;\text{M}: y+z=0\Rightarrow y=\tfrac12$; $\;\text{L}: x-3y=0\Rightarrow x=\tfrac32$. Hence

$$T = k\sqrt{\frac{\rho\, r^{3}}{S}}.$$

Dimensions deliver the form; experiment supplies $k$.

**Example 3 — Significant figures in a chain.** A wire's length is $2.31\,\text{m}$ and mass $0.0048\,\text{kg}$; report its linear mass density.

$$\lambda = \frac{m}{L} = \frac{0.0048\,\text{kg}}{2.31\,\text{m}}.$$

The mass $0.0048$ has 2 sig figs (leading zeros don't count); length has 3. Division keeps the **fewer**, so 2 sig figs. Arithmetic gives $0.0020779\ldots$, rounded to $2.1\times10^{-3}\,\text{kg m}^{-1}$.

**Example 4 — Error propagation (a full JEE-style problem).** In a Young's-modulus experiment, $Y = \dfrac{MgL}{\pi r^2 \ell}$, with measured fractional errors: $\frac{\Delta L}{L}=0.5\%$, $\frac{\Delta r}{r}=1\%$, $\frac{\Delta \ell}{\ell}=2\%$, and $M, g$ known exactly. Find the maximum percentage error in $Y$.

$Y$ is a product of powers: $L^{1}$, $r^{-2}$, $\ell^{-1}$. Relative errors add, each scaled by $|$exponent$|$:

$$\frac{\Delta Y}{Y} = \frac{\Delta L}{L} + 2\frac{\Delta r}{r} + \frac{\Delta \ell}{\ell} = 0.5\% + 2(1\%) + 2\% = 4.5\%.$$

The radius dominates because it enters squared — so to improve this experiment, measure $r$ more carefully (a screw gauge, not a scale). That insight *is* the payoff of error analysis.

## Common traps

- **Dimensionally correct ≠ correct.** Passing the homogeneity test never proves an equation; it only fails the wrong ones. A missing $2\pi$ or wrong dimensionless factor slips right through.
- **Forgetting that error rules differ for $\pm$ vs $\times\div$.** Absolute errors add for sum/difference; *relative* errors add for product/quotient. Mixing these up is the #1 JEE error-analysis mistake.
- **Subtraction destroys precision.** In $A-B$ with $A\approx B$, the absolute error stays $\Delta A+\Delta B$ but the value shrinks, so the *relative* error explodes. Beware experiments built on small differences.
- **Trailing-zero ambiguity.** $4700$ could be 2, 3, or 4 sig figs. Always switch to scientific notation to declare your precision.
- **Adding terms of different dimensions.** If you ever write something like $v + at^2$, stop — homogeneity is violated, the formula is wrong.
- **Dimensional method can't find pure numbers or handle >3 unknowns or sums.** Don't trust it to give you $k$, and don't apply it when the answer is a sum like $s = ut + \tfrac12at^2$.
- **Arguments of $\sin/\ln/e^{x}$ must be dimensionless.** If $\omega t$ or $t/\tau$ isn't a pure number, you've mis-assigned a dimension somewhere.
- **Round only at the end.** Rounding intermediate steps to the final sig-fig count compounds error — keep one guard digit.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — Is $v = \sqrt{2gh} + at$ a possible physical equation? Use dimensions.</summary>

$[\sqrt{2gh}] = \sqrt{[\text{L T}^{-2}][\text{L}]} = [\text{L T}^{-1}]$ (a velocity), but $[at] = [\text{L T}^{-2}][\text{T}] = [\text{L T}^{-1}]$ also a velocity. Both terms are $[\text{L T}^{-1}]$, matching the LHS $v$ — so it is **dimensionally consistent** (hence *possible*, though dimensions alone can't confirm it's actually correct).

</details>

<details class="check"><summary>Checkpoint 2 — The radius of a sphere is measured as $r = 2.00 \pm 0.02$ cm. What is the percentage error in its volume?</summary>

$V = \tfrac43\pi r^3 \propto r^3$, so $\frac{\Delta V}{V} = 3\frac{\Delta r}{r} = 3\times\frac{0.02}{2.00} = 3\times1\% = 3\%$. The cube triples the radius's error — measure $r$ precisely.

</details>

<details class="check"><summary>Checkpoint 3 — How many significant figures are in $0.0006032\,\text{m}^2$, and how would you write it in scientific notation?</summary>

Leading zeros don't count, so the significant digits are $6,0,3,2$ → **4 sig figs**. In scientific notation: $6.032\times10^{-4}\,\text{m}^2$, which makes the count unambiguous.

</details>

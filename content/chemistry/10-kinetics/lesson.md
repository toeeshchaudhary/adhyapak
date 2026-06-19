# Chemical Kinetics

> Thermodynamics tells you a reaction *can* happen; kinetics tells you *how fast* — diamond is thermodynamically "supposed" to turn into graphite, but the rate is so glacial that "diamonds are forever" is a perfectly safe marketing slogan, while a stick of dynamite is just as spontaneous and reaches the same equilibrium in microseconds.

**Prerequisites:** [[chem-06-equilibrium]]

## The big idea

Two chemicals sitting in a beaker are like two people who *could* shake hands. **Equilibrium** ([[chem-06-equilibrium]]) asks: at the end of the party, what fraction will have shaken hands? **Kinetics** asks a completely different question: *how quickly* do the handshakes happen — one per second, or one per century?

The two are independent. A reaction can be wildly favourable ($\Delta G \ll 0$) and yet unbelievably slow. Hydrogen and oxygen will sit together forever as a mixture; a single spark, and they react explosively. The spark didn't change the thermodynamics — it changed the **rate**.

The whole subject reduces to one master question:

> **How does the speed of a reaction depend on (1) concentration, (2) temperature, and (3) the presence of a catalyst — and what does that dependence tell us about the *mechanism* (the actual molecular steps)?**

Everything below is built to answer that.

## Build-up

### Rate of reaction — speed, defined carefully

Speed of a car is "distance per time." Speed of a reaction is **concentration change per time**. For $R \to P$, over an interval $\Delta t$:

$$r_{\text{avg}} = -\frac{\Delta[R]}{\Delta t} = +\frac{\Delta[P]}{\Delta t}$$

The minus sign on the reactant makes the rate **positive** (reactant concentration is falling, so $\Delta[R]<0$). Shrink the interval to an instant and the difference quotient becomes a derivative — exactly the move from [[math-13-limits-continuity]]:

$$r_{\text{inst}} = -\frac{d[R]}{dt} = +\frac{d[P]}{dt}$$

Graphically, the instantaneous rate is the **slope of the tangent** to a concentration-vs-time curve.

**Stoichiometry forces a single rate.** A reaction shouldn't have a different "speed" depending on which species you watch. For

$$aA + bB \to cC + dD$$

we *define* the unique rate of reaction by dividing each species' rate by its coefficient:

$$r = -\frac{1}{a}\frac{d[A]}{dt} = -\frac{1}{b}\frac{d[B]}{dt} = +\frac{1}{c}\frac{d[C]}{dt} = +\frac{1}{d}\frac{d[D]}{dt}$$

So for $2\text{N}_2\text{O}_5 \to 4\text{NO}_2 + \text{O}_2$, the $\text{NO}_2$ appears **4 times** as fast as $\text{O}_2$ is produced, and $\text{N}_2\text{O}_5$ disappears twice as fast as $\text{O}_2$ forms. Units of rate: $\text{mol L}^{-1}\text{s}^{-1}$ (or $\text{atm s}^{-1}$ for gases tracked by partial pressure, since $p \propto c$ at fixed $T$ — recall the ideal gas law from [[chem-02-states-of-matter]]).

### Rate law, rate constant, order — the experimental heart

The **rate law** says how rate depends on concentrations:

$$r = k[A]^x[B]^y$$

Three crucial facts, each a JEE landmine:

- $k$ is the **rate constant** — independent of concentration, but it *does* depend on temperature and catalyst.
- The exponents $x, y$ are the **orders** with respect to $A$ and $B$. Their sum $n = x+y$ is the **overall order**.
- **The exponents are found by experiment, NOT read off the stoichiometric coefficients.** For $\text{CHCl}_3 + \text{Cl}_2 \to \text{CCl}_4 + \text{HCl}$, experiment gives $r = k[\text{CHCl}_3][\text{Cl}_2]^{1/2}$ — coefficients are all 1, yet the order in $\text{Cl}_2$ is $\tfrac12$. Order can be $0$, a fraction, or even negative.

**Units of $k$ encode the order.** Since rate has units $\text{mol L}^{-1}\text{s}^{-1}$ and $[A]^n$ has units $(\text{mol L}^{-1})^n$:

$$[k] = (\text{mol L}^{-1})^{1-n}\,\text{s}^{-1} = \text{mol}^{1-n}\,\text{L}^{n-1}\,\text{s}^{-1}$$

So zero order $\Rightarrow \text{mol L}^{-1}\text{s}^{-1}$, first order $\Rightarrow \text{s}^{-1}$, second order $\Rightarrow \text{mol}^{-1}\text{L s}^{-1}$. **You can read the order straight off the units of $k$** — a free question every year.

**Finding order from data (initial-rate method).** Run experiments doubling one concentration at a time and watch what the rate does: if doubling $[A]$ multiplies the rate by $2^x$, then the order in $A$ is $x$. (Rate $\times 4$ when $[A]$ doubles $\Rightarrow$ second order in $A$.)

**The four factors that change a rate.** Pull together what controls how fast a reaction runs:

- **Concentration** — more reactant per litre means more collisions per second, so rate goes up (exactly the $[A]^x[B]^y$ dependence above).
- **Pressure** (for gases) — squeezing a gaseous reaction into a smaller volume raises every gas concentration ($c = p/RT$ at fixed $T$), so for a positive-order gas reaction, *raising the pressure speeds it up* for the same reason concentration does. Pressure is just "concentration in disguise" for gases.
- **Temperature** — the big lever; covered in the Arrhenius section below.
- **Catalyst** — a separate pathway with a lower barrier; covered in the Catalysis section.

### Molecularity vs order — don't confuse them

- **Order** is experimental, applies to *any* reaction (elementary or complex), and can be zero/fractional.
- **Molecularity** is the number of species colliding *simultaneously* in a single **elementary** step. It is a positive integer ($1, 2,$ or rarely $3$ — four-body collisions are vanishingly improbable) and is *defined only for elementary reactions*.

A balanced equation rarely shows the true mechanism. Complex reactions proceed through a sequence of elementary steps. The slowest step is the **rate-determining step (RDS)** — like a relay team's speed being set by its slowest runner. For a complex reaction, the **observed order equals the molecularity of the RDS**.

> Example: $2\text{H}_2\text{O}_2 \xrightarrow{\text{I}^-} 2\text{H}_2\text{O} + \text{O}_2$ has $r = k[\text{H}_2\text{O}_2][\text{I}^-]$ (first order in each). The slow step is $\text{H}_2\text{O}_2 + \text{I}^- \to \text{H}_2\text{O} + \text{IO}^-$ (bimolecular), and $\text{IO}^-$ is a fleeting **intermediate** — formed and consumed, absent from the overall equation.

### Integrated rate laws — concentration as a function of time

The rate law is a differential equation; integrating it ([[math-17-differential-equations]]) gives concentration vs *time* directly, which is far easier to test against data.

**Zero order** ($R\to P$, $-\tfrac{d[R]}{dt}=k$). Separate and integrate:

$$[R] = [R]_0 - kt$$

A **straight line** of $[R]$ vs $t$, slope $-k$. The rate is utterly indifferent to concentration — this happens when something *else* is the bottleneck, e.g. a saturated catalyst surface ($2\text{NH}_3 \xrightarrow{\text{Pt, hot}} \text{N}_2+3\text{H}_2$) or a fixed amount of enzyme. Half-life:

$$t_{1/2} = \frac{[R]_0}{2k} \quad(\propto [R]_0)$$

Also note a zero-order reaction *finishes in finite time*: $[R]=0$ at $t = [R]_0/k$.

**First order** ($-\tfrac{d[R]}{dt}=k[R]$). Separate: $\tfrac{d[R]}{[R]}=-k\,dt$, integrate:

$$\ln[R] = \ln[R]_0 - kt \quad\Longleftrightarrow\quad [R]=[R]_0\,e^{-kt}$$

Rearranged into the forms you'll actually compute with (using $\log$ from [[found-05-logarithms]]):

$$k = \frac{1}{t}\ln\frac{[R]_0}{[R]} = \frac{2.303}{t}\log\frac{[R]_0}{[R]}$$

A plot of $\ln[R]$ vs $t$ is linear with slope $-k$. The signature property:

$$t_{1/2} = \frac{\ln 2}{k} = \frac{0.693}{k} \quad(\text{independent of } [R]_0!)$$

Constant half-life is the fingerprint of first order — every half-life chops the amount in half again, so after $n$ half-lives, $[R]=[R]_0/2^n$. **All radioactive decay is first order** (link to [[phy-27-nuclei]]); $k$ there is called the decay constant $\lambda$.

For a **first-order gas reaction** $A(g)\to B(g)+C(g)$ tracked by total pressure $p_t$: if $p_i$ is the initial pressure of $A$ and $x$ the drop in $p_A$, then $p_t = p_i + x$, so $x = p_t - p_i$ and $p_A = 2p_i - p_t$. Plug into $k=\tfrac{2.303}{t}\log\frac{p_i}{p_A}$.

**Second order** (single reactant, $-\tfrac{d[R]}{dt}=k[R]^2$) — in JEE-Advanced scope. Integrate $\tfrac{d[R]}{[R]^2}=-k\,dt$:

$$\frac{1}{[R]} = \frac{1}{[R]_0} + kt$$

Linear in $\tfrac{1}{[R]}$ vs $t$, slope $+k$. Half-life $t_{1/2}=\dfrac{1}{k[R]_0}$ — **inversely** proportional to initial concentration (the opposite trend to zero order).

| Order | Integrated form | Linear plot | $t_{1/2}$ |
|---|---|---|---|
| 0 | $[R]=[R]_0-kt$ | $[R]$ vs $t$ | $\dfrac{[R]_0}{2k}\ \propto [R]_0$ |
| 1 | $\ln[R]=\ln[R]_0-kt$ | $\ln[R]$ vs $t$ | $\dfrac{0.693}{k}\ $ (const.) |
| 2 | $\frac1{[R]}=\frac1{[R]_0}+kt$ | $\dfrac1{[R]}$ vs $t$ | $\dfrac{1}{k[R]_0}\ \propto \dfrac1{[R]_0}$ |

**Pseudo-first order.** A genuinely second-order reaction can *masquerade* as first order if one reactant is in huge excess so its concentration barely changes. Acid hydrolysis of ester (or inversion of cane sugar) is $r=k[\text{ester}][\text{H}_2\text{O}]$, but with water in vast excess $[\text{H}_2\text{O}]$ is essentially constant, folding into $k' = k[\text{H}_2\text{O}]$, leaving $r=k'[\text{ester}]$ — clean first order.

### Temperature dependence — the Arrhenius equation

Rates roughly **double for every 10 K** rise. Why so dramatic? Because only molecules with energy above a threshold can react, and that high-energy tail grows fast with $T$.

**Activation energy $E_a$** is the energy barrier reactants must climb to reach the **activated complex / transition state** at the peak of the energy profile. Picture potential energy vs reaction coordinate: reactants → up over a hump of height $E_a$ → down to products. The *forward* and *backward* barriers differ by $\Delta H$ of the reaction:

$$E_{a,\text{forward}} - E_{a,\text{backward}} = \Delta H_{\text{rxn}}$$

(ties to enthalpy from [[chem-05-thermodynamics]]).

The **Arrhenius equation**:

$$\boxed{k = A\,e^{-E_a/RT}}$$

- $A$ = pre-exponential / frequency factor (≈ collision frequency, with orientation baked in).
- $e^{-E_a/RT}$ = the **fraction of collisions energetic enough** to react (from the Maxwell–Boltzmann distribution — recall the energy distribution of [[chem-02-states-of-matter]] / [[phy-12-kinetic-theory]]).

Take logs to linearise:

$$\ln k = \ln A - \frac{E_a}{R}\,\frac{1}{T} \qquad\Longleftrightarrow\qquad \log k = \log A - \frac{E_a}{2.303\,R}\,\frac{1}{T}$$

A plot of $\ln k$ vs $\tfrac1T$ is a **straight line, slope $-E_a/R$, intercept $\ln A$** — the standard way to extract $E_a$ experimentally. For two temperatures, subtract:

$$\log\frac{k_2}{k_1} = \frac{E_a}{2.303\,R}\left(\frac{1}{T_1}-\frac{1}{T_2}\right) = \frac{E_a}{2.303\,R}\left(\frac{T_2 - T_1}{T_1 T_2}\right)$$

This two-point form is your workhorse for "rate doubles/quadruples when $T$ goes from … to …" problems.

### Collision theory — where $A$ comes from

For a bimolecular gas reaction $A+B\to$ products, collision theory (built on [[phy-12-kinetic-theory]]) writes

$$\text{Rate} = P\,Z_{AB}\,e^{-E_a/RT}$$

- $Z_{AB}$ = collision frequency (collisions per unit volume per second).
- $e^{-E_a/RT}$ = energy criterion (must collide harder than the **threshold energy** $=E_a+$ energy already possessed).
- $P$ = **steric / probability factor** — corrects for the fact that molecules must collide in the *right orientation*. For simple atoms $P\approx 1$; for big floppy molecules $P\ll 1$, explaining why collision theory over-predicts rates for complex species.

Comparing with Arrhenius shows $A \approx P\,Z_{AB}$.

### Catalysis

A **catalyst** speeds a reaction without being consumed, by providing an **alternative pathway with lower $E_a$**. It does *not*:

- change $\Delta G$, $\Delta H$, or the **equilibrium constant** $K$ (it lowers the barrier in *both* directions equally — see [[chem-06-equilibrium]]);
- make a non-spontaneous reaction go (only spontaneous ones get accelerated).

It merely lets the system reach the *same* equilibrium *faster*. Types:

- **Homogeneous** — catalyst and reactants in one phase (e.g. acid-catalysed ester hydrolysis).
- **Heterogeneous** — different phases; reaction happens on a solid surface (e.g. Pt, Fe in Haber process). Solid catalysts are prized for **activity** (how much they speed things up) and **selectivity** (steering toward one product). This is the gateway to adsorption ideas in [[chem-13-surface-chemistry]].
- **Enzyme catalysis** — biological catalysts (proteins) with an **active site**; substrate binds to form an enzyme–substrate complex ($E+S \rightleftharpoons ES \to E+P$), spectacularly efficient and selective, lowering $E_a$ enormously.

## Worked examples

**Example 1 — order, rate constant units, and rate from a table.** For $2A+B\to C+D$:

| Expt | $[A]$ | $[B]$ | rate ($\text{mol L}^{-1}\text{min}^{-1}$) |
|---|---|---|---|
| I | 0.1 | 0.1 | $6.0\times10^{-3}$ |
| II | 0.3 | 0.2 | $7.2\times10^{-2}$ |
| III | 0.3 | 0.4 | $2.88\times10^{-1}$ |
| IV | 0.4 | 0.1 | $2.40\times10^{-2}$ |

Find the rate law and $k$.

*Order in $A$* (compare I & IV, $[B]$ fixed): $[A]$ goes $\times 4$ ($0.1\to0.4$), rate goes $\times 4$ ($6.0\times10^{-3}\to2.40\times10^{-2}$). So $4^x=4\Rightarrow x=1$.
*Order in $B$* (compare II & III, $[A]$ fixed): $[B]$ goes $\times 2$, rate goes $\times 4$ ($7.2\times10^{-2}\to2.88\times10^{-1}$). So $2^y=4\Rightarrow y=2$.

Rate law $r=k[A][B]^2$, overall order 3. Solve $k$ from Expt I:
$$k=\frac{6.0\times10^{-3}}{(0.1)(0.1)^2}=\frac{6.0\times10^{-3}}{10^{-3}}=6.0\ \text{mol}^{-2}\text{L}^2\text{min}^{-1}.$$

**Example 2 — first-order timing.** A first-order reaction is 30% decomposed in 40 min. Find $t_{1/2}$.

30% gone $\Rightarrow [R]=0.70[R]_0$. Use $k=\tfrac{2.303}{t}\log\tfrac{[R]_0}{[R]}$:
$$k=\frac{2.303}{40}\log\frac{1}{0.70}=\frac{2.303}{40}\,(0.1549)=8.92\times10^{-3}\ \text{min}^{-1}.$$
$$t_{1/2}=\frac{0.693}{k}=\frac{0.693}{8.92\times10^{-3}}\approx 77.7\ \text{min}.$$

**Example 3 — Arrhenius two-point.** The rate quadruples when $T$ rises from 293 K to 313 K. Find $E_a$ ($R=8.314\,\text{J mol}^{-1}\text{K}^{-1}$).

$\tfrac{k_2}{k_1}=4$, so $\log 4 = 0.602$. Then
$$0.602=\frac{E_a}{2.303\times8.314}\left(\frac{313-293}{293\times313}\right)=\frac{E_a}{19.15}\left(\frac{20}{91709}\right).$$
$$E_a = \frac{0.602\times19.15\times91709}{20}\approx 5.29\times10^{4}\ \text{J mol}^{-1}=52.9\ \text{kJ mol}^{-1}.$$

**Example 4 — gas-phase first order via total pressure.** For $\text{SO}_2\text{Cl}_2(g)\to\text{SO}_2(g)+\text{Cl}_2(g)$ at constant volume, $p_t=0.5\,\text{atm}$ at $t=0$ and $0.6\,\text{atm}$ at $t=100\,\text{s}$. Find $k$, then the rate when $p_t=0.65\,\text{atm}$.

Let $x$ = drop in $p_{\text{SO}_2\text{Cl}_2}$. Then $p_t=(p_i-x)+x+x=p_i+x$, so $x=p_t-p_i$ and $p_A=p_i-x=2p_i-p_t$.
At $t=100$: $p_A=2(0.5)-0.6=0.4\,\text{atm}$.
$$k=\frac{2.303}{100}\log\frac{0.5}{0.4}=\frac{2.303}{100}(0.0969)=2.23\times10^{-3}\ \text{s}^{-1}.$$
At $p_t=0.65$: $p_A=2(0.5)-0.65=0.35\,\text{atm}$. Rate $=k\,p_A=(2.23\times10^{-3})(0.35)=7.8\times10^{-4}\ \text{atm s}^{-1}.$

## Common traps

- **Reading order off the equation.** Orders are *experimental*; never assume they equal the coefficients unless told the step is elementary. The classic $\text{KClO}_3+6\text{FeSO}_4+\dots$ "looks 10th order" but is actually 2nd order.
- **Molecularity vs order.** Molecularity is a positive integer for an *elementary* step only; order can be 0, fractional, or negative and applies to any reaction. Don't say "molecularity = 0."
- **$t_{1/2}$ dependence.** First order: $t_{1/2}$ is *constant*. Zero order: $t_{1/2}\propto[R]_0$. Second order: $t_{1/2}\propto 1/[R]_0$. Mixing these up is the most common kinetics error.
- **$\ln$ vs $\log$ and the 2.303.** $k=\tfrac{1}{t}\ln\tfrac{[R]_0}{[R]}=\tfrac{2.303}{t}\log\tfrac{[R]_0}{[R]}$. Drop the 2.303 only with $\ln$, never with $\log_{10}$.
- **Catalyst myths.** A catalyst does **not** change $\Delta H$, $\Delta G$, $K_{eq}$, or the position of equilibrium — only $E_a$ and hence the *rate*. It speeds forward and reverse equally.
- **Sign of the Arrhenius slope.** $\ln k$ vs $1/T$ has slope $-E_a/R$ (negative). Forgetting the minus flips the sign of $E_a$.
- **Forgetting the $1/a$ in the rate definition.** For $2\text{N}_2\text{O}_5\to4\text{NO}_2+\text{O}_2$, $-\tfrac12\tfrac{d[\text{N}_2\text{O}_5]}{dt}=\tfrac14\tfrac{d[\text{NO}_2]}{dt}=\tfrac{d[\text{O}_2]}{dt}$. Match coefficients carefully.
- **Units of $k$ as a shortcut, but watch the order.** $\text{s}^{-1}\Rightarrow$ first order; $\text{mol}^{-1}\text{L s}^{-1}\Rightarrow$ second; $\text{mol L}^{-1}\text{s}^{-1}\Rightarrow$ zero.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — A reaction has rate constant $k = 3\times10^{-4}\,\text{mol L}^{-1}\text{s}^{-1}$. What is its order, and how does its rate depend on reactant concentration?</summary>

The units $\text{mol L}^{-1}\text{s}^{-1}$ are those of a **zero-order** rate constant. The rate equals $k$ and is **independent of concentration**. Why: $[k]=(\text{mol L}^{-1})^{1-n}\text{s}^{-1}$, which matches concentration/time only when $n=0$.

</details>

<details class="check"><summary>Checkpoint 2 — For a first-order reaction, how long to go from 100% to 12.5% of the initial amount, in terms of $t_{1/2}$?</summary>

$12.5\% = \tfrac18 = \tfrac1{2^3}$, so it takes **3 half-lives** $=3\,t_{1/2}$. Why: first order means each half-life halves the amount, independent of how much is present, so $100\to50\to25\to12.5$.

</details>

<details class="check"><summary>Checkpoint 3 — Two reactions have the same $A$ but reaction X has $E_a = 50\,\text{kJ/mol}$ and Y has $E_a=100\,\text{kJ/mol}$. Which is faster at room temperature, and which speeds up *more* when heated?</summary>

**X is faster** (smaller barrier ⇒ larger $e^{-E_a/RT}$). But **Y speeds up more per degree**: the temperature sensitivity scales with $E_a$ (slope $-E_a/R$ in $\ln k$ vs $1/T$), so the higher-barrier reaction gains relatively more rate on heating.

</details>

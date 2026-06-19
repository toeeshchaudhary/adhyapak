# Nuclei

> A single kilogram of uranium, splitting silently in a reactor core, releases the same energy as burning ten million kilograms of coal — because the nucleus hides a binding energy a *million times* fiercer than any chemical bond, and this chapter is the key that unlocks it.

**Prerequisites:** [[phy-26-atoms]]

## The big idea

In [[phy-26-atoms]] you learned that an atom is almost entirely empty space, with all its positive charge and over $99.9\%$ of its mass crushed into a speck at the centre — the **nucleus**. If an atom were blown up to the size of a classroom, the nucleus would be a pinhead. Yet that pinhead is where the real action is.

The nucleus is built from two kinds of particles, collectively called **nucleons**:

- **protons** — positive charge $+e$, mass $\approx 1.0073\,\text{u}$,
- **neutrons** — no charge, mass $\approx 1.0087\,\text{u}$ (a hair heavier).

Two questions drive the whole chapter. **First:** what holds a bag of mutually-repelling protons together against the Coulomb force that should blow them apart? (Answer: a brand-new force — the strong nuclear force.) **Second:** where does *nuclear energy* come from? (Answer: a tiny missing sliver of mass, converted via $E=mc^2$.) Get those two ideas and fission reactors, fusion in the Sun, and radioactive decay all fall out as consequences.

## Build-up

### Composition and notation

We label a nuclear species — a **nuclide** — as $^{A}_{Z}X$, where:

- $Z$ = **atomic number** = number of protons (= the element's identity, its place in the periodic table),
- $N$ = **neutron number** = number of neutrons,
- $A = Z + N$ = **mass number** = total nucleons.

So $^{197}_{79}\text{Au}$ has $79$ protons and $197 - 79 = 118$ neutrons. Three family words you must keep straight:

- **Isotopes** — same $Z$, different $N$ (same element, different mass). E.g. hydrogen's $^{1}_{1}\text{H}$, deuterium $^{2}_{1}\text{H}$, tritium $^{3}_{1}\text{H}$. Same chemistry, different nucleus.
- **Isobars** — same $A$, different $Z$. E.g. $^{3}_{1}\text{H}$ and $^{3}_{2}\text{He}$.
- **Isotones** — same $N$, different $Z$. E.g. $^{198}_{80}\text{Hg}$ and $^{197}_{79}\text{Au}$ (both have $N=118$).

Atomic masses are quoted in the **atomic mass unit** $\text{u}$, defined as $\tfrac{1}{12}$ the mass of one $^{12}\text{C}$ atom:

$$1\,\text{u} = 1.66054 \times 10^{-27}\,\text{kg}.$$

The energy equivalent of $1\,\text{u}$ — a number you will use constantly — is

$$1\,\text{u} \times c^2 = 931.5\ \text{MeV}, \qquad\text{so}\qquad 1\,\text{u} \equiv 931.5\ \text{MeV}/c^2.$$

(The average atomic mass of an element is the abundance-weighted mean of its isotope masses — that weighted-average idea is exactly the [[chem-01-mole-concept]] arithmetic of [[found-03-ratio-percent]].)

### Size of the nucleus — constant density

Electron-scattering experiments reveal that a nucleus of mass number $A$ has radius

$$\boxed{R = R_0\, A^{1/3}}, \qquad R_0 = 1.2\ \text{fm} = 1.2 \times 10^{-15}\,\text{m}.$$

The cube root is the whole story. Volume $\propto R^3 \propto A$, and mass $\propto A$, so

$$\rho = \frac{\text{mass}}{\text{volume}} = \frac{A \cdot m_{\text{nucleon}}}{\tfrac{4}{3}\pi R_0^3 A} = \text{constant} \approx 2.3 \times 10^{17}\ \text{kg m}^{-3},$$

**independent of $A$.** Every nucleus has the same density — like drops of one incompressible liquid. (That density is $10^{14}$ times that of water; a teaspoon of it weighs as much as a mountain. Neutron stars are essentially giant nuclei.) A handy exam shortcut: the ratio of two nuclear radii is $R_1/R_2 = (A_1/A_2)^{1/3}$.

### The strong nuclear force

Coulomb's law ([[phy-15-electrostatics]]) says all those protons should violently repel. Something stronger glues them. Its features:

1. **Strongest known force** at nuclear range — far stronger than Coulomb or gravity, so it overwhelms proton–proton repulsion.
2. **Short-ranged.** It dies to zero beyond a few femtometres. The potential energy of two nucleons is minimum near $r_0 \approx 0.8\,\text{fm}$: **attractive** for $r > 0.8\,\text{fm}$, strongly **repulsive** for $r < 0.8\,\text{fm}$ (so nucleons can't collapse into each other — this is what fixes nuclear density).
3. **Charge-independent.** The $n$–$n$, $p$–$n$ and $p$–$p$ nuclear forces are essentially equal — it doesn't care about electric charge.

The short range is *why* binding energy per nucleon is constant for mid-sized nuclei (next section): a nucleon deep inside only "feels" its handful of immediate neighbours, never the whole nucleus. This is called **saturation**.

### Mass defect and binding energy — the heart of the chapter

Weigh a nucleus and weigh its loose parts separately, and the parts always weigh **more**. The shortfall is the **mass defect**:

$$\boxed{\Delta M = \big[\,Z\,m_p + (A-Z)\,m_n\,\big] - M_{\text{nucleus}}.}$$

Where did the missing mass go? By Einstein's [[phy-25-dual-nature]]-era relation $E = mc^2$, it was released as energy when the nucleus formed. To pull the nucleus *back* apart into free nucleons you must put that energy *back in*. This is the **binding energy**:

$$\boxed{E_b = \Delta M \, c^2 = \big[\,Z\,m_p + (A-Z)\,m_n - M\,\big]c^2.}$$

A bigger $E_b$ means a more tightly bound, more stable nucleus. The cleanest single number to compare nuclei is the **binding energy per nucleon**:

$$E_{bn} = \frac{E_b}{A}.$$

> **Mass-defect bookkeeping trick.** Tables usually give *atomic* masses (nucleus + electrons), not bare nuclear masses. If you build $\Delta M$ using the atomic mass of the nuclide on one side and $Z$ hydrogen-atom masses $m_{\text{H}}$ (each a proton + one electron) on the other, the $Z$ electron masses cancel automatically:
> $$\Delta M = \big[\,Z\,m_{\text{H}} + (A-Z)\,m_n\,\big] - M_{\text{atom}}.$$
> Use $m_{\text{H}}$ when the data are atomic masses; use $m_p$ when they are nuclear masses. Getting this wrong is the #1 binding-energy slip.

### The binding-energy curve

Plot $E_{bn}$ against $A$ and you get the single most important graph in nuclear physics:

- It rises steeply for light nuclei, reaches a broad **maximum of about $8.75\ \text{MeV}$ near $A = 56$** (iron — the most tightly bound, the ash of stellar fusion),
- stays nearly **flat at $\approx 8\ \text{MeV}$** across the middle ($30 < A < 170$),
- and slopes gently down for heavy nuclei (to $\approx 7.6\ \text{MeV}$ at $A = 238$).

Two profound consequences, both about *moving uphill* toward the $A=56$ peak (where nucleons are most tightly bound, so energy is released):

- **Split a heavy nucleus** ($A \approx 240$, $E_{bn}\approx 7.6$) into two mid-sized pieces ($A\approx 120$, $E_{bn}\approx 8.5$) → energy released. This is **fission**.
- **Fuse two light nuclei** into a heavier one further up the steep left slope → energy released. This is **fusion**.

### Radioactivity — the three decays

Some nuclei are unstable and spontaneously transmute, emitting radiation. Stability needs roughly $N \approx Z$ for light nuclei, rising to $N \approx 1.5\,Z$ for heavy ones (extra neutrons dilute the proton repulsion). Nuclei off this stability line decay in three ways:

- **$\alpha$-decay:** ejects a helium nucleus $^{4}_{2}\text{He}$. $\;^{A}_{Z}X \to {}^{A-4}_{Z-2}Y + {}^{4}_{2}\text{He}$. ($Z$ drops by 2, $A$ by 4.) Massive, slow, stopped by paper; doubly so the most ionising.
- **$\beta^-$-decay:** a neutron turns into a proton, ejecting an electron and an antineutrino. $\;^{A}_{Z}X \to {}^{A}_{Z+1}Y + e^- + \bar{\nu}$. ($Z$ up by 1, $A$ unchanged.) ($\beta^+$ decay does the reverse: $p \to n + e^+ + \nu$, $Z$ down by 1.)
- **$\gamma$-decay:** a nucleus left in an excited state drops to a lower state, emitting a high-energy photon (hundreds of keV up). No change in $Z$ or $A$ — just a [[phy-22-em-waves]] photon, like an atomic spectral line but a million times more energetic.

### The law of radioactive decay

Decay is **random**: you cannot predict *which* nucleus decays *when*, only that each has a fixed probability per unit time. So the number decaying in time $dt$ is proportional to the number present:

$$-\frac{dN}{dt} = \lambda N,$$

where $\lambda$ is the **decay constant**. This is a first-order [[math-17-differential-equations]]. Separating variables and integrating from $N_0$ at $t=0$:

$$\int_{N_0}^{N}\frac{dN}{N} = -\lambda \int_0^t dt \;\Longrightarrow\; \boxed{N = N_0\, e^{-\lambda t}.}$$

Exponential decay — the same shape as a discharging capacitor in [[phy-16-capacitance]]. The **activity** $R$ (decays per second, measured in becquerel, $1\ \text{Bq} = 1$ decay/s) follows the identical law:

$$R = -\frac{dN}{dt} = \lambda N = \lambda N_0 e^{-\lambda t} = R_0\, e^{-\lambda t}.$$

(The old unit is the curie, $1\ \text{Ci} = 3.7\times10^{10}\ \text{Bq}$.)

**Half-life** $T_{1/2}$ — time for the sample to halve. Set $N = N_0/2$:

$$\tfrac{1}{2} = e^{-\lambda T_{1/2}} \;\Longrightarrow\; \boxed{T_{1/2} = \frac{\ln 2}{\lambda} = \frac{0.693}{\lambda}.}$$

After $n$ half-lives the surviving fraction is $\left(\tfrac12\right)^n$, i.e. $N = N_0 / 2^{\,t/T_{1/2}}$ — a [[found-04-exponents-roots]] you should be able to do in your head for whole $n$.

**Mean life** $\tau$ — the average lifetime of a nucleus, $\tau = \dfrac{1}{\lambda}$. Relating the two:

$$\boxed{\tau = \frac{1}{\lambda} = \frac{T_{1/2}}{\ln 2} = 1.44\, T_{1/2}.}$$

(Half-life is always shorter than mean life because the long-lived stragglers drag the average up.)

### Nuclear reactions and the Q-value

In any nuclear reaction $A + b \to C + d$, charge ($Z$) and nucleon number ($A$) are each conserved (you balance them like a [[chem-08-redox]] equation), but **rest mass is not** — the difference becomes kinetic energy. The **Q-value** measures the energy released:

$$\boxed{Q = \big(\,M_{\text{initial}} - M_{\text{final}}\,\big)c^2 = \text{(KE of products)} - \text{(KE of reactants)}.}$$

- $Q > 0$: **exothermic** (mass lost → energy released, e.g. fission, fusion, all spontaneous decays).
- $Q < 0$: **endothermic** (energy must be supplied to make it go).

For a decay $X \to Y + \text{particle}$, the released $Q$ appears as the kinetic energy of the products, shared by [[phy-05-com-momentum-collisions]] (momentum conservation — the lighter fragment recoils faster).

### Fission

A slow neutron absorbed by $^{235}_{92}\text{U}$ makes the wobbly $^{236}_{92}\text{U}$, which splits:

$$^{1}_{0}n + {}^{235}_{92}\text{U} \to {}^{236}_{92}\text{U} \to {}^{144}_{56}\text{Ba} + {}^{89}_{36}\text{Kr} + 3\,{}^{1}_{0}n.$$

About $200\ \text{MeV}$ is released per fission (estimate it from the curve: $A=240$ at $7.6$ vs two $A=120$ at $8.5$ gives $240 \times 0.9 \approx 216\ \text{MeV}$). Crucially, **extra neutrons** come out — each can trigger another fission. A self-sustaining **chain reaction** results: controlled in a reactor, runaway in a bomb. The fragments are themselves radioactive and $\beta$-decay toward stability.

### Fusion

Light nuclei fuse into a heavier, more tightly bound one, releasing energy:

$$^{2}_{1}\text{H} + {}^{2}_{1}\text{H} \to {}^{3}_{2}\text{He} + n + 3.27\ \text{MeV}.$$

But the two positive nuclei must be hurled together hard enough to beat their **Coulomb barrier** (the repulsive [[phy-15-electrostatics]] hill, $\sim$ hundreds of keV). That demands enormous temperatures — equating thermal energy $\tfrac32 kT$ ([[phy-12-kinetic-theory]]) to the barrier gives $T \sim 10^9\,\text{K}$. This **thermonuclear** fusion powers the stars. In the Sun's core ($\sim 1.5\times10^7\,\text{K}$) the net **proton–proton cycle** burns four protons into one helium nucleus,

$$4\,{}^{1}_{1}\text{H} + 2e^- \to {}^{4}_{2}\text{He} + 2\nu + 6\gamma + 26.7\ \text{MeV},$$

which is the energy keeping you warm right now.

## Worked examples

**Example 1 — nuclear radius ratio.** Find the ratio of the radii of $^{197}_{79}\text{Au}$ and $^{107}_{47}\text{Ag}$.

Only $A$ matters: $R \propto A^{1/3}$, so

$$\frac{R_{\text{Au}}}{R_{\text{Ag}}} = \left(\frac{197}{107}\right)^{1/3} = (1.84)^{1/3} \approx 1.23.$$

The gold nucleus is about $23\%$ larger in radius — note how weakly radius grows with mass, thanks to the cube root.

**Example 2 — binding energy of $^{16}_{8}\text{O}$.** Given atomic masses $m_{\text{H}} = 1.00783\,\text{u}$, $m_n = 1.00867\,\text{u}$, $M(^{16}\text{O}) = 15.99491\,\text{u}$. Find $E_b$ and $E_{bn}$.

Use atomic masses, so use $m_{\text{H}}$ (electrons cancel). Here $Z=8$, $A-Z=8$:

$$\Delta M = \big[8(1.00783) + 8(1.00867)\big] - 15.99491 = 16.13200 - 15.99491 = 0.13709\,\text{u}.$$

$$E_b = 0.13709 \times 931.5 = 127.7\ \text{MeV}, \qquad E_{bn} = \frac{127.7}{16} = 7.98\ \text{MeV/nucleon}.$$

Right on the $\approx 8\ \text{MeV}$ plateau — oxygen is a very stable nucleus.

**Example 3 — half-life arithmetic.** A radioactive source has half-life $T_{1/2} = 6.0$ hours and initial activity $R_0 = 8000\ \text{Bq}$. (a) Find $\lambda$. (b) What is the activity after $18$ hours? (c) What fraction remains after $24$ hours?

(a) $\displaystyle \lambda = \frac{0.693}{6.0} = 0.1155\ \text{h}^{-1} = 3.21\times10^{-5}\,\text{s}^{-1}.$

(b) $18\ \text{h} = 3$ half-lives, so $R = R_0\left(\tfrac12\right)^3 = 8000/8 = 1000\ \text{Bq}.$

(c) $24\ \text{h} = 4$ half-lives, so fraction left $= \left(\tfrac12\right)^4 = \tfrac{1}{16} = 6.25\%.$

Whole numbers of half-lives → just halve repeatedly; no exponential needed.

**Example 4 — Q-value of a fusion reaction.** For $^{2}_{1}\text{H} + {}^{2}_{1}\text{H} \to {}^{3}_{1}\text{H} + {}^{1}_{1}\text{H}$, given $m(^{2}\text{H}) = 2.014102\,\text{u}$, $m(^{3}\text{H}) = 3.016049\,\text{u}$, $m(^{1}\text{H}) = 1.007825\,\text{u}$, find $Q$ and classify the reaction.

$$\Delta m = \underbrace{2(2.014102)}_{\text{LHS}} - \underbrace{(3.016049 + 1.007825)}_{\text{RHS}} = 4.028204 - 4.023874 = 0.004330\,\text{u}.$$

$$Q = 0.004330 \times 931.5 = 4.03\ \text{MeV} > 0 \;\Rightarrow\; \textbf{exothermic}.$$

The electron masses balance ($1+1$ on each side), so using atomic masses directly is safe here. Positive $Q$ means energy is liberated — as expected for fusion of light nuclei.

## Common traps

- **$m_p$ vs $m_{\text{H}}$ in mass defect.** If the data are *atomic* masses, use $m_{\text{H}}$ (= proton + electron) for the protons so the $Z$ electrons cancel. Mixing $m_p$ with atomic $M$ leaves $Z$ stray electron masses — a wrong answer every time.
- **Binding energy is energy *released* on formation / *required* to break apart**, not some energy "stored to be released." The nucleus is the low-energy state; you spend $E_b$ to dismantle it.
- **Confusing half-life and mean life.** $\tau = 1.44\,T_{1/2}$, and $\tau$ is the *larger*. Also $T_{1/2} = 0.693/\lambda$, not $1/\lambda$.
- **$\left(\tfrac12\right)^n$ only when $t$ is a whole number of half-lives.** For non-integer times use $N = N_0 e^{-\lambda t}$ — don't fudge it.
- **Activity $\ne$ number of nuclei.** $R = \lambda N$. A sample with a *huge* number of long-lived nuclei (tiny $\lambda$) can have *low* activity, and vice versa.
- **Sign of $Q$.** $Q = (M_{\text{initial}} - M_{\text{final}})c^2$. If you flip the subtraction you flip exo/endothermic. Reactants minus products, always.
- **Iron is the peak, not uranium.** Maximum $E_{bn}$ ($\approx 8.75\ \text{MeV}$) is at $A\approx 56$. Both fission of heavy *and* fusion of light nuclei release energy by climbing *toward* iron.
- **In $\beta^-$ decay, $A$ is unchanged** — a neutron becomes a proton, $Z$ goes up by 1, mass number stays. Don't decrement $A$.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — A nucleus $^{222}_{86}\text{Rn}$ emits an $\alpha$-particle. What are $Z$ and $A$ of the daughter nucleus?</summary>

$\alpha$-decay removes $2$ protons and $4$ nucleons: $A = 222-4 = 218$, $Z = 86-2 = 84$. Daughter is $^{218}_{84}\text{Po}$.

Because the emitted $^{4}_{2}\text{He}$ carries away 2 units of charge and 4 of mass.

</details>

<details class="check"><summary>Checkpoint 2 — Two nuclei have mass numbers in ratio $1:8$. What is the ratio of their radii? Of their densities?</summary>

Radii: $R\propto A^{1/3}$, so $R_1 : R_2 = 1 : 8^{1/3} = 1:2$. Densities: equal ($\rho$ is independent of $A$).

Nuclear density is the same for all nuclei — the $A^{1/3}$ law makes volume $\propto A$, cancelling mass $\propto A$.

</details>

<details class="check"><summary>Checkpoint 3 — A sample's activity falls to $25\%$ of its initial value in $10$ days. Find its half-life and mean life.</summary>

$25\% = \left(\tfrac12\right)^2$, so $10$ days $= 2$ half-lives $\Rightarrow T_{1/2} = 5$ days. Mean life $\tau = 1.44 \times 5 = 7.2$ days.

Each halving multiplies the activity by $\tfrac12$; two halvings give $\tfrac14$, and $\tau = T_{1/2}/\ln 2$.

</details>

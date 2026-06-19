# Electrochemistry

> The lithium-ion cell in your phone, the lead-acid battery cranking a car engine, the electroplated chrome on a bike, even the rust eating a bridge — all of them are the same trick: **let a redox reaction push electrons through a wire**, and you have harnessed chemistry as electricity (or the reverse). Electrochemistry is where thermodynamics, equilibrium, and redox all cash out into a number you can read on a voltmeter.

**Prerequisites:** [[chem-08-redox]] , [[chem-05-thermodynamics]]

## The big idea

A redox reaction is just **electrons moving from one species to another**. In a beaker, when you drop zinc into copper sulphate, zinc hands its electrons *directly* to $\text{Cu}^{2+}$ touching its surface — the energy escapes as heat, wasted. Zinc turns black, copper plates out, and you got nothing useful.

The single brilliant idea of electrochemistry: **physically separate the two halves**. Put the oxidation ($\text{Zn} \to \text{Zn}^{2+} + 2e^-$) in one beaker and the reduction ($\text{Cu}^{2+} + 2e^- \to \text{Cu}$) in another. Now the electrons *can't* jump directly — they're forced to travel through an external wire to get from zinc to copper. **That flow of electrons through the wire is a current, and you can run a motor with it.** A salt bridge quietly lets ions trickle between the beakers to keep each side electrically neutral, so the current keeps flowing.

That device is a **galvanic (voltaic) cell**: spontaneous chemistry $\to$ electricity. Run it in reverse — *force* current in from a battery to drive an unwilling reaction (like splitting molten $\text{NaCl}$ into sodium and chlorine) — and you have an **electrolytic cell**: electricity $\to$ non-spontaneous chemistry.

Everything in this chapter is bookkeeping on those two machines: *how much* voltage ($E$), *how much* charge (Faraday), *how well* the solution carries current (conductivity), and *which way* the reaction wants to go (the link back to [[chem-05-thermodynamics]] and [[chem-06-equilibrium]]).

## Build-up

### The galvanic cell and its anatomy

A galvanic cell is two **half-cells** joined. Each half-cell is an electrode (a metal strip) dipped in an electrolyte of its own ions. The two conventions you must never mix up:

- **Anode** — where **oxidation** happens. In a galvanic cell it is the **negative** terminal (electrons are pumped out here).
- **Cathode** — where **reduction** happens. In a galvanic cell it is the **positive** terminal.

(Mnemonic: **An Ox** and a **Red Cat** — *An*ode = *Ox*idation, *Red*uction = *Cat*hode. This is *always* true; what flips between galvanic and electrolytic cells is the *sign* of each terminal, not which reaction happens there.)

Electrons flow through the wire **from anode to cathode**; conventional current flows the opposite way. Inside the solution, the salt bridge carries the ionic charge: anions drift toward the anode, cations toward the cathode.

**Cell notation.** By IUPAC convention we write anode on the left, cathode on the right, a single bar $\,|\,$ for a phase boundary, and a double bar $\,||\,$ for the salt bridge:

$$\text{Zn(s)} \,|\, \text{Zn}^{2+}\text{(aq)} \,||\, \text{Cu}^{2+}\text{(aq)} \,|\, \text{Cu(s)}$$

### Electrode potential and the EMF of the cell

Each electrode develops a **potential** at the metal–solution interface (some ions want to deposit, some atoms want to dissolve; equilibrium leaves a charge separation). You can never measure a single electrode's potential alone — only the *difference* between two. So we pick a reference and call it zero: the **Standard Hydrogen Electrode (SHE)**,

$$\text{Pt(s)} \,|\, \text{H}_2(\text{g, 1 bar}) \,|\, \text{H}^+(\text{aq, 1 M}), \qquad E^\circ = 0.00 \text{ V at all } T.$$

Every other electrode potential is measured *against* SHE. By IUPAC convention we always tabulate **standard reduction potentials** $E^\circ$ (the species written as "oxidised form $+ ne^- \to$ reduced form"). "Standard" means all solutes at $1 \text{ M}$, all gases at $1 \text{ bar}$, $T = 298 \text{ K}$.

The cell's electromotive force (its voltage when no current is drawn) is:

$$E^\circ_{\text{cell}} = E^\circ_{\text{cathode}} - E^\circ_{\text{anode}} = E^\circ_{\text{right}} - E^\circ_{\text{left}}$$

For the Daniell cell: $E^\circ_{\text{cell}} = E^\circ_{\text{Cu}^{2+}/\text{Cu}} - E^\circ_{\text{Zn}^{2+}/\text{Zn}} = 0.34 - (-0.76) = 1.10 \text{ V}$.

> **Critical rule:** $E^\circ$ is an **intensive** property. Do *not* multiply it when you scale the reaction. Doubling $\text{Zn} + \text{Cu}^{2+} \to \dots$ does **not** double $E^\circ$. (Contrast $\Delta G$, which *is* extensive — more on that below.)

### The electrochemical series

Tabulating all $E^\circ$ values from high to low gives the **electrochemical series**. A few load-bearing values (vs SHE, 298 K):

$$\text{F}_2\, (+2.87) > \text{MnO}_4^-/\text{Mn}^{2+}\,(+1.51) > \text{Ag}^+\,(+0.80) > \text{Cu}^{2+}\,(+0.34) > \text{H}^+\,(0) > \text{Fe}^{2+}/\text{Fe}\,(-0.44) > \text{Zn}^{2+}\,(-0.76) > \text{Na}^+\,(-2.71) > \text{Li}^+\,(-3.05)$$

How to read it:

- **High (positive) $E^\circ$** $\Rightarrow$ oxidised form is easily reduced $\Rightarrow$ it is a **strong oxidising agent**. $\text{F}_2$ is the strongest oxidiser; $\text{Li}^+$ the weakest.
- **Low (negative) $E^\circ$** $\Rightarrow$ the *metal* gives up electrons readily $\Rightarrow$ it is a **strong reducing agent**. Li metal is the strongest reducer.
- **Feasibility:** a reaction is spontaneous if it pairs a stronger oxidiser (higher $E^\circ$) with a stronger reducer, i.e. if $E^\circ_{\text{cell}} > 0$. A metal displaces from solution any metal *below* it (higher $E^\circ$). Zn ($-0.76$) displaces Cu ($+0.34$); Cu does **not** displace Zn.

This is exactly the reactivity logic of [[chem-08-redox]] and underpins the activity series used in [[chem-21-metallurgy]].

### EMF, Gibbs energy, and equilibrium — the master link

The reversible electrical work a cell can do equals the drop in its Gibbs energy. If $n$ moles of electrons pass and $F$ is the charge per mole of electrons (the **Faraday constant**, $F = 96485 \approx 96500 \text{ C mol}^{-1}$):

$$\boxed{\Delta_r G = -nF E_{\text{cell}}} \qquad \Delta_r G^\circ = -nF E^\circ_{\text{cell}}$$

The negative sign makes the bookkeeping work: a spontaneous reaction ($\Delta_r G < 0$) gives $E_{\text{cell}} > 0$. This is *the* bridge to [[chem-05-thermodynamics]] — note $\Delta_r G$ is **extensive** (scales with $n$), which is precisely why $E$ (intensive) cannot scale.

Combine with $\Delta_r G^\circ = -RT \ln K$ (from [[chem-06-equilibrium]]) to relate the cell's standard EMF directly to the **equilibrium constant**:

$$\Delta_r G^\circ = -nF E^\circ_{\text{cell}} = -RT \ln K \;\;\Rightarrow\;\; E^\circ_{\text{cell}} = \frac{RT}{nF}\ln K = \frac{0.0591}{n}\log K \;\; (\text{at } 298\text{ K})$$

A tiny positive $E^\circ$ can correspond to a colossal $K$ — that $1.10$ V Daniell cell has $K \approx 2 \times 10^{37}$.

### The Nernst equation — voltage at any concentration

Real cells rarely sit at standard conditions. The **Nernst equation** corrects $E$ for actual concentrations. Starting from $\Delta_r G = \Delta_r G^\circ + RT\ln Q$ and substituting $\Delta_r G = -nFE$:

$$-nFE = -nFE^\circ + RT\ln Q \;\;\Rightarrow\;\; \boxed{E_{\text{cell}} = E^\circ_{\text{cell}} - \frac{RT}{nF}\ln Q}$$

where $Q$ is the **reaction quotient** (products over reactants, pure solids/liquids = 1, gases as partial pressure/bar). At $T = 298 \text{ K}$, plugging in $R$, $F$, and converting $\ln \to 2.303\log$:

$$E_{\text{cell}} = E^\circ_{\text{cell}} - \frac{0.0591}{n}\log Q$$

For a single electrode $\text{M}^{n+} + ne^- \to \text{M}$:

$$E_{\text{M}^{n+}/\text{M}} = E^\circ_{\text{M}^{n+}/\text{M}} - \frac{0.0591}{n}\log\frac{1}{[\text{M}^{n+}]}$$

Two big consequences:

- **At equilibrium** the cell is dead: $E_{\text{cell}} = 0$ and $Q = K$, which regenerates $E^\circ = \frac{0.0591}{n}\log K$ above.
- **Concentration cells:** two *identical* electrodes at different concentrations ($E^\circ_{\text{cell}} = 0$) still produce a voltage purely from the $\log Q$ term, driven by the urge to equalise concentrations. E.g. a $\text{H}^+$ electrode gives $E = -0.0591\,\text{pH}$ at 1 bar $\text{H}_2$, the basis of the **pH meter** (ties to [[chem-07-ionic-equilibrium]]).

### Conductance of electrolytic solutions

Metals conduct by **electrons** (electronic conduction); solutions conduct by **ions** (electrolytic conduction). For a column of solution length $l$, area $A$:

$$R = \rho\frac{l}{A}, \qquad \text{conductance } G = \frac{1}{R}, \qquad \text{conductivity } \kappa = \frac{1}{\rho} = G\cdot\frac{l}{A}$$

The ratio $\frac{l}{A}$ is the **cell constant** $G^* = \kappa R$ — found by calibrating with a known KCl solution (you can't measure $l$ and $A$ reliably). To compare solutions fairly, normalise per mole of electrolyte: the **molar conductivity**

$$\boxed{\Lambda_m = \frac{\kappa}{c}}$$

Watch the units. With $\kappa$ in $\text{S cm}^{-1}$ and $c$ in $\text{mol L}^{-1}$:

$$\Lambda_m\,(\text{S cm}^2\,\text{mol}^{-1}) = \frac{\kappa\,(\text{S cm}^{-1}) \times 1000\,(\text{cm}^3\,\text{L}^{-1})}{c\,(\text{mol L}^{-1})}$$

(In SI: $\kappa$ in $\text{S m}^{-1}$, $c$ in $\text{mol m}^{-3}$, $\Lambda_m$ in $\text{S m}^2\,\text{mol}^{-1}$; and $1\ \text{S m}^2\text{mol}^{-1} = 10^4\ \text{S cm}^2\text{mol}^{-1}$.)

**Equivalent conductivity.** Molar conductivity normalises per *mole* of electrolyte, but a mole of $\text{NaCl}$ carries $1$ mole of charge while a mole of $\text{CaCl}_2$ carries $2$ — so the two aren't being compared on the same amount of *charge*. Older books (and the JEE Advanced syllabus) therefore also define the **equivalent conductivity** $\Lambda_{eq}$: the conductivity per *gram-equivalent* rather than per mole. A gram-equivalent is just "one mole of charge worth" of the substance, so you simply divide by the normality $c_{eq}$ (mol of charge per litre) instead of the molarity:

$$\Lambda_{eq} = \frac{\kappa}{c_{eq}}, \qquad \Lambda_{eq}\,(\text{S cm}^2\,\text{eq}^{-1}) = \frac{\kappa\,(\text{S cm}^{-1})\times1000}{c_{eq}\,(\text{eq L}^{-1})}$$

Since normality $=$ molarity $\times$ the charge number $z$ (the $n$-factor — number of charges per formula unit, e.g. $z=2$ for $\text{CaCl}_2$ or $\text{ZnSO}_4$), the two conductivities are linked by a single factor:

$$\Lambda_{eq} = \frac{\Lambda_m}{z}.$$

So for $\text{CaCl}_2$, $\Lambda_{eq} = \Lambda_m/2$. For any $1{:}1$ electrolyte like $\text{NaCl}$ or $\text{KCl}$, $z=1$ and the two are numerically equal. Everything said below about how $\Lambda_m$ behaves on dilution applies identically to $\Lambda_{eq}$ — it is the same physics, just a different bookkeeping unit.

### How $\kappa$ and $\Lambda_m$ vary with dilution — and Kohlrausch's law

- **$\kappa$ always *decreases* on dilution** — fewer ions per unit volume.
- **$\Lambda_m$ *increases* on dilution** — the volume holding one mole grows faster than $\kappa$ falls; on dilution ions are freer to move.

But the *shape* of the curve splits sharply:

- **Strong electrolytes** (KCl, NaCl): already fully dissociated, $\Lambda_m$ rises *slowly* and **linearly** in $\sqrt c$:
$$\Lambda_m = \Lambda^\circ_m - A\sqrt{c}$$
Extrapolating to $c \to 0$ gives the **limiting molar conductivity** $\Lambda^\circ_m$ (intercept; slope $-A$ depends only on electrolyte type and solvent).

- **Weak electrolytes** (acetic acid): the rise is *steep* near zero dilution because dissociation itself increases. You **cannot** extrapolate to get $\Lambda^\circ_m$.

For weak electrolytes, get $\Lambda^\circ_m$ from **Kohlrausch's law of independent migration**: at infinite dilution each ion contributes independently,

$$\Lambda^\circ_m = \nu_+\,\lambda^\circ_+ + \nu_-\,\lambda^\circ_-$$

This lets you build $\Lambda^\circ_m(\text{CH}_3\text{COOH})$ from strong-electrolyte data: $\Lambda^\circ_m(\text{HAc}) = \Lambda^\circ_m(\text{HCl}) + \Lambda^\circ_m(\text{NaAc}) - \Lambda^\circ_m(\text{NaCl})$. And the **degree of dissociation** and dissociation constant (linking to [[chem-07-ionic-equilibrium]]):

$$\alpha = \frac{\Lambda_m}{\Lambda^\circ_m}, \qquad K_a = \frac{c\,\alpha^2}{1-\alpha} = \frac{c\,\Lambda_m^2}{\Lambda^\circ_m(\Lambda^\circ_m - \Lambda_m)}$$

### Electrolysis and Faraday's laws

In an electrolytic cell an external source drives the reaction. **Faraday's two laws** quantify it:

1. The mass deposited/liberated $\propto$ charge passed, $\;Q = It$.
2. For the same charge, masses of different substances $\propto$ their equivalent weights.

Combined into one usable formula — the charge to deposit one mole needing $n$ electrons is $nF$:

$$w = \frac{M}{nF}\,It = \frac{E_{\text{eq}}}{F}\,Q, \qquad E_{\text{eq}} = \frac{M}{n}\,(\text{equivalent weight})$$

This is just a stoichiometry from [[chem-01-mole-concept]] with charge as the limiting reagent: $\text{moles of }e^- = \dfrac{It}{F}$.

**Which product forms?** When several ions compete, the one with the more favourable electrode potential wins (after Nernst correction).

- *Cathode* (reduction): the couple with the **higher** $E$ is reduced. In aqueous $\text{NaCl}$, $\text{H}_2\text{O}/\text{H}_2$ ($E^\circ = 0$) beats $\text{Na}^+/\text{Na}$ ($-2.71$) $\Rightarrow$ **$\text{H}_2$**, not Na.
- *Anode* (oxidation): the couple with the **lower** $E$ is oxidised — *but* **overpotential** can override this. In aqueous $\text{NaCl}$, $\text{O}_2$ ($1.23$ V) should beat $\text{Cl}^-$ ($1.36$ V), yet the large overpotential for $\text{O}_2$ means **$\text{Cl}_2$** is released instead (the basis of the chlor-alkali industry).
- *Reactive electrodes* dissolve preferentially (Cu anode $\to \text{Cu}^{2+}$), the basis of **electrorefining** and **electroplating**.

### Batteries, fuel cells, corrosion

- **Primary cells** (single-use). *Dry (Leclanché) cell:* Zn anode, $\text{MnO}_2$/graphite cathode, $\text{NH}_4\text{Cl}/\text{ZnCl}_2$ paste, $\sim 1.5$ V. *Mercury cell:* Zn(Hg) anode, HgO cathode, constant $\sim 1.35$ V (no ions whose concentration changes).
- **Secondary cells** (rechargeable). *Lead storage battery:* Pb anode, $\text{PbO}_2$ cathode, $38\%\ \text{H}_2\text{SO}_4$. Discharge: $\text{Pb} + \text{PbO}_2 + 2\text{H}_2\text{SO}_4 \to 2\text{PbSO}_4 + 2\text{H}_2\text{O}$; charging reverses it. *Ni–Cd cell:* longer life, $\text{Cd} + 2\text{Ni(OH)}_3 \to \text{CdO} + 2\text{Ni(OH)}_2 + \text{H}_2\text{O}$.
- **Fuel cells** convert combustion energy continuously and cleanly ($\sim 70\%$ efficient vs $\sim 40\%$ for thermal plants). The $\text{H}_2$–$\text{O}_2$ cell (Apollo program): anode $2\text{H}_2 + 4\text{OH}^- \to 4\text{H}_2\text{O} + 4e^-$, cathode $\text{O}_2 + 2\text{H}_2\text{O} + 4e^- \to 4\text{OH}^-$, overall $2\text{H}_2 + \text{O}_2 \to 2\text{H}_2\text{O}$.
- **Corrosion** is a galvanic cell on a metal surface. Rusting of iron: anodic spot $\text{Fe} \to \text{Fe}^{2+} + 2e^-$; cathodic spot $\text{O}_2 + 4\text{H}^+ + 4e^- \to 2\text{H}_2\text{O}$ ($E^\circ_{\text{cell}} = 1.67$ V); $\text{Fe}^{2+}$ then oxidises to hydrated $\text{Fe}_2\text{O}_3\!\cdot\! x\text{H}_2\text{O}$ (rust). Prevented by barrier coats, galvanising, or **cathodic protection** with a sacrificial Mg/Zn anode.

## Worked examples

**Example 1 — EMF and feasibility.** Will $\text{Fe}^{3+}$ oxidise $\text{I}^-$? Given $E^\circ_{\text{Fe}^{3+}/\text{Fe}^{2+}} = 0.77$ V, $E^\circ_{\text{I}_2/\text{I}^-} = 0.54$ V.

The proposed reaction: $2\text{Fe}^{3+} + 2\text{I}^- \to 2\text{Fe}^{2+} + \text{I}_2$. Here $\text{Fe}^{3+}$ is reduced (cathode), $\text{I}^-$ oxidised (anode):
$$E^\circ_{\text{cell}} = E^\circ_{\text{cathode}} - E^\circ_{\text{anode}} = 0.77 - 0.54 = +0.23\text{ V} > 0.$$
Positive $\Rightarrow$ spontaneous. **Yes**, $\text{Fe}^{3+}$ oxidises $\text{I}^-$ (and note $E^\circ$ was *not* doubled despite the 2's).

**Example 2 — Nernst equation.** For $\text{Mg}\,|\,\text{Mg}^{2+}(0.130\text{ M})\,||\,\text{Ag}^+(1.0\times10^{-4}\text{ M})\,|\,\text{Ag}$, with $E^\circ_{\text{cell}} = 3.17$ V, find $E_{\text{cell}}$.

Reaction: $\text{Mg} + 2\text{Ag}^+ \to \text{Mg}^{2+} + 2\text{Ag}$, so $n = 2$ and $Q = \dfrac{[\text{Mg}^{2+}]}{[\text{Ag}^+]^2}$.
$$E = 3.17 - \frac{0.0591}{2}\log\frac{0.130}{(10^{-4})^2} = 3.17 - \frac{0.0591}{2}\log(1.30\times10^{7}).$$
$\log(1.30\times10^{7}) = 7.11$, so $E = 3.17 - 0.0296\times7.11 = 3.17 - 0.21 = \mathbf{2.96\text{ V}}$.

**Example 3 — Faraday's laws.** A $\text{CuSO}_4$ solution is electrolysed for 10 min at 1.5 A. Mass of Cu deposited? ($M_{\text{Cu}} = 63.5$.)

Charge $Q = It = 1.5 \times 600 = 900$ C. The cathode reaction $\text{Cu}^{2+} + 2e^- \to \text{Cu}$ needs $n = 2$:
$$w = \frac{M}{nF}Q = \frac{63.5}{2 \times 96500}\times 900 = \mathbf{0.296\text{ g}}.$$
(Series-cell trick: the *same* $Q$ through an AgNO$_3$ cell would deposit $\frac{108}{1\cdot96500}\times900 = 1.01$ g of Ag — masses scale as equivalent weights, Faraday's 2nd law.)

**Example 4 — molar conductivity, Kohlrausch, $K_a$.** Conductivity of $0.001028\text{ M}$ acetic acid is $\kappa = 4.95\times10^{-5}\ \text{S cm}^{-1}$; $\Lambda^\circ_m(\text{HAc}) = 390.5\ \text{S cm}^2\text{mol}^{-1}$. Find $\alpha$ and $K_a$.

$$\Lambda_m = \frac{\kappa\times1000}{c} = \frac{4.95\times10^{-5}\times1000}{0.001028} = 48.15\ \text{S cm}^2\text{mol}^{-1}.$$
$$\alpha = \frac{\Lambda_m}{\Lambda^\circ_m} = \frac{48.15}{390.5} = 0.1233.$$
$$K_a = \frac{c\,\alpha^2}{1-\alpha} = \frac{0.001028\times(0.1233)^2}{1-0.1233} = \mathbf{1.78\times10^{-5}\ \text{mol L}^{-1}}.$$

## Common traps

- **Never multiply $E^\circ$ when scaling a reaction.** $E^\circ$ is intensive. (But *do* scale $n$ in $\Delta_r G = -nFE$ — that's extensive.) If you must combine half-reactions where electrons *don't* cancel, combine via $\Delta G = -nFE$, **not** by adding potentials directly.
- **$E^\circ_{\text{cell}} = E^\circ_{\text{cathode}} - E^\circ_{\text{anode}}$ uses reduction potentials for *both*.** Don't flip the anode's sign first and then subtract — that double-counts. Subtract the tabulated (reduction) values straight.
- **Nernst sign and $Q$.** $Q$ is products over reactants; the term is $-\frac{0.0591}{n}\log Q$. Increasing product concentration *lowers* $E$. Forgetting the minus, or inverting $Q$, flips your answer.
- **Get $n$ from the *balanced* cell reaction**, with the same number of electrons on both half-cells. Using $n$ from one half-reaction with the other half un-scaled is the classic Nernst error.
- **Molar-conductivity units.** The factor $1000$ (cm$^3$ per L) is mandatory when $\kappa$ is in S cm$^{-1}$ and $c$ in mol L$^{-1}$. Mixing SI and cgs (e.g. S m$^{-1}$ with mol L$^{-1}$) silently corrupts the answer.
- **$\kappa$ vs $\Lambda_m$ on dilution go opposite ways** — $\kappa$ down, $\Lambda_m$ up. Memorise both directions.
- **Anode product in aqueous NaCl is $\text{Cl}_2$, not $\text{O}_2$**, because of overpotential — even though $E^\circ$ alone predicts $\text{O}_2$. A favourite JEE trap.
- **Galvanic vs electrolytic signs:** anode is — in galvanic but + in electrolytic; cathode is + in galvanic but — in electrolytic. Oxidation/reduction stay put; only the sign moves.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — A cell has $E^\circ_{\text{cell}} = +0.46$ V with $n = 2$ at 298 K. Find its equilibrium constant $K$.</summary>

$E^\circ = \frac{0.0591}{n}\log K \Rightarrow \log K = \frac{0.46\times2}{0.0591} = 15.57$, so $K \approx 3.7\times10^{15}$.

Why: a positive $E^\circ$ means $\Delta_r G^\circ < 0$, so the reaction goes essentially to completion — a huge $K$.

</details>

<details class="check"><summary>Checkpoint 2 — In the electrolysis of *molten* (not aqueous) NaCl, what forms at each electrode, and why does aqueous NaCl differ?</summary>

Molten: only $\text{Na}^+$ and $\text{Cl}^-$ exist, so cathode gives **Na metal**, anode gives **$\text{Cl}_2$**. Aqueous: water is also present; $\text{H}_2\text{O}/\text{H}_2$ ($E^\circ=0$) outcompetes $\text{Na}^+$ ($-2.71$) at the cathode, so **$\text{H}_2$** forms instead (anode still $\text{Cl}_2$ due to $\text{O}_2$ overpotential).

Why: in water, the species with the more favourable electrode potential discharges — and metals more active than hydrogen can't be plated from aqueous solution.

</details>

<details class="check"><summary>Checkpoint 3 — Why does molar conductivity $\Lambda_m$ of acetic acid rise *steeply* on dilution, while KCl rises only gently?</summary>

KCl is a strong electrolyte — already fully dissociated, so dilution only reduces inter-ionic drag ($\Lambda_m = \Lambda^\circ_m - A\sqrt c$, a gentle slope). Acetic acid is weak: dilution *increases its degree of dissociation* $\alpha$, sharply boosting the number of ions, so $\Lambda_m$ shoots up near $c\to0$.

Why: for weak electrolytes $\alpha = \Lambda_m/\Lambda^\circ_m$ — the conductivity change tracks dissociation, not just ionic mobility. (That's also why you need Kohlrausch's law, not extrapolation, to get $\Lambda^\circ_m$ for them.)

</details>

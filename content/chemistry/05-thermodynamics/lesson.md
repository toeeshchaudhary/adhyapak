# Chemical Thermodynamics

> When methane burns on your stove, when an ice cube melts in your glass, when a battery powers your phone — the *same* bookkeeping rules govern how much energy moves and **whether the change happens at all**. Thermodynamics is that bookkeeping: it tells you the heat released by a reaction you've never run, and predicts which way nature will go, without watching a single molecule.

**Prerequisites:** [[chem-01-mole-concept]]

## The big idea

Thermodynamics asks two questions about any change — a reaction, a melting, a mixing:

1. **How much energy** moves in or out (as heat or work)?
2. **Will it happen on its own** (is it *spontaneous*)?

The genius of the subject is that it answers both by looking *only at the start and end states*, never the messy middle. It doesn't care **how** carbon burns or **how fast** — only that it went from $\text{C} + \text{O}_2$ to $\text{CO}_2$. That's why a quantity computed in a textbook matches a furnace in a factory.

The whole framework hangs on three laws and a handful of **state functions** — quantities whose change depends only on where you start and finish, like altitude on a mountain (it doesn't matter which trail you took). Get comfortable with "state function vs path function" and half the chapter is already intuitive.

## Build-up

### System, surroundings, and the wall between them

We split the universe into the **system** (the bit we watch — the reaction in the beaker) and the **surroundings** (everything else). The boundary is the **wall**.

- **Open system** — exchanges *matter and energy* (open beaker).
- **Closed system** — exchanges *energy only* (sealed steel vessel).
- **Isolated system** — exchanges *neither* (an ideal thermos flask). The universe itself is the ultimate isolated system.

A wall that blocks heat is **adiabatic**; one that lets heat through is **diathermic**.

### State functions vs path functions

A **state function** depends only on the current state $(p, V, T, n, \dots)$, not the route taken. Examples: internal energy $U$, enthalpy $H$, entropy $S$, Gibbs energy $G$, and also $p, V, T$ themselves. For any state function $X$, $\Delta X = X_\text{final} - X_\text{initial}$, full stop.

**Heat $q$ and work $w$ are NOT state functions** — they depend on *how* you go from A to B. This single distinction is the spine of the whole chapter.

> **Extensive vs intensive.** Extensive properties scale with amount: $U, H, S, G, V$, mass, heat capacity. Intensive ones don't: $T, p$, density, molar quantities. Slice a system in half and an extensive property halves; an intensive one is unchanged.

### Internal energy and the First Law

**Internal energy $U$** is the total energy stored in the system — kinetic + potential of all its molecules. We can never measure $U$ absolutely, only *changes* $\Delta U$.

Two ways to change $U$: add **heat** $q$, or do **work** $w$. Conservation of energy gives the **First Law of Thermodynamics**:

$$\boxed{\Delta U = q + w}$$

**Sign convention (IUPAC, the one JEE uses):** $q > 0$ when heat flows *into* the system; $w > 0$ when work is done *on* the system. Both "energy added to the system is positive." (Older physics books flip the sign of $w$ — beware. Compare with the physics treatment in [[phy-11-thermodynamics]], which often writes $\Delta U = q - w$ with $w$ = work done *by* the gas.)

For an **isolated system** $q = 0$ and $w = 0$, so $\Delta U = 0$ — the energy of an isolated system is constant. That *is* the first law.

### Pressure–volume work

The only work we consider is mechanical $p\text{-}V$ work — a gas pushing a piston. If the gas expands by $\Delta V$ against an external pressure $p_\text{ext}$, the work done **on the gas** is

$$w = -p_\text{ext}\,\Delta V = -p_\text{ext}(V_f - V_i)$$

The minus sign makes the convention work: in **expansion** $\Delta V > 0$ so $w < 0$ (gas does work, loses energy); in **compression** $\Delta V < 0$ so $w > 0$.

**Three cases you must keep straight:**

- **Irreversible against constant $p_\text{ext}$:** $\;w = -p_\text{ext}\,\Delta V$.
- **Reversible isothermal** (ideal gas, $p_\text{ext} = p_\text{int}$ at every instant, infinitely slow):
$$w_\text{rev} = -\int_{V_i}^{V_f} p\,dV = -\int_{V_i}^{V_f}\frac{nRT}{V}\,dV = -nRT\ln\frac{V_f}{V_i} = -2.303\,nRT\log\frac{V_f}{V_i}$$
(this uses [[found-05-logarithms]] and the integral of $1/V$ from [[math-15-integrals]]).
- **Free expansion into vacuum** ($p_\text{ext}=0$): $\;w = 0$. If also isothermal & ideal, $q=0$ and $\Delta U = 0$.

Reversible expansion extracts the *maximum* work; irreversible always gives less. Plot $p$ vs $V$: the work is the area under the curve, and the reversible path encloses the most.

### Types of processes — naming the path

A **process** is just *how* the system gets from one state to another. We name processes by whichever quantity we hold fixed along the way — and each name is really a shortcut that tells you which term in the first law switches off.

- **Isothermal** — temperature held constant ($\Delta T = 0$). For an ideal gas, $U$ depends only on $T$, so $\Delta U = 0$ and the first law collapses to $q = -w$: every joule of heat in comes straight back out as work. (This is the reversible-isothermal case above.)
- **Isobaric** — pressure held constant ($\Delta p = 0$). This is the everyday open-flask case, and it's exactly the condition under which $q_p = \Delta H$ (next section). Work is the simple $w = -p\,\Delta V$.
- **Isochoric** (also "isovolumetric") — volume held constant ($\Delta V = 0$). No room to push a piston, so $w = 0$ and the first law gives $\Delta U = q_V$. A sealed bomb calorimeter runs isochorically.
- **Adiabatic** — no heat crosses the wall ($q = 0$), so $\Delta U = w$. The system can only change its energy by doing or receiving work; expanding adiabatically *cools* the gas (it spends its own internal energy on the work). Achieved either by perfect insulation or by going so fast that heat has no time to flow.

A handy mental table — in each named process one piece of $\Delta U = q + w$ is pinned:

| Process | Held fixed | First law becomes |
| --- | --- | --- |
| Isothermal (ideal gas) | $T$ | $\Delta U = 0,\ q = -w$ |
| Isobaric | $p$ | $q_p = \Delta H$ |
| Isochoric | $V$ | $w = 0,\ \Delta U = q_V$ |
| Adiabatic | (no heat) $q=0$ | $\Delta U = w$ |

A **cyclic** process returns the system to its starting state, so every state function comes full circle: $\Delta U = 0$ (and $\Delta H = \Delta S = 0$ too), which forces $q = -w$ over the whole loop.

### Enthalpy — heat at constant pressure

Most chemistry happens in open flasks at **constant pressure**, not constant volume. So we invent a new state function tailored to that condition. At constant volume $\Delta V = 0 \Rightarrow w=0 \Rightarrow$

$$\Delta U = q_V$$

But at constant $p$, the system also does expansion work $-p\Delta V$. Define **enthalpy**:

$$\boxed{H = U + pV}$$

Then at constant pressure, $q_p = \Delta H$. Since $H$ is built from state functions $U, p, V$, it is itself a **state function** — so $q_p$ is path-independent even though heat usually isn't.

Relating the two for reactions involving gases (using $pV = nRT$):

$$\boxed{\Delta H = \Delta U + \Delta n_g RT}$$

where $\Delta n_g = (\text{moles of gaseous products}) - (\text{moles of gaseous reactants})$. For reactions with only solids/liquids, $\Delta H \approx \Delta U$.

- $\Delta H < 0$: **exothermic** (heat released — combustion, neutralisation).
- $\Delta H > 0$: **endothermic** (heat absorbed — most decompositions).

### Heat capacity, $C_p$ and $C_V$

Heat capacity $C$ tells you how much heat raises the temperature: $q = C\,\Delta T$. Per mole it's the **molar heat capacity** $C_m$; per gram, **specific heat** $c$ (so $q = mc\,\Delta T$).

Measured at constant volume it's $C_V$ (with $q_V = C_V\Delta T = \Delta U$); at constant pressure $C_p$ (with $q_p = C_p\Delta T = \Delta H$). For an **ideal gas** these are linked by **Mayer's relation**:

$$\boxed{C_{p,m} - C_{V,m} = R}$$

*Derivation:* per mole $\Delta H = \Delta U + \Delta(pV) = \Delta U + R\Delta T$. Divide by $\Delta T$: $C_p = C_V + R$. (For the molecular origin of $C_V = \tfrac{3}{2}R$ for monatomic, $\tfrac{5}{2}R$ for diatomic, see [[phy-12-kinetic-theory]] and the equipartition of energy.)

### Calorimetry — measuring $\Delta U$ and $\Delta H$

A **bomb calorimeter** is a sealed steel vessel ($\Delta V = 0$), so it measures $q_V = \Delta U$. A constant-pressure (coffee-cup) calorimeter measures $q_p = \Delta H$. Heat released by the reaction equals heat gained by the calorimeter: $q_\text{rxn} = -C_\text{cal}\,\Delta T$.

### Thermochemistry — the zoo of standard enthalpies

The **standard state** of a substance is its pure form at $1\text{ bar}$ (and a stated $T$, usually $298\text{ K}$). The superscript $\ominus$ marks standard quantities, e.g. $\Delta_r H^\ominus$.

Named enthalpy changes (all "per mole", all $\ominus$):

| Symbol | What it is | Sign |
| --- | --- | --- |
| $\Delta_f H^\ominus$ | **formation** — 1 mol of compound from elements in their reference states | ± |
| $\Delta_c H^\ominus$ | **combustion** — 1 mol burned completely in $\text{O}_2$ | always $<0$ |
| $\Delta_\text{fus}H^\ominus$ | **fusion** — solid $\to$ liquid | $>0$ |
| $\Delta_\text{vap}H^\ominus$ | **vaporisation** — liquid $\to$ gas | $>0$ |
| $\Delta_\text{sub}H^\ominus$ | **sublimation** — solid $\to$ gas | $>0$ |
| $\Delta_a H^\ominus$ | **atomisation** — break into gaseous atoms | $>0$ |
| $\Delta_\text{bond}H^\ominus$ | **bond enthalpy** — break 1 mol of a bond (gas phase) | $>0$ |
| $\Delta_\text{lattice}H^\ominus$ | **lattice** — ionic solid $\to$ gaseous ions | $>0$ |
| $\Delta_\text{hyd}H^\ominus$ | **hydration** — gaseous ions $\to$ aqueous ions | $<0$ |
| $\Delta_\text{sol}H^\ominus$ | **solution** — 1 mol dissolves | ± |

**Key convention:** $\Delta_f H^\ominus$ of an element in its reference state ($\text{O}_2$ gas, $\text{C}_\text{graphite}$, $\text{H}_2$ gas) is defined as **zero**.

### Hess's Law — the master tool

Because $H$ is a state function, $\Delta_r H$ is the same whether the reaction runs in one step or many:

$$\boxed{\Delta_r H = \Delta_r H_1 + \Delta_r H_2 + \Delta_r H_3 + \cdots}$$

This lets you compute enthalpies you can never measure directly (like $\text{C} + \tfrac12\text{O}_2 \to \text{CO}$). Three workhorse formulas all *follow from* Hess's law:

**From formation enthalpies:**
$$\Delta_r H^\ominus = \sum \nu_i\,\Delta_f H^\ominus(\text{products}) - \sum \nu_i\,\Delta_f H^\ominus(\text{reactants})$$

**From bond enthalpies** (gas-phase only, approximate):
$$\Delta_r H^\ominus = \sum \Delta_\text{bond}H(\text{bonds broken, reactants}) - \sum \Delta_\text{bond}H(\text{bonds formed, products})$$

**Born–Haber cycle** — a Hess's-law loop to extract lattice enthalpy of an ionic solid like $\text{NaCl}$ (which can't be measured directly). Round the cycle, $\sum\Delta H = 0$:
$$\Delta_f H = \Delta_\text{sub}H_\text{Na} + \tfrac12\Delta_\text{bond}H_{\text{Cl}_2} + \Delta_i H_\text{Na} + \Delta_\text{eg}H_\text{Cl} - \Delta_\text{lattice}H$$
(ionisation and electron-gain enthalpies link to periodic trends in [[chem-14-periodicity]]; lattice energy logic underpins ionic [[chem-04-bonding]]).

### Spontaneity — why does anything happen?

The first law is silent on **direction**. Heat flows hot $\to$ cold, gases mix, iron rusts — never the reverse on their own. A **spontaneous** process has the *potential to proceed without outside help* (it says nothing about speed — diamond$\to$graphite is spontaneous but glacially slow).

Tempting guess: *spontaneous = exothermic* ($\Delta H < 0$). It fails — many endothermic processes are spontaneous ($\text{NH}_4\text{Cl}$ dissolving, ice melting above $0^\circ\text{C}$). So enthalpy alone is not the criterion.

### Entropy — the missing ingredient

The thing exothermicity misses is **disorder**. **Entropy $S$** measures the randomness / number of microscopic arrangements available to a system. Solids (ordered) have low $S$; gases (chaotic) have high $S$. Mixing, dissolving, melting, and "more gas moles" all raise $S$.

Quantitatively, entropy change connects to *reversible* heat:

$$\boxed{\Delta S = \frac{q_\text{rev}}{T}}$$

$S$ is a state function, so this holds for the actual change even if you compute it along a reversible path. Note the $1/T$: the same heat randomises a cold system more than a hot one.

**Second Law of Thermodynamics:** for any spontaneous process the **total** entropy of the universe increases:

$$\boxed{\Delta S_\text{total} = \Delta S_\text{system} + \Delta S_\text{surroundings} > 0}$$

At equilibrium $\Delta S_\text{total} = 0$. The surroundings' share is $\Delta S_\text{surr} = -\dfrac{\Delta H_\text{sys}}{T}$ (heat dumped *into* the surroundings at temperature $T$). This is why exothermic reactions tend to be spontaneous: releasing heat raises $S_\text{surr}$.

**Third Law:** the entropy of a perfect crystalline substance is **zero at $0\text{ K}$**. This gives entropy an absolute scale, so we can tabulate *absolute* standard entropies $S^\ominus$ (unlike $U$ or $H$, which only have relative values). Then $\Delta_r S^\ominus = \sum \nu_i S^\ominus(\text{products}) - \sum \nu_i S^\ominus(\text{reactants})$.

### Gibbs energy — spontaneity in one number

Tracking $\Delta S_\text{universe}$ means tracking the surroundings too — annoying. **Gibbs energy** repackages both terms into a *system-only* quantity. Define

$$\boxed{G = H - TS}$$

At constant $T$ and $p$, $\Delta G = \Delta H - T\Delta S$. Multiply $\Delta S_\text{total} > 0$ by $-T$:

$$-T\Delta S_\text{total} = \Delta H_\text{sys} - T\Delta S_\text{sys} = \Delta G < 0$$

So at constant $T, p$:

$$\boxed{\Delta G = \Delta H - T\Delta S}$$

- $\Delta G < 0$ — **spontaneous** (exergonic)
- $\Delta G = 0$ — **equilibrium**
- $\Delta G > 0$ — **non-spontaneous** (the reverse is spontaneous)

$-\Delta G$ is the maximum **useful (non-$pV$) work** extractable — the principle behind every galvanic cell in [[chem-09-electrochemistry]], where $\Delta G = -nFE_\text{cell}$.

**The temperature switch** — read $\Delta G = \Delta H - T\Delta S$ as a competition:

| $\Delta H$ | $\Delta S$ | Spontaneous? |
| --- | --- | --- |
| $-$ | $+$ | yes, at **all** $T$ |
| $-$ | $-$ | only at **low** $T$ |
| $+$ | $+$ | only at **high** $T$ |
| $+$ | $-$ | **never** |

The crossover temperature where $\Delta G = 0$ is $T = \dfrac{\Delta H}{\Delta S}$.

### Gibbs energy and equilibrium

At equilibrium $\Delta_r G = 0$, but the *standard* change links to the equilibrium constant $K$:

$$\boxed{\Delta_r G^\ominus = -RT\ln K = -2.303\,RT\log K}$$

So a large negative $\Delta_r G^\ominus$ means $K \gg 1$ (reaction goes nearly to completion); a large positive value means $K \ll 1$. Away from standard conditions, the full relation $\Delta_r G = \Delta_r G^\ominus + RT\ln Q$ governs which way a reaction drifts. Here the **reaction quotient $Q$** is built from the *current* (not equilibrium) amounts using the same products-over-reactants recipe as $K$ — it's a snapshot of where the mixture sits right now, and comparing $Q$ with $K$ tells you which way it still has to move — the gateway to [[chem-06-equilibrium]] and [[chem-07-ionic-equilibrium]].

## Worked examples

**Example 1 — First law bookkeeping.** A system absorbs $701\text{ J}$ of heat and does $394\text{ J}$ of work on the surroundings. Find $\Delta U$.

Heat in $\Rightarrow q = +701\text{ J}$. Work done *by* the system $\Rightarrow w = -394\text{ J}$ (IUPAC sign).
$$\Delta U = q + w = 701 + (-394) = +307\text{ J}.$$
The internal energy rises by $307\text{ J}$.

**Example 2 — $\Delta H$ from $\Delta U$ via $\Delta n_g$.** Cyanamide burns in a bomb calorimeter:
$$\text{NH}_2\text{CN}(s) + \tfrac{3}{2}\text{O}_2(g) \to \text{N}_2(g) + \text{CO}_2(g) + \text{H}_2\text{O}(l),\quad \Delta U = -742.7\text{ kJ mol}^{-1}\ (298\text{ K}).$$
Count gas moles: products $= 1 + 1 = 2$; reactants $= \tfrac32$. So $\Delta n_g = 2 - \tfrac32 = +\tfrac12$.
$$\Delta H = \Delta U + \Delta n_g RT = -742.7 + \tfrac12(8.314\times10^{-3})(298) = -742.7 + 1.24 = -741.5\text{ kJ mol}^{-1}.$$

**Example 3 — Hess's law with a phase change.** Enthalpy of freezing $1.0\text{ mol}$ of water at $10^\circ\text{C}$ to ice at $-10^\circ\text{C}$. Given $\Delta_\text{fus}H = 6.03\text{ kJ mol}^{-1}$ at $0^\circ\text{C}$, $C_p[\text{H}_2\text{O}(l)] = 75.3$, $C_p[\text{H}_2\text{O}(s)] = 36.8\text{ J mol}^{-1}\text{K}^{-1}$.

Build a 3-step path (Hess's law lets us): cool liquid $10\to0^\circ$, freeze at $0^\circ$, cool ice $0\to-10^\circ$.
$$\Delta H_1 = C_p(l)\,\Delta T = 75.3\times(-10) = -753\text{ J}$$
$$\Delta H_2 = -\Delta_\text{fus}H = -6030\text{ J}\quad(\text{freezing} = -\text{fusion})$$
$$\Delta H_3 = C_p(s)\,\Delta T = 36.8\times(-10) = -368\text{ J}$$
$$\Delta H = -753 - 6030 - 368 = -7151\text{ J} = -7.15\text{ kJ mol}^{-1}.$$

**Example 4 — spontaneity threshold.** For $2A + B \to C$ at $298\text{ K}$, $\Delta H = +400\text{ kJ mol}^{-1}$ and $\Delta S = +0.2\text{ kJ K}^{-1}\text{mol}^{-1}$. Above what temperature is it spontaneous?

Spontaneous when $\Delta G = \Delta H - T\Delta S < 0$, i.e. $T > \dfrac{\Delta H}{\Delta S}$:
$$T > \frac{400}{0.2} = 2000\text{ K}.$$
Both $\Delta H$ and $\Delta S$ are positive, so it's the "high-$T$" case — only above $2000\text{ K}$ does the $T\Delta S$ term win. At $298\text{ K}$, $\Delta G = 400 - 298(0.2) = +340.4\text{ kJ}$: firmly non-spontaneous.

## Common traps

- **Sign convention chaos.** Chemistry (IUPAC) uses $\Delta U = q + w$ with $w$ = work done *on* the system. Physics uses $\Delta U = q - w$ with $w$ done *by* the gas. Pick the chemistry convention for this chapter and never mix them mid-problem.
- **Forgetting $\Delta n_g$ counts only gases.** Solids and liquids don't contribute to $\Delta n_g$ in $\Delta H = \Delta U + \Delta n_g RT$. Also keep $R$ in the right units ($8.314\text{ J K}^{-1}\text{mol}^{-1}$ vs $0.0821\text{ L atm}$).
- **Using $p_\text{ext}$ vs $p_\text{int}$ wrong.** Irreversible work uses the *external* pressure: $w = -p_\text{ext}\Delta V$. Only reversible work lets you substitute $p_\text{int} = nRT/V$ and integrate.
- **"Spontaneous = fast."** No — spontaneous means *thermodynamically allowed*; rate is kinetics ([[chem-10-kinetics]]). Rusting and diamond$\to$graphite are spontaneous yet slow.
- **"Exothermic = spontaneous."** False in general — endothermic processes with large positive $\Delta S$ (dissolving, melting) are spontaneous. Always check $\Delta G$, not $\Delta H$.
- **Bond enthalpy formula direction.** $\Delta_r H = \sum(\text{bonds broken}) - \sum(\text{bonds formed})$. Breaking absorbs (+), forming releases (−). Flipping it flips the sign. Valid for *gas-phase* species only.
- **Mixing $\Delta_r G$ and $\Delta_r G^\ominus$.** At equilibrium $\Delta_r G = 0$, but $\Delta_r G^\ominus = -RT\ln K \ne 0$ generally. They're different quantities.
- **$\Delta H \approx \Delta U$ only for condensed phases.** Don't drop the $\Delta n_g RT$ term when gases change in number.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — A reaction has $\Delta H = -90\text{ kJ}$ and $\Delta S = -200\text{ J K}^{-1}$. Is it spontaneous at $300\text{ K}$?</summary>

$\Delta G = \Delta H - T\Delta S = -90{,}000 - 300(-200) = -90{,}000 + 60{,}000 = -30{,}000\text{ J} = -30\text{ kJ} < 0$, so **yes, spontaneous** at $300\text{ K}$. (It's the $\Delta H<0, \Delta S<0$ case — spontaneous only while $T$ is low enough; here the crossover is $T = 90000/200 = 450\text{ K}$.)

</details>

<details class="check"><summary>Checkpoint 2 — Why is $q_p$ path-independent even though heat is normally a path function?</summary>

Because at constant pressure $q_p = \Delta H$, and $H = U + pV$ is a **state function** (built from state functions). The constant-$p$ constraint ties the heat to a state-function change, so it depends only on initial and final states.

</details>

<details class="check"><summary>Checkpoint 3 — For $\text{N}_2(g) + 3\text{H}_2(g) \to 2\text{NH}_3(g)$, find $\Delta n_g$ and say whether $\Delta H$ is greater or less than $\Delta U$.</summary>

$\Delta n_g = 2 - (1+3) = -2$. Since $\Delta H = \Delta U + \Delta n_g RT$ and $\Delta n_g RT < 0$, we get $\Delta H < \Delta U$. (Fewer gas moles means the surroundings do work on the system, so it releases more heat at constant $p$.)

</details>

# Redox Reactions

> Every battery in your pocket, the rust eating an old gate, the breath that burns sugar in your cells, and the bleach that whitens a shirt — all of them are the *same* event wearing different costumes: electrons jumping from one atom to another. Learn that single move and a third of inorganic chemistry suddenly speaks one language.

**Prerequisites:** [[chem-01-mole-concept]]

## The big idea

Strip away the names and a **redox reaction** is just this: **one species loses electrons, another gains them — at the same instant.** You can't have a giver without a taker. That simultaneity is the whole point of the word "redox" — **red**uction and **ox**idation glued together because neither happens alone.

Three small words you must feel in your bones:

- **Oxidation** = **loss** of electrons.
- **Reduction** = **gain** of electrons.
- The classic mnemonic: **OIL RIG** — *Oxidation Is Loss, Reduction Is Gain* (of electrons).

The species that *takes* electrons is the **oxidising agent** (it oxidises the other guy, and is itself reduced). The species that *gives* electrons is the **reducing agent** (it reduces the other guy, and is itself oxidised). This is the bit that trips everyone up, so say it slowly: **the oxidising agent gets reduced.** It's like a bank — the lender (reducing agent) hands over money; the borrower (oxidising agent) receives it.

The trouble is that in a covalent reaction like $\text{H}_2 + \text{Cl}_2 \to 2\text{HCl}$, no electron is *fully* handed over — it's only nudged. So chemists invented a brilliant book-keeping trick — the **oxidation number** — that *pretends* every bond is fully ionic, just so we can count electrons and never lose track of who gained and who lost. Master that one trick and the rest is bookkeeping.

## Build-up

### The three lenses on "oxidation"

Historically the meaning of "oxidation" widened three times. You should be able to use all three, because JEE problems test each:

1. **Classical (oxygen/hydrogen):** Oxidation = **addition of oxygen** (or any electronegative element) **or removal of hydrogen** (or any electropositive element). Reduction is the exact reverse. Example: $2\text{Mg} + \text{O}_2 \to 2\text{MgO}$ (Mg oxidised); $2\text{H}_2\text{S} + \text{O}_2 \to 2\text{S} + 2\text{H}_2\text{O}$ (H removed from S, so S oxidised).
2. **Electronic (electron transfer):** Oxidation = loss of electrons, reduction = gain. For $2\text{Na} + \text{Cl}_2 \to 2\text{NaCl}$, split into **half-reactions** — one equation for just the giving side and one for just the taking side, so the electrons (written explicitly as $e^-$) are out in the open instead of hidden inside the full reaction:
$$\text{Na} \to \text{Na}^+ + e^- \quad(\text{oxidation}), \qquad \text{Cl}_2 + 2e^- \to 2\text{Cl}^- \quad(\text{reduction}).$$
3. **Oxidation-number (the universal one):** Oxidation = **increase** in oxidation number; reduction = **decrease**. This works even for covalent compounds where no electron is truly transferred.

### Oxidation number — the rules

The **oxidation number (O.N.)** of an atom is the charge it *would* carry if every bond were 100% ionic (each shared pair assigned entirely to the more electronegative atom). Learn these rules as a priority ladder — when two rules clash, the higher one usually wins:

1. **Free elements** have O.N. $= 0$: each atom in $\text{H}_2,\ \text{O}_2,\ \text{P}_4,\ \text{S}_8,\ \text{Na},\ \text{O}_3$ is $0$.
2. **Monatomic ions:** O.N. $=$ the charge. So $\text{Na}^+ = +1$, $\text{Mg}^{2+} = +2$, $\text{Cl}^- = -1$.
3. **Fluorine** is always $-1$ (most electronegative element — no escape).
4. **Oxygen** is usually $-2$; **but** $-1$ in peroxides ($\text{H}_2\text{O}_2$, $\text{Na}_2\text{O}_2$), $-\tfrac{1}{2}$ in superoxides ($\text{KO}_2$), and **positive** when bonded to F ($+2$ in $\text{OF}_2$, $+1$ in $\text{O}_2\text{F}_2$).
5. **Hydrogen** is usually $+1$; **but** $-1$ in metal hydrides ($\text{NaH}$, $\text{CaH}_2$).
6. **Sum rule:** the algebraic sum of all O.N.s $=$ overall charge (zero for a neutral molecule, the ion's charge for an ion).

The sum rule is your workhorse. To find S in $\text{H}_2\text{SO}_4$: $2(+1) + x + 4(-2) = 0 \Rightarrow x = +6$.

> **Group-number shortcut:** the *highest* O.N. an element shows equals its group number (old IUPAC) — Mn (group 7) tops out at $+7$ in $\text{MnO}_4^-$, Cl (group 17 $\to 7$) at $+7$ in $\text{HClO}_4$. This caps what is even possible.

This rule ladder draws on electronegativity and bonding ideas from [[chem-04-bonding]] and the periodic trends in [[chem-14-periodicity]] — knowing *which* atom is more electronegative is what makes O.N. unambiguous.

### Fractional and average oxidation numbers

Sometimes O.N. comes out a fraction — and that's fine, because it's an **average**. In $\text{Na}_2\text{S}_4\text{O}_6$ (tetrathionate), $\text{S} = +2.5$; in $\text{Fe}_3\text{O}_4$, $\text{Fe} = +\tfrac{8}{3}$; in $\text{C}_3\text{O}_2$, $\text{C} = +\tfrac{4}{3}$. The structure reveals the truth — e.g. $\text{Fe}_3\text{O}_4$ is really $\text{FeO}\cdot\text{Fe}_2\text{O}_3$ (one $\text{Fe}^{2+}$ + two $\text{Fe}^{3+}$, averaging $8/3$). For JEE, the *average* O.N. (from the sum rule) is what you compute; the *individual* O.N.s come from structure when asked.

### Disproportionation and comproportionation

A **disproportionation** reaction is a redox reaction in which **the same element in a single intermediate oxidation state is simultaneously oxidised and reduced** to higher and lower states. The element must have at least three accessible oxidation states. Classics:
$$2\text{H}_2\text{O}_2 \to 2\text{H}_2\text{O} + \text{O}_2 \qquad (\text{O}: -1 \to -2 \text{ and } -1 \to 0)$$
$$\text{Cl}_2 + 2\text{OH}^- \to \text{Cl}^- + \text{ClO}^- + \text{H}_2\text{O} \qquad (\text{Cl}: 0 \to -1 \text{ and } 0 \to +1)$$
A species in its **highest** O.N. (e.g. Cl in $\text{ClO}_4^-$, S in $\text{SO}_4^{2-}$) **cannot** disproportionate — it can only be reduced. Note: **fluorine never disproportionates** (it has no positive state). The reverse process — two species of the same element in different O.N.s merging into one intermediate state — is **comproportionation** (e.g. $\text{IO}_3^- + 5\text{I}^- + 6\text{H}^+ \to 3\text{I}_2 + 3\text{H}_2\text{O}$).

### The four classical types of redox reaction

- **Combination:** $A + B \to C$, redox only if at least one reactant is a free element. $\text{C} + \text{O}_2 \to \text{CO}_2$.
- **Decomposition:** the reverse, with at least one elemental product. $2\text{KClO}_3 \to 2\text{KCl} + 3\text{O}_2$. (But $\text{CaCO}_3 \to \text{CaO} + \text{CO}_2$ is **not** redox — no O.N. changes.)
- **Displacement:** $X + YZ \to XZ + Y$. *Metal displacement* ($\text{Zn} + \text{CuSO}_4 \to \text{ZnSO}_4 + \text{Cu}$) and *non-metal displacement* ($\text{Cl}_2 + 2\text{KBr} \to 2\text{KCl} + \text{Br}_2$). A more reactive element displaces a less reactive one — ranked by the **activity / electrochemical series**.
- **Disproportionation** (above).

### Balancing redox equations

Two methods — pick whichever fits.

**Oxidation-number method** (best for molecular equations):
1. Assign O.N.s, spot which atoms change.
2. Compute total increase and total decrease per formula unit.
3. Cross-multiply so total increase $=$ total decrease.
4. Balance remaining atoms; in solution add $\text{H}^+$ (acidic) or $\text{OH}^-$ (basic) for charge, then $\text{H}_2\text{O}$ for H/O.

**Ion-electron (half-reaction) method** (best for ionic equations) — the reliable workhorse:
1. Split into oxidation and reduction half-reactions.
2. Balance all atoms *except* O and H.
3. Balance O by adding $\text{H}_2\text{O}$; balance H by adding $\text{H}^+$.
4. Balance charge by adding electrons.
5. Multiply the two halves so electrons cancel; add them.
6. **For basic medium:** finish as if acidic, then add equal $\text{OH}^-$ to both sides for every $\text{H}^+$, and combine $\text{H}^+ + \text{OH}^- \to \text{H}_2\text{O}$.

Worked skeleton (acidic): $\text{MnO}_4^- + \text{Fe}^{2+} \to \text{Mn}^{2+} + \text{Fe}^{3+}$
$$\text{MnO}_4^- + 8\text{H}^+ + 5e^- \to \text{Mn}^{2+} + 4\text{H}_2\text{O} \qquad (\times 1)$$
$$\text{Fe}^{2+} \to \text{Fe}^{3+} + e^- \qquad (\times 5)$$
$$\boxed{\ \text{MnO}_4^- + 5\text{Fe}^{2+} + 8\text{H}^+ \to \text{Mn}^{2+} + 5\text{Fe}^{3+} + 4\text{H}_2\text{O}\ }$$

### Equivalents, n-factor and normality — the JEE engine

This is where redox becomes *quantitative* and where most JEE marks live. Define the **n-factor** (valence factor):
- For a **redox species**: $n = $ total change in oxidation number per formula unit $=$ number of electrons gained or lost.
- For an **acid/base**: $n = $ number of replaceable $\text{H}^+$ or $\text{OH}^-$ (see [[chem-07-ionic-equilibrium]]).
- For a **salt**: $n = $ total cationic (or anionic) charge.

Then:
$$\text{Equivalent weight} = \frac{\text{Molar mass}}{n}, \qquad \text{Equivalents} = \frac{\text{mass}}{\text{equiv. wt}} = n \times (\text{moles}).$$

The single most powerful idea: at the equivalence point of *any* titration, **equivalents of oxidant $=$ equivalents of reductant** (the **law of equivalence**). This sidesteps balancing entirely. In concentration terms, **normality** $N = n \times M$ (molarity), and:
$$N_1 V_1 = N_2 V_2 \quad(\text{at equivalence}).$$

> **Watch:** $n$ for $\text{KMnO}_4$ depends on medium! Acidic: $\text{Mn}^{+7}\to\text{Mn}^{+2}$, $n=5$. Neutral/weakly basic: $\to\text{MnO}_2$ ($\text{Mn}^{+4}$), $n=3$. Strongly basic: $\to\text{MnO}_4^{2-}$ ($\text{Mn}^{+6}$), $n=1$. So $\text{KMnO}_4$'s equivalent weight is $158/5,\ 158/3,$ or $158/1$ respectively. For $\text{K}_2\text{Cr}_2\text{O}_7$ (acidic, $\text{Cr}^{+6}\to\text{Cr}^{+3}$, two Cr): $n=6$, equiv. wt $=294/6=49$.

This is the same mole/stoichiometry machinery from [[chem-01-mole-concept]], just routed through electrons instead of formula coefficients, and it underpins the calculations in [[chem-12-solutions]] (molarity/normality) and the volumetric analysis of [[chem-22-qualitative-analysis]].

### Redox titrations you must know

- **Permanganometry:** $\text{MnO}_4^-$ is its own indicator (deep purple $\to$ colourless $\text{Mn}^{2+}$; the first faint lasting pink marks the end-point). Titrates $\text{Fe}^{2+}$, $\text{C}_2\text{O}_4^{2-}$ (oxalate, warm), $\text{H}_2\text{O}_2$.
- **Dichromatometry:** $\text{Cr}_2\text{O}_7^{2-}$ in acid, $n=6$; needs an external indicator (diphenylamine) since the orange$\to$green change isn't sharp.
- **Iodimetry** (direct): titrate a reductant *with* $\text{I}_2$ (e.g. $\text{I}_2 + 2\text{S}_2\text{O}_3^{2-} \to 2\text{I}^- + \text{S}_4\text{O}_6^{2-}$, sulphur $+2\to+2.5$, so thiosulphate has $n=1$).
- **Iodometry** (indirect): an oxidant liberates $\text{I}_2$ from excess $\text{KI}$ ($2\text{Cu}^{2+} + 4\text{I}^- \to \text{Cu}_2\text{I}_2 + \text{I}_2$), then $\text{I}_2$ is titrated with thiosulphate. **Starch** (added near the end) gives a sharp blue$\to$colourless end-point.

### Electrode potential — the bridge forward

When you separate the two half-reactions into two beakers joined by a salt bridge, the electron transfer goes through a wire — a **galvanic cell** (the **Daniell cell**: Zn anode, Cu cathode). Each electrode has an **electrode potential**; the **standard electrode potential** $E^\circ$ (measured at $1\,\text{M}$, $1\,\text{atm}$, $298\,\text{K}$, against the hydrogen electrode defined as $0.00\,\text{V}$) measures a couple's tendency to be reduced. A **more positive $E^\circ$ $=$ stronger oxidising agent**; more negative $=$ stronger reducing agent. A reaction is feasible (spontaneous) when $E^\circ_{\text{cell}} = E^\circ_{\text{cathode}} - E^\circ_{\text{anode}} > 0$. This whole apparatus — cells, Nernst equation, electrolysis — is the subject of [[chem-09-electrochemistry]], and it ties directly to the Gibbs-energy criterion ($\Delta G = -nFE$) from [[chem-05-thermodynamics]].

## Worked examples

**Example 1 — oxidation number with a twist.** Find the oxidation number of S in (a) $\text{H}_2\text{SO}_5$ (Caro's acid) and (b) $\text{H}_2\text{S}_2\text{O}_8$ (Marshall's acid).

Naively: (a) $2(+1) + x + 5(-2) = 0 \Rightarrow x = +8$ — *impossible*, S can't exceed $+6$. The fallacy: $\text{H}_2\text{SO}_5$ contains **one peroxide linkage** ($-\text{O}-\text{O}-$), so one O pair is $-1$ each. Recount with O $=-2$ on three oxygens and $-1$ on two: $2(+1) + x + 3(-2) + 2(-1) = 0 \Rightarrow x = +6$. ✓
(b) $\text{H}_2\text{S}_2\text{O}_8$ also has one peroxide bond: $2(+1) + 2x + 6(-2) + 2(-1) = 0 \Rightarrow 2x = +12 \Rightarrow x = +6$. ✓ **Lesson:** always check the structure for $\text{O}-\text{O}$ bonds before trusting the sum rule.

**Example 2 — balancing in basic medium.** Balance: $\text{MnO}_4^- + \text{I}^- \to \text{MnO}_2 + \text{I}_2$ (basic).

Half-reactions: oxidation $2\text{I}^- \to \text{I}_2 + 2e^-$; reduction $\text{MnO}_4^- \to \text{MnO}_2$ ($+7\to+4$, gain $3e^-$). Balance the reduction as if acidic: $\text{MnO}_4^- + 4\text{H}^+ + 3e^- \to \text{MnO}_2 + 2\text{H}_2\text{O}$. LCM of electrons $=6$: multiply oxidation by 3, reduction by 2:
$$6\text{I}^- \to 3\text{I}_2 + 6e^-, \qquad 2\text{MnO}_4^- + 8\text{H}^+ + 6e^- \to 2\text{MnO}_2 + 4\text{H}_2\text{O}.$$
Add: $6\text{I}^- + 2\text{MnO}_4^- + 8\text{H}^+ \to 3\text{I}_2 + 2\text{MnO}_2 + 4\text{H}_2\text{O}$. Convert to basic — add $8\text{OH}^-$ to both sides, combine on the left:
$$\boxed{\ 6\text{I}^- + 2\text{MnO}_4^- + 4\text{H}_2\text{O} \to 3\text{I}_2 + 2\text{MnO}_2 + 8\text{OH}^-\ }$$

**Example 3 — equivalence-point titration.** $20.0\,\text{mL}$ of an $\text{FeSO}_4$ solution needs $25.0\,\text{mL}$ of $0.020\,\text{M}\ \text{KMnO}_4$ in acidic medium to reach the end-point. Find the molarity of $\text{FeSO}_4$.

In acid, $\text{KMnO}_4$ has $n=5$, $\text{Fe}^{2+}\to\text{Fe}^{3+}$ has $n=1$. By the law of equivalence, equivalents are equal:
$$n_{\text{Mn}}\,M_{\text{Mn}}\,V_{\text{Mn}} = n_{\text{Fe}}\,M_{\text{Fe}}\,V_{\text{Fe}}$$
$$5(0.020)(25.0) = 1\cdot M_{\text{Fe}}\cdot(20.0) \Rightarrow M_{\text{Fe}} = \frac{2.5}{20.0} = 0.125\,\text{M}.$$
(Cross-check via the balanced equation $\text{MnO}_4^- : \text{Fe}^{2+} = 1:5$: moles $\text{MnO}_4^- = 0.020\times25 = 0.5\,\text{mmol}$, so $\text{Fe}^{2+} = 2.5\,\text{mmol}$ in $20\,\text{mL}$ $= 0.125\,\text{M}$. ✓)

**Example 4 — iodometric back-titration.** $\text{Cu}^{2+}$ from $0.50\,\text{g}$ of a copper ore is treated with excess $\text{KI}$, liberating $\text{I}_2$, which requires $24.0\,\text{mL}$ of $0.100\,\text{M}\ \text{Na}_2\text{S}_2\text{O}_3$. Find the mass percent of Cu (atomic mass $63.5$).

The reactions: $2\text{Cu}^{2+} + 4\text{I}^- \to \text{Cu}_2\text{I}_2 + \text{I}_2$, then $\text{I}_2 + 2\text{S}_2\text{O}_3^{2-} \to 2\text{I}^- + \text{S}_4\text{O}_6^{2-}$. The chain of moles: each $\text{Cu}^{2+}$ ultimately consumes **one** $\text{S}_2\text{O}_3^{2-}$ (since $2\text{Cu}^{2+}\to1\text{I}_2\to2\text{S}_2\text{O}_3^{2-}$, i.e. $\text{Cu}^{2+} : \text{S}_2\text{O}_3^{2-} = 1:1$).
$$\text{moles }\text{S}_2\text{O}_3^{2-} = 0.100\times0.0240 = 2.40\times10^{-3} = \text{moles Cu}.$$
Mass of Cu $= 2.40\times10^{-3}\times63.5 = 0.1524\,\text{g}$. Percent $= \dfrac{0.1524}{0.50}\times100 = \mathbf{30.5\%}$.

## Common traps

- **"Oxidising agent gets oxidised."** No — it gets **reduced** (it *causes* oxidation in the other species). Repeat until automatic.
- **Forgetting $\text{KMnO}_4$'s n-factor depends on medium** ($5$ acidic, $3$ neutral, $1$ strongly basic). Read the medium *before* writing equivalent weight.
- **Ignoring peroxide/superoxide oxygen.** Blindly using O $=-2$ gives nonsense like S $=+8$ in $\text{H}_2\text{SO}_5$. Always scan for $\text{O}-\text{O}$ bonds.
- **Assuming every decomposition/combination is redox.** $\text{CaCO}_3 \to \text{CaO}+\text{CO}_2$ has no O.N. change — not redox. Check that an O.N. *actually* moves.
- **Calling a species in its highest O.N. capable of disproportionation.** $\text{ClO}_4^-$, $\text{SO}_4^{2-}$, $\text{HNO}_3$, $\text{O}_3$ can only act as oxidants — they have nowhere higher to go.
- **Mixing molarity and normality.** $N_1V_1=N_2V_2$ uses normality; $M_1V_1 \ne M_2V_2$ unless n-factors match. Convert with $N = nM$ first.
- **Fractional O.N. panic.** A fraction just means it's an *average* over atoms in different states — it is not an error.
- **Wrong sign of $E^\circ_{\text{cell}}$.** Use $E^\circ_{\text{cell}} = E^\circ_{\text{cathode}} - E^\circ_{\text{anode}}$ with *reduction* potentials for both; spontaneous needs it positive.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — In the reaction $3\text{Cl}_2 + 6\text{NaOH} \to 5\text{NaCl} + \text{NaClO}_3 + 3\text{H}_2\text{O}$, what is happening to chlorine and what is this type of reaction called?</summary>

Cl goes $0 \to -1$ (in $\text{NaCl}$, reduced) and $0 \to +5$ (in $\text{NaClO}_3$, oxidised) — the *same* element in one starting state ends up both higher and lower. This is **disproportionation**. Why: $\text{Cl}_2$ ($\text{O.N.}=0$) sits between accessible states $-1$ and $+5$, so it can split both ways.

</details>

<details class="check"><summary>Checkpoint 2 — What is the n-factor and equivalent weight of $\text{K}_2\text{Cr}_2\text{O}_7$ acting as an oxidant in acidic medium? (Molar mass $= 294$.)</summary>

$\text{Cr}: +6 \to +3$, and there are **two** Cr atoms, so total electron gain $n = 2\times3 = 6$. Equivalent weight $= 294/6 = \mathbf{49}$. Why: n-factor counts *total* O.N. change per formula unit, not per atom.

</details>

<details class="check"><summary>Checkpoint 3 — $25\,\text{mL}$ of $0.1\,\text{N}$ oxalic acid is titrated against $\text{KMnO}_4$. What volume of $0.1\,\text{N}\ \text{KMnO}_4$ is needed?</summary>

Both expressed in **normality**, so $N_1V_1 = N_2V_2 \Rightarrow (0.1)(25) = (0.1)V_2 \Rightarrow V_2 = \mathbf{25\,\text{mL}}$. Why: at equivalence, equivalents of oxidant $=$ equivalents of reductant — normality already bakes in the n-factor, so equal normalities give equal volumes regardless of the (different) n-factors of $\text{MnO}_4^-$ and $\text{C}_2\text{O}_4^{2-}$.

</details>

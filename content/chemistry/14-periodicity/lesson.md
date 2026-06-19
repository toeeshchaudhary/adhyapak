# Classification of Elements & Periodicity

> Mendeleev once left a *blank box* in his table and predicted the colour, weight and melting point of an element nobody had ever seen — and years later germanium was dug out of the ground matching his numbers almost exactly. The periodic table is chemistry's cheat sheet: learn how it's built and you can *predict* an element's behaviour before you ever touch it.

**Prerequisites:** [[chem-03-atomic-structure]]

## The big idea

There are 118 known elements. Memorising the chemistry of each one separately would be hopeless. The miracle of the **periodic table** is that the elements are *not* a random zoo — they fall into **families** that repeat in a regular rhythm. Sodium, potassium, lithium all fizz violently in water; fluorine, chlorine, bromine all bleach and corrode. Arrange the elements in the right order and these similarities line up into neat vertical columns.

The deepest insight — the one that turns the table from a lookup chart into a *predictive engine* — is this:

> **Everything an element does is dictated by its outermost electrons.** Two atoms with the same valence-shell configuration behave alike, no matter how heavy.

So the table is really just a **map of electron configurations**. Once you can read an element's address (its row and column), you know its configuration; once you know its configuration, you can predict its size, how tightly it grips its electrons, what charge it forms, and whether it's a shiny metal or a snappy non-metal. That predictive chain — *position → configuration → properties* — is the whole chapter.

## Build-up

### From atomic weight to atomic number — the Modern Periodic Law

Early chemists (Döbereiner's **triads**, Newlands' **law of octaves**, then **Mendeleev**) ordered elements by **atomic weight**. Mendeleev's genius was insisting that *properties* came first: where weights clashed with chemistry, he trusted chemistry — placing iodine ($M=127$) *after* tellurium ($M=128$) and leaving gaps for undiscovered "eka-aluminium" (gallium) and "eka-silicon" (germanium).

But weight-ordering had ugly inversions (Ar before K, Co before Ni). In 1913 **Moseley** found that the X-ray frequency of an element satisfies

$$\sqrt{\nu} = a(Z - b)$$

a straight line in **atomic number** $Z$ (the nuclear proton count), *not* atomic mass. That fixed every anomaly and gave us the **Modern Periodic Law**:

> The physical and chemical properties of the elements are **periodic functions of their atomic numbers**.

"Periodic" means: as $Z$ climbs steadily, properties rise, fall, and *come back around* — like the recurring beats in music — because the outer-shell configuration recurs.

### The architecture of the long-form table

- **7 periods** (horizontal rows). The period number = the principal quantum number $n$ of the valence shell. Period lengths are $2, 8, 8, 18, 18, 32, 32$ — and each length is exactly **twice the number of orbitals** filling in that period.
- **18 groups** (vertical columns), numbered $1$–$18$ (modern IUPAC), replacing the old IA–VIIIA / IB–VIIB / 0 labels.

Why those magic numbers $2, 8, 8, 18, \dots$? Pure orbital counting from [[chem-03-atomic-structure]]. As you fill subshells by the **Aufbau order**, each period corresponds to a fresh value of $n$ opening up:

- Period 1: $1s$ → 2 elements
- Period 2: $2s\,2p$ → $2+6 = 8$
- Period 3: $3s\,3p$ → $8$
- Period 4: $4s\,3d\,4p$ → $2+10+6 = 18$
- Period 6: $6s\,4f\,5d\,6p$ → $2+14+10+6 = 32$

The $4f$ (lanthanoids) and $5f$ (actinoids) are pulled out into separate panels at the bottom to keep the table from being absurdly wide.

> **Naming $Z>100$.** Until a discovery is confirmed, IUPAC uses digit-roots: $0=$ nil, $1=$ un, $2=$ bi, $3=$ tri, $4=$ quad, $5=$ pent, $6=$ hex, $7=$ sept, $8=$ oct, $9=$ enn — strung together with **-ium**. So $Z=120$ is un-bi-nil-ium = **unbinilium**, symbol **Ubn**.

### Four blocks — read the configuration off the position

The table splits into **blocks** named for the subshell being filled by the last electron:

| Block | Groups | Valence config | Character |
|---|---|---|---|
| **s** | 1, 2 (+ He) | $ns^{1}$–$ns^{2}$ | reactive metals, low IE |
| **p** | 13–18 | $ns^{2}np^{1}$–$ns^{2}np^{6}$ | metals→non-metals, noble gases at end |
| **d** | 3–12 | $(n-1)d^{1\text{–}10}\,ns^{0\text{–}2}$ | transition metals, coloured ions, variable valence |
| **f** | lanth./actin. | $(n-2)f^{1\text{–}14}(n-1)d^{0\text{–}1}ns^{2}$ | inner-transition metals |

Groups 1–2 and 13–18 together are the **representative (main-group)** elements. The trick that wins marks: **the group tells you the valence configuration.** Group 1 is always $ns^1$, group 17 always $ns^2np^5$, and so on. Conversely, given a configuration, the **outermost $n$ = period** and the column follows from how many s/p (or d) electrons sit outside the noble-gas core.

> **Two special cases.** *Helium* ($1s^2$) is an s-block atom but sits in group 18 because its shell is *full* and it behaves as a noble gas. *Hydrogen* ($1s^1$) refuses to fit — it resembles group 1 (one s-electron, forms $\text{H}^+$) **and** group 17 (one electron short of a full shell, forms $\text{H}^-$), so it's parked alone at the top. More in [[chem-15-hydrogen]].

The metal/non-metal divide runs as a zig-zag staircase through the p-block; elements straddling it (Si, Ge, As, Sb, Te) are **metalloids**. Metals are >78% of all elements (left + centre); non-metals cluster top-right.

### Effective nuclear charge — the one idea behind every trend

Here is the master key. A valence electron does **not** feel the full nuclear charge $+Z$, because the inner "core" electrons stand between it and the nucleus, partly cancelling the pull. What it actually feels is the **effective nuclear charge**:

$$Z_{\text{eff}} = Z - \sigma$$

where $\sigma$ is the **shielding (screening) constant** — roughly how many inner electrons block the view. The two trends in $Z_{\text{eff}}$ drive *everything* below:

- **Across a period (left → right):** $Z$ rises by 1 each step, but the new electron goes into the *same* shell and shields poorly. So $\sigma$ barely grows while $Z$ grows → **$Z_{\text{eff}}$ increases**. Electrons are gripped harder.
- **Down a group:** a whole new filled inner shell is added each step, so $\sigma$ jumps a lot, and the valence electron sits at a larger $n$. **$Z_{\text{eff}}$ stays roughly constant but the electron is much farther out** → gripped more loosely.

Hold those two sentences in your head and you can *re-derive* the four big trends instead of memorising them.

### Atomic radius

Because the electron cloud has no hard edge, we define operational radii:

- **Covalent radius** = half the internuclear distance in a single-bonded molecule (e.g. $\text{Cl}_2$ bond $= 198$ pm → $r_{\text{Cl}} = 99$ pm).
- **Metallic radius** = half the nearest-neighbour distance in the metal crystal (Cu: 256 pm apart → $r = 128$ pm).
- **van der Waals radius** = half the distance between non-bonded touching atoms (used for noble gases — much larger).

**Trends.** *Across a period:* $Z_{\text{eff}}\uparrow$ pulls the same-shell electrons in → **radius decreases** (Li 152 pm → F 64 pm). *Down a group:* a new shell each time → **radius increases** (Li 152 → Cs 262 pm). Don't quote noble-gas radii in the same breath — they're vdW radii, artificially large.

### Ionic radius and isoelectronic series

- **Cation < parent atom.** Removing electron(s) means fewer electrons sharing the same nuclear pull, often losing a whole shell ($\text{Na}$ 186 pm → $\text{Na}^+$ 95 pm).
- **Anion > parent atom.** Extra electrons increase mutual repulsion and lower $Z_{\text{eff}}$ ($\text{F}$ 64 pm → $\text{F}^-$ 136 pm).

**Isoelectronic species** have the *same electron count*. Within such a set, size is dictated purely by nuclear charge: **more protons → smaller ion.** For the 10-electron set,

$$\text{N}^{3-} > \text{O}^{2-} > \text{F}^- > \text{Na}^+ > \text{Mg}^{2+} > \text{Al}^{3+}$$

(radius shrinks as $Z$ climbs from 7 to 13).

### Ionization enthalpy (IE)

The energy to strip one electron from an **isolated gaseous atom in its ground state**:

$$\text{X}(g) \rightarrow \text{X}^{+}(g) + e^{-}, \qquad \Delta_i H_1 > 0$$

Always **endothermic** (you fight the nuclear attraction). Successive IEs rise — $\Delta_i H_1 < \Delta_i H_2 < \Delta_i H_3 < \dots$ — because each removal leaves a more positive, tighter-gripping ion.

**Trends.** *Across a period:* $Z_{\text{eff}}\uparrow$ + radius$\downarrow$ → **IE increases** (Li lowest, Ne highest). *Down a group:* bigger atom, more shielding → **IE decreases**.

**Two famous anomalies** (examiners love these):

1. **B < Be.** Beryllium's electron leaves a stable, penetrating $2s^2$; boron loses a less-penetrating $2p$ electron that is already partly shielded by the $2s$ pair → easier to remove.
2. **O < N.** Nitrogen is $2p^3$ — half-filled, every orbital singly occupied, extra-stable. Oxygen is $2p^4$ — the fourth electron must *pair up*, suffering repulsion → easier to pull off.

The rule of thumb: **fully-filled and half-filled subshells are extra stable**, so the element *with* that stable config has an anomalously high IE, and the *next* element drops.

A giant jump between successive IEs signals a **noble-gas core** being broken into. (Na: $\Delta_i H_2 \gg \Delta_i H_1$, because the second electron comes from the neon core — this is *why* sodium is reliably $+1$.) That's the quantitative root of group valence.

### Electron gain enthalpy ($\Delta_{eg}H$)

The energy change when a gaseous atom **gains** an electron:

$$\text{X}(g) + e^{-} \rightarrow \text{X}^{-}(g), \qquad \Delta_{eg}H$$

Usually **negative** (energy released) for atoms hungry for a full shell. *More negative = more eager to grab an electron.* (Careful with sign conventions: **electron affinity** is often quoted as $-\Delta_{eg}H$, i.e. positive when energy is released.)

**Trends.** *Across a period:* smaller atom, higher $Z_{\text{eff}}$ → **more negative** (peaks at the halogens, group 17). *Down a group:* bigger atom → **less negative**, generally.

**The standout anomaly:** $\Delta_{eg}H$ of **Cl > F** in magnitude (Cl $-349$, F $-328$ kJ/mol). Fluorine is *so* small that the incoming electron crams into the compact $n=2$ shell and suffers heavy repulsion, partly offsetting the attraction. Chlorine's roomier $n=3$ shell accommodates the newcomer more comfortably. Same story: $\text{S} > \text{O}$. Noble gases have **large positive** $\Delta_{eg}H$ — the new electron would have to start a whole new shell.

### Electronegativity (EN)

The **tendency of a bonded atom to attract the shared electron pair toward itself.** Unlike IE and $\Delta_{eg}H$, it is *not* directly measurable — it's a relative scale (most common: **Pauling**, F = 4.0). It governs bond polarity, dipole moments, and the ionic-vs-covalent character you'll meet in [[chem-04-bonding]].

**Trends.** *Across a period:* radius$\downarrow$, $Z_{\text{eff}}\uparrow$ → **EN increases** (F is the champion). *Down a group:* radius$\uparrow$ → **EN decreases**. So **EN tracks $1/r$**, just like IE.

EN directly encodes **metallic vs non-metallic character**: high EN ↔ non-metal ↔ top-right; low EN ↔ metal ↔ bottom-left. Hence metallic character **increases down a group, decreases across a period** — the mirror image of EN and IE.

### Valence and oxidation states

For representative elements, **valence = number of valence electrons** *or* **8 minus** that number:

| Group | 1 | 2 | 13 | 14 | 15 | 16 | 17 | 18 |
|---|---|---|---|---|---|---|---|---|
| Valence electrons | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| Valence | 1 | 2 | 3 | 4 | 3, 5 | 2, 6 | 1, 7 | 0, 8 |

This instantly predicts formulas: Si (4) + Br (1) → $\text{SiBr}_4$; Al (3) + S (2) → $\text{Al}_2\text{S}_3$. Transition metals and actinoids show *variable* valence (the $(n-1)d$ and $ns$ electrons are close in energy). Oxidation state — the charge an atom would carry given to the more electronegative partner — is the modern, sign-aware version (covered properly in [[chem-08-redox]]).

### Chemical reactivity and the nature of oxides

Reactivity is **highest at the two extremes** of a period and **lowest in the middle**. On the left, reactivity = ease of *losing* electrons (low IE → strong reducing metals); on the right, ease of *gaining* electrons (very negative $\Delta_{eg}H$ → strong oxidising non-metals); the noble gases in between are inert.

A clean diagnostic is the **acid–base character of oxides**, which tracks metallic character left→right:

- **Basic oxides** (metals, far left): $\text{Na}_2\text{O} + \text{H}_2\text{O} \rightarrow 2\,\text{NaOH}$
- **Acidic oxides** (non-metals, far right): $\text{Cl}_2\text{O}_7 + \text{H}_2\text{O} \rightarrow 2\,\text{HClO}_4$
- **Amphoteric** (the staircase): $\text{Al}_2\text{O}_3$, $\text{As}_2\text{O}_3$ react with *both* acids and bases.
- **Neutral**: CO, NO, $\text{N}_2\text{O}$.

These ideas feed straight into the acid–base equilibria of [[chem-07-ionic-equilibrium]].

### Anomalous second-period elements and the diagonal relationship

The **first member of each group** (Li, Be, B, C, N, O, F) misbehaves versus the rest, because of (i) **small size**, (ii) **high charge/radius ratio**, (iii) **high EN**, and (iv) **only four valence orbitals** ($2s, 2p$ — no $2d$). Consequences:

- **Maximum covalency 4.** Boron stops at $\text{BF}_4^{-}$, but aluminium can reach $\text{AlF}_6^{3-}$ using its $3d$ orbitals.
- **Strong $p\pi$–$p\pi$ multiple bonding** — because their $p$-orbitals are small and compact, 2nd-period atoms can overlap sideways to form sturdy double and triple bonds (this sideways overlap is what $p\pi$–$p\pi$ means) to themselves and other 2nd-period atoms: $\text{C}=\text{C}$, $\text{C}\equiv\text{C}$, $\text{N}\equiv\text{N}$, $\text{C}=\text{O}$ — the backbone of all organic chemistry ([[chem-24-goc]]). Heavier elements have diffuse $p$-orbitals that overlap sideways poorly, so they rarely form such multiple bonds.

The **diagonal relationship**: a 2nd-period element resembles the element *one period down and one group right* (Li↔Mg, Be↔Al, B↔Si), because the size *increase* down a group and size *decrease* across a period roughly cancel, leaving a similar **charge/radius ratio** and EN. This will reappear constantly in the s-block ([[chem-16-s-block]]) and p-block ([[chem-17-p-block-13-14]], [[chem-18-p-block-15-18]]) and in the transition-metal trends of [[chem-19-d-f-block]].

## Worked examples

**Example 1 — Reading the address.** An element has ground-state configuration $[\text{Ar}]\,3d^{10}4s^{2}4p^{3}$. Find its period, group, and block.

The outermost shell is $n=4$ → **period 4**. The last electron is a $p$-electron → **p-block**. Outside the argon core it carries $4s^2 4p^3$, i.e. $2+3 = 5$ s+p valence electrons → group $= 10 + 5 = $ **group 15** (the $d$-block fills groups 3–12 first, so a p-block element with 3 p-electrons is group 13+2 = 15). This is **arsenic** ($Z=33$), valence 3 or 5 — consistent with $\text{AsH}_3$ and $\text{As}_2\text{O}_5$.

**Example 2 — Ordering isoelectronic ions.** Arrange $\text{N}^{3-}, \text{O}^{2-}, \text{F}^-, \text{Na}^+, \text{Mg}^{2+}, \text{Al}^{3+}$ by increasing radius.

All have **10 electrons** (isoelectronic). Size is set by nuclear charge — more protons squeeze harder. Listing $Z$: N(7), O(8), F(9), Na(11), Mg(12), Al(13). Increasing radius = decreasing $Z$:

$$\text{Al}^{3+} < \text{Mg}^{2+} < \text{Na}^{+} < \text{F}^{-} < \text{O}^{2-} < \text{N}^{3-}.$$

**Example 3 — The IE anomaly, justified.** First IEs (kJ/mol) for period 2 run Li 520, Be 899, B 801, C 1086, N 1402, O 1314, F 1681, Ne 2081. Explain the two *dips* at B and O.

Both are stability anomalies. **B < Be:** Be has the snug $2s^2$ (filled subshell); B's removable electron is a higher-energy, shielded $2p$ → easier to remove, so IE drops. **O < N:** N is $2p^3$ (half-filled, all three orbitals singly occupied — a specially stable arrangement called *exchange-stabilised*, just meaning electrons with the same spin in different orbitals lower the energy a little); O is $2p^4$ and must pair an electron, raising repulsion → that paired electron leaves more readily, so IE drops at O. Both dips are the signature of **half/fully-filled stability**.

**Example 4 — Predicting compound behaviour.** Element $A$ has $\Delta_i H_1 = 419$ kJ/mol and a huge jump to $\Delta_i H_2 = 3051$ kJ/mol; element $B$ sits in group 17, period 3. Predict the formula and the nature of $A$'s oxide.

The cliff between $\Delta_i H_1$ and $\Delta_i H_2$ means $A$ loses **one** electron easily then hits a noble-gas core — so $A$ is a **group 1 alkali metal**, valence $+1$ (this is potassium, $Z=19$). $B$ (group 17) is $\text{Cl}$, valence $-1$. Their compound is $A^+B^- = \text{KCl}$. $A$'s oxide is $\text{K}_2\text{O}$ — a metal far-left → **strongly basic**: $\text{K}_2\text{O} + \text{H}_2\text{O} \rightarrow 2\,\text{KOH}$.

## Common traps

- **$Z_{\text{eff}}$, not $Z$, drives trends.** "More protons = smaller" is only true at *fixed electron count* (isoelectronic). Across a period it works because shielding barely changes; never blindly compare raw $Z$ across different shells.
- **Forgetting the B<Be and O<N IE dips** (and N<O>F pattern). These are *guaranteed* exam fodder. Same logic gives P>S in IE within period 3.
- **EN of Cl < F but $\Delta_{eg}H$ of Cl more negative than F.** Different properties, opposite winners! F is most electronegative; **Cl** releases more energy on gaining an electron (F's tiny shell crowds the newcomer).
- **Noble-gas radii.** Don't compare their van der Waals radii with the covalent/metallic radii of neighbours — they look anomalously huge.
- **IE and $\Delta_{eg}H$ are gas-phase, ground-state, isolated-atom** definitions. Conditions matter for fair comparison; drop them and the comparison is meaningless.
- **Sign of $\Delta_{eg}H$ vs electron affinity.** Energy *released* → $\Delta_{eg}H$ negative but electron affinity positive. Read which one the question asks for.
- **Cation vs anion size.** Cation is *smaller* than the neutral atom, anion *larger* — students routinely flip these.
- **Maximum covalency 4 for period 2.** N has no "$\text{NF}_5$", O no expanded octet — there are no $2d$ orbitals. Only period 3+ can expand.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — Why does atomic radius *decrease* across a period but *increase* down a group?</summary>

Across a period, $Z_{\text{eff}}$ rises (added electrons enter the same shell and shield poorly) so the cloud is pulled in. Down a group, each step adds a whole new shell (larger $n$) and extra shielding, so the valence electrons sit farther out. It's a tug-of-war between nuclear pull and shell size.

</details>

<details class="check"><summary>Checkpoint 2 — Order $\text{N}^{3-}, \text{F}^{-}, \text{Mg}^{2+}$ by size, and say why.</summary>

$\text{Mg}^{2+} < \text{F}^{-} < \text{N}^{3-}$. All are isoelectronic (10 e⁻); the one with the **largest nuclear charge** ($Z=12$ for Mg) holds its electrons tightest and is smallest.

</details>

<details class="check"><summary>Checkpoint 3 — Why is the first ionization enthalpy of oxygen *lower* than that of nitrogen?</summary>

Nitrogen has a stable half-filled $2p^3$ (one electron per orbital). Oxygen's $2p^4$ forces two electrons into one orbital; the extra electron–electron repulsion makes that fourth electron easier to remove, so $\Delta_i H_1(\text{O}) < \Delta_i H_1(\text{N})$.

</details>

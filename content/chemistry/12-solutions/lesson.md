# Solutions

> Sprinkle salt on an icy road and the ice melts even below $0^\circ\text{C}$; pickle a raw mango in brine and it shrivels; seal soda under pressure and $\text{CO}_2$ stays dissolved — every one of these is the same idea, that *dissolving stuff changes a liquid's physical behaviour by an amount that depends only on how many particles you added.*

**Prerequisites:** [[chem-01-mole-concept]]

## The big idea

A **solution** is a *homogeneous* mixture — uniform right down to the molecular scale, so any drop you sample looks identical to any other. Call the thing present in the largest amount the **solvent** and the rest **solutes**. That's the whole definition; the chapter is about two questions you can ask of any solution:

1. **How much is in there?** — ways of measuring concentration (mass %, mole fraction, molarity, molality).
2. **How does dissolving change the liquid?** — its vapour pressure (Raoult's law), and four "colligative" properties (vapour-pressure lowering, boiling-point elevation, freezing-point depression, osmotic pressure) that depend on the *number* of dissolved particles and not at all on *what* those particles are.

The single most surprising fact in this chapter is that last clause: a dissolved sugar molecule and a dissolved urea molecule, being two particles, lower the freezing point of water by *exactly* the same amount. The solute's chemistry is irrelevant — only its head-count matters. That is what "colligative" (Latin *colligare*, "to bind together") means, and it's why these properties become a precision tool for **weighing molecules** you can't otherwise weigh.

## Build-up

### Expressing concentration

Everything downstream depends on counting moles cleanly, so this is pure [[chem-01-mole-concept]] bookkeeping. The five units you must own:

- **Mass percentage (w/w):** $\dfrac{\text{mass of component}}{\text{total mass of solution}}\times 100$.
- **Volume percentage (v/v)** and **mass-by-volume (w/V):** same idea with volumes; w/V is "g of solute per $100\,\text{mL}$ of solution" (used in medicine — *normal saline* is $0.9\%$ w/V $\text{NaCl}$).
- **Parts per million (ppm):** $\dfrac{\text{parts of component}}{\text{total parts}}\times 10^6$ — for trace amounts (pollutants, dissolved $\text{O}_2$).
- **Mole fraction:** for component $i$, $\;x_i = \dfrac{n_i}{n_1+n_2+\cdots}$, and crucially $\displaystyle\sum_i x_i = 1$. Mole fraction is the natural language of vapour pressure.
- **Molarity** $M = \dfrac{\text{moles of solute}}{\text{volume of solution in L}}$ and **Molality** $m = \dfrac{\text{moles of solute}}{\text{mass of solvent in kg}}$.

> **The temperature distinction is a favourite JEE trap.** Mass %, ppm, mole fraction and **molality** are **temperature-independent** (they're built from masses/mole-counts, which don't change when you warm the beaker). **Molarity is temperature-dependent**, because volume expands on heating. When a colligative formula needs a "per-mass-of-solvent" measure that survives the temperature changes of a freezing or boiling experiment, that's why **molality**, not molarity, appears.

A conversion you should be able to do half-asleep, using density $d$ (in $\text{g mL}^{-1}$) and solute molar mass $M_2$: starting from molarity $c$,
$$m = \frac{1000\,c}{1000\,d - c\,M_2}.$$
Derivation: take $1\,\text{L}$ of solution. It contains $c$ mol of solute and weighs $1000\,d$ g; the solute weighs $cM_2$ g, so the solvent weighs $(1000d - cM_2)$ g. Molality $= c / [(1000d-cM_2)/1000]$. Don't memorise it — *re-derive it from "take 1 L"* every time.

### Solubility: solid-in-liquid and gas-in-liquid

**Solubility** is the maximum solute that dissolves in a given solvent at a given temperature — set by a dynamic equilibrium $\text{Solute}+\text{Solvent}\rightleftharpoons\text{Solution}$. *Like dissolves like*: polar solutes ($\text{NaCl}$, sugar) go into polar solvents (water); non-polar ($\text{naphthalene}$) into non-polar (benzene). Being an equilibrium, it obeys Le Chatelier (compare [[chem-06-equilibrium]]):

- **Solids in liquids:** if dissolution is endothermic ($\Delta_\text{sol}H>0$), solubility *rises* with temperature; if exothermic, it *falls*. Pressure barely matters (solids/liquids are nearly incompressible).
- **Gases in liquids:** dissolution is exothermic (like condensation), so gas solubility *decreases* as temperature rises (warm soda goes flat; fish prefer cold water). Pressure matters a lot — squeeze more gas above the liquid and more dissolves.

**Henry's law** quantifies the pressure part: at constant $T$, the partial pressure of a gas above a solution is proportional to its mole fraction in the solution,
$$p = K_H\, x.$$
$K_H$ is the Henry constant (units of pressure). **Higher $K_H$ ⇒ lower solubility** at a given pressure. $K_H$ rises with temperature (gases get less soluble when warm). This law explains carbonated drinks (bottled under high $\text{CO}_2$ pressure), the *bends* in scuba divers (dissolved $\text{N}_2$ bubbling out on ascent), and *anoxia* at altitude (low $p_{\text{O}_2}$). The gas behaviour upstream connects to [[chem-02-states-of-matter]].

### Vapour pressure and Raoult's law

A liquid in a closed vessel reaches equilibrium with its vapour; the pressure of that vapour is the **vapour pressure** $p^0$. **Raoult's law** for a *volatile* component says its partial vapour pressure over the solution equals its pure vapour pressure scaled by its mole fraction:
$$p_i = x_i\, p_i^0.$$

For a binary mixture of **two volatile liquids** (components 1 and 2), Dalton's law of partial pressures gives the total:
$$p_\text{total} = p_1 + p_2 = x_1 p_1^0 + x_2 p_2^0 = p_1^0 + (p_2^0 - p_1^0)\,x_2.$$
So $p_\text{total}$ varies **linearly** with $x_2$ — a straight line from $p_1^0$ (at $x_2=0$) to $p_2^0$ (at $x_2=1$).

**Composition of the vapour.** The vapour need not match the liquid. If $y_i$ is the mole fraction in the vapour, Dalton gives $p_i = y_i\, p_\text{total}$, so
$$y_i = \frac{p_i}{p_\text{total}} = \frac{x_i p_i^0}{p_\text{total}}.$$
The **vapour is always richer in the more volatile component** (the one with larger $p^0$). This is the molecular basis of fractional distillation.

**Raoult is a special case of Henry.** Compare $p_i = x_i p_i^0$ with $p = K_H x$: identical form, and Raoult is just Henry with $K_H = p_i^0$.

### Ideal vs non-ideal solutions

An **ideal solution** obeys Raoult's law over the *entire* composition range. Molecularly: the A–B attraction equals the A–A and B–B attractions, so the molecules can't tell who their neighbours are. Consequences:
$$\Delta_\text{mix}H = 0, \qquad \Delta_\text{mix}V = 0.$$
No heat released/absorbed, no volume change. Examples: *n*-hexane + *n*-heptane, benzene + toluene, bromoethane + chloroethane.

**Non-ideal solutions** disobey Raoult. The cause is unequal interactions:

- **Positive deviation:** A–B attraction *weaker* than A–A / B–B. Molecules escape more easily ⇒ vapour pressure *higher* than Raoult predicts. $\Delta_\text{mix}H>0$ (endothermic), $\Delta_\text{mix}V>0$. Example: ethanol + acetone (acetone breaks ethanol's H-bonds), $\text{CS}_2$ + acetone.
- **Negative deviation:** A–B attraction *stronger* than A–A / B–B (often new H-bonds). Molecules held tighter ⇒ vapour pressure *lower* than predicted. $\Delta_\text{mix}H<0$ (exothermic), $\Delta_\text{mix}V<0$. Example: chloroform + acetone (a C–H⋯O hydrogen bond forms), phenol + aniline, $\text{HNO}_3$ + water. The enthalpy framing ties to [[chem-05-thermodynamics]] and the H-bonding to [[chem-04-bonding]].

**Azeotropes** are mixtures that boil at constant temperature with *identical* liquid and vapour composition, so fractional distillation can't separate them. Large *positive* deviation ⇒ **minimum-boiling azeotrope** (e.g. $\approx 95\%$ ethanol–water). Large *negative* deviation ⇒ **maximum-boiling azeotrope** (e.g. $\approx 68\%$ $\text{HNO}_3$–water).

### Colligative property 1 — Relative lowering of vapour pressure

Now make the solute **non-volatile** (sugar, urea, salt). Only the solvent (component 1) contributes vapour, so $p_1 = x_1 p_1^0$, and the lowering is
$$\Delta p_1 = p_1^0 - p_1 = p_1^0(1 - x_1) = p_1^0\, x_2.$$
Divide through to get the **relative lowering of vapour pressure (RLVP)**, which equals the solute mole fraction:
$$\frac{p_1^0 - p_1}{p_1^0} = x_2 = \frac{n_2}{n_1 + n_2}.$$
For a dilute solution ($n_2 \ll n_1$), drop $n_2$ in the denominator and substitute moles $=$ mass/molar-mass:
$$\frac{p_1^0 - p_1}{p_1^0} \approx \frac{n_2}{n_1} = \frac{w_2\, M_1}{M_2\, w_1}.$$
**Rearranged, this weighs molecules:** measure the lowering and solve for $M_2$. That's the colligative trick in its first form.

### Colligative property 2 — Elevation of boiling point

A liquid boils when its vapour pressure reaches the external pressure. A non-volatile solute *lowers* the vapour pressure, so you must heat *further* to reach $1\,\text{atm}$ — the boiling point **rises**. For dilute solutions the elevation is proportional to molality:
$$\Delta T_b = T_b - T_b^0 = K_b\, m, \qquad K_b = \text{molal elevation (ebullioscopic) constant}.$$
Substituting $m = \dfrac{1000\,w_2}{M_2\, w_1}$:
$$\Delta T_b = \frac{1000\,K_b\,w_2}{M_2\,w_1} \quad\Longrightarrow\quad M_2 = \frac{1000\,K_b\,w_2}{\Delta T_b\,w_1}.$$
$K_b$ depends only on the **solvent** (water: $0.52\,\text{K kg mol}^{-1}$) and comes from
$$K_b = \frac{R\,M_1\,(T_b^0)^2}{1000\,\Delta_\text{vap}H}.$$

### Colligative property 3 — Depression of freezing point

Freezing point is where the liquid's vapour pressure equals the *solid solvent's* vapour pressure. The solute lowers the liquid's vapour pressure, so the two curves now meet at a *lower* temperature — the freezing point **falls**:
$$\Delta T_f = T_f^0 - T_f = K_f\, m = \frac{1000\,K_f\,w_2}{M_2\,w_1} \quad\Longrightarrow\quad M_2 = \frac{1000\,K_f\,w_2}{\Delta T_f\,w_1}.$$
$K_f$ is the molal depression (cryoscopic) constant (water: $1.86\,\text{K kg mol}^{-1}$), with
$$K_f = \frac{R\,M_1\,(T_f^0)^2}{1000\,\Delta_\text{fus}H}.$$
This is **why salt de-ices roads** and why antifreeze (ethylene glycol) protects engines.

### Colligative property 4 — Osmosis and osmotic pressure

A **semipermeable membrane (SPM)** lets solvent through but blocks solute. Place pure solvent and a solution either side of an SPM: solvent flows *into* the solution (low → high concentration). This flow is **osmosis**. The **osmotic pressure** $\Pi$ is the *excess* pressure on the solution side that just stops it. For dilute solutions it follows a beautifully gas-like law (note **molarity** $C$, not molality, and it's done near room temperature):
$$\Pi = C\,R\,T = \frac{n_2}{V}RT \quad\Longrightarrow\quad \Pi V = \frac{w_2}{M_2}RT \quad\Longrightarrow\quad M_2 = \frac{w_2\,R\,T}{\Pi\,V}.$$
Osmotic pressure is the **method of choice for proteins and polymers**: it's large even for very dilute solutions and works at room temperature (so it won't denature the biomolecule).

**Tonicity.** Two solutions with the same $\Pi$ are **isotonic** (no net osmosis). Blood is isotonic with $0.9\%$ saline. Put a cell in a **hypertonic** solution ($\Pi$ higher than the cell) and water leaves — the cell shrivels (a mango in brine). In a **hypotonic** solution, water rushes in and the cell swells/bursts. **Reverse osmosis**: apply a pressure *greater* than $\Pi$ and solvent is squeezed *out* of the solution — used to desalinate seawater through a cellulose-acetate membrane.

### Abnormal molar masses and the van't Hoff factor

Every colligative formula assumed the solute stays as the particles you put in. But solutes can **dissociate** — split into smaller charged pieces (such a solute is an **electrolyte**: one $\text{KCl}$ unit breaks into two ions, $\text{K}^+$ and $\text{Cl}^-$) — or **associate** — clump together (carboxylic acids dimerise, i.e. pair up, in benzene via H-bonds). A solute that does neither (sugar, urea) is a **non-electrolyte** and keeps its particle count exactly as dissolved. Since colligative properties count *particles*, the measured molar mass comes out **wrong** — lower than true for dissociation, higher for association. The fix is the **van't Hoff factor** $i$:
$$i = \frac{\text{normal (calculated) molar mass}}{\text{abnormal (observed) molar mass}} = \frac{\text{observed colligative property}}{\text{calculated colligative property}} = \frac{\text{moles of particles after}}{\text{moles of particles before}}.$$
$i>1$ for dissociation, $i<1$ for association, $i=1$ for ideal non-electrolytes. Every colligative formula gets multiplied by $i$:
$$\frac{p_1^0-p_1}{p_1^0} = i\,x_2,\quad \Delta T_b = i\,K_b m,\quad \Delta T_f = i\,K_f m,\quad \Pi = i\,\frac{n_2}{V}RT.$$

**Linking $i$ to degree of dissociation/association** (the part JEE loves). For a solute giving $n$ particles on complete dissociation, with degree of dissociation $\alpha$:
$$i = 1 + (n-1)\alpha.$$
For association of $n$ monomers into one aggregate, with degree of association $\alpha$:
$$i = 1 + \left(\tfrac{1}{n}-1\right)\alpha = 1 - \left(\frac{n-1}{n}\right)\alpha.$$
*Derivation of the dissociation form:* start with 1 mole; $\alpha$ moles dissociate, each giving $n$ particles, $(1-\alpha)$ stay whole. Total particles $= (1-\alpha) + n\alpha = 1 + (n-1)\alpha$. Because $i$ links a colligative measurement to $\alpha$, this chapter quietly computes acid dissociation constants — the same $K_a$ machinery as [[chem-07-ionic-equilibrium]] (and the ions trace back to [[chem-08-redox]]/electrolyte ideas in [[chem-09-electrochemistry]]).

## Worked examples

**Example 1 — Concentration conversion (molarity → molality).** Concentrated $\text{HNO}_3$ is $68\%$ by mass, density $1.504\,\text{g mL}^{-1}$. Find its molarity and molality. ($M_{\text{HNO}_3}=63$.)

Take $100\,\text{g}$ of solution: it has $68\,\text{g}$ $\text{HNO}_3 = 68/63 = 1.079\,\text{mol}$, and $32\,\text{g}$ water $=0.032\,\text{kg}$.
Volume of solution $= 100/1.504 = 66.5\,\text{mL} = 0.0665\,\text{L}$.
$$M = \frac{1.079}{0.0665} = 16.2\,\text{mol L}^{-1}, \qquad m = \frac{1.079}{0.032} = 33.7\,\text{mol kg}^{-1}.$$

**Example 2 — Vapour over a volatile binary mixture.** $\text{CHCl}_3$ ($p^0=200$ mm) and $\text{CH}_2\text{Cl}_2$ ($p^0=415$ mm) at $298\,\text{K}$: mix $25.5\,\text{g}$ $\text{CHCl}_3$ ($M=119.5$) with $40\,\text{g}$ $\text{CH}_2\text{Cl}_2$ ($M=85$). Find $p_\text{total}$ and the vapour composition.

Moles: $\text{CH}_2\text{Cl}_2 = 40/85 = 0.470$, $\text{CHCl}_3 = 25.5/119.5 = 0.213$; total $0.683$.
$x_{\text{CH}_2\text{Cl}_2} = 0.470/0.683 = 0.688$, $x_{\text{CHCl}_3}=0.312$.
$$p_\text{total} = (0.312)(200) + (0.688)(415) = 62.4 + 285.5 = 347.9\,\text{mm Hg}.$$
Vapour: $y_{\text{CH}_2\text{Cl}_2} = 285.5/347.9 = 0.82$, $y_{\text{CHCl}_3}=0.18$. The vapour is richer in the more volatile $\text{CH}_2\text{Cl}_2$, as expected.

**Example 3 — Molar mass from freezing-point depression.** $1.00\,\text{g}$ of a non-electrolyte in $50\,\text{g}$ benzene lowers its freezing point by $0.40\,\text{K}$. $K_f(\text{benzene})=5.12\,\text{K kg mol}^{-1}$. Find $M_2$.

$$M_2 = \frac{1000\,K_f\,w_2}{\Delta T_f\,w_1} = \frac{1000 \times 5.12 \times 1.00}{0.40 \times 50} = 256\,\text{g mol}^{-1}.$$

**Example 4 — van't Hoff factor and $K_a$ from $\Delta T_f$.** $2\,\text{g}$ benzoic acid in $25\,\text{g}$ benzene gives $\Delta T_f = 1.62\,\text{K}$; $K_f = 4.9\,\text{K kg mol}^{-1}$. Benzoic acid dimerises ($2\,\text{C}_6\text{H}_5\text{COOH}\rightleftharpoons(\text{C}_6\text{H}_5\text{COOH})_2$). Find the % association.

Observed molar mass: $M_2 = \dfrac{1000\times 4.9 \times 2}{1.62 \times 25} = 241.98\,\text{g mol}^{-1}$.
$$i = \frac{\text{normal}}{\text{observed}} = \frac{122}{241.98} = 0.504.$$
For dimerisation ($n=2$): $i = 1 - \tfrac{\alpha}{2}$, so $\tfrac{\alpha}{2} = 1 - 0.504 = 0.496 \Rightarrow \alpha = 0.992$. **About $99.2\%$ of the acid is associated** — almost all of it lives as dimers in benzene.

## Common traps

- **Molarity vs molality temperature confusion.** Boiling/freezing experiments change temperature, so colligative formulas use **molality** (mass-based, temperature-stable). Osmotic pressure uses **molarity** because it's measured at fixed room temperature. Don't swap them.
- **Forgetting $i$ for electrolytes.** $0.1\,\text{m}$ $\text{NaCl}$ depresses freezing roughly *twice* as much as $0.1\,\text{m}$ glucose. If the solute is ionic and you used $i=1$, your $\Delta T$ is off by a factor of $\approx 2$ (or 3 for $\text{K}_2\text{SO}_4$).
- **Sign of deviation ↔ sign of $\Delta_\text{mix}H$.** Positive deviation $\Rightarrow$ weaker A–B $\Rightarrow$ endothermic ($\Delta_\text{mix}H>0$, $\Delta_\text{mix}V>0$). Negative deviation $\Rightarrow$ stronger A–B $\Rightarrow$ exothermic. Students routinely flip these.
- **Which azeotrope is which.** *Large positive* deviation → *minimum*-boiling azeotrope; *large negative* → *maximum*-boiling. The boiling extreme is *opposite* in spelling to what feels intuitive, so anchor it: stronger escaping tendency (positive) boils *easier* = lower BP.
- **"Higher $K_H$ means more soluble."** It's the reverse: $p = K_H x$, so for a fixed $p$, larger $K_H$ ⇒ smaller $x$ ⇒ *less* soluble.
- **Dropping $n_2$ illegitimately.** The clean RLVP $= n_2/n_1$ form is the *dilute* approximation. For concentrated solutions use the exact $x_2 = n_2/(n_1+n_2)$.
- **Vapour ≠ liquid composition.** When asked for the *vapour* mole fraction, you must use $y_i = p_i/p_\text{total}$, not the liquid's $x_i$.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — Equal molalities of glucose, $\text{NaCl}$, and $\text{K}_2\text{SO}_4$ in water: order them by freezing-point depression (assume complete dissociation).</summary>

$\Delta T_f = i K_f m$, so order by $i$: glucose ($i=1$) $<$ $\text{NaCl}$ ($i=2$) $<$ $\text{K}_2\text{SO}_4$ ($i=3$). $\text{K}_2\text{SO}_4$ depresses the most — colligative properties count particles, and it makes the most ions.

</details>

<details class="check"><summary>Checkpoint 2 — A solution shows positive deviation from Raoult's law. What are the signs of $\Delta_\text{mix}H$ and $\Delta_\text{mix}V$, and is its boiling point above or below ideal?</summary>

Positive deviation ⇒ A–B attractions weaker ⇒ $\Delta_\text{mix}H>0$ and $\Delta_\text{mix}V>0$. Higher vapour pressure means it boils *more easily*, so its boiling point is *below* the ideal value (can form a minimum-boiling azeotrope).

</details>

<details class="check"><summary>Checkpoint 3 — Why is osmotic pressure, not freezing-point depression, used to find the molar mass of a protein?</summary>

Proteins have huge molar masses, so they give very few moles per gram — $\Delta T_f$ would be immeasurably tiny, while $\Pi$ is sizeable even for dilute solutions. Also $\Pi$ is measured near room temperature, so the protein isn't denatured by heat.

</details>

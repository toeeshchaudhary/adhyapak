# Practical Organic Chemistry

> A forensic chemist gets a white powder and a single question: *what is it?* Before you can name a compound, you must **purify it, find which elements it hides, weigh how much of each, and tease out its functional groups** — exactly the detective work this chapter teaches, and exactly the questions JEE loves because they reward reasoning over memorisation.

**Prerequisites:** [[chem-24-goc]]

## The big idea

Real organic samples are never clean. A reaction flask holds your product mixed with unreacted starting material, side-products, solvent and inorganic salts. So practical organic chemistry runs as a **three-step pipeline**:

1. **Purify** — separate your compound from everything else, using differences in physical properties (volatility, solubility, adsorption).
2. **Analyse qualitatively** — find out *which* elements (N, S, halogens, P) and *which* functional groups are present.
3. **Analyse quantitatively** — measure *how much* of each element there is, convert to an **empirical formula**, then a **molecular formula**.

The unifying trick across every purification method is the same: **exploit a property in which the impurity and the wanted compound differ.** Differ in volatility? Distill. Differ in solubility with temperature? Crystallise. Differ in how strongly they stick to a surface? Chromatography. Once you internalise "find the difference, then exploit it," the whole zoo of techniques collapses into one idea.

## Build-up

### Methods of purification

#### Sublimation

Some solids pass **straight from solid to vapour** on heating, skipping the liquid (e.g. camphor, naphthalene, benzoic acid, anthracene). If your wanted compound sublimes but the impurity does not, gently heat — the pure compound vaporises and re-deposits on a cool surface, leaving the impurity behind.

- **Use when:** the compound is volatile-as-a-solid and the impurity is non-volatile.

#### Crystallisation

The workhorse for purifying **solids**. It exploits the difference in **solubility** of compound and impurity in a chosen solvent at different temperatures. The ideal solvent dissolves your compound a lot when **hot** but very little when **cold**, while the impurity either stays dissolved (and is filtered out at the end) or doesn't dissolve at all (and is filtered out hot).

The recipe: dissolve the crude solid in the *minimum* hot solvent → filter hot to remove insoluble impurity → cool slowly → pure crystals separate, soluble impurities stay in the **mother liquor** → filter and dry.

Coloured impurities are removed by boiling with **activated charcoal** (animal charcoal), which adsorbs the colour. Stubborn cases use **fractional crystallisation** — repeated crystallisations separating two compounds of close solubility.

#### Distillation

For **liquids**, or to separate a liquid from a non-volatile solid. It exploits differences in **boiling point / volatility**: boil the mixture, the more volatile component vaporises first, then condense the vapour back to liquid.

- **Simple distillation** — components boil far apart (e.g. chloroform b.p. $334\ \text{K}$ from aniline b.p. $457\ \text{K}$). One pass works.

- **Fractional distillation** — boiling points **close together** (e.g. separating fractions of crude oil, or acetone $b.p.\ 329\ \text{K}$ from methanol $b.p.\ 338\ \text{K}$). A **fractionating column** packed with glass beads gives many surfaces (each is a "theoretical plate") where vapour repeatedly condenses and re-evaporates — effectively many distillations stacked in one column.

- **Distillation under reduced pressure** — for liquids that **decompose at or below their normal boiling point**. Lowering the external pressure lowers the boiling point (a liquid boils when its vapour pressure equals the surrounding pressure), so the compound distils gently at low temperature. Industrial use: concentrating sugarcane juice, recovering **glycerol** from spent-lye in soap making.

- **Steam distillation** — for compounds **steam-volatile** (volatile in steam) and **immiscible with water** (e.g. aniline). The compound boils at a temperature *below* $100\ \text{°C}$ because the mixture boils when the **sum** of the two vapour pressures equals atmospheric pressure:
$$p_{\text{total}} = p_{\text{water}} + p_{\text{compound}} = p_{\text{atmospheric}}$$
Since $p_{\text{compound}}$ contributes, the water need not reach its own boiling point. Heat-sensitive natural products are purified this way.

#### Differential extraction

To pull an organic compound **out of an aqueous solution**, shake it with an **immiscible organic solvent** (ether) in a separating funnel. The compound is **more soluble in the organic layer**, so it migrates there; separate the two layers, evaporate the solvent. Governed by the **partition (distribution) coefficient**: at equilibrium the compound distributes between the two solvents in a fixed ratio. **Multiple small extractions remove more than one large one** — a quietly important JEE fact.

#### Chromatography

The most powerful modern technique — it can separate, purify *and* identify, even from tiny amounts. Every variant has a **stationary phase** and a **moving (mobile) phase**; components separate because they distribute differently between the two.

Two big families:

- **Adsorption chromatography** — components are **adsorbed** to different extents on a solid stationary phase (silica gel, alumina) as a liquid mobile phase carries them along. Strongly adsorbed components move slowly; weakly adsorbed ones move fast.
  - **Column chromatography:** the stationary solid packs a glass column; the mixture is poured on top and washed down (**eluted**) with solvent. Bands separate down the column and exit one by one.
  - **Thin-layer chromatography (TLC):** a thin silica/alumina layer on a glass plate. A spot of mixture near the bottom; the plate stands in solvent which rises by capillary action carrying components up to different heights. Each spot's position is reported as a **retardation factor**:
$$R_f = \frac{\text{distance travelled by the component}}{\text{distance travelled by the solvent front}}$$
$R_f$ is constant for a given compound under fixed conditions, so it **identifies** components by comparison with knowns. ($0 \le R_f \le 1$.)

- **Partition chromatography** — components **partition** (dissolve) differently between two liquid phases: a liquid stationary phase held on a solid support, and a liquid mobile phase. **Paper chromatography** is the classic example — the water trapped in the cellulose fibres of the paper *is* the stationary liquid.

### Qualitative analysis — detecting elements

Organic compounds are mostly **covalent**, so their N, S, X are locked in covalent bonds and won't respond to the ionic tests you know from [[chem-22-qualitative-analysis]]. The fix: **convert the covalent atoms into ions first.**

#### Carbon and hydrogen

Heat the compound with dry **cupric oxide** ($\text{CuO}$). Carbon oxidises to $\text{CO}_2$ (turns lime water milky) and hydrogen to $\text{H}_2\text{O}$ (turns anhydrous $\text{CuSO}_4$ blue / white $\text{CoCl}_2$ pink):
$$\text{C} + 2\text{CuO} \xrightarrow{\Delta} \text{CO}_2 + 2\text{Cu}, \qquad 2\text{H} + \text{CuO} \xrightarrow{\Delta} \text{H}_2\text{O} + \text{Cu}$$

#### Lassaigne's test — the master conversion

To detect **N, S, halogens, P** at once, fuse the compound with a small piece of molten **sodium metal**. Sodium's violent reducing power converts the covalent heteroatoms into **soluble ionic salts**:
$$\text{Na} + \text{C} + \text{N} \xrightarrow{\Delta} \text{NaCN}, \quad 2\text{Na} + \text{S} \xrightarrow{\Delta} \text{Na}_2\text{S}, \quad \text{Na} + \text{X} \xrightarrow{\Delta} \text{NaX}$$
$$\text{Na} + \text{C} + \text{N} + \text{S} \xrightarrow{\Delta} \text{NaSCN} \;(\text{sodium thiocyanate, if N and S both present})$$
Plunge the red-hot tube into water and boil — the soluble salts dissolve to give the **sodium fusion extract** (Lassaigne's extract), which you then test by classic inorganic chemistry.

**(A) Nitrogen — Prussian blue.** Add $\text{FeSO}_4$, warm, then acidify with dilute $\text{H}_2\text{SO}_4$. The $\text{CN}^-$ forms a complex with $\text{Fe}^{2+}$, which is oxidised to $\text{Fe}^{3+}$, giving **Prussian blue**:
$$6\text{CN}^- + \text{Fe}^{2+} \rightarrow [\text{Fe}(\text{CN})_6]^{4-}$$
$$3[\text{Fe}(\text{CN})_6]^{4-} + 4\text{Fe}^{3+} \rightarrow \underbrace{\text{Fe}_4[\text{Fe}(\text{CN})_6]_3}_{\text{Prussian blue}}$$
(The iron–cyanide complex is a window into [[chem-20-coordination]].)

**(B) Sulphur.** Two tests on the extract:
- **Lead acetate:** acetic-acidified extract + lead acetate → **black** $\text{PbS}$. $\quad \text{S}^{2-} + \text{Pb}^{2+} \rightarrow \text{PbS}\downarrow$
- **Sodium nitroprusside:** gives a **violet/purple** colour. $\quad \text{S}^{2-} + [\text{Fe}(\text{CN})_5\text{NO}]^{2-} \rightarrow [\text{Fe}(\text{CN})_5\text{NOS}]^{4-}$

**N *and* S together:** sodium fusion may form $\text{NaSCN}$, giving a **blood-red** colour with $\text{Fe}^{3+}$ (no Prussian blue), because the thiocyanate ion is intact:
$$\text{SCN}^- + \text{Fe}^{3+} \rightarrow [\text{Fe}(\text{SCN})]^{2+} \;(\text{blood red})$$
Using **excess sodium** destroys the $\text{SCN}^-$ (gives separate $\text{CN}^-$ and $\text{S}^{2-}$), restoring the individual tests.

**(C) Halogens — silver halide.** Acidify the extract with dilute $\text{HNO}_3$, add $\text{AgNO}_3$:
- **White** precipitate, soluble in $\text{NH}_3$ → **chlorine** ($\text{AgCl}$).
- **Pale yellow**, sparingly soluble in $\text{NH}_3$ → **bromine** ($\text{AgBr}$).
- **Yellow**, insoluble in $\text{NH}_3$ → **iodine** ($\text{AgI}$).

> **Critical step:** if N or S is present, **boil the extract with dilute $\text{HNO}_3$ first** to expel $\text{HCN}/\text{H}_2\text{S}$ — otherwise $\text{AgCN}$ or $\text{Ag}_2\text{S}$ precipitate and fake a halogen result.

**(D) Phosphorus.** Heat the compound with an oxidising agent ($\text{Na}_2\text{O}_2$); phosphorus → phosphate. Boil with $\text{HNO}_3$, add **ammonium molybdate** → **yellow** precipitate of ammonium phosphomolybdate.

### Qualitative analysis — detecting functional groups

This is the **core of JEE Advanced** scope. Each functional group has a fast, colourful confirmatory test (the chemistry behind these lives in [[chem-27-alcohols-phenols-ethers]], [[chem-28-aldehydes-ketones-acids]] and [[chem-29-amines]]):

- **Alcoholic –OH:** reacts with $\text{Na}$ giving $\text{H}_2$ effervescence; **ceric ammonium nitrate** turns red. Lucas test (HCl/$\text{ZnCl}_2$) distinguishes $1°, 2°, 3°$ alcohols by how fast it turns turbid.
- **Phenolic –OH:** **neutral $\text{FeCl}_3$** gives a violet/blue/green colour; phenol is acidic enough to react with $\text{NaOH}$ but **not** with $\text{NaHCO}_3$.
- **Aldehyde (–CHO):** **Tollens' reagent** → silver mirror; **Fehling's solution** → red $\text{Cu}_2\text{O}$ precipitate; both **negative for ketones**. Aldehydes *and* ketones both decolourise **2,4-DNP** (Brady's reagent) giving an orange/yellow precipitate.
- **Carbonyl (aldehyde + ketone):** **2,4-dinitrophenylhydrazine** gives orange-red precipitate; **sodium bisulphite** adduct.
- **Carboxyl (–COOH):** turns blue litmus red; reacts with $\text{NaHCO}_3$ giving **$\text{CO}_2$ effervescence** (distinguishes acids from phenols).
- **Amino (–NH$_2$):** primary aromatic amines give the **carbylamine** (isocyanide) test — foul smell with $\text{CHCl}_3 + \text{KOH}$; also **azo dye** (orange) on diazotisation + coupling.
- **Nitro (–NO$_2$):** Mulliken–Barker test — reduced (Zn/$\text{NH}_4\text{Cl}$) to hydroxylamine, gives grey with Tollens'.

### Quantitative analysis — estimating elements

Now we **weigh**. Each method burns or digests a known mass $m$ of compound, captures one element as a weighable product, and back-calculates its mass percentage.

#### Carbon and hydrogen — combustion (Liebig)

Burn a mass $m$ of compound in excess $\text{O}_2$ over $\text{CuO}$. All C → $\text{CO}_2$ (absorbed by KOH), all H → $\text{H}_2\text{O}$ (absorbed by anhydrous $\text{CaCl}_2$ / $\text{Mg(ClO}_4)_2$). Weigh the absorbers:
$$\%\,\text{C} = \frac{12}{44}\cdot\frac{m_{\text{CO}_2}}{m}\times 100, \qquad \%\,\text{H} = \frac{2}{18}\cdot\frac{m_{\text{H}_2\text{O}}}{m}\times 100$$
The factors $\tfrac{12}{44}$ and $\tfrac{2}{18}$ are just "mass of C in $\text{CO}_2$" and "mass of H in $\text{H}_2\text{O}$" — pure [[chem-01-mole-concept]] stoichiometry.

#### Nitrogen

**(i) Dumas method.** Burn the compound with $\text{CuO}$; nitrogen escapes as **N$_2$** gas, collected over KOH (which absorbs $\text{CO}_2$). Measure its volume $V$ at pressure $P$, temperature $T$; convert to STP:
$$V_{\text{STP}} = \frac{P\,V}{T}\cdot\frac{273}{760}, \qquad \%\,\text{N} = \frac{28}{22400}\cdot\frac{V_{\text{STP}}}{m}\times 100$$
(The first equation is just the combined gas law $\tfrac{PV}{T} = \tfrac{P_0 V_{\text{STP}}}{T_0}$ rearranged to find the volume the gas *would* occupy at STP — i.e. at $273\ \text{K}$ and $760\ \text{mm Hg}$. The second uses the fact that $22400\ \text{mL}$ of $\text{N}_2$ at STP weighs $28\ \text{g}$, so $V_{\text{STP}}/22400$ is the moles of $\text{N}_2$ and multiplying by $28$ gives the mass of nitrogen.) Works for **all** N-compounds.

**(ii) Kjeldahl's method.** Digest the compound with conc. $\text{H}_2\text{SO}_4$; nitrogen → ammonium sulphate. Add excess $\text{NaOH}$, distil the liberated $\text{NH}_3$ into a **known excess** of standard acid, then back-titrate the unused acid to find out how much acid the ammonia actually neutralised. Each nitrogen atom becomes one $\text{NH}_3$ ($\text{N}\equiv\text{NH}_3$), and $\text{H}_2\text{SO}_4$ is **dibasic** (one molecule mops up two $\text{NH}_3$). So if the ammonia consumed $V$ mL of $M$ molar $\text{H}_2\text{SO}_4$:
$$\%\,\text{N} = \frac{1.4 \times M \times 2V}{m}.$$
Here the $2$ is the dibasic factor and the $1.4$ packages the constants ($\tfrac{14 \times 100}{1000}$: atomic mass of N $=14$, the $\times 100$ for a percentage, and the $\tfrac{1}{1000}$ that turns mL into L). If the acid were monobasic (like $\text{HCl}$), drop the $2$.
**Limitation:** fails for N in **rings (pyridine), azo, nitro and diazo** groups — those don't convert to ammonium under digestion.

#### Halogens — Carius method

Heat the compound with fuming $\text{HNO}_3$ and $\text{AgNO}_3$ in a sealed **Carius tube**. The halogen precipitates as **silver halide** $\text{AgX}$ of mass $m_1$:
$$\%\,\text{X} = \frac{\text{atomic mass of }X}{\text{molar mass of }\text{Ag}X}\cdot\frac{m_1}{m}\times 100$$

#### Sulphur — Carius method

Oxidise (HNO$_3$) the sulphur to sulphate, precipitate as **$\text{BaSO}_4$** ($M = 233$) of mass $m_1$:
$$\%\,\text{S} = \frac{32}{233}\cdot\frac{m_1}{m}\times 100$$

#### Phosphorus

Oxidise to phosphate, precipitate as **$\text{Mg}_2\text{P}_2\text{O}_7$** (magnesium pyrophosphate, $M = 222$) of mass $m_1$:
$$\%\,\text{P} = \frac{62}{222}\cdot\frac{m_1}{m}\times 100$$
(There are $2$ P atoms, mass $2\times 31 = 62$, in each $\text{Mg}_2\text{P}_2\text{O}_7$.)

#### Oxygen

Usually found **by difference**: $\%\,\text{O} = 100 - (\text{sum of all other percentages})$. Direct estimation pyrolyses the compound; the oxygen converts to $\text{CO}$, then $\text{CO}_2$, weighed.

### From percentages to a formula

This is where every estimation problem ends — and it is pure ratio arithmetic ([[chem-01-mole-concept]]):

1. Divide each element's **mass %** by its **atomic mass** → relative number of moles.
2. Divide all by the **smallest** → simplest whole-number ratio = **empirical formula**.
3. Compute the **empirical formula mass**; then
$$n = \frac{\text{molecular mass}}{\text{empirical formula mass}}, \qquad \text{molecular formula} = (\text{empirical formula})_n.$$

## Worked examples

**Example 1 — Reasoning about purification.** *You have a heat-sensitive, water-immiscible liquid product mixed with a high-boiling tar. Which method?*

The product decomposes near its boiling point, so ordinary distillation would char it. But it's volatile in steam and immiscible with water → **steam distillation**. The mixture boils below $100\ \text{°C}$ because $p_{\text{water}} + p_{\text{compound}} = p_{\text{atm}}$, so the product distils gently while the non-volatile tar stays behind. (If it were *not* steam-volatile, you'd use **distillation under reduced pressure** instead.)

**Example 2 — Lassaigne trap.** *A compound contains both N and S. The sodium fusion extract gives a blood-red colour with $\text{FeCl}_3$, but no Prussian blue and no black $\text{PbS}$. Explain, and say how to confirm N and S separately.*

With **limited sodium**, N and S combine into thiocyanate: $\text{Na} + \text{C} + \text{N} + \text{S} \to \text{NaSCN}$. Then $\text{SCN}^- + \text{Fe}^{3+} \to [\text{Fe(SCN)}]^{2+}$, the **blood-red** colour — and because the N and S are tied up in $\text{SCN}^-$, neither the Prussian-blue ($\text{CN}^-$) nor the $\text{PbS}$ ($\text{S}^{2-}$) test fires. **Fix:** fuse with **excess sodium**, which breaks $\text{SCN}^-$ into separate $\text{CN}^-$ and $\text{S}^{2-}$, so both elements then test positive individually.

**Example 3 — Combustion to empirical formula.** *$0.246\ \text{g}$ of an organic compound on combustion gave $0.198\ \text{g}\ \text{CO}_2$ and $0.1014\ \text{g}\ \text{H}_2\text{O}$. Find %C, %H, %O and the empirical formula.*

$$\%\,\text{C} = \frac{12}{44}\cdot\frac{0.198}{0.246}\times 100 = 21.95\%, \qquad \%\,\text{H} = \frac{2}{18}\cdot\frac{0.1014}{0.246}\times 100 = 4.58\%$$
$$\%\,\text{O} = 100 - (21.95 + 4.58) = 73.47\%$$
Mole ratios: $\text{C}: \tfrac{21.95}{12} = 1.83$, $\;\text{H}: \tfrac{4.58}{1} = 4.58$, $\;\text{O}: \tfrac{73.47}{16} = 4.59$.
Divide by smallest ($1.83$): $\text{C}:1,\ \text{H}:2.5,\ \text{O}:2.5$ → multiply by $2$ → $\text{C}_2\text{H}_5\text{O}_5$. (A high O is consistent with a polyhydroxy acid.)

**Example 4 — Kjeldahl + Carius.**
*(a) $0.5\ \text{g}$ of a compound by Kjeldahl gave ammonia that neutralised $10\ \text{mL}$ of $0.5\ \text{M}\ \text{H}_2\text{SO}_4$. Find %N.
(b) $0.15\ \text{g}$ of a compound by Carius gave $0.12\ \text{g}\ \text{AgBr}$. Find %Br.* (Ag $=108$, Br $=80$, so $\text{AgBr}=188$.)

(a) Work it step by step from moles — that is always safer than memorising the formula. Moles of $\text{H}_2\text{SO}_4$ that reacted with the ammonia:
$$n_{\text{H}_2\text{SO}_4} = M\times V = 0.5 \times \frac{10}{1000} = 0.005\ \text{mol}.$$
$\text{H}_2\text{SO}_4$ is **dibasic** (one molecule neutralises *two* $\text{NH}_3$, since the reaction is $2\text{NH}_3 + \text{H}_2\text{SO}_4 \to (\text{NH}_4)_2\text{SO}_4$), so the moles of ammonia — and therefore of nitrogen, since each N gives one $\text{NH}_3$ — are
$$n_{\text{N}} = n_{\text{NH}_3} = 2\,n_{\text{H}_2\text{SO}_4} = 2\times 0.005 = 0.010\ \text{mol}.$$
Mass of nitrogen $= 0.010\times 14 = 0.14\ \text{g}$ (comfortably less than the $0.5\ \text{g}$ sample — a good sanity check), so
$$\%\,\text{N} = \frac{0.14}{0.5}\times 100 = 28\%.$$
This matches the compact formula $\%\,\text{N} = \dfrac{1.4\times M\times 2V}{m} = \dfrac{1.4\times 0.5\times 2\times 10}{0.5} = 28\%$ (here $M$ is the molarity of $\text{H}_2\text{SO}_4$, $V$ its volume in mL; the $1.4$ bundles $\tfrac{14\times 100}{1000}$, and the $2$ is the dibasic factor).
(b) $\%\,\text{Br} = \dfrac{80}{188}\cdot\dfrac{0.12}{0.15}\times 100 = \dfrac{80\times 0.12\times 100}{188\times 0.15} = 34.04\%.$

## Common traps

- **Halogen false positive:** forgetting to **boil the Lassaigne extract with dilute $\text{HNO}_3$** when N or S is present — $\text{AgCN}$/$\text{Ag}_2\text{S}$ precipitate and masquerade as $\text{AgX}$.
- **N and S together** give thiocyanate (blood-red, no separate tests) with **limited** sodium; you must use **excess** sodium to see N and S individually.
- **Covalent ≠ ionic:** you cannot run inorganic ion tests directly on an organic compound — you must first convert (sodium fusion, combustion) to ions.
- **Kjeldahl limitations:** it **fails** for nitro, azo, diazo and ring nitrogen (pyridine) — Dumas works for all of these.
- **$\text{H}_2\text{SO}_4$ is dibasic** in Kjeldahl arithmetic — moles of N $= 2 \times$ moles of $\text{H}_2\text{SO}_4$ reacted. Dropping the factor of 2 halves your answer.
- **Phosphorus factor:** $\text{Mg}_2\text{P}_2\text{O}_7$ has **two** P atoms — use $62$, not $31$, in the numerator.
- **Multiple extractions:** several small extractions remove more compound than one big one — a favourite conceptual MCQ.
- **$R_f \le 1$ always** — a value above 1 is impossible (a component cannot outrun the solvent front carrying it).
- **Distillation choice:** "decomposes on heating" → reduced pressure (if not water-immiscible) or steam (if steam-volatile + water-immiscible); "close boiling points" → fractional.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — A liquid product decomposes at its boiling point but is volatile in steam and immiscible with water. Name the purification method and the principle.</summary>

**Steam distillation.** The mixture boils when $p_{\text{water}} + p_{\text{compound}} = p_{\text{atmospheric}}$, so it boils **below $100\ \text{°C}$** and the heat-sensitive compound distils without decomposing.

</details>

<details class="check"><summary>Checkpoint 2 — You acidify a sodium fusion extract (from an N-containing compound) with $\text{HNO}_3$ and add $\text{AgNO}_3$ without boiling first. Why is the white precipitate misleading?</summary>

The unboiled extract still contains $\text{CN}^-$, which gives **white $\text{AgCN}$** — a false "chlorine" result. You must **boil with dilute $\text{HNO}_3$ first** to expel $\text{HCN}$ (and $\text{H}_2\text{S}$ if S is present) before testing for halogens.

</details>

<details class="check"><summary>Checkpoint 3 — $0.20\ \text{g}$ of a compound by Carius gives $0.47\ \text{g}\ \text{BaSO}_4$. Find %S. ($\text{BaSO}_4 = 233$.)</summary>

$\%\,\text{S} = \dfrac{32}{233}\cdot\dfrac{0.47}{0.20}\times 100 \approx 32.3\%$. The factor $\tfrac{32}{233}$ is the mass-fraction of S in $\text{BaSO}_4$.

</details>

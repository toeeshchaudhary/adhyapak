# Basic Principles of Organic Chemistry (GOC)

> Every drug in your medicine cabinet, every plastic, every strand of your DNA is built from one element's obsession with sharing electrons four ways at once — and once you learn *how carbon pushes electrons around*, the entire jungle of organic reactions collapses into a handful of repeating patterns.

**Prerequisites:** [[chem-04-bonding]]

## The big idea

Carbon is the social butterfly of the periodic table. With electronic configuration $1s^2\,2s^2\,2p^2$, it has exactly **four** valence electrons — too many to easily lose, too many to easily gain. So instead of becoming an ion, carbon **shares**, forming four covalent bonds. That single fact (tetravalence) plus carbon's love of bonding to *itself* (**catenation**) explains why there are over ten million known organic compounds and only a few hundred thousand inorganic ones.

But GOC ("General Organic Chemistry") is not about memorising those millions of molecules. It is about learning the **grammar** — a small set of rules for:

1. **Shape** — how carbon's orbitals hybridise to set bond angles and geometry.
2. **Names** — the IUPAC system, so any molecule on Earth has one unambiguous name.
3. **Sameness** — isomerism: when two molecules share a formula but differ.
4. **Electron pushing** — inductive, resonance, hyperconjugation, electromeric effects; and the reactive species (carbocations, carbanions, radicals) they create.

Master the grammar and the rest of organic chemistry — hydrocarbons, alcohols, amines, everything — reads like sentences instead of gibberish. **This is the single most leverage-heavy chapter in the entire organic syllabus.** Get it right and the rest is downhill; get it wrong and every later chapter fights you.

## Build-up

### Tetravalence and hybridisation — where the shapes come from

A bare carbon atom has only two unpaired $p$-electrons, so it "should" form two bonds. To form four, one $2s$ electron is promoted to the empty $2p$ orbital, and the orbitals then **hybridise** — mix into equivalent new orbitals. This is the same orbital-mixing idea you met in [[chem-04-bonding]], now applied relentlessly to carbon. Three flavours matter:

| Hybridisation | Mix | Geometry | Bond angle | $s$-character | Example |
|---|---|---|---|---|---|
| $sp^3$ | $1s + 3p$ | tetrahedral | $109.5^\circ$ | 25% | $\text{CH}_4$, ethane |
| $sp^2$ | $1s + 2p$ | trigonal planar | $120^\circ$ | 33% | ethene, $\text{C=C}$, benzene |
| $sp$ | $1s + 1p$ | linear | $180^\circ$ | 50% | ethyne, $\text{C}\equiv\text{C}$ |

**A single bond is one $\sigma$ bond.** A double bond is **one $\sigma$ + one $\pi$**; a triple bond is **one $\sigma$ + two $\pi$**. The $\sigma$ bond forms by *head-on* overlap (strong, free rotation); the $\pi$ bond by *sideways* overlap of unhybridised $p$ orbitals (weaker, locks rotation — this rigidity is what creates geometrical isomerism later).

Two consequences you will use constantly:

- **More $s$-character → shorter, stronger bonds and more electronegative carbon.** That is why $sp$ carbon ($\equiv\text{C–H}$) holds its electrons tighter, making terminal alkyne hydrogens weakly *acidic* ($pK_a \approx 25$) while alkane hydrogens are not.
- **Count hybridisation fast:** $\text{(number of }\sigma\text{ bonds)} + \text{(lone pairs)}$ around the atom $= 2 \to sp$, $\,3 \to sp^2$, $\,4 \to sp^3$.

### Drawing molecules: condensed and bond-line

Organic chemists are lazy on purpose. Three notations:

- **Complete:** every atom and bond drawn ($\text{CH}_3\text{-CH}_2\text{-OH}$ fully expanded).
- **Condensed:** $\text{CH}_3\text{CH}_2\text{OH}$ — bonds implied.
- **Bond-line (skeletal):** a zig-zag where each vertex and terminus is a carbon, and hydrogens on carbon are invisible (you infer them so every carbon has four bonds). Heteroatoms ($\text{O}, \text{N}, \text{Cl}\dots$) are always shown.

Reading bond-line structures fluently is non-negotiable for JEE — most reaction questions use them.

### Classification of organic compounds

Compounds are sorted by skeleton and by **functional group** — the reactive atom-cluster that dictates chemistry:

- **Acyclic / open-chain** (aliphatic) vs **cyclic**. Cyclic splits into **homocyclic** (carbocyclic — e.g. cyclohexane) and **heterocyclic** (a ring atom is N, O, S — e.g. pyridine). **Aromatic** rings (benzene-like) are a special, especially stable class.
- A **functional group** is the seat of reactivity: $\text{-OH}$ (alcohol), $\text{-CHO}$ (aldehyde), $\text{-COOH}$ (acid), $\text{-NH}_2$ (amine), $\text{C=C}$, etc.
- A **homologous series** is a family with the same functional group and a constant $\text{CH}_2$ difference between members (e.g. all alkanes $\text{C}_n\text{H}_{2n+2}$). Members share chemistry and show a gradual gradation of physical properties — convenient because learning *one* member teaches you all.

### IUPAC nomenclature — the universal naming machine

An IUPAC name is assembled in order:

$$\underbrace{\text{(locants-prefixes)}}_{\text{substituents}}\;\;\underbrace{\text{root}}_{\text{longest chain}}\;\;\underbrace{\text{suffix}}_{\text{functional group}}$$

The algorithm:

1. **Pick the parent chain:** the *longest* continuous carbon chain that *contains the principal functional group*. Roots: meth-(1), eth-(2), prop-(3), but-(4), pent-(5), hex-(6), hept-(7), oct-(8), non-(9), dec-(10).
2. **Saturation suffix:** $\text{-ane}$ (all single), $\text{-ene}$ (C=C), $\text{-yne}$ (C≡C).
3. **Principal characteristic group → suffix:** $\text{-COOH}$ → "-oic acid", $\text{-CHO}$ → "-al", $\text{>C=O}$ → "-one", $\text{-OH}$ → "-ol", $\text{-NH}_2$ → "-amine". Only the *senior* group becomes the suffix; the rest are prefixes. Seniority (highest first): $\text{COOH} > \text{anhydride} > \text{ester} > \text{amide} > \text{nitrile} > \text{aldehyde} > \text{ketone} > \text{alcohol} > \text{amine}$.
4. **Number to give the lowest locant** to the principal group first, then to multiple bonds, then to substituents (the **lowest-locants rule**). A *locant* is just the position number you give an attachment. "First point of difference" means: when two numbering directions give competing sets of locants, line the sets up smallest-first and compare them term by term — the direction that gives the smaller number at the *first place they disagree* wins.
5. **Substituents** (alkyl: $\text{methyl}, \text{ethyl}\dots$; halo: fluoro, chloro, bromo, iodo; $\text{-NO}_2$ nitro; $\text{-OR}$ alkoxy) go as prefixes, **listed alphabetically**, ignoring multiplying prefixes (di-, tri-) when alphabetising.

Example: $\text{CH}_3\text{-CH(CH}_3)\text{-CH}_2\text{-CH}_2\text{-OH}$ is **4-methylpentan-1-ol** — number from the end nearest $\text{-OH}$ (it is senior), $\text{-OH}$ gets locant 1.

**Trivial (common) names** predate IUPAC and are still examined alongside it. They are historical labels with no systematic logic — you simply memorise the common ones: formic acid (= methanoic acid), acetic acid (= ethanoic acid), formaldehyde (= methanal), acetone (= propan-2-one), isopropyl alcohol (= propan-2-ol), and the "iso-/neo-" skeletons such as isobutane and neopentane. JEE may quote either system, so recognise both.

### Isomerism — same formula, different molecule

Two big branches:

**(A) Structural (constitutional) isomers** — differ in *connectivity*:

- **Chain:** different carbon skeleton — butane vs isobutane ($\text{C}_4\text{H}_{10}$).
- **Position:** functional group / multiple bond in a different place — propan-1-ol vs propan-2-ol.
- **Functional group:** different functional group entirely — ethanol ($\text{C}_2\text{H}_6\text{O}$) vs dimethyl ether.
- **Metamerism:** different alkyl groups on either side of a divalent atom — diethyl ether vs methyl propyl ether.
- **Tautomerism:** rapidly interconverting position isomers differing in proton location, e.g. keto–enol: $\text{CH}_3\text{COCH}_3 \rightleftharpoons \text{CH}_3\text{C(OH)=CH}_2$.

**(B) Stereoisomers** — same connectivity, different *spatial arrangement*:

- **Geometrical (cis–trans):** restricted rotation about a $\text{C=C}$ (or a ring) freezes substituents on the same side (*cis*) or opposite sides (*trans*); the modern E/Z system ranks by [[chem-04-bonding]]-style priorities.
- **Optical:** non-superimposable mirror images (**enantiomers**) arising from a **chiral** centre — a carbon with four *different* groups. (Full treatment is a stereochemistry topic; here, recognise the source.)

When a molecule has **two** chiral centres, three relationships become possible, and JEE expects all three (up to two asymmetric centres):

- **Enantiomers** — the *complete* mirror image: *every* chiral centre is flipped. Like your left and right hands, they can never be laid on top of each other. Enantiomers have identical physical properties except they rotate plane-polarised light in opposite directions.
- **Diastereomers** — "stereoisomers that are *not* mirror images." With two centres you get four arrangements in two mirror-image pairs; any molecule taken from one pair versus the *other* pair (e.g. flipping only *one* of the two centres) is a diastereomer. Because they are not mirror images, diastereomers differ in *ordinary* physical properties too (melting point, solubility) — that is how they can be separated.
- **Meso compound** — a molecule that *contains* chiral centres yet is **achiral overall** because it has an internal mirror plane: one half is the exact mirror of the other, so the two halves' optical rotations cancel. The textbook case is tartaric acid, $\text{HOOC-CHOH-CHOH-COOH}$: the $(R,R)$ and $(S,S)$ forms are an enantiomer pair (optically active), but the $(R,S)$ form is **meso** — optically *inactive* despite having two chiral carbons. A quick test: if a molecule with chiral centres can be drawn with an internal plane of symmetry, it is meso.

### Fundamental concepts in reaction mechanisms

A reaction needs a **substrate** (the molecule under attack) and a **reagent** (the attacker). Bonds break in two ways:

- **Homolytic fission** — bond electrons split evenly, each fragment keeps one: $\text{A:B} \to \text{A}^{\bullet} + \text{B}^{\bullet}$. Produces **free radicals** (denoted by curved *single*-barbed "fish-hook" arrows). Favoured by nonpolar bonds, heat, UV light, peroxides.
- **Heterolytic fission** — one fragment grabs *both* electrons: $\text{A:B} \to \text{A}^+ + \text{:B}^-$. Produces **ions**. The more electronegative atom takes the pair.

**Curved arrows track electrons, never atoms.** A full double-barbed arrow moves an electron *pair* from tail (source: a bond or lone pair) to head (destination).

Reactive intermediates from heterolysis:

- **Carbocations** ($\text{R}_3\text{C}^+$): carbon with only 6 electrons, $sp^2$, planar, electron-*deficient* (an electrophile). **Stability:** $3^\circ > 2^\circ > 1^\circ > \text{methyl}$, because alkyl groups donate electron density (inductive + hyperconjugation). Resonance can stabilise further (allyl, benzyl cations).
- **Carbanions** ($\text{R}_3\text{C}^-$): carbon with 8 electrons + a lone pair, pyramidal $sp^3$, electron-*rich* (a nucleophile). **Stability is opposite:** $\text{methyl} > 1^\circ > 2^\circ > 3^\circ$ (electron-donating alkyls *destabilise* a centre that already has excess electrons).
- **Free radicals** ($\text{R}_3\text{C}^{\bullet}$): one unpaired electron, neutral. Stability parallels carbocations: $3^\circ > 2^\circ > 1^\circ > \text{methyl}$.

**Attacking reagents:**

- **Nucleophiles** ("nucleus-loving") are electron-*rich* and donate a pair: $\text{OH}^-, \text{CN}^-, \text{NH}_3, \text{H}_2\text{O}$, alkenes. They attack electron-poor sites.
- **Electrophiles** ("electron-loving") are electron-*poor* and accept a pair: $\text{H}^+, \text{NO}_2^+, \text{AlCl}_3$, carbocations. They attack electron-rich sites.

> Mantra: **nucleophiles bring electrons, electrophiles want them.** Every polar organic reaction is just one giving to the other.

### Electron-displacement effects — *why* electron density sits where it does

These four effects, layered on the structure, explain reactivity, acidity, basicity, and stability. They are the soul of GOC.

**1. Inductive effect ($I$)** — permanent polarisation transmitted through $\sigma$ bonds, *decreasing rapidly with distance* (negligible past ~3 bonds). It is a **permanent**, partial-charge displacement.

- $\,-I$ groups *withdraw* electrons (more electronegative than H): $\text{-NO}_2 > \text{-CN} > \text{-COOH} > \text{-F} > \text{-Cl} > \text{-Br} > \text{-I} > \text{-OR}$.
- $\,+I$ groups *donate* electrons (alkyl groups, $\text{-O}^-$, $\text{-COO}^-$).

This is why chloroacetic acid ($\text{ClCH}_2\text{COOH}$, $pK_a \approx 2.8$) is far stronger than acetic acid ($pK_a \approx 4.76$): the $-I$ chlorine pulls density away, stabilising the carboxylate anion. The deeper energetics of "more stable anion → stronger acid" live in [[chem-07-ionic-equilibrium]].

**2. Resonance / mesomeric effect ($R$ or $M$)** — when a single Lewis structure can't capture a molecule, the real structure is a **resonance hybrid** of several **canonical (contributing) structures**. The classic case: the two N–O bonds of nitromethane $\text{CH}_3\text{NO}_2$ are *equal length*, intermediate between single and double — neither canonical form alone is real.

Rules for valid canonical structures:
- Only **electrons** move (lone pairs, $\pi$ bonds); **nuclei stay put**.
- The number of paired/unpaired electrons is conserved.
- More stable contributors (more covalent bonds, complete octets, charge on the more electronegative atom) weigh more in the hybrid.

The hybrid is **more stable** than any contributor by the **resonance (stabilisation) energy** — benzene's ~152 kJ/mol of resonance energy is exactly why it resists addition and prefers substitution.

Resonance effect as a substituent property:
- $\,+R\,(+M)$: groups that *donate* a lone pair into the system — $\text{-OH}, \text{-OR}, \text{-NH}_2, \text{-NR}_2, \text{-X}$ (halogens), $\text{-O}^-$. They push electron density *in*.
- $\,-R\,(-M)$: groups that *withdraw* via $\pi$ acceptance — $\text{-NO}_2, \text{-CN}, \text{-CHO}, \text{>C=O}, \text{-COOH}, \text{-COOR}$. They pull electron density *out*.

(Resonance, being a $\pi$ effect, transmits over long conjugated distances — unlike the short-range inductive effect.)

**3. Electromeric effect ($E$)** — a **temporary**, complete transfer of a $\pi$ electron pair, happening *only in the presence of an attacking reagent*, then reverting when it leaves. $+E$: $\pi$ pair shifts toward the attacking electrophile (e.g. $\text{C=C}$ + $\text{H}^+$). It is the *instantaneous* cousin of resonance.

**4. Hyperconjugation** — delocalisation of $\sigma$ (C–H) electrons of an alkyl group into an adjacent empty $p$ orbital or $\pi$ system. Often called the **"no-bond resonance"** because a canonical form has the C–H bond *broken* into $\text{C}^- \cdots \text{H}^+ \cdots \pi$:

$$\text{H}_3\text{C-}\overset{+}{\text{C}}\text{H}_2 \;\leftrightarrow\; \text{H}^+ \;\; \text{H}_2\text{C}=\text{CH}_2 \text{ (no-bond form)}$$

The rule: **more $\alpha$-hydrogens → more hyperconjugation → more stability.** This is the deep reason the *tert*-butyl cation (9 $\alpha$-H) beats the isopropyl cation (6) beats the ethyl cation (3) beats the methyl cation (0):

$$(\text{CH}_3)_3\text{C}^+ > (\text{CH}_3)_2\text{CH}^+ > \text{CH}_3\text{CH}_2^+ > \text{CH}_3^+$$

The same effect explains why more-substituted alkenes are more stable (Zaitsev's rule in elimination) and why toluene's ring is activated.

### Types of organic reactions

Every transformation is one of four moves:

- **Substitution** — an atom/group replaces another ($\text{CH}_4 + \text{Cl}_2 \to \text{CH}_3\text{Cl} + \text{HCl}$).
- **Addition** — a $\pi$ bond opens; two groups add across it (alkene + $\text{HBr}$).
- **Elimination** — the reverse: a small molecule leaves, forming a $\pi$ bond (dehydrohalogenation).
- **Rearrangement** — atoms reshuffle within one molecule (e.g. a less stable carbocation hops a hydride to become more stable — the classic exam trap).

### Purification and quantitative analysis (techniques)

GOC also covers the lab toolkit:

- **Purification:** *sublimation* (solid → vapour directly), *crystallisation* (differential solubility), *distillation* (boiling-point difference; *fractional* for close b.p., *steam* for volatile + immiscible-with-water, *reduced-pressure* for high-b.p. liquids that decompose), *differential extraction* (solvent partition), and *chromatography* (adsorption/partition on a stationary phase — the workhorse of modern labs).
- **Detection of elements** by Lassaigne's test: fuse the compound with sodium (this converts covalently-held elements into water-soluble ionic salts), then test the fused extract — N gives Prussian blue (from $\text{Na}_4[\text{Fe(CN)}_6]$ reacting with $\text{Fe}^{3+}$), S gives a black/violet colour (sodium nitroprusside test), and halogens give silver-halide precipitates with $\text{AgNO}_3$. **Phosphorus** is detected separately: the compound is fused with an oxidising agent (sodium peroxide or fuming nitric acid) to convert P into phosphate $\text{PO}_4^{3-}$, which then gives a *canary-yellow precipitate* of ammonium phosphomolybdate with ammonium molybdate in nitric acid.
- **Estimation → empirical & molecular formula:** combust a known mass and weigh $\text{CO}_2$ (→ %C via $\tfrac{12}{44}$) and $\text{H}_2\text{O}$ (→ %H via $\tfrac{2}{18}$); Kjeldahl for N; Carius for halogens/S; **phosphorus** is estimated by oxidising the compound to phosphate, precipitating it (as $\text{Mg}_2\text{P}_2\text{O}_7$ after ignition) and weighing — the P mass follows from the formula mass of the weighed precipitate. Then mole-ratio the percentages to get the empirical formula and scale by molar mass for the molecular formula — pure [[chem-01-mole-concept]] machinery. (These calculations are explored hands-on in [[chem-33-practical-organic]].)

## Worked examples

**Example 1 — Hybridisation and bonding inventory.** In propyne $\text{CH}_3\text{-C}\equiv\text{CH}$, classify each carbon and count $\sigma$ and $\pi$ bonds.

- $\text{C}_1$ ($\text{CH}_3$): four $\sigma$ bonds → $sp^3$.
- $\text{C}_2$ and $\text{C}_3$ (the triple bond): each has $\sigma$-count $2$ → $sp$, linear.
- $\sigma$ bonds: 3 (C–H of methyl) + 1 (C1–C2) + 1 (C2–C3 $\sigma$) + 1 (C3–H) = **6 $\sigma$**.
- $\pi$ bonds: the triple bond has **2 $\pi$**.

The terminal $\equiv\text{C-H}$ (on $sp$ carbon, 50% $s$-character) is the only acidic hydrogen — it can be removed by strong base.

**Example 2 — IUPAC naming with seniority.** Name $\text{HOCH}_2\text{-CH}_2\text{-CH}_2\text{-CHO}$.

Two functional groups: $\text{-CHO}$ (aldehyde) and $\text{-OH}$ (alcohol). Aldehyde is **senior**, so it becomes the suffix "-al" and the alcohol becomes the prefix "hydroxy-". Longest chain containing the $\text{-CHO}$ = 4 carbons (butanal). Number so $\text{-CHO}$ gets locant 1: $\text{C}_1=\text{CHO}$, $\text{C}_4=\text{CH}_2\text{OH}$.

**Name: 4-hydroxybutanal.**

**Example 3 — Acid strength via inductive + resonance.** Rank the acidity: acetic acid $\text{CH}_3\text{COOH}$, formic acid $\text{HCOOH}$, trifluoroacetic acid $\text{CF}_3\text{COOH}$.

Acidity ↑ when the conjugate **carboxylate is more stabilised** (electron-withdrawal helps). $\text{CF}_3$ has three strongly $-I$ fluorines pulling density off the $\text{-COO}^-$ → most stabilised → strongest acid. $\text{CH}_3$ is $+I$, donating density *into* the anion → least stabilised → weakest. Formic acid has only H (no donating alkyl), so it sits between.

$$\text{CF}_3\text{COOH} \;>\; \text{HCOOH} \;>\; \text{CH}_3\text{COOH}$$

($pK_a \approx 0.23,\;3.75,\;4.76$ respectively — the prediction matches.) The thermodynamic backbone of "stable anion = strong acid" is [[chem-07-ionic-equilibrium]].

**Example 4 — Carbocation stability and rearrangement.** When 2-chloro-3-methylbutane $(\text{CH}_3)_2\text{CH-CHCl-CH}_3$ ionises, which cation forms and why does the product look "wrong"?

Loss of $\text{Cl}^-$ first gives the *secondary* carbocation at C2: $(\text{CH}_3)_2\text{CH-}\overset{+}{\text{C}}\text{H-CH}_3$ ($2^\circ$). But an adjacent C–H on C3 can shift as a **hydride** to give the *tertiary* cation $(\text{CH}_3)_2\overset{+}{\text{C}}\text{-CH}_2\text{-CH}_3$ ($3^\circ$), which is more stable (more hyperconjugation + $+I$). The reaction therefore proceeds through the rearranged $3^\circ$ cation, and the final product reflects the *new* carbon skeleton — the classic "the answer isn't where you started" trap. Stability order, always:

$$3^\circ \;>\; 2^\circ \;>\; 1^\circ \;>\; \text{methyl}.$$

## Common traps

- **Curved arrows move electrons, not atoms.** A double-barbed arrow = an electron *pair*; a single-barbed "fish hook" = *one* electron (radicals only). Drawing them backward (head→tail) is an instant zero on mechanism questions.
- **Inductive vs resonance reach.** Inductive dies within ~3 $\sigma$ bonds; resonance can travel the whole conjugated chain. Don't invoke resonance where there is no $\pi$ system / lone pair to delocalise.
- **Carbocation vs carbanion stability are opposite.** Alkyl groups stabilise cations ($3^\circ$ best) but *destabilise* carbanions ($\text{methyl/}1^\circ$ best). Memorising one order and assuming the other matches is a frequent error.
- **Forgetting carbocation rearrangement.** Always ask "can a hydride/methyl shift make a more stable cation?" before picking the product. Markovnikov additions and $\text{S}_\text{N}1$ love to rearrange.
- **Naming: senior group dictates the suffix and the numbering.** Pick the longest chain *through* the principal group, and give *it* the lowest locant — not the substituents.
- **Aromaticity ≠ just "has a ring with double bonds."** It needs a planar, cyclic, fully conjugated system with $(4n+2)$ $\pi$ electrons (Hückel). Don't call cyclooctatetraene aromatic.
- **Lowest-locant rule is "first point of difference,"** not "smallest sum." Compare locant sets term by term: $\{2,3,5\}$ beats $\{2,4,5\}$ at the second term.
- **Hyperconjugation needs $\alpha$-hydrogens.** A *tert*-butyl group attached to a $\pi$ system has *no* C–H on the attached carbon's $\alpha$ position relative to the cation in some setups — count the H's on carbons directly bonded to the cationic/$\pi$ carbon, carefully.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — Arrange these carbocations in increasing stability: methyl cation $\text{CH}_3^+$, ethyl cation $\text{CH}_3\text{CH}_2^+$, *tert*-butyl cation $(\text{CH}_3)_3\text{C}^+$.</summary>

$\text{CH}_3^+ < \text{CH}_3\text{CH}_2^+ < (\text{CH}_3)_3\text{C}^+$ (i.e. methyl < primary < tertiary).

Why: more alkyl groups → more $+I$ electron donation and more $\alpha$-hydrogens for hyperconjugation, both of which feed electron density into the electron-deficient carbon. The *tert*-butyl cation has 9 $\alpha$-H; methyl has 0.

</details>

<details class="check"><summary>Checkpoint 2 — Give the IUPAC name of $\text{CH}_3\text{-CH(Cl)-CH}_2\text{-CH}_2\text{-COOH}$.</summary>

**4-chloropentanoic acid.**

Why: $\text{-COOH}$ is the senior group → suffix "-oic acid" and it must get locant 1, so number from the carboxyl end. Longest chain = 5 carbons (pentanoic acid). The chlorine sits on C4, giving the prefix "4-chloro."

</details>

<details class="check"><summary>Checkpoint 3 — Phenol ($\text{C}_6\text{H}_5\text{OH}$) is far more acidic than ethanol ($\text{CH}_3\text{CH}_2\text{OH}$). Which electron-displacement effect explains this, and how?</summary>

**Resonance (the $-R$/delocalisation of the phenoxide anion).**

Why: when phenol loses $\text{H}^+$, the resulting negative charge on oxygen is delocalised into the benzene ring across several canonical structures, spreading and stabilising it. Ethoxide has no such delocalisation (only a localised charge on one oxygen), so it is far less stable. A more stable conjugate base means a stronger acid — see [[chem-07-ionic-equilibrium]].

</details>

# Polymers

> The plastic bottle in your hand, the nylon of your backpack, the rubber in your shoe sole, the DNA in your cells and the cotton in your shirt are all the *same trick* played at giant scale: tiny molecules clasping hands into chains thousands of links long — that single idea, repeated, is **polymer chemistry**.

**Prerequisites:** [[chem-25-hydrocarbons]]

## The big idea

A **polymer** (Greek *poly* = many, *meros* = parts) is a huge molecule — a **macromolecule** — built by stitching together many small repeating units. Each small starting molecule is a **monomer**; the chemical act of joining them is **polymerisation**; the repeating fragment you see in the chain is the **repeat unit**.

Picture a paperclip chain. One paperclip is a monomer. Link a thousand and you get a long chain whose properties (it drapes, it's strong, it tangles) come not from the single clip but from the *length and shape of the chain*. That is the whole subject: **the same atoms, behaving completely differently once they are chained.**

$$n\,(\text{monomer}) \;\xrightarrow{\;\text{polymerisation}\;}\; -\!\big[\text{repeat unit}\big]_n\!-$$

The subscript $n$ is the **degree of polymerisation** — how many monomer units are in the chain. It's typically hundreds to many thousands, which is why polymers have enormous molar masses.

Almost every polymer you'll meet for JEE is just a variation on **how** the monomers join (two big mechanisms) and **what** the monomer is. Get those two axes straight and the chapter is mostly memory with understanding.

## Build-up

### Repeat unit, degree of polymerisation, molar mass

If the repeat unit has molar mass $M_0$ and there are $n$ of them, the polymer's molar mass is

$$M = n \cdot M_0$$

and $n$ is the degree of polymerisation. Real polymer samples aren't all one length — they're a *mixture* of chains, so polymers have an **average** molar mass, not a single sharp value. (This is why a polymer "melts over a range" rather than at one fixed point.) Knowing $M_0$ lets you compute $n$ from a given $M$ — a standard numerical (see Worked Example 1).

### Classifying polymers — four useful axes

**1. By source.**
- **Natural** — made by living systems: cellulose, starch, proteins, natural rubber, nucleic acids ([[chem-30-biomolecules]] is the chapter where these starring molecules live).
- **Synthetic** — man-made: polythene, PVC, nylon, Bakelite, Teflon.
- **Semi-synthetic** — a natural polymer chemically modified: cellulose acetate (rayon), vulcanised rubber.

**2. By structure.**
- **Linear** — straight long chains pack closely (high density, high tensile strength). E.g. high-density polythene (HDPE), PVC, nylon.
- **Branched** — chains with side branches pack poorly (lower density, more flexible). E.g. low-density polythene (LDPE), glycogen.
- **Cross-linked / network** — chains joined by strong covalent bridges into a 3-D net (hard, rigid, brittle, infusible). E.g. Bakelite, vulcanised rubber, melamine.

**3. By molecular forces** (this controls *mechanical behaviour*):
- **Elastomers** — weak forces, coiled chains with a few cross-links; stretch and snap back like a spring. E.g. natural rubber, Buna-S.
- **Fibres** — strong intermolecular forces (often **H-bonding**) + close packing → high tensile strength, thread-like. E.g. nylon-6,6, polyester, cellulose.
- **Thermoplastics** — intermediate forces; soften on heating, harden on cooling, *remouldable* repeatedly. E.g. polythene, PVC, polystyrene.
- **Thermosetting** — heavily cross-linked on heating into an infusible 3-D network; **cannot be remoulded**. E.g. Bakelite, urea–formaldehyde.

Order of intermolecular force strength to memorise:
$$\text{elastomers} < \text{plastics} < \text{fibres}$$

**4. By mode of polymerisation** — the two great mechanisms below.

### Mechanism 1 — Addition (chain-growth) polymerisation

Monomers with a **C=C double bond** add to each other, the $\pi$-bond opening up so the units link with **no atoms lost** — the polymer has *exactly* the same empirical formula as the monomer. (The C=C reactivity here is the same alkene reactivity from [[chem-25-hydrocarbons]].)

The classic example is ethene $\to$ polythene:

$$n\;\text{CH}_2\!=\!\text{CH}_2 \;\xrightarrow{\;\Delta,\,p,\,\text{cat}\;}\; -\!\big[\text{CH}_2\!-\!\text{CH}_2\big]_n\!-$$

**Free-radical mechanism** (the JEE-favourite; same initiation/propagation/termination skeleton as radical halogenation of alkanes):

- **Initiation:** a peroxide initiator, e.g. benzoyl peroxide, splits into radicals $\text{R}^{\bullet}$, which add to a monomer:
$$\text{R}^{\bullet} + \text{CH}_2\!=\!\text{CH}_2 \to \text{R}\!-\!\text{CH}_2\!-\!\dot{\text{C}}\text{H}_2$$
- **Propagation:** the new radical attacks another monomer, again and again, growing the chain.
- **Termination:** two radical chain-ends couple, ending growth.

Important sub-distinction:
- **Homopolymer** — one kind of monomer ($A\!-\!A\!-\!A\!-\!A$): polythene, PVC, Teflon.
- **Copolymer** — two or more monomers in the same chain ($A\!-\!B\!-\!A\!-\!B$): Buna-S (butadiene + styrene), Buna-N, nylon-6,6 (by condensation).

**Polythene — two grades (a favourite "why?" question):**
- **LDPE**: ethene under *high* pressure (1000–2000 atm) by a free-radical path → **branched** chains → poor packing → low density, flexible (squeeze bottles, films, insulation).
- **HDPE**: ethene at *low* pressure with a **Ziegler–Natta catalyst** ($\text{TiCl}_4 + \text{Al}(\text{C}_2\text{H}_5)_3$) → **linear** chains → tight packing → high density, tough, rigid (buckets, pipes).

**Key addition polymers (memorise monomer → polymer → use):**

| Polymer | Monomer | Use |
|---|---|---|
| Polythene | ethene $\text{CH}_2\!=\!\text{CH}_2$ | bags, bottles, insulation |
| Polypropene | propene $\text{CH}_2\!=\!\text{CH}\text{CH}_3$ | ropes, packaging |
| Polystyrene | styrene $\text{C}_6\text{H}_5\text{CH}\!=\!\text{CH}_2$ | cups, packaging, insulation |
| **PVC** | vinyl chloride $\text{CH}_2\!=\!\text{CHCl}$ | pipes, raincoats, cable jackets |
| **Teflon** (PTFE) | tetrafluoroethene $\text{CF}_2\!=\!\text{CF}_2$ | non-stick coatings, gaskets |
| Polyacrylonitrile (PAN) | acrylonitrile $\text{CH}_2\!=\!\text{CHCN}$ | acrylic "wool", Orlon |

Teflon's repeat unit $-[\text{CF}_2\!-\!\text{CF}_2]_n-$: the strong C–F bonds and the fluorine sheath make it chemically inert and slippery — that's why it resists heat and acids.

### Mechanism 2 — Condensation (step-growth) polymerisation

Here monomers each carry **two functional groups** (di-functional: two $-\text{OH}$, two $-\text{COOH}$, two $-\text{NH}_2$, etc.). They join by ordinary functional-group reactions (esterification, amide formation) and **eliminate a small molecule** each time — usually $\text{H}_2\text{O}$ (sometimes $\text{HCl}$, $\text{CH}_3\text{OH}$). Because a tiny molecule leaves, the repeat unit is **lighter than the sum of the monomers**.

The chemistry is just amide/ester formation ([[chem-28-aldehydes-ketones-acids]], [[chem-29-amines]]) repeated endlessly. Each step can join any two ends, so chains grow in steps and high molar mass appears only late in the reaction.

**Polyamides (the $-\text{CONH}-$ link, i.e. fibres held by H-bonds):**

- **Nylon-6,6** — hexamethylenediamine $\text{H}_2\text{N}(\text{CH}_2)_6\text{NH}_2$ + adipic acid $\text{HOOC}(\text{CH}_2)_4\text{COOH}$, losing water:
$$n\,\text{H}_2\text{N}(\text{CH}_2)_6\text{NH}_2 + n\,\text{HOOC}(\text{CH}_2)_4\text{COOH} \to -\!\big[\text{NH}(\text{CH}_2)_6\text{NH}\text{CO}(\text{CH}_2)_4\text{CO}\big]_n\!- + 2n\,\text{H}_2\text{O}$$
The "6,6" = 6 carbons in the amine, 6 in the acid. Use: ropes, tyre cords, fabrics.
- **Nylon-6** — a *single* monomer, **caprolactam** (a 7-membered cyclic amide), opens and self-condenses. Note: one monomer, still a condensation-type polyamide.

**Polyesters (the $-\text{COO}-$ link):**

- **Terylene / Dacron (PET)** — ethylene glycol $\text{HOCH}_2\text{CH}_2\text{OH}$ + terephthalic acid (benzene-1,4-dicarboxylic acid):
$$n\,\text{HO}(\text{CH}_2)_2\text{OH} + n\,\text{HOOC}\!-\!\text{C}_6\text{H}_4\!-\!\text{COOH} \to \text{polyester} + 2n\,\text{H}_2\text{O}$$
Use: fabrics, the familiar PET drink bottle.

**Phenol–formaldehyde resins → Bakelite (the network thermoset):**

Phenol + formaldehyde, acid/base catalysed, first give *novolac* (linear); heating with excess formaldehyde **cross-links** into the hard 3-D network **Bakelite** — infusible, the archetypal thermosetting plastic (electrical switches, handles). **Melamine–formaldehyde** (unbreakable crockery) and **urea–formaldehyde** (adhesives) are cousins.

### The two mechanisms, contrasted (a near-guaranteed question)

| Feature | Addition (chain-growth) | Condensation (step-growth) |
|---|---|---|
| Monomer | unsaturated (C=C) | di-functional (2 groups) |
| Small molecule lost? | **No** | **Yes** ($\text{H}_2\text{O}$, etc.) |
| Repeat-unit formula vs monomer | same | lighter (lost molecule) |
| Growth | fast, chain | stepwise, slow |
| Examples | polythene, PVC, Teflon | nylon, Terylene, Bakelite |

### Rubber — natural and synthetic

**Natural rubber** is a natural addition polymer of **isoprene** (2-methyl-1,3-butadiene), all *cis* configuration:
$$-\big[\text{CH}_2\!-\!\text{C}(\text{CH}_3)\!=\!\text{CH}\!-\!\text{CH}_2\big]_n-$$
The coiled, weakly-attracting chains make it an **elastomer**. But raw rubber is soft, sticky when hot and brittle when cold.

**Vulcanisation** fixes this: heating rubber with **sulphur** (and an accelerator) creates **sulphur cross-links** between chains. These bridges stop chains sliding permanently, so the rubber becomes stronger, harder, more elastic over a wider temperature range and abrasion-resistant. (More S → harder rubber; ~5% S gives tyre rubber, ~30% gives hard ebonite.) Vulcanised rubber is a **semi-synthetic, cross-linked elastomer**.

**Synthetic rubbers** are addition copolymers of 1,3-dienes:
- **Neoprene** — chloroprene (2-chloro-1,3-butadiene); oil/heat resistant (conveyor belts, hoses).
- **Buna-N** — **bu**tadiene + acrylo**n**itrile; oil-resistant.
- **Buna-S** (SBR) — **bu**tadiene + **s**tyrene; tyres.

(The "Bu-Na" name: **Bu**tadiene polymerised over **Na**trium = sodium.)

### Natural polymers worth naming

- **Cellulose** — a *linear* condensation polymer of $\beta$-D-glucose (joined by $\beta$-1,4 glycosidic links); the structural fibre of plants (cotton, paper, wood). Treating it gives **rayon** (regenerated cellulose) and **cellulose acetate** — semi-synthetic fibres.
- **Starch / glycogen** — polymers of $\alpha$-glucose (energy storage).
- **Proteins** — polyamides of $\alpha$-amino acids (nature's nylon).
- **Nucleic acids (DNA/RNA)** — polymers of nucleotides.
The glucose/amino-acid chemistry behind these lives in [[chem-30-biomolecules]].

### Molecules of the future — biodegradable polymers

Ordinary plastics persist for centuries — an environmental burden ([[chem-23-environmental]]). **Biodegradable polymers** are designed to be broken down by microbes/enzymes:
- **PHBV** — poly($\beta$-hydroxybutyrate-*co*-$\beta$-hydroxyvalerate): copolymer of 3-hydroxybutanoic and 3-hydroxypentanoic acids; used in packaging and controlled drug release.
- **Nylon-2–nylon-6** (PA 2-nylon 6) — an alternating copolymer of glycine and aminocaproic acid, biodegradable.
- **PLA** (polylactic acid) and **PGA** (polyglycolic acid) — dissolvable surgical sutures.

Their secret: they contain **ester/amide linkages that hydrolyse**, so enzymes and water can cut the chain back into small molecules.

## Worked examples

**Example 1 — degree of polymerisation.** A sample of polythene $-[\text{CH}_2\text{CH}_2]_n-$ has average molar mass $42{,}000\ \text{g mol}^{-1}$. Find $n$.

The repeat unit is $\text{CH}_2\text{CH}_2 = \text{C}_2\text{H}_4$, so $M_0 = 2(12) + 4(1) = 28\ \text{g mol}^{-1}$.
$$n = \frac{M}{M_0} = \frac{42{,}000}{28} = 1500.$$
So each chain averages **1500** ethene units.

**Example 2 — classify and explain.** Why is Bakelite a thermosetting plastic that cannot be remoulded, while polythene is a thermoplastic that can?

Bakelite is formed by cross-linking phenol and formaldehyde into a rigid **3-D covalent network**. To remould you'd have to *break covalent bonds*, which only decomposes it — hence infusible and not remouldable. Polythene chains are held only by **weak van der Waals forces** with no cross-links; gentle heating overcomes those forces so the chains slide and reflow, letting it be melted and reshaped repeatedly.

**Example 3 — addition vs condensation with mass accounting.** Identify the type and the small molecule lost when nylon-6,6 forms, and contrast with Teflon.

Nylon-6,6 forms from a **diamine + dicarboxylic acid**; each new $-\text{CONH}-$ amide link expels one $\text{H}_2\text{O}$ → **condensation (step-growth)**; overall $2n$ water molecules leave for $n$ repeat units. Teflon forms from $\text{CF}_2\!=\!\text{CF}_2$ by opening the C=C with **no atoms lost** → **addition (chain-growth)**; its repeat unit $\text{C}_2\text{F}_4$ has the *same* formula as the monomer. The "did a small molecule leave?" test cleanly separates the two mechanisms.

**Example 4 — JEE-style identification.** Name the monomer(s) of each: (a) Buna-S, (b) Neoprene, (c) nylon-6, (d) PAN/Orlon.

(a) Buna-S (SBR): **1,3-butadiene + styrene** (copolymer, elastomer for tyres).
(b) Neoprene: **chloroprene** (2-chloro-1,3-butadiene), a homopolymer elastomer.
(c) Nylon-6: a **single** monomer, **caprolactam** (7-membered cyclic amide) — note it's a single-monomer condensation polyamide, the classic trap.
(d) PAN/Orlon: **acrylonitrile** $\text{CH}_2\!=\!\text{CHCN}$, an addition homopolymer used as synthetic wool.

## Common traps

- **"Condensation always needs two different monomers."** False. Nylon-6 (caprolactam) and PHB use a **single** difunctional monomer. The defining feature is loss of a small molecule, not the monomer count.
- **Copolymer ≠ condensation polymer.** Buna-S is an *addition* copolymer; nylon-6,6 is a *condensation* copolymer. "Copolymer" is about *number of monomer types*; "addition/condensation" is about *mechanism*. Independent axes.
- **LDPE vs HDPE conditions reversed.** LDPE = **high** pressure + radical → branched, low density. HDPE = **low** pressure + Ziegler–Natta → linear, high density. The names are about *density*, the conditions are the opposite of what they sound like.
- **Forgetting vulcanisation uses sulphur**, not heat alone, and that it *cross-links* (so it makes rubber harder/stronger, not softer).
- **Thermoplastic vs thermosetting confusion.** Thermoplastics (no cross-links) **can** be remoulded; thermosets (heavily cross-linked, e.g. Bakelite, melamine) **cannot**. Cross-linking is the deciding word.
- **Teflon's monomer is tetrafluoroethene** ($\text{CF}_2\!=\!\text{CF}_2$), not "fluoroethene" or PVC's chloro analogue.
- **Nylon-6,6 vs nylon-6**: 6,6 = two six-carbon monomers (diamine + diacid); 6 = one monomer (caprolactam). Don't merge them.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — A polymer forms from a single difunctional monomer and releases water as it grows. Addition or condensation? Name a real example.</summary>

**Condensation.** Releasing a small molecule is the signature of condensation (step-growth) polymerisation; a single monomer is fine. Example: **nylon-6** from caprolactam (or PHB from 3-hydroxybutanoic acid).

</details>

<details class="check"><summary>Checkpoint 2 — Why does HDPE pack more tightly and feel more rigid than LDPE, even though both are just polythene?</summary>

HDPE is made at low pressure with a **Ziegler–Natta catalyst**, giving **linear, unbranched** chains that stack closely → high density, high crystallinity, rigidity. LDPE is made at high pressure by free radicals, giving **branched** chains that pack loosely → lower density and flexibility. Same monomer, different chain *architecture*.

</details>

<details class="check"><summary>Checkpoint 3 — Tetrafluoroethene $\text{CF}_2\!=\!\text{CF}_2$ polymerises to Teflon with molar mass $1.0\times10^{5}\ \text{g mol}^{-1}$. What is the degree of polymerisation?</summary>

Repeat unit $\text{C}_2\text{F}_4$: $M_0 = 2(12) + 4(19) = 24 + 76 = 100\ \text{g mol}^{-1}$. So $n = \dfrac{1.0\times10^{5}}{100} = 1000$. Addition polymerisation loses no atoms, so the repeat-unit mass equals the monomer mass — that's why this clean division works.

</details>

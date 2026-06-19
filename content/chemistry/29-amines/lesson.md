# Amines

> The "fishy" smell of stale fish, the rush of adrenaline before an exam, the nicotine in a cigarette, half the drugs in a pharmacy, and the brilliant red and yellow azo dyes in your clothes — all owe their chemistry to one tiny structural unit: a nitrogen atom with a lone pair, hanging off a carbon skeleton.

**Prerequisites:** [[chem-28-aldehydes-ketones-acids]]

## The big idea

Take **ammonia**, $\text{NH}_3$. Now imagine peeling off its hydrogen atoms one at a time and bolting carbon groups (alkyl $\text{R}$ or aryl $\text{Ar}$) in their place. Every molecule you make this way is an **amine**. That's the whole definition: *amines are ammonia's organic cousins.*

$$\text{NH}_3 \;\to\; \text{R–NH}_2 \;\to\; \text{R}_2\text{NH} \;\to\; \text{R}_3\text{N}$$

Why should you care about one swapped hydrogen? Because nitrogen keeps something precious through all of this: a **lone pair of electrons**. That lone pair is the engine of the entire chapter. Point it at a proton and the amine acts as a **base**. Point it at an electrophilic carbon and the amine acts as a **nucleophile**. Almost every reaction, every trend, every clever test in this chapter is just a different answer to the question: *"what is that lone pair doing?"*

The structure that holds the lone pair is itself worth a snapshot. The nitrogen is $sp^3$ hybridised — three bonds plus the lone pair — so an amine is **pyramidal**, just like ammonia. The lone pair sits in the fourth $sp^3$ orbital and squeezes the bond angle below the ideal $109.5°$ (it's about $108°$ in trimethylamine). Keep that pyramid and its lone pair in your mind's eye; everything follows from it.

## Build-up

### Classification — count the carbons on nitrogen

This is the single most important habit in the chapter, and it trips people up constantly. We classify amines by **how many carbon groups are attached to the nitrogen**:

- **Primary ($1°$):** one carbon on N — $\text{R–NH}_2$ (e.g. $\text{CH}_3\text{NH}_2$, methanamine).
- **Secondary ($2°$):** two carbons on N — $\text{R}_2\text{NH}$ or $\text{R–NH–R}'$.
- **Tertiary ($3°$):** three carbons on N — $\text{R}_3\text{N}$.

> **Trap to defuse now:** this is *not* the same classification as alcohols or alkyl halides! For an alcohol, "$1°/2°/3°$" counts carbons attached to the **carbon bearing the –OH**. For an amine, it counts groups attached to the **nitrogen itself**. So tert-butylamine $(\text{CH}_3)_3\text{C–NH}_2$ is a **primary** amine (one C on N) even though the carbon is tertiary. Read the nitrogen, not the carbon.

A **quaternary ammonium salt** $\text{R}_4\text{N}^+\text{X}^-$ has four groups on N and a positive charge — no lone pair left, so it's no longer basic in the usual sense. Amines with all groups the same are called *simple*; with different groups, *mixed*.

### Nomenclature — three naming systems living together

**Common names** (still everywhere in JEE): name the alkyl group(s) + "amine" as one word — methylamine, ethylmethylamine, trimethylamine. Identical groups get di/tri prefixes.

**IUPAC names:** treat $\text{–NH}_2$ as a suffix. Drop the "e" of the alkane and add **amine**: $\text{CH}_3\text{NH}_2$ is **methanamine**, $\text{CH}_3\text{CH}_2\text{NH}_2$ is **ethanamine**. If two amino groups sit on a chain, keep the "e" and use diamine: $\text{H}_2\text{N–CH}_2\text{CH}_2\text{–NH}_2$ is **ethane-1,2-diamine**.

For secondary/tertiary amines, the largest group is the parent and the others are named as **N-substituents**: $\text{CH}_3\text{NHCH}_2\text{CH}_3$ is **N-methylethanamine**; $(\text{CH}_3\text{CH}_2)_3\text{N}$ is **N,N-diethylethanamine**.

**Arylamines:** $\text{C}_6\text{H}_5\text{NH}_2$ is **aniline** (an accepted IUPAC name; formally benzenamine). Substituted anilines: $o$-toluidine = 2-methylaniline, etc.

The skeleton-naming logic here is the same carbon-counting discipline you built in [[chem-24-goc]] — get the longest chain and the locants right first, decorate afterward.

### Preparation — six routes onto nitrogen

You need all of these for JEE. Notice which give **only primary** amines (the clean ones) and which give a **mixture**.

**1. Reduction of nitro compounds.** $\text{R–NO}_2 \xrightarrow{\text{H}_2/\text{Ni or Pd or Pt}} \text{R–NH}_2$. Or metal/acid: $\text{Sn/HCl}$, $\text{Fe/HCl}$. Iron scrap + HCl is industrially preferred because the $\text{FeCl}_2$ formed hydrolyses to regenerate HCl, so only a catalytic amount is needed. The classic: nitrobenzene $\to$ aniline.

**2. Ammonolysis of alkyl halides.** A halide meets excess $\text{NH}_3$ (ethanolic, sealed tube, $373\,\text{K}$):
$$\text{R–X} \xrightarrow{\text{NH}_3} \text{R–NH}_2 \xrightarrow{\text{R–X}} \text{R}_2\text{NH} \xrightarrow{\text{R–X}} \text{R}_3\text{N} \xrightarrow{\text{R–X}} \text{R}_4\text{N}^+\text{X}^-$$
This is a [[chem-26-haloalkanes-haloarenes]] $\text{S}_\text{N}2$ reaction — but the primary amine product is *also* a nucleophile, so it keeps reacting. Result: a **messy mixture** of $1°, 2°, 3°$ amines and the quaternary salt. Use a **large excess of ammonia** to push toward the $1°$ amine. Reactivity order of the halide: $\text{RI} > \text{RBr} > \text{RCl}$.

**3. Reduction of nitriles.** $\text{R–C}{\equiv}\text{N} \xrightarrow{\text{LiAlH}_4 \text{ or } \text{H}_2/\text{Ni}} \text{R–CH}_2\text{–NH}_2$. This **adds one carbon** to your chain — the "ascent of the amine series." You can make the nitrile from a halide via $\text{KCN}$, so $\text{R–X} \to \text{R–CN} \to \text{R–CH}_2\text{NH}_2$ is a standard "one-up" conversion.

**4. Reduction of amides.** $\text{R–CONH}_2 \xrightarrow{\text{LiAlH}_4} \text{R–CH}_2\text{–NH}_2$. Same carbon count (the C=O carbon becomes a $\text{CH}_2$). Contrast this carefully with route 6 below.

**5. Gabriel phthalimide synthesis.** The cleanest way to make a **pure primary** amine. Phthalimide $\to$ (KOH) potassium phthalimide $\to$ (R–X, $\text{S}_\text{N}2$) N-alkyl phthalimide $\to$ (alkaline hydrolysis) the primary amine + phthalate. No $2°/3°$ contamination because once the nitrogen is alkylated it can't react again. **Crucial limitation:** it fails for **aromatic primary amines** — aryl halides don't do $\text{S}_\text{N}2$ with the phthalimide anion, so you can't make aniline this way.

**6. Hoffmann bromamide degradation.** An amide is treated with $\text{Br}_2$ + $\text{NaOH}$ (or KOH):
$$\text{R–CONH}_2 \xrightarrow{\text{Br}_2,\,\text{NaOH}} \text{R–NH}_2 + \text{Na}_2\text{CO}_3$$
The alkyl/aryl group **migrates from the carbonyl carbon to nitrogen**, and the carbonyl carbon leaves as carbonate. So the amine has **one carbon less** than the amide. This is your go-to "step down" tool.

> **The carbon-count cheat sheet** — memorise the direction:
> - Nitrile reduction: **+1 carbon** (up).
> - Amide reduction (LiAlH₄): **same** carbons.
> - Hoffmann bromamide: **−1 carbon** (down).
> Knowing which way each goes solves half the "convert A into B" exam problems instantly.

### Physical properties — it's all hydrogen bonding

Lower amines are **gases with a fishy odour**; $1°$ amines with $\ge 3$ carbons are liquids; bigger ones are solids. Aniline is colourless but darkens on storage (air oxidation).

**Solubility:** lower amines dissolve in water because N–H and the N lone pair both **hydrogen-bond** with water. Solubility falls as the hydrophobic alkyl chain grows. Amines are less polar than alcohols (N is less electronegative than O), so their H-bonds are weaker.

**Boiling points** — this is a guaranteed exam trend. Among **isomeric** amines:
$$\text{primary} > \text{secondary} > \text{tertiary}$$
because a $1°$ amine has **two** N–H bonds to hydrogen-bond with, a $2°$ amine has one, and a $3°$ amine has **none** (no N–H at all, so no intermolecular H-bonding). And comparing across families of similar molar mass: **alcohol > amine > alkane** (O–H bonds beat N–H bonds beat nothing). The same H-bonding logic you met in [[chem-27-alcohols-phenols-ethers]] is doing all the work.

### Basic character — the lone pair as a proton magnet

An amine grabs a proton using its lone pair:
$$\text{R–NH}_2 + \text{H}_2\text{O} \rightleftharpoons \text{R–NH}_3^+ + \text{OH}^- , \qquad K_b = \frac{[\text{R–NH}_3^+][\text{OH}^-]}{[\text{R–NH}_2]}, \qquad pK_b = -\log K_b$$
**Bigger $K_b$ = smaller $pK_b$ = stronger base.** This is the same $K$-and-$pK$ machinery from [[chem-07-ionic-equilibrium]]. The guiding principle: *the more stable the cation $\text{R–NH}_3^+$ is relative to the amine, the stronger the base.* Three effects compete to decide stability.

**(a) Aliphatic amines vs ammonia.** Alkyl groups are electron-releasing ($+I$). They push electron density onto N — making the lone pair more available — and they **disperse the positive charge** of the cation, stabilising it. So **alkylamines are stronger bases than $\text{NH}_3$** ($pK_b \approx 3$–$4.2$ vs $4.75$ for ammonia).

**(b) The aqueous-phase twist (solvation + sterics).** In the **gas phase**, where only $+I$ matters, basicity rises cleanly: $3° > 2° > 1° > \text{NH}_3$. But in **water** a second effect kicks in — **solvation**. The cation is stabilised by water hydrogen-bonding to its N–H bonds, and a $1°$ cation $\text{RNH}_3^+$ has three N–H bonds to solvate while a $3°$ cation $\text{R}_3\text{NH}^+$ has only one. More N–H = more solvation = more stable cation. Plus, three bulky groups create **steric hindrance**. These oppose $+I$, so the aqueous order is irregular:
$$\text{For methyl: } (\text{CH}_3)_2\text{NH} > \text{CH}_3\text{NH}_2 > (\text{CH}_3)_3\text{N} > \text{NH}_3$$
$$\text{For ethyl: } (\text{C}_2\text{H}_5)_2\text{NH} > (\text{C}_2\text{H}_5)_3\text{N} > \text{C}_2\text{H}_5\text{NH}_2 > \text{NH}_3$$
Notice the $2°$ amine wins in both — it's the sweet spot balancing $+I$, solvation, and sterics. **Memorise these two orders verbatim**; they're a recurring PYQ.

**(c) Arylamines are weak bases.** Aniline's $pK_b$ is $\approx 9.38$ — *much* weaker than ammonia. Why? The nitrogen lone pair is in **conjugation with the benzene ring** (aniline is a resonance hybrid of five structures, with the lone pair delocalised into the ring). A delocalised lone pair is less available to grab a proton. Also, the anilinium ion has only two (Kekulé) resonance structures, so protonation *destroys* the extra stabilisation. Resonance loss on protonation = weak base. This is the same lone-pair-into-ring delocalisation you saw making phenol acidic in [[chem-27-alcohols-phenols-ethers]] — here it makes aniline a feeble base.

**Substituent effects on arylamines:** electron-**releasing** groups ($\text{–OCH}_3$, $\text{–CH}_3$, especially at p-) **increase** basicity; electron-**withdrawing** groups ($\text{–NO}_2$, $\text{–SO}_3\text{H}$, $\text{–COOH}$, $\text{–X}$) **decrease** it. So $p$-toluidine $>$ aniline $>$ $p$-nitroaniline.

A handy all-purpose ordering you can almost always reproduce:
$$(\text{C}_2\text{H}_5)_2\text{NH} > \text{C}_2\text{H}_5\text{NH}_2 > \text{NH}_3 > \text{C}_6\text{H}_5\text{NH}_2$$

### Chemical reactions — the lone pair goes to work

**1. Salt formation (basicity in action).** $\text{R–NH}_2 + \text{HCl} \to \text{R–NH}_3^+\text{Cl}^-$. The salt is **water-soluble but ether-insoluble**, and $\text{NaOH}$ regenerates the free amine. This is the basis for **separating amines from non-basic organics** — extract into acid, then liberate with base.

**2. Alkylation.** With R–X, exactly the ammonolysis cascade above — gives a mixture up to the quaternary salt.

**3. Acylation.** $1°$ and $2°$ amines react with **acid chlorides / anhydrides** (an N–H is replaced by an acyl group) to give **amides** — a nucleophilic acyl substitution straight out of [[chem-28-aldehydes-ketones-acids]]:
$$\text{R–NH}_2 + \text{CH}_3\text{COCl} \to \text{R–NHCOCH}_3 + \text{HCl}$$
Run it in **pyridine**, a base stronger than the amine, to mop up HCl and drive it forward. With benzoyl chloride $\text{C}_6\text{H}_5\text{COCl}$ it's called **benzoylation** (Schotten–Baumann). $3°$ amines have no N–H, so they **cannot** be acylated.

**4. Carbylamine reaction (isocyanide test).** $1°$ amines **only** (aliphatic or aromatic) + $\text{CHCl}_3$ + alcoholic KOH give foul-smelling **isocyanides (carbylamines)**:
$$\text{R–NH}_2 + \text{CHCl}_3 + 3\,\text{KOH} \to \text{R–NC} + 3\,\text{KCl} + 3\,\text{H}_2\text{O}$$
$2°$ and $3°$ amines give no reaction. A foul smell = a positive **test for a primary amine**.

**5. Reaction with nitrous acid** ($\text{HNO}_2$, made *in situ* from $\text{NaNO}_2 + $ mineral acid). All three classes behave differently — this is a favourite discriminating test:
- **$1°$ aliphatic:** forms an unstable diazonium salt that decomposes, **liberating $\text{N}_2$ gas quantitatively** (gives alcohols). Brisk bubbling of $\text{N}_2$ is the tell.
- **$1°$ aromatic:** at $273$–$278\,\text{K}$ forms a **stable aryldiazonium salt** (see Part II).
- $2°$ amines give yellow N-nitrosamines; $3°$ amines react differently again.

**6. Hinsberg test (arylsulfonyl chloride).** $\text{C}_6\text{H}_5\text{SO}_2\text{Cl}$ (**benzenesulfonyl chloride**, Hinsberg's reagent) distinguishes all three:
- **$1°$ amine** → N-substituted sulfonamide with an **acidic N–H** (the $\text{–SO}_2\text{–}$ withdraws electrons) → **soluble in alkali (KOH)**.
- **$2°$ amine** → sulfonamide with **no N–H** → **insoluble in alkali**.
- **$3°$ amine** → **no reaction** (no N–H to react).
Soluble / insoluble / no-reaction $\Rightarrow$ primary / secondary / tertiary. (Today $p$-toluenesulfonyl chloride is often used instead.)

**7. Electrophilic substitution on aniline.** The $\text{–NH}_2$ lone pair feeds the ring, making aniline **strongly activated, o-/p-directing**.
- **Bromination:** aniline + bromine **water** at room temperature instantly gives **2,4,6-tribromoaniline** (white precipitate). The ring is *too* reactive to stop at mono-substitution.
- **Controlling it — protect the nitrogen:** acetylate first ($\text{–NH}_2 \to \text{–NHCOCH}_3$, **acetanilide**). The nitrogen lone pair is now tied up with the carbonyl oxygen, so it's a milder activator — substitution stops cleanly at **para**, then hydrolyse back to the amine. This is the workhorse trick: **acetylate → substitute → hydrolyse.**
- **Nitration:** direct nitration is messy (oxidation + protonation). In strong acid, aniline becomes **anilinium ion ($\text{–NH}_3^+$)** which is **meta-directing**, so you get a substantial $m$-nitro product. Protecting via acetylation gives clean $p$-nitroaniline.
- **Sulfonation:** with conc. $\text{H}_2\text{SO}_4$, heating at $453$–$473\,\text{K}$ gives **sulfanilic acid** ($p$-aminobenzenesulfonic acid), which exists as a **zwitterion**.
- **No Friedel–Crafts:** aniline + the Lewis acid $\text{AlCl}_3$ forms a salt; the nitrogen acquires a $+$ charge and becomes strongly **deactivating**, so Friedel–Crafts fails entirely.

### Diazonium salts — the aromatic Swiss Army knife

Diazotise a primary aromatic amine and you unlock a whole synthetic toolkit. **Benzenediazonium chloride**:
$$\text{C}_6\text{H}_5\text{NH}_2 + \text{NaNO}_2 + 2\text{HCl} \xrightarrow{273-278\,\text{K}} \text{C}_6\text{H}_5\text{N}_2^+\text{Cl}^- + \text{NaCl} + 2\text{H}_2\text{O}$$
The $\text{–N}_2^+$ group is the **diazonium group**; the process is **diazotisation**. Arenediazonium salts are stabilised by resonance with the ring (the reason aryl diazonium salts are far more stable than aliphatic ones, which spit out $\text{N}_2$ instantly). Still, keep them cold ($273$–$278\,\text{K}$) and use immediately. The magic: **$\text{N}_2$ is a superb leaving group**, so $\text{–N}_2^+$ can be swapped for almost anything on the ring.

**A. Reactions that displace nitrogen (lose $\text{N}_2$):**
- **Sandmeyer:** $\text{–Cl}$, $\text{–Br}$, $\text{–CN}$ via $\text{CuCl}/\text{CuBr}/\text{CuCN}$.
- **Gattermann:** $\text{–Cl}$, $\text{–Br}$ via Cu powder + HX (lower yield than Sandmeyer).
- **Iodide:** just warm with **KI** → iodobenzene (no Cu needed).
- **Fluoride (Balz–Schiemann):** + $\text{HBF}_4$ → diazonium fluoroborate, then **heat** → aryl fluoride.
- **$\text{–H}$ (reductive removal):** $\text{H}_3\text{PO}_2$ (hypophosphorous acid) or ethanol → arene. Use this to **remove an amino group** after it's served as a directing handle.
- **$\text{–OH}$:** warm the aqueous salt to $\ge 283\,\text{K}$ → **phenol**.
- **$\text{–NO}_2$:** diazonium fluoroborate + $\text{NaNO}_2/\text{Cu}$ → nitro arene.

These let you make compounds **direct halogenation can't**: aryl fluorides, aryl iodides, and aryl cyanides (you can't displace Cl in chlorobenzene with $\text{CN}^-$, but the diazonium route does it easily — relevant to [[chem-26-haloalkanes-haloarenes]]).

**B. Reactions that retain nitrogen — azo coupling.** A diazonium salt is a **weak electrophile**, so it only attacks **highly activated** rings (phenols, amines), and at the **para** position:
$$\text{C}_6\text{H}_5\text{N}_2^+\text{Cl}^- + \text{C}_6\text{H}_5\text{OH} \to p\text{-}\text{HO–C}_6\text{H}_4\text{–N=N–C}_6\text{H}_5 \text{ (p-hydroxyazobenzene)}$$
With aniline you get $p$-aminoazobenzene. The extended $\text{–N=N–}$ conjugation across two rings absorbs visible light, so these **azo compounds are coloured — they're the basis of azo dyes** (couple under mildly alkaline conditions with phenols, mildly acidic with amines).

## Worked examples

**Example 1 — classify and name.** Classify $\text{CH}_3\text{NHCH}(\text{CH}_3)_2$ and give its IUPAC name.

Count carbons on N: two (a methyl and an isopropyl). So it's a **secondary** amine. Parent chain = the larger group, propane with the N on C-2 → propan-2-amine; the methyl on nitrogen is the N-substituent. IUPAC name: **N-methylpropan-2-amine**.

**Example 2 — basic-strength ordering.** Arrange in decreasing basic strength (aqueous): $\text{C}_6\text{H}_5\text{NH}_2,\ \text{C}_2\text{H}_5\text{NH}_2,\ (\text{C}_2\text{H}_5)_2\text{NH},\ \text{NH}_3$.

Aniline's lone pair is delocalised into the ring → **weakest**. Among the aliphatics, $+I$ + solvation favours the secondary amine, then primary, then ammonia. So:
$$(\text{C}_2\text{H}_5)_2\text{NH} > \text{C}_2\text{H}_5\text{NH}_2 > \text{NH}_3 > \text{C}_6\text{H}_5\text{NH}_2.$$

**Example 3 — carbon-count conversions.** Convert (a) $\text{CH}_3\text{CH}_2\text{Cl}$ into $\text{CH}_3\text{CH}_2\text{CH}_2\text{NH}_2$, and (b) $\text{CH}_3\text{CH}_2\text{CH}_2\text{NH}_2$ into $\text{CH}_3\text{CH}_2\text{NH}_2$.

(a) Target has **one more** carbon → use the nitrile route:
$$\text{CH}_3\text{CH}_2\text{Cl} \xrightarrow{\text{KCN}} \text{CH}_3\text{CH}_2\text{CN} \xrightarrow{\text{LiAlH}_4} \text{CH}_3\text{CH}_2\text{CH}_2\text{NH}_2.$$
(b) Target has **one fewer** carbon → use Hoffmann bromamide, which always strips a carbon off an **amide** (not off the amine itself). So the move is: convert the starting $3$-carbon amine $\text{CH}_3\text{CH}_2\text{CH}_2\text{NH}_2$ into the matching $3$-carbon amide **propanamide** $\text{CH}_3\text{CH}_2\text{CONH}_2$ (oxidise the amine up to propanoic acid, then make its amide), and degrade that:
$$\text{CH}_3\text{CH}_2\text{CONH}_2 \xrightarrow{\text{Br}_2,\,\text{NaOH}} \text{CH}_3\text{CH}_2\text{NH}_2 \;(\text{ethanamine, one C less}).$$
The lesson: Hoffmann acts on an amide, and you pick the route by the **carbon-count direction**.

**Example 4 — diazonium puzzle.** Convert aniline into $p$-bromofluorobenzene, and explain why you can't just brominate then fluorinate the ring directly.

Direct halogenation can't install fluorine, and you need positional control (the two halogens must end up para to each other). The clean textbook path uses the $\text{–NH}_2$ first as a para-director, then as a diazonium handle: brominate aniline (after acetylation, to stop at mono-substitution) to get $p$-bromoaniline, then diazotise and do Balz–Schiemann:
$$p\text{-Br–C}_6\text{H}_4\text{–NH}_2 \xrightarrow{\text{NaNO}_2/\text{HCl},\,273\text{ K}} p\text{-Br–C}_6\text{H}_4\text{–N}_2^+\text{Cl}^- \xrightarrow{\text{HBF}_4,\ \Delta} p\text{-Br–C}_6\text{H}_4\text{–F}.$$
The amino group provided the para-direction and was then converted to F (which direct fluorination cannot give). This "use $\text{–NH}_2$ to direct, then swap it out" strategy is the entire reason diazonium chemistry exists in the syllabus.

## Common traps

- **$1°/2°/3°$ for amines counts groups on nitrogen, not on a carbon.** $(\text{CH}_3)_3\text{C–NH}_2$ is a *primary* amine.
- **Aqueous basicity is NOT monotonic in alkyl count.** Don't write $3° > 2° > 1°$ for water — that's the gas-phase order. In water the $2°$ amine usually wins (memorise the methyl and ethyl orders).
- **Aniline is a *weak* base, but a *strong* ring activator.** Two different lone-pair behaviours — basicity (lose to resonance) vs. ring activation (gain from resonance). Don't conflate them.
- **Hoffmann bromamide = −1 carbon; nitrile reduction = +1; amide reduction = same.** Mixing these up wrecks "convert A to B" answers.
- **Gabriel fails for aryl amines** (no $\text{S}_\text{N}2$ on aryl halides). You can't make aniline by Gabriel.
- **$3°$ amines have no N–H**, so they fail acylation, Hinsberg (no reaction), and carbylamine — and have the **lowest** boiling point among isomers.
- **Aniline gives substantial m-nitroaniline on nitration** because the acidic medium protonates it to the meta-directing anilinium ion — even though $\text{–NH}_2$ itself is o/p-directing.
- **Diazonium coupling needs an activated partner** (phenol/amine) and gives **para** products; don't try to couple with benzene or nitrobenzene.
- **Aniline does not undergo Friedel–Crafts** (forms a salt with $\text{AlCl}_3$, becoming deactivated).

## Checkpoints

<details class="check"><summary>Checkpoint 1 — A compound reacts with $\text{NaNO}_2/\text{HCl}$ at $278\,\text{K}$ to give a stable salt that couples with phenol to a red dye. Then it reacts with $\text{CHCl}_3$ + alc. KOH to give a foul smell. What is it?</summary>

A **primary aromatic amine** (aniline-type). Stable diazonium salt + azo coupling ⇒ aromatic; positive carbylamine (foul isocyanide) ⇒ primary. Both tests point to a $1°$ arylamine.

</details>

<details class="check"><summary>Checkpoint 2 — Arrange in increasing basic strength (aqueous): $\text{C}_6\text{H}_5\text{NH}_2,\ \text{NH}_3,\ \text{C}_6\text{H}_5\text{CH}_2\text{NH}_2,\ \text{C}_2\text{H}_5\text{NH}_2$.</summary>

$\text{C}_6\text{H}_5\text{NH}_2 < \text{NH}_3 < \text{C}_6\text{H}_5\text{CH}_2\text{NH}_2 < \text{C}_2\text{H}_5\text{NH}_2$. Aniline's lone pair is in the ring (weakest); benzylamine's $\text{–CH}_2\text{–}$ insulates N from the ring so it behaves aliphatic; ethylamine has the strongest $+I$.

</details>

<details class="check"><summary>Checkpoint 3 — Why does a primary amine give a sulfonamide soluble in KOH (Hinsberg), but a secondary amine's sulfonamide is insoluble?</summary>

The $1°$ amine's sulfonamide still has an **N–H**, made acidic by the strongly electron-withdrawing $\text{–SO}_2\text{–}$ group, so KOH deprotonates it → soluble. The $2°$ amine's sulfonamide has **no N–H** to lose, so it stays insoluble. (A $3°$ amine doesn't react at all.)

</details>

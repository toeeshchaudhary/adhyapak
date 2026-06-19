# Hydrocarbons

> The petrol that fires your scooter, the polythene of a grocery bag, the acetylene flame welding a railway track, and the naphthalene ball in your wardrobe are all built from just two atoms — carbon and hydrogen — strung together in chains, rings and cages. Learn how those skeletons react and you've unlocked the launch pad for *all* of organic chemistry.

**Prerequisites:** [[chem-24-goc]]

## The big idea

A **hydrocarbon** is a molecule of carbon and hydrogen *only*. Sounds boring — but the way the carbons bond to each other changes everything:

- **Single bonds everywhere** ($\text{C--C}$) → **alkanes** ($C_nH_{2n+2}$). Saturated, lazy, "paraffins" — they barely react.
- **A double bond** ($\text{C=C}$) → **alkenes** ($C_nH_{2n}$). One bond is a weak, exposed $\pi$ cloud begging to be attacked.
- **A triple bond** ($\text{C}\equiv\text{C}$) → **alkynes** ($C_nH_{2n-2}$). Two $\pi$ clouds, plus a surprisingly *acidic* terminal H.
- **A special six-membered ring with delocalised electrons** → **aromatics** (benzene and friends). So stable they refuse to add, and only swap an H instead.

Here is the single thread that ties the whole chapter together: **electron density decides reactivity.** Alkanes have no exposed electrons, so the only thing that bothers them is a *radical* (a hungry, neutral, unpaired electron). Alkenes and alkynes have loose $\pi$ electrons, so they attract **electrophiles** (electron-lovers) and undergo **addition**. Benzene *also* has $\pi$ electrons, but they're locked into a stable delocalised ring, so it lets an electrophile in only if it can spit out an H afterward and stay aromatic — **substitution**. Keep "where are the electrons, and what kind of attacker do they invite?" in your head and the hundred reactions below collapse into four stories.

## Build-up

### Alkanes — the saturated skeleton

Every carbon in an alkane is $sp^3$ hybridised, tetrahedral, with $\text{H--C--H}$ angles of $109.5^\circ$ and $\text{C--C}$ bonds $\approx 154$ pm long, $\text{C--H}\approx 109$–$112$ pm. All bonds are strong $\sigma$ bonds, electrons buried between nuclei — that's *why* alkanes are so inert (no exposed electron density for a reagent to grab). They were once called **paraffins** (Latin *parum affinis*, "little affinity").

**Isomerism.** From $C_4H_{10}$ onward, the same formula can be drawn as a straight chain or a branched chain — **chain isomerism**. $C_4H_{10}$ has 2 isomers, $C_5H_{12}$ has 3, $C_6H_{14}$ has 5, $C_7H_{16}$ has 9, $C_{10}H_{22}$ a whopping 75. Carbons get labelled by how many *other carbons* they touch: **1° (primary)**, **2° (secondary)**, **3° (tertiary)**, **4° (quaternary)** — a classification you'll use forever (3° H atoms are the easiest to abstract, 3° carbocations the most stable; see [[chem-24-goc]]).

**Physical properties.** Alkanes are non-polar, held only by weak **van der Waals (London dispersion) forces**. So:

- $C_1$–$C_4$ gases, $C_5$–$C_{17}$ liquids, $C_{18}$+ solids at room temperature.
- **Boiling point rises with molar mass** (more surface, more dispersion contact).
- **Branching *lowers* b.p.** A branched molecule is more spherical → smaller surface area of contact → weaker van der Waals forces. So *n*-pentane (309 K) > 2-methylbutane (301 K) > neopentane (282.5 K). Memorise this trend — it's a guaranteed exam point.
- "Like dissolves like": non-polar, so insoluble in water, soluble in non-polar solvents.

**Preparations** (the standard list):

1. **Hydrogenation** of alkenes/alkynes with $\text{H}_2$ over $\text{Pt}$/$\text{Pd}$/$\text{Ni}$ (Sabatier–Senderens): $\text{CH}_2{=}\text{CH}_2 + \text{H}_2 \xrightarrow{\text{Ni}} \text{CH}_3\text{CH}_3$.
2. **Reduction of alkyl halides** (not fluorides) with $\text{Zn}$ + dil. HCl: $\text{R--X} \to \text{R--H}$.
3. **Wurtz reaction** — two alkyl halides + Na in dry ether give a *symmetrical* alkane with **even** carbon number:
$$2\,\text{R--X} + 2\text{Na} \xrightarrow{\text{dry ether}} \text{R--R} + 2\text{NaX}$$
Using two *different* halides gives a messy mixture of all three coupling products — that's why Wurtz is poor for **odd-carbon** alkanes.
4. **Decarboxylation** — sodium salt of a carboxylic acid + soda lime ($\text{NaOH}+\text{CaO}$): gives an alkane with **one carbon less**. $\text{CH}_3\text{COONa} \xrightarrow{\text{NaOH/CaO},\,\Delta} \text{CH}_4 + \text{Na}_2\text{CO}_3$.
5. **Kolbe electrolysis** — electrolysis of aq. sodium carboxylate gives an alkane with **even** carbons (two alkyl radicals couple at the anode): $2\text{CH}_3\text{COONa} + 2\text{H}_2\text{O} \to \text{C}_2\text{H}_6 + 2\text{CO}_2 + \text{H}_2 + 2\text{NaOH}$. (Methane can't be made this way — coupling two $\text{CH}_3{\cdot}$ gives ethane, not methane.)

**Reactions of alkanes** — only three storylines, all radical/thermal:

**(a) Free-radical halogenation.** $\text{CH}_4 + \text{Cl}_2 \xrightarrow{h\nu} \text{CH}_3\text{Cl} \to \text{CH}_2\text{Cl}_2 \to \text{CHCl}_3 \to \text{CCl}_4$. The mechanism is a **free-radical chain** with three phases:

- **Initiation:** light/heat homolyses the weakest bond, $\text{Cl--Cl}$: $\;\text{Cl}_2 \xrightarrow{h\nu} 2\,\text{Cl}{\cdot}$
- **Propagation:** $\;\text{Cl}{\cdot} + \text{CH}_4 \to \text{CH}_3{\cdot} + \text{HCl}$, then $\text{CH}_3{\cdot} + \text{Cl}_2 \to \text{CH}_3\text{Cl} + \text{Cl}{\cdot}$ (the radical is regenerated — that's the "chain").
- **Termination:** any two radicals combine: $\text{Cl}{\cdot}+\text{Cl}{\cdot}$, $\text{CH}_3{\cdot}+\text{CH}_3{\cdot}\to \text{C}_2\text{H}_6$ (this byproduct ethane proves the mechanism!), $\text{CH}_3{\cdot}+\text{Cl}{\cdot}$.

Reactivity of halogens: $\text{F}_2 > \text{Cl}_2 > \text{Br}_2 > \text{I}_2$ (fluorination explosive, iodination slow and reversible — needs an oxidant like $\text{HIO}_3$/$\text{HNO}_3$ to mop up the HI). Ease of H abstraction follows radical stability: **3° > 2° > 1°**.

**Allylic and benzylic halogenation.** A C–H *next to* a double bond is called **allylic** ($\text{C=C--C--H}$); a C–H *next to* a benzene ring is **benzylic** ($\text{ring--C--H}$). These positions are special because the radical left behind after pulling off that H is **resonance-stabilised** — the unpaired electron can spread onto the $\pi$ system (the same delocalisation idea you met in [[chem-24-goc]]). A more stable radical forms more easily, so the allylic/benzylic C–H is abstracted in preference to ordinary ones. The catch: if you just throw lots of $\text{Cl}_2$ or $\text{Br}_2$ at an alkene, the electron-rich double bond gets *added across* instead. The fix is to keep the halogen concentration tiny so only the radical-substitution path runs. **N-bromosuccinimide (NBS)** does exactly this — it slowly trickles out a trace of $\text{Br}_2$, so it brominates the allylic/benzylic position cleanly without touching the double bond:
$$\text{CH}_2{=}\text{CH--CH}_3 \xrightarrow[\text{(trace Br}_2,\,h\nu)]{\text{NBS}} \text{CH}_2{=}\text{CH--CH}_2\text{Br} \quad (\text{3-bromoprop-1-ene, allylic})$$
$$\text{C}_6\text{H}_5\text{--CH}_3 \xrightarrow[h\nu]{\text{NBS or Cl}_2,\,\Delta} \text{C}_6\text{H}_5\text{--CH}_2\text{Br} \quad (\text{benzyl bromide, benzylic})$$
Contrast this with [[chem-24-goc]]'s ring chemistry: light/heat hits the *side-chain* (benzylic) C–H by a radical route, whereas $\text{Cl}_2$ + a Lewis acid in the dark hits the *ring* by EAS — same molecule, opposite site, decided by the conditions.

**(b) Combustion.** $\;\text{C}_n\text{H}_{2n+2} + \dfrac{3n+1}{2}\,\text{O}_2 \to n\,\text{CO}_2 + (n+1)\,\text{H}_2\text{O}$, very exothermic ($\Delta_c H^\circ(\text{CH}_4) = -890$ kJ mol$^{-1}$) — this is why hydrocarbons are fuels. Incomplete combustion gives carbon black (used in inks). The energetics link to [[chem-05-thermodynamics]].

**(c) Pyrolysis/cracking, isomerisation, aromatization, controlled oxidation, reaction with steam** — the industrial set: heating breaks big alkanes into smaller alkanes + alkenes (free-radical); anhydrous $\text{AlCl}_3$/HCl isomerises *n*- to branched; $C_6$+ alkanes over catalyst at 773 K dehydrogenate-and-cyclise to arenes (**reforming**); controlled $\text{O}_2$ gives alcohols/aldehydes/acids; $\text{CH}_4 + \text{H}_2\text{O}\xrightarrow{\text{Ni},\,\Delta}\text{CO}+3\text{H}_2$ (industrial $\text{H}_2$, see [[chem-15-hydrogen]]).

### Conformations — the same molecule, different poses

A $\text{C--C}$ $\sigma$ bond is cylindrically symmetric about its axis, so the two halves of a molecule can **rotate** relative to each other. The resulting spatial arrangements — interconvertible by rotation, *not* by breaking bonds — are **conformations** (conformers/rotamers). They are **not** isomers you can bottle; rotation is fast.

There are two standard ways to *draw* a conformer. A **sawhorse projection** views the $\text{C--C}$ bond from a slight angle off to the side, like looking at a sawhorse bench: the bond is drawn as a long diagonal line, the front carbon at the lower-left end and the back carbon at the upper-right, each sprouting its three other bonds. A **Newman projection** instead looks *straight down* the $\text{C--C}$ bond, so the front carbon is a dot with three lines and the back carbon (hidden behind it) is drawn as a circle with three lines. The two pictures carry the same information; Newman is just easier for judging which atoms eclipse which.

**Ethane.** Rotating one $\text{CH}_3$ against the other gives two extremes, drawn as **Newman projections** (look down the $\text{C--C}$ bond: front carbon = dot with three bonds, back carbon = circle):

- **Staggered** — H's $60^\circ$ apart, as far as possible. Minimum repulsion → **most stable**.
- **Eclipsed** — H's directly behind each other. Maximum repulsion → **least stable**.

The energy you pay to eclipse is **torsional strain**; for ethane the staggered–eclipsed gap is only $\approx 12.5$ kJ mol$^{-1}$ — small enough that thermal energy makes rotation essentially free at room temperature, so conformers can't be isolated.

**Butane** ($\text{CH}_3\text{CH}_2\text{CH}_2\text{CH}_3$) — rotate about the central $\text{C}_2{-}\text{C}_3$ bond and the two bulky $\text{CH}_3$ groups now matter. Energy order (most → least stable):

$$\text{anti (180}^\circ) \;>\; \text{gauche/skew (60}^\circ) \;>\; \text{eclipsed (CH}_3/\text{H) }\;>\; \text{fully eclipsed (CH}_3/\text{CH}_3,\,0^\circ)$$

The **anti** conformer (methyls $180^\circ$ apart) is the global minimum; **gauche** is higher by $\approx 3.8$ kJ mol$^{-1}$ because the two methyls are close enough to repel sterically (**steric strain**, on top of torsional strain). The fully eclipsed form, with both methyls overlapping, is the energy maximum. JEE asks for Newman projections and the *relative ordering*, so internalise: **anti is king, syn/eclipsed-methyl is the worst.**

### Alkenes — the exposed double bond

The $\text{C=C}$ is one $\sigma$ bond (head-on $sp^2$–$sp^2$ overlap, $\approx 397$ kJ mol$^{-1}$) plus one weaker $\pi$ bond (sideways $2p$–$2p$ overlap, $\approx 284$ kJ mol$^{-1}$). Each alkene carbon is $sp^2$, planar, $\sim 120^\circ$ angles, $\text{C=C}$ length $\approx 134$ pm (shorter than single $154$ pm). That weak, exposed $\pi$ cloud is the heart of all alkene chemistry: a magnet for **electrophiles**.

**Isomerism.** Alkenes show chain, position, *and* **geometrical (cis–trans)** isomerism. Because rotation about $\text{C=C}$ is *restricted* (it would require breaking the $\pi$ bond), groups locked on the same side give the **cis** isomer, opposite sides the **trans**. Geometric isomerism needs each doubly-bonded carbon to carry **two *different* groups** ($\text{XYC=CXY}$ type). For but-2-ene: cis ($\mu = 0.33$ D, polar) vs trans ($\mu \approx 0$, non-polar, higher m.p.).

**Preparations** — mostly **elimination** (lose two groups from adjacent carbons, make a $\pi$ bond):

1. **Partial reduction of alkynes:** $\text{H}_2$ + **Lindlar's catalyst** (Pd/CaCO$_3$ poisoned by S/quinoline) → ***cis*-alkene**; $\text{Na}/\text{liq. NH}_3$ (Birch-type dissolving-metal) → ***trans*-alkene**.
2. **Dehydrohalogenation** of alkyl halides with **alc. KOH** ($\beta$-elimination, loses HX). "$\beta$-elimination" just means the two groups that leave come off *adjacent* carbons — the halogen from one carbon ($\alpha$) and an H from the neighbour ($\beta$) — and the gap left behind becomes the new double bond. Rate: halide $\text{I}>\text{Br}>\text{Cl}$; substrate $3°>2°>1°$.
3. **Dehalogenation** of *vicinal* dihalides with Zn (loses $\text{ZnX}_2$).
4. **Acid-catalysed dehydration** of alcohols (conc. $\text{H}_2\text{SO}_4$, $\Delta$ — loses water), ease $3°>2°>1°$.

**Reactions** — almost all **electrophilic addition** across the $\pi$ bond:

1. **$\text{H}_2$** (Ni/Pt/Pd) → alkane.
2. **Halogens** $\text{X}_2$ → vicinal dihalide. The orange $\text{Br}_2/\text{CCl}_4$ colour vanishes — the classic **test for unsaturation**. Goes via a cyclic **halonium ion** (anti addition).
3. **Hydrogen halides** $\text{HX}$ (reactivity $\text{HI}>\text{HBr}>\text{HCl}$). For an **unsymmetrical** alkene, **Markovnikov's rule**: *"the negative part of the reagent goes to the carbon bearing fewer H's."* The real reason is **carbocation stability** — $\text{H}^+$ adds first to give the **more stable carbocation** ($3°>2°>1°$), and the nucleophile lands there. So propene + HBr → **2-bromopropane** (via the 2° cation).
4. **Peroxide effect (Kharasch / anti-Markovnikov)** — with **HBr *only*** in the presence of peroxide, addition reverses to give **1-bromopropane**. This proceeds by a **free-radical** chain: $\text{Br}{\cdot}$ adds to give the *more stable secondary radical*, putting Br on the terminal carbon. It fails for HCl (H–Cl too strong to be cleaved by the radical) and HI (I${\cdot}$ just recombines), so **only HBr** shows it.
5. **$\text{H}_2\text{SO}_4$** (cold, conc.) → alkyl hydrogen sulphate (Markovnikov); **water** (dil. $\text{H}_2\text{SO}_4$, acid-catalysed hydration) → alcohol (Markovnikov).
6. **Hypohalous acid $\text{HOX}$** (i.e. $\text{X}_2$ in water, written $\text{HO--X}$) → a ***halohydrin*** (a molecule carrying both $\text{--OH}$ and $\text{--X}$ on adjacent carbons). Think of $\text{HOX}$ as splitting into an electrophilic $\text{X}^+$ and a nucleophilic $\text{OH}^-$. The $\text{X}^+$ attacks the $\pi$ cloud first (forming the same cyclic **halonium ion** as in halogen addition), then water/$\text{OH}^-$ opens the ring at the more-substituted carbon. Net result is **Markovnikov-like**: the **$\text{--OH}$ lands on the carbon bearing fewer H's** (the one better able to hold positive charge), and $\text{--X}$ takes the other carbon. For propene:
$$\text{CH}_3\text{CH}{=}\text{CH}_2 + \text{HOCl} \to \text{CH}_3\underset{\text{OH}}{\text{C}}\text{H}{-}\text{CH}_2\text{Cl} \quad (\text{1-chloropropan-2-ol, a chlorohydrin}).$$
7. **Oxidation with cold dilute alkaline $\text{KMnO}_4$ (Baeyer's reagent)** → ***vicinal diol (glycol)***; decolorisation of purple $\text{KMnO}_4$ is another **test for unsaturation**. Hot/acidic $\text{KMnO}_4$ cleaves the double bond fully → ketones/acids/$\text{CO}_2$.
8. **Ozonolysis** — $\text{O}_3$ then $\text{Zn}/\text{H}_2\text{O}$ cleaves $\text{C=C}$ into two carbonyl pieces. This is the JEE workhorse for **locating a double bond**: identify the carbonyls, glue them back at their $=\text{O}$ ends, and you've reconstructed the alkene.
9. **Polymerisation** — $n\,\text{CH}_2{=}\text{CH}_2 \to (\text{--CH}_2\text{--CH}_2\text{--})_n$ polythene; propene → polypropene. (Full treatment in [[chem-31-polymers]].)

### Alkynes — two $\pi$ bonds and an acidic H

Each alkyne carbon is $sp$ hybridised, **linear** ($180^\circ$), $\text{C}\equiv\text{C}$ length $\approx 120$ pm. The triple bond is one $\sigma$ + **two $\pi$** bonds (overall $\approx 823$ kJ mol$^{-1}$, stronger than $\text{C=C}$ at 681 and $\text{C--C}$ at 348). Two $\pi$ bonds → addition can happen *twice*.

**The acidity twist.** A $\equiv\text{C--H}$ hydrogen is **acidic** because the $sp$ carbon has **50% s-character** — the most electronegative-feeling hybrid, holding the bonding pair tightly and stabilising the resulting carbanion. So **terminal** alkynes react with strong bases:
$$\text{HC}\equiv\text{CH} + \text{Na} \to \text{HC}\equiv\text{C}^-\text{Na}^+ + \tfrac{1}{2}\text{H}_2; \qquad \text{R--C}\equiv\text{CH} + \text{NaNH}_2 \to \text{R--C}\equiv\text{C}^-\text{Na}^+ + \text{NH}_3$$
forming **metal acetylides**. Only the H *on* the triple-bond carbon is acidic. Overall acidity order: $\text{HC}\equiv\text{CH} > \text{H}_2\text{C}{=}\text{CH}_2 > \text{CH}_3{-}\text{CH}_3$ (i.e. $sp > sp^2 > sp^3$). This acidity test *distinguishes terminal alkynes* from alkenes, alkanes and internal alkynes. (Hybridisation–electronegativity is rooted in [[chem-04-bonding]].)

**Preparations.** From **calcium carbide** ($\text{CaC}_2 + 2\text{H}_2\text{O}\to \text{Ca(OH)}_2 + \text{C}_2\text{H}_2$, industrial acetylene); from **vicinal/geminal dihalides** by double dehydrohalogenation (alc. KOH then NaNH$_2$).

**Reactions.** **Addition** of $\text{H}_2$ (full → alkane; Lindlar → cis-alkene; Na/NH$_3$ → trans-alkene), $\text{X}_2$ (decolorises $\text{Br}_2$, test for unsaturation), $\text{HX}$ (Markovnikov, two molecules → **gem-dihalide**). **Addition of water** (one molecule, $\text{HgSO}_4$/dil. $\text{H}_2\text{SO}_4$, 333 K) gives an **unstable enol** that tautomerises to a **carbonyl** — ethyne → acetaldehyde, others → ketones (links to [[chem-28-aldehydes-ketones-acids]]). **Polymerisation:** linear → polyacetylene (a conducting polymer); **cyclic** — three ethyne molecules through a red-hot iron tube (873 K) trimerise to **benzene** — the famous aliphatic → aromatic gateway.

### Aromatic hydrocarbons — the stable ring

Benzene, $C_6H_6$, is the parent **arene**. Despite "three double bonds" it refuses to behave like a triene. The resolution is **resonance/delocalisation**:

- All six carbons are $sp^2$, the ring is **planar and regular hexagonal**.
- Each carbon's leftover $p$ orbital overlaps sideways with *both* neighbours, so the six $\pi$ electrons are **delocalised** into two doughnut clouds above and below the ring.
- X-ray shows **all six $\text{C--C}$ bonds equal at 139 pm** — between single (154) and double (133). There is no localised double bond.
- The delocalisation gives **resonance/delocalisation energy** ($\approx 152$ kJ mol$^{-1}$): benzene is *far* more stable than hypothetical "cyclohexatriene," which is exactly why it prefers **substitution** (keep the aromatic ring) over **addition** (destroy it).

**Aromaticity — Hückel's rule.** A ring is aromatic if it is **(i) planar, (ii) fully conjugated/cyclic with delocalised $\pi$ electrons, and (iii) has $(4n+2)$ $\pi$ electrons** ($n = 0,1,2,\dots$, so 2, 6, 10, …). Benzene: 6 = $4(1)+2$. ✔ This rule explains why cyclooctatetraene (8 $\pi$) is *not* aromatic and why the cyclopentadienyl *anion* (6 $\pi$) *is*.

**Nomenclature.** One monosubstituted product only (all 6 H's equivalent). Disubstituted → three isomers: **ortho (1,2)**, **meta (1,3)**, **para (1,4)**.

**Preparations of benzene.** Cyclic trimerisation of ethyne (873 K); decarboxylation of sodium benzoate with soda lime; reduction of phenol vapour over heated Zn dust.

**Electrophilic aromatic substitution (EAS).** The signature reaction — an electrophile $\text{E}^+$ swaps for an H. Five named cases:

| Reaction | Reagent | Electrophile |
|---|---|---|
| Nitration | conc. $\text{HNO}_3$ + conc. $\text{H}_2\text{SO}_4$ | $\text{NO}_2^+$ (nitronium) |
| Halogenation | $\text{X}_2$ + Lewis acid ($\text{FeX}_3$/$\text{AlCl}_3$) | $\text{X}^+$ |
| Sulphonation | fuming $\text{H}_2\text{SO}_4$ (oleum) | $\text{SO}_3$/$\text{HSO}_3^+$ (reversible) |
| Friedel–Crafts alkylation | $\text{R--X}$ + anhyd. $\text{AlCl}_3$ | $\text{R}^+$ (carbocation) |
| Friedel–Crafts acylation | $\text{RCOCl}$/anhydride + $\text{AlCl}_3$ | $\text{RCO}^+$ (acylium) |

**EAS mechanism** (three steps): **(1)** generate $\text{E}^+$; **(2)** $\text{E}^+$ adds to the ring → a resonance-stabilised **arenium ion (σ-complex)**, in which one carbon is now $sp^3$ and aromaticity is *temporarily lost*; **(3)** a base removes the $\text{H}^+$ from that $sp^3$ carbon to **restore aromaticity**. (Note: FC alkylation gives the *rearranged* product — 1-chloropropane on benzene gives **isopropylbenzene**, because the $1°$ cation rearranges to the more stable $2°$ cation, an echo of [[chem-26-haloalkanes-haloarenes]].)

**Directive influence in monosubstituted benzene.** The group already present decides *where* the next one goes:

- **Ortho/para directors (mostly activating):** $\text{--OH}, \text{--NH}_2, \text{--OR}, \text{--NHCOR}, \text{--R}$ (alkyl), etc. They push electron density into the ring by **+R (resonance — the group donates a lone pair into the ring's $\pi$ system)** / +I (a gentler electron-*push* through the $\sigma$ bond), building up charge at o- and p-positions. (The **halogens are the exception — o/p-directing but *deactivating*** because their strong $-$I withdraws overall, yet resonance still enriches o/p relative to meta.)
- **Meta directors (deactivating):** $\text{--NO}_2, \text{--CN}, \text{--CHO}, \text{--COR}, \text{--COOH}, \text{--SO}_3\text{H}, \text{--}\overset{+}{\text{N}}\text{R}_3$. They pull electrons out (**$-$R, resonance withdrawal, the group's $\pi$ system drains charge *out* of the ring; and $-$I, a pull through the $\sigma$ bond**), leaving the meta position comparatively the richest, so the electrophile goes there.

Draw the resonance structures of the arenium ion and you'll *see* why: for phenol the o/p attack gives an extra structure where the $\text{O}$ lone pair stabilises the positive charge; for nitrobenzene o/p attack stacks positive charge next to the electron-poor $\text{N}$ (forbidden), forcing meta.

**Other reactions.** **Addition** (only under force): $\text{H}_2$/Ni at high T,P → cyclohexane; $\text{Cl}_2$/UV → benzene hexachloride ($C_6H_6Cl_6$, "gammexane/BHC"). **Combustion** gives a **sooty flame** (high C content — a quick visual test for aromatics/unsaturation). **Carcinogenicity:** **polynuclear aromatic hydrocarbons** (PAHs, fused rings — e.g. benzo[a]pyrene from incomplete combustion of coal, tobacco, petroleum) damage DNA and are cancer-causing (touches [[chem-23-environmental]]).

## Worked examples

**Example 1 — Boiling-point ordering (branching).** Arrange *n*-pentane, 2-methylbutane (isopentane), and 2,2-dimethylpropane (neopentane) by increasing boiling point.

All are $C_5H_{12}$, so molar mass is identical — only **shape** differs. More branching → more spherical → less surface contact → weaker van der Waals forces → lower b.p. Most branched is neopentane, least is straight-chain pentane:
$$\text{neopentane (282.5 K)} < \text{isopentane (301 K)} < n\text{-pentane (309 K)}.$$

**Example 2 — Markovnikov vs peroxide.** Give the major product of $\text{CH}_3\text{CH}{=}\text{CH}_2 + \text{HBr}$ (a) without peroxide, (b) with benzoyl peroxide. Explain via the intermediate.

(a) **Ionic, electrophilic addition.** $\text{H}^+$ adds first; it can give a $1°$ cation ($\text{CH}_3\text{CH}_2\overset{+}{\text{C}}\text{H}_2$) or a **$2°$ cation** ($\text{CH}_3\overset{+}{\text{C}}\text{H}\text{CH}_3$). The $2°$ cation is more stable, forms faster, and $\text{Br}^-$ attacks it → **2-bromopropane** (Markovnikov).

(b) **Radical chain.** $\text{Br}{\cdot}$ adds first, to give either a $1°$ radical or a **$2°$ radical**. The $2°$ radical is more stable, so Br ends up on the *terminal* carbon → **1-bromopropane** (anti-Markovnikov). Reverses *only because the first-adding species switched from $\text{H}^+$ to $\text{Br}{\cdot}$*.

**Example 3 — Ozonolysis to find the structure.** An alkene **A** on reductive ozonolysis ($\text{O}_3$; $\text{Zn}/\text{H}_2\text{O}$) gives **ethanal** ($\text{CH}_3\text{CHO}$) and **pentan-3-one** ($\text{CH}_3\text{CH}_2\text{COCH}_2\text{CH}_3$). Find A.

Ozonolysis cleaves $\text{C=C}$ and caps each end with $=\text{O}$. So **reverse it**: replace the two carbonyl oxygens with a double bond joining the carbonyl carbons.
$$\underbrace{\text{CH}_3\text{CH}}_{\text{from ethanal}}{=}\underbrace{\text{C}(\text{C}_2\text{H}_5)_2}_{\text{from pentan-3-one}} \;\Rightarrow\; \text{CH}_3\text{CH}{=}\text{C}(\text{CH}_2\text{CH}_3)_2,\ \text{i.e. 3-ethylpent-2-ene.}$$

**Example 4 — Directive influence (synthesis routing).** How would you make **m-nitrochlorobenzene** vs **p-nitrochlorobenzene** from benzene, and why does order matter?

The trick is that **$\text{--Cl}$ is o/p-directing** while **$\text{--NO}_2$ is m-directing**.

- For **m-nitrochlorobenzene**: nitrate *first* (put on the m-director), then chlorinate. The $\text{--NO}_2$ steers Cl to the **meta** position. So $\text{benzene}\xrightarrow{\text{HNO}_3/\text{H}_2\text{SO}_4}\text{nitrobenzene}\xrightarrow{\text{Cl}_2/\text{FeCl}_3}m\text{-nitrochlorobenzene}$.
- For **p-nitrochlorobenzene**: chlorinate *first* (put on the o/p-director), then nitrate. The $\text{--Cl}$ steers $\text{NO}_2$ to ortho + **para** (para dominates sterically). So $\text{benzene}\xrightarrow{\text{Cl}_2/\text{FeCl}_3}\text{chlorobenzene}\xrightarrow{\text{HNO}_3/\text{H}_2\text{SO}_4}p\text{-nitrochlorobenzene}$ (+ ortho).

Same two reagents, opposite order → opposite isomer. *Always introduce the group whose directing power you need first.*

## Common traps

- **Branching lowers boiling point but can *raise* melting point** (better crystal packing for symmetric molecules like neopentane). Don't blindly say "branching lowers everything."
- **Markovnikov's "real" reason is carbocation stability, not the literal H-count rule** — and the rule still gives the right answer, but on rearranging systems you must follow the cation.
- **Peroxide effect works with HBr ONLY.** Not HCl, not HI. A favourite trap.
- **Only *terminal* alkynes are acidic.** But-2-yne ($\text{CH}_3\text{C}\equiv\text{CCH}_3$) has no $\equiv\text{C--H}$, so it gives **no** acetylide — can't be distinguished by Na/$\text{NaNH}_2$.
- **Ozonolysis vs hot KMnO₄:** reductive ozonolysis ($\text{Zn}/\text{H}_2\text{O}$) gives aldehydes *and* ketones; hot/acidic $\text{KMnO}_4$ over-oxidises any aldehyde to a **carboxylic acid** (and $\text{=CH}_2$ to $\text{CO}_2$). Read which reagent is asked.
- **Geometrical isomerism needs *two different* groups on *each* doubly-bonded carbon.** $\text{CH}_2{=}\text{CBr}_2$ and $1,1$-disubstituted alkenes show **none**.
- **Halogens are o/p-directing yet deactivating** — the one substituent that breaks the "activating ↔ o/p, deactivating ↔ meta" pairing. Examiners love this.
- **Friedel–Crafts gives rearranged and polysubstituted products**, and **fails on rings deactivated by strong $-$M/$-$I groups** (e.g. nitrobenzene won't undergo FC). Also fails if a basic group (like $-\text{NH}_2$) ties up the $\text{AlCl}_3$.
- **Aromaticity needs *all three* conditions** — planarity, full conjugation, *and* $(4n+2)\pi$. Counting electrons alone isn't enough; a non-planar or non-cyclic system fails.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — Which is more stable, the *anti* or the *gauche* conformer of butane, and why?</summary>

**Anti** is more stable. In the anti conformer the two bulky $\text{CH}_3$ groups are $180^\circ$ apart, minimising both torsional and **steric** strain; in gauche they're only $60^\circ$ apart and repel each other (steric strain $\approx 3.8$ kJ mol$^{-1}$ higher).

</details>

<details class="check"><summary>Checkpoint 2 — Acetylene, ethene and ethane: arrange by acidity and justify in one line.</summary>

$\text{HC}\equiv\text{CH} > \text{H}_2\text{C}{=}\text{CH}_2 > \text{CH}_3\text{CH}_3$. More **s-character** in the C–H bond ($sp$ 50% > $sp^2$ 33% > $sp^3$ 25%) holds the electrons tighter and stabilises the conjugate carbanion, so the terminal $sp$ C–H is most acidic.

</details>

<details class="check"><summary>Checkpoint 3 — Why does benzene undergo substitution rather than addition, and which rule decides if a ring is aromatic?</summary>

Its six $\pi$ electrons are **delocalised**, giving large resonance stability; addition would destroy that aromatic system, so benzene instead substitutes (keeps the ring). A ring is aromatic if it is planar, fully conjugated, and has $(4n+2)$ $\pi$ electrons — **Hückel's rule**.

</details>

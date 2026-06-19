# Biomolecules

> The sugar in your blood, the keratin in your hair, the DNA coiled in every one of your cells — they are all just organic molecules built from carbon, hydrogen, oxygen and nitrogen, obeying the exact same rules of carbonyl chemistry and stereochemistry you already learned; biology is chemistry that happens to be alive.

**Prerequisites:** [[chem-28-aldehydes-ketones-acids]]

## The big idea

A living cell is a bag of water packed with four families of large molecules: **carbohydrates** (energy and structure), **proteins** (machines and scaffolds), **nucleic acids** (information storage), and the small accessory players — **vitamins, enzymes, hormones**. The astonishing thing is that all of this is *ordinary organic chemistry*. A sugar is a polyhydroxy aldehyde. A protein is a polyamide. DNA is a polyester of phosphate. Nothing here breaks the rules of [[chem-24-goc]] — these are just very long molecules where the same functional group appears over and over.

For JEE, biomolecules is a **memory-and-reasoning** chapter, not a calculation chapter. You will be asked: *which sugar is reducing? what links two monosaccharides? what stabilises an $\alpha$-helix? which base pairs with which?* The reward is high — the questions are almost free marks if you genuinely understand the four or five structural ideas below, rather than rote-listing them.

The unifying chemical thread is **condensation**: two $-\text{OH}$ groups, or an $-\text{OH}$ and an $-\text{NH}_2$, or a sugar and a phosphate, join up and *kick out a molecule of water*. Sugars condense into glycosidic links, amino acids into peptide links, nucleotides into phosphodiester links. Hydrolysis (adding water back) reverses every one. Hold onto that and the whole chapter has a spine.

## Build-up

### Carbohydrates: polyhydroxy aldehydes and ketones

Empirically carbohydrates have the formula $\text{C}_x(\text{H}_2\text{O})_y$ — they *looked* like "hydrates of carbon", hence the name. But the modern definition is functional, not formulaic:

> **Carbohydrates** are optically active **polyhydroxy aldehydes or ketones**, or compounds that yield such units on hydrolysis.

The formula alone is unreliable: acetic acid $\text{CH}_3\text{COOH}$ fits $\text{C}_2(\text{H}_2\text{O})_2$ but is no sugar, while rhamnose $\text{C}_6\text{H}_{12}\text{O}_5$ *is* a sugar but doesn't fit. Always reason from the **functional groups**.

Classification is by **behaviour on hydrolysis**:

- **Monosaccharides** — cannot be hydrolysed to anything simpler. Glucose, fructose, ribose. About 20 occur in nature.
- **Oligosaccharides** — yield 2–10 monosaccharides on hydrolysis. The 2-unit ones (**disaccharides**: sucrose, maltose, lactose) dominate.
- **Polysaccharides** — yield many units. Starch, cellulose, glycogen. These taste non-sweet, hence "non-sugars".

A second, more JEE-relevant split is **reducing vs non-reducing**. A reducing sugar has a free (or potentially free) aldehyde/keto group and so reduces **Fehling's solution** and **Tollens' reagent**. *Every monosaccharide* (aldose or ketose) is reducing.

### Naming monosaccharides: aldose/ketose × carbon count

Two labels stack. An $-\text{CHO}$-bearing sugar is an **aldose**; a ketone-bearing one is a **ketose**. Prefix the carbon count: triose (3 C), tetrose (4), pentose (5), hexose (6). So **glucose is an aldohexose** (6 C, aldehyde) and **fructose is a ketohexose** (6 C, ketone). Ribose is an aldopentose.

### Glucose — the master molecule

Glucose ($\text{C}_6\text{H}_{12}\text{O}_6$, "dextrose") is the most abundant organic compound on Earth and the monomer of starch and cellulose. Its open-chain structure was nailed down by classic reactions — worth knowing because JEE loves "what happens when glucose reacts with…":

1. **HI, prolonged heating** $\to$ *n*-hexane. All six carbons are in an unbranched chain.
2. **Hydroxylamine** $\to$ oxime; **HCN** $\to$ cyanohydrin. There is a carbonyl ($>\!\text{C}=\text{O}$).
3. **Bromine water** (mild oxidant) $\to$ **gluconic acid** (a 6-carbon *mono*carboxylic acid). The carbonyl is specifically an **aldehyde** (only $-\text{CHO}$ oxidises here, not an internal ketone).
4. **Acetic anhydride** $\to$ glucose **pentaacetate**. There are **five $-\text{OH}$ groups**, each on a different carbon (it's stable).
5. **Dilute $\text{HNO}_3$** (stronger oxidant) $\to$ **saccharic acid**, a *di*carboxylic acid. So besides the $-\text{CHO}$ there is a terminal *primary* alcohol $-\text{CH}_2\text{OH}$ that also oxidises to $-\text{COOH}$.

Putting it together, the Fischer projection of glucose is $\text{CHO}-(\text{CHOH})_4-\text{CH}_2\text{OH}$ with a specific stereochemistry. It is named **D-(+)-glucose**.

**Reduction of glucose.** The oxidation reactions above attack the molecule; reduction does the opposite — it *adds hydrogen* to the carbonyl. With a mild reducing agent (**sodium amalgam $\text{Na/Hg}$ and water**, or $\text{H}_2$ over a nickel catalyst), the $-\text{CHO}$ of glucose is reduced to a $-\text{CH}_2\text{OH}$ group. Every carbon now carries an $-\text{OH}$, so the product is the **hexahydric alcohol sorbitol** (also called **glucitol**), $\text{CH}_2\text{OH}-(\text{CHOH})_4-\text{CH}_2\text{OH}$. Notice the symmetry: oxidation pushes the carbonyl up to an acid, reduction pulls it down to an alcohol — same molecule, two opposite directions of attack on the same C-1 carbon.

**The D/L convention.** $\text{D}$ and $\text{L}$ describe *configuration*, not the sign of rotation. By convention you compare the **lowest (highest-numbered) asymmetric carbon** to glyceraldehyde. Write the chain vertically with the most-oxidised carbon ($-\text{CHO}$) on top; if the $-\text{OH}$ on that bottom stereocentre points **right**, it is D; if **left**, it is L. The $(+)$ or $(-)$ in brackets is the *measured* direction of rotation of plane-polarised light and is found by experiment — there is no shortcut from D to $+$. Most natural sugars are D; glucose happens to be both D and $(+)$, fructose is D but $(-)$. The idea of a chiral centre and rotation of polarised light is pure [[chem-24-goc]] stereochemistry.

### Cyclic structure, hemiacetals and anomers

The open chain can't explain three facts: glucose **fails the Schiff test** and **won't form the bisulphite ($\text{NaHSO}_3$) adduct** (so there's no truly free $-\text{CHO}$), glucose **pentaacetate doesn't react with hydroxylamine** (no free $-\text{CHO}$ there either), and glucose exists in **two crystalline forms** ($\alpha$, m.p. 419 K; $\beta$, m.p. 423 K).

The resolution: the $-\text{OH}$ on **C-5** attacks the C-1 aldehyde intramolecularly, forming a six-membered **cyclic hemiacetal** ring (recall hemiacetal formation from [[chem-28-aldehydes-ketones-acids]]). This six-membered ring is the **pyranose** form (named after pyran). C-1 is now a new stereocentre — the **anomeric carbon**.

> The two ring forms that differ *only* in the configuration of the $-\text{OH}$ at the anomeric C-1 are called **anomers** ($\alpha$ and $\beta$). They interconvert through the trace of open chain in solution (mutarotation), which is why a tiny free $-\text{CHO}$ is always present — making glucose reducing despite being mostly cyclic.

The honest drawing is the **Haworth structure** (the flat hexagon). Fructose does the same trick but C-5 $-\text{OH}$ adds to the C-2 ketone, giving a **five-membered furanose** ring (named after furan).

### Disaccharides and the glycosidic linkage

Join two monosaccharides by eliminating water between an $-\text{OH}$ of one and the anomeric $-\text{OH}$ of the other; the resulting bridge through oxygen is the **glycosidic linkage** $-\text{O}-$. The reducing-vs-non-reducing rule now becomes mechanical:

> If the glycosidic bond **ties up both anomeric (reducing) carbons**, no free carbonyl can ever form $\Rightarrow$ **non-reducing**. If at least one anomeric carbon stays **free**, it can open to a $-\text{CHO}$ $\Rightarrow$ **reducing**.

The three you must know cold:

| Disaccharide | Built from | Linkage | Reducing? |
|---|---|---|---|
| **Sucrose** | $\alpha$-D-glucose + $\beta$-D-fructose | C1(glucose)–C2(fructose) | **No** (both anomeric C used) |
| **Maltose** | two $\alpha$-D-glucose | C1–C4 | **Yes** (one anomeric C free) |
| **Lactose** | $\beta$-D-galactose + $\beta$-D-glucose | C1(galactose)–C4(glucose) | **Yes** (glucose anomeric C free) |

**Invert sugar.** Sucrose itself is dextrorotatory ($+66.5°$). Hydrolyse it and you get glucose ($+52.5°$) and fructose ($-92.4°$). Fructose's strong laevorotation wins, so the *mixture* is laevorotatory: hydrolysis **inverts the sign of rotation** from $(+)$ to $(-)$. The product is "invert sugar". A classic conceptual question.

### Polysaccharides

- **Starch** — plant storage; a polymer of **$\alpha$-glucose**. Two parts: **amylose** (15–20%, water-soluble, *unbranched*, C1–C4 links) and **amylopectin** (80–85%, insoluble, *branched* with C1–C4 in the chain and C1–C6 at branch points).
- **Cellulose** — plant cell-wall structural material; a *straight* chain of **$\beta$-glucose** joined C1–C4. The $\beta$-link is why humans can't digest it (no enzyme) while we readily digest $\alpha$-linked starch. Same monomer, different glycosidic geometry, completely different biology.
- **Glycogen** — "animal starch"; like amylopectin but *more highly branched*; stored in liver and muscle.

### Proteins: polymers of $\alpha$-amino acids

An **amino acid** carries both $-\text{NH}_2$ and $-\text{COOH}$. The position of the amino group relative to the carboxyl is labelled $\alpha, \beta, \gamma,\dots$; **only $\alpha$-amino acids** ($\text{R}-\overset{\text{NH}_2}{\underset{}{\text{CH}}}-\text{COOH}$) come from protein hydrolysis. There are ~20, distinguished by the side chain $\text{R}$.

- **Classification by side chain:** equal $-\text{NH}_2$ and $-\text{COOH}$ $\to$ **neutral**; more amino $\to$ **basic** (e.g. lysine); more carboxyl $\to$ **acidic** (e.g. glutamic, aspartic acid).
- **Essential vs non-essential:** essential ones (e.g. valine, leucine, lysine) **cannot** be synthesised by the body and must come from diet; non-essential ones the body makes itself.
- **Chirality:** the $\alpha$-carbon is a stereocentre, so all amino acids except **glycine** ($\text{R}=\text{H}$, not chiral) are optically active. Natural ones are mostly **L**.

**The zwitterion.** Because both an acid and a base sit on one molecule, in solution the $-\text{COOH}$ donates a proton to the $-\text{NH}_2$, giving a dipolar **zwitter ion** $\text{H}_3\overset{+}{\text{N}}-\text{CHR}-\text{COO}^-$ — net neutral but doubly charged. This is why amino acids are **high-melting, water-soluble, salt-like** solids, not volatile like simple amines or acids, and why they are **amphoteric** (react with both acid and base). Connect this to acid–base behaviour from [[chem-07-ionic-equilibrium]] and to the amine/carboxyl chemistry of [[chem-29-amines]] and [[chem-28-aldehydes-ketones-acids]].

### Peptide bond and the four levels of structure

The **peptide linkage** is simply an **amide** $-\text{CO}-\text{NH}-$ formed when the $-\text{COOH}$ of one amino acid condenses with the $-\text{NH}_2$ of the next, losing $\text{H}_2\text{O}$. Two residues $\to$ dipeptide, three $\to$ tripeptide, $>10 \to$ polypeptide; a polypeptide with $>100$ residues and mass $>10{,}000\,\text{u}$ is generically a **protein** (the line is fuzzy — insulin, 51 residues, still counts).

Protein architecture is described at four levels:

1. **Primary** — the *sequence* of amino acids. Change one and you have a different protein. Held by **covalent peptide bonds**.
2. **Secondary** — the local folding of the backbone, stabilised by **hydrogen bonds** between the backbone $>\!\text{C}=\text{O}$ and $-\text{N}-\text{H}$. Two motifs: the **$\alpha$-helix** (right-handed coil, H-bond from each residue's $-\text{NH}-$ to the $\text{C}=\text{O}$ of an earlier turn) and the **$\beta$-pleated sheet** (extended strands lying side by side, H-bonded between chains, like pleated drapery).
3. **Tertiary** — the overall 3-D fold of the whole chain, giving **fibrous** (thread-like, insoluble; keratin, myosin) or **globular** (compact spheres, usually soluble; insulin, albumin, most enzymes) shapes. Stabilised by H-bonds, **disulphide ($-\text{S}-\text{S}-$) bridges**, van der Waals and electrostatic forces.
4. **Quaternary** — how several folded sub-units assemble (e.g. haemoglobin's four chains).

**Denaturation.** Heat or a pH change disrupts the H-bonds; the helix uncoils and globules unfold, destroying **secondary and tertiary** structure while leaving the **primary sequence intact** — and the protein loses biological activity. Examples: egg white coagulating on boiling, milk curdling.

### Enzymes — protein catalysts

Almost all enzymes are **globular proteins** that act as **biocatalysts**. They are wildly **specific** (one enzyme, one substrate/reaction) and named by adding **-ase** to the substrate or reaction (maltose $\to$ **maltase**; oxidation–reduction $\to$ **oxidoreductase**). Mechanistically they do exactly what any catalyst does — **lower the activation energy** (this is straight [[chem-10-kinetics]]). For sucrose hydrolysis, $E_a$ falls from $6.22\ \text{kJ mol}^{-1}$ (acid-catalysed) to $2.15\ \text{kJ mol}^{-1}$ with sucrase.

### Vitamins

**Vitamins** are organic compounds needed in *small* dietary amounts; deficiency causes specific diseases. Classified by solubility:

- **Fat-soluble: A, D, E, K** — stored in liver and fat tissue.
- **Water-soluble: B-group and C** — *not* stored (except $\text{B}_{12}$), excreted in urine, so must be supplied regularly.

Deficiency diseases worth memorising: **A** $\to$ xerophthalmia / night blindness; **$\text{B}_1$** (thiamine) $\to$ beri-beri; **$\text{B}_2$** $\to$ cheilosis; **$\text{B}_6$** $\to$ convulsions; **$\text{B}_{12}$** $\to$ pernicious anaemia; **C** (ascorbic acid) $\to$ scurvy; **D** $\to$ rickets/osteomalacia; **E** $\to$ fragile RBCs; **K** $\to$ raised blood-clotting time.

### Nucleic acids — the information polymers

Complete hydrolysis of DNA or RNA yields three things: a **pentose sugar**, **phosphoric acid**, and **nitrogenous heterocyclic bases**.

- **Sugar:** $\beta$-D-**2-deoxyribose** in DNA (no $-\text{OH}$ at C-2′); $\beta$-D-**ribose** in RNA.
- **Bases:** purines **adenine (A)** and **guanine (G)**; pyrimidines **cytosine (C)**, **thymine (T)** and **uracil (U)**. DNA uses A, G, C, **T**; RNA uses A, G, C, **U** (uracil replaces thymine).

Building up the polymer:

> **base + sugar** $=$ **nucleoside** (base joined to C-1′ of the sugar).
> **nucleoside + phosphoric acid** (at C-5′) $=$ **nucleotide**.
> nucleotides linked $5'\!\to\!3'$ through **phosphodiester** bonds $=$ **polynucleotide** (nucleic acid).

Remember the count: nucleo**s**ide = **s**ugar + base (no phosphate); nucleo**t**ide = the above **+** phospha**t**e.

**Structure levels.** The *primary* structure is the **sequence of nucleotides**. The *secondary* structure of DNA is the **Watson–Crick double helix**: two complementary strands wound together, sugar–phosphate backbone outside, bases paired inside through **hydrogen bonds** — **A pairs with T** (2 H-bonds) and **G pairs with C** (3 H-bonds). Complementarity is what lets DNA copy itself faithfully during cell division. **RNA is single-stranded** (it may fold back on itself) and comes in three kinds — **m-RNA, r-RNA, t-RNA** — that carry out protein synthesis.

**Biological function:** DNA is the **reserve of genetic information** and the basis of heredity, self-duplicating during cell division; RNA executes **protein synthesis** using the message encoded in DNA.

### Hormones — intercellular messengers

**Hormones** are chemical messengers made by **endocrine glands** and released into the blood. By chemical type: **steroids** (estrogens, androgens), **polypeptides** (insulin, endorphins), and **amino-acid derivatives** (epinephrine, norepinephrine; thyroxine, an iodinated tyrosine derivative). **Insulin** lowers blood glucose and **glucagon** raises it — an antagonistic pair regulating glucose. Low thyroxine $\to$ hypothyroidism; low dietary iodine $\to$ goitre (countered by iodised salt).

## Worked examples

**Example 1 — reducing or not?** *Is sucrose a reducing sugar? Justify with structure.*

Sucrose is made of $\alpha$-D-glucose and $\beta$-D-fructose joined by a glycosidic bond **between C-1 of glucose and C-2 of fructose** — and C-1 (glucose) and C-2 (fructose) are *exactly* the two anomeric/reducing carbons. With both reducing groups locked in the linkage, no free $-\text{CHO}$ or keto group can ever form. **Sucrose is therefore non-reducing** (fails Fehling's and Tollens'). Contrast maltose: there the C1–C4 link leaves the second glucose's anomeric carbon free, so maltose *is* reducing.

**Example 2 — glucose reactions cascade.** *Identify A, B, C: glucose $\xrightarrow{\text{HI},\,\Delta}$ A; glucose $\xrightarrow{\text{Br}_2/\text{H}_2\text{O}}$ B; glucose $\xrightarrow{\text{dil. HNO}_3}$ C.*

- **A:** Hot HI strips all oxygen and straightens the chain $\to$ **$n$-hexane** ($\text{C}_6\text{H}_{14}$).
- **B:** Bromine water is a *mild* oxidant — it oxidises only the aldehyde $-\text{CHO}\to-\text{COOH}$, giving **gluconic acid** $\text{HOOC}-(\text{CHOH})_4-\text{CH}_2\text{OH}$.
- **C:** Dilute nitric acid is *stronger* — it oxidises **both** the $-\text{CHO}$ and the terminal $-\text{CH}_2\text{OH}$ to $-\text{COOH}$, giving the dicarboxylic **saccharic (glucaric) acid** $\text{HOOC}-(\text{CHOH})_4-\text{COOH}$. The fact that B is a mono- and C a di-acid is the evidence that glucose has one $-\text{CHO}$ and one primary $-\text{OH}$ at opposite ends.

**Example 3 — counting H-bonds in DNA.** *A DNA double helix contains 20% adenine (by base count). What percentage is guanine?*

By Chargaff/Watson–Crick complementarity, $\%\text{A}=\%\text{T}$ and $\%\text{G}=\%\text{C}$, and all four sum to 100%. So $\%\text{A}=\%\text{T}=20\%$, accounting for $40\%$. The remaining $60\%$ is split equally between G and C:
$$\%\text{G}=\%\text{C}=\frac{60}{2}=30\%.$$
(And since A–T uses 2 H-bonds while G–C uses 3, a G-C-rich DNA is more thermally stable — a favourite reasoning twist.)

**Example 4 — zwitterion and isoelectric reasoning.** *Glycine melts around 233 °C and is water-soluble, whereas its chloro-analogue (a haloacid of similar mass) is a low-melting, less soluble solid. Why? And what is glycine's net charge in a strongly acidic solution?*

Glycine exists as the **zwitterion** $\text{H}_3\overset{+}{\text{N}}-\text{CH}_2-\text{COO}^-$ in the solid and in neutral water. These full opposite charges create strong **ionic/electrostatic lattice forces** — like a salt — giving a high melting point and good solubility, unlike an ordinary covalent haloacid. In **strongly acidic** solution the carboxylate $-\text{COO}^-$ grabs a proton to become $-\text{COOH}$, while the $-\overset{+}{\text{N}}\text{H}_3$ stays protonated. The molecule is now $\text{H}_3\overset{+}{\text{N}}-\text{CH}_2-\text{COOH}$, carrying a **net positive charge**, so it migrates toward the cathode in electrophoresis — illustrating the amphoteric, pH-dependent behaviour rooted in [[chem-07-ionic-equilibrium]].

## Common traps

- **D/L ≠ (+)/(−).** D and L are *configuration* (geometry at the lowest stereocentre vs glyceraldehyde); $(+)/(-)$ is the *experimentally measured* optical rotation. D-fructose is laevorotatory; never infer one from the other.
- **"All monosaccharides are reducing."** True — *including ketoses* like fructose (under basic Tollens'/Fehling's conditions a ketose isomerises to an aldose). Don't call fructose non-reducing.
- **Sucrose is the only common non-reducing disaccharide** here. Maltose and lactose are both reducing. The deciding question is always: *is an anomeric carbon left free?*
- **Bromine water vs nitric acid on glucose.** Mild $\text{Br}_2/\text{H}_2\text{O}$ $\to$ mono-acid (gluconic, only $-\text{CHO}$ oxidised). Strong dil. $\text{HNO}_3$ $\to$ di-acid (saccharic, both ends oxidised). Mixing these up loses easy marks.
- **Starch vs cellulose.** Both are glucose polymers; the difference is $\alpha$-linkage (starch, digestible, helical, branched in amylopectin) vs $\beta$-linkage (cellulose, indigestible, straight). Glycogen ≈ heavily branched amylopectin.
- **Nucleoside vs nucleotide.** Nucleoside = base + sugar (no phosphate); nucleotide = base + sugar + phosphate. The phospha**t**e goes with the nucleo**t**ide.
- **Base pairing direction.** A–T (DNA) / A–U (RNA) and G–C, *always purine with pyrimidine*. Uracil is RNA's substitute for thymine; deoxyribose (no 2′-OH) is DNA's sugar.
- **Denaturation keeps the primary structure.** Only 2°/3°/4° are destroyed; the peptide *sequence* survives because peptide bonds are covalent.
- **Anomers vs enantiomers.** Anomers differ *only* at the anomeric (C-1) carbon and are diastereomers, not mirror images. $\alpha$- and $\beta$-glucose are anomers, not enantiomers.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — Why is maltose a reducing sugar but sucrose is not, even though both are disaccharides?</summary>

In sucrose the glycosidic bond joins glucose's C-1 to fructose's C-2 — *both* anomeric (reducing) carbons are tied up, so no free carbonyl can form. In maltose the C1–C4 link leaves the second glucose's anomeric C-1 free to open into a $-\text{CHO}$, so it reduces Fehling's/Tollens'. The rule: a free anomeric carbon $\Rightarrow$ reducing.

</details>

<details class="check"><summary>Checkpoint 2 — Boiling an egg makes the white turn solid and lose its function. Which levels of protein structure are destroyed, and which survives?</summary>

This is **denaturation**: heat breaks the hydrogen bonds (and weak interactions) that hold the **secondary, tertiary (and quaternary)** structure, so the helices/folds collapse and activity is lost. The **primary structure** — the covalently bonded amino-acid sequence — remains intact.

</details>

<details class="check"><summary>Checkpoint 3 — A nucleotide from DNA containing thymine is fully hydrolysed. Name the three products.</summary>

A DNA nucleotide = base + sugar + phosphate, so hydrolysis gives **thymine** (the base), **$\beta$-D-2-deoxyribose** (DNA's sugar — note "deoxy", not ribose), and **phosphoric acid** $\text{H}_3\text{PO}_4$.

</details>

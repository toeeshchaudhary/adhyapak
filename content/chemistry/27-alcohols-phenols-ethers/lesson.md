# Alcohols, Phenols & Ethers

> Spirit that polishes furniture, the antiseptic phenol that Lister used to sterilise surgery, the diethyl ether that knocked out patients before modern anaesthesia, and the ethanol in every glass of wine — three families of compounds, all born by hanging an oxygen onto a carbon skeleton, and all examinable to the last electron-pushing arrow.

**Prerequisites:** [[chem-26-haloalkanes-haloarenes]]

## The big idea

Take a hydrocarbon and replace one hydrogen with an $\text{–OH}$ group. If that $\text{–OH}$ sits on an ordinary ($sp^3$) carbon of an aliphatic skeleton, you have an **alcohol** ($\text{R–OH}$). If it sits directly on an aromatic ($sp^2$) ring carbon, you have a **phenol** ($\text{Ar–OH}$). Now instead, replace the H of that $\text{–OH}$ with a carbon group: $\text{R–O–R}'$ — an **ether**, oxygen bridging two carbon fragments.

That one oxygen atom changes everything. It carries **two lone pairs** (so the molecule can act as a base and a nucleophile), it makes the $\text{O–H}$ bond **polar** (so the molecule is weakly acidic), and it lets molecules **hydrogen-bond** to each other and to water (so boiling points soar and small members dissolve freely). Almost every reaction in this chapter is just one of two cleavages: break the **O–H bond** (acidity, ester/ether formation) or break the **C–O bond** (substitution, dehydration). Keep asking *"which bond is breaking?"* and the whole chapter organises itself.

## Build-up

### Classification — knowing the family before the reactions

**Alcohols** are mono-, di-, tri- or **polyhydric** by the number of $\text{–OH}$ groups (ethanol is monohydric; ethane-1,2-diol "glycol" dihydric; propane-1,2,3-triol "glycerol" trihydric). Monohydric alcohols with the $\text{–OH}$ on an $sp^3$ carbon are **primary ($1°$), secondary ($2°$) or tertiary ($3°$)** depending on how many carbons attach to that carbinol carbon. Special cases: **allylic** ($\text{–OH}$ on a carbon next to $\text{C=C}$) and **benzylic** ($\text{–OH}$ on a carbon next to a ring) — both still $sp^3$. If the $\text{–OH}$ is on an $sp^2$ carbon of a $\text{C=C}$, it is a **vinylic alcohol** (enol), which is unstable and tautomerises to a carbonyl.

**Phenols** likewise come mono-, di-, trihydric (benzene-1,2-diol = catechol, 1,3 = resorcinol, 1,4 = hydroquinone).

**Ethers** are **symmetrical/simple** if both groups are the same ($\text{C}_2\text{H}_5\text{OC}_2\text{H}_5$) and **unsymmetrical/mixed** if different ($\text{C}_2\text{H}_5\text{OCH}_3$).

### Nomenclature — the suffix and the locant

For alcohols, take the alkane, drop the final **"e"**, add **"ol"**, and number the longest chain from the end nearest $\text{–OH}$ so the $\text{–OH}$ gets the lowest locant: $\text{CH}_3\text{CH}_2\text{CH}_2\text{OH}$ = propan-1-ol. For polyols keep the "e": $\text{HOCH}_2\text{CH}_2\text{OH}$ = ethane-1,2-diol. Phenol is its own IUPAC name; substituted ones use 2-/3-/4- (ortho/meta/para in common usage): 2-methylphenol = $o$-cresol. Ethers are named **alkoxyalkane**, the smaller group becoming the alkoxy prefix on the larger parent chain: $\text{CH}_3\text{OCH}_2\text{CH}_3$ = methoxyethane; $\text{C}_6\text{H}_5\text{OCH}_3$ = methoxybenzene (anisole).

### Structure — why the angles differ

In all three, oxygen is roughly $sp^3$ with two bond pairs and two lone pairs. In **alcohols** the $\text{C–O–H}$ angle ($\approx 108.9°$) is slightly **less** than tetrahedral — lone-pair–lone-pair repulsion squeezes it. In **ethers** the $\text{C–O–C}$ angle is slightly **greater** than tetrahedral ($\approx 111.7°$) because the two bulky R groups push apart. In **phenol** the $\text{C–O}$ bond (136 pm) is **shorter** than in methanol (143 pm): the $sp^2$ ring carbon is more electronegative, and the oxygen lone pair conjugates into the ring, giving **partial double-bond character** to the $\text{C–O}$ bond. This conjugation is the master key to phenol's whole chemistry. (For the resonance/hybridisation language, see [[chem-04-bonding]] and [[chem-24-goc]].)

### Preparation of alcohols

**(1) From alkenes.**

*Acid-catalysed hydration* adds $\text{H–OH}$ across $\text{C=C}$ by **Markovnikov's rule** (OH to the more substituted carbon) via a carbocation. Three steps: protonate the alkene to a carbocation, water attacks it, then deprotonate.

$$\text{CH}_2{=}\text{CH}_2 + \text{H}_2\text{O} \xrightarrow{\text{H}^+} \text{CH}_3\text{CH}_2\text{OH}$$

Because it goes through a carbocation, watch for **rearrangements** and the fact that the major product follows Markovnikov.

*Hydroboration–oxidation* (H. C. Brown) gives the **anti-Markovnikov** alcohol and **no rearrangement**: diborane $(\text{BH}_3)_2$ adds with boron going to the **less hindered** carbon (the one with more H's), then $\text{H}_2\text{O}_2/\text{OH}^-$ replaces boron with $\text{–OH}$ with retention.

$$3\,\text{CH}_3\text{CH}{=}\text{CH}_2 \xrightarrow{(\text{BH}_3)_2} (\text{CH}_3\text{CH}_2\text{CH}_2)_3\text{B} \xrightarrow{\text{H}_2\text{O}_2,\,\text{OH}^-} 3\,\text{CH}_3\text{CH}_2\text{CH}_2\text{OH}$$

So propene gives **propan-1-ol** (anti-Markovnikov), whereas hydration would give propan-2-ol.

**(2) From carbonyl compounds.** Reduction of **aldehydes → primary alcohols** and **ketones → secondary alcohols**, using $\text{H}_2$/Ni-Pt-Pd, or $\text{NaBH}_4$, or $\text{LiAlH}_4$. **Carboxylic acids and esters** are reduced to **primary** alcohols by the strong reagent $\text{LiAlH}_4$:

$$\text{RCOOH} \xrightarrow[\;(ii)\,\text{H}_2\text{O}\;]{(i)\,\text{LiAlH}_4} \text{RCH}_2\text{OH}$$

**(3) From Grignard reagents** (link to [[chem-26-haloalkanes-haloarenes]], where $\text{RMgX}$ is made). The carbanion-like R adds to a carbonyl, then hydrolysis gives the alcohol. The carbonyl chosen sets the class:

- methanal (HCHO) → **primary** alcohol
- any other aldehyde → **secondary** alcohol
- ketone → **tertiary** alcohol

$$\text{R'CHO} \xrightarrow{\text{RMgX}} \text{R'CH(OMgX)R} \xrightarrow{\text{H}_2\text{O}} \text{R'CH(OH)R}$$

### Preparation of phenols

- **From haloarenes:** chlorobenzene + NaOH at **623 K, 320 atm** (Dow process) → sodium phenoxide, then acidify.
- **From benzenesulphonic acid:** benzene + oleum → benzenesulphonic acid; fuse with molten NaOH → sodium phenoxide; acidify.
- **From diazonium salts:** aniline + $\text{NaNO}_2/\text{HCl}$ at 273–278 K → benzenediazonium chloride; warm with water → phenol $+ \text{N}_2$.
- **From cumene (industrial, most phenol made this way):** cumene (isopropylbenzene) + air → cumene hydroperoxide; dilute acid → **phenol + acetone** (acetone is the valuable by-product).

### Physical properties — hydrogen bonding rules everything

Boiling points **rise** with carbon number (more van der Waals area) and **fall** with branching (less surface area). Crucially, alcohols and phenols boil **much higher** than hydrocarbons, ethers and haloalkanes of similar mass, because of **intermolecular H-bonding** through $\text{O–H}\cdots\text{O}$. Ethanol (b.p. 351 K) vastly outboils propane (231 K) of nearly equal mass; methoxymethane (the ether isomer, no $\text{O–H}$) sits in between (248 K). Solubility in water also comes from H-bonding to water and **decreases** as the hydrophobic R group grows — small alcohols are fully miscible, higher ones are not. Ethers, lacking $\text{O–H}$, boil like alkanes but dissolve like alcohols of equal mass (their oxygen still H-bonds *to water*).

### Chemical reactions — acidity (cleaving the O–H bond)

**Acidity of alcohols.** The polar $\text{O–H}$ can release $\text{H}^+$, so alcohols are very weak **Brønsted acids** (and bases too, via the O lone pairs). Electron-releasing groups raise electron density on O and **weaken** the acid, so:

$$\text{water} > 1° > 2° > 3° \text{ alcohol} \quad(\text{acid strength})$$

Alcohols are **weaker acids than water**; equivalently, **alkoxides are stronger bases than $\text{OH}^-$**. They react with active metals (Na, K, Al) to give alkoxides + $\text{H}_2$, but **not** with NaOH.

**Acidity of phenols.** Phenol ($\text{p}K_a \approx 10$) is about a **million times** more acidic than ethanol ($\text{p}K_a \approx 16$) and even reacts with aqueous NaOH:

$$\text{C}_6\text{H}_5\text{OH} + \text{NaOH} \rightarrow \text{C}_6\text{H}_5\text{O}^-\text{Na}^+ + \text{H}_2\text{O}$$

Why? The **phenoxide ion** spreads its negative charge into the ring by resonance (delocalised over O and the ortho/para carbons), so it is far more stable than an alkoxide where the charge is stuck on one oxygen. **Electron-withdrawing groups (especially $\text{–NO}_2$ at $o$/$p$)** delocalise the charge further and **boost** acidity; electron-releasing groups ($\text{–CH}_3$, as in cresols) **lower** it. Hence acid strength climbs:

$$\text{ethanol} < p\text{-cresol} < \text{phenol} < p\text{-nitrophenol} < 2{,}4\text{-dinitrophenol} < \underbrace{2{,}4{,}6\text{-trinitrophenol}}_{\text{picric acid}}$$

(This is the same resonance/inductive reasoning as in [[chem-07-ionic-equilibrium]] and the substituent effects of [[chem-24-goc]].)

### Esterification (also O–H cleavage)

Alcohols **and** phenols react with carboxylic acids, acid chlorides, and anhydrides to form **esters** (full machinery in [[chem-28-aldehydes-ketones-acids]]). With acids/anhydrides a little conc. $\text{H}_2\text{SO}_4$ is used (reversible, so water is removed); with acid chlorides, **pyridine** soaks up the HCl and drives it forward. Introducing the acetyl ($\text{CH}_3\text{CO–}$) group is **acetylation**; acetylation of salicylic acid gives **aspirin**.

$$\text{R/Ar–OH} + \text{R'COCl} \xrightarrow{\text{pyridine}} \text{R/Ar–OCOR'} + \text{HCl}$$

### Reactions of alcohols cleaving the C–O bond

**(1) With hydrogen halides:** $\text{ROH} + \text{HX} \rightarrow \text{R–X} + \text{H}_2\text{O}$. Reactivity ranks **HI > HBr > HCl** and **$3° > 2° > 1°$ alcohol**. The **Lucas test** (conc. HCl + $\text{ZnCl}_2$) distinguishes them: $3°$ gives immediate turbidity, $2°$ in ~5 min, $1°$ not at room temperature.

**(2) With $\text{PCl}_3$/$\text{PBr}_3$/$\text{SOCl}_2$:** clean conversions to alkyl halides (see [[chem-26-haloalkanes-haloarenes]]); $\text{SOCl}_2$ is favoured because its by-products ($\text{SO}_2$, HCl) escape as gases.

**(3) Dehydration → alkenes.** Heat with conc. $\text{H}_2\text{SO}_4$ (e.g. ethanol at **443 K**) to eliminate water (E1, via carbocation). Ease of dehydration follows carbocation stability:

$$3° > 2° > 1°$$

The product follows **Saytzeff** (more substituted alkene major), and because a carbocation forms, **hydride/alkyl shifts can rearrange** the skeleton — a classic trap. Mechanism: protonate $\text{–OH}$ → lose water to give carbocation (slow, rate-determining) → lose $\text{H}^+$ from the adjacent carbon to form the $\text{C=C}$.

**(4) Oxidation / dehydrogenation.** Forms a $\text{C=O}$ by removing one H from C and one from O:

- $1°$ alcohol $\xrightarrow{\text{mild, } \text{PCC or CrO}_3}$ **aldehyde**; $\xrightarrow{\text{strong, } \text{KMnO}_4}$ **carboxylic acid**. **PCC** (pyridinium chlorochromate) stops cleanly at the aldehyde.
- $2°$ alcohol $\xrightarrow{\text{CrO}_3}$ **ketone**.
- $3°$ alcohol: **resists** oxidation (no H on the carbinol carbon); only forced cleavage breaks C–C bonds.
- Catalytic **dehydrogenation** over hot **Cu at 573 K**: $1° \to$ aldehyde, $2° \to$ ketone, but $3° \to$ alkene (dehydration, since it has no carbinol H).

### Reactions of phenols only — the activated ring

The $\text{–OH}$ donates electron density into the ring (resonance), making it **strongly activated** and **$o$/$p$-directing** toward electrophilic aromatic substitution (the EAS rules of [[chem-25-hydrocarbons]]).

- **Nitration:** dilute $\text{HNO}_3$, 298 K → mixture of $o$- and $p$-nitrophenol (separable by steam distillation — $o$ is **steam-volatile** thanks to **intramolecular** H-bonding (chelation), while $p$ self-associates intermolecularly). Conc. $\text{HNO}_3$ → **picric acid** (2,4,6-trinitrophenol).
- **Halogenation:** with $\text{Br}_2$ in low-polarity solvent (CHCl₃/CS₂) at low T → mono-bromophenol; with **bromine water** → instant white ppt of **2,4,6-tribromophenol** (no Lewis acid needed — the ring is that activated).
- **Sulphonation:** phenol + conc. $\text{H}_2\text{SO}_4$ shows a neat **temperature switch**. At low temperature (**298 K**) the $o$-product (2-hydroxybenzenesulphonic acid) dominates; on heating (**373 K**) the $p$-product (4-hydroxybenzenesulphonic acid) takes over. The reason is that sulphonation is **reversible** — given enough heat the system relaxes from the kinetically-favoured $ortho$ to the thermodynamically more stable, less crowded $para$ isomer. This ortho-at-cold, para-at-hot pattern is a favourite exam point.
- **Kolbe's reaction:** sodium phenoxide + $\text{CO}_2$ (a weak electrophile) under pressure → **salicylic acid** (2-hydroxybenzoic acid, the precursor of aspirin).
- **Reimer–Tiemann reaction:** phenol + $\text{CHCl}_3$ + NaOH inserts a **$\text{–CHO}$** at the ortho position → **salicylaldehyde** (via a $\text{:CCl}_2$ carbene intermediate, then hydrolysis).
- **With zinc dust:** phenol → benzene (loses the OH).
- **Oxidation:** with chromic acid → **benzoquinone** (a conjugated diketone); in air, phenols slowly darken to quinones.

### Ethers

**Preparation. (1) Dehydration of alcohols** at **lower** temperature (ethanol at **413 K**, not 443 K) gives the ether by an $S_N2$ attack of one alcohol on a protonated alcohol — good for **primary, unhindered** groups only; secondary/tertiary alcohols eliminate to alkenes instead, so this is hopeless for mixed/branched ethers.

**(2) Williamson synthesis** — the general lab method (both symmetrical and unsymmetrical): a sodium **alkoxide/aryloxide** does $S_N2$ on a **primary** alkyl halide.

$$\text{R–X} + \text{R'–O}^-\text{Na}^+ \rightarrow \text{R–O–R'} + \text{NaX}$$

The catch: alkoxides are **strong bases** too, so with $2°$/$3°$ halides **elimination wins**. Therefore always pair the **bulkier group as the alkoxide** with the **less hindered ($1°$) group as the halide**. E.g. for *tert*-butyl methyl ether use $(\text{CH}_3)_3\text{CO}^-\text{Na}^+ + \text{CH}_3\text{Br}$ — never $\text{CH}_3\text{O}^-\text{Na}^+ + (\text{CH}_3)_3\text{C–Br}$ (that gives only isobutylene). Phenols work as the phenoxide partner (giving anisole-type aryl alkyl ethers).

**Physical properties:** weakly polar, **no $\text{O–H}$**, so b.p. ≈ alkanes of equal mass, far below alcohols; water-solubility resembles isomeric alcohols (O still H-bonds to water).

**Reactions. (1) C–O cleavage by HX.** Ethers are the least reactive group, but **hot conc. HI/HBr** cleaves them (reactivity **HI > HBr > HCl**). Mechanism: protonate the ether O, then halide attacks.

- For a **dialkyl** ether the halide attacks the **less hindered ($1°$/lower) carbon by $S_N2$**, so that lower group becomes the **alkyl halide** and the bulkier becomes the alcohol. With excess HI and heat, the alcohol is converted to a second alkyl iodide too.
- If one group is **tertiary**, it leaves as a **stable carbocation ($S_N1$)** — the *tertiary* halide forms and methanol is released ($(\text{CH}_3)_3\text{C–OCH}_3 + \text{HI} \to (\text{CH}_3)_3\text{CI} + \text{CH}_3\text{OH}$).
- For **alkyl aryl ethers (anisole)**, the $\text{O–C(aryl)}$ bond is **strong** (partial double-bond character), so cleavage always breaks the **alkyl–O** bond: anisole + HI → **phenol + $\text{CH}_3\text{I}$** (never iodobenzene, because the $sp^2$ ring carbon can't do $S_N2/S_N1$).

**(2) Electrophilic substitution on aryl ethers.** The **$\text{–OR}$ group activates** the ring and is **$o$/$p$-directing** like $\text{–OH}$. Anisole brominates (in ethanoic acid, no catalyst needed) mainly **para (90%)**, and undergoes Friedel–Crafts alkylation/acylation and nitration, all $o$/$p$.

### Commercially important alcohols

**Methanol** ($\text{CH}_3\text{OH}$, "wood spirit"): made by catalytic hydrogenation of CO over $\text{ZnO–Cr}_2\text{O}_3$; highly poisonous — oxidised in the body to methanal then methanoic acid, causing blindness/death (treated with IV ethanol, which competes for the enzyme). **Ethanol**: by **fermentation** of sugars (invertase → glucose/fructose; zymase → ethanol, capped at ~14% as zymase is then inhibited) or industrially by hydration of ethene. **Denatured** alcohol is made undrinkable with copper sulphate + pyridine.

## Worked examples

**Example 1 — regiochemistry of two hydration routes.** What is the major product when propene is treated with (a) dilute $\text{H}_2\text{SO}_4$ and water, (b) $(\text{BH}_3)_2$ then $\text{H}_2\text{O}_2/\text{OH}^-$?

(a) Acid hydration is **Markovnikov**: $\text{H}^+$ adds to the terminal $\text{CH}_2$, the cation sits on the **central** carbon (more stable $2°$ cation), water attacks there → **propan-2-ol**, $\text{CH}_3\text{CH(OH)CH}_3$.
(b) Hydroboration is **anti-Markovnikov** with no rearrangement: boron (then OH) goes to the **terminal** carbon → **propan-1-ol**, $\text{CH}_3\text{CH}_2\text{CH}_2\text{OH}$. Same alkene, opposite alcohols — this regiochemical contrast is a JEE favourite.

**Example 2 — ordering acidity.** Arrange in increasing acid strength: propan-1-ol, 2,4,6-trinitrophenol, 3-nitrophenol, 3,5-dinitrophenol, phenol, 4-methylphenol.

Alcohols are the weakest (no resonance stabilisation of the anion). Among phenols, electron-**releasing** $\text{–CH}_3$ lowers acidity below phenol, while each electron-**withdrawing** $\text{–NO}_2$ raises it (more so at $o$/$p$). Order:

$$\text{propan-1-ol} < \text{4-methylphenol} < \text{phenol} < \text{3-nitrophenol} < \text{3,5-dinitrophenol} < \text{2,4,6-trinitrophenol}$$

The picric acid sits at the top — three $\text{–NO}_2$ groups make it essentially a strong acid.

**Example 3 — ether cleavage with HI.** Give the products of (a) $(\text{CH}_3)_3\text{C–O–CH}_3 + \text{HI}$ and (b) $\text{C}_6\text{H}_5\text{–O–CH}_3 + \text{HI}$.

(a) One group is **tertiary**, so after protonation the C–O on the *tert*-butyl side breaks to give the stable $3°$ carbocation ($S_N1$). The cation grabs $\text{I}^-$ → **(CH₃)₃C–I** (2-iodo-2-methylpropane) + **CH₃OH** (methanol).
(b) Anisole: the $\text{O–C}_6\text{H}_5$ bond is strong (partial double bond), so cleavage breaks the **methyl–O** bond by $S_N2$ → **phenol + CH₃I**. Phenol does **not** react further to give iodobenzene because its $sp^2$ ring carbon can't undergo nucleophilic substitution.

**Example 4 — designing a Williamson synthesis with a rearrangement check.** (i) How would you make 2-ethoxy-2-methylpropane (*tert*-butyl ethyl ether)? (ii) When 3-methylbutan-2-ol reacts with HBr, why is the major product 2-bromo-2-methylbutane?

(i) Williamson must use a **primary halide** with the **bulky alkoxide**: combine **sodium *tert*-butoxide $(\text{CH}_3)_3\text{CO}^-\text{Na}^+$ + ethyl bromide $\text{C}_2\text{H}_5\text{Br}$**. The reverse (ethoxide + *tert*-butyl bromide) would give only 2-methylprop-1-ene by elimination.

(ii) $\text{HBr}$ protonates the $\text{–OH}$, water leaves to give a **secondary** carbocation at C-2. But a **hydride shift** from the adjacent C-3 (which bears the methyl branch) converts it into a more stable **tertiary** carbocation at C-3. $\text{Br}^-$ then attacks there, giving **2-bromo-2-methylbutane** — a textbook carbocation rearrangement, exactly the kind flagged in [[chem-26-haloalkanes-haloarenes]].

## Common traps

- **Markovnikov vs anti-Markovnikov:** acid hydration and HX give Markovnikov (OH/X to more substituted C); **hydroboration–oxidation gives the opposite** and never rearranges. Don't mix them up.
- **Carbocation rearrangements** in dehydration and HX reactions of $2°$ alcohols — always check whether a hydride/methyl shift makes a more stable cation before writing the product.
- **Phenol acidity comes from the *phenoxide* resonance, not phenol resonance.** And $-\text{NO}_2$ helps only from **$o$/$p$**, not meta (no direct charge delocalisation onto the carbon bearing the group from meta).
- **Tertiary alcohols don't oxidise** to a carbonyl (no carbinol H). On hot Cu a $3°$ alcohol **dehydrates** to an alkene, while $1°/2°$ dehydrogenate to carbonyls.
- **Williamson direction:** bulky group = alkoxide, $1°$ group = halide. Pairing a $3°$ halide with an alkoxide gives **only the alkene**.
- **Anisole/alkyl aryl ether + HI gives phenol + alkyl iodide, never iodobenzene** — the aryl C–O bond doesn't break.
- **$o$-nitrophenol is steam-volatile** (intramolecular H-bond), $p$-nitrophenol is not (intermolecular association) — the basis of separating them by steam distillation.
- **Lucas test timing:** $3°$ immediate, $2°$ minutes, $1°$ no reaction at RT — and it works only because the alcohol is soluble in Lucas reagent but the halide turns it turbid.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — Which alcohol does each give: (a) catalytic hydrogenation of butanal, (b) methylmagnesium bromide on propanone followed by hydrolysis?</summary>

(a) Butanal is an **aldehyde** → reduction gives a **primary** alcohol, **butan-1-ol** ($\text{CH}_3\text{CH}_2\text{CH}_2\text{CH}_2\text{OH}$).
(b) Grignard on a **ketone** (propanone) gives a **tertiary** alcohol: $\text{CH}_3\text{MgBr}$ adds a methyl → **2-methylpropan-2-ol** ($(\text{CH}_3)_3\text{COH}$). Aldehyde→1°/2°, ketone→3° is the rule.

</details>

<details class="check"><summary>Checkpoint 2 — Why is phenol about a million times more acidic than ethanol?</summary>

Losing $\text{H}^+$ from phenol gives **phenoxide**, whose negative charge is **delocalised** by resonance over the oxygen and the ortho/para ring carbons, making the anion much more stable. Ethoxide's charge is **localised** on one oxygen, so ethanol is far less willing to ionise. More stable conjugate base ⇒ stronger acid ($\text{p}K_a$ ~10 vs ~16).

</details>

<details class="check"><summary>Checkpoint 3 — Predict the product of anisole + Br₂ in ethanoic acid, and of anisole + HI.</summary>

With $\text{Br}_2$/ethanoic acid (no catalyst needed — $\text{–OCH}_3$ activates the ring), electrophilic substitution gives mainly **para-bromoanisole** (~90%). With **HI**, the alkyl–O bond breaks: **phenol + CH₃I** (never iodobenzene, since the aryl–O bond is strengthened by partial double-bond character and the $sp^2$ ring carbon resists nucleophilic substitution).

</details>

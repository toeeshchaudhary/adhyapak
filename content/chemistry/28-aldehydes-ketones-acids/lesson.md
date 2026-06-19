# Aldehydes, Ketones & Carboxylic Acids

> The smell of cinnamon (an aldehyde), the tang of vinegar (acetic acid), the nail-polish bite of acetone (a ketone), and the formalin that preserves a frog in your biology lab — all of organic chemistry's most useful reactions live in one tiny piece of structure: the **carbon–oxygen double bond**. Master $\text{C}=\text{O}$ and you unlock half of organic JEE.

**Prerequisites:** [[chem-27-alcohols-phenols-ethers]]

## The big idea

Take a carbon atom and double-bond it to an oxygen. That's the **carbonyl group**, $>\!\text{C}=\text{O}$. Oxygen is far more electronegative than carbon, so it hogs the shared electrons: the carbon goes $\delta^+$ (electron-poor, **electrophilic**) and the oxygen goes $\delta^-$ (electron-rich). That single polarity is the engine of this whole chapter.

$$\overset{\delta^+}{\text{C}}=\overset{\delta^-}{\text{O}}$$

Three families share this engine, distinguished only by *what else* hangs off the carbonyl carbon:

- **Aldehyde** $-\text{CHO}$: carbonyl carbon carries at least one **H**. (e.g. $\text{CH}_3\text{CHO}$, acetaldehyde)
- **Ketone** $>\!\text{C}=\text{O}$: carbonyl carbon carries **two carbons**. (e.g. $\text{CH}_3\text{COCH}_3$, acetone)
- **Carboxylic acid** $-\text{COOH}$: carbonyl carbon also carries an $-\text{OH}$. (e.g. $\text{CH}_3\text{COOH}$, acetic acid)

Here is the storyline of the chapter in one line: **aldehydes and ketones love nucleophiles** (something electron-rich attacks the $\delta^+$ carbon), while **carboxylic acids love to give up their $-\text{OH}$ proton** (the most acidic ordinary organic compounds you'll meet). Everything else is detail built on these two instincts.

## Build-up

### Nomenclature — naming the three families

**Aldehydes** (IUPAC): drop the final *-e* of the alkane and add *-al*. Methanal ($\text{HCHO}$), ethanal ($\text{CH}_3\text{CHO}$), propanal. The $-\text{CHO}$ carbon is **always C-1** — you never need a locant for it. Common names borrow from the corresponding acid: form**ic** acid → form**aldehyde**, acet**ic** → acet**aldehyde**.

**Ketones**: suffix *-one*, and number the chain to give the carbonyl the lowest locant: pentan-**2**-one. Common name = name both alkyl groups + "ketone": ethyl methyl ketone. Acetone ($\text{CH}_3\text{COCH}_3$, propan-2-one) is the simplest.

**Carboxylic acids**: suffix *-oic acid*, $-\text{COOH}$ carbon is C-1. Methanoic (formic), ethanoic (acetic), benzene­carboxylic = **benzoic acid** ($\text{C}_6\text{H}_5\text{COOH}$). For two acid groups: *-dioic acid* (ethanedioic = oxalic, hexanedioic = adipic).

### Structure of the carbonyl — why it behaves as it does

The carbonyl carbon is $sp^2$ **hybridised**: three $\sigma$-bonds in a plane at $\sim 120^\circ$, plus one $\pi$-bond from the sideways overlap of the leftover $p$ orbitals (just like the C=C of an alkene — see [[chem-25-hydrocarbons]] — but polarised). This planar, trigonal geometry leaves the $\delta^+$ carbon **open on both faces** for attack. The $\text{C}=\text{O}$ bond is **stronger and shorter** than $\text{C}=\text{C}$, and crucially **polar**, which is why carbonyls undergo *nucleophilic* addition while alkenes undergo *electrophilic* addition. (The $\delta^+/\delta^-$ language and inductive/resonance reasoning all come from [[chem-24-goc]].)

### Preparing aldehydes and ketones

**Common routes (oxidation / dehydrogenation of alcohols)** — from [[chem-27-alcohols-phenols-ethers]]: $1^\circ$ alcohol $\to$ aldehyde, $2^\circ$ alcohol $\to$ ketone. Mild **PCC** ($\text{PCC}/\text{CH}_2\text{Cl}_2$) stops a $1^\circ$ alcohol at the aldehyde; ordinary $\text{KMnO}_4$/$\text{K}_2\text{Cr}_2\text{O}_7$ over-oxidises it to the acid.

**Aldehyde-specific routes (the JEE favourites):**

- **Rosenmund reduction**: acyl chloride $+\ \text{H}_2$, catalyst **Pd–BaSO₄** (poisoned to stop at the aldehyde).
$$\text{RCOCl} + \text{H}_2 \xrightarrow{\text{Pd-BaSO}_4} \text{RCHO} + \text{HCl}$$
- **Stephen reaction**: nitrile $\to$ aldehyde, via $\text{SnCl}_2/\text{HCl}$ then hydrolysis. ($\text{RCN} \to \text{RCH=NH} \to \text{RCHO}$.) Also done with **DIBAL-H** ($1$ equivalent, low temperature).
- **Aldehyde from an ester (DIBAL-H)**: an ester is "over-reduced" to a $1^\circ$ alcohol by $\text{LiAlH}_4$, but the gentle hydride **DIBAL-H** ($\text{(i-Bu)}_2\text{AlH}$, $1$ equivalent, $-78\,^\circ\text{C}$) stops cleanly at the **aldehyde**. The trick is that DIBAL-H delivers just *one* hydride to give a stable aluminium intermediate that only collapses to $\text{RCHO}$ on aqueous work-up, so it cannot reduce further. (Same reagent, same "stop halfway" idea as the nitrile case above.) $$\text{RCOOR'} \xrightarrow{\text{DIBAL-H},\,-78\,^\circ\text{C}} \text{RCHO} + \text{R'OH}$$
- **Etard reaction**: toluene $+\ \text{CrO}_2\text{Cl}_2$ (chromyl chloride) $\to$ benzaldehyde (via a chromium complex, then hydrolysis). Side-chain methyl becomes $-\text{CHO}$, **not** $-\text{COOH}$.
- Toluene $\to$ benzaldehyde also via **side-chain chlorination** ($\text{Cl}_2/h\nu$ to $\text{C}_6\text{H}_5\text{CHCl}_2$, then hydrolysis), or **Gattermann–Koch** (benzene $+\ \text{CO}+\text{HCl}$, $\text{AlCl}_3/\text{CuCl} \to$ benzaldehyde).

**Ketone-specific routes:**

- **From acyl chlorides + dialkylcadmium** ($\text{R}_2\text{Cd}$): $2\,\text{R'COCl} + \text{R}_2\text{Cd} \to 2\,\text{R'COR}$. ($\text{R}_2\text{Cd}$ is mild enough not to attack the ketone product.)
- **From nitriles + Grignard** then hydrolysis: $\text{RMgX} + \text{R'CN} \to$ imine salt $\xrightarrow{\text{H}_3\text{O}^+}$ ketone $\text{R'COR}$.
- **Friedel–Crafts acylation**: arene $+\ \text{RCOCl}/\text{AlCl}_3 \to$ aryl ketone.

### The central reaction: nucleophilic addition

A nucleophile $\text{Nu}^-$ attacks the $\delta^+$ carbonyl carbon perpendicular to the plane; the carbon **rehybridises $sp^2 \to sp^3$**, the $\pi$ electrons fall onto oxygen to give a tetrahedral **alkoxide**, which grabs a proton. Net: $\text{Nu}$ and $\text{H}$ add across $\text{C}=\text{O}$.

$$>\!\text{C}=\text{O} \xrightarrow{\text{Nu}^-} \;>\!\underset{\text{Nu}}{\text{C}}-\text{O}^- \xrightarrow{\text{H}^+} \;>\!\underset{\text{Nu}}{\text{C}}-\text{OH}$$

**Reactivity order — burn this in:** $\textbf{aldehydes} > \textbf{ketones}$. Two reasons, both general: **electronically**, the two alkyl groups of a ketone push electron density onto the carbon ($+I$), shrinking its $\delta^+$; **sterically**, two bulky groups block the nucleophile's approach. So $\text{HCHO} > \text{CH}_3\text{CHO} > \text{CH}_3\text{COCH}_3$. Aryl carbonyls are *less* reactive still, because the ring donates into the carbonyl by resonance (benzaldehyde < propanal).

**The key nucleophilic additions:**

| Nucleophile | Product | Note |
|---|---|---|
| $\text{HCN}$ (base-catalysed) | **cyanohydrin** $>\!\text{C}(\text{OH})\text{CN}$ | adds a carbon; hydrolyses to $\alpha$-hydroxy acid |
| $\text{NaHSO}_3$ | **bisulphite adduct** $>\!\text{C}(\text{OH})\text{SO}_3\text{Na}$ | white crystals; **used to purify/separate** aldehydes (equilibrium lies right for aldehydes/methyl ketones, left for other ketones) |
| $\text{RMgX}$ (Grignard) | $1^\circ$/$2^\circ$/$3^\circ$ alcohol after $\text{H}_3\text{O}^+$ | $\text{HCHO}\to1^\circ$, other RCHO$\to2^\circ$, ketone$\to3^\circ$ alcohol |
| alcohol $/\,\text{dry HCl}$ | **hemiacetal** then **acetal** $>\!\text{C}(\text{OR})_2$ | acetals **protect** carbonyls; hydrolyse back in acid |

**Addition–elimination with ammonia derivatives** $\text{H}_2\text{N–Z}$: the nitrogen adds, then water is eliminated to give $>\!\text{C}=\text{N–Z}$:

- $\text{Z}=\text{H}$ (ammonia) $\to$ **imine**; $\text{Z}=\text{R}$ (amine) $\to$ **Schiff base** (substituted imine) — links to [[chem-29-amines]].
- $\text{Z}=\text{OH}$ (hydroxylamine) $\to$ **oxime**.
- $\text{Z}=\text{NH}_2$ (hydrazine) $\to$ **hydrazone**; **phenylhydrazine** $\to$ phenylhydrazone; **2,4-DNP** (Brady's reagent) $\to$ orange/red **2,4-dinitrophenylhydrazone** — the standard *test for any aldehyde or ketone*.
- semicarbazide $\to$ **semicarbazone**.

### Reduction

- **To alcohols**: $\text{NaBH}_4$ or $\text{LiAlH}_4$ (or $\text{H}_2/\text{Ni}$): aldehyde $\to 1^\circ$ alcohol, ketone $\to 2^\circ$ alcohol.
- **All the way to $-\text{CH}_2-$** (carbonyl $\to$ methylene):
  - **Clemmensen**: $\text{Zn(Hg)}/\text{conc. HCl}$ — use in *acidic* conditions.
  - **Wolff–Kishner**: $\text{NH}_2\text{NH}_2$ then $\text{KOH}/$ethylene glycol, heat — use in *basic* conditions.

### Oxidation — where aldehydes and ketones part ways

**Aldehydes oxidise easily** (that lone H is the casualty) to carboxylic acids — even with *mild* reagents. **Ketones resist** oxidation; only forcing conditions cleave a C–C bond to give a *mixture* of shorter acids. The mild tests are diagnostic:

- **Tollens' test**: warm with ammoniacal $\text{AgNO}_3$ ($[\text{Ag}(\text{NH}_3)_2]^+$) $\to$ **silver mirror**. Aldehyde oxidised to carboxylate; only aldehydes respond.
- **Fehling's test** (Fehling A = $\text{CuSO}_4$, B = alkaline Rochelle salt) $\to$ **red-brown $\text{Cu}_2\text{O}$ precipitate**. Aliphatic aldehydes give it; **aromatic aldehydes do not**.
- **Haloform reaction**: a methyl ketone ($\text{CH}_3\text{CO}-$) or $\text{CH}_3\text{CH(OH)}-$ (which oxidises to it) $+\ \text{NaOX}$ ($\text{X}_2/\text{NaOH}$) $\to$ **$\text{CHX}_3$ haloform** + carboxylate with **one fewer carbon**. With $\text{I}_2/\text{NaOH}$ this is the yellow-precipitate **iodoform test**. (Ethanol and acetaldehyde respond; methanol and benzaldehyde do not.)

### Reactions due to the $\alpha$-hydrogen

A hydrogen on the carbon *next to* the carbonyl (the $\alpha$-carbon) is weakly **acidic** ($\text{p}K_a \approx 19$–$20$), because removing it gives an **enolate** whose negative charge is delocalised onto the electronegative carbonyl oxygen. This single fact powers two classic reactions:

- **Aldol reaction/condensation**: with **dilute base**, the enolate of one molecule attacks the carbonyl of another, giving a **$\beta$-hydroxy aldehyde/ketone (aldol)**. On heating it loses water to give an **$\alpha,\beta$-unsaturated carbonyl** (the *condensation* product). Requires **at least one $\alpha$-H**.
$$2\,\text{CH}_3\text{CHO} \xrightarrow{\text{dil. NaOH}} \text{CH}_3\text{CH(OH)CH}_2\text{CHO} \xrightarrow{\Delta} \text{CH}_3\text{CH=CHCHO}$$
- **Cross-aldol**: two *different* carbonyls; if both have $\alpha$-H, four products result (messy). It's clean only when one partner has **no $\alpha$-H** (e.g. benzaldehyde, formaldehyde).

### Cannizzaro reaction (the "no $\alpha$-H" reaction)

Aldehydes with **no $\alpha$-hydrogen** (HCHO, benzaldehyde, $(\text{CH}_3)_3\text{CCHO}$) can't enolise, so with **conc. alkali** they **disproportionate**: one molecule is oxidised to the carboxylate salt, the other reduced to the alcohol.

$$2\,\text{C}_6\text{H}_5\text{CHO} \xrightarrow{\text{conc. KOH}} \text{C}_6\text{H}_5\text{COO}^-\text{K}^+ + \text{C}_6\text{H}_5\text{CH}_2\text{OH}$$

(In a *crossed* Cannizzaro, formaldehyde always reduces the other aldehyde and is itself oxidised, since HCHO is the best hydride donor.) On aromatic aldehydes/ketones, the carbonyl is a **deactivating, meta-directing** group toward electrophilic substitution on the ring.

### Carboxylic acids — the acidity story

Now the $-\text{OH}$ acts. A carboxylic acid donates its proton to give the **carboxylate** ion, $\text{RCOO}^-$, which is stabilised by **two equivalent resonance structures** (the charge spread evenly over *two* electronegative oxygens). This makes carboxylic acids **far more acidic** than alcohols ($\text{p}K_a \sim 16$) and even phenols ($\text{p}K_a \sim 10$, whose phenoxide spreads charge onto less-electronegative *carbons*). Typical $\text{p}K_a$: acetic acid $4.76$, benzoic $4.19$, formic $3.75$.

$$\text{RCOOH} \rightleftharpoons \text{RCOO}^- + \text{H}^+, \qquad K_a = \frac{[\text{RCOO}^-][\text{H}^+]}{[\text{RCOOH}]}, \quad \text{p}K_a = -\log K_a$$

**Substituent effect** (stabilise the carboxylate $\Rightarrow$ stronger acid). **Electron-withdrawing groups** (EWG) increase acidity; **electron-donating** decrease it:
$$\text{CF}_3\text{COOH} > \text{CCl}_3\text{COOH} > \text{CHCl}_2\text{COOH} > \text{CH}_2\text{ClCOOH} > \text{HCOOH} > \text{CH}_3\text{COOH}$$
The $-I$ effect is **distance-dependent**: $\alpha$-chloro $>$ $\beta$-chloro $>$ $\gamma$-chloro. On benzoic acid, *para*-$\text{NO}_2$ raises acidity ($\text{p}K_a\,3.41$), *para*-$\text{OCH}_3$ lowers it ($4.46$). (This is the same $\text{p}K_a$/conjugate-base logic from [[chem-07-ionic-equilibrium]].) A simple chemical fingerprint: carboxylic acids — unlike phenols — react with **$\text{NaHCO}_3$ to give brisk $\text{CO}_2$ effervescence**, the classic detection test for $-\text{COOH}$.

### Preparing carboxylic acids

- **Oxidation** of $1^\circ$ alcohols / aldehydes ($\text{KMnO}_4$, $\text{K}_2\text{Cr}_2\text{O}_7$, Jones reagent).
- **From alkylbenzenes**: hot $\text{KMnO}_4$ or $\text{CrO}_3$ oxidises the *whole* side chain to $-\text{COOH}$ (any length), as long as there is a **benzylic H** — so $-\text{C(CH}_3)_3$ is *not* oxidised. (Toluene $\to$ benzoic acid.)
- **From nitriles**: hydrolysis $\text{RCN} \xrightarrow{\text{H}_3\text{O}^+} \text{RCOOH}$ (via amide). Adds one carbon.
- **From Grignard + dry ice**: $\text{RMgX} + \text{CO}_2 \to \text{RCOO}^- \xrightarrow{\text{H}^+} \text{RCOOH}$. Adds one carbon — note both nitrile and Grignard routes **ascend** the series from an alkyl halide.
- **Hydrolysis of esters/amides/acid chlorides/anhydrides**.

### Reactions of carboxylic acids

- **Salt + $\text{H}_2$** with active metals; $\text{CO}_2$ with carbonates/bicarbonates.
- **Esterification** (with $\text{R'OH}$, conc. $\text{H}_2\text{SO}_4$): a reversible **nucleophilic acyl substitution** (the $-\text{OH}$ leaves, not the alkoxide). $\text{RCOOH} + \text{R'OH} \rightleftharpoons \text{RCOOR'} + \text{H}_2\text{O}$.
- **$-\text{OH} \to -\text{Cl}$**: $\text{PCl}_5$, $\text{PCl}_3$, or best **$\text{SOCl}_2$** (by-products are gases, easy purification) $\to$ acyl chloride.
- **Anhydride**: heat with $\text{P}_2\text{O}_5$ (loses water between two $-\text{COOH}$).
- **Amide**: $+\ \text{NH}_3 \to$ ammonium salt $\xrightarrow{\Delta}$ amide (the gateway to [[chem-29-amines]] via Hofmann).
- **Reduction**: $\text{LiAlH}_4$ or **$\text{B}_2\text{H}_6$** (diborane) $\to 1^\circ$ alcohol. **$\text{NaBH}_4$ does NOT reduce $-\text{COOH}$.**
- **Decarboxylation**: sodium salt $+$ **soda lime** ($\text{NaOH}+\text{CaO}$), $\Delta \to$ alkane $+\ \text{Na}_2\text{CO}_3$ (one carbon lost). **Kolbe electrolysis** of the salt gives the dimer alkane (twice the carbons) — see [[chem-09-electrochemistry]].
- **HVZ (Hell–Volhard–Zelinsky)**: acid with an $\alpha$-H $+\ \text{X}_2/$red P $\to$ **$\alpha$-halo acid**. (Needs an $\alpha$-H; formic and benzoic acids don't react.)

## Worked examples

**Example 1 — the iodoform fingerprint.** Which of ethanal, propanal, propan-2-one, and pentan-3-one give a positive iodoform test?

Iodoform needs a $\text{CH}_3\text{CO}-$ group (or $\text{CH}_3\text{CH(OH)}-$). **Ethanal** ($\text{CH}_3\text{CHO}$): yes. **Propanal** ($\text{CH}_3\text{CH}_2\text{CHO}$): the methyl is *not* on the carbonyl — no. **Propan-2-one** ($\text{CH}_3\text{COCH}_3$): yes (two methyl-ketone groups). **Pentan-3-one** ($\text{CH}_3\text{CH}_2\text{COCH}_2\text{CH}_3$): no $\text{CH}_3$ on carbonyl — no.
$$\boxed{\text{Ethanal and propan-2-one give iodoform.}}$$

**Example 2 — reactivity ordering.** Arrange in *increasing* reactivity toward nucleophilic addition: benzaldehyde, $p$-tolualdehyde, $p$-nitrobenzaldehyde, acetophenone.

Ketone (**acetophenone**) is least reactive (steric + electronic). Among the aldehydes: EWG $-\text{NO}_2$ *increases* the carbonyl $\delta^+$ (most reactive); EDG $-\text{CH}_3$ ($p$-tolualdehyde) *decreases* it (least reactive aldehyde); benzaldehyde sits between.
$$\text{acetophenone} < p\text{-tolualdehyde} < \text{benzaldehyde} < p\text{-nitrobenzaldehyde}$$

**Example 3 — multi-test deduction (a JEE staple).** Compound **A** ($\text{C}_8\text{H}_8\text{O}$) gives an orange-red 2,4-DNP precipitate and a positive iodoform test, but does **not** reduce Tollens'/Fehling's and does not decolourise bromine water. Drastic oxidation gives acid **B** ($\text{C}_7\text{H}_6\text{O}_2$). Identify A and B.

- 2,4-DNP positive $\Rightarrow$ aldehyde or ketone. No Tollens'/Fehling's $\Rightarrow$ **ketone**.
- Iodoform positive $\Rightarrow$ **methyl ketone** ($\text{CH}_3\text{CO}-$).
- $\text{C}_8\text{H}_8\text{O}$ is highly unsaturated yet doesn't decolourise $\text{Br}_2$ water $\Rightarrow$ unsaturation is an **aromatic ring**.
- **B** = $\text{C}_7\text{H}_6\text{O}_2$ = **benzoic acid** $\Rightarrow$ A is a monosubstituted aromatic methyl ketone.

$$\boxed{\text{A} = \text{C}_6\text{H}_5\text{COCH}_3\ (\text{acetophenone}), \quad \text{B} = \text{C}_6\text{H}_5\text{COOH}\ (\text{benzoic acid}).}$$

**Example 4 — Cannizzaro vs Aldol.** Predict the products: (a) $\text{HCHO}$ heated with conc. $\text{NaOH}$; (b) a 1:1 mix of $\text{HCHO}$ and $\text{C}_6\text{H}_5\text{CHO}$ with conc. $\text{NaOH}$.

(a) Formaldehyde has **no $\alpha$-H** $\Rightarrow$ **Cannizzaro** disproportionation:
$$2\,\text{HCHO} \xrightarrow{\text{conc. NaOH}} \text{HCOO}^-\text{Na}^+ + \text{CH}_3\text{OH}.$$
(b) **Crossed Cannizzaro**: both lack $\alpha$-H. Formaldehyde is the stronger hydride donor, so it is **oxidised** and benzaldehyde **reduced**:
$$\text{HCHO} + \text{C}_6\text{H}_5\text{CHO} \xrightarrow{\text{conc. NaOH}} \text{HCOO}^-\text{Na}^+ + \text{C}_6\text{H}_5\text{CH}_2\text{OH}.$$

## Common traps

- **No $\alpha$-H $\Rightarrow$ Cannizzaro; $\alpha$-H present $\Rightarrow$ Aldol.** Both use base; the deciding factor is the $\alpha$-hydrogen. HCHO, $\text{C}_6\text{H}_5\text{CHO}$, $(\text{CH}_3)_3\text{CCHO}$ give Cannizzaro, never aldol.
- **Aromatic aldehydes do NOT give Fehling's** (but they *do* give Tollens'). Don't write a red precipitate for benzaldehyde.
- **Etard gives an aldehyde, not an acid.** $\text{CrO}_2\text{Cl}_2$ stops at $-\text{CHO}$; hot $\text{KMnO}_4$ goes all the way to $-\text{COOH}$.
- **$\text{NaBH}_4$ reduces aldehydes/ketones but NOT carboxylic acids or esters.** For $-\text{COOH}\to$ alcohol you need $\text{LiAlH}_4$ or $\text{B}_2\text{H}_6$.
- **Reactivity is aldehyde $>$ ketone, but bisulphite/Cannizzaro have their own quirks**: $\text{NaHSO}_3$ adds only to aldehydes and *methyl* ketones (steric); Cannizzaro needs *no* $\alpha$-H.
- **Tertiary side chains and "no benzylic H" resist oxidation.** $\text{tert}$-butylbenzene is NOT oxidised to benzoic acid by $\text{KMnO}_4$ (no benzylic H).
- **Acidity ordering: EWG up, EDG down, and it's distance-sensitive.** $\alpha$-halo $>$ $\beta$-halo; more halogens $\Rightarrow$ stronger; $-I$ groups *closer* to $-\text{COOH}$ matter more.
- **Decarboxylation needs the sodium salt + soda lime**, not the free acid alone; product has one fewer carbon. Kolbe (electrolysis) doubles the carbons instead.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — Why is propanal more reactive than propanone toward $\text{HCN}$, but acetic acid is more reactive than propanal toward losing a proton?</summary>

Toward nucleophilic addition, the carbonyl carbon of propanal (one alkyl group) is more $\delta^+$ and less hindered than propanone's (two alkyl groups), so $\text{CN}^-$ attacks it faster. Acidity is a *different* property: it's about stabilising the conjugate base — acetic acid's carboxylate is resonance-stabilised over two equivalent oxygens, so it loses $\text{H}^+$ readily. Different question, different reasoning.

</details>

<details class="check"><summary>Checkpoint 2 — Both $\text{CH}_3\text{COCH}_3$ and $\text{C}_6\text{H}_5\text{CHO}$ give a 2,4-DNP precipitate. How do you tell them apart with two further tests?</summary>

**Tollens'** distinguishes them: benzaldehyde (an aldehyde) gives a silver mirror; acetone does not. **Iodoform**: acetone (a methyl ketone) gives the yellow $\text{CHI}_3$ precipitate; benzaldehyde does not. So Tollens'$+$/iodoform$-$ $\Rightarrow$ benzaldehyde; Tollens'$-$/iodoform$+$ $\Rightarrow$ acetone.

</details>

<details class="check"><summary>Checkpoint 3 — Rank the acidity: $\text{CH}_3\text{COOH}$, $\text{ClCH}_2\text{COOH}$, $\text{Cl}_3\text{CCOOH}$, $\text{C}_6\text{H}_5\text{COOH}$.</summary>

$\text{Cl}_3\text{CCOOH} > \text{ClCH}_2\text{COOH} > \text{C}_6\text{H}_5\text{COOH} > \text{CH}_3\text{COOH}$. More electron-withdrawing chlorines stabilise the carboxylate most; the phenyl ($sp^2$ carbon) is mildly withdrawing so benzoic beats acetic; the methyl ($+I$) is electron-donating, making acetic acid the weakest.

</details>

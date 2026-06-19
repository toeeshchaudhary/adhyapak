# Haloalkanes & Haloarenes

> Swap one hydrogen of a hydrocarbon for a chlorine, bromine or iodine and you create a "handle" — a polarised $\text{C–X}$ bond that nucleophiles love to attack. That single handle is how the body builds the iodine-bearing hormone thyroxine, how chloroquine fights malaria, how halothane puts surgical patients to sleep, and (less happily) how DDT and freons linger in the environment for decades.

**Prerequisites:** [[chem-25-hydrocarbons]]

## The big idea

A **haloalkane** (alkyl halide, $\text{R–X}$) is a halogen bonded to an $sp^3$ carbon; a **haloarene** (aryl halide) is a halogen bonded to an $sp^2$ carbon of a benzene ring. Same elements, wildly different chemistry — and understanding *why* they differ is the heart of this chapter.

The whole story flows from one fact: **halogens are more electronegative than carbon**, so the $\text{C–X}$ bond is polar:

$$\overset{\delta+}{\text{C}}\!-\!\overset{\delta-}{\text{X}}$$

That $\delta+$ carbon is a target. **Nucleophiles** (electron-rich species) attack it; the halogen leaves as $\text{X}^-$ (a stable **leaving group**). This one move — nucleophilic substitution — plus its sibling reaction, **elimination** (which makes alkenes instead), accounts for almost everything alkyl halides do. Haloarenes refuse to play along easily, because resonance with the ring locks the $\text{C–X}$ bond in place. Master substitution vs. elimination, and the $S_N1$ vs. $S_N2$ split inside substitution, and you own this chapter.

## Build-up

### Classifying the carbon and the molecule

By halogen count: **mono-, di-, polyhalogen**. By the carbon bearing $\text{X}$:

- **$sp^3$ (haloalkanes):** *alkyl* ($\text{R–X}$, classed $1°/2°/3°$ by the carbon's substitution), *allylic* ($\text{X}$ on a carbon next to $\text{C=C}$), *benzylic* ($\text{X}$ on a carbon attached to a ring).
- **$sp^2$ (haloarenes & vinylic):** *vinyl* ($\text{X}$ on a $\text{C=C}$ carbon), *aryl* ($\text{X}$ directly on the ring).

Dihalides get special names: **gem-dihalides** (both $\text{X}$ on the *same* carbon, e.g. $\text{CH}_3\text{CHCl}_2$, ethylidene chloride) and **vic-dihalides** (on *adjacent* carbons, e.g. $\text{ClCH}_2\text{CH}_2\text{Cl}$, ethylene dichloride). This $sp^3$-vs-$sp^2$ split is exactly the hybridisation idea from [[chem-04-bonding]], and the allylic/benzylic resonance below leans on [[chem-24-goc]].

### Nature of the C–X bond

Down the group F → I, the atom gets bigger, so **bond length rises** ($\text{C–F }139 < \text{C–Cl }178 < \text{C–Br }193 < \text{C–I }214$ pm) and **bond enthalpy falls** ($452 > 351 > 293 > 234\ \text{kJ mol}^{-1}$). The weakest, longest bond ($\text{C–I}$) breaks most easily — so **$\text{R–I}$ is the most reactive** in both substitution mechanisms: $\text{R–I} > \text{R–Br} > \text{R–Cl} \gg \text{R–F}$.

Dipole moment does *not* simply track electronegativity — $\text{CH}_3\text{Cl}$ ($1.86$ D) edges out $\text{CH}_3\text{F}$ ($1.85$ D) because the longer $\text{C–Cl}$ bond compensates for fluorine's higher electronegativity; iodide is lowest ($1.64$ D).

### Preparation of haloalkanes

**From alcohols** (the workhorse — alcohols are cheap):
$$\text{R–OH} + \text{HX} \xrightarrow{} \text{R–X} + \text{H}_2\text{O}$$
Reactivity of $\text{HX}$: $\text{HI} > \text{HBr} > \text{HCl}$; reactivity of $\text{ROH}$: $3° > 2° > 1°$. $1°/2°$ alcohols with $\text{HCl}$ need a $\text{ZnCl}_2$ catalyst (the **Lucas reagent**: $3°$ turns cloudy at once, $2°$ in minutes, $1°$ not at room temp). Cleaner reagents: $\text{PCl}_5$, $\text{PCl}_3$, or best of all **thionyl chloride** $\text{SOCl}_2$, because the by-products are gases that escape:
$$\text{R–OH} + \text{SOCl}_2 \rightarrow \text{R–Cl} + \text{SO}_2\!\uparrow + \text{HCl}\!\uparrow$$

**From hydrocarbons:** free-radical halogenation of alkanes (gives messy mixtures — low yield of any one product); addition of $\text{HX}$ to alkenes (**Markovnikov**, $\text{H}$ to the carbon with more H's; peroxide reverses it for $\text{HBr}$ only — the **anti-Markovnikov** Kharasch effect); addition of $\text{X}_2$ to alkenes giving **vic-dihalides** (the bromine-decolourisation test). All of this is alkene chemistry from [[chem-25-hydrocarbons]].

**Halogen exchange:**
- **Finkelstein** — $\text{R–Cl/Br} + \text{NaI} \xrightarrow{\text{dry acetone}} \text{R–I} + \text{NaCl}\!\downarrow$. $\text{NaI}$ dissolves in acetone, $\text{NaCl/NaBr}$ precipitates, so Le Chatelier drags it forward.
- **Swarts** — $\text{R–Cl/Br} + \text{AgF (or } \text{Hg}_2\text{F}_2,\text{CoF}_2,\text{SbF}_3) \rightarrow \text{R–F}$. This is how freons are made.

### Preparation of haloarenes

You **cannot** make aryl halides from phenol with $\text{HX}$ — the $\text{C–O}$ bond in phenol has partial double-bond character and won't break. Instead:

- **Electrophilic substitution:** $\text{C}_6\text{H}_6 + \text{Cl}_2 \xrightarrow{\text{FeCl}_3} \text{C}_6\text{H}_5\text{Cl}$ (Lewis-acid catalyst). $o$- and $p$- isomers separate by their different melting points. Iodination needs an oxidant ($\text{HNO}_3$, $\text{HIO}_4$) to mop up the $\text{HI}$.
- **Sandmeyer / from diazonium salts:** a $1°$ aromatic amine $\rightarrow$ diazonium salt with $\text{NaNO}_2/\text{HCl}$ at $0\text{–}5°\text{C}$, then:
$$\text{ArN}_2^+ \text{Cl}^- \xrightarrow{\text{CuCl}} \text{ArCl}; \quad \xrightarrow{\text{CuBr}} \text{ArBr}; \quad \xrightarrow{\text{KI}} \text{ArI}\ (\text{no Cu needed})$$

### Physical properties

- **Boiling point:** higher than the parent hydrocarbon (polarity + mass strengthen dipole–dipole and van der Waals forces). For a fixed alkyl group, $\text{RI} > \text{RBr} > \text{RCl} > \text{RF}$ (size/polarisability). **Branching lowers** b.p. (less surface contact) — so $\text{neopentyl} <$ ... and $(\text{CH}_3)_3\text{CBr}$ boils lowest among its isomers.
- **Density:** bromo, iodo and polychloro compounds are **heavier than water**; density rises with carbon count, halogen count and halogen mass.
- **Solubility:** very low in water (can't compete with water's H-bonds), freely soluble in organic solvents.
- For **dihalobenzenes**, the **para isomer melts highest** — its symmetry packs better into the crystal lattice.

### The two substitution mechanisms (the crown jewel)

A nucleophile $\text{Nu}^-$ replaces $\text{X}^-$. Table of common conversions: $\text{OH}^-\to$ alcohol, $\text{OR}^-\to$ ether (**Williamson**, links to [[chem-27-alcohols-phenols-ethers]]), $\text{CN}^-\to$ nitrile, $\text{NH}_3\to$ amine ([[chem-29-amines]]), $\text{NO}_2^-\to$ nitro, $\text{R'COO}^-\to$ ester. Watch the **ambident nucleophiles** (*ambident* = "two teeth" — a nucleophile with two different atoms that can each attack, so the product depends on which end bites): $\text{KCN}$ (ionic) attacks through **C** → alkyl cyanide $\text{R–CN}$; $\text{AgCN}$ (covalent) attacks through **N** → isocyanide $\text{R–NC}$. Likewise $\text{KNO}_2 \to$ alkyl nitrite ($\text{R–O–N=O}$), $\text{AgNO}_2 \to$ nitroalkane ($\text{R–NO}_2$).

**$S_N2$ — bimolecular, one step.** Rate $= k[\text{R–X}][\text{Nu}^-]$ (second order). The nucleophile attacks the **back side** (opposite the leaving group); a five-coordinate transition state forms, then $\text{X}^-$ leaves. Consequences:
- **Inversion of configuration** ("umbrella flip"): an optically active substrate gives the inverted product — e.g. $(-)$-2-bromooctane $\to (+)$-octan-2-ol.
- **Steric control:** bulky groups block the back side, so rate is **$\text{CH}_3 > 1° > 2° > 3°$**.

**$S_N1$ — unimolecular, two steps.** Rate $= k[\text{R–X}]$ (first order — nucleophile absent from the rate law). Step 1 (slow): $\text{R–X} \to \text{R}^+ + \text{X}^-$ (carbocation forms). Step 2 (fast): $\text{Nu}^-$ attacks the planar $sp^2$ carbocation from **either face**. Consequences:
- **Racemisation** (not pure inversion): the planar cation is attacked from both sides → a $(\pm)$ mixture. (Often slightly more inversion, because the leaving group shields one face — but NCERT treats it as racemisation.)
- **Carbocation stability controls rate**, so **$3° > 2° > 1° > \text{CH}_3$** — exactly the reverse of $S_N2$. **Allylic and benzylic** halides are fast in $S_N1$ because the cation is **resonance-stabilised**.
- Favoured by **polar protic solvents** (water, alcohol, acetic acid — solvents with an $\text{O–H}$ or $\text{N–H}$ that can hydrogen-bond) because they wrap around and stabilise the ions as they form. ($S_N2$, by contrast, likes **polar aprotic** solvents — polar but with *no* such $\text{H}$ to donate, e.g. acetone or DMSO — which leave the nucleophile "naked" and aggressive for its back-side attack.)

> **Carbocation rearrangement (JEE-Advanced).** Because $S_N1$ goes through a free carbocation, it can **rearrange** by $1,2$-hydride or $1,2$-alkyl shift to a more stable cation *before* the nucleophile attacks. So $1$-chloro-$2$,$2$-dimethylpropane (neopentyl) solvolyses to a $3°$ product via a methyl shift. Whenever you see an $S_N1$/solvolysis and a "wrong" skeleton in the product — suspect a rearrangement. This is the single most-tested wrinkle beyond plain NCERT.

| | $S_N2$ | $S_N1$ |
|---|---|---|
| Molecularity / steps | bimolecular, 1 step | unimolecular, 2 steps |
| Rate law | $k[\text{RX}][\text{Nu}]$ | $k[\text{RX}]$ |
| Reactivity | $\text{CH}_3>1°>2°>3°$ | $3°>2°>1°$ (allyl/benzyl fast) |
| Stereochem | inversion | racemisation |
| Intermediate | none (TS only) | carbocation (can rearrange) |
| Solvent | polar aprotic | polar protic |

### Stereochemistry toolkit

A **chiral** molecule is non-superimposable on its mirror image; the simplest cause is an **asymmetric carbon** (four different groups). The two mirror-image forms are **enantiomers** — identical in m.p., b.p., etc., differing only in rotating plane-polarised light equal and opposite amounts (one **dextro $(+)$**, one **laevo $(-)$**, measured by a polarimeter). A $50{:}50$ mix is a **racemic mixture $(\pm)$** with zero net rotation. **Retention** = configuration preserved (no bond to the stereocentre broken); **inversion** = configuration flipped; **racemisation** = $50{:}50$ both. Map these onto the mechanisms: $S_N2 \Rightarrow$ inversion, $S_N1 \Rightarrow$ racemisation.

### Elimination — the rival reaction

Heat $\text{R–X}$ (with a $\beta$-hydrogen) with **alcoholic KOH** and you get an **alkene** by **$\beta$-elimination** (dehydrohalogenation): $\text{X}$ leaves the $\alpha$-carbon, $\text{H}$ leaves the adjacent $\beta$-carbon.

$$\text{CH}_3\text{CH}_2\text{CHBrCH}_3 \xrightarrow{\text{alc. KOH}} \text{CH}_3\text{CH}=\text{CHCH}_3\ (\text{major})$$

**Zaitsev's rule:** the **more substituted (more stable) alkene** predominates. (Contrast: *aqueous* KOH gives substitution → alcohol. "Alcoholic KOH eliminates, aqueous KOH substitutes" is worth memorising.)

**Substitution vs. elimination is a race.** Rough guide:
- $1°$ halide → mostly $S_N2$.
- $2°$ → $S_N2$ or elimination, depending on base strength/size.
- $3°$ → $S_N1$ or elimination (Zaitsev alkene), depending on carbocation/alkene stability.
- A **strong, bulky base** (e.g. $\text{KOtBu}$) prefers to *grab a proton* (elimination) over crowding the carbon; heat also favours elimination.

### Reactions with metals

- **Grignard reagent:** $\text{R–X} + \text{Mg} \xrightarrow{\text{dry ether}} \text{RMgX}$. The $\text{C–Mg}$ bond is highly polar ($\text{C}^{\delta-}$), so $\text{RMgX}$ acts as a carbanion source and reacts with *any* proton ($\text{H}_2\text{O}$, alcohols, amines) to give $\text{R–H}$ — that's why it must be kept bone-dry. Grignards are the gateway to alcohols, acids and more in [[chem-28-aldehydes-ketones-acids]].
- **Wurtz:** $2\,\text{R–X} + 2\text{Na} \xrightarrow{\text{dry ether}} \text{R–R}$ (doubles the carbon count; symmetrical alkanes only).

### Haloarenes: why they resist substitution

Aryl halides are **extremely unreactive** to nucleophilic substitution because:
1. **Resonance** — the halogen lone pair conjugates into the ring, giving the $\text{C–X}$ bond **partial double-bond character** (so it's strong and short, $169$ pm vs $177$ pm in haloalkanes).
2. **Hybridisation** — the $sp^2$ carbon ($33\%\ s$) holds the bonding pair more tightly than $sp^3$.
3. **No $S_N1$** — the phenyl cation isn't resonance-stabilised.
4. **Electrostatic repulsion** — an electron-rich nucleophile is repelled by the electron-rich ring.

So chlorobenzene → phenol needs brutal conditions ($623\ \text{K}$, $300$ atm $\text{NaOH}$). **But** electron-withdrawing $\text{–NO}_2$ groups at **ortho/para** (never meta) activate it — the developing negative charge in the carbanion intermediate is delocalised onto the $\text{–NO}_2$ oxygens. This is **nucleophilic aromatic substitution** (JEE-Adv scope; benzyne and cine-substitution are *excluded*). More NO$_2$'s = milder conditions (2,4-dinitro... reacts with warm NaOH; 2,4,6-trinitro reacts with water).

**Electrophilic substitution:** halogen is **deactivating but $o,p$-directing** — its $-I$ effect withdraws (slows the ring, requires harsher conditions), but its $+M$ resonance donates electron density preferentially to $o/p$ (so *orientation* is $o,p$ even though *rate* is reduced). Halobenzenes still undergo halogenation, nitration, sulphonation, Friedel–Crafts (links to [[chem-25-hydrocarbons]]).

**Metal reactions:** **Wurtz–Fittig** ($\text{R–X} + \text{Ar–X} + \text{Na} \to \text{Ar–R}$, an alkylarene) and **Fittig** ($2\,\text{Ar–X} + \text{Na} \to \text{Ar–Ar}$, a biaryl).

### Polyhalogen compounds (uses + hazards)

$\text{CH}_2\text{Cl}_2$ (paint remover, propellant), $\text{CHCl}_3$ (solvent; oxidised by air+light to poisonous **phosgene** $\text{COCl}_2$, so stored in dark bottles), $\text{CHI}_3$ iodoform (old antiseptic), $\text{CCl}_4$ (ozone-depleting), **freons** $\text{CCl}_2\text{F}_2$ (refrigerants, ozone-depleting — made by Swarts), **DDT** (insecticide, persistent, fat-accumulating, now banned in many places). The environmental angle ties to [[chem-23-environmental]].

## Worked examples

**Example 1 — reactivity ordering ($S_N1$ vs $S_N2$).** Order the bromobutanes for $S_N1$ and for $S_N2$.

The four isomers span $1°$, $1°$ (branched), $2°$, $3°$:
- **$S_N1$** tracks carbocation stability: $\text{CH}_3\text{CH}_2\text{CH}_2\text{CH}_2\text{Br} < (\text{CH}_3)_2\text{CHCH}_2\text{Br} < \text{CH}_3\text{CH}_2\text{CHBrCH}_3 < (\text{CH}_3)_3\text{CBr}$.
- **$S_N2$** is the exact reverse (steric crowding rises): $(\text{CH}_3)_3\text{CBr} < \text{CH}_3\text{CH}_2\text{CHBrCH}_3 < (\text{CH}_3)_2\text{CHCH}_2\text{Br} < \text{CH}_3\text{CH}_2\text{CH}_2\text{CH}_2\text{Br}$.

Note $(\text{CH}_3)_2\text{CHCH}_2\text{Br}$ beats $n$-butyl bromide in $S_N1$ (its cation enjoys more $+I$) but loses in $S_N2$ (more $\beta$-branching = more hindrance).

**Example 2 — stereochemistry of $S_N2$.** $(-)$-2-bromooctane reacts with $\text{NaOH}$. Product and stereochemistry?

$2°$ halide + strong nucleophile in one step ⇒ **$S_N2$** ⇒ **back-side attack** ⇒ **inversion**. Product: $(+)$-octan-2-ol — a single enantiomer with inverted configuration at C2. (Had it gone $S_N1$ through a carbocation, you'd get racemic $(\pm)$-octan-2-ol instead.)

**Example 3 — Finkelstein + rearrangement trap.** What does $1$-chloro-$2,2$-dimethylpropane (neopentyl chloride) give on (a) $\text{NaI}/$acetone, (b) solvolysis in aqueous ethanol?

(a) **Finkelstein** is $S_N2$ (it needs a backside attack on a $1°$ carbon). Neopentyl is $1°$ but *enormously* hindered by the adjacent quaternary carbon, so $S_N2$ is extremely slow — but it does cleanly exchange to neopentyl iodide with no skeleton change.
(b) **Solvolysis** is $S_N1$: ionisation gives a $1°$ neopentyl cation that instantly does a **$1,2$-methyl shift** to the far more stable $3°$ *tert*-pentyl cation, which water traps → $2$-methylbutan-2-ol (a rearranged $3°$ alcohol). Same starting material, different mechanism, different skeleton — the classic JEE rearrangement giveaway.

**Example 4 — directing effects set the order of steps.** Convert benzene into $m$-bromonitrobenzene.

The whole trick is **which group you put on first**, because each group directs the *next* one:
- $\text{–NO}_2$ is **meta-directing** (and deactivating).
- $\text{–Br}$ is **ortho/para-directing** (deactivating, but $+M$ wins on orientation).

So **nitrate first, brominate second**. The $\text{–NO}_2$ already on the ring sends the incoming $\text{Br}$ to the *meta* position:
$$\text{C}_6\text{H}_6 \xrightarrow{\text{HNO}_3/\text{H}_2\text{SO}_4} \text{C}_6\text{H}_5\text{NO}_2 \xrightarrow{\text{Br}_2/\text{FeBr}_3} m\text{-O}_2\text{N–C}_6\text{H}_4\text{–Br}$$
Reverse the order (brominate first) and you'd fail: $\text{Br}$ is $o,p$-directing, so the $\text{NO}_2$ would land *ortho/para*, not meta. The lesson: **read the directing effect of the group already present to decide where the next one goes, and sequence your reactions accordingly.**

When a pattern is genuinely *impossible* by direct EAS (e.g. you need a halogen at a spot no directing rule can reach), use the **diazonium handle** instead — make a $1°$ aromatic amine, diazotise at $0\text{–}5°\text{C}$, and run a **Sandmeyer** reaction ($\xrightarrow{\text{CuBr}}$) to drop the halogen exactly where the $\text{–NH}_2$ sat.

## Common traps

- **Aqueous vs. alcoholic KOH.** Aqueous → substitution (alcohol); **alcoholic → elimination** (alkene). Mixing these up flips the whole answer.
- **$S_N1$ gives racemisation, not retention.** The planar carbocation is attacked from both faces; pure inversion is the $S_N2$ signature.
- **Carbocation rearrangement** sneaks into every $S_N1$/solvolysis problem. If the product skeleton differs from the substrate, a $1,2$-hydride or methyl shift happened.
- **KCN vs AgCN** (and KNO$_2$ vs AgNO$_2$): the **silver** salt is covalent → attacks through the *less obvious* atom (N), giving isocyanide / nitroalkane.
- **Halogen on benzene is "deactivating *but* $o,p$-directing."** Students assume deactivating ⇒ meta. Rate ↓ (inductive $-I$) but orientation is $o,p$ (resonance $+M$) — two different effects.
- **$-\text{NO}_2$ activates haloarenes only at $o/p$, never $m$.** Only $o/p$ nitro groups can delocalise the carbanion's negative charge.
- **$\text{R–I}$ is most reactive but $\text{R–F}$ has the strongest/most-polar bond.** Reactivity follows bond *weakness* (leaving-group ability), not polarity.
- **Reactivity order reverses between $S_N1$ and $S_N2$** ($3°$ best for $S_N1$, $\text{CH}_3$ best for $S_N2$) — never quote one order for both.
- **Aryl/vinyl halides don't do $S_N1$ or ordinary $S_N2$** — partial double-bond character + unstable phenyl/vinyl cation.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — Which reacts faster in an $S_N2$ reaction with $\text{OH}^-$: $\text{CH}_3\text{Br}$ or $(\text{CH}_3)_3\text{CBr}$? And which faster in $S_N1$?</summary>

$S_N2$: **$\text{CH}_3\text{Br}$** is faster — least steric hindrance for back-side attack ($\text{CH}_3 > 3°$). $S_N1$: **$(\text{CH}_3)_3\text{CBr}$** is faster — its $3°$ carbocation is far more stable. The two mechanisms rank reactivity in opposite directions.

</details>

<details class="check"><summary>Checkpoint 2 — Optically active $(-)$-2-bromobutane is hydrolysed and gives racemic $(\pm)$-butan-2-ol. Which mechanism, and why racemic?</summary>

**$S_N1$.** It proceeds through a planar $sp^2$ carbocation that the nucleophile attacks from *either* face with (roughly) equal probability, producing equal amounts of both enantiomers → zero net optical rotation. ($S_N2$ would have given a single inverted enantiomer.)

</details>

<details class="check"><summary>Checkpoint 3 — Why is chlorobenzene almost inert to $\text{NaOH}$, yet $2,4$-dinitrochlorobenzene reacts readily?</summary>

In chlorobenzene the $\text{Cl}$ lone pair resonates into the ring, giving the $\text{C–Cl}$ bond partial double-bond character (strong, short) and an $sp^2$ carbon that grips electrons tightly — substitution is hard. The two $\text{–NO}_2$ groups (at $o$ and $p$) **withdraw electrons** and, crucially, **stabilise the carbanion intermediate** by delocalising its negative charge onto the nitro oxygens, so the nucleophile adds easily — nucleophilic aromatic substitution.

</details>

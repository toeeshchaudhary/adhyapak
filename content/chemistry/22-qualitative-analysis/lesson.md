# Principles of Qualitative Analysis

> Hand a chemist a pinch of unknown white powder and they can name its ions in twenty minutes — no spectrometer, just test tubes and the logic of solubility. This chapter is detective work: you exploit the fact that different ions precipitate, dissolve, and change colour under cleverly chosen conditions, so that adding reagents *in the right order* sorts a soup of ions into named suspects.

**Prerequisites:** [[chem-07-ionic-equilibrium]]

## The big idea

A salt in water is just a crowd of **cations** and **anions** swimming around — $\text{Na}^+$, $\text{Cu}^{2+}$, $\text{Cl}^-$, $\text{SO}_4^{2-}$ and so on. You can't *see* which ions are there. **Qualitative analysis** is the art of making them announce themselves: a coloured precipitate forms, a gas evolves, a flame turns green. Each ion has a "fingerprint" reaction.

The single most important trick is **selective precipitation**. Suppose a beaker holds $\text{Ag}^+$ and $\text{Mg}^{2+}$ together. Add chloride: silver chloride is wildly insoluble ($K_{sp} \approx 10^{-10}$) so it crashes out as a white curd, while magnesium chloride stays happily dissolved. You've just *separated* one ion from another using nothing but a solubility difference. Do this repeatedly, with reagents tuned so that each one knocks out a small **group** of ions, and you can march through the whole periodic zoo systematically.

So the master plan is: **don't test for every ion at random.** Instead, split the cations into five **analytical groups**, each defined by a single **group reagent** that precipitates exactly that group and leaves the rest in solution. Pour off (decant) the precipitate, keep going down the line. The order is not arbitrary — it is dictated by **solubility products** and the **common-ion effect**, both of which you met in [[chem-07-ionic-equilibrium]]. This chapter is that theory put to work.

## Build-up

### The precipitation criterion — $Q$ versus $K_{sp}$

A sparingly soluble salt $\text{M}_x\text{X}_y$ sits in equilibrium with its ions:

$$\text{M}_x\text{X}_y(s) \rightleftharpoons x\,\text{M}^{y+} + y\,\text{X}^{x-}, \qquad K_{sp} = [\text{M}^{y+}]^x[\text{X}^{x-}]^y$$

To decide whether a precipitate *forms*, compute the **ionic product** $Q$ (same expression, but with the *actual* concentrations you've mixed):

- $Q < K_{sp}$ → unsaturated, **no precipitate** (more solid would dissolve).
- $Q = K_{sp}$ → exactly saturated, on the knife-edge.
- $Q > K_{sp}$ → supersaturated, **precipitate forms** until $Q$ falls back to $K_{sp}$.

Every separation in this chapter is just this inequality, applied ion by ion. The whole game is **engineering the concentrations** so that $Q > K_{sp}$ for the ion you want to drop and $Q < K_{sp}$ for the ones you want to keep.

### The common-ion lever

The reason we can tune $Q$ so finely is the **common-ion effect**. If a precipitating anion (say $\text{S}^{2-}$ or $\text{OH}^-$) is itself produced by a weak acid or base, then adding an acid/base *changes its concentration*, which changes which sulphides or hydroxides will precipitate. Hydrogen sulphide is the star here:

$$\text{H}_2\text{S} \rightleftharpoons 2\text{H}^+ + \text{S}^{2-}, \qquad K_a = \frac{[\text{H}^+]^2[\text{S}^{2-}]}{[\text{H}_2\text{S}]}$$

Rearranging, the sulphide-ion concentration is

$$[\text{S}^{2-}] = \frac{K_a\,[\text{H}_2\text{S}]}{[\text{H}^+]^2}.$$

This is the workhorse formula. $[\text{S}^{2-}] \propto 1/[\text{H}^+]^2$: in **acidic** solution $[\text{S}^{2-}]$ is tiny, so only the most insoluble sulphides (smallest $K_{sp}$) precipitate; in **basic/ammoniacal** solution $[\text{S}^{2-}]$ shoots up and even moderately soluble sulphides drop out. *That single $[\text{H}^+]$ knob splits the sulphide-forming cations into two analytical groups.* This is the most important idea in the chapter — internalize it.

### The five analytical groups of cations

The JEE scope (Groups I–V) covers exactly these twelve cations: $\text{Ag}^+, \text{Hg}_2^{2+}, \text{Cu}^{2+}, \text{Pb}^{2+}, \text{Fe}^{3+}, \text{Cr}^{3+}, \text{Al}^{3+}, \text{Zn}^{2+}, \text{Mn}^{2+}, \text{Ca}^{2+}, \text{Ba}^{2+}, \text{Mg}^{2+}$ (plus $\text{Ni}^{2+}, \text{NH}_4^+$ in JEE-Main). Each group is defined by **one reagent under specified conditions**:

**Group I — dilute HCl (the "chloride group").** Add cold dilute $\text{HCl}$. Only $\text{Ag}^+, \text{Pb}^{2+}, \text{Hg}_2^{2+}$ have chlorides insoluble enough to precipitate (all *white*):

$$\text{Ag}^+ + \text{Cl}^- \rightarrow \text{AgCl}\!\downarrow, \quad \text{Pb}^{2+} + 2\text{Cl}^- \rightarrow \text{PbCl}_2\!\downarrow.$$

Confirmations exploit further solubility quirks. $\text{AgCl}$ is *soluble in ammonia* (forms $[\text{Ag}(\text{NH}_3)_2]^+$, a coordination complex — see [[chem-20-coordination]]) and re-precipitates on adding $\text{HNO}_3$. $\text{PbCl}_2$ is **soluble in hot water** (so it can slip into Group II if you used hot HCl — always use cold), and gives a yellow $\text{PbCrO}_4$ with chromate.

**Group II — $\text{H}_2\text{S}$ in acidic medium (dilute HCl present).** Keep the solution acidic so $[\text{S}^{2-}]$ is *low*; only sulphides with the smallest $K_{sp}$ precipitate: $\text{Cu}^{2+}, \text{Pb}^{2+}, \text{Hg}^{2+}, \text{Bi}^{3+}, \text{Cd}^{2+}, \text{As}, \text{Sb}, \text{Sn}$. For JEE the key ones are $\text{Cu}^{2+}$ (black $\text{CuS}$) and $\text{Pb}^{2+}$ (black $\text{PbS}$):

$$\text{Cu}^{2+} + \text{S}^{2-} \rightarrow \text{CuS}\!\downarrow \ (\text{black}).$$

The dilute HCl is deliberate: it suppresses $[\text{S}^{2-}]$ via the common-ion effect so that Group IV sulphides (like $\text{ZnS}, \text{MnS}$) **stay dissolved** here and get caught later.

**Group III — $\text{NH}_4\text{Cl} + \text{NH}_4\text{OH}$ (the "hydroxide group").** Now precipitate as **hydroxides**. Add $\text{NH}_4\text{OH}$ in presence of $\text{NH}_4\text{Cl}$. The $\text{NH}_4\text{Cl}$ is crucial: by common-ion effect it suppresses $[\text{OH}^-]$ (from the weak base $\text{NH}_4\text{OH}$) just enough that *only the least-soluble hydroxides* — those of the highly charged $\text{Fe}^{3+}, \text{Cr}^{3+}, \text{Al}^{3+}$ — precipitate, while $\text{Mg}(\text{OH})_2$ (and Group IV/V hydroxides) stay in solution:

$$\text{Fe}^{3+} + 3\text{OH}^- \rightarrow \text{Fe}(\text{OH})_3\!\downarrow \ (\text{reddish-brown}), \quad \text{Al}^{3+} + 3\text{OH}^- \rightarrow \text{Al}(\text{OH})_3\!\downarrow \ (\text{gelatinous white}).$$

$\text{Cr}(\text{OH})_3$ is green. (Why do the $+3$ ions precipitate but $\text{Mg}^{2+}$ doesn't? Higher charge ⇒ much smaller hydroxide $K_{sp}$ ⇒ $Q>K_{sp}$ at far lower $[\text{OH}^-]$.)

**Group IV — $\text{H}_2\text{S}$ in basic (ammoniacal) medium.** Pass $\text{H}_2\text{S}$ *again*, but now the solution is basic, so $[\text{S}^{2-}]$ is **high**, and the moderately-soluble sulphides finally precipitate: $\text{Zn}^{2+}$ (white/dirty-white $\text{ZnS}$), $\text{Mn}^{2+}$ (buff/pink $\text{MnS}$), $\text{Ni}^{2+}, \text{Co}^{2+}$ (black):

$$\text{Zn}^{2+} + \text{S}^{2-} \rightarrow \text{ZnS}\!\downarrow \ (\text{white}), \quad \text{Mn}^{2+} + \text{S}^{2-} \rightarrow \text{MnS}\!\downarrow \ (\text{buff}).$$

Groups II and IV are *the same reagent* ($\text{H}_2\text{S}$); only the $[\text{H}^+]$ differs. This is the common-ion lever in its full glory.

**Group V — $(\text{NH}_4)_2\text{CO}_3$ in ammoniacal medium (the "carbonate group").** Precipitate as **carbonates**: $\text{Ba}^{2+}, \text{Ca}^{2+}$ (white):

$$\text{Ca}^{2+} + \text{CO}_3^{2-} \rightarrow \text{CaCO}_3\!\downarrow, \quad \text{Ba}^{2+} + \text{CO}_3^{2-} \rightarrow \text{BaCO}_3\!\downarrow.$$

**Group VI (the "soluble group").** Whatever survives all five filters: $\text{Mg}^{2+}$, alkali metals, and $\text{NH}_4^+$. $\text{Mg}^{2+}$ is confirmed with disodium hydrogen phosphate giving white $\text{Mg}(\text{NH}_4)\text{PO}_4$.

> **The golden rule of order:** you *must* test in the sequence I → II → III → IV → V. If you skipped Group I and added $\text{H}_2\text{S}$ first, $\text{Pb}^{2+}$ (which appears in both I and II) confuses things; worse, if you reversed II and IV the same $\text{H}_2\text{S}$ at the wrong pH would drag the wrong ions out together. **The acidity/basicity of the medium is what makes each group selective — never alter it out of turn.**

### Group-wise confirmatory tests (the "fingerprints")

After a group precipitate is isolated, individual ions are confirmed by signature reactions:

- $\text{Cu}^{2+}$: the dissolved salt gives a **deep blue** solution with excess $\text{NH}_4\text{OH}$ — the complex $[\text{Cu}(\text{NH}_3)_4]^{2+}$ — and a **chocolate-brown** $\text{Cu}_2[\text{Fe}(\text{CN})_6]$ with potassium ferrocyanide.
- $\text{Fe}^{3+}$: **blood-red** colour $[\text{Fe}(\text{SCN})]^{2+}$ with $\text{KSCN}$; **Prussian blue** with potassium ferrocyanide. ($\text{Fe}^{2+}$ gives a *deep blue* (Turnbull's) with ferricyanide.)
- $\text{Al}^{3+}$: the white gelatinous $\text{Al}(\text{OH})_3$ is **amphoteric** — it dissolves in excess $\text{NaOH}$ (to aluminate) but *not* in $\text{NH}_4\text{OH}$. The "lake test" (blue lake with litmus) confirms it.
- $\text{Zn}^{2+}$: white $\text{ZnS}$; $\text{Zn}(\text{OH})_2$ is amphoteric; a white precipitate with potassium ferrocyanide.
- $\text{Mn}^{2+}$: $\text{Mn}(\text{OH})_2$ (white) **browns on standing** as it oxidizes in air.
- $\text{Pb}^{2+}$: yellow $\text{PbI}_2$ ("golden spangles" on cooling) and yellow $\text{PbCrO}_4$.
- $\text{Cr}^{3+}$: the green $\text{Cr}(\text{OH})_3$ is amphoteric (dissolves in excess $\text{NaOH}$ to green chromite $[\text{Cr}(\text{OH})_4]^-$); on oxidising with $\text{Na}_2\text{O}_2$/$\text{H}_2\text{O}_2$ it turns **yellow** chromate $\text{CrO}_4^{2-}$, which gives yellow $\text{PbCrO}_4$ or a blue $\text{CrO}_5$ in ether.
- $\text{NH}_4^+$: this is the one Group-VI cation you actively test for, and you must do it **on the original sample** (before adding any ammonium reagents). **Warm the salt with $\text{NaOH}$** and the ammonia smell plus white fumes with a $\text{HCl}$-dipped rod confirm it: $\text{NH}_4^+ + \text{OH}^- \rightarrow \text{NH}_3\uparrow + \text{H}_2\text{O}$. The definitive test is **Nessler's reagent** ($\text{K}_2[\text{HgI}_4]$ in $\text{KOH}$), which gives a **brown precipitate** (or brown colour) — iodide of Millon's base — even with traces of $\text{NH}_4^+$.

### Flame tests — exciting the valence electron

For Group V and the alkali/alkaline-earth metals, **flame colour** is decisive. Heat in a non-luminous flame: the metal's electrons absorb thermal energy, jump to higher orbitals, then fall back emitting characteristic wavelengths (the same physics as atomic spectra in [[phy-26-atoms]] and [[chem-03-atomic-structure]]). Memorize: $\text{Ba}^{2+}$ apple-**green**, $\text{Ca}^{2+}$ brick-**red**, $\text{Sr}^{2+}$ crimson, $\text{Cu}^{2+}$ blue-green, $\text{Na}^+$ golden-**yellow**, $\text{K}^+$ **lilac** (violet — view through blue cobalt glass to filter out any sodium contamination).

### Anion analysis

Anions are tested directly on the salt or its solution, sorted by what reagent reveals them.

**Tests with dilute acid (gas evolution).** Add dilute $\text{H}_2\text{SO}_4$ or $\text{HCl}$:

- **Carbonate $\text{CO}_3^{2-}$:** brisk effervescence of $\text{CO}_2$, which turns lime-water milky: $\text{CO}_3^{2-} + 2\text{H}^+ \rightarrow \text{H}_2\text{O} + \text{CO}_2\uparrow$. (Bicarbonate $\text{HCO}_3^-$ behaves likewise; distinguish them because $\text{HCO}_3^-$ keeps fizzing with $\text{MgSO}_4$ only on boiling.)
- **Sulphide $\text{S}^{2-}$:** rotten-egg smell of $\text{H}_2\text{S}$, which **blackens lead acetate paper** ($\text{PbS}$): $\text{S}^{2-} + 2\text{H}^+ \rightarrow \text{H}_2\text{S}\uparrow$.
- **Nitrite $\text{NO}_2^-$:** with *dilute* acid it gives **light brown fumes** of $\text{NO}_2$ (and a pale-blue solution of unstable $\text{HNO}_2$): $2\text{NO}_2^- + 2\text{H}^+ \rightarrow \text{NO}\uparrow + \text{NO}_2\uparrow + \text{H}_2\text{O}$. Unlike nitrate, nitrite gives the **brown ring with $\text{FeSO}_4$ even using dilute acetic acid** (no concentrated $\text{H}_2\text{SO}_4$ needed) — that "ring in cold/dilute conditions" is how you tell $\text{NO}_2^-$ from $\text{NO}_3^-$.

**Tests with concentrated $\text{H}_2\text{SO}_4$ (halides and nitrate).**

- **Chloride $\text{Cl}^-$:** colourless, pungent $\text{HCl}$ gas (white fumes with $\text{NH}_3$). With $\text{AgNO}_3$: **white** $\text{AgCl}$, soluble in $\text{NH}_4\text{OH}$.
- **Bromide $\text{Br}^-$:** reddish-brown $\text{Br}_2$ vapour. With $\text{AgNO}_3$: **pale yellow** $\text{AgBr}$, partly soluble in ammonia.
- **Iodide $\text{I}^-$:** violet $\text{I}_2$ vapour. With $\text{AgNO}_3$: **yellow** $\text{AgI}$, insoluble in ammonia. (Fluoride is *excluded* from JEE-Advanced scope.)

**The Brown Ring Test for nitrate $\text{NO}_3^-$.** The classic: add freshly prepared $\text{FeSO}_4$ to the nitrate solution, then **carefully pour concentrated $\text{H}_2\text{SO}_4$ down the side** of the tilted tube so it forms a dense layer at the bottom. A **brown ring** appears at the junction:

$$3\text{Fe}^{2+} + 4\text{H}^+ + \text{NO}_3^- \rightarrow 3\text{Fe}^{3+} + \text{NO} + 2\text{H}_2\text{O}$$
$$[\text{Fe}(\text{H}_2\text{O})_6]^{2+} + \text{NO} \rightarrow [\text{Fe}(\text{H}_2\text{O})_5\text{NO}]^{2+} + \text{H}_2\text{O} \ (\text{brown})$$

The brown ring is the nitrosyl-iron complex $[\text{Fe}(\text{H}_2\text{O})_5\text{NO}]^{2+}$ (a redox process — see [[chem-08-redox]] — feeding a coordination complex, [[chem-20-coordination]]).

**Sulphate $\text{SO}_4^{2-}$:** add $\text{BaCl}_2$ → a **white precipitate $\text{BaSO}_4$ insoluble in dilute $\text{HCl}$** (this insolubility-in-acid distinguishes it from $\text{BaCO}_3$/$\text{BaSO}_3$, which dissolve):

$$\text{SO}_4^{2-} + \text{Ba}^{2+} \rightarrow \text{BaSO}_4\!\downarrow.$$

### Why the order and the conditions are everything

Step back and see the architecture. Cation analysis is a **sieve cascade**: each group reagent is chosen so that $Q>K_{sp}$ for that group's ions and $Q<K_{sp}$ for everything downstream — and the *condition* (cold vs hot, acidic vs basic, with or without $\text{NH}_4\text{Cl}$) is precisely what sets those concentrations through $K_{sp}$, the common-ion effect, and complex formation. Get the order or the medium wrong and ions co-precipitate or escape. That is the entire "principle" the JEE syllabus is asking about: **selective precipitation governed by solubility equilibria.**

## Worked examples

**Example 1 — Will a sulphide precipitate? (the core calculation).** A solution is $0.1\,\text{M}$ in $\text{Mn}^{2+}$ and saturated with $\text{H}_2\text{S}$, giving $[\text{S}^{2-}] = 1.0\times10^{-19}\,\text{M}$ in $0.3\,\text{M}\,\text{HCl}$. Will $\text{MnS}$ precipitate? ($K_{sp}(\text{MnS}) = 2.5\times10^{-13}$.)

Compute $Q = [\text{Mn}^{2+}][\text{S}^{2-}] = (0.1)(1.0\times10^{-19}) = 1.0\times10^{-20}$.
Since $Q = 10^{-20} < K_{sp} = 2.5\times10^{-13}$, **no precipitate** — $\text{MnS}$ stays dissolved in acid. This is exactly *why* $\text{Mn}^{2+}$ is a Group IV ion (caught only later in basic medium, where $[\text{S}^{2-}]$ is far higher) and not Group II. Contrast $\text{CuS}$ ($K_{sp}\approx10^{-36}$): $Q = (0.1)(10^{-19}) = 10^{-20} \gg 10^{-36}$, so $\text{CuS}$ *does* precipitate — Group II. One $[\text{S}^{2-}]$, two fates, decided by $K_{sp}$.

**Example 2 — controlling $[\text{S}^{2-}]$ with pH.** Saturated $\text{H}_2\text{S}$ has $[\text{H}_2\text{S}] = 0.1\,\text{M}$ and overall $K_a = K_{a1}K_{a2} = 1.1\times10^{-21}$. Find $[\text{S}^{2-}]$ at (a) $[\text{H}^+] = 0.3\,\text{M}$ (Group II) and (b) $[\text{H}^+] = 10^{-9}\,\text{M}$ (Group IV, basic).

Using $[\text{S}^{2-}] = K_a[\text{H}_2\text{S}]/[\text{H}^+]^2$:

(a) $[\text{S}^{2-}] = \dfrac{(1.1\times10^{-21})(0.1)}{(0.3)^2} = \dfrac{1.1\times10^{-22}}{0.09} \approx 1.2\times10^{-21}\,\text{M}.$

(b) $[\text{S}^{2-}] = \dfrac{(1.1\times10^{-21})(0.1)}{(10^{-9})^2} = \dfrac{1.1\times10^{-22}}{10^{-18}} = 1.1\times10^{-4}\,\text{M}.$

Raising the pH lifts $[\text{S}^{2-}]$ by **17 orders of magnitude** — that is how the same gas precipitates a *different* set of ions. (Mechanically: this is the common-ion / Le Chatelier shift you learned in [[chem-07-ionic-equilibrium]].)

**Example 3 — identifying an unknown from observations.** A white salt: (i) dissolves in water; (ii) flame test gives apple-green; (iii) solution gives a white precipitate with dilute $\text{H}_2\text{SO}_4$ that is **insoluble** in dilute $\text{HCl}$. Name the salt.

- Apple-green flame ⇒ cation is $\text{Ba}^{2+}$ (Group V).
- Now read the third clue carefully — direction matters. We **added** $\text{H}_2\text{SO}_4$ (supplying $\text{SO}_4^{2-}$), and a white acid-insoluble precipitate formed. That precipitate is $\text{BaSO}_4$, and since the sulphate came from our reagent, the precipitate is telling us about the **cation** in the salt, not its anion. Acid-insoluble white $\text{BaSO}_4$ is exactly the $\text{Ba}^{2+}$ fingerprint — so this confirms $\text{Ba}^{2+}$ a second time, agreeing with the flame.
- What about the salt's own anion? It dissolved freely in water and did nothing surprising, so it is a soluble, unreactive anion — a nitrate or a chloride. (A brown-ring test would settle nitrate.) **Salt: barium nitrate $\text{Ba}(\text{NO}_3)_2$** (or barium chloride), with $\text{Ba}^{2+}$ proven independently by both the flame colour and the acid-insoluble sulphate.

**Example 4 — JEE-style multi-step reasoning.** An aqueous solution gives a white precipitate with dil. $\text{HCl}$ that **dissolves in hot water**; the same solution gives a yellow precipitate with $\text{KI}$ and a brown ring with $\text{FeSO}_4/\text{conc. H}_2\text{SO}_4$. Identify the compound.

- White ppt with dil. $\text{HCl}$, soluble in **hot** water ⇒ $\text{PbCl}_2$, so cation is $\text{Pb}^{2+}$ (Group I; the hot-water solubility is $\text{PbCl}_2$'s signature, distinguishing it from $\text{AgCl}/\text{Hg}_2\text{Cl}_2$).
- Yellow ppt with $\text{KI}$ ⇒ $\text{PbI}_2$, confirms $\text{Pb}^{2+}$.
- Brown ring ⇒ anion is $\text{NO}_3^-$.
- **Compound: lead nitrate $\text{Pb}(\text{NO}_3)_2$.** Notice how three independent fingerprints converge — that redundancy is exactly how you avoid false positives in real analysis.

## Common traps

- **Wrong medium = wrong group.** Group II uses $\text{H}_2\text{S}$ in *acidic* solution; Group IV uses it in *basic*. If you pass $\text{H}_2\text{S}$ without first acidifying, $\text{Zn}^{2+}$ and $\text{Mn}^{2+}$ precipitate in Group II and ruin the separation. The medium *is* the reagent.
- **Forgetting $\text{NH}_4\text{Cl}$ before Group III.** Without it, $[\text{OH}^-]$ is too high and $\text{Mg}(\text{OH})_2$ co-precipitates with the Group III hydroxides — dragging a Group VI ion up by four groups.
- **$\text{PbCl}_2$ appears in two groups.** $\text{Pb}^{2+}$ is *partly* removed in Group I (its $\text{PbCl}_2$ is only sparingly soluble) and the rest in Group II as $\text{PbS}$. Don't be surprised to confirm lead in both — it's expected, not an error.
- **Using hot HCl in Group I.** $\text{PbCl}_2$ dissolves in hot water, so $\text{Pb}^{2+}$ would slip past Group I. Always use *cold dilute* HCl.
- **$Q$ vs $K_{sp}$ with stoichiometric coefficients.** For $\text{M}_x\text{X}_y$, $K_{sp} = [\text{M}]^x[\text{X}]^y$ — the powers are the coefficients. Students forget to square $[\text{Cl}^-]$ for $\text{PbCl}_2$ ($K_{sp}=[\text{Pb}^{2+}][\text{Cl}^-]^2$).
- **$\text{BaSO}_4$ vs $\text{BaCO}_3$.** Both are white precipitates with $\text{Ba}^{2+}$. The sulphate is **insoluble in dilute acid**; the carbonate dissolves with effervescence. Always test the precipitate's acid-solubility.
- **$\text{AgCl}$ darkening.** White $\text{AgCl}$ turns grey-violet in light (photo-decomposition) — don't mistake that for $\text{AgBr}$/$\text{AgI}$ colour.
- **Nesslerization / ammonium clash.** $\text{NH}_4^+$ must be tested *before* you add ammonium reagents, otherwise you can't tell original $\text{NH}_4^+$ from added.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — Why does $\text{H}_2\text{S}$ precipitate $\text{CuS}$ in acidic solution but not $\text{ZnS}$?</summary>

In acid, $[\text{S}^{2-}]$ is suppressed (common-ion effect: $[\text{S}^{2-}] = K_a[\text{H}_2\text{S}]/[\text{H}^+]^2$ is tiny). $\text{CuS}$ has an extremely small $K_{sp}$ ($\sim10^{-36}$), so even that minute $[\text{S}^{2-}]$ makes $Q>K_{sp}$; $\text{ZnS}$ has a much larger $K_{sp}$ ($\sim10^{-21}$), so $Q<K_{sp}$ and it stays dissolved until the medium is made basic (Group IV). It's purely $Q$ vs $K_{sp}$.

</details>

<details class="check"><summary>Checkpoint 2 — A salt gives a brown ring with $\text{FeSO}_4$ + conc. $\text{H}_2\text{SO}_4$ and a brick-red flame. What ions are present?</summary>

Brown ring ⇒ nitrate $\text{NO}_3^-$ (the $[\text{Fe}(\text{H}_2\text{O})_5\text{NO}]^{2+}$ complex). Brick-red flame ⇒ $\text{Ca}^{2+}$. The salt is calcium nitrate, $\text{Ca}(\text{NO}_3)_2$.

</details>

<details class="check"><summary>Checkpoint 3 — You add $\text{NH}_4\text{OH}$ to a Group III filtrate but forgot the $\text{NH}_4\text{Cl}$. What goes wrong?</summary>

Without $\text{NH}_4\text{Cl}$, the common-ion suppression of $[\text{OH}^-]$ is gone, so $[\text{OH}^-]$ rises high enough to make $Q>K_{sp}$ for $\text{Mg}(\text{OH})_2$ too. $\text{Mg}^{2+}$ (a Group VI ion) then co-precipitates with $\text{Fe}/\text{Al}/\text{Cr}$ hydroxides, giving a false Group III result. The $\text{NH}_4\text{Cl}$ is there precisely to keep $[\text{OH}^-]$ low enough to spare $\text{Mg}^{2+}$.

</details>

# Chemistry in Everyday Life

> The aspirin that kills your headache, the antacid that calms your stomach, the soap that washes the grease off your hands, and the saccharin in a "zero-sugar" cola — every one of them is a designed molecule doing a precise chemical job in your body or in your sink. This chapter is where all the organic and physical chemistry you have learned finally shows up in the medicine cabinet and the kitchen.

**Prerequisites:** [[chem-30-biomolecules]]

## The big idea

Most of chemistry in a JEE syllabus is about *making* molecules. This chapter is about **what molecules are for** — how a synthetic molecule slips into a living body and changes how it works, and how an everyday cleaning molecule grabs grease and drags it into water.

Two themes run through everything:

1. **Drugs are molecules that interact with a specific biological target** — usually a protein (an enzyme or a receptor) made of the amino acids and folded structures you met in [[chem-30-biomolecules]]. A drug works by *fitting* the target, the way a key fits a lock. Change the fit, change the effect.
2. **Cleansing agents are molecules with two personalities at once** — one end loves water, one end loves grease. That split personality (we call it *amphipathic*) is the entire secret of how soap works.

Good news for JEE: this chapter is mostly **classification, function, and a couple of key chemical ideas** (micelles, hard-water behaviour, the salt/structure of a soap vs. a detergent). The Advanced syllabus literally says "examples (excluding structures)" and "artificial sweeteners (names only)" — so you memorise *names and roles*, and you reason carefully about *cleansing action*. Let us build it up.

## Build-up

### Drugs and their targets

A **drug** is a chemical of low molecular mass (typically $100$–$500\ \text{u}$) that interacts with a **macromolecular target** in the body and produces a biological response. When that response is *therapeutic and useful*, we call the study and use of such drugs **chemotherapy** (the use of chemicals for treating disease).

The targets are the big biological molecules from [[chem-30-biomolecules]]:

- **Enzymes** — protein catalysts that speed up the body's reactions.
- **Receptors** — proteins (usually embedded in cell membranes) that receive chemical messages.
- **Nucleic acids** and **lipids/cell-membrane proteins** — targets for some antibiotics.

A drug must have the **right structure to bind** the target, and the **right shape and charge** to bind *selectively* — ideally one target, not a hundred. Selectivity is why a good drug cures the disease without poisoning everything else.

### How drugs interact with enzymes — competitive vs. non-competitive inhibition

Enzymes work by holding the **substrate** (the natural molecule) in an **active site** and lowering the activation energy of its reaction — exactly the catalysis idea from [[chem-10-kinetics]]. There are two ways a drug can interfere:

**1. Compete with the substrate (competitive inhibitor).** The drug *resembles* the natural substrate, so it sits in the **active site** itself and blocks the real substrate from getting in. Because it competes for the same site, more substrate can out-muscle it.

**2. Block the active site indirectly (non-competitive / allosteric inhibitor).** The drug binds at a *different* site (an **allosteric site**), and this binding changes the shape of the active site so the substrate no longer fits.

A particularly clever trick: some inhibitors bind the enzyme **strongly and irreversibly** (e.g. a covalent bond), permanently destroying its activity. The body then has to synthesise fresh enzyme. Many antibiotics work exactly this way.

### How drugs interact with receptors — agonists and antagonists

**Receptors** are proteins in the cell membrane. The body's chemical messengers (hormones, neurotransmitters) bind the receptor, change its shape, and pass a message *into* the cell. Drugs can hijack this:

- An **agonist** mimics the natural messenger, binds the receptor, and *triggers* the same response. (Used when the body lacks the natural messenger.)
- An **antagonist** binds the receptor but does *not* trigger it — it just sits there and **blocks** the natural messenger. (Used when the body's own message is causing trouble.)

This single agonist/antagonist idea explains *most* of the drug classes below.

### Classifying drugs (four ways)

Drugs can be sorted by:

1. **Pharmacological effect** — what they do (e.g. all *analgesics* relieve pain, regardless of structure). Useful for doctors.
2. **Drug action** — the *mechanism* (e.g. all *antihistamines* block the histamine receptor). Useful for understanding how they work.
3. **Chemical structure** — drugs sharing a common skeleton (e.g. the *sulpha drugs* share the sulphonamide group). Useful for chemists predicting activity.
4. **Molecular target** — which macromolecule they hit (enzyme, receptor, etc.). Useful for drug *design*.

Now the named classes the syllabus demands. Remember: **names + roles + mechanism class**, not structures.

### Antacids — neutralising stomach acid

Your stomach secretes hydrochloric acid ($\text{HCl}$) to digest food. Too much acid causes hyperacidity and ulcers. **Antacids** remove the excess.

- **Mild bases** that simply *neutralise* the acid: $\text{NaHCO}_3$ (baking soda), $\text{Mg(OH)}_2$ (milk of magnesia), $\text{Al(OH)}_3$, and metal hydroxide/carbonate mixtures. This is just an [[chem-07-ionic-equilibrium]] acid–base neutralisation:
$$\text{Mg(OH)}_2 + 2\,\text{HCl} \longrightarrow \text{MgCl}_2 + 2\,\text{H}_2\text{O}$$
But raising the stomach's $\text{pH}$ too much makes it secrete *even more* acid — these only treat the symptom.

- **A smarter, mechanism-based antacid: histamine $H_2$ receptor antagonists.** Acid release in the stomach is triggered when **histamine** activates the $H_2$ receptor on the acid-secreting cells. Drugs like **cimetidine** and **ranitidine** are **antagonists** that block this $H_2$ receptor, so the cells *stop making acid in the first place*. This was a revolution — it treats the cause, not the symptom.

### Antihistamines — blocking the *other* histamine receptor

Histamine is a messenger involved in allergies: it dilates blood vessels, causes the runny nose, sneezing, and itching of an allergic reaction (and inflammation). **Antihistamines** are **antagonists** of the **$H_1$ histamine receptor** — they block histamine from acting, relieving allergy symptoms.

Examples: **brompheniramine, terfenadine, diphenhydramine.**

> **Crucial JEE point:** antihistamines block the **$H_1$** receptor (allergy), while antacids like cimetidine block the **$H_2$** receptor (acid). That is *why* an antiallergy antihistamine does **not** reduce stomach acid, and a stomach-acid drug does **not** stop your sneezing — different receptors, even though both involve histamine.

### Neurologically active drugs: tranquilizers and analgesics

These act on the **nervous system** by altering the chemical messengers (neurotransmitters) that pass signals between nerve cells.

**Tranquilizers** treat stress, anxiety, mild/severe mental disease — they are the essential component of **sleeping pills**. Some are **antidepressants**: they inhibit the enzymes that break down the "feel-good" neurotransmitters (noradrenaline, serotonin), so these messengers last longer and mood lifts. (This is *enzyme inhibition* again.)
Examples: **iproniazid** and **phenelzine** (antidepressants); **chlordiazepoxide, meprobamate, valium (diazepam), barbiturates** (e.g. **veronal, luminal** — derivatives of barbituric acid), **equanil** (used for anxiety and high blood pressure).

**Analgesics** reduce pain *without* causing unconsciousness, mental confusion, or loss of coordination. Two kinds:

- **Non-narcotic (non-addictive)** analgesics: **aspirin** and **paracetamol**. Aspirin also has **antipyretic** (fever-reducing), **anti-inflammatory**, and **anti-blood-clotting** properties — it is given to heart-attack patients precisely because it prevents platelet clotting. (Aspirin is acetylsalicylic acid, an *ester* — chemistry from [[chem-28-aldehydes-ketones-acids]].)
- **Narcotic (opioid)** analgesics: **morphine** and its relatives ("opiates", from the opium poppy). In medicinal doses they relieve pain and bring sleep; in larger doses they are poisonous and **addictive**. Used for post-operative and terminal (cancer) pain.

### Antimicrobials — killing or stopping micro-organisms

An **antimicrobial** drug tends to **destroy, prevent, or inhibit the growth** of disease-causing micro-organisms (bacteria, fungi, viruses, parasites). Sub-types:

**Antibiotics.** Originally substances *produced wholly or partly by micro-organisms* that, in low concentration, **kill or inhibit other micro-organisms**. (Now also fully synthetic.) Two flavours:
- **Bactericidal** — *kill* the organism: **penicillin, ofloxacin, aminoglycosides.**
- **Bacteriostatic** — *inhibit growth* (the body's immune system finishes them off): **erythromycin, tetracycline, chloramphenicol.**

A second classification by **range**:
- **Narrow-spectrum** — effective against one group (e.g. Gram-positive *or* Gram-negative): penicillin G.
- **Broad-spectrum** — effective against a wide range of microbes: **chloramphenicol** (treats typhoid, dysentery, certain pneumonia), **tetracycline.** ("Limited-spectrum" sits in between.)

The first antibiotic, **penicillin** (Fleming, 1929), came from a mould (*Penicillium*). **Salvarsan**, an arsenic compound used against syphilis (Ehrlich), was an early synthetic antibacterial.

**Antiseptics and disinfectants** — both *kill or prevent the growth of* micro-organisms, but:
- **Antiseptics** are applied to **living tissue** (skin, wounds, mouth). Examples: **Dettol** (a mixture of chloroxylenol and terpineol); **bithionol** (added to soaps to give antiseptic property); **tincture of iodine** ($2$–$3\%$ iodine in alcohol–water); **iodoform** (an antiseptic for wounds); **boric acid** (dilute aqueous solution, for the eyes).
- **Disinfectants** are applied to **non-living objects** (floors, drains, instruments) — they are *too harsh* for living tissue.

> **The same chemical, two roles:** **phenol** at **$0.2\%$** concentration acts as an **antiseptic**, but at **$1\%$** it is a **disinfectant**. **Concentration decides the role.** $\text{SO}_2$ and chlorine are disinfectants in very low concentration.

**Sulpha drugs** (e.g. **sulphapyridine**, **sulphadiazine**) — synthetic antibacterials with the sulphonamide group, used as alternatives to antibiotics. **Sulphanilamide** is a classic competitive inhibitor: it resembles a nutrient bacteria need, so it competitively blocks the bacterial enzyme.

### Antifertility drugs — controlling reproduction

**Antifertility drugs** (oral contraceptives, "the pill") **control pregnancy** by interfering with the hormone cycle. They are essentially **synthetic versions of the female sex hormones** progesterone and oestrogen — they trick the body into a hormonal state where ovulation does not occur. Examples: **norethindrone** (a synthetic progesterone derivative) and **ethynylestradiol / novestrol** (a derivative of oestrogen).

### Chemicals in food: sweeteners, preservatives, antioxidants

**Artificial sweetening agents** give sweetness without the calories of sugar — important for diabetics and weight management. The syllabus wants **names only** (and one or two key facts):

| Sweetener | Sweetness vs. sucrose | Note |
|---|---|---|
| **Saccharin** | $\sim 550\times$ | First artificial sweetener; excreted unchanged; safe for diabetics. |
| **Aspartame** | $\sim 100\times$ | Most common; a *dipeptide* ester — **unstable to heat**, so for cold foods/soft drinks only. |
| **Alitame** | $\sim 2000\times$ | High potency; hard to control sweetness in a recipe. |
| **Sucralose** | $\sim 600\times$ | A chlorinated sugar; stable at cooking temperature; no calories. |

(Saccharin is sold as its sodium/calcium salt. Aspartame "breaks down" on cooking is the favourite JEE one-liner.)

**Food preservatives** prevent spoilage by killing or inhibiting micro-organisms: **sodium benzoate** ($\text{C}_6\text{H}_5\text{COONa}$, the commonest), **salts of sorbic acid and propanoic acid**; and the oldest preservatives, **table salt, sugar, and vegetable oils** (which preserve by removing water that microbes need).

**Antioxidants** are food additives that *retard the oxidation* of food (rancidity of fats/oils) — they are **more easily oxidised than the food**, so they get oxidised first and protect the food. Examples: **BHT** (butylated hydroxytoluene) and **BHA** (butylated hydroxyanisole); $\text{SO}_2$ and sulphite salts. (The oxidation/reduction logic here is [[chem-08-redox]].)

### Soaps — the chemistry of cleaning

A **soap** is the **sodium or potassium salt of a long-chain fatty acid** (from $\text{C}_{12}$ to $\text{C}_{18}$), e.g. **sodium stearate** $\text{C}_{17}\text{H}_{35}\text{COONa}$. It is made by **saponification** — boiling a fat or oil (a triester of glycerol, a *triglyceride* from [[chem-30-biomolecules]]) with $\text{NaOH}$:
$$\underbrace{(\text{C}_{17}\text{H}_{35}\text{COO})_3\text{C}_3\text{H}_5}_{\text{fat (glyceryl stearate)}} + 3\,\text{NaOH} \longrightarrow 3\,\underbrace{\text{C}_{17}\text{H}_{35}\text{COONa}}_{\text{soap}} + \underbrace{\text{C}_3\text{H}_5(\text{OH})_3}_{\text{glycerol}}$$
The soap is precipitated out by adding common salt — **salting out**. Hard ($\text{Na}$) soaps are for washing; soft ($\text{K}$) soaps (more soluble) are for shaving creams; **transparent soaps** are made by dissolving soap in ethanol and evaporating; **medicated soaps** carry bithionol (antiseptic).

**Why a soap molecule cleans — the two ends.** A stearate ion $\text{C}_{17}\text{H}_{35}\text{COO}^-$ has:
- a long **hydrocarbon tail** ($\text{C}_{17}\text{H}_{35}-$) that is **non-polar and hydrophobic** ("water-fearing") — but it *loves grease/oil*.
- an ionic **carboxylate head** ($-\text{COO}^-$) that is **polar and hydrophilic** ("water-loving").

This dual nature is **amphipathic**. In water above a critical concentration, soap molecules cluster into spherical aggregates called **micelles**: all the greasy tails point **inward** (away from water), all the ionic heads face **outward** (into water). This is a [[chem-13-surface-chemistry]] phenomenon — soap solutions are *colloidal* (a "colloid" just means particles bigger than dissolved molecules but too small to settle out; here many soap molecules associate into one micelle-sized particle, hence an "associated colloid").

**Cleansing action, step by step:**
1. The greasy dirt on cloth/skin will not dissolve in water (oil and water do not mix).
2. The **hydrophobic tails dig into the oil droplet**; the **hydrophilic heads stay in the water**, surrounding the droplet.
3. The oil is now trapped inside a micelle, with a charged outer surface. Because all these micelles carry the **same negative charge, they repel each other** and stay suspended (an *emulsion* — tiny oil droplets dispersed evenly through the water rather than floating back together) instead of recombining.
4. Mechanical agitation lifts the micelle-wrapped grease off the surface, and it **rinses away with the water.**

This is, fundamentally, *like dissolves like* turned into a machine.

### Why soap fails in hard water — and why detergents win

**Hard water** contains $\text{Ca}^{2+}$ and $\text{Mg}^{2+}$ ions. These react with the soap's carboxylate to form an **insoluble precipitate** — the grey "scum" (curdy mass) you see:
$$2\,\text{C}_{17}\text{H}_{35}\text{COO}^-\text{Na}^+ + \text{Ca}^{2+} \longrightarrow \underbrace{(\text{C}_{17}\text{H}_{35}\text{COO})_2\text{Ca}\downarrow}_{\text{insoluble scum}} + 2\,\text{Na}^+$$
So a lot of soap is wasted just precipitating, and the scum sticks to clothes. Soaps are also useless in **acidic water** (the $\text{H}^+$ converts the carboxylate back to the un-ionised, insoluble fatty acid).

**Synthetic detergents** solve this. A detergent has the *same* design — a long hydrophobic tail plus a hydrophilic head — but the head is a **stronger acid's salt** (sulphonate or sulphate, $-\text{SO}_3^-$ or $-\text{OSO}_3^-$) instead of a carboxylate. The **calcium and magnesium salts of sulphonates/sulphates are soluble**, so **detergents work in hard *and* acidic water**. Three classes:

- **Anionic detergents** — the cleansing part is an **anion**. Made from long-chain alcohols/hydrocarbons: e.g. **sodium lauryl sulphate** $\text{CH}_3(\text{CH}_2)_{11}\text{OSO}_3^-\text{Na}^+$ and **sodium alkylbenzenesulphonates (SDBS)**. Used in toothpastes and most laundry/dishwashing powders.
- **Cationic detergents** — the cleansing part is a **cation**, usually a **quaternary ammonium** salt of a long chain (a nitrogen atom carrying four carbon groups, so it keeps a permanent positive charge), e.g. cetyltrimethylammonium bromide. They have **germicidal** properties (used in hair conditioners). Expensive.
- **Non-ionic detergents** — **no ionic head at all**; cleansing comes from a polar but uncharged group. Example: a fatty-acid ester of polyethylene glycol (liquid dishwashing detergents). They remove grease by forming hydrogen bonds, not by ionic charge.

**Biodegradability — an environmental catch (links to [[chem-23-environmental]]).** Early detergents had **highly branched** hydrocarbon chains; bacteria in sewage cannot break those down, so the detergent persisted and foamed up in rivers. The fix: use **straight (linear) chains**, which bacteria *can* oxidise. **Straight-chain detergents are biodegradable; branched-chain ones are not.**

## Worked examples

**Example 1 — Receptor logic.** *Cimetidine and ranitidine reduce stomach acid, yet histamine is involved in both acid secretion and allergy. Explain why an antihistamine like terfenadine does not reduce stomach acid.*

Histamine acts through **two different receptors**. Acid secretion in the stomach is triggered via the **$H_2$ receptor**; the allergic response is triggered via the **$H_1$ receptor**. Cimetidine/ranitidine are **$H_2$ antagonists** — they block only the acid-secretion receptor. Terfenadine is an **$H_1$ antagonist** — it blocks only the allergy receptor. Because each drug is selective for a *different* receptor, the antihistamine has no effect on the $H_2$-driven acid secretion. (Selectivity of binding is the whole point of good drug design.)

**Example 2 — Saponification stoichiometry.** *How many moles of $\text{NaOH}$ are needed to fully saponify $1$ mole of glyceryl tristearate, and what neutral by-product forms?*

A fat is a **triester** of glycerol with three fatty-acid chains. Hydrolysing each ester linkage consumes one $\text{NaOH}$, so $1$ mole of the triglyceride needs $\boxed{3}$ **moles of $\text{NaOH}$**, giving $3$ moles of sodium stearate (the soap) and $1$ mole of **glycerol**, $\text{C}_3\text{H}_5(\text{OH})_3$:
$$(\text{C}_{17}\text{H}_{35}\text{COO})_3\text{C}_3\text{H}_5 + 3\,\text{NaOH} \longrightarrow 3\,\text{C}_{17}\text{H}_{35}\text{COONa} + \text{C}_3\text{H}_5(\text{OH})_3$$
Glycerol is a valuable by-product (recovered for cosmetics and explosives).

**Example 3 — Hard-water reasoning.** *A laundry soap leaves a sticky grey scum on clothes washed in well water but a synthetic detergent does not. Identify the chemistry and write the reaction responsible for the scum.*

Well water is **hard** — it contains $\text{Ca}^{2+}$/$\text{Mg}^{2+}$. The soap is a **sodium carboxylate**; its calcium and magnesium salts are **insoluble**, so they precipitate as scum:
$$2\,\text{C}_{17}\text{H}_{35}\text{COONa} + \text{Ca}^{2+} \longrightarrow (\text{C}_{17}\text{H}_{35}\text{COO})_2\text{Ca}\!\downarrow + 2\,\text{Na}^+$$
The detergent's hydrophilic head is a **sulphonate/sulphate** instead of a carboxylate, and the **$\text{Ca}^{2+}$/$\text{Mg}^{2+}$ salts of sulphonates are soluble** — so no precipitate forms and the detergent keeps cleaning in hard water.

**Example 4 — Sweetener selection.** *A beverage company wants a calorie-free sweetener for a soft drink and also for a baked dessert mix. Recommend one for each and justify chemically.*

For the **cold soft drink**, **aspartame** is fine (it is the standard cola sweetener, $\sim 100\times$ sucrose). But aspartame is a **dipeptide ester that decomposes on heating**, losing its sweetness, so it must **not** be used in the **baked** product. For the **baked dessert**, choose **sucralose** (a chlorinated sucrose, $\sim 600\times$, **stable to cooking temperatures**) or **saccharin** (heat-stable). The deciding property is **thermal stability** — a classic everyday-chemistry distinction.

## Common traps

- **$H_1$ vs. $H_2$ confusion.** Antihistamines (allergy) block $H_1$; "antacid" drugs like cimetidine/ranitidine block $H_2$. They are *not* interchangeable.
- **"Antacid" ≠ only a base.** Mild bases ($\text{NaHCO}_3$, $\text{Mg(OH)}_2$) neutralise existing acid; cimetidine/ranitidine **prevent** acid release at the receptor. Both are antacids, by different mechanisms.
- **Antiseptic vs. disinfectant.** Antiseptic → **living tissue**; disinfectant → **non-living surfaces**. Same molecule (phenol) can be either — **$0.2\%$ = antiseptic, $1\%$ = disinfectant**. Concentration decides.
- **Bactericidal vs. bacteriostatic.** Bactericidal *kills* (penicillin, ofloxacin, aminoglycosides); bacteriostatic *inhibits growth* (erythromycin, tetracycline, chloramphenicol). Do not mix up the lists.
- **Narcotic vs. non-narcotic analgesic.** Morphine and opiates are *narcotic* (addictive); aspirin and paracetamol are *non-narcotic* (non-addictive). Aspirin is also antipyretic and anti-clotting.
- **Aspartame's heat instability** is the single most-tested sweetener fact — it is for **cold** foods only.
- **Soap fails in hard *and* acidic water; detergents do not.** The reason is the *head group* — carboxylate (insoluble $\text{Ca}/\text{Mg}$ salts) vs. sulphonate/sulphate (soluble $\text{Ca}/\text{Mg}$ salts). Do not attribute it to the tail.
- **Biodegradability is about the *chain*, not the head.** **Straight (linear) chains are biodegradable; branched chains are not.** The classic environmental gotcha.
- **Cationic detergents are germicidal**; anionic are the everyday laundry/toothpaste ones; non-ionic have no charged head at all. Match the type to the property.
- **Competitive inhibitor → resembles substrate, binds the *active site*.** Non-competitive/allosteric → binds *elsewhere* and distorts the active site. Don't swap these.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — Phenol is listed both as an antiseptic and a disinfectant. How is that possible, and what is the deciding factor?</summary>

It depends on **concentration**: a **$0.2\%$** aqueous solution of phenol acts as an **antiseptic** (safe enough for living tissue), while a **$1\%$** solution acts as a **disinfectant** (used on non-living surfaces). Antiseptics go on living tissue, disinfectants on inanimate objects — and for phenol the dilution sets which job it does. *Why:* higher concentration is too toxic for living cells but better at killing microbes on hard surfaces.

</details>

<details class="check"><summary>Checkpoint 2 — Why does ordinary soap form a curdy scum in hard water while a synthetic detergent does not?</summary>

Soap is a **sodium salt of a fatty (carboxylic) acid**, and the **calcium/magnesium carboxylates are insoluble**, so in hard water ($\text{Ca}^{2+}$, $\text{Mg}^{2+}$) they precipitate as scum: $2\,\text{RCOONa} + \text{Ca}^{2+} \to (\text{RCOO})_2\text{Ca}\downarrow + 2\,\text{Na}^+$. A detergent's head is a **sulphonate/sulphate**, whose $\text{Ca}^{2+}$/$\text{Mg}^{2+}$ salts are **soluble** — so no scum, and it cleans in hard water. *Why:* the head-group chemistry, not the tail, controls solubility with hardness ions.

</details>

<details class="check"><summary>Checkpoint 3 — A drug is described as a "competitive inhibitor" of an enzyme. Where does it bind, and how could you reduce its effect?</summary>

A competitive inhibitor **resembles the natural substrate** and binds in the enzyme's **active site**, blocking the substrate. Because it *competes* for the same site, you can **out-compete it by increasing the substrate concentration** — more substrate raises the chance the active site is occupied by substrate rather than inhibitor. *Why:* binding to the same site means the two molecules are in a reversible tug-of-war governed by their relative concentrations.

</details>

# Surface Chemistry

> The activated charcoal in your water filter, the platinum in a car's catalytic converter, the soap that lifts grease off a plate, and the gold-ruby glass of a medieval cathedral window — all four work because *something interesting happens at a surface*, where a solid or liquid meets the world.

**Prerequisites:** [[chem-02-states-of-matter]]

## The big idea

A molecule sitting deep inside a chunk of solid is happy: it's pulled equally in every direction by its neighbours, so the forces cancel. But a molecule **on the surface** has neighbours below and beside it, and *nothing* above. Those bonds point uselessly into empty space — they are **unsatisfied**. The surface is hungry.

That hunger is the whole story of this chapter. Because surface particles have leftover attractive force, they grab onto whatever drifts by — gas molecules, dye molecules, ions — and hold them. That grabbing is called **adsorption**. When a hungry surface speeds up a reaction by holding the reactants close, that's **catalysis**. And when particles are *so small* that they are almost all surface, they refuse to settle out of a liquid and form a strange in-between state called a **colloid**.

Three ideas — adsorption, catalysis, colloids — and one root cause: **surfaces have unbalanced forces**. Everything below builds from that.

## Build-up

### Adsorption vs absorption

First, a vocabulary trap that JEE loves. **Adsorption** is a *surface* phenomenon — the substance accumulates only on the surface, like dew clinging to a glass. **Absorption** is *bulk* — the substance spreads uniformly throughout, like water soaking into a sponge. When both happen together (water vapour taken up by silica gel sits on the surface *and* in the pores), we call it **sorption**.

- The substance that *gets stuck* on the surface is the **adsorbate** (e.g. the gas).
- The surface that *does the sticking* is the **adsorbent** (e.g. charcoal).

Good adsorbents are things with enormous surface area per gram: **activated charcoal, silica gel, alumina ($\text{Al}_2\text{O}_3$), and metals in finely divided form** (the powder of platinum, nickel). A single gram of activated charcoal can have a surface area of hundreds of square metres — that is why it's the workhorse of gas masks and water filters.

### Why adsorption always releases heat

Adsorption is **always exothermic**: $\Delta H < 0$. Here's the airtight argument JEE expects you to reproduce. When a gas molecule lands on a surface, the surface's *unbalanced* forces become *satisfied* — energy is released as the system drops to lower energy, so $\Delta H$ is negative.

But adsorption is also spontaneous, so $\Delta G < 0$. And a free gas molecule flying around in 3D, once pinned to a 2D surface, has **lost freedom** — its disorder falls, so $\Delta S < 0$. Now use the master equation from [[chem-05-thermodynamics]]:

$$\Delta G = \Delta H - T\,\Delta S$$

For $\Delta G$ to stay negative when $\Delta S$ is negative, the term $-T\Delta S$ is *positive* (works against spontaneity), so $\Delta H$ must be negative *and large enough* to win. This is also why **adsorption decreases as temperature rises** — raise $T$ and the $-T\Delta S$ penalty grows, eventually overwhelming $\Delta H$ and pushing $\Delta G$ positive, so the gas leaves (**desorption**).

### Physisorption vs chemisorption — the two flavours

Adsorption comes in two strengths, and telling them apart is a guaranteed exam question.

**Physisorption** (physical adsorption): the adsorbate is held by weak **van der Waals forces** — the same feeble attractions that liquefy gases (see [[chem-02-states-of-matter]]).

**Chemisorption** (chemical adsorption): the adsorbate forms an actual **chemical bond** with the surface, like a thin layer of a new compound.

| Property | Physisorption | Chemisorption |
|---|---|---|
| Force | van der Waals (weak) | chemical bond (strong) |
| Enthalpy $-\Delta H$ | $20\text{–}40\ \text{kJ/mol}$ | $80\text{–}240\ \text{kJ/mol}$ |
| Specificity | non-specific (any gas) | highly specific |
| Reversibility | easily reversible | usually irreversible |
| Layers | **multilayer** | **monolayer** only |
| Activation energy | none / very low | appreciable |

The trickiest point: **how each depends on temperature.** Physisorption *decreases* with rising temperature (weak bonds break easily). Chemisorption is sneaky — it first *increases* with temperature (because it needs activation energy to get over the bond-forming hump, exactly like an ordinary reaction in [[chem-10-kinetics]]) and only *then* decreases at high $T$. A graph of chemisorption vs temperature therefore rises to a peak and falls.

Both kinds increase with **pressure** (more gas molecules pressed onto the surface) and with **surface area** (more landing spots), and both prefer **easily liquefiable gases** — gases with higher critical temperatures (like $\text{SO}_2$, $\text{NH}_3$) are adsorbed more than permanent gases (like $\text{H}_2$, $\text{N}_2$), because stronger intermolecular forces mean stronger van der Waals grip.

### The Freundlich adsorption isotherm

At *fixed temperature*, how much gas does a surface adsorb as you crank up the pressure? Plot $\frac{x}{m}$ (mass of gas adsorbed per gram of adsorbent) against pressure $P$ and you get a curve that rises, then flattens — once every surface site is occupied, more pressure does nothing. The curve at constant temperature is an **isotherm**.

Freundlich gave an empirical fit:

$$\frac{x}{m} = k\,P^{1/n} \qquad (n \ge 1)$$

where $k$ and $n$ are constants for a given gas–adsorbent pair at a given temperature. Read off the limits:

- **Low pressure:** $1/n \to 1$, so $\frac{x}{m} \propto P^1$ — adsorption is *directly* proportional to pressure.
- **High pressure:** $1/n \to 0$, so $\frac{x}{m} \propto P^0$ — adsorption becomes *independent* of pressure (the plateau, surface saturated).
- **Intermediate:** $1/n$ is a fraction between $0$ and $1$.

To find the constants, take logs (the same linearisation trick from [[found-05-logarithms]]):

$$\log\frac{x}{m} = \log k + \frac{1}{n}\log P$$

Plot $\log\frac{x}{m}$ (y-axis) against $\log P$ (x-axis): you get a **straight line of slope $\tfrac{1}{n}$ and intercept $\log k$**. That linear plot is the single most-tested graph of the chapter. For adsorption *from solution*, just replace $P$ by concentration $C$: $\frac{x}{m} = k\,C^{1/n}$.

The flaw to remember: Freundlich's equation **fails at high pressure** — it predicts $\frac{x}{m}$ keeps rising as $P^{1/n}$, but experiment shows a true plateau. (The Langmuir isotherm fixes this with a monolayer model, but Freundlich is all JEE Advanced requires.)

### Catalysis — surfaces that speed reactions

A **catalyst** speeds up a reaction without being consumed, by providing an **alternative pathway with lower activation energy** $E_a$. It does *not* change $\Delta G$, $\Delta H$, or the equilibrium constant $K$ — it only helps you *reach* equilibrium faster (it speeds the forward and reverse reactions equally). This connects straight to the Arrhenius picture in [[chem-10-kinetics]]: lowering $E_a$ multiplies the rate constant via $k = A\,e^{-E_a/RT}$, and it leaves the [[chem-06-equilibrium]] position untouched.

**Homogeneous catalysis** — catalyst and reactants in the *same phase* (usually all in solution or all gas):
- Lead-chamber process: $\text{NO}(g)$ catalyses $2\text{SO}_2 + \text{O}_2 \to 2\text{SO}_3$ (all gases).
- Acid hydrolysis of an ester, catalysed by $\text{H}^+(aq)$ (all in solution).

**Heterogeneous catalysis** — catalyst in a *different phase*, almost always a **solid** speeding a gas or liquid reaction. Here surface chemistry shines: the reactant gases are *chemisorbed* onto the solid surface, which weakens their bonds, they react on the surface, and the product desorbs. Classics:
- Haber process: $\text{N}_2 + 3\text{H}_2 \xrightarrow{\text{Fe}} 2\text{NH}_3$ (iron catalyst).
- Contact process: $2\text{SO}_2 + \text{O}_2 \xrightarrow{\text{V}_2\text{O}_5} 2\text{SO}_3$.
- Ostwald process: $4\text{NH}_3 + 5\text{O}_2 \xrightarrow{\text{Pt}} 4\text{NO} + 6\text{H}_2\text{O}$.
- Hydrogenation of oils: vegetable oil $+ \text{H}_2 \xrightarrow{\text{Ni}}$ vanaspati.

**Activity** measures how fast a catalyst works (depends on the strength of chemisorption — strong enough to hold reactants, weak enough to release products). **Selectivity** is the ability to steer reactants toward *one specific product*; e.g. CO + H₂ gives methane over Ni, methanol over Cu/ZnO, and gasoline over cobalt. Selectivity is why a catalyst is chosen, not just speed.

A **promoter** boosts catalyst activity ($\text{Mo}$ promotes Fe in the Haber process); a **poison** destroys it (arsenic poisons the Pt catalyst in the contact process by chemisorbing irreversibly and blocking sites).

**Enzyme catalysis** — enzymes are protein **biocatalysts** of staggering efficiency and specificity. Each enzyme has an **active site** shaped to fit one substrate (the *lock-and-key* model). Mechanism: substrate binds to form an enzyme–substrate complex, reacts, then releases product:

$$E + S \rightleftharpoons ES \to E + P$$

Enzymes work best at an optimum temperature ($\approx 37^\circ\text{C}$ in the body) and optimum pH; they are denatured (destroyed) outside this range. Examples: maltase ($\text{maltose} \to \text{glucose}$), zymase (glucose $\to$ ethanol), pepsin (proteins $\to$ peptides). You'll meet these proteins again in [[chem-30-biomolecules]].

### Colloids — the in-between state of matter

Mix salt into water and it dissolves invisibly: a **true solution** (particle size $< 1\ \text{nm}$). Mix sand into water and it settles out: a **suspension** ($> 1000\ \text{nm} = 1\ \mu\text{m}$). In between sits the **colloid**: particles of $1$ to $1000\ \text{nm}$ — too small to see or settle, too big to be a true solution. Milk, blood, fog, smoke, jelly, and paint are all colloids.

A colloid has two parts: the **dispersed phase** (the scattered particles, like fat droplets in milk) and the **dispersion medium** (what they float in, like water in milk). Mix the three states of matter and you get eight named types:

| Dispersed phase | Medium | Name | Example |
|---|---|---|---|
| Solid | Liquid | sol | paint, ink |
| Liquid | Liquid | emulsion | milk |
| Gas | Liquid | foam | whipped cream |
| Solid | Gas | aerosol | smoke |
| Liquid | Gas | aerosol | fog, clouds |
| Solid | Solid | solid sol | ruby glass |
| Liquid | Solid | gel | cheese, butter |
| Gas | Solid | solid foam | foam rubber, pumice |

(A gas-in-gas mixture is always a true solution — gases mix at the molecular level — so there's no such colloid.)

### Lyophilic vs lyophobic sols

Classify sols by how the dispersed phase feels about the medium.

- **Lyophilic** ("liquid-loving"): strong affinity for the medium; form spontaneously just by mixing (starch, gelatin, gum). They are **reversible** (evaporate and re-add the medium and they re-form) and **very stable** — the particles are heavily solvated, wrapped in a protective shell of solvent.
- **Lyophobic** ("liquid-fearing"): no affinity; must be made by special methods. They are **irreversible** and **unstable** — kept apart only by like charges on the particles. Examples: sols of metals (gold sol) and insoluble salts ($\text{As}_2\text{S}_3$).

### Methods of preparing colloids

Lyophobic sols sit *between* true solutions and suspensions, so you can sneak up on them from either side — shrink big particles down (**dispersion**) or grow small ones up (**condensation**).

**Dispersion methods (break it down):**
- **Mechanical**: grind the solid in a colloid mill (used for paints, ink).
- **Electrical disintegration (Bredig's arc)**: strike an electric arc between two metal electrodes under water; the metal vaporises and condenses into a sol. Used for gold, silver, platinum sols.
- **Peptisation**: convert a fresh *precipitate* into a sol by adding a small amount of **electrolyte** (the peptising agent). The precipitate adsorbs the electrolyte's ions, gains charge, and breaks apart into colloidal particles. E.g. $\text{Fe(OH)}_3$ precipitate $+\ \text{FeCl}_3 \to$ $\text{Fe(OH)}_3$ sol.

**Condensation methods (build it up):** carry out a chemical reaction so that the product particles stop growing at colloidal size:
- **Oxidation**: $2\text{H}_2\text{S} + \text{SO}_2 \to 3\text{S}\!\downarrow + 2\text{H}_2\text{O}$ gives a sulfur sol.
- **Reduction**: $2\text{AuCl}_3 + 3\text{SnCl}_2 \to 3\text{SnCl}_4 + 2\text{Au}$ gives a gold sol.
- **Hydrolysis**: $\text{FeCl}_3 + 3\text{H}_2\text{O} \to \text{Fe(OH)}_3\ (\text{sol}) + 3\text{HCl}$.

After preparation the sol is **purified by dialysis** — put the sol in a parchment/cellophane bag in running water; small ions and molecules diffuse out through the membrane while the big colloidal particles stay behind. Speeding this up with an electric field is **electrodialysis**.

### General properties of colloids

These four properties are the colloid's "fingerprint", each a direct consequence of particle size or surface charge.

**1. Tyndall effect (optical).** Colloidal particles are big enough to **scatter light**, so a beam passing through a colloid is visible as a bright cone (the *Tyndall cone*). A true solution shows nothing — its particles are too small. This is why you see the path of car headlights in fog and sunbeams through dusty air, and why the sky is colloidal-blue. It's the quickest way to *tell a colloid from a true solution*.

**2. Brownian motion (kinetic).** Under a microscope, colloidal particles zig-zag ceaselessly. The cause: random, unbalanced bombardment by the fast-moving medium molecules (kinetic theory, [[chem-02-states-of-matter]]). This perpetual jostling keeps particles from settling under gravity and helps stabilise the sol.

**3. Charge & electrophoresis (electrical).** Every colloidal particle in a given sol carries the **same sign of charge** (by preferential adsorption of ions). $\text{As}_2\text{S}_3$ and metal sols are negative; $\text{Fe(OH)}_3$ and $\text{Al(OH)}_3$ sols are positive. Apply a voltage and the charged particles migrate to the opposite electrode — **electrophoresis** — proving the charge exists. Because all particles repel one another with like charge, the sol stays dispersed; **this charge is the main thing keeping a lyophobic sol stable.**

**4. Coagulation (precipitation).** Neutralise that charge and the particles clump and settle — **coagulation** (or flocculation). The fastest way is adding an **electrolyte**: its oppositely-charged ion neutralises the colloid.

> **Hardy–Schulze rule:** the coagulating power of an ion rises *steeply* with its charge. To coagulate a *negative* sol you need a *positive* ion, and $\text{Al}^{3+} > \text{Ca}^{2+} > \text{Na}^{+}$ in power. To coagulate a *positive* sol you need a negative ion: $[\text{Fe(CN)}_6]^{4-} > \text{PO}_4^{3-} > \text{SO}_4^{2-} > \text{Cl}^{-}$.

The minimum concentration of electrolyte (in millimoles per litre) needed to coagulate a sol is its **coagulation (flocculation) value**; higher charge ⇒ lower value needed ⇒ greater power.

### Emulsions, surfactants and micelles

An **emulsion** is a colloid of *one liquid dispersed in another* immiscible liquid. Two types:
- **Oil-in-water (o/w):** oil droplets in water — milk, vanishing cream.
- **Water-in-oil (w/o):** water droplets in oil — butter, cold cream.

Oil and water won't stay mixed on their own, so you add an **emulsifier (emulsifying agent)** to stabilise the emulsion — soap, proteins, gum. Add an electrolyte or break the film and the emulsion separates (**demulsification**).

A **surfactant** (surface-active agent) is a molecule with a split personality: a **hydrophilic ("water-loving") polar head** and a **hydrophobic ("water-fearing") non-polar tail**. Soap (sodium stearate, $\text{C}_{17}\text{H}_{35}\text{COO}^-\text{Na}^+$) is the classic example — the $\text{COO}^-$ end loves water, the long hydrocarbon chain hates it.

At low concentration surfactant molecules sit at the water surface, tails poking out. But above a threshold called the **critical micelle concentration (CMC)** — and above a minimum **Kraft temperature** — they cluster into balls called **micelles**: tails huddled inward away from water, heads facing out into the water. A micelle is an *associated colloid* (the individual molecules are below colloidal size; only the cluster is colloidal).

This is exactly **how soap cleans**: greasy dirt is non-polar, so the micelle's hydrophobic tails dissolve *into* the grease while the hydrophilic heads face the surrounding water. The grease is trapped inside the micelle, lifted off the cloth, and washed away with the rinse water. Pure molecular elegance from a hungry surface.

## Worked examples

**Example 1 — physisorption or chemisorption?** A gas is adsorbed on a metal with $-\Delta H = 150\ \text{kJ/mol}$; the adsorption is irreversible, specific to that gas, and *increases* when the temperature is first raised. Classify it.

The enthalpy ($150\ \text{kJ/mol}$, in the $80$–$240$ band), the irreversibility, the specificity, and crucially the *increase with temperature* (it needs activation energy) all point to a chemical bond. This is **chemisorption**. (Physisorption would be weak, non-specific, reversible, and would *fall* with temperature.)

**Example 2 — Freundlich constants from a graph.** For a gas on charcoal, a plot of $\log\frac{x}{m}$ vs $\log P$ is a straight line with slope $0.5$ and y-intercept $0.30$. Find $n$, $k$, and predict $\frac{x}{m}$ at $P = 4\ \text{atm}$.

From $\log\frac{x}{m} = \log k + \frac{1}{n}\log P$: slope $= \frac1n = 0.5 \Rightarrow \boxed{n = 2}$. Intercept $= \log k = 0.30 \Rightarrow k = 10^{0.30} \approx 2$.
So $\frac{x}{m} = k\,P^{1/n} = 2 \cdot 4^{0.5} = 2 \times 2 = \boxed{4}$.

**Example 3 — Hardy–Schulze ranking.** Arrange $\text{NaCl}$, $\text{BaCl}_2$, and $\text{AlCl}_3$ in order of increasing power to coagulate a *negatively-charged* $\text{As}_2\text{S}_3$ sol.

A negative sol is coagulated by the *positive* ion, and power rises with cation charge. Cations: $\text{Na}^+\,(+1)$, $\text{Ba}^{2+}\,(+2)$, $\text{Al}^{3+}\,(+3)$. So increasing power: $\text{NaCl} < \text{BaCl}_2 < \text{AlCl}_3$. ($\text{AlCl}_3$ also has the *lowest* coagulation value.)

**Example 4 — does a catalyst shift equilibrium?** For $\text{N}_2 + 3\text{H}_2 \rightleftharpoons 2\text{NH}_3$ ($\Delta H < 0$), an iron catalyst is added at constant $T$ and $P$. What happens to (a) the rate of reaching equilibrium, (b) the equilibrium amount of $\text{NH}_3$, (c) $K_p$?

(a) The catalyst lowers $E_a$, so equilibrium is reached **faster**. (b) A catalyst speeds forward and reverse equally and *does not change* $\Delta G$ — the equilibrium **amount of $\text{NH}_3$ is unchanged**. (c) $K_p$ depends only on $\Delta G^\circ$ and $T$, so $K_p$ is **unchanged**. A catalyst changes *how fast*, never *how far* — the lesson from [[chem-06-equilibrium]].

## Common traps

- **Adsorption ≠ absorption.** Adsorption = surface only; absorption = throughout the bulk. Charcoal *adsorbs* gas; a sponge *absorbs* water.
- **Sign of $\Delta S$ in adsorption.** Adsorption decreases entropy ($\Delta S < 0$) because a free gas gets pinned; many students wrongly say it increases. With $\Delta H < 0$ and $\Delta S < 0$, $\Delta G = \Delta H - T\Delta S$ stays negative only at *lower* temperatures — hence adsorption falls as $T$ rises.
- **Chemisorption's temperature curve is not monotonic.** It first *rises* (activation energy needed) then falls. Don't assume "more adsorption always means lower temperature" — that's physisorption only.
- **Freundlich exponent $1/n$ is between 0 and 1**, so $n \ge 1$. The log plot has slope $1/n$, *not* $n$. And Freundlich *fails at high pressure*.
- **A catalyst never changes $K$, $\Delta H$, $\Delta G^\circ$, or the equilibrium position** — only $E_a$ and the rate (both directions equally).
- **Hardy–Schulze: match the ion's sign to the *opposite* of the sol's charge.** A negative sol is coagulated by high-charge *cations*; a positive sol by high-charge *anions*. Greater charge ⇒ greater power ⇒ *lower* coagulation value.
- **Tyndall effect distinguishes colloid from true solution**, not colloid from suspension; a suspension would scatter too (and settle).
- **Lyophilic = stable & reversible & self-forming; lyophobic = unstable & irreversible & needs special prep.** Don't swap them.
- **Gas-in-gas is never a colloid** — it's a true solution. There are eight colloid types, not nine.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — A gas shows weak, reversible, non-specific adsorption with $-\Delta H \approx 25\ \text{kJ/mol}$, and the amount adsorbed *decreases* as you warm it. Physisorption or chemisorption, and what kind of gas is adsorbed most?</summary>

**Physisorption** — weak van der Waals forces, low enthalpy, reversible, non-specific, falling with temperature. Most-adsorbed gases are the **easily liquefiable** ones (high critical temperature, e.g. $\text{SO}_2$, $\text{NH}_3$) because stronger intermolecular forces mean a stronger van der Waals grip.

</details>

<details class="check"><summary>Checkpoint 2 — A Freundlich plot of $\log\frac{x}{m}$ vs $\log P$ gives slope $0.25$ and intercept $\log k = 0.6$. What is $\frac{x}{m}$ at $P = 16\ \text{atm}$?</summary>

$\frac1n = 0.25$ so $\frac{x}{m} = k\,P^{0.25}$ with $k = 10^{0.6}\approx 4$. Then $\frac{x}{m} = 4 \times 16^{0.25} = 4 \times 2 = \mathbf{8}$. (Because $16^{1/4} = 2$.)

</details>

<details class="check"><summary>Checkpoint 3 — Which coagulates a *positively-charged* $\text{Fe(OH)}_3$ sol most effectively: $\text{NaCl}$, $\text{Na}_2\text{SO}_4$, or $\text{Na}_3\text{PO}_4$?</summary>

**$\text{Na}_3\text{PO}_4$.** A positive sol is coagulated by the *anion*, and Hardy–Schulze says power rises with anion charge: $\text{PO}_4^{3-}\,(-3) > \text{SO}_4^{2-}\,(-2) > \text{Cl}^{-}\,(-1)$. The trivalent phosphate has the greatest power and the lowest coagulation value.

</details>

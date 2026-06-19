# Isolation of Metals (Metallurgy)

> The iron beam in a skyscraper, the aluminium foil in your kitchen, the copper wire behind your wall, the gold in a ring — none of these are dug out of the earth ready-made. They start as dull rock (rust, sand-like oxides, sulphide ores) and must be *chemically pried loose* from oxygen and sulphur. Metallurgy is the art of winning a pure metal out of stubborn rock — and the single idea that decides *how* is whether reduction is **downhill in Gibbs energy**.

**Prerequisites:** [[chem-09-electrochemistry]]

## The big idea

Almost every metal in nature is **already reacted**. Iron loves oxygen, so it sits in the ground as $\text{Fe}_2\text{O}_3$ (haematite). Copper and zinc love sulphur, so they hide as $\text{Cu}_2\text{S}$ and $\text{ZnS}$. Aluminium loves oxygen so fiercely that it is locked as $\text{Al}_2\text{O}_3$. The metal you want is buried inside a compound, in a **positive oxidation state**, surrounded by junk rock (the *gangue*).

To get the free metal $\text{M}$, you must do two things:

1. **Clean up** the ore — throw away the gangue, get the metal compound concentrated.
2. **Reduce** the metal ion back to oxidation state zero: $\text{M}^{n+} + n\,e^- \to \text{M}$.

That second step is the whole game. Reduction is forcing electrons *onto* the metal ion. You can do it three ways: burn a cheaper reducing agent (carbon, CO, another metal) next to it, or push electrons in directly with electricity. **Which method works for which metal is not a memory list — it is decided by thermodynamics**, specifically by the Gibbs energy $\Delta G$ of the competing reactions. That is the spine of this chapter, and it connects straight back to [[chem-05-thermodynamics]] and the electrode potentials of [[chem-09-electrochemistry]].

## Build-up

### The vocabulary: ores, minerals, gangue

A **mineral** is any naturally occurring compound of a metal. An **ore** is a mineral from which the metal can be extracted *profitably*. All ores are minerals; not all minerals are ores. The unwanted earthy/rocky impurity mixed with the ore is the **gangue** (or matrix).

The common ore types you must recognise:

- **Oxides:** haematite $\text{Fe}_2\text{O}_3$, bauxite $\text{Al}_2\text{O}_3\cdot x\text{H}_2\text{O}$, zincite $\text{ZnO}$, cuprite $\text{Cu}_2\text{O}$, pyrolusite $\text{MnO}_2$.
- **Sulphides:** zinc blende $\text{ZnS}$, copper pyrites (chalcopyrite) $\text{CuFeS}_2$, copper glance $\text{Cu}_2\text{S}$, galena $\text{PbS}$, cinnabar $\text{HgS}$, argentite $\text{Ag}_2\text{S}$.
- **Carbonates:** calamine $\text{ZnCO}_3$, siderite $\text{FeCO}_3$, malachite $\text{CuCO}_3\cdot\text{Cu(OH)}_2$, magnesite $\text{MgCO}_3$.
- **Halides:** rock salt $\text{NaCl}$, carnallite $\text{KCl}\cdot\text{MgCl}_2\cdot 6\text{H}_2\text{O}$, horn silver $\text{AgCl}$, fluorspar $\text{CaF}_2$, cryolite $\text{Na}_3\text{AlF}_6$.

The full pipeline is always:

$$\text{ore} \;\xrightarrow{\text{concentration}}\; \text{conc. ore} \;\xrightarrow{\text{conversion to oxide}}\; \text{metal oxide} \;\xrightarrow{\text{reduction}}\; \text{crude metal} \;\xrightarrow{\text{refining}}\; \text{pure metal}$$

### Step 1 — Concentration (dressing) of the ore

You separate metal compound from gangue by exploiting a **physical** difference.

**Hydraulic washing (gravity separation).** If the ore is *denser* than the gangue, a running stream of water washes the lighter gangue away. Used for heavy oxide ores like haematite and tinstone $\text{SnO}_2$.

**Magnetic separation.** If either ore or gangue is magnetic, an electromagnetic belt pulls them apart. Magnetite $\text{Fe}_3\text{O}_4$ and chromite are separated this way; also tin ore $\text{SnO}_2$ contaminated with magnetic wolframite $\text{FeWO}_4$.

**Froth flotation — the star of sulphide ores.** This is the one JEE loves. Sulphide ore particles are made *water-repellent* (hydrophobic) while gangue stays *water-loving* (hydrophilic). The powdered ore is mixed with water, **pine oil / fatty acids** (collectors that coat the sulphide and make it hydrophobic), and air is blown through. The sulphide particles stick to the air bubbles and rise as a froth which is skimmed off; the gangue sinks.

The clever refinement: with **depressants** you can separate *two* sulphides from each other. To recover $\text{PbS}$ from a $\text{ZnS}+\text{PbS}$ mixture, add $\text{NaCN}$ — it forms a complex with the $\text{ZnS}$ surface, $\text{Na}_2[\text{Zn(CN)}_4]$, keeping zinc blende *in* the water (depressed) while galena floats up.

**Leaching — chemical concentration.** When the ore dissolves in a reagent the gangue does not, you leach it out. Two must-know cases:

*Bauxite (Bayer process).* Bauxite is contaminated with $\text{Fe}_2\text{O}_3$ and $\text{SiO}_2$. Because $\text{Al}_2\text{O}_3$ is **amphoteric** (it can react as both an acid and a base — here it behaves as an acid and reacts with the base NaOH) it dissolves in hot concentrated NaOH while $\text{Fe}_2\text{O}_3$ does not:
$$\text{Al}_2\text{O}_3(s) + 2\text{NaOH}(aq) + 3\text{H}_2\text{O}(l) \to 2\text{Na}[\text{Al(OH)}_4](aq)$$
The iron oxide is filtered off, then the aluminate is neutralised (seeded with $\text{Al(OH)}_3$) to re-precipitate pure hydroxide, which is then strongly heated (calcined — see Step 2) to drive off water and give pure alumina:
$$2\text{Al(OH)}_3 \xrightarrow{\Delta} \text{Al}_2\text{O}_3 + 3\text{H}_2\text{O}$$

*Gold and silver (cyanide process).* This is the **"cyanide process for silver and gold"** named explicitly in the JEE syllabus. Native gold/silver dissolves in dilute NaCN with air (the $\text{O}_2$ is the oxidant — note this is an oxidation, $\text{Au}^0 \to \text{Au}^+$):
$$4\text{Au}(s) + 8\text{CN}^-(aq) + 2\text{H}_2\text{O}(l) + \text{O}_2(g) \to 4[\text{Au(CN)}_2]^-(aq) + 4\text{OH}^-(aq)$$
Then a **more reactive metal**, zinc, displaces the gold (a redox displacement — see [[chem-08-redox]]):
$$2[\text{Au(CN)}_2]^-(aq) + \text{Zn}(s) \to [\text{Zn(CN)}_4]^{2-}(aq) + 2\text{Au}(s)$$
The $[\text{Au(CN)}_2]^-$ and $[\text{Zn(CN)}_4]^{2-}$ are coordination complexes — this is metallurgy's bridge to [[chem-20-coordination]].

### Step 2 — Conversion of concentrated ore to oxide

You want to reduce an **oxide**, because oxides are the easiest to reduce and the cheapest reductants attack oxygen. So sulphides and carbonates are first turned into oxides.

**Calcination** — heating in *limited air* (or absence of air) to drive off volatiles and decompose hydrated/carbonate ores:
$$\text{ZnCO}_3 \xrightarrow{\Delta} \text{ZnO} + \text{CO}_2 \qquad \text{Fe}_2\text{O}_3\cdot x\text{H}_2\text{O} \xrightarrow{\Delta} \text{Fe}_2\text{O}_3 + x\text{H}_2\text{O}$$

**Roasting** — heating *below the melting point in excess air* (oxygen), used for sulphides:
$$2\text{ZnS} + 3\text{O}_2 \xrightarrow{\Delta} 2\text{ZnO} + 2\text{SO}_2 \qquad 2\text{PbS} + 3\text{O}_2 \to 2\text{PbO} + 2\text{SO}_2$$

> **Calcination vs roasting** — both heat the ore. Calcination = limited/no air (for carbonates & hydrates). Roasting = excess air (for sulphides). JEE tests this exact distinction.

For copper, partial roasting of the sulphide is deliberate so that a clever **self-reduction** can finish the job (see iron-copper-zinc below).

### Step 3 — Reduction: the thermodynamics (Ellingham diagram)

Here is the conceptual heart. To reduce $\text{MO}$ to $\text{M}$, you couple it with the **oxidation of a reducing agent**. The overall reaction must have $\Delta G < 0$ to be feasible.

Recall from [[chem-05-thermodynamics]]:
$$\Delta G = \Delta H - T\Delta S$$

An **Ellingham diagram** plots $\Delta G^\circ$ versus temperature $T$ for the formation of various oxides, all written per **one mole of $\text{O}_2$**:
$$\tfrac{x}{y}\,\text{M} + \text{O}_2 \to \tfrac{2}{y}\,\text{M}_x\text{O}_y, \qquad \Delta_f G^\circ$$

Two facts make the plot readable:

- These are *oxidation* reactions that consume gaseous $\text{O}_2$, so gas (high entropy) is consumed: $\Delta S < 0$. Then $-T\Delta S > 0$, so each line **slopes upward** ($\Delta G^\circ$ becomes less negative as $T$ rises).
- The lines are roughly straight because $\Delta H$ and $\Delta S$ change little with $T$. A line *kinks upward more steeply* at the metal's melting/boiling point (extra entropy lost when forming the oxide).

**The carbon line is the magic one.** Carbon can be oxidised two ways:
$$\text{C} + \text{O}_2 \to \text{CO}_2 \;(\Delta S \approx 0,\ \text{flat line}) \qquad 2\text{C} + \text{O}_2 \to 2\text{CO} \;(\text{1 mol gas} \to 2\text{ mol gas},\ \Delta S>0)$$
The $\text{C}\to\text{CO}$ line **slopes *downward*** — it gets *more* negative with temperature, because it produces more gas. So at high enough $T$, carbon's line dives below the metal-oxide line and **carbon becomes able to reduce that oxide**.

**Reading the diagram — the master rule:** at a given $T$, the element whose oxide line lies **lower** (more negative $\Delta G^\circ$) will reduce the oxide of any element whose line lies **above** it. Geometrically, when reductant line $R$ sits below metal-oxide line $M$, the coupled reaction
$$\text{MO} + R \to \text{M} + \text{RO}, \qquad \Delta G^\circ_{\text{coupled}} = \Delta G^\circ_{\text{RO}} - \Delta G^\circ_{\text{MO}} < 0$$
is spontaneous. The vertical gap between the two lines *is* $\Delta G^\circ_{\text{coupled}}$.

**Consequences:**
- Carbon/CO can reduce $\text{Fe}_2\text{O}_3$, $\text{ZnO}$, $\text{Cu}_2\text{O}$, $\text{PbO}$ once you go hot enough (where C's line is below theirs). These are the **thermodynamic (carbon-reduction) metals: iron, copper, zinc**.
- The $\text{Al}_2\text{O}_3$ line lies *very low* — below carbon's lines until extremely high temperatures. So carbon **cannot economically reduce alumina**; aluminium needs electrolysis. (Equivalently, aluminium is itself such a good reducing agent that it can reduce other oxides — the *thermite* reaction.)

### The thermodynamic metals in practice: Fe, Cu, Zn

**Iron — blast furnace.** Roasted/calcined $\text{Fe}_2\text{O}_3$ + coke (C) + limestone $\text{CaCO}_3$ are charged from the top; hot air is blasted from the bottom. Coke burns to give $\text{CO}$, the real reducing agent, which reduces the oxide in stages going up the furnace:
$$\text{C} + \text{O}_2 \to \text{CO}_2, \qquad \text{CO}_2 + \text{C} \to 2\text{CO}$$
$$\text{Fe}_2\text{O}_3 + 3\text{CO} \to 2\text{Fe} + 3\text{CO}_2$$
(stepwise: $\text{Fe}_2\text{O}_3 \to \text{Fe}_3\text{O}_4 \to \text{FeO} \to \text{Fe}$). The limestone is a **flux**: it decomposes to $\text{CaO}$, which combines with the $\text{SiO}_2$ gangue to make a fusible **slag** $\text{CaSiO}_3$ that floats on the molten iron and is tapped off:
$$\text{CaCO}_3 \to \text{CaO} + \text{CO}_2, \qquad \text{CaO} + \text{SiO}_2 \to \text{CaSiO}_3$$
The product is **pig iron** (~4% C), refined further to cast iron, wrought iron, steel.

**Copper — roasting then self-reduction.** Copper pyrites $\text{CuFeS}_2$ is concentrated by froth flotation, then roasted to remove iron as slag and partly convert to oxide. In the converter, the remaining $\text{Cu}_2\text{S}$ reduces $\text{Cu}_2\text{O}$ — **no external reductant needed** (auto/self-reduction):
$$2\text{Cu}_2\text{O} + \text{Cu}_2\text{S} \to 6\text{Cu} + \text{SO}_2$$
giving **blister copper**. (Iron is fluxed out: $\text{FeO} + \text{SiO}_2 \to \text{FeSiO}_3$, an *acidic* flux $\text{SiO}_2$ removing a *basic* impurity.)

**Zinc — roast then carbon reduction.** Zinc blende is roasted to $\text{ZnO}$, then reduced by coke at ~1673 K (above $\text{Zn}$'s boiling point, so zinc comes off as a vapour that is condensed and collected — this crude zinc is called *spelter*):
$$\text{ZnO} + \text{C} \xrightarrow{\text{coke}} \text{Zn} + \text{CO}$$

> **Flux rule:** a *basic* flux ($\text{CaO}$) removes an *acidic* gangue ($\text{SiO}_2$); an *acidic* flux ($\text{SiO}_2$) removes a *basic* gangue ($\text{FeO}$). $\text{flux} + \text{gangue} \to \text{slag}$.

### The electrochemical metal: aluminium (Hall–Héroult)

Highly reactive metals (Na, K, Ca, Mg, **Al**) sit so low on the Ellingham diagram that no cheap chemical reductant works; they are won by **electrolytic reduction** — pushing electrons in directly. This is where [[chem-09-electrochemistry]] becomes the tool.

Pure $\text{Al}_2\text{O}_3$ melts at ~2323 K — too hot. The **Hall–Héroult** trick: dissolve alumina in molten **cryolite** $\text{Na}_3\text{AlF}_6$ (plus fluorspar), dropping the working temperature to ~1173 K and making the melt conducting. Electrolysis with carbon electrodes:
$$\text{Cathode:}\quad \text{Al}^{3+} + 3e^- \to \text{Al}(l)$$
$$\text{Anode:}\quad \text{C}(s) + 2\text{O}^{2-} \to \text{CO}_2(g) + 4e^- \;\;(\text{and } \text{C}+\text{O}^{2-}\to \text{CO}+2e^-)$$
The carbon anode is *consumed* (it reacts with the liberated oxygen), so anodes must be replaced — a major running cost. Quantities follow **Faraday's laws** (from electrochemistry): producing 1 mol Al needs $3F = 3 \times 96500\ \text{C}$ of charge.

Sodium is similarly won by electrolysis of molten $\text{NaCl}$ (Down's process), magnesium from molten $\text{MgCl}_2$ — all the s-block actives, linking to [[chem-16-s-block]].

### Reduction by a more reactive metal (metallothermic / thermite)

Because $\text{Al}$'s oxide line is so low, **aluminium can reduce oxides of less reactive metals** — the **aluminothermite (Goldschmidt) process**, hugely exothermic, used to weld railway tracks:
$$\text{Fe}_2\text{O}_3 + 2\text{Al} \to 2\text{Fe} + \text{Al}_2\text{O}_3 + \text{heat}$$
$$\text{Cr}_2\text{O}_3 + 2\text{Al} \to 2\text{Cr} + \text{Al}_2\text{O}_3, \qquad 3\text{Mn}_3\text{O}_4 + 8\text{Al} \to 9\text{Mn} + 4\text{Al}_2\text{O}_3$$

### Step 4 — Refining the crude metal

Crude metal still has impurities. Match the method to the metal:

- **Distillation** — for low-boiling metals (Zn, Hg, Cd): vaporise the metal, leave impurities behind.
- **Liquation** — for low-melting metals (Sn, Pb): melt on a sloping surface so the metal flows off, leaving high-melting impurities.
- **Electrolytic refining** — the workhorse for Cu, Ag, Au, Al, Zn, Ni. **Impure metal = anode**, **pure metal = cathode**, electrolyte = a salt of the metal. The anode dissolves and pure metal plates onto the cathode:
$$\text{Anode:}\quad \text{M} \to \text{M}^{n+} + n e^- \qquad \text{Cathode:}\quad \text{M}^{n+} + n e^- \to \text{M}$$
Less reactive impurities (Ag, Au, Pt) drop below the anode as **anode mud** — this is how silver and gold are recovered as a by-product of copper refining. More reactive impurities stay in solution. (Again Faraday's laws govern the amounts — [[chem-09-electrochemistry]].)
- **Zone refining** — for ultra-pure semiconductors (Si, Ge, Ga). Principle: **impurities are more soluble in the molten zone than in the solid**. A heated ring is moved slowly along the rod; impurities travel with the molten zone to one end, which is cut off. Connects to [[phy-28-semiconductors]].
- **Vapour-phase refining** — the metal is converted to a volatile compound, which is then decomposed to give pure metal:
  - **Mond process (Ni):** $\text{Ni} + 4\text{CO} \xrightarrow{330\text{–}350\,\text{K}} \text{Ni(CO)}_4 \xrightarrow{450\text{–}470\,\text{K}} \text{Ni} + 4\text{CO}$. The volatile carbonyl forms over impurities, then decomposes on heating.
  - **van Arkel method (Ti, Zr):** $\text{Zr} + 2\text{I}_2 \to \text{ZrI}_4 \xrightarrow{\text{hot W filament}} \text{Zr} + 2\text{I}_2$. The crude metal is converted to a volatile iodide that decomposes on a heated tungsten filament to deposit ultra-pure metal.
- **Chromatographic methods** — separation based on differential adsorption, for trace amounts.

## Worked examples

**Example 1 — Pick the reduction method.** A metal $\text{M}$ has an oxide whose Ellingham line lies *below* the $\text{C}\to\text{CO}$ line at all attainable furnace temperatures. Can carbon reduce $\text{MO}$? What method must you use?

For carbon to reduce $\text{MO}$, the coupled reaction $\text{MO} + \text{C} \to \text{M} + \text{CO}$ needs $\Delta G^\circ < 0$, which happens only when carbon's line lies **below** the metal-oxide line. Here the metal's line is *always lower*, so the gap $\Delta G^\circ_{\text{CO}} - \Delta G^\circ_{\text{MO}} > 0$ — carbon **cannot** reduce it. This is exactly aluminium's situation, so $\text{M}$ must be obtained by **electrolytic reduction** of the molten oxide/chloride. (Reactive metals → electrolysis.)

**Example 2 — Roasting stoichiometry.** $480\ \text{kg}$ of zinc blende $\text{ZnS}$ ($M = 97\ \text{g mol}^{-1}$) is roasted completely. How many moles of $\text{SO}_2$ are released, and what mass of coke (C) is then needed to reduce all the $\text{ZnO}$ formed?

Moles of $\text{ZnS} = \dfrac{480000}{97} \approx 4948\ \text{mol}$. Roasting: $2\text{ZnS} + 3\text{O}_2 \to 2\text{ZnO} + 2\text{SO}_2$, so $\text{SO}_2$ is $1{:}1$ with $\text{ZnS}$: $\approx 4948\ \text{mol } \text{SO}_2$, and $4948\ \text{mol }\text{ZnO}$ form. Reduction: $\text{ZnO} + \text{C} \to \text{Zn} + \text{CO}$ is $1{:}1$, so carbon needed $= 4948\ \text{mol} \times 12\ \text{g mol}^{-1} \approx 5.9 \times 10^{4}\ \text{g} \approx 59\ \text{kg}$ of coke.

**Example 3 — Faraday's law in the Hall–Héroult cell.** A cell runs at $40{,}000\ \text{A}$ for $24$ hours at $100\%$ current efficiency. What mass of aluminium is deposited? ($F = 96500\ \text{C mol}^{-1}$, $\text{Al} = 27$.)

Charge passed $Q = I t = 40000 \times (24 \times 3600) = 3.456 \times 10^{9}\ \text{C}$. Each Al needs $3F$: moles of Al $= \dfrac{Q}{3F} = \dfrac{3.456\times 10^{9}}{3 \times 96500} \approx 1.194 \times 10^{4}\ \text{mol}$. Mass $= 1.194\times 10^{4} \times 27 \approx 3.22 \times 10^{5}\ \text{g} \approx 322\ \text{kg}$. (Pure [[chem-09-electrochemistry]] arithmetic.)

**Example 4 — Thermite feasibility from data.** Given $\Delta_f G^\circ(\text{Al}_2\text{O}_3) = -1582\ \text{kJ mol}^{-1}$ and $\Delta_f G^\circ(\text{Cr}_2\text{O}_3) = -1058\ \text{kJ mol}^{-1}$, is $\text{Cr}_2\text{O}_3 + 2\text{Al} \to 2\text{Cr} + \text{Al}_2\text{O}_3$ feasible?

$$\Delta G^\circ_{\text{rxn}} = \Delta_f G^\circ(\text{Al}_2\text{O}_3) - \Delta_f G^\circ(\text{Cr}_2\text{O}_3) = -1582 - (-1058) = -524\ \text{kJ mol}^{-1}.$$
Strongly negative, so the thermite reduction of chromium oxide by aluminium is **highly feasible** (and intensely exothermic). This is exactly why aluminium, whose oxide is more stable, can strip oxygen off chromium oxide.

## Common traps

- **Calcination vs roasting.** Calcination = heat in *limited/no air* (carbonates, hydrates). Roasting = heat in *excess air* (sulphides → oxide + $\text{SO}_2$). Swapping them is the single most common error.
- **In froth flotation, sulphides are made hydrophobic and *float*; gangue stays hydrophilic and sinks.** Many students reverse this. The collector (pine oil) coats the sulphide.
- **The cyanide step is an *oxidation*, not a reduction.** $\text{Au}^0 \to \text{Au}^{+1}$ in $[\text{Au(CN)}_2]^-$ — driven by $\text{O}_2$. Reduction comes later, by Zn displacement.
- **Reading Ellingham lines backwards.** The element whose line is *lower* (more negative $\Delta G^\circ$) reduces the one above it. The reductant must be *below* the target oxide line at that temperature.
- **C → CO slopes downward; C → CO₂ is flat.** Only the $\text{CO}$ line, with its rising entropy ($1\to 2$ mol gas), dives down to undercut metal oxides at high $T$. Don't confuse the two carbon lines.
- **Why aluminium isn't carbon-reduced.** Not "carbon is too weak" generally — it's that the $\text{Al}_2\text{O}_3$ line lies below carbon's lines until impractically high temperatures, so the coupled $\Delta G^\circ$ stays positive. Hence electrolysis.
- **Flux/slag pairing.** Acidic flux ($\text{SiO}_2$) for basic gangue ($\text{FeO}$); basic flux ($\text{CaO}$) for acidic gangue ($\text{SiO}_2$). Mixing the pairing up loses the mark.
- **Self-reduction of copper needs no external reductant** — $\text{Cu}_2\text{S}$ reduces $\text{Cu}_2\text{O}$. Don't add carbon for blister copper.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — Why does the $2\text{C} + \text{O}_2 \to 2\text{CO}$ line slope *downward* on an Ellingham diagram, and why does that make carbon a good reductant at high temperature?</summary>

The reaction turns 1 mol of gas ($\text{O}_2$) into 2 mol of gas ($\text{CO}$), so $\Delta S > 0$. Since $\Delta G^\circ = \Delta H - T\Delta S$, the $-T\Delta S$ term makes $\Delta G^\circ$ *more negative* as $T$ rises — the line goes down. As $T$ increases it dips below the lines of metal oxides like $\text{ZnO}$, $\text{Fe}_2\text{O}_3$, so the coupled reduction becomes spontaneous ($\Delta G^\circ<0$). Carbon literally gets *better* at reducing as you heat it.

</details>

<details class="check"><summary>Checkpoint 2 — In recovering gold by the cyanide process, identify which species is oxidised and which is the reducing agent in the final step.</summary>

Final step: $2[\text{Au(CN)}_2]^- + \text{Zn} \to [\text{Zn(CN)}_4]^{2-} + 2\text{Au}$. Zinc is **oxidised** ($\text{Zn}^0 \to \text{Zn}^{2+}$) and is the **reducing agent**; gold is reduced ($\text{Au}^{+1} \to \text{Au}^0$). Zn displaces the less reactive Au because Zn is higher in the reactivity (electrochemical) series.

</details>

<details class="check"><summary>Checkpoint 3 — You must purify germanium for a semiconductor wafer and, separately, refine impure copper to 99.99%. Which refining method for each, and on what principle?</summary>

**Germanium → zone refining**, because impurities are more soluble in the molten zone than the solid; a moving heated zone sweeps them to one end. **Copper → electrolytic refining**: impure Cu anode dissolves, pure Cu plates on the cathode, with Ag/Au collecting as anode mud. Zone refining gives the *ultra*-purity semiconductors need; electrolysis is the economical bulk-metal route.

</details>

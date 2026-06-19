# Environmental Chemistry

> The same molecule that warms your house can drown a city: $\text{CO}_2$ from a burning matchstick is harmless, but a planet's worth of it has already nudged Earth's average temperature up by more than $1\,^\circ\text{C}$ — and the chemistry that explains why is the *same* chemistry that explains the blue haze over a city, the fish dying in a green pond, and the hole that once opened over Antarctica every spring.

**Prerequisites:** [[chem-01-mole-concept]]

## The big idea

Environmental chemistry is just **ordinary chemistry happening in a very big, very leaky reaction vessel** — the atmosphere, the rivers, the soil. Nothing new is invented here: it is acid–base reactions, redox, photochemistry, equilibrium and combustion, but acted out on the scale of the whole planet. The only twist is *bookkeeping*. A pollutant is simply a substance present **in the wrong place, in the wrong amount**. Oxygen is life; ozone at ground level is a poison. Nitrogen is inert filler; its oxides are corrosive smog-makers. So the whole subject is a study of **which molecule, in which compartment (air / water / soil), at which concentration, does what.**

For JEE this chapter is almost entirely *factual recall plus a little stoichiometry*. The marks come from knowing the **named reactions** (how $\text{NO}$ becomes acid rain, how a CFC eats ozone), the **named numbers** (BOD, the units ppm and ppb), and the **named phenomena** (smog, greenhouse effect, eutrophication). We will cover every one, organised by the four compartments: **air, water, soil, and the lab bench (green chemistry)**.

## Build-up

### Units of pollution: ppm and ppb

Pollutants are present in tiny traces, so we abandon molarity and use **parts per million** and **parts per billion**. For gases this is a *volume* (equivalently *mole*) ratio; for solutions in water it is a *mass* ratio.

$$\text{ppm} = \frac{\text{parts of pollutant}}{10^{6}\ \text{parts of mixture}}, \qquad \text{ppb} = \frac{\text{parts}}{10^{9}\ \text{parts}}$$

For a dilute aqueous solution, $1\ \text{ppm} \approx 1\ \text{mg}$ of solute per litre of water (because $1\ \text{L}$ of water $\approx 1000\ \text{g} = 10^{6}\ \text{mg}$). Converting between ppm and molarity uses the [[chem-01-mole-concept]] machinery — that is the only genuine calculation this chapter demands, so make it automatic:

$$\text{molarity} = \frac{\text{ppm}}{1000 \times M}\quad(\text{mol L}^{-1}),\qquad M = \text{molar mass in g mol}^{-1}.$$

> **Why $1000$?** $\text{ppm} = \text{mg L}^{-1}$. Divide by $1000$ to get $\text{g L}^{-1}$, then by $M$ to get $\text{mol L}^{-1}$.

### The atmosphere has layers — and pollution lives in two of them

The air is stratified. The bottom $\sim 10\ \text{km}$ is the **troposphere** (where weather, life and most pollution sit). Above it, $\sim 10$–$50\ \text{km}$, is the **stratosphere**, home to the protective ozone layer. The chemistry is completely different in the two layers, so JEE splits **atmospheric (air) pollution** into:

- **Tropospheric pollution** — too many reactive gases and particles near the ground.
- **Stratospheric pollution** — destruction of the good ozone high up.

### Tropospheric pollution: the gaseous troublemakers

Five gaseous villains. Learn the *source* and the *effect* for each.

**1. Oxides of sulfur ($\text{SO}_2$, $\text{SO}_3$).** From burning sulfur-bearing coal and from smelting sulfide ores ([[chem-21-metallurgy]]):
$$\text{S} + \text{O}_2 \rightarrow \text{SO}_2, \qquad 2\text{SO}_2 + \text{O}_2 \xrightarrow{\text{particulate / }h\nu} 2\text{SO}_3.$$
$\text{SO}_2$ irritates the respiratory tract and damages plants (stiffness, and *chlorosis* — the yellowing of leaves that happens when chlorophyll is destroyed). With water it makes acid rain (below).

**2. Oxides of nitrogen ($\text{NO}$, $\text{NO}_2$), written $\text{NO}_x$.** Made when atmospheric $\text{N}_2$ and $\text{O}_2$ are forced together at the high temperature inside engines and furnaces:
$$\text{N}_2 + \text{O}_2 \xrightarrow{\;\sim 1483\,\text{K}\;} 2\text{NO}, \qquad 2\text{NO} + \text{O}_2 \rightarrow 2\text{NO}_2.$$
$\text{NO}_2$ is the brown gas that drives **photochemical smog** and acid rain. It is the redox cousin of the nitrogen oxides you met in [[chem-18-p-block-15-18]].

**3. Hydrocarbons (HC).** Unburnt or partially burnt fuel. Many are carcinogenic; they are also fuel for smog.

**4. Oxides of carbon.**
- **$\text{CO}$ — the silent killer.** From *incomplete* combustion, $2\text{C} + \text{O}_2 \rightarrow 2\text{CO}$. It is poisonous because it binds haemoglobin $\sim 300\times$ more strongly than $\text{O}_2$, forming **carboxyhaemoglobin** and starving tissues of oxygen — the same Fe coordination chemistry you saw in [[chem-20-coordination]].
- **$\text{CO}_2$ — the greenhouse gas.** Not toxic, but its rising level drives global warming (below).

### Acid rain — when air pollution comes back as acid

$\text{SO}_2$, $\text{SO}_3$ and $\text{NO}_2$ dissolve in atmospheric water and fall as **$\text{H}_2\text{SO}_4$ and $\text{HNO}_3$**:
$$2\text{SO}_2 + \text{O}_2 + 2\text{H}_2\text{O} \rightarrow 2\text{H}_2\text{SO}_4,$$
$$4\text{NO}_2 + \text{O}_2 + 2\text{H}_2\text{O} \rightarrow 4\text{HNO}_3.$$
Rain is *naturally* slightly acidic ($\text{pH}\approx 5.6$, from dissolved $\text{CO}_2$ forming carbonic acid). **Acid rain is defined as $\text{pH} < 5.6$.** It corrodes marble and limestone monuments,
$$\text{CaCO}_3 + \text{H}_2\text{SO}_4 \rightarrow \text{CaSO}_4 + \text{H}_2\text{O} + \text{CO}_2\uparrow,$$
acidifies lakes (killing fish), strips nutrients from soil, and damages the Taj Mahal ("marble cancer"). The $\text{pH}$/acid–base reasoning here is pure [[chem-07-ionic-equilibrium]].

### Particulate pollution and smog

The air also carries **particulates** — tiny solids/liquids suspended in gas. *Viable* particulates are living (bacteria, fungi, pollen); *non-viable* ones include **smoke** (carbon from combustion), **dust**, **mist** (liquid droplets, e.g. herbicide spray) and **fumes** (condensed metal/organic vapours). Particles $< 5\ \mu\text{m}$ lodge deep in the lungs.

**Smog = smoke + fog.** Two distinct types — a classic JEE trap:

| | **Classical (London) smog** | **Photochemical (Los Angeles) smog** |
|---|---|---|
| Weather | cold, humid | warm, dry, sunny |
| Chemistry | **reducing** | **oxidising** |
| Chief species | $\text{SO}_2$, smoke, fog | $\text{NO}_x$, hydrocarbons, $\text{O}_3$, **PAN** |
| Trigger | combustion of coal | sunlight on vehicle exhaust |

**How photochemical smog forms** (the mechanism JEE loves):
$$\text{NO}_2 \xrightarrow{h\nu} \text{NO} + \text{O}, \qquad \text{O} + \text{O}_2 \rightarrow \text{O}_3.$$
The ground-level $\text{O}_3$ then attacks hydrocarbons and $\text{NO}$ to make **peroxyacetyl nitrate (PAN)** and other oxidants. The products — $\text{O}_3$, PAN, $\text{NO}_2$ — are eye-and-lung irritants and damage plants. Note the irony: ozone is a *villain here in the troposphere* but a *hero in the stratosphere*.

### Global warming and the greenhouse effect

Sunlight (visible) reaches the ground and warms it; the warm ground re-radiates **infrared**. Greenhouse gases — $\text{CO}_2$, $\text{CH}_4$, water vapour, $\text{O}_3$, CFCs, $\text{N}_2\text{O}$ — absorb that IR and re-emit it back down, trapping heat like glass in a greenhouse. Without it Earth would be a frozen $\sim -18\,^\circ\text{C}$; *too much of it* causes **global warming**, melting ice caps and shifting climate. $\text{CO}_2$ is the biggest single contributor (from fossil fuels and deforestation); $\text{CH}_4$ (from paddy fields, cattle, wetlands) is far more potent per molecule. This is molecular vibration absorbing IR — the spectroscopy side of [[chem-04-bonding]].

### Stratospheric pollution: the ozone hole

High up, ozone forms and breaks in a steady cycle (the **Chapman cycle**) that absorbs harmful UV:
$$\text{O}_2 \xrightarrow{\;UV\;} \text{O} + \text{O}, \qquad \text{O} + \text{O}_2 \rightleftharpoons \text{O}_3.$$
This $\text{O}_3$ shield stops UV-B from reaching us. **Chlorofluorocarbons (CFCs / freons)** — once used as refrigerants and aerosol propellants — are so inert they drift up to the stratosphere, where UV finally cracks them to release **chlorine radicals**:
$$\text{CF}_2\text{Cl}_2 \xrightarrow{\;UV\;} \dot{\text{C}}\text{l} + \dot{\text{C}}\text{F}_2\text{Cl}.$$
One chlorine radical destroys ozone *catalytically* — it is regenerated, so a single $\text{Cl}$ atom can wreck **thousands** of $\text{O}_3$ molecules:
$$\dot{\text{C}}\text{l} + \text{O}_3 \rightarrow \text{Cl}\dot{\text{O}} + \text{O}_2, \qquad \text{Cl}\dot{\text{O}} + \text{O} \rightarrow \dot{\text{C}}\text{l} + \text{O}_2.$$
Net: $\text{O}_3 + \text{O} \rightarrow 2\text{O}_2$, with $\dot{\text{C}}\text{l}$ untouched — a textbook **chain reaction / catalysis** ([[chem-10-kinetics]]). Over Antarctica, special clouds let chlorine build up over winter and unleash it in spring, tearing the famous **ozone hole**. The depleted shield lets in UV-B, causing skin cancer, cataracts and crop damage.

### Water pollution

Water becomes polluted by pathogens, organic waste, plant nutrients, toxic heavy metals, and chemicals. The two quantitative ideas JEE tests:

**Dissolved oxygen (DO).** Clean water holds a small amount of dissolved $\text{O}_2$ (saturation only $\sim 10\ \text{ppm}$ at $20\,^\circ\text{C}$). Aquatic life needs $\text{DO} > 6\ \text{ppm}$; below $\sim 3$–$4\ \text{ppm}$ fish die.

**Biochemical Oxygen Demand (BOD).** The amount of dissolved $\text{O}_2$ that microbes consume to oxidise the organic matter in a sample. **High BOD $\Rightarrow$ heavily polluted water**, because the microbes strip the water of oxygen.
- Clean water: $\text{BOD} < 5\ \text{ppm}$.
- Polluted water: $\text{BOD} > 17\ \text{ppm}$ (sewage can be hundreds).

**Eutrophication.** Fertiliser run-off floods a lake with **nitrate and phosphate** nutrients → explosive **algal bloom** → algae die → bacteria decompose them, consuming all the $\text{DO}$ → fish suffocate and the lake "dies". The same redox/aerobic-decomposition story, just out of control.

**International standards for drinking water (recall list):** fluoride $\sim 1\ \text{ppm}$ (excess $> 2$ causes brown mottling; $\ge 10$ harms bones), lead $\le 50\ \text{ppb}$, nitrate $\le 50\ \text{ppm}$ (excess causes **methaemoglobinemia / "blue baby" syndrome**), sulfate $\le 500\ \text{ppm}$.

### Soil pollution and industrial waste

The soil's chief poisons are **pesticides** — insecticides, herbicides, fungicides. The classic example is **DDT**, an organochlorine that is **non-biodegradable**: it does not break down, so it accumulates in fatty tissue and **biomagnifies** up the food chain (tiny dose in water → lethal dose in the top predator). This is why DDT and related persistent organic pollutants were banned. **Industrial waste** is split into **biodegradable** (food/agro waste — compostable) and **non-biodegradable** (plastics, glass, metals, radioactive and toxic chemicals) — the latter is the hard problem, handled by collection, recycling and safe disposal.

### Strategies to control pollution & green chemistry

Beyond filters and scrubbers on chimneys, the modern strategy is **green chemistry**: redesign processes to *prevent* pollution at the source rather than clean it up afterwards. Core principles: use **safer reagents and solvents**, maximise **atom economy** (as much of the reactants as possible should end up in the product), and use **renewable feedstocks** and catalysis. Worked examples NCERT cites:

- **Bleaching** of paper/cloth with **$\text{H}_2\text{O}_2$** instead of chlorine — the only by-product is water.
- **Dry cleaning** using liquid/supercritical **$\text{CO}_2$** with a detergent, replacing carcinogenic tetrachloroethene. (*Supercritical* just means $\text{CO}_2$ squeezed past a special temperature/pressure point where it behaves as a dense fluid that dissolves grease like a liquid but flows like a gas.)
- **Synthesis in water** and use of **microorganisms** to convert glucose to adipic acid, avoiding toxic benzene routes.

The atom-economy idea connects straight back to limiting-reagent and percentage-yield calculations from [[chem-01-mole-concept]].

## Worked examples

**Example 1 — ppm to molarity.** A water sample contains $\text{Pb}^{2+}$ at $62\ \text{ppm}$. Express this in $\text{mol L}^{-1}$. ($M_{\text{Pb}} = 207\ \text{g mol}^{-1}$.)

$62\ \text{ppm} = 62\ \text{mg L}^{-1} = 0.062\ \text{g L}^{-1}$.
$$[\text{Pb}^{2+}] = \frac{0.062}{207} = 3.0\times10^{-4}\ \text{mol L}^{-1}.$$
(Note: this is far above the $50\ \text{ppb}$ safe limit — the sample is dangerously contaminated.)

**Example 2 — counting the catalytic kill.** Why does one CFC molecule released today still matter decades later, and why is the damage so out of proportion to the amount of CFC?

Because the destroying species is the **chlorine radical**, and it is **regenerated** at the end of the cycle:
$$\dot{\text{C}}\text{l} + \text{O}_3 \rightarrow \text{Cl}\dot{\text{O}} + \text{O}_2, \qquad \text{Cl}\dot{\text{O}} + \text{O} \rightarrow \dot{\text{C}}\text{l} + \text{O}_2.$$
Adding these, $\text{O}_3 + \text{O} \rightarrow 2\text{O}_2$ with $\dot{\text{C}}\text{l}$ unconsumed — it is a **catalyst** ([[chem-10-kinetics]]). So a single atom destroys $\sim 10^5$ ozone molecules before it is finally removed (e.g. by forming $\text{HCl}$). CFCs are also extremely inert, so they take years just to reach the stratosphere and persist for decades.

**Example 3 — smog identification.** A sunny industrial city reports a brown haze with high $\text{O}_3$ and an eye-irritating compound, PAN. Classify the smog and write the initiating step.

This is **photochemical (oxidising, Los Angeles-type) smog** — warm, sunny, $\text{NO}_x$ + hydrocarbon driven. Initiation:
$$\text{NO}_2 \xrightarrow{h\nu} \text{NO} + \text{O}, \qquad \text{O} + \text{O}_2 \rightarrow \text{O}_3.$$
(Contrast: classical London smog is cold, humid, **reducing**, dominated by $\text{SO}_2$ and smoke.)

**Example 4 — acid-rain stoichiometry.** A coal plant emits $1.28\ \text{kg}$ of $\text{SO}_2$ per hour. If all of it is oxidised and rained out as $\text{H}_2\text{SO}_4$, what mass of $\text{H}_2\text{SO}_4$ forms per hour? ($M_{\text{SO}_2}=64$, $M_{\text{H}_2\text{SO}_4}=98$.)

From $2\text{SO}_2 + \text{O}_2 + 2\text{H}_2\text{O} \rightarrow 2\text{H}_2\text{SO}_4$, the mole ratio is $1:1$.
$$n_{\text{SO}_2} = \frac{1280}{64} = 20\ \text{mol} \Rightarrow n_{\text{H}_2\text{SO}_4} = 20\ \text{mol}.$$
$$m_{\text{H}_2\text{SO}_4} = 20 \times 98 = 1960\ \text{g} = 1.96\ \text{kg per hour}.$$

## Common traps

- **Ozone is good *or* bad depending on altitude.** Stratospheric $\text{O}_3$ = protective shield; tropospheric/ground-level $\text{O}_3$ = pollutant and smog component. Don't mix them.
- **London smog vs photochemical smog.** London/classical = cold, humid, **reducing**, $\text{SO}_2$. Photochemical/LA = warm, sunny, **oxidising**, $\text{NO}_x$ + $\text{O}_3$ + PAN. The words "reducing" and "oxidising" are the exam discriminators.
- **High BOD means *more* pollution, not less.** It is the oxygen *demanded* by microbes; high demand = lots of organic filth.
- **Natural rain is already acidic ($\text{pH}\approx 5.6$), not $7$** — because of dissolved $\text{CO}_2$. "Acid rain" only starts *below* $5.6$.
- **$\text{CO}$ vs $\text{CO}_2$.** $\text{CO}$ is the *toxic* one (binds haemoglobin); $\text{CO}_2$ is non-toxic but is the *greenhouse* gas. Don't swap their roles.
- **CFCs act catalytically.** The chlorine radical is regenerated, so its tiny concentration causes huge damage — many students wrongly assume a 1:1 destruction.
- **ppm for water $\approx \text{mg L}^{-1}$**, but for *gases* ppm is a volume/mole fraction. Use the right interpretation.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — A lake is choked with algae; the fish are dying even though no toxin was dumped. Name the process and the chemical culprits.</summary>

**Eutrophication.** Excess **nitrate and phosphate** nutrients (fertiliser run-off) cause an algal bloom; when the algae die, bacteria decomposing them consume the dissolved oxygen, so the fish suffocate. The killer is *oxygen depletion*, not a direct poison.

</details>

<details class="check"><summary>Checkpoint 2 — Convert a $25\ \text{ppm}$ aqueous solution of $\text{NO}_3^-$ ($M = 62$) to molarity.</summary>

$25\ \text{ppm} = 25\ \text{mg L}^{-1} = 0.025\ \text{g L}^{-1}$, so $[\text{NO}_3^-] = 0.025/62 = 4.0\times10^{-4}\ \text{mol L}^{-1}$. (Below the $50\ \text{ppm}$ drinking-water limit.)

</details>

<details class="check"><summary>Checkpoint 3 — Write the two-step chain by which a chlorine radical destroys stratospheric ozone, and state why it's catalytic.</summary>

$\dot{\text{C}}\text{l} + \text{O}_3 \rightarrow \text{Cl}\dot{\text{O}} + \text{O}_2$ then $\text{Cl}\dot{\text{O}} + \text{O} \rightarrow \dot{\text{C}}\text{l} + \text{O}_2$. The $\dot{\text{C}}\text{l}$ is regenerated in the second step, so it is consumed and reformed — a catalyst — letting one atom destroy thousands of $\text{O}_3$ molecules.

</details>

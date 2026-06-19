# Thermal Properties of Matter

> A blacksmith heats an iron ring slightly *too small* to fit a wooden wheel — the heat makes the metal swell, the ring slides on, and as it cools it clamps down with tonnes of force. That single trick — heat changes size, and resisting that change makes stress — is the heartbeat of this entire chapter.

**Prerequisites:** [[phy-01-units-errors]]

## The big idea

**Temperature** is a measure of how *hot* something is — really, how fast its molecules are jiggling. **Heat** is *energy in transit*: it flows, all by itself, from hot to cold, until everything sits at one temperature. That's it. Everything in this chapter is a consequence of those two ideas:

- Pump heat into a body and it usually **expands**.
- Pump heat in and its **temperature rises** — but how much depends on the material (**specific heat**).
- Pump heat in *during a phase change* (ice → water) and the temperature *refuses to budge* — the energy goes into breaking bonds (**latent heat**).
- Heat **moves** from hot to cold by three routes: **conduction** (through solids), **convection** (carried by moving fluid), **radiation** (through empty space, as light).

Master those four verbs — expand, store, transform, transfer — and you own the chapter. We'll build each one from scratch, derive its formula, and connect it to the rest of physics.

## Build-up

### Temperature scales — the same ruler, different zeros

A thermometer works because some property (the height of mercury, the pressure of a gas) changes *linearly* with temperature. To pin down a scale you need **two fixed points**. Water's ice point and steam point are the classic choice.

- **Celsius:** ice $= 0\,^\circ\text{C}$, steam $= 100\,^\circ\text{C}$ (100 divisions).
- **Fahrenheit:** ice $= 32\,^\circ\text{F}$, steam $= 212\,^\circ\text{F}$ (180 divisions).

Since both are linear with the same two anchors, the conversion is just "match the fractions":

$$\frac{t_F - 32}{180} = \frac{t_C - 0}{100} \quad\Longrightarrow\quad t_F = \frac{9}{5}\,t_C + 32$$

But the deepest scale is **absolute temperature**. Take any low-density gas at constant volume and plot its pressure $P$ against temperature. You get a straight line — and *every* gas's line, extrapolated backward, hits $P = 0$ at the **same** point: $-273.15\,^\circ\text{C}$. Nothing can be colder (pressure can't go negative), so we call it **absolute zero** and start a new scale there: the **Kelvin** scale.

$$T\,(\text{K}) = t_C + 273.15$$

A Kelvin and a Celsius degree are the *same size* — only the zero moved. From the ideal-gas law you'll meet in [[phy-12-kinetic-theory]],

$$PV = \mu R T, \qquad R = 8.31\ \text{J mol}^{-1}\text{K}^{-1},$$

a gas thermometer reads temperature straight off pressure. **Always convert to Kelvin** before any law involving $T^4$ or ratios.

### Thermal expansion — heat makes things grow

Heat a rod a little and its length grows in proportion to both its length and the temperature rise:

$$\frac{\Delta L}{L} = \alpha_L\,\Delta T \quad\Longrightarrow\quad \Delta L = \alpha_L L\,\Delta T$$

$\alpha_L$ is the **coefficient of linear expansion** (units $\text{K}^{-1}$), a property of the material (steel $\approx 1.2\times10^{-5}$, glass $\approx 0.3\times10^{-5}$). It connects to the stretchiness ideas of [[phy-08-elasticity]] — both are about how a solid responds to being deformed.

Now go to two and three dimensions. A square of side $L$ has area $L^2$. New area:

$$A' = (L + \Delta L)^2 = L^2\big(1 + \alpha_L \Delta T\big)^2 \approx L^2(1 + 2\alpha_L \Delta T)$$

dropping the tiny $(\alpha_L\Delta T)^2$ term. So **area expansion** uses $\beta = 2\alpha_L$, and by the identical cube argument **volume expansion** uses $\gamma = 3\alpha_L$:

$$\boxed{\ \alpha_{\text{area}} = 2\alpha_L, \qquad \alpha_{\text{volume}} = \gamma = 3\alpha_L\ }$$
$$\frac{\Delta A}{A} = 2\alpha_L\,\Delta T, \qquad \frac{\Delta V}{V} = 3\alpha_L\,\Delta T$$

**A crucial trap-buster:** a hole in a plate expands *exactly as if it were filled with the same metal*. The ring in the hook story grows outward — that's why the blacksmith's trick works. Same for a cavity inside a sphere.

**Liquids** have no fixed shape, so only $\gamma$ matters. But the liquid sits in a container that *also* expands, so what you *see* (the apparent expansion) is the real liquid expansion minus the container's:

$$\gamma_{\text{apparent}} = \gamma_{\text{real}} - \gamma_{\text{container}}$$

**Water's anomaly:** between $0\,^\circ\text{C}$ and $4\,^\circ\text{C}$ water *contracts* on heating, reaching maximum density at $4\,^\circ\text{C}$. That's why lakes freeze top-down: the $4\,^\circ\text{C}$ densest water sinks and the colder $0\,^\circ\text{C}$ water floats up to freeze, leaving fish alive below.

**Gases** expand a lot more, and from $PV = \mu R T$ at constant pressure, $\dfrac{\Delta V}{V} = \dfrac{\Delta T}{T}$, so

$$\gamma_{\text{gas}} = \frac{1}{T}\quad(\approx 3.7\times10^{-3}\ \text{K}^{-1}\ \text{at }0\,^\circ\text{C}).$$

#### Thermal stress — when expansion is forbidden

Clamp both ends of a rod and *then* try to heat it. It "wants" to lengthen by $\Delta L = \alpha_L L\,\Delta T$ but can't — so the walls push back, creating a strain exactly equal to the prevented expansion:

$$\text{strain} = \frac{\Delta L}{L} = \alpha_L\,\Delta T$$

Using Young's modulus $Y$ from [[phy-08-elasticity]] ($\text{stress} = Y\times\text{strain}$), the **thermal stress** is

$$\boxed{\ \sigma = Y\,\alpha_L\,\Delta T\ }$$

and the force on the supports is $F = \sigma A = Y A \alpha_L \Delta T$. This is why railway tracks have gaps, why bridges have expansion joints, and why a $5\,$m steel rail heated $10\,^\circ\text{C}$ pushes with $\sim 10^5\,$N.

#### Bimetallic strips & error in expanded scales

Bond two metals with different $\alpha$ side by side; on heating, one grows more, so the strip *bends* toward the lower-$\alpha$ side — the basis of thermostats. And a metal ruler that's hotter than calibration reads *short* (its own marks have spread out), so true length $=$ scale reading $\times(1 + \alpha_L\Delta T)$.

### Specific heat capacity — how much heat to warm it

Add heat $\Delta Q$ to mass $m$ and its temperature rises by $\Delta T$:

$$\boxed{\ \Delta Q = m\,s\,\Delta T\ }$$

$s$ is the **specific heat capacity** ($\text{J kg}^{-1}\text{K}^{-1}$) — heat per kilogram per degree. Water's is huge ($4186$), which is *why* oceans moderate climate, why water cools car engines, and why sea breezes exist. If you count in **moles** instead, $\Delta Q = \mu\,C\,\Delta T$ with **molar specific heat** $C = M s$.

For gases you must say *how* the heating happens, because the gas can also do work by expanding. That gives **two** molar specific heats, $C_p$ (constant pressure) $>$ $C_v$ (constant volume), with $C_p - C_v = R$ — but the *why* of that lives in [[phy-12-kinetic-theory]] and [[phy-11-thermodynamics]].

### Calorimetry — heat lost = heat gained

In an **isolated** system, energy can't escape, so

$$\boxed{\ \text{Heat lost by hot bodies} = \text{Heat gained by cold bodies}\ }$$

Mix things, write $\sum m s \Delta T = 0$ (with signs), solve for the unknown — a final temperature, an unknown specific heat, whatever. This is just conservation of energy ([[phy-04-work-energy-power]]) wearing a thermal hat. Remember the calorimeter vessel itself absorbs heat — its **water equivalent** $w = m_{\text{cal}} s_{\text{cal}}/s_{\text{water}}$ is the mass of water that would soak up the same heat.

### Latent heat & change of state — the flat part of the graph

Heat ice at $-10\,^\circ\text{C}$ and watch the temperature–time graph. It rises (warming ice), then **goes flat at $0\,^\circ\text{C}$** while the ice melts, rises again (warming water), goes flat at $100\,^\circ\text{C}$ while it boils, then rises (superheating steam). During each flat stretch, heat pours in but temperature doesn't change — the energy breaks intermolecular bonds. The heat per kilogram for a phase change is the **latent heat** $L$:

$$\boxed{\ Q = mL\ }$$

- **Latent heat of fusion** (solid↔liquid): for water $L_f = 3.34\times10^5\ \text{J kg}^{-1}$.
- **Latent heat of vaporisation** (liquid↔gas): for water $L_v = 22.6\times10^5\ \text{J kg}^{-1}$ — *seven times* bigger, which is why steam burns are so vicious.

A multi-stage problem ("ice at $-12\,^\circ\text{C}$ to steam at $100\,^\circ\text{C}$") is just a sum of slopes ($m s \Delta T$) and flats ($mL$).

Phase changes shift with **pressure**: raising pressure lowers ice's melting point (a wire under load melts through a slab and refreezes behind it — **regelation**) but raises water's boiling point (pressure cookers cook faster; mountaintops, at low pressure, can't get water hot enough). On a **$P$–$T$ phase diagram** the fusion, vaporisation, and sublimation curves meet at one **triple point** where all three phases coexist — for water, $273.16\,$K and $611\,$Pa. Below the triple-point pressure, solid sublimes straight to vapour (dry ice).

### Heat conduction — Fourier's law in one dimension

In a rod of length $L$, cross-section $A$, ends held at $T_1 > T_2$, heat flows steadily. The **heat current** (energy per second) is proportional to area and temperature difference, inversely to length:

$$\boxed{\ H = \frac{dQ}{dt} = \frac{K A\,(T_1 - T_2)}{L}\ }$$

$K$ is the **thermal conductivity** ($\text{W m}^{-1}\text{K}^{-1}$) — silver $\sim 400$, glass $\sim 0.8$, air $\sim 0.02$ (trapped air is why wool, foam, and double glazing insulate). The quantity $\dfrac{L}{KA}$ is the **thermal resistance** $R_{th}$, and $H = \Delta T / R_{th}$ — *exactly* Ohm's law for heat, with $\Delta T$ playing voltage and $H$ playing current. This analogy from [[phy-17-current-electricity]] is gold:

- **Rods in series** (end-to-end): resistances add, $R_{th} = R_1 + R_2$. Same heat current $H$ flows through each; junction temperature follows from equal $H$. The composite conductivity of two equal rods is $K' = \dfrac{2K_1 K_2}{K_1 + K_2}$ (the harmonic-style combination).
- **Rods in parallel** (side by side, same $\Delta T$): currents add, $\dfrac{1}{R_{th}} = \dfrac{1}{R_1}+\dfrac{1}{R_2}$.

In the **transient** (not-yet-steady) case the temperature varies along the rod *and* with time, but for JEE the steady state — constant $H$ everywhere — covers nearly everything.

### Convection — heat carried by moving fluid

Heat a fluid from below: it expands, gets less dense, and **buoyancy** ([[phy-09-fluids]]) lifts it; cooler fluid sinks to replace it, setting up a circulating loop. This bulk transport is **convection** — possible only in fluids, and the engine behind sea breezes, boiling, trade winds, and your home's heating. **Natural** convection is gravity-driven; **forced** convection uses a pump (your blood, a car's coolant). No simple JEE formula — know the mechanism.

### Radiation — heat as light, no medium needed

The Sun warms the Earth across empty vacuum: that's **radiation**, energy carried by electromagnetic waves ([[phy-22-em-waves]]). Every body above $0\,$K radiates. Dark, rough surfaces are good absorbers *and* good emitters; shiny ones are poor at both.

A **blackbody** is the ideal: it absorbs *all* radiation falling on it ($a=1$) and emits the maximum possible at each temperature. Three laws govern it:

**Kirchhoff's law** — *good absorbers are good emitters.* At a given temperature and wavelength, a body's **emissive power** $e$ and **absorptive power** $a$ obey $\dfrac{e}{a} = E_{\text{blackbody}}$, a universal constant. (This is why a black object both heats up fastest in the sun and cools fastest at night.)

**Wien's displacement law** — the wavelength of *peak* emission shifts shorter as things get hotter:

$$\boxed{\ \lambda_m T = b\ }, \qquad b = 2.9\times10^{-3}\ \text{m K}$$

This is why heated iron glows dull red → orange → white, and how we read a star's surface temperature from its colour.

**Stefan–Boltzmann law** — total power radiated per unit area scales as the *fourth power* of absolute temperature:

$$\boxed{\ H = e\,\sigma A\,T^4\ }, \qquad \sigma = 5.67\times10^{-8}\ \text{W m}^{-2}\text{K}^{-4}$$

with emissivity $e=1$ for a blackbody. A body at $T$ in surroundings at $T_s$ both emits and absorbs, so the **net** loss is

$$\boxed{\ H_{\text{net}} = e\sigma A\,(T^4 - T_s^4)\ }$$

That $T^4$ makes radiation explode at high temperature — doubling absolute temperature multiplies radiated power by **16**.

### Newton's law of cooling — the small-$\Delta T$ shortcut

When a body is only *slightly* hotter than its surroundings, expand $T^4 - T_s^4$ for small $T - T_s$:

$$T^4 - T_s^4 = (T-T_s)(T+T_s)(T^2+T_s^2) \approx (T - T_s)\cdot 4T_s^3.$$

So the rate of heat loss — and hence the rate of cooling — is **proportional to the temperature excess**:

$$\boxed{\ -\frac{dT}{dt} = k\,(T - T_s)\ }$$

This is **Newton's law of cooling**, valid only for small $\Delta T$. Solving this first-order differential equation ([[math-17-differential-equations]]):

$$T - T_s = (T_0 - T_s)\,e^{-kt}$$

— an **exponential** approach to ambient ([[found-05-logarithms]]). A hot body cools *fast at first, then slowly*. For quick MCQ work, the average-temperature form is gold: over a small step,

$$\frac{T_i - T_f}{t} = k\left(\frac{T_i + T_f}{2} - T_s\right).$$

## Worked examples

**Example 1 — Expansion gap (linear).** A steel rod of length $1.000\,$m at $20\,^\circ\text{C}$ is heated to $120\,^\circ\text{C}$. Find $\Delta L$ and the thermal stress if it were instead clamped at both ends. Take $\alpha_L = 1.2\times10^{-5}\,\text{K}^{-1}$, $Y = 2\times10^{11}\,\text{Pa}$.

Free expansion: $\Delta L = \alpha_L L\,\Delta T = 1.2\times10^{-5}\times 1.000 \times 100 = 1.2\times10^{-3}\,\text{m} = 1.2\,\text{mm}.$

Clamped, that expansion becomes strain, so the stress is
$$\sigma = Y\alpha_L\Delta T = 2\times10^{11}\times1.2\times10^{-5}\times100 = 2.4\times10^{8}\,\text{Pa}.$$
A quarter-gigapascal — enough to buckle the rail. *That's* why tracks have gaps.

**Example 2 — Calorimetry with phase change.** $0.15\,$kg of ice at $0\,^\circ\text{C}$ is dropped into $0.30\,$kg of water at $50\,^\circ\text{C}$. Find the final temperature. ($s_w = 4186\,\text{J kg}^{-1}\text{K}^{-1}$, $L_f = 3.34\times10^5\,\text{J kg}^{-1}$.)

First, can all the ice melt? Heat the warm water *can* give down to $0\,^\circ\text{C}$:
$$Q_{\text{avail}} = m s_w \Delta T = 0.30\times4186\times50 = 62790\,\text{J}.$$
Heat to melt all the ice: $Q_{\text{melt}} = m L_f = 0.15\times3.34\times10^5 = 50100\,\text{J}.$
Since $62790 > 50100$, all the ice melts and there's $12690\,$J left over. Now we have $0.15\,$kg melt-water at $0\,^\circ\text{C}$ plus $0.30\,$kg water cooling from $50\,^\circ\text{C}$; let final temp be $\theta$:
$$\underbrace{0.30\times4186\times(50-\theta)}_{\text{warm water loses}} = \underbrace{50100}_{\text{melt}} + \underbrace{0.15\times4186\times(\theta-0)}_{\text{melt-water warms}}.$$
$$62790 - 1255.8\,\theta = 50100 + 627.9\,\theta \;\Rightarrow\; 12690 = 1883.7\,\theta \;\Rightarrow\; \theta \approx 6.7\,^\circ\text{C}.$$

**Example 3 — Conduction in series.** A steel rod ($15.0\,$cm, area $2A$, $K_1 = 50.2$) and a copper rod ($10.0\,$cm, area $A$, $K_2 = 385$) are joined end to end. The steel's free end is at $300\,^\circ\text{C}$, the copper's at $0\,^\circ\text{C}$. Find the junction temperature $T$.

Steady state: same heat current through both.
$$\frac{K_1(2A)(300 - T)}{0.15} = \frac{K_2 A (T - 0)}{0.10}$$
The $A$ cancels. Plug in:
$$\frac{50.2\times2\,(300 - T)}{0.15} = \frac{385\,T}{0.10}.$$
$$669.3\,(300 - T) = 3850\,T \;\Rightarrow\; 200790 = 4519.3\,T \;\Rightarrow\; T \approx 44.4\,^\circ\text{C}.$$
The junction sits much closer to the cold end because copper conducts so well — little temperature drop occurs across it.

**Example 4 — Cooling time (Newton).** A pan cools from $94\,^\circ\text{C}$ to $86\,^\circ\text{C}$ in $2\,$min in a $20\,^\circ\text{C}$ room. How long to cool from $71\,^\circ\text{C}$ to $69\,^\circ\text{C}$?

Use the average-temperature form. First step: mean $=90\,^\circ\text{C}$, excess $=70\,^\circ\text{C}$:
$$\frac{8}{2} = k(70).$$
Second step: mean $=70\,^\circ\text{C}$, excess $=50\,^\circ\text{C}$:
$$\frac{2}{t} = k(50).$$
Divide the two equations (the $k$ cancels):
$$\frac{8/2}{2/t} = \frac{70}{50} \;\Rightarrow\; \frac{4t}{2} = 1.4 \;\Rightarrow\; t = 0.7\,\text{min} = 42\,\text{s}.$$

## Common traps

- **A hole expands, it doesn't shrink.** Heat a metal plate with a hole and the hole gets *bigger* (it expands as if filled with metal). Same for the inner diameter of a ring — that's the whole blacksmith trick.
- **Forgetting Kelvin in radiation.** Stefan's $T^4$ and Wien's $\lambda_m T$ demand **absolute** temperature. Plugging in Celsius gives nonsense — always add 273.
- **Coefficients $\alpha_L:\beta:\gamma = 1:2:3$.** Don't use $\alpha_L$ for a volume problem. Area uses $2\alpha_L$, volume uses $3\alpha_L$.
- **Assuming all the ice melts (or none does).** In calorimetry with phase change, *always* compare available heat to the heat needed for full melting/freezing first. The answer may park exactly at $0\,^\circ\text{C}$ with ice and water coexisting.
- **Newton's law only for small $\Delta T$.** For a body hundreds of degrees above ambient, use the full Stefan $T^4 - T_s^4$, not the linear law.
- **Latent heat has no $\Delta T$.** During melting/boiling temperature is *constant*; use $Q = mL$, never $ms\Delta T$, for the flat parts of the graph.
- **Apparent vs real expansion of liquids.** The container expands too — the liquid level you observe reflects $\gamma_{\text{real}} - \gamma_{\text{container}}$.
- **Series-conduction = same current, parallel = same $\Delta T$.** Mirror the resistor rules exactly; don't average conductivities arithmetically for series rods.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — A circular hole of diameter $2.00\,$cm is drilled in a copper plate ($\alpha_L = 1.7\times10^{-5}\,\text{K}^{-1}$). The plate is heated by $100\,^\circ\text{C}$. Does the hole grow or shrink, and by how much?</summary>

It **grows** — a hole expands like the metal around it. $\Delta d = \alpha_L d\,\Delta T = 1.7\times10^{-5}\times2.00\times100 = 3.4\times10^{-3}\,\text{cm}$. Metal expands outward in all directions, carrying the hole's boundary with it.

</details>

<details class="check"><summary>Checkpoint 2 — Two identical rods conduct heat in series; one has conductivity $K$, the other $3K$, same length and area. The hot end of the first is at $100\,^\circ\text{C}$, the cold end of the second at $0\,^\circ\text{C}$. Find the junction temperature.</summary>

Same heat current: $\dfrac{K A(100-T)}{L} = \dfrac{3KA(T-0)}{L}$, so $100 - T = 3T \Rightarrow T = 25\,^\circ\text{C}$. The better conductor drops less temperature, so the junction sits near the *cold* end.

</details>

<details class="check"><summary>Checkpoint 3 — A blackbody's temperature is doubled from $300\,$K to $600\,$K. By what factor does its radiated power change, and which way does its peak wavelength shift?</summary>

Power $\propto T^4$, so it rises by $2^4 = 16$ times. By Wien's law $\lambda_m \propto 1/T$, so the peak wavelength **halves** (shifts toward blue) — the body glows brighter and "bluer."

</details>

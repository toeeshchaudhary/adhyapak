# Semiconductor Electronics

> Every phone, laptop, LED bulb, and solar panel you have ever touched runs on a tiny sliver of doped silicon — a material that is neither a good conductor nor a good insulator, but becomes a one-way valve for current the instant you join two flavours of it together; this chapter is how that magic works.

**Prerequisites:** [[phy-26-atoms]]

## The big idea

In a metal, electrons roam free — push them with a voltage and current flows. In an insulator, electrons are locked into bonds and nothing moves. A **semiconductor** sits in between: at absolute zero it is an insulator, but warm it up (or shine light on it, or add a pinch of the right impurity) and a controllable trickle of charge carriers appears.

The reason this "in-between-ness" is so useful is that it is *tunable*. By doping pure silicon with a few parts-per-million of an impurity, we choose whether the carriers are negative (electrons) or positive (holes). And when we press a slab rich in electrons against a slab rich in holes, the junction between them becomes a **diode** — a device that lets current through in one direction only. From that single one-way valve we build rectifiers (AC → DC), LEDs, solar cells, voltage regulators, and the logic gates that compute.

The whole chapter is really two stories: (1) *where do the charge carriers come from* (bands, intrinsic vs. extrinsic, n-type vs. p-type), and (2) *what happens at a p–n junction* (depletion region, bias, and every device that exploits it).

## Build-up

### From isolated atoms to energy bands

In a single isolated atom, electrons live in sharply defined energy levels (this is the picture from [[phy-26-atoms]]). Bring $N$ atoms together into a crystal and every electron now feels a slightly different pattern of neighbouring charges, so each sharp level splits into $N$ closely-spaced levels. There are so many that they smear into a continuous **energy band**.

Two bands matter:

- The **valence band** — the highest band that is normally full of the bonding (valence) electrons.
- The **conduction band** — the next band up. An electron here is free to move through the crystal and carry current.

Between them lies a **forbidden energy gap** $E_g$ — no allowed states. The size of $E_g$ decides everything:

$$\text{Metal: } E_g \approx 0 \text{ (bands overlap)}, \qquad \text{Semiconductor: } E_g < 3\,\text{eV}, \qquad \text{Insulator: } E_g > 3\,\text{eV}.$$

For the big three group-IV elements: $E_g(\text{C, diamond}) = 5.4\,\text{eV}$ (insulator), $E_g(\text{Si}) = 1.1\,\text{eV}$, $E_g(\text{Ge}) = 0.7\,\text{eV}$ (semiconductors). They all have the same diamond lattice with four valence electrons each — the *only* difference is the gap, which shrinks as the valence electrons sit in higher orbits (further from the nucleus, more loosely held). Tin (Sn), also group IV, has $E_g \approx 0$ and is a metal.

Resistivities span an astonishing range: metals $\rho \sim 10^{-8}$–$10^{-2}\,\Omega\,\text{m}$, semiconductors $\sim 10^{-5}$–$10^{6}\,\Omega\,\text{m}$, insulators $\sim 10^{11}$–$10^{19}\,\Omega\,\text{m}$.

### Intrinsic semiconductors: electrons and holes

Take perfectly pure silicon. Each atom shares its four valence electrons in **covalent bonds** with four neighbours. At $T = 0\,\text{K}$ every bond is intact, no electron is free — it behaves as a perfect insulator.

Heat it. Thermal energy occasionally snaps a bond, freeing an electron into the conduction band. The empty spot it leaves behind in the bond — a missing electron — is a **hole**. A hole has an effective charge $+e$ and, crucially, it *moves*: a neighbouring bound electron can hop into the vacancy, which is the same as the hole hopping the other way. So in pure (intrinsic) silicon, every broken bond makes exactly one electron–hole pair:

$$n_e = n_h = n_i$$

where $n_i$ is the **intrinsic carrier concentration**. The total current is the sum of both carrier types drifting in opposite directions (they have charges of opposite sign but drift in opposite directions, so the currents *add*):

$$I = I_e + I_h.$$

A competing process, **recombination**, has electrons fall back into holes. At equilibrium, generation rate = recombination rate. Because more thermal energy makes more pairs, **conductivity of a semiconductor rises with temperature** — the exact opposite of a metal, where heating increases lattice vibrations and resistivity. Roughly $n_i \propto T^{3/2}\,e^{-E_g/2k_BT}$, but for JEE you mostly need the *qualitative* fact and the mass-action law below.

The conductivity in general is

$$\sigma = e\,(n_e\,\mu_e + n_h\,\mu_h),$$

where $\mu_e, \mu_h$ are the electron and hole **mobilities** (drift velocity per unit field). This links straight back to the drift picture of [[phy-17-current-electricity]]: $\sigma = 1/\rho$ and $\mathbf{J} = \sigma\mathbf{E}$.

### Extrinsic semiconductors: doping

Intrinsic conductivity is far too feeble at room temperature for real devices. The fix is **doping** — deliberately adding a few ppm of impurity. The dopant atom must be about the same size as Si/Ge so it slots cleanly into the lattice.

**n-type (pentavalent donor):** Dope with a group-V atom — Phosphorus, Arsenic, Antimony — which has *five* valence electrons. Four form bonds with the silicon neighbours; the fifth is barely held (ionisation energy only $\sim 0.05\,\text{eV}$ for Si, $\sim 0.01\,\text{eV}$ for Ge) and is donated to the conduction band even at room temperature. The donor sits on an energy level $E_D$ just below the conduction band edge $E_C$.

Now electrons are the **majority carriers**, holes the **minority carriers**:
$$n_e \gg n_h.$$

**p-type (trivalent acceptor):** Dope with a group-III atom — Boron, Aluminium, Indium — with only *three* valence electrons. It bonds with three neighbours but leaves the fourth bond short one electron: a hole. The acceptor level $E_A$ sits just above the valence band edge $E_V$; an electron from the valence band easily hops up to fill the acceptor, leaving a free hole behind. Here holes are majority, electrons minority:
$$n_h \gg n_e.$$

Two facts you must carry everywhere:

1. **Mass-action law:** in thermal equilibrium, for any doping,
$$\boxed{n_e\,n_h = n_i^{\,2}}.$$
Doping *raises* one carrier and *suppresses* the other (more majority carriers → more recombination → fewer minority carriers).

2. **Charge neutrality:** the crystal stays neutral overall. The extra carriers are balanced by the equal-and-opposite charge of the ionised, *immobile* dopant cores. A doped semiconductor is NOT charged.

A common JEE move: if $N_D$ donors dominate, $n_e \approx N_D$ and $n_h = n_i^2 / N_D$.

### The p–n junction

Now the heart of the chapter. Take one crystal, dope one half p-type and the other half n-type (you cannot just press two slabs together — atomic-scale roughness ruins the contact; it must be grown as one crystal). At the metallurgical junction two processes fight:

- **Diffusion:** holes are crowded on the p-side, so they diffuse $p \to n$; electrons are crowded on the n-side, so they diffuse $n \to p$. This is a **diffusion current**, directed $p \to n$.
- **Drift:** as carriers leave, they expose immobile ionised cores — positive donor ions on the n-side, negative acceptor ions on the p-side. This **depletion region** (depleted of mobile carriers) holds a built-in electric field pointing $n \to p$. The field sweeps any stray minority carriers across, giving a **drift current**, directed $n \to p$ — opposite to diffusion.

Diffusion starts large; as the depletion region grows, the field grows, and drift grows until **drift = diffusion** and net current is zero. The junction is now in equilibrium with a **barrier potential** $V_0$ (the built-in potential, $\sim 0.3\,\text{V}$ for Ge, $\sim 0.7\,\text{V}$ for Si). The depletion width is tiny — about $10^{-7}\,\text{m}$ (a tenth of a micron). The electric field here is the same electrostatics of [[phy-15-electrostatics]] applied to a sheet of fixed ionic charge.

### Biasing the junction — the diode

A **semiconductor diode** is just a p–n junction with metal contacts. Apply an external voltage $V$ (called a *bias*) and you nudge the barrier:

**Forward bias** — p-side to battery **+**, n-side to **−**. The applied field opposes the built-in field, so the effective barrier drops to $(V_0 - V)$, the depletion region narrows, and majority carriers flood across. This is **minority carrier injection**: electrons injected into the p-side, holes into the n-side. Current rises *exponentially* once $V$ exceeds the **threshold / cut-in voltage** ($\sim 0.2\,\text{V}$ for Ge, $\sim 0.7\,\text{V}$ for Si). Forward current is large — milliamps.

**Reverse bias** — n-side to **+**, p-side to **−**. The applied field *adds* to the built-in field; effective barrier rises to $(V_0 + V)$, depletion widens, majority flow is choked off. Only the tiny drift of thermally-generated minority carriers survives: the **reverse saturation current** ($\sim \mu\text{A}$), nearly independent of voltage. The junction is a one-way valve.

The full **diode equation** (good to recognise) is

$$I = I_0\!\left(e^{\,eV/k_BT} - 1\right),$$

with $I_0$ the reverse saturation current. The **dynamic (AC) resistance** is the slope of the V–I curve:

$$r_d = \frac{\Delta V}{\Delta I}.$$

Forward dynamic resistance is small ($\sim$ ohms to tens of ohms); reverse resistance is huge ($\sim$ M$\Omega$). In ideal-diode circuit problems treat a conducting Si diode as a battery of $0.7\,\text{V}$ (or simply a closed switch), and a reverse-biased diode as an open switch.

### Breakdown and the Zener diode

Push the reverse bias past a critical **breakdown voltage** $V_{br}$ and the reverse current shoots up dramatically — by *Zener breakdown* (heavily doped, very thin depletion region; the strong field rips electrons straight out of bonds) or *avalanche breakdown* (carriers accelerate and ionise others in a chain). An ordinary diode burns out here, but a **Zener diode** is *built* to operate in breakdown, where its voltage stays almost constant over a wide current range.

That flat reverse characteristic makes the Zener a **voltage regulator**. Wire it in reverse across the load, with a series resistor $R_s$ to soak up the excess:

$$I_s = \frac{V_{in} - V_Z}{R_s}, \qquad I_s = I_Z + I_L, \qquad V_{out} = V_Z = \text{const}.$$

As input or load wobbles, the Zener current self-adjusts to keep $V_{out}$ pinned at $V_Z$.

### Optoelectronic devices

The band gap is an energy "step", so junctions interact with light of photon energy $h\nu \approx E_g$ (this is the photon picture from [[phy-25-dual-nature]]).

- **LED (light-emitting diode):** a *forward-biased* heavily-doped junction. Injected electrons recombine with holes and release the energy as photons of energy $h\nu = E_g$, so the colour is set by the gap: $E_g$ must exceed the photon energy of the desired colour. Cheap, fast, efficient — hence modern lighting. Wavelength: $\lambda = hc/E_g$.

- **Photodiode:** a *reverse-biased* junction used as a light *detector*. Light of $h\nu > E_g$ creates extra electron–hole pairs, increasing the reverse (minority) current in proportion to illumination. Reverse bias is used because the *fractional* change in minority current is large and easy to measure.

- **Solar cell:** a junction with *no external bias*. Sunlight generates electron–hole pairs near the depletion region; the built-in field sweeps electrons to the n-side and holes to the p-side, building an EMF across the terminals — light directly into electrical energy. The material needs $E_g$ around $1.0$–$1.8\,\text{eV}$ to match the solar spectrum (Si at $1.1\,\text{eV}$ is ideal).

### Rectifiers — turning AC into DC

The diode's one-way property is used to **rectify** alternating voltage (the AC of [[phy-21-ac]]) into DC.

**Half-wave rectifier:** one diode in series with the load. It conducts only on the half-cycles that forward-bias it, so the load sees pulses for half of each cycle. Output frequency **equals** the input frequency.

**Full-wave rectifier:** a centre-tapped transformer feeds two diodes whose p-sides go to the two ends; they conduct on alternate half-cycles so the load gets a pulse *every* half-cycle. Output frequency is **double** the input ($50\,\text{Hz} \to 100\,\text{Hz}$). (A bridge of four diodes does the same without a centre tap.)

The pulsating output is smoothed by a **filter** — usually a capacitor in parallel with the load $R_L$. It charges to the peak and discharges slowly through $R_L$ between pulses; a large time constant $\tau = R_L C$ gives a smoother, near-DC output.

Useful rectifier numbers (treating the diode as ideal, peak input $V_m$):

$$\text{Half-wave: } V_{dc} = \frac{V_m}{\pi}, \quad I_{rms} = \frac{I_m}{2}; \qquad \text{Full-wave: } V_{dc} = \frac{2V_m}{\pi}, \quad I_{rms} = \frac{I_m}{\sqrt{2}}.$$

### Logic gates — the alphabet of digital electronics

Diodes and transistors let us build **logic gates**, circuits that take binary inputs (0 = low, 1 = high) and output a binary result. The five JEE-Main gates:

| Gate | Symbol/Boolean | Output is 1 when… |
|------|----------------|-------------------|
| **NOT** | $Y = \bar{A}$ | input is 0 (inverter) |
| **OR** | $Y = A + B$ | at least one input is 1 |
| **AND** | $Y = A\cdot B$ | both inputs are 1 |
| **NAND** | $Y = \overline{A\cdot B}$ | NOT all inputs are 1 |
| **NOR** | $Y = \overline{A + B}$ | both inputs are 0 |

NAND and NOR are **universal gates** — any logic circuit can be built from NAND alone (or NOR alone). Read truth tables row by row: for OR with inputs $A,B \in \{0,1\}$, $Y$ is 0 only for $(0,0)$; for AND, $Y$ is 1 only for $(1,1)$; NAND and NOR are their inversions.

## Worked examples

**Example 1 — Doping and the mass-action law.**
Pure Si has $5\times10^{28}$ atoms m$^{-3}$ and $n_i = 1.5\times10^{16}\,\text{m}^{-3}$. It is doped with $1$ ppm of pentavalent As. Find the electron and hole concentrations.

Donor concentration: $N_D = 10^{-6}\times 5\times10^{28} = 5\times10^{22}\,\text{m}^{-3}$. Since this dwarfs the intrinsic $n_i \sim 10^{16}$, essentially every donor gives a conduction electron:
$$n_e \approx N_D = 5\times10^{22}\,\text{m}^{-3}.$$
By the mass-action law $n_e n_h = n_i^2$:
$$n_h = \frac{n_i^2}{n_e} = \frac{(1.5\times10^{16})^2}{5\times10^{22}} = \frac{2.25\times10^{32}}{5\times10^{22}} \approx 4.5\times10^{9}\,\text{m}^{-3}.$$
Doping multiplied the electrons a million-fold and crushed the holes far below $n_i$ — that asymmetry is the whole point of an extrinsic semiconductor.

**Example 2 — Diode dynamic resistance.**
From a Si diode's forward characteristic, the current is $10\,\text{mA}$ at $V = 0.70\,\text{V}$ and $20\,\text{mA}$ at $V = 0.80\,\text{V}$. In reverse bias, $V = -10\,\text{V}$ gives $I = -1\,\mu\text{A}$. Find the forward and reverse resistances.

Forward dynamic resistance:
$$r_f = \frac{\Delta V}{\Delta I} = \frac{0.80 - 0.70}{(20-10)\times10^{-3}} = \frac{0.10}{10^{-2}} = 10\,\Omega.$$
Reverse resistance (here just $V/I$ since the curve is essentially flat through the origin):
$$r_r = \frac{10}{1\times10^{-6}} = 1.0\times10^{7}\,\Omega = 10\,\text{M}\Omega.$$
The ratio $r_r/r_f \sim 10^{6}$ is exactly why a diode is a good one-way valve.

**Example 3 — Zener voltage regulator.**
A $10\,\text{V}$ supply feeds a load through a series resistor $R_s = 500\,\Omega$, with a $6\,\text{V}$ Zener across the load. The load draws $5\,\text{mA}$. Find the current through the Zener.

The Zener clamps the output at $V_Z = 6\,\text{V}$, so the drop across $R_s$ is $10 - 6 = 4\,\text{V}$.
$$I_s = \frac{V_{in} - V_Z}{R_s} = \frac{4}{500} = 8\,\text{mA}.$$
By Kirchhoff at the node, $I_s = I_Z + I_L$:
$$I_Z = I_s - I_L = 8 - 5 = 3\,\text{mA}.$$
If the load suddenly drew more, $I_Z$ would shrink to hold $V_{out}$ fixed — that is regulation in action.

**Example 4 — Rectifier output and LED wavelength.**
(a) A full-wave rectifier is fed $50\,\text{Hz}$ AC. What is the ripple (output) frequency?
A full-wave rectifier produces one pulse per *half*-cycle, so the output frequency is doubled:
$$f_{out} = 2\times 50 = 100\,\text{Hz}.$$
(A half-wave rectifier would give $50\,\text{Hz}$.)

(b) An LED is made of a material with $E_g = 1.9\,\text{eV}$. What wavelength does it emit, and what colour?
Photon energy equals the gap, $h\nu = E_g$, so
$$\lambda = \frac{hc}{E_g} = \frac{1240\,\text{eV·nm}}{1.9\,\text{eV}} \approx 653\,\text{nm}.$$
That is red light. (The handy constant $hc = 1240\,\text{eV·nm}$ saves time — see [[phy-25-dual-nature]].)

## Common traps

- **"Doped semiconductor is charged" — NO.** Extra carriers are exactly balanced by the immobile ionised dopant cores. The crystal stays electrically neutral.
- **Carrier type vs. dopant charge.** An *n-type* crystal has extra *electrons* but the donor atoms become *positive* ions; a *p-type* has extra *holes* but acceptors become *negative* ions. Majority-carrier sign and fixed-ion sign are opposite — don't conflate them.
- **Forward bias polarity.** Forward = **p to +, n to −**. Many students reverse it. The applied field must *oppose* the built-in field to lower the barrier.
- **Temperature dependence is backwards from metals.** Heating a semiconductor *lowers* its resistance (more carriers); heating a metal *raises* it (more scattering). [[phy-17-current-electricity]].
- **Full-wave output frequency doubles, half-wave does not.** Easy 1-mark trap: half-wave $\to f$, full-wave $\to 2f$.
- **LED is forward-biased, photodiode and solar cell exploit the junction differently.** LED *emits* (forward), photodiode *detects* (reverse), solar cell *generates* (no bias). Don't mix them.
- **Mass-action law uses $n_i$, not the doping level.** $n_e n_h = n_i^2$ always; the doping just sets how that product splits. Minority carrier = $n_i^2 / (\text{majority})$.
- **Mobility is not velocity.** $\sigma = e(n_e\mu_e + n_h\mu_h)$; both carrier types contribute even though holes drift the opposite way to electrons — the currents *add*.
- **Diode threshold isn't zero.** A Si diode needs $\sim 0.7\,\text{V}$ before meaningful current flows; below that it's effectively off. In circuit problems subtract this drop.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — A silicon sample is doped with boron. Is it n-type or p-type, what are the majority carriers, and is the crystal charged?</summary>

Boron is **trivalent** (group III, an acceptor), so the sample is **p-type** with **holes** as majority carriers. The crystal is **electrically neutral** — the extra holes are balanced by the negatively-ionised boron cores.

Why: a group-III dopant leaves one bond short of an electron (a hole) and the missing valence-band electron's charge is exactly offset by the fixed acceptor ion.

</details>

<details class="check"><summary>Checkpoint 2 — In an n-type Si with $n_e = 5\times10^{22}\,\text{m}^{-3}$ and $n_i = 1.5\times10^{16}\,\text{m}^{-3}$, find the hole concentration.</summary>

By the mass-action law $n_e n_h = n_i^2$:
$$n_h = \frac{(1.5\times10^{16})^2}{5\times10^{22}} = \frac{2.25\times10^{32}}{5\times10^{22}} = 4.5\times10^{9}\,\text{m}^{-3}.$$

Why: doping fixes $n_e$, and $n_e n_h = n_i^2$ pins the minority carriers far below $n_i$.

</details>

<details class="check"><summary>Checkpoint 3 — A p–n junction diode in reverse bias: does the depletion region widen or narrow, and what kind of current flows?</summary>

The depletion region **widens** (the applied field adds to the built-in field, raising the barrier to $V_0 + V$), and only a tiny, nearly voltage-independent **reverse saturation current** ($\sim\mu\text{A}$) flows, carried by thermally-generated minority carriers.

Why: reverse bias chokes off majority-carrier diffusion; what's left is the minority-carrier drift the built-in field can sweep across.

</details>

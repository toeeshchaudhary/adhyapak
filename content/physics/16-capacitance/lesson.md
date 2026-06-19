# Capacitance

> Every camera flash, every defibrillator paddle that restarts a stopped heart, and the trillions of memory cells in the phone in your pocket all do the same one trick: store charge on demand and dump it in a controlled burst. That trick is **capacitance** — and it is electrostatics turned into a useful device.

**Prerequisites:** [[phy-15-electrostatics]]

## The big idea

Take two conductors. Put $+Q$ on one and $-Q$ on the other. A field appears between them, and so does a potential difference $V$. Here is the quietly amazing fact: **for a fixed geometry, $Q$ and $V$ are strictly proportional.** Double the charge, you double the voltage. Triple it, you triple it. The ratio never changes:

$$C = \frac{Q}{V}$$

That ratio $C$ is the **capacitance** — a number baked entirely into the *shape and size* of the two conductors and what sits between them, not into how much charge you happen to have dumped on. It measures **how much charge the pair can hold per volt** of "pressure." A big $C$ is a roomy bucket: lots of charge for a small voltage. A small $C$ fills up fast.

The unit is the **farad** (F): $1\text{ F} = 1\text{ C/V}$. A farad is enormous — real capacitors live in microfarads ($\mu\text{F} = 10^{-6}$), nanofarads, and picofarads. The whole chapter is just this one idea, $C = Q/V$, explored through geometry, dielectrics, combinations, and the energy it can stockpile.

## Build-up

### Why $Q \propto V$ at all

This proportionality isn't an accident — it falls straight out of [[phy-15-electrostatics]]. The field of any charge distribution scales linearly with the charge that makes it ($E \propto Q$, from Coulomb / Gauss). Potential difference is the line integral of that field, $V = \int \vec{E}\cdot d\vec{l}$, so $V \propto Q$ too. Their ratio is therefore independent of $Q$ — it depends only on geometry. That's the licence to *define* $C = Q/V$ as a fixed property of the conductor pair.

### Capacitance of an isolated sphere

The simplest "capacitor" is a single conducting sphere of radius $R$ carrying charge $Q$ (its partner is an imaginary shell at infinity). Its potential is $V = \dfrac{1}{4\pi\varepsilon_0}\dfrac{Q}{R}$, so

$$C = \frac{Q}{V} = 4\pi\varepsilon_0 R.$$

Capacitance grows with size. Plug in numbers and you'll see why a farad is huge: a sphere of $1\text{ F}$ would have a radius of about $9\times 10^{9}\text{ m}$ — bigger than the Sun.

### The parallel plate capacitor — the workhorse

Two flat plates, area $A$, separated by a small gap $d$ (small so the field is uniform and edge effects are negligible). Put $+Q$ on one, $-Q$ on the other. The surface charge density is $\sigma = Q/A$, and the field between the plates (from Gauss's law, two sheets adding up) is uniform:

$$E = \frac{\sigma}{\varepsilon_0} = \frac{Q}{\varepsilon_0 A}.$$

The plates are a distance $d$ apart, so the potential difference is

$$V = E\,d = \frac{Q d}{\varepsilon_0 A}.$$

Divide and the $Q$ cancels, leaving pure geometry:

$$\boxed{\,C = \frac{\varepsilon_0 A}{d}\,}$$

Read this like a sentence: **bigger plates store more (more room for charge); closer plates store more (the field gets across more easily, so less voltage per unit charge).** This is *the* formula to internalise — almost every JEE capacitor problem starts here.

### Putting stuff in the gap — dielectrics

Slide an insulating slab (glass, mica, plastic, even paper) between the plates. The external field polarises the material: its molecules become tiny aligned dipoles (or the existing dipoles line up), piling up **bound charge** on the slab's two faces — negative facing the positive plate, positive facing the negative one. This bound charge sets up its *own* field that **opposes** the original, so the net field inside the dielectric is weaker:

$$E = \frac{E_0}{\kappa},$$

where $\kappa \ge 1$ (also written $\varepsilon_r$) is the **dielectric constant**, a pure number characterising the material ($\kappa \approx 1$ for vacuum/air, $\approx 80$ for water, $\approx 5$ for mica). Weaker field means smaller $V$ for the same $Q$, which means **larger capacitance**:

$$\boxed{\,C = \frac{\kappa \varepsilon_0 A}{d}\,}$$

A dielectric is a capacitance multiplier — by a factor of $\kappa$. It does double duty: it boosts $C$ *and* it lets you cram the plates closer without them sparking across (every dielectric has a **dielectric strength**, the max field it survives before breaking down).

**Polarisation, formally.** The dipole moment per unit volume is $\vec{P}$; for linear dielectrics $\vec{P} = \varepsilon_0 \chi_e \vec{E}$ where $\chi_e = \kappa - 1$ is the electric susceptibility. The induced (bound) surface charge density is $\sigma_p = P$, and it's exactly this bound $\sigma_p$ that reduces the net field. You won't usually compute $P$ in JEE, but knowing *where the $\kappa$ comes from* keeps you from treating it as magic.

### Partially filled gaps — slabs and series-thinking

What if the dielectric slab of thickness $t$ (and constant $\kappa$) doesn't fill the whole gap $d$? The field is $E_0 = \sigma/\varepsilon_0$ in the air part and $E_0/\kappa$ inside the slab. Add up the voltage across each region:

$$V = E_0(d - t) + \frac{E_0}{\kappa}\,t = \frac{\sigma}{\varepsilon_0}\left(d - t + \frac{t}{\kappa}\right).$$

So

$$C = \frac{\varepsilon_0 A}{\,d - t + \dfrac{t}{\kappa}\,}.$$

Check the limits: $t=0$ gives $\varepsilon_0 A/d$ (empty), $t=d$ gives $\kappa\varepsilon_0 A/d$ (full). A **conducting** slab is the $\kappa\to\infty$ case: it contributes nothing to $V$, so $C = \dfrac{\varepsilon_0 A}{d-t}$ — inserting a metal sheet of thickness $t$ acts like shrinking the gap to $d-t$.

> **Two geometries, two rules.** A slab *stacked along the field* (thickness in the direction of $E$) behaves like capacitors in **series**. A slab filling part of the *area* (side by side) behaves like capacitors in **parallel**. Decide which by asking: does the charge see the regions one-after-another (series) or split between them (parallel)?

### Combining capacitors

Real circuits wire many capacitors together. Two canonical ways:

**Series** — capacitors in a chain, same charge $Q$ on each (charge has nowhere else to go; the inner plates just shuffle charge between neighbours). The voltages add: $V = V_1 + V_2 + \cdots$. Since $V_i = Q/C_i$,

$$\frac{1}{C_{\text{eq}}} = \frac{1}{C_1} + \frac{1}{C_2} + \cdots$$

Series **lowers** the net capacitance — $C_{\text{eq}}$ is smaller than the smallest member (effectively, the gaps add up). For two: $C_{\text{eq}} = \dfrac{C_1 C_2}{C_1 + C_2}$.

**Parallel** — capacitors sharing the same two nodes, same voltage $V$ across each. The charges add: $Q = Q_1 + Q_2 + \cdots = (C_1 + C_2 + \cdots)V$, so

$$C_{\text{eq}} = C_1 + C_2 + \cdots$$

Parallel **adds** capacitance (effectively, the plate areas add). This is the exact mirror-image of how resistors combine in [[phy-17-current-electricity]] — capacitors add in **parallel** where resistors add in series, and vice versa. Keep the two straight by remembering: **same charge → series; same voltage → parallel.**

### Energy stored in a capacitor

Charging a capacitor is work: you drag charge from one plate to the other against the growing field. Move a small charge $dq$ when the voltage is $q/C$; the work is $dW = \dfrac{q}{C}\,dq$. Integrate from $0$ to $Q$:

$$U = \int_0^Q \frac{q}{C}\,dq = \frac{Q^2}{2C}.$$

Using $Q = CV$, this wears three equivalent faces:

$$\boxed{\,U = \frac{Q^2}{2C} = \frac{1}{2}CV^2 = \frac{1}{2}QV\,}$$

Pick whichever variable is held constant in your problem. (The factor of $\tfrac12$ is the same "average over the build-up" $\tfrac12$ that shows up in spring PE $\tfrac12 kx^2$ in [[phy-13-shm]] — both are quadratic stores filled gradually.)

**Where does the energy live?** In the field itself. Divide $U = \tfrac12 CV^2 = \tfrac12\dfrac{\varepsilon_0 A}{d}(Ed)^2$ by the volume $Ad$ between the plates:

$$u = \frac{U}{\text{volume}} = \frac{1}{2}\varepsilon_0 E^2.$$

This **energy density** is a general result — anywhere there's a field $E$, there's energy $\tfrac12\varepsilon_0 E^2$ per cubic metre packed into space (with a $\kappa$: $u = \tfrac12 \kappa\varepsilon_0 E^2$). It's the electrostatic cousin of energy stored in the magnetic field you'll meet in [[phy-20-emi]].

### The two sacred scenarios: battery connected vs. disconnected

Almost every "what happens when I change something" capacitor problem hinges on one question: **is the battery still attached?**

- **Battery connected → $V$ is held fixed.** The battery pumps charge in or out to keep $V$ constant. If you insert a dielectric, $C$ rises, so $Q = CV$ rises and $U = \tfrac12 CV^2$ rises (the battery supplies the extra).
- **Battery disconnected → $Q$ is held fixed.** The charge is trapped; nothing can change it. If you insert a dielectric, $C$ rises, so $V = Q/C$ **drops** and $U = \dfrac{Q^2}{2C}$ **drops**.

Notice the energy goes opposite ways! Train yourself to first write down "Is $Q$ fixed or is $V$ fixed?" before touching any formula. This single habit prevents the most common capacitor blunders.

### Force between the plates, and pulling a dielectric

The plates attract (opposite charges). The force is *not* $QE_{\text{total}}$ — each plate sits in the field of the *other* plate only, $E_{\text{other}} = \sigma/2\varepsilon_0$. So

$$F = QE_{\text{other}} = \frac{Q^2}{2\varepsilon_0 A} = \frac{\sigma^2 A}{2\varepsilon_0}.$$

A slicker route: force is the negative gradient of energy, $F = -\dfrac{dU}{dx}$ at fixed charge. The same energy-method explains why a partly-inserted dielectric gets **sucked in**: doing so raises $C$ and (at fixed $V$, or even fixed $Q$) the system lowers its energy or the battery does favourable work, producing an inward pull on the slab. Energy-method ($F = -dU/dx$) is the safe, general tool here.

### Van de Graaff generator (a quick nod)

NCERT closes with the **Van de Graaff generator**: charge sprayed onto a moving belt is carried up and deposited *inside* a large hollow metal sphere. Because the field inside a conductor's cavity is zero (a result from [[phy-15-electrostatics]]), charge keeps flowing onto the sphere no matter how high its potential climbs — building millions of volts for accelerating particles. It's capacitance ideas (big sphere = high $C$, holds lots of charge) plus the shielding property of conductors, working together.

## Worked examples

**Example 1 — basic parallel plate.** A parallel plate capacitor has plates of area $200\text{ cm}^2$ separated by $1.0\text{ mm}$ of air. Find $C$, and the charge when connected to a $50\text{ V}$ battery. ($\varepsilon_0 = 8.85\times10^{-12}\text{ F/m}$.)

$A = 200\text{ cm}^2 = 2.0\times10^{-2}\text{ m}^2$, $d = 1.0\times10^{-3}\text{ m}$.

$$C = \frac{\varepsilon_0 A}{d} = \frac{(8.85\times10^{-12})(2.0\times10^{-2})}{1.0\times10^{-3}} = 1.77\times10^{-10}\text{ F} = 177\text{ pF}.$$

$$Q = CV = (1.77\times10^{-10})(50) = 8.85\times10^{-9}\text{ C} = 8.85\text{ nC}.$$

**Example 2 — series/parallel network.** Three capacitors $C_1 = 2\,\mu\text{F}$, $C_2 = 3\,\mu\text{F}$ in series, and that combination in parallel with $C_3 = 4\,\mu\text{F}$, across $12\text{ V}$. Find the total capacitance, total charge, and the charge on $C_1$.

Series of $C_1, C_2$: $\dfrac{1}{C_{12}} = \dfrac{1}{2} + \dfrac{1}{3} = \dfrac{5}{6} \Rightarrow C_{12} = 1.2\,\mu\text{F}$.

Parallel with $C_3$: $C_{\text{eq}} = 1.2 + 4 = 5.2\,\mu\text{F}$.

Total charge from the source: $Q = C_{\text{eq}}V = 5.2\times12 = 62.4\,\mu\text{C}$.

The series branch sees the full $12\text{ V}$, so its charge $Q_{12} = C_{12}V = 1.2\times12 = 14.4\,\mu\text{C}$. **In series the charge is the same on every element**, so $C_1$ also carries $\mathbf{14.4\,\mu C}$. (Check: $V_1 = Q_{12}/C_1 = 7.2\text{ V}$, $V_2 = 4.8\text{ V}$, sum $= 12\text{ V}$. ✓)

**Example 3 — dielectric, battery disconnected.** A $4\,\mu\text{F}$ capacitor is charged to $100\text{ V}$, then disconnected. A dielectric of $\kappa = 5$ is inserted to fill the gap. Find the new voltage, new energy, and the change in energy.

Battery off → **$Q$ is fixed**: $Q = CV = 4\times100 = 400\,\mu\text{C}$.

New capacitance: $C' = \kappa C = 20\,\mu\text{F}$. New voltage: $V' = \dfrac{Q}{C'} = \dfrac{400}{20} = 20\text{ V}$ (dropped by factor $\kappa$, as expected).

Initial energy $U = \tfrac12 CV^2 = \tfrac12(4\times10^{-6})(100)^2 = 2.0\times10^{-2}\text{ J} = 20\text{ mJ}$.

Final energy $U' = \dfrac{Q^2}{2C'} = \dfrac{(400\times10^{-6})^2}{2(20\times10^{-6})} = 4.0\times10^{-3}\text{ J} = 4\text{ mJ}$.

Energy **dropped** by $16\text{ mJ}$ — that's the work done *by* the field pulling the dielectric in (it goes into kinetic energy / heat as the slab is sucked into the gap).

**Example 4 — redistribution between two capacitors.** A $3\,\mu\text{F}$ capacitor charged to $200\text{ V}$ is disconnected and connected (positive plate to positive plate) across an uncharged $6\,\mu\text{F}$ capacitor. Find the common voltage and the energy lost.

Charge is conserved: $Q_{\text{tot}} = C_1 V_1 = 3\times200 = 600\,\mu\text{C}$ (the $6\,\mu\text{F}$ starts with $0$).

After connection they're in **parallel** (same voltage), $C_{\text{eq}} = 3 + 6 = 9\,\mu\text{F}$:

$$V_{\text{common}} = \frac{Q_{\text{tot}}}{C_{\text{eq}}} = \frac{600}{9} = 66.7\text{ V}.$$

Initial energy $= \tfrac12(3\times10^{-6})(200)^2 = 0.060\text{ J}$. Final $= \tfrac12(9\times10^{-6})(66.7)^2 = 0.020\text{ J}$.

**Energy lost $= 0.040\text{ J}$** — always lost, dissipated as heat/radiation in the connecting wires (general result: charge sharing *always* costs energy unless $V_1 = V_2$ already). A favourite JEE trap: charge is conserved, energy is *not*.

## Common traps

- **Forgetting to ask "battery connected or not?"** Fix $V$ (connected) vs fix $Q$ (disconnected) sends the energy in opposite directions when you insert a dielectric. Decide this *first*, every time.
- **Series/parallel reflex from resistors.** Capacitors *add in parallel* and *combine reciprocally in series* — the opposite of resistors. Anchor on the physics: same charge → series, same voltage → parallel.
- **Charge is conserved, energy is not** (in redistribution problems). When two capacitors share charge through wires, $\sum Q$ stays put but energy is *always* lost to the wires. Don't equate initial and final energies.
- **Using the wrong field for the force on a plate.** A plate feels the field of the *other* plate, $\sigma/2\varepsilon_0$, not the total $\sigma/\varepsilon_0$. The factor of 2 matters: $F = Q^2/2\varepsilon_0 A$.
- **Slab orientation confusion.** A dielectric stacked *along* $E$ → series-type formula $\left(d - t + t/\kappa\right)$ in the denominator. A dielectric covering part of the *area* → parallel-type, add the two capacitances. Don't blindly slap $\kappa$ on the whole thing.
- **Treating a conducting slab like a dielectric.** A metal slab has effectively $\kappa\to\infty$: it just removes its thickness from the gap, $C = \varepsilon_0 A/(d-t)$, and can be slid anywhere without changing $C$.
- **Forgetting $\kappa$ in energy density** when a dielectric is present: $u = \tfrac12\kappa\varepsilon_0 E^2$.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — A parallel plate capacitor is connected to a battery. You then double the plate separation $d$. What happens to the charge $Q$ and the stored energy $U$?</summary>

Battery connected → $V$ fixed. $C = \varepsilon_0 A/d$ **halves**, so $Q = CV$ **halves** and $U = \tfrac12 CV^2$ **halves**. (The battery pulls charge back out.)

Because $V$ is held constant, both $Q$ and $U$ track $C$ directly.

</details>

<details class="check"><summary>Checkpoint 2 — Two capacitors $2\,\mu\text{F}$ and $6\,\mu\text{F}$ are in series. What is the equivalent capacitance, and which carries more charge?</summary>

$C_{\text{eq}} = \dfrac{2\times6}{2+6} = 1.5\,\mu\text{F}$. In series **both carry exactly the same charge** — that's the defining feature of a series connection.

The series result is always smaller than the smallest member ($1.5 < 2$); equal charge follows from the inner plates being isolated.

</details>

<details class="check"><summary>Checkpoint 3 — A charged, isolated (disconnected) capacitor has a dielectric slab inserted. Does its stored energy go up or down, and where does the difference go?</summary>

$Q$ fixed, $C$ rises → $U = Q^2/2C$ **goes down**. The lost energy is the work done by the field as it pulls the slab in (ends up as kinetic energy / heat).

At fixed $Q$, larger $C$ in the denominator means less energy — the slab is drawn in spontaneously.

</details>

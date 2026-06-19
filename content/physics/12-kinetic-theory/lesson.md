# Kinetic Theory of Gases

> The air in this room is a swarm of $\sim 10^{27}$ molecules zipping past you at the speed of a jet plane ($\sim 500\ \text{m/s}$), slamming into your skin a billion times a second — and the *only* thing you feel is a steady, calm "pressure." Kinetic theory is the magic trick that turns that invisible chaos into the clean numbers $P$, $V$, $T$ you measure on a gauge.

**Prerequisites:** [[phy-11-thermodynamics]]

## The big idea

A gas looks boring from the outside: a quantity sitting in a container with a definite pressure and temperature. But zoom in and it is anything but boring — it is a crowd of tiny molecules in **incessant random motion**, flying in straight lines until they smash into each other or the walls.

The whole point of kinetic theory is one breathtaking bridge:

$$\underbrace{P,\ V,\ T}_{\text{macroscopic, what you measure}} \;\longleftrightarrow\; \underbrace{\text{average over molecular collisions}}_{\text{microscopic, what is really happening}}$$

- **Pressure** is just the *average drumbeat* of molecules pounding the wall.
- **Temperature** is just a *disguised name for the average kinetic energy* of a molecule.

Once you internalise those two sentences, every gas law ($PV = nRT$, Boyle, Charles, Dalton, Avogadro) stops being a memorised rule and becomes an obvious consequence of "lots of little balls bouncing around." That's the gift of this chapter: it explains *why* the gas laws are true.

## Build-up

### The ideal gas equation — the starting line

Experiment (Boyle, Charles, Gay-Lussac, Avogadro) collapses into one relation for a dilute gas:

$$PV = nRT$$

where $n$ is the number of **moles**, $R = 8.314\ \text{J mol}^{-1}\text{K}^{-1}$ is the universal gas constant, and $T$ is the **absolute** (kelvin) temperature. *Always use kelvin* — this is where it bites people fresh from [[phy-10-thermal-properties]].

Two equivalent re-writes you must own:

- **Per molecule.** Since one mole is $N_A = 6.022\times10^{23}$ molecules, write $R = N_A k_B$. With $N$ the total number of molecules and $n_{\text{density}} = N/V$ the number per unit volume,
$$PV = N k_B T \qquad\Longrightarrow\qquad P = n_{\text{density}}\, k_B T,$$
where the **Boltzmann constant** $k_B = R/N_A = 1.38\times10^{-23}\ \text{J K}^{-1}$ is the gas constant "per molecule."

- **By density.** With molar mass $M_0$ and mass density $\rho = nM_0/V$,
$$P = \frac{\rho R T}{M_0}.$$

An **ideal gas** is the idealisation that obeys $PV=nRT$ *exactly* at all $P,T$. Real gases obey it well at **low pressure and high temperature** — when molecules are far apart and barely interact.

> **What "low pressure, high temperature" means physically:** molecules are then so spread out that (a) the volume *they* occupy is negligible compared to $V$, and (b) they spend almost no time close enough to attract each other. Those are exactly the two corrections van der Waals adds (below).

### The kinetic model — six honest assumptions

Kinetic theory derives everything from a clean cartoon of a gas:

1. A gas is a huge number of identical molecules in **random motion**.
2. Molecules are **point-like** (their own volume $\ll$ container volume).
3. They feel **no force** except during collisions (no long-range attraction).
4. Collisions (molecule–molecule and molecule–wall) are **perfectly elastic** — kinetic energy and momentum conserved, just as in [[phy-05-com-momentum-collisions]].
5. The time spent *in* a collision $\ll$ the time *between* collisions.
6. The gas is **isotropic**: no direction is special, so on average the molecules move equally in all directions.

### Pressure from collisions — the headline derivation

Put the gas in a cube of side $l$, area $A = l^2$ per face. Take one molecule of mass $m$ with velocity components $(v_x, v_y, v_z)$ heading toward the wall in the $yz$-plane.

**Step 1 — momentum kicked into the wall per bounce.** An elastic bounce flips only $v_x$: the velocity goes $(v_x, v_y, v_z)\to(-v_x, v_y, v_z)$. The molecule's momentum change is $-2mv_x$, so by Newton's third law it imparts $+2mv_x$ to the wall.

**Step 2 — how many bounce in time $\Delta t$.** A molecule with $x$-speed $v_x$ reaches the wall only if it lies within a slab of thickness $v_x\Delta t$, i.e. inside volume $A v_x \Delta t$. Half of those move toward the wall. So the count is $\tfrac12 n_{\text{density}} A v_x \Delta t$.

**Step 3 — total momentum, then force, then pressure.**
$$Q = (2 m v_x)\left(\tfrac12 n_{\text{density}} A v_x \Delta t\right) \;\Longrightarrow\; P = \frac{Q}{A\,\Delta t} = n_{\text{density}}\, m\, v_x^2.$$

Molecules don't all share one $v_x$, so replace $v_x^2$ by its average $\overline{v_x^2}$. **Isotropy** says $\overline{v_x^2}=\overline{v_y^2}=\overline{v_z^2}$, and since $v^2 = v_x^2+v_y^2+v_z^2$,
$$\overline{v_x^2} = \tfrac13\,\overline{v^2}.$$

The master result:

$$\boxed{\,P = \tfrac13\, n_{\text{density}}\, m\, \overline{v^2} = \tfrac13\,\frac{M}{V}\,\overline{v^2}\,}$$

where $M = N m$ is the total gas mass and $\overline{v^2}$ is the **mean-square speed**. Pressure is literally a third of the momentum-flux density of the molecular crowd.

### Temperature is average kinetic energy

Multiply by $V$: $\;PV = \tfrac13 N m\,\overline{v^2} = \tfrac23 N\left(\tfrac12 m\,\overline{v^2}\right)$. Compare with $PV = N k_B T$:

$$\boxed{\,\tfrac12 m\,\overline{v^2} = \tfrac32 k_B T\,}$$

This is the soul of the chapter. **The average translational kinetic energy of a molecule depends *only* on temperature** — not on pressure, not on volume, not on *which* gas it is. A helium atom and a heavy chlorine molecule at the same $T$ carry the same average KE. Temperature *is* molecular jiggle, measured in energy.

It immediately delivers the **gas laws**:
- Fix $n,T$: $\overline{v^2}$ fixed, so $P \propto 1/V$ — **Boyle**.
- Fix $n,P$: $V\propto T$ — **Charles**.
- Equal $V,P,T$ force equal $N$ — **Avogadro**.

### The three speeds (this is the JEE favourite)

From $\tfrac12 m\overline{v^2} = \tfrac32 k_B T$, the **root-mean-square speed**:

$$v_{\text{rms}} = \sqrt{\overline{v^2}} = \sqrt{\frac{3k_B T}{m}} = \sqrt{\frac{3RT}{M_0}} = \sqrt{\frac{3P}{\rho}}.$$

(All three forms are the same thing — use whichever data you're handed.) But $v_{\text{rms}}$ is not the only "average" speed. Molecular speeds follow the **Maxwell–Boltzmann distribution** $f(v)$, a lopsided bell curve that is zero at $v=0$, rises, peaks, then has a long high-speed tail. From it come two more landmark speeds:

- **Average (mean) speed:** $\displaystyle \overline{v} = \sqrt{\frac{8k_B T}{\pi m}} = \sqrt{\frac{8RT}{\pi M_0}}.$
- **Most probable speed** (the peak of $f(v)$, the single commonest speed): $\displaystyle v_{\text{mp}} = \sqrt{\frac{2k_B T}{m}} = \sqrt{\frac{2RT}{M_0}}.$

Their ratio is fixed and worth memorising — they line up smallest to largest:

$$v_{\text{mp}} : \overline{v} : v_{\text{rms}} \;=\; \sqrt{2} : \sqrt{\tfrac{8}{\pi}} : \sqrt{3} \;\approx\; 1.41 : 1.60 : 1.73.$$

So $v_{\text{mp}} < \overline{v} < v_{\text{rms}}$ always. Every one of these scales as $\sqrt{T/M_0}$: heat the gas and speeds rise as $\sqrt{T}$; pick a lighter gas and speeds rise as $1/\sqrt{M_0}$. That last fact is why hydrogen leaks fastest and why light molecules escape a planet's gravity.

> **Graham's law of diffusion/effusion** falls right out: rate $\propto \overline{v} \propto 1/\sqrt{M_0}$, so $\dfrac{r_1}{r_2} = \sqrt{\dfrac{M_2}{M_1}}$. This same square-root sieving is how $^{235}\text{U}$ is enriched. You'll meet the chemistry version in [[chem-02-states-of-matter]].

### Internal energy and the bridge to thermodynamics

For an ideal gas the molecules feel no mutual force, so there's no potential energy stored between them — the **internal energy is purely kinetic**:

$$E = N\cdot\tfrac12 m\,\overline{v^2} = \tfrac32 N k_B T = \tfrac32 nRT \quad(\text{monatomic, translational only}),$$

and equivalently $PV = \tfrac23 E$. The crucial takeaway for [[phy-11-thermodynamics]]: **$U$ of an ideal gas depends on $T$ alone**, not on $P$ or $V$. That is exactly why an isothermal process has $\Delta U = 0$ and why free expansion doesn't change the temperature of an ideal gas.

### Work done in compressing a gas

When you push a piston in and squeeze a gas, you do work *on* it. Think of the gas pressing back on the piston with force $F = PA$ (pressure times piston area). Move the piston a tiny distance $dx$ inward and you push against that force, so the work done *by* the gas is $dW = F\,dx = PA\,dx = P\,dV$ (since $A\,dx$ is the small volume change $dV$). Adding up over the whole squeeze,

$$W_{\text{by gas}} = \int_{V_1}^{V_2} P\, dV .$$

On **compression** $V$ shrinks, so $dV < 0$ and $W_{\text{by gas}}$ is negative — meaning the *surroundings* do positive work on the gas (you sweat, the gas gets the energy). The work you must supply is $W_{\text{on gas}} = -W_{\text{by gas}}$.

The integral depends on *how* you compress, because $P$ can vary with $V$:

- **Isothermal** (slow, temperature held fixed): $P = nRT/V$, so
$$W_{\text{by gas}} = \int_{V_1}^{V_2}\frac{nRT}{V}\,dV = nRT\ln\!\frac{V_2}{V_1}.$$
Compress to a smaller $V_2$ and the log is negative — work goes *into* the gas, and since $\Delta U = 0$ here, an equal amount of heat must leave to keep $T$ steady.
- **Isobaric** (pressure held fixed): $P$ comes out of the integral, $W_{\text{by gas}} = P(V_2 - V_1)$.
- **Adiabatic** (no heat exchanged): no heat in or out, so by the first law the compression work all becomes internal energy — the gas heats up (this is why a bike pump's nozzle gets warm). Here $PV^\gamma = \text{const}$ and $W_{\text{by gas}} = \dfrac{P_1V_1 - P_2V_2}{\gamma - 1}$.

The full machinery of these processes lives in [[phy-11-thermodynamics]]; the point here is just that the same $P,V$ of kinetic theory set the work, and "$W = \int P\,dV$" is the area under the curve on a $P$–$V$ graph.

### Law of equipartition of energy

A molecule isn't always just a point that translates — it can also rotate and vibrate. A **degree of freedom** is each independent way it can hold energy, counted as each **squared term** in its energy expression. The equipartition theorem (Maxwell) says:

> In thermal equilibrium at temperature $T$, every quadratic (squared) term in the energy gets, on average, $\tfrac12 k_B T$.

Counting modes:
- **Translation:** always $3$ ($\tfrac12 m v_x^2$, $\tfrac12 m v_y^2$, $\tfrac12 m v_z^2$) $\to 3\times\tfrac12 k_B T$.
- **Rotation:** a *linear/diatomic* molecule has $2$ rotational DOF (it can't store energy spinning about its own axis — too small a moment of inertia, a quantum effect). A *non-linear polyatomic* molecule has $3$.
- **Vibration:** each vibrational mode has **two** squared terms (kinetic $\tfrac12 m\dot y^2$ *and* potential $\tfrac12 k y^2$), so it contributes $2\times\tfrac12 k_B T = k_B T$ — like the springs of [[phy-13-shm]].

So total energy per molecule $= \tfrac{f}{2}k_B T$, where $f$ counts translational + rotational + (twice) vibrational squared terms.

### Specific heats — equipartition's killer application

Internal energy of one mole: $U = \tfrac{f}{2}RT$. Then $C_V = \dfrac{dU}{dT} = \dfrac{f}{2}R$, and since for *any* ideal gas **Mayer's relation** $C_P - C_V = R$ holds,

$$C_V = \tfrac{f}{2}R,\qquad C_P = \left(\tfrac{f}{2}+1\right)R,\qquad \gamma = \frac{C_P}{C_V} = 1 + \frac{2}{f}.$$

| Gas type | $f$ (no vib.) | $C_V$ | $C_P$ | $\gamma$ |
|---|---|---|---|---|
| Monatomic (He, Ar) | $3$ | $\tfrac32 R$ | $\tfrac52 R$ | $\tfrac53 \approx 1.67$ |
| Diatomic, rigid ($\text{O}_2,\text{N}_2$) | $5$ | $\tfrac52 R$ | $\tfrac72 R$ | $\tfrac75 = 1.40$ |
| Diatomic + vibration | $7$ | $\tfrac72 R$ | $\tfrac92 R$ | $\tfrac97 \approx 1.29$ |
| Non-linear polyatomic | $6$ | $3R$ | $4R$ | $\tfrac43 \approx 1.33$ |

The agreement with experiment at ordinary temperatures is excellent — a real triumph for the molecular picture. (At very low $T$ rotational and vibrational modes "freeze out" quantum-mechanically and $C_V$ drops, but that's beyond ideal classical theory.) For a **mixture** of $n_1$ moles of gas 1 and $n_2$ of gas 2, the molar $C_V$ is the mole-weighted average $C_V^{\text{mix}} = \dfrac{n_1 C_{V1} + n_2 C_{V2}}{n_1 + n_2}$.

> **Dulong–Petit / solids.** Each atom in a solid vibrates in 3D — 3 vibrational modes, each $k_B T$ — so $U = 3RT$ per mole and $C \approx 3R \approx 25\ \text{J mol}^{-1}\text{K}^{-1}$. The same equipartition idea, now for [[phy-08-elasticity]]-style lattices.

### Dalton's law of partial pressures

For a mixture of non-reacting ideal gases sharing volume $V$ and temperature $T$, each gas exerts the pressure it *would* alone — its **partial pressure** $P_i = n_i RT/V$. Because the molecules don't interact, the wall just feels the sum:

$$P_{\text{total}} = P_1 + P_2 + \cdots = (n_1 + n_2 + \cdots)\frac{RT}{V}.$$

Kinetic theory gives it for free: at common $T$ all species have the same average KE, and pressures from independent crowds simply add.

### Mean free path — why a kitchen-gas leak takes minutes

Molecules fly at $\sim 500\ \text{m/s}$, yet perfume crosses a room slowly. Reason: a molecule barely travels before colliding. Model molecules as spheres of diameter $d$. A target molecule sweeps a "collision cylinder" of radius $d$; in time $\Delta t$ it sweeps volume $\pi d^2 \langle v\rangle \Delta t$ and hits any molecule whose centre lies inside. With number density $n_{\text{density}}$, the collision rate is $n_{\text{density}}\pi d^2 \langle v\rangle$. The **mean free path** (average distance between collisions) is

$$l = \frac{\langle v\rangle}{\text{collision rate}} = \frac{1}{\sqrt{2}\,\pi d^2 n_{\text{density}}}.$$

The $\sqrt2$ comes from a careful treatment using the *relative* speed between molecules (both move, not just one). Using $n_{\text{density}} = P/k_B T$,

$$l = \frac{k_B T}{\sqrt{2}\,\pi d^2 P}.$$

So $l$ **rises with $T$, falls with $P$ and with molecular size**. At STP, air's $l \approx 10^{-7}\ \text{m}$ — about $1500$ molecular diameters, $100\times$ the intermolecular spacing. In a high vacuum $n_{\text{density}}$ is tiny and $l$ can exceed the tube length. The **collision frequency** is $\nu = \langle v\rangle / l$ and the **mean time between collisions** $\tau = l/\langle v\rangle = 1/(\sqrt2\,\pi d^2 n_{\text{density}}\langle v\rangle)$.

### Real gases — the van der Waals correction

Real molecules *do* have size and *do* attract. Van der Waals patches the ideal law with two terms:

$$\left(P + \frac{a n^2}{V^2}\right)(V - nb) = nRT.$$

- $nb$ subtracts the **excluded volume** — molecules aren't points, so the free space is less than $V$.
- $\dfrac{an^2}{V^2}$ adds back a **pressure deficit** — molecules near the wall are pulled inward by their neighbours' attraction, so the measured pressure is *lower* than ideal. Big $a$ = strong attraction (easy to liquefy).

Real gases obey the ideal law best at **high $T$** (KE swamps attraction, killing the $a$ term) and **low $P$** (large $V$ makes both correction terms negligible). This is the bridge to [[chem-02-states-of-matter]], where $a$ and $b$, critical constants, and the Boyle temperature are explored further.

## Worked examples

**Example 1 — rms speed and a temperature match.** At what temperature does argon ($M_0 = 39.9\ \text{g/mol}$) have the same $v_{\text{rms}}$ as helium ($M_0 = 4.0\ \text{g/mol}$) at $-20^\circ\text{C}$?

Equal $v_{\text{rms}}$ means equal $\tfrac{3RT}{M_0}$, i.e. $\dfrac{T_{\text{Ar}}}{M_{\text{Ar}}} = \dfrac{T_{\text{He}}}{M_{\text{He}}}$. With $T_{\text{He}} = 253\ \text{K}$,
$$T_{\text{Ar}} = T_{\text{He}}\,\frac{M_{\text{Ar}}}{M_{\text{He}}} = 253\times\frac{39.9}{4.0} \approx 2.52\times10^3\ \text{K}.$$
A heavy gas needs a far higher temperature to move as fast — speeds track $\sqrt{T/M_0}$.

**Example 2 — heat at constant volume, monatomic.** A rigid $44.8\ \text{L}$ cylinder holds helium at STP. How much heat raises its temperature by $15.0\ \text{K}$? ($R = 8.31$.)

At STP one mole occupies $22.4\ \text{L}$, so $n = 2\ \text{mol}$. Helium is monatomic: $C_V = \tfrac32 R$. Volume fixed, so $\Delta Q = n C_V \Delta T$:
$$\Delta Q = 2\times\tfrac32(8.31)\times15.0 = 45\times8.31 \approx 374\ \text{J}.$$

**Example 3 — mixture, finding $\gamma$.** $2$ mol of helium (monatomic) are mixed with $4$ mol of oxygen (rigid diatomic). Find $\gamma$ of the mixture.

Use mole-weighted $C_V$ and $C_P$. Helium: $C_V = \tfrac32 R$; oxygen: $C_V = \tfrac52 R$.
$$C_V^{\text{mix}} = \frac{2(\tfrac32 R) + 4(\tfrac52 R)}{2+4} = \frac{3R + 10R}{6} = \frac{13R}{6}.$$
Then $C_P^{\text{mix}} = C_V^{\text{mix}} + R = \dfrac{13R}{6} + R = \dfrac{19R}{6}$, so
$$\gamma = \frac{C_P^{\text{mix}}}{C_V^{\text{mix}}} = \frac{19R/6}{13R/6} = \frac{19}{13} \approx 1.46.$$

**Example 4 — mean free path scaling.** Nitrogen at $2.0\ \text{atm}$, $290\ \text{K}$, molecular radius $1.0\ \text{Å}$ (so $d = 2.0\times10^{-10}\ \text{m}$). Estimate $l$.

First the number density: $n_{\text{density}} = \dfrac{P}{k_B T} = \dfrac{2.0\times1.01\times10^5}{1.38\times10^{-23}\times290} \approx 5.0\times10^{25}\ \text{m}^{-3}.$ Then
$$l = \frac{1}{\sqrt2\,\pi d^2 n_{\text{density}}} = \frac{1}{1.414\times3.14\times(2.0\times10^{-10})^2\times5.0\times10^{25}} \approx 1.1\times10^{-7}\ \text{m}.$$
Double the pressure and $l$ halves; molecules collide twice as often — exactly why a denser gas diffuses more slowly.

## Common traps

- **Forgetting kelvin.** Every speed, energy and gas-law formula needs $T$ in kelvin. Plugging in $^\circ$C is the single most common silent error.
- **$\overline{v^2} \neq (\overline{v})^2$.** The mean of the squares is not the square of the mean — that's the whole reason $v_{\text{rms}} \neq \overline{v}$. Never write $v_{\text{rms}} = \overline{v}$.
- **Mixing up the three speeds.** Order is fixed: $v_{\text{mp}} < \overline{v} < v_{\text{rms}}$ ($\sqrt2 : \sqrt{8/\pi} : \sqrt3$). Diffusion/effusion uses $\overline{v}$; kinetic energy uses $v_{\text{rms}}$.
- **Average KE depends only on $T$.** At equal temperature *all* gases (mono, di, poly; light or heavy) have the same average translational KE $\tfrac32 k_B T$. Heavier ones just move slower. Don't let mass fool you into changing the energy.
- **Counting vibration as one DOF.** A vibrational mode contributes $k_B T$ (two squared terms), not $\tfrac12 k_B T$. Miscounting wrecks $C_V$ and $\gamma$.
- **Using $M$ in grams vs. kilograms.** In $v_{\text{rms}} = \sqrt{3RT/M_0}$ with SI $R$, the molar mass $M_0$ must be in $\text{kg/mol}$ (e.g. oxygen is $0.032$, not $32$).
- **$C_P - C_V = R$ is per mole.** It's the *molar* relation for an ideal gas, independent of atomicity. Don't apply it to specific (per-kg) heats without converting.
- **Mean free path uses number density, not mass density.** And don't drop the $\sqrt2$ — the careless $l = 1/(\pi d^2 n)$ is off by $1.41$.

## Checkpoints

<details class="check"><summary>Two gases, $\text{H}_2$ and $\text{O}_2$, are at the same temperature. Which has the larger average kinetic energy per molecule, and which has the larger $v_{\text{rms}}$?</summary>

Same temperature $\Rightarrow$ **same** average KE per molecule ($\tfrac32 k_B T$, mass-independent). But $v_{\text{rms}}=\sqrt{3k_B T/m}$, so the lighter $\text{H}_2$ (mass $\approx 2$ vs $32$) has the larger rms speed — by a factor $\sqrt{32/2}=4$.

</details>

<details class="check"><summary>A diatomic gas is heated until its molecules begin to vibrate. Does $\gamma = C_P/C_V$ increase or decrease?</summary>

It **decreases**, from $7/5 = 1.40$ toward $9/7 \approx 1.29$. Vibration adds degrees of freedom ($f$ rises $5\to7$), and $\gamma = 1 + 2/f$ falls as $f$ grows.

</details>

<details class="check"><summary>A gas is compressed isothermally to half its volume. By what factor does the mean free path change?</summary>

Halving $V$ at fixed $T$ doubles the number density $n_{\text{density}}$, and $l = 1/(\sqrt2\,\pi d^2 n_{\text{density}}) \propto 1/n_{\text{density}}$, so $l$ **halves**. (Speeds are unchanged since $T$ is fixed; the molecules just collide twice as often.)

</details>

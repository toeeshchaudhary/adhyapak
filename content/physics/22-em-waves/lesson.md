# Electromagnetic Waves

> The light from your screen, the Wi-Fi carrying this lesson, the warmth of the sun, the X-ray of a broken bone — all of it is the *same thing*: ripples of electric and magnetic field that regenerate each other and sprint through empty space at $3\times10^8\ \text{m/s}$. Maxwell predicted them on paper before anyone had ever seen one.

**Prerequisites:** [[phy-21-ac]]

## The big idea

You already know two halves of a beautiful symmetry. From [[phy-20-emi]]: a **changing magnetic field creates an electric field** (Faraday). The other half, which Maxwell *discovered by fixing a logical hole*, is the mirror image: a **changing electric field creates a magnetic field**.

Now imagine an electric charge jiggling back and forth. Its wiggling makes a changing electric field nearby. That changing $\vec{E}$ births a changing magnetic field. That changing $\vec{B}$ births a changing $\vec{E}$ a little further out. That one births another $\vec{B}$... and the pattern marches outward, each field feeding the next, **needing no wires, no medium, nothing at all** — a self-sustaining disturbance running through pure vacuum. That is an **electromagnetic (EM) wave**.

When Maxwell computed how fast this pattern travels, the number came out as $1/\sqrt{\mu_0\varepsilon_0} = 3\times10^8\ \text{m/s}$ — exactly the measured speed of light. The conclusion was electrifying: **light *is* an electromagnetic wave.** Radio, microwaves, infrared, visible light, UV, X-rays, gamma rays — one family, differing only in wavelength.

## Build-up

### The crack in Ampère's law: displacement current

In [[phy-18-moving-charges-magnetism]] you met Ampère's circuital law: the magnetic field around a loop is set by the current threading any surface bounded by that loop.

$$\oint \vec{B}\cdot d\vec{l} = \mu_0\, i$$

The phrase "**any surface**" is the catch. Picture a **charging capacitor**. Take a flat circular loop around the wire feeding one plate. Stretch *two* surfaces on the same loop:

- A **flat disc** cutting the wire — current $i$ pierces it, so the law gives $\oint\vec{B}\cdot d\vec{l}=\mu_0 i$.
- A **bag-shaped surface** that bulges out to pass *between* the capacitor plates — **no charge crosses the gap**, so $i=0$ through it, giving $\oint\vec{B}\cdot d\vec{l}=0$.

Same loop, two answers. A contradiction. Maxwell saw what was missing: between the plates there is no current, but the **electric field is growing** as charge piles up. He proposed an extra source-term, the **displacement current** $i_d$.

The electric flux between the plates of area $A$ holding charge $Q$ is $\Phi_E = EA = \dfrac{Q}{\varepsilon_0}$. As $Q$ grows,

$$i_d = \varepsilon_0\frac{d\Phi_E}{dt} = \varepsilon_0\frac{d}{dt}\!\left(\frac{Q}{\varepsilon_0}\right)=\frac{dQ}{dt}=i.$$

Beautiful — the displacement current between the plates **exactly equals** the conduction current in the wire, so the circuit's current is continuous. The corrected law, the **Ampère–Maxwell law**, is

$$\boxed{\;\oint \vec{B}\cdot d\vec{l} = \mu_0\left(i_c + \varepsilon_0\frac{d\Phi_E}{dt}\right)\;}$$

Note $i_d$ is **not** a flow of charge — it is a changing electric field acting as a source of $\vec{B}$. (The name "displacement current" is historical and a bit misleading: nothing is physically displaced; think of it simply as "the changing electric field does the same job a current would.") Inside the charging capacitor $i_c=0,\ i_d=i$; outside, $i_c=i,\ i_d=0$.

> **Field between the plates.** Treating $i_d$ as a uniform "current" of density $J_d=i_d/A$ spread over the plate area, the $\vec{B}$ at radius $r$ from the axis (inside the gap, $r<R$) is, by symmetry,
> $$B = \frac{\mu_0 i_d\, r}{2\pi R^2}\quad(r<R),\qquad B=\frac{\mu_0 i_d}{2\pi r}\quad(r>R).$$
> This is the favourite JEE numerical from this section.

### Maxwell's equations — the whole of classical EM on one card

Maxwell's four equations are the complete grammar of electricity, magnetism and light:

$$\oint \vec{E}\cdot d\vec{A} = \frac{Q_{\text{enc}}}{\varepsilon_0}\quad\text{(Gauss, electricity — from [[phy-15-electrostatics]])}$$
$$\oint \vec{B}\cdot d\vec{A} = 0\quad\text{(Gauss, magnetism — no magnetic monopoles)}$$
$$\oint \vec{E}\cdot d\vec{l} = -\frac{d\Phi_B}{dt}\quad\text{(Faraday — from [[phy-20-emi]])}$$
$$\oint \vec{B}\cdot d\vec{l} = \mu_0 i_c + \mu_0\varepsilon_0\frac{d\Phi_E}{dt}\quad\text{(Ampère–Maxwell)}$$

The first equation says electric field lines start and end on charges; the second says magnetic field lines never end. The last two say each changing field makes the other — the engine of the wave.

### Who makes EM waves

Stationary charges make only static $\vec{E}$. Charges in **steady** motion make only static $\vec{B}$. It takes an **accelerating charge** to radiate. The cleanest source is a charge **oscillating** at frequency $\nu$ — it radiates an EM wave of *the same frequency* $\nu$. An oscillating **electric dipole** (e.g. an antenna with charge sloshing up and down) is the basic emitter. This is why we cannot make visible light with a circuit: visible $\nu\sim6\times10^{14}\ \text{Hz}$, but electronics top out near $\sim10^{11}\ \text{Hz}$. Hertz first made and detected EM waves in 1887 — in the radio band, where the frequencies were reachable.

### The shape of a plane EM wave

For a wave travelling along $+z$, the fields are sinusoidal in space and time (this is the same travelling-wave form you met in [[phy-14-waves]]):

$$E_x = E_0\sin(kz-\omega t),\qquad B_y = B_0\sin(kz-\omega t)$$

Read off the geometry — three facts that decide most conceptual questions:

1. **Transverse.** Both $\vec{E}$ and $\vec{B}$ are perpendicular to the propagation direction $\hat{z}$.
2. **Mutually perpendicular.** $\vec{E}\perp\vec{B}$ (here $\vec{E}$ along $x$, $\vec{B}$ along $y$).
3. **In phase.** $\vec{E}$ and $\vec{B}$ peak together, vanish together (note: NOT a $90^\circ$ phase lag).

The direction of travel is set by the cross product: **$\vec{E}\times\vec{B}$ points along propagation.** With $\hat{x}\times\hat{y}=\hat{z}$, the wave goes $+z$. This single rule fixes wave direction in every problem.

Here $k=\dfrac{2\pi}{\lambda}$ is the wave number, $\omega=2\pi\nu$ the angular frequency, and the speed is $v=\dfrac{\omega}{k}=\nu\lambda$.

### Speed, and the $E$–$B$ ratio

Plugging these field forms into Maxwell's equations forces two relations. First, the speed in vacuum:

$$\boxed{\,c=\frac{1}{\sqrt{\mu_0\varepsilon_0}}\approx 3\times10^8\ \text{m/s}\,}$$

with $\mu_0=4\pi\times10^{-7}\ \text{T·m/A}$ and $\varepsilon_0=8.85\times10^{-12}\ \text{C}^2/\text{N·m}^2$. Second, the field amplitudes are locked together:

$$\boxed{\;\frac{E_0}{B_0}=\frac{E}{B}=c\;}$$

So $\vec{B}$ is tiny compared to $\vec{E}$ (by a factor of $c$) — which is why we mostly notice light's electric field. In a **material medium** of permittivity $\varepsilon$ and permeability $\mu$,

$$v=\frac{1}{\sqrt{\mu\varepsilon}}=\frac{c}{n},\qquad n=\sqrt{\frac{\mu\varepsilon}{\mu_0\varepsilon_0}}=\sqrt{\mu_r\varepsilon_r}.$$

That $n$ is the **refractive index** you'll use throughout [[phy-23-ray-optics]] and [[phy-24-wave-optics]]. For most optical media $\mu_r\approx1$, so $n\approx\sqrt{\varepsilon_r}$.

### Energy carried by the wave

An EM wave carries energy in both fields. The energy densities (from [[phy-16-capacitance]] and [[phy-20-emi]]) are

$$u_E=\frac{1}{2}\varepsilon_0 E^2,\qquad u_B=\frac{B^2}{2\mu_0}.$$

Because $E=cB$ and $c=1/\sqrt{\mu_0\varepsilon_0}$, these are **always equal** — the wave shares its energy fifty-fifty:

$$u_E=u_B,\qquad u=u_E+u_B=\varepsilon_0 E^2=\frac{B^2}{\mu_0}.$$

Since $E$ oscillates, average over a cycle using $\langle\sin^2\rangle=\tfrac12$:

$$\langle u\rangle = \frac{1}{2}\varepsilon_0 E_0^2=\frac{B_0^2}{2\mu_0}.$$

### Intensity, momentum and radiation pressure

**Intensity** $I$ is the average power crossing unit area (perpendicular to travel). Energy in a column of length $c\,\Delta t$ and area $A$ is $\langle u\rangle\,A c\,\Delta t$, so

$$\boxed{\;I=\langle u\rangle\, c=\frac{1}{2}\varepsilon_0 E_0^2\, c=\frac{1}{2}c\,\frac{B_0^2}{\mu_0}\;}$$

In terms of rms fields, $I=\varepsilon_0 E_{\text{rms}}^2 c$. For a point source radiating power $P$ uniformly, $I=\dfrac{P}{4\pi r^2}$, which (combined with the boxed formula) lets you back out $E_0$ at any distance.

EM waves also carry **momentum**. Energy $U$ delivered carries momentum $p=U/c$. Hence light exerts a **radiation pressure**:

- Fully **absorbed**: $p_{\text{rad}}=\dfrac{I}{c}$ (force per area $=$ momentum delivered per area per time).
- Fully **reflected**: $p_{\text{rad}}=\dfrac{2I}{c}$ (momentum reverses, so twice the kick).

This is why comet tails point away from the sun and why solar sails work.

### The electromagnetic spectrum

All EM waves travel at $c$ in vacuum; they differ only in $\nu$ (and so $\lambda=c/\nu$, and photon energy $E=h\nu$). In order of **increasing frequency / decreasing wavelength**:

| Band | Wavelength | Produced by | Used for |
|---|---|---|---|
| **Radio** | $>0.1\ \text{m}$ | accelerating electrons in aerials | radio, TV, mobile (AM/FM, UHF) |
| **Microwave** | $0.1\ \text{m}$–$1\ \text{mm}$ | klystrons, magnetrons, Gunn diodes | radar, ovens (resonance of water), satellite |
| **Infrared** | $1\ \text{mm}$–$700\ \text{nm}$ | hot bodies, molecular vibration | heating, night vision, remote controls, greenhouse effect |
| **Visible** | $700$–$400\ \text{nm}$ | electron transitions in atoms | human sight (VIBGYOR; red longest, violet shortest) |
| **Ultraviolet** | $400$–$1\ \text{nm}$ | very hot bodies, the sun, UV lamps | LASIK, water sterilisation; ozone absorbs it |
| **X-rays** | $1\ \text{nm}$–$10^{-3}\ \text{nm}$ | electrons hitting metal targets | imaging, cancer therapy |
| **Gamma rays** | $<10^{-3}\ \text{nm}$ | nuclear reactions, radioactive decay (see [[phy-27-nuclei]]) | killing cancer cells, sterilisation |

Mnemonic for increasing frequency: **R**adio **M**icrowave **I**nfrared **V**isible **U**ltraviolet **X**-ray **G**amma. Higher frequency $\Rightarrow$ higher photon energy $\Rightarrow$ more penetrating/damaging.

## Worked examples

**Example 1 — $E$ from $B$, with direction.** A plane EM wave of frequency $25\ \text{MHz}$ travels along $+x$ in vacuum. At a point, $\vec{E}=6.3\,\hat{j}\ \text{V/m}$. Find $\vec{B}$.

Magnitude: $B_0=\dfrac{E_0}{c}=\dfrac{6.3}{3\times10^8}=2.1\times10^{-8}\ \text{T}$.

Direction: $\vec{E}\times\vec{B}$ must point along propagation $\hat{i}$. With $\vec{E}\parallel\hat{j}$, we need $\hat{j}\times\hat{B}=\hat{i}$, and since $\hat{j}\times\hat{k}=\hat{i}$, $\vec{B}\parallel\hat{k}$.

$$\vec{B}=2.1\times10^{-8}\,\hat{k}\ \text{T}.$$

**Example 2 — reading a wave equation.** The magnetic field of an EM wave is $B_y=2\times10^{-7}\sin(0.5\times10^3\,x+1.5\times10^{11}\,t)\ \text{T}$. Find $\lambda$, $\nu$, and write $\vec{E}$.

Compare with $B_0\sin(kx+\omega t)$: $k=0.5\times10^3\ \text{m}^{-1}$, $\omega=1.5\times10^{11}\ \text{rad/s}$.

$$\lambda=\frac{2\pi}{k}=\frac{2\pi}{500}=1.26\times10^{-2}\ \text{m}=1.26\ \text{cm},\qquad \nu=\frac{\omega}{2\pi}=\frac{1.5\times10^{11}}{2\pi}=23.9\ \text{GHz}.$$

The $+x$ sign with $+t$ means the wave travels along $-x$. Amplitude $E_0=B_0 c=2\times10^{-7}\times3\times10^8=60\ \text{V/m}$. With $\vec{B}\parallel\hat{j}$ and travel along $-\hat{i}$, $\vec{E}\times\vec{B}\parallel-\hat{i}$ forces $\vec{E}\parallel\hat{k}$:

$$E_z=60\sin(0.5\times10^3\,x+1.5\times10^{11}\,t)\ \text{V/m}.$$

**Example 3 — displacement current in a capacitor.** A parallel-plate capacitor with circular plates of radius $R=6.0\ \text{cm}$ and capacitance $C=100\ \text{pF}$ is connected to a $230\ \text{V}$ ac supply at $\omega=300\ \text{rad/s}$. (a) rms conduction current? (b) Amplitude of $\vec{B}$ at $r=3.0\ \text{cm}$ from the axis, between the plates?

(a) Capacitive reactance $X_C=\dfrac{1}{\omega C}=\dfrac{1}{300\times100\times10^{-12}}=3.33\times10^7\ \Omega$ (see [[phy-21-ac]]).
$$I_{\text{rms}}=\frac{V_{\text{rms}}}{X_C}=\frac{230}{3.33\times10^7}=6.9\times10^{-6}\ \text{A}=6.9\ \mu\text{A}.$$

(b) The displacement current equals the conduction current, $i_d=i_c$. Using $B=\dfrac{\mu_0 i_d\, r}{2\pi R^2}$ with peak current $i_0=\sqrt2\,I_{\text{rms}}$:
$$B_0=\frac{\mu_0\, i_0\, r}{2\pi R^2}=\frac{(4\pi\times10^{-7})(\sqrt2\times6.9\times10^{-6})(0.03)}{2\pi(0.06)^2}\approx1.63\times10^{-11}\ \text{T}.$$

**Example 4 — intensity and radiation pressure.** Sunlight reaches Earth's surface with intensity $I=1.0\ \text{kW/m}^2$. Find (a) the peak electric field $E_0$, (b) the peak magnetic field $B_0$, (c) the radiation pressure on a perfectly absorbing black surface.

(a) From $I=\tfrac12\varepsilon_0 E_0^2 c$:
$$E_0=\sqrt{\frac{2I}{\varepsilon_0 c}}=\sqrt{\frac{2(1000)}{(8.85\times10^{-12})(3\times10^8)}}\approx 868\ \text{V/m}.$$

(b) $B_0=\dfrac{E_0}{c}=\dfrac{868}{3\times10^8}\approx2.9\times10^{-6}\ \text{T}$.

(c) Absorbing: $p_{\text{rad}}=\dfrac{I}{c}=\dfrac{1000}{3\times10^8}\approx3.3\times10^{-6}\ \text{Pa}$. (A mirror would feel twice this.)

## Common traps

- **$\vec{E}$ and $\vec{B}$ are in phase**, not $90^\circ$ out of phase. They peak and vanish together. (A common false analogy to LC oscillations.)
- **Displacement current is not moving charge.** It is $\varepsilon_0\,d\Phi_E/dt$ — a changing electric field acting *as if* it were a current source for $\vec{B}$.
- **Direction by $\vec{E}\times\vec{B}$, always.** Don't guess. $\vec{E}\times\vec{B}$ gives the propagation direction; never $\vec{B}\times\vec{E}$.
- **$B_0=E_0/c$, so $B_0\ll E_0$ numerically** — but their *energy densities are equal*. Small $B$ does not mean small magnetic energy.
- **Intensity uses amplitudes with a factor $\tfrac12$** (or rms with no $\tfrac12$): $I=\tfrac12\varepsilon_0 E_0^2 c=\varepsilon_0 E_{\text{rms}}^2 c$. Mixing the two is the classic factor-of-2 error.
- **Reflecting surface gets *twice* the radiation pressure of an absorbing one** ($2I/c$ vs $I/c$), because momentum reverses.
- **Spectrum order:** all travel at $c$ in vacuum; do not say higher frequency travels faster. Higher $\nu\Rightarrow$ shorter $\lambda\Rightarrow$ higher photon energy $h\nu$.
- **Wave-direction sign:** $\sin(kz-\omega t)$ moves along $+z$; $\sin(kz+\omega t)$ moves along $-z$. Check the relative sign of the $z$ and $t$ terms.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — An EM wave travels along $+z$ with its electric field pointing along $+x$ at some instant. Which way does $\vec{B}$ point at that instant?</summary>

Along $+y$. Propagation is $\vec{E}\times\vec{B}$, so we need $\hat{x}\times\hat{B}=\hat{z}$; since $\hat{x}\times\hat{y}=\hat{z}$, $\vec{B}$ is along $+\hat{y}$. The fields are also in phase, so $\vec{B}$ peaks exactly when $\vec{E}$ does.

</details>

<details class="check"><summary>Checkpoint 2 — In a charging capacitor, what is the conduction current and the displacement current (i) in the connecting wire, (ii) in the gap between the plates?</summary>

In the wire: $i_c=i$, $i_d=0$. In the gap: $i_c=0$, $i_d=i$. The displacement current in the gap exactly equals the conduction current in the wire, keeping the total current continuous — that is the whole point of Maxwell's correction.

</details>

<details class="check"><summary>Checkpoint 3 — The peak electric field of an EM wave doubles. By what factor do (a) the intensity and (b) the peak magnetic field change?</summary>

(a) Intensity $\times4$: $I=\tfrac12\varepsilon_0 E_0^2 c\propto E_0^2$, and $2^2=4$. (b) $B_0$ doubles: $B_0=E_0/c\propto E_0$. The $E$–$B$ ratio is fixed at $c$, so they scale together linearly while energy/intensity scale as the square.

</details>

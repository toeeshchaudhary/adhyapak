# Magnetism & Matter

> Snap a bar magnet in half and you don't get a lone north pole and a lone south pole — you get *two* complete magnets, each with both poles. That stubborn fact (no magnetic monopoles) is the deep secret of this whole chapter, and it's why a compass needle has guided sailors across oceans for a thousand years.

**Prerequisites:** [[phy-18-moving-charges-magnetism]]

## The big idea

In [[phy-18-moving-charges-magnetism]] you learned the *cause* of magnetism: **moving charges** (currents) make magnetic fields, and magnetic fields push on moving charges. That chapter was about wires and loops. This chapter zooms out and asks two new questions:

1. **What is a magnet, really?** A bar magnet, it turns out, is *nothing but* a giant pile of tiny current loops — every electron orbiting and spinning inside it is a microscopic loop. So everything you know about a current loop's magnetic moment carries straight over. A magnet **is** a magnetic dipole, full stop.

2. **Why do different materials respond so differently?** Iron leaps onto a magnet. Aluminium is barely tugged. Copper is gently *pushed away*. Same magnet — wildly different reactions. The answer lives in how the atomic current-loops inside each material line up (or refuse to).

The single thread tying it all together: there is **no such thing as a magnetic charge** (a monopole). Electric field lines start on $+$ charges and end on $-$ charges. Magnetic field lines have nowhere to start or stop, so they **form closed loops**. This is the magnetic twin of Gauss's law — and it's why $\nabla\cdot\vec B = 0$ everywhere in the universe (the symbol $\nabla\cdot\vec B$, read "divergence of $\vec B$", is just a compact way of saying "field lines never spring out of, or vanish into, any point" — there's no source for them to start from).

## Build-up

### The bar magnet is a magnetic dipole

Sprinkle iron filings around a bar magnet and they trace out exactly the same pattern as the **electric field of an electric dipole** you met in [[phy-15-electrostatics]]. Same shape, different field. That's not a coincidence — both are *dipoles*.

A magnet's strength is its **magnetic (dipole) moment** $\vec m$, a vector pointing from S to N pole, with units $\text{A}\,\text{m}^2$. For the equivalent current loop (area $A$, current $I$, $N$ turns) from [[phy-18-moving-charges-magnetism]]:

$$\vec m = NI\vec A$$

This is the bridge: **a bar magnet of moment $\vec m$ behaves identically to a solenoid of the same $\vec m$.** Cut the magnet in two and you've cut the solenoid in two — two shorter solenoids, two weaker magnets, never a lone pole.

### Field of a magnetic dipole — steal it from electrostatics

Because the magnetic dipole and electric dipole obey the *same geometry*, you don't need to re-derive the field. Take the electric-dipole results from [[phy-15-electrostatics]] and apply the dictionary:

$$\frac{1}{4\pi\varepsilon_0} \longrightarrow \frac{\mu_0}{4\pi}, \qquad \vec p \longrightarrow \vec m, \qquad \vec E \longrightarrow \vec B$$

For a **short** dipole at distance $r \gg l$ (where $l$ = pole separation):

$$B_{\text{axial}} = \frac{\mu_0}{4\pi}\frac{2m}{r^3} \qquad\text{(on the axis, points along } \vec m)$$

$$B_{\text{equatorial}} = \frac{\mu_0}{4\pi}\frac{m}{r^3} \qquad\text{(on the perpendicular bisector, points opposite } \vec m)$$

Notice the axial field is **twice** the equatorial field at the same distance — exactly as for the electric dipole. At a general point $(r,\theta)$ from the centre:

$$B = \frac{\mu_0}{4\pi}\frac{m}{r^3}\sqrt{1+3\cos^2\theta}, \qquad \tan\alpha = \tfrac{1}{2}\tan\theta$$

where $\alpha$ is the angle the field makes with the position vector — the same formula family as gravitation's and electrostatics' inverse-cube dipole fields.

### A dipole in a uniform field — torque and energy

Drop a magnet of moment $\vec m$ into a uniform external field $\vec B$. The two poles feel equal-and-opposite forces, so the **net force is zero** — but there's a turning **torque**:

$$\vec\tau = \vec m \times \vec B, \qquad |\vec\tau| = mB\sin\theta$$

where $\theta$ is the angle between $\vec m$ and $\vec B$. This is exactly the torque on a current loop you derived in [[phy-18-moving-charges-magnetism]] — the magnet *is* that loop.

The torque wants to align $\vec m$ with $\vec B$. Storing work against it gives the **potential energy**:

$$U = -\vec m \cdot \vec B = -mB\cos\theta$$

So:
- $\theta = 0^\circ$ ($\vec m \parallel \vec B$): $U = -mB$, **minimum** — stable equilibrium.
- $\theta = 90^\circ$: $U = 0$ (the chosen zero).
- $\theta = 180^\circ$ ($\vec m$ anti-parallel): $U = +mB$, **maximum** — unstable.

Work done by an *external* agent to rotate from $\theta_1$ to $\theta_2$:

$$W = U_2 - U_1 = mB(\cos\theta_1 - \cos\theta_2)$$

> **Why no net force in a *uniform* field but attraction near a real magnet?** A real bar magnet makes a *non-uniform* field. An iron nail develops an induced moment, and the non-uniform field pulls harder on the near pole than it pushes the far pole — net attraction. Uniform field ⇒ pure torque; non-uniform field ⇒ torque **and** force.

### The oscillating magnet — a magnetic pendulum

Displace a freely-suspended magnet by a small angle $\theta$ from alignment and the restoring torque is $\tau = -mB\sin\theta \approx -mB\theta$. That's the signature of **[[phy-13-shm]]**: torque proportional to (minus) displacement. With moment of inertia $I$:

$$I\ddot\theta = -mB\theta \;\Rightarrow\; \omega = \sqrt{\frac{mB}{I}}, \qquad T = 2\pi\sqrt{\frac{I}{mB}}$$

This is a real lab tool: timing the wobble of a magnet of known $I$ lets you **measure** an unknown field $B$ (or, with a known $B$, find $m$). It's the magnetic cousin of the [[phy-06-rotation]] physical pendulum.

### Gauss's law for magnetism — no monopoles

Wrap *any* closed surface around *anything*. Because field lines are closed loops, every line that enters must leave. The net magnetic flux is always zero:

$$\oint_S \vec B \cdot d\vec S = 0$$

Compare with electric Gauss's law from [[phy-15-electrostatics]], $\oint \vec E \cdot d\vec S = q_{\text{enc}}/\varepsilon_0$. The right side here is **zero, always** — because there's no magnetic charge to enclose. *If* monopoles existed, the right side would be $\mu_0 q_m$. They don't (as far as we know), so it's zero. This single equation is one of Maxwell's four.

### Magnetisation, $\vec H$, and the three field vectors

Now put *matter* inside a field. Each atom is a tiny current loop with its own moment. **Magnetisation** $\vec M$ is the net dipole moment per unit volume:

$$\vec M = \frac{\vec m_{\text{net}}}{V} \qquad [\text{units: A m}^{-1}]$$

Take a solenoid with $n$ turns/length carrying current $I$. Empty, its field is $B_0 = \mu_0 nI$. Fill it with a magnetic material and the material's aligned loops add their own field $B_m = \mu_0 M$, so the **total** field is

$$\vec B = \vec B_0 + \vec B_m = \mu_0(\vec H + \vec M)$$

where we've named the externally-driven part the **magnetic intensity** $\vec H = \vec B_0/\mu_0$ (units $\text{A m}^{-1}$, same as $M$). Think of it as a three-way split:
- $\vec H$ — what *you* impose with the coil current,
- $\vec M$ — how the *material* responds,
- $\vec B$ — the *total* field that results, $\vec B = \mu_0(\vec H + \vec M)$.

### Susceptibility and permeability

For a **linear** material, the response is proportional to the drive:

$$\vec M = \chi\,\vec H$$

where $\chi$ (chi) is the dimensionless **magnetic susceptibility** — the material's eagerness to magnetise. Substitute back:

$$\vec B = \mu_0(1+\chi)\vec H = \mu_0\mu_r\vec H = \mu\vec H$$

This defines the **relative permeability** $\mu_r = 1+\chi$ (the magnetic analog of the dielectric constant $K$ from [[phy-16-capacitance]]) and the **permeability** $\mu = \mu_0\mu_r$. Only one of $\{\chi,\mu_r,\mu\}$ is independent — give me one, I'll give you the other two:

$$\boxed{\mu_r = 1+\chi, \qquad \mu = \mu_0\mu_r}$$

### The three families of magnetic material

The sign and size of $\chi$ sorts every material into three bins.

**Diamagnetic** ($-1 \le \chi < 0$, $\mu_r$ slightly $<1$). Atoms have **zero** net moment to begin with. Apply a field and, by Lenz's law (a preview of [[phy-20-emi]]), induced atomic currents oppose the change — the material develops a moment *against* the field and is gently **repelled**, drifting from strong field to weak. Examples: bismuth, copper, water, lead. The *perfect* diamagnet is a **superconductor**: $\chi = -1$, $\mu_r = 0$, field totally expelled (the **Meissner effect**) — this is what levitates maglev trains. Diamagnetism is universal but usually drowned out.

**Paramagnetic** ($0 < \chi < \varepsilon$, small positive, $\mu_r$ slightly $>1$). Atoms have a *permanent* moment, but thermal jiggling randomises them, so no net magnetisation until a field nudges them into partial alignment. Weakly **attracted**, drifting from weak field to strong. Examples: aluminium, sodium, oxygen, calcium. Alignment fights thermal chaos, so $\chi$ depends on temperature — **Curie's law**:

$$\chi = \frac{C}{T} \qquad\Bigl(M = C\frac{B_0}{T}\Bigr)$$

Colder ⇒ less jiggling ⇒ stronger response. This ties directly to [[phy-12-kinetic-theory]]: temperature *is* random kinetic energy fighting the ordering field.

**Ferromagnetic** ($\chi \gg 1$, $\mu_r$ in the thousands). Atomic moments don't just have permanent dipoles — they **lock onto each other** over whole regions called **domains** ($\sim 1\,\text{mm}$, $\sim 10^{11}$ atoms), spontaneously aligned. Unmagnetised iron has its domains pointing every which way (no bulk moment); an applied field grows the favourably-aligned domains until one giant domain wins — strong **attraction**. Examples: iron, cobalt, nickel, gadolinium. Heat a ferromagnet past its **Curie temperature** $T_C$ and the domains shake apart — it becomes an ordinary paramagnet:

$$\chi = \frac{C}{T - T_C} \quad (T > T_C) \qquad\text{(Curie–Weiss law)}$$

### Hysteresis — ferromagnets remember

Cycle a ferromagnet's $H$ up and down and the $B$–$H$ curve doesn't retrace itself — it forms a loop. $B$ **lags** behind $H$ (Greek *hysteros* = "lagging"). Two key landmarks:
- **Retentivity / remanence** $B_r$: the leftover field $B$ when $H$ is brought back to $0$ — this is what makes a *permanent* magnet.
- **Coercivity** $H_c$: the reverse field needed to wipe $B$ back to $0$.

The **area of the loop** is the energy dissipated as heat per unit volume per cycle. This dictates engineering choices:
- **Soft** ferromagnets (soft iron): thin loop, small $B_r$ and $H_c$, low loss → transformer and electromagnet **cores** (you'll see them again in [[phy-21-ac]]).
- **Hard** ferromagnets (alnico, steel): fat loop, large $B_r$ and $H_c$ → **permanent magnets**, compass needles.

### Earth's magnetism

The Earth itself is a colossal bar magnet (moment $\sim 8\times10^{22}\,\text{A m}^2$), its S pole near the geographic north. Its field at any place is fixed by three **elements of terrestrial magnetism**:
- **Declination** $D$ — angle between geographic north and the compass (magnetic) north, in the horizontal plane.
- **Dip / inclination** $\delta$ — angle the total field makes *below* the horizontal. Zero at the magnetic equator, $90^\circ$ at the poles.
- **Horizontal component** $B_H$.

If $B_E$ is the total field, then $B_H = B_E\cos\delta$ and the vertical component $B_V = B_E\sin\delta$, giving

$$\tan\delta = \frac{B_V}{B_H}, \qquad B_E = \sqrt{B_H^2 + B_V^2}$$

A compass needle, free only in the horizontal plane, aligns with $B_H$ — that's how it points north.

## Worked examples

**Example 1 — torque on a magnet.** A short bar magnet with its axis at $30^\circ$ to a uniform field of $0.25\,\text{T}$ feels a torque of $4.5\times10^{-2}\,\text{N m}$. Find its magnetic moment.

From $\tau = mB\sin\theta$:
$$m = \frac{\tau}{B\sin\theta} = \frac{4.5\times10^{-2}}{0.25 \times \sin30^\circ} = \frac{4.5\times10^{-2}}{0.25\times0.5} = 0.36\,\text{A m}^2.$$

**Example 2 — work to flip a magnet.** A magnet of moment $1.5\,\text{J T}^{-1}$ starts aligned with a $0.22\,\text{T}$ field. Find the work to turn it (a) to $90^\circ$, (b) to $180^\circ$, and the torque at each.

Work $= mB(\cos\theta_1 - \cos\theta_2)$ with $\theta_1 = 0$:
- (a) $W = mB(\cos0 - \cos90^\circ) = (1.5)(0.22)(1-0) = 0.33\,\text{J}$.
- (b) $W = mB(\cos0 - \cos180^\circ) = (1.5)(0.22)(1+1) = 0.66\,\text{J}$.

Torque $\tau = mB\sin\theta$:
- at $90^\circ$: $\tau = (1.5)(0.22)(1) = 0.33\,\text{N m}$.
- at $180^\circ$: $\tau = (1.5)(0.22)\sin180^\circ = 0$ (but it's *unstable* — the slightest nudge sends it spinning back).

**Example 3 — solenoid with a core.** A solenoid has a core of relative permeability $400$, $n = 1000$ turns/m, current $2\,\text{A}$. Find $H$, $M$, and $B$ inside.

$H$ is set by the coil only:
$$H = nI = 1000 \times 2 = 2\times10^{3}\,\text{A m}^{-1}.$$
Field:
$$B = \mu_0\mu_r H = (4\pi\times10^{-7})(400)(2\times10^{3}) = 1.0\,\text{T}.$$
Magnetisation:
$$M = \frac{B}{\mu_0} - H = (\mu_r - 1)H = 399 \times 2\times10^{3} \approx 8\times10^{5}\,\text{A m}^{-1}.$$
The core multiplies the bare field $\mu_0 H = 2.5\times10^{-3}\,\text{T}$ up to a full tesla — that's the power of a ferromagnetic core.

**Example 4 — Curie's law (JEE-style ratio).** A paramagnetic sample shows susceptibility $\chi_1 = 3.2\times10^{-3}$ at $T_1 = 300\,\text{K}$. If it's cooled to $T_2 = 150\,\text{K}$ in the *same* field, find its new magnetisation as a multiple of the original.

Curie's law $\chi \propto 1/T$, and at fixed $H$ (same field) $M = \chi H$, so $M \propto 1/T$:
$$\frac{M_2}{M_1} = \frac{T_1}{T_2} = \frac{300}{150} = 2.$$
Halving the absolute temperature **doubles** the magnetisation — colder atoms align more easily. (Beware: it's the ratio of *absolute* temperatures, never Celsius.)

## Common traps

- **Axial vs equatorial factor of 2.** Axial field is $\dfrac{\mu_0}{4\pi}\dfrac{2m}{r^3}$, equatorial is $\dfrac{\mu_0}{4\pi}\dfrac{m}{r^3}$. The axial one is *twice* as big, and points *along* $\vec m$ while the equatorial points *opposite*. Mixing these up is the #1 error here.
- **Curie's law uses Kelvin.** $\chi = C/T$ needs *absolute* temperature. Plugging in $^\circ$C gives nonsense (and a negative $\chi$ below $0^\circ$C — absurd).
- **$H$ vs $B$ vs $M$.** $H$ is what the external coil imposes ($H=nI$ for a solenoid, independent of the core). $B$ is the total field. $M$ is the material's contribution. Don't equate $B/\mu_0$ with $H$ when a magnetic material is present — that's only true in vacuum.
- **No net force in a uniform field.** A magnet (or current loop) in a *uniform* $B$ feels torque but **zero net force**. Force only appears in a *non-uniform* field. "It gets attracted" implies non-uniformity.
- **$U=-mB$ vs $U=0$ as the maximum.** The energy minimum is $-mB$ (aligned), maximum is $+mB$ (anti-aligned). $\theta=90^\circ$ is the *zero*, not the minimum. Stable = lowest energy = aligned.
- **Diamagnetic repulsion.** Don't assume every material is attracted to a magnet. Diamagnets ($\chi<0$) are *repelled* and move toward *weaker* field — opposite to para/ferro.
- **Sign of work to rotate.** $W_{\text{ext}} = mB(\cos\theta_1 - \cos\theta_2)$. Moving *toward* alignment, the field does the work and $W_{\text{ext}}<0$; moving *away*, you must supply positive work.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — At a fixed distance $r$ from a short magnet, the axial field is $B_a$ and the equatorial field is $B_e$. What is $B_a/B_e$?</summary>

$B_a/B_e = 2$. Both are $\propto \mu_0 m/(4\pi r^3)$, but the axial field carries a factor $2m$ and the equatorial only $m$.

</details>

<details class="check"><summary>Checkpoint 2 — A material has susceptibility $\chi = -1.2\times10^{-5}$. What type is it, and is it attracted or repelled by a magnet?</summary>

Diamagnetic (small *negative* $\chi$). It is **repelled** and drifts from strong field toward weak field, developing a moment opposing the applied field.

</details>

<details class="check"><summary>Checkpoint 3 — A magnet of moment $m$ and moment of inertia $I$ oscillates in a field $B$ with period $T$. If the field is quadrupled, what is the new period?</summary>

$T = 2\pi\sqrt{I/(mB)} \propto 1/\sqrt{B}$. Quadrupling $B$ halves the period: $T' = T/2$. (Stronger restoring torque ⇒ faster wobble.)

</details>

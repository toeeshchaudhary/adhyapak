# Mechanical Properties of Solids

> A steel railway track sags a hair under a passing train and snaps back; a rubber band stretches to triple its length; a mountain can't grow past ~10 km tall because the rock at its base would *flow* — all three stories are told by one idea: how solids fight back when you try to deform them.

**Prerequisites:** [[phy-03-laws-of-motion]]

## The big idea

Press your thumb hard against a steel table. Nothing visible happens — but atoms *did* move. Every solid is a lattice of atoms held by springy interatomic bonds. Stretch the solid and you stretch those bonds; the bonds pull back. That restoring pull, spread over the area it acts on, is **stress**. The fractional amount you deformed the solid is **strain**. For small deformations, the two are simply proportional — that's **Hooke's law** — and the proportionality constant is a fingerprint of the material called an **elastic modulus**.

That's the whole chapter in one breath. Everything else is bookkeeping: there are three *kinds* of deformation (change length, change shape, change volume), so there are three moduli — **Young's** ($Y$), **shear** ($G$), and **bulk** ($B$) — plus a side character, **Poisson's ratio** ($\sigma$), that links length-change to width-change. We'll derive how much a wire stretches, how much energy gets stored when it does, and why engineers obsess over the shape of an I-beam.

The key mental shift: a "rigid body" from [[phy-03-laws-of-motion]] and [[phy-06-rotation]] was a convenient lie. Real solids are *slightly squishy springs*, and elasticity is the physics of that squish.

## Build-up

### Stress — restoring force per unit area

Hang a weight $F$ from a wire of cross-sectional area $A$. The wire develops an internal restoring force equal and opposite to $F$. The **stress** is

$$\sigma = \frac{F}{A}, \qquad [\sigma] = \mathrm{N\,m^{-2}} = \mathrm{Pa}, \quad \text{dimensions } [ML^{-1}T^{-2}].$$

Stress has the same units as pressure but is *not* a vector — you can't point in "the direction of the stress" the way you point a force, because it depends on which imaginary cut-plane you choose inside the body. Three flavours, depending on how $F$ is oriented relative to the surface:

- **Tensile / compressive (longitudinal) stress** — force *perpendicular* to the cross-section, stretching ($+$) or squashing ($-$) the body along one axis.
- **Shearing (tangential) stress** — force *parallel* to a face, sliding one layer over the next.
- **Hydraulic (volumetric) stress** — equal pressure pushing inward on *every* face, as when a body sits in a fluid.

> **Subtle point (a classic exam trap):** A wire hung from the ceiling with weight $W$ at the bottom has the ceiling pulling up with $W$. The tension at *any* cross-section is $W$, **not** $2W$ — the two forces are the action–reaction pair across that cut, and stress is tension-per-area $= W/A$.

### Strain — the fractional deformation

Strain is the *response*: how much the body deformed, expressed as a ratio (so it is dimensionless). One flavour per stress type:

$$\text{Longitudinal strain} = \frac{\Delta L}{L}, \qquad \text{Shearing strain} = \frac{\Delta x}{L} = \tan\theta \approx \theta, \qquad \text{Volume strain} = \frac{\Delta V}{V}.$$

For shear, $\theta$ is the tiny angle the side tilts through; for angles up to $\sim 10^\circ$, $\tan\theta$ and $\theta$ agree to within 1%.

### Hooke's law and the modulus of elasticity

For small deformations, experiment shows stress $\propto$ strain:

$$\sigma = k\,\varepsilon, \qquad k \equiv \text{modulus of elasticity}.$$

This is **Hooke's law** — an *empirical* law, valid only on the linear stretch of the stress–strain curve. The constant $k$ is large for stiff materials (steel) and small for floppy ones. Because each kind of stress/strain has its own $k$, we get three named moduli.

### The stress–strain curve — the full life story of a stretched wire

Pull a metal wire harder and harder while plotting stress (vertical) against strain (horizontal):

- **O → A (proportional region):** straight line, Hooke's law holds, slope $= Y$. Remove the load and the wire returns exactly. Point A is the **proportional limit**.
- **A → B:** still elastic (returns on unloading) but no longer linear. **B is the elastic limit / yield point**; its stress is the **yield strength** $\sigma_y$.
- **B → D (plastic region):** past yield, strain shoots up for little extra stress. Unload here (say at C) and the wire keeps a **permanent set** — strain remains when stress is zero. **D is the ultimate tensile strength** $\sigma_u$.
- **D → E:** the wire necks and finally **fractures** at E.

If D and E are close, the material snaps soon after yielding — it's **brittle** (glass, cast iron). If they're far apart, it stretches a lot before breaking — it's **ductile** (copper, mild steel). A special class, **elastomers** (rubber, aorta tissue), has a huge elastic range but *doesn't obey Hooke's law* — its curve is bent throughout, with no clear plastic region.

> "More elastic" is counterintuitive: steel is *more* elastic than rubber, because for the same load steel stretches *less*. Elasticity measures how strongly a body resists and snaps back, not how far it stretches.

### Young's modulus — stretching

The ratio of longitudinal stress to longitudinal strain:

$$\boxed{\,Y = \frac{\sigma}{\varepsilon} = \frac{F/A}{\Delta L/L} = \frac{FL}{A\,\Delta L}\,}$$

Solving for the extension gives the formula you'll use constantly:

$$\Delta L = \frac{FL}{AY}.$$

A long thin wire of a low-$Y$ material stretches most. Metals have large $Y$ ($\sim 10^{11}$ Pa); a thin steel wire of area $0.1\,\mathrm{cm^2}$ needs $\sim 2000\,$N to lengthen by just $0.1\%$. This connects to springs: a helical spring stretches via *shear* of its wire, but a *straight* wire under load behaves like a spring with stiffness $k_\text{spring} = AY/L$, the bridge to [[phy-13-shm]] where a stretched wire can oscillate in SHM.

### Shear modulus (modulus of rigidity) — changing shape

Apply force $F$ parallel to the top face of area $A$ while the bottom is fixed; the top slides by $\Delta x$ over height $L$, tilting by angle $\theta$:

$$\boxed{\,G = \frac{\text{shearing stress}}{\text{shearing strain}} = \frac{F/A}{\Delta x/L} = \frac{F/A}{\theta}\,}$$

Shear stress can also be written $\sigma_s = G\theta$. Only **solids** resist shear (fluids can't hold a shape — see [[phy-09-fluids]]). For most materials $G \approx Y/3$, always less than $Y$.

### Bulk modulus — changing volume

Squeeze a body uniformly with pressure $p$ on all sides; its volume drops by $\Delta V$:

$$\boxed{\,B = -\frac{p}{\Delta V/V}\,}$$

The minus sign keeps $B$ positive: higher pressure ($p>0$) means smaller volume ($\Delta V<0$). Bulk modulus applies to **solids, liquids and gases** — it's the only modulus a fluid has. Its reciprocal is the **compressibility**:

$$k = \frac{1}{B} = -\frac{1}{p}\frac{\Delta V}{V}.$$

Solids have $B \sim 10^{11}$ Pa, liquids $\sim 10^9$ Pa, gases $\sim 10^5$ Pa — gases are about a million times more squishable than solids, because their molecules are barely coupled (a fact the [[phy-12-kinetic-theory]] makes precise). For a gas, the bulk modulus even depends on *how* you compress it: isothermal $B = p$, adiabatic $B = \gamma p$ — a thread that runs into [[phy-11-thermodynamics]] and the speed of sound in [[phy-14-waves]].

### Poisson's ratio — width shrinks when length grows

Stretch a wire and it gets *thinner*. The sideways shrink is the **lateral strain** $\Delta d/d$. Within the elastic limit it's proportional to the longitudinal strain, and the (positive) ratio is **Poisson's ratio**:

$$\boxed{\,\sigma = -\frac{\text{lateral strain}}{\text{longitudinal strain}} = \frac{\Delta d/d}{\Delta L/L}\,}$$

It's a pure number (no units), typically $0.2$–$0.4$ (steel $\approx 0.28$–$0.30$, aluminium $\approx 0.33$); theoretically bounded by $-1 < \sigma \le 0.5$. The three "main" moduli aren't independent — for an isotropic solid they're tied together by

$$Y = 2G(1+\sigma) = 3B(1-2\sigma),$$

which also gives the handy $9/Y = 3/G + 1/B$. (Notice $\sigma = 0.5$ forces $B \to \infty$: an incompressible material.)

### Elastic potential energy stored in a stretched wire

Stretching does work against interatomic bonds, stored as **elastic PE**. As the wire (length $L$, area $A$, modulus $Y$) is at extension $l$, the force needed is $F = \dfrac{YA}{L}\,l$ (Hooke's law again — linear in $l$, just like a spring). The work for a further $dl$ is $F\,dl$, so

$$W = \int_0^l \frac{YA}{L}\,l\,dl = \frac{YA}{L}\cdot\frac{l^2}{2} = \frac{1}{2}\,Y\!\left(\frac{l}{L}\right)^{\!2} AL.$$

Recognising $Y(l/L) = \sigma$ (stress) and $l/L = \varepsilon$ (strain), and $AL = $ volume:

$$U = \frac{1}{2}\,(\text{stress})(\text{strain})(\text{volume}), \qquad \boxed{\,u = \frac{U}{\text{volume}} = \frac{1}{2}\,\sigma\varepsilon = \frac{1}{2}\frac{\sigma^2}{Y} = \frac{1}{2}Y\varepsilon^2\,}$$

The $\tfrac12$ is the same area-under-a-straight-line factor as the spring PE $\tfrac12kx^2$ in [[phy-04-work-energy-power]] — because a stretched wire *is* a spring with $k = YA/L$.

### Applications — why shape and material matter

- **Crane ropes / cables:** to avoid permanent stretch, keep stress below yield: $A \ge \dfrac{Mg}{\sigma_y}$, then add a safety factor (~10×). Ropes are braided from thin wires for flexibility.
- **Beam sag (depression):** a beam of length $l$, breadth $b$, depth $d$, loaded $W$ at its centre and supported at the ends sags by $$\delta = \frac{Wl^3}{4bd^3Y}.$$ Because $\delta \propto d^{-3}$ but only $\propto b^{-1}$, *depth* is far more effective than breadth: doubling $d$ cuts sag 8-fold, doubling $b$ only halves it. But a tall thin beam **buckles** sideways, so the compromise is the **I-cross-section** — depth where it helps, flanges to resist buckling, minimum material.
- **Maximum mountain height:** rock flows when shear stress exceeds its elastic limit $\sim 3\times10^8\,$Pa. At the base, stress $\approx h\rho g$. Setting $h\rho g = 3\times10^8$ with $\rho = 3\times10^3\,\mathrm{kg\,m^{-3}}$ gives $h \approx 10\,$km — taller than Everest. Gravity caps mountains (and links right back to [[phy-07-gravitation]]).

## Worked examples

**Example 1 — basic Young's modulus.** A structural steel rod, radius $10\,$mm, length $1.0\,$m, is stretched by a $100\,$kN force. Find the stress, elongation and strain. ($Y = 2.0\times10^{11}\,\mathrm{Pa}$.)

Area $A = \pi r^2 = \pi(0.01)^2 = 3.14\times10^{-4}\,\mathrm{m^2}$.

$$\sigma = \frac{F}{A} = \frac{100\times10^3}{3.14\times10^{-4}} = 3.18\times10^8\,\mathrm{Pa}.$$
$$\Delta L = \frac{\sigma L}{Y} = \frac{(3.18\times10^8)(1.0)}{2.0\times10^{11}} = 1.59\times10^{-3}\,\mathrm{m} = 1.59\,\mathrm{mm}.$$
$$\varepsilon = \frac{\Delta L}{L} = 1.59\times10^{-3} = 0.16\%.$$

**Example 2 — two wires in series.** A copper wire ($L_c = 2.2\,$m) and a steel wire ($L_s = 1.6\,$m), both diameter $3.0\,$mm, are joined end-to-end and stretched by a load $W$; total elongation $= 0.70\,$mm. Find $W$. ($Y_c = 1.1\times10^{11}$, $Y_s = 2.0\times10^{11}\,$Pa.)

Same tension $W$ and same area $A$ run through both, so $W/A = Y_c\dfrac{\Delta L_c}{L_c} = Y_s\dfrac{\Delta L_s}{L_s}$, giving

$$\frac{\Delta L_c}{\Delta L_s} = \frac{Y_s}{Y_c}\cdot\frac{L_c}{L_s} = \frac{2.0}{1.1}\times\frac{2.2}{1.6} = 2.5.$$

With $\Delta L_c + \Delta L_s = 7.0\times10^{-4}\,$m: $\Delta L_c = 5.0\times10^{-4}\,$m, $\Delta L_s = 2.0\times10^{-4}\,$m. Then $A = \pi(1.5\times10^{-3})^2 = 7.07\times10^{-6}\,\mathrm{m^2}$ and

$$W = \frac{A\,Y_c\,\Delta L_c}{L_c} = \frac{(7.07\times10^{-6})(1.1\times10^{11})(5.0\times10^{-4})}{2.2} \approx 1.8\times10^2\,\mathrm{N}.$$

**Example 3 — shear deflection.** A square lead slab, side $50\,$cm, thickness $10\,$cm, is riveted at its lower edge and pushed on its narrow face by $9.0\times10^4\,$N. How far does the top edge move? ($G_\text{lead} = 5.6\times10^9\,$Pa.)

Loaded face area $A = 0.5\times0.1 = 0.05\,\mathrm{m^2}$, so shear stress $\sigma_s = \dfrac{9.0\times10^4}{0.05} = 1.8\times10^6\,$Pa.

$$\Delta x = \frac{\sigma_s\, L}{G} = \frac{(1.8\times10^6)(0.5)}{5.6\times10^9} = 1.6\times10^{-4}\,\mathrm{m} = 0.16\,\mathrm{mm}.$$

**Example 4 — wire whirled in a vertical circle (energy + dynamics combined).** A $14.5\,$kg mass on a steel wire (natural length $1.0\,$m, area $0.065\,\mathrm{cm^2} = 6.5\times10^{-6}\,\mathrm{m^2}$, $Y = 2.0\times10^{11}\,$Pa) is whirled at $\omega = 2\,$rev/s in a vertical circle. Find the elongation at the lowest point.

At the bottom, the wire's tension supplies both weight and the centripetal force ([[phy-03-laws-of-motion]]). With $\omega = 2\times2\pi = 4\pi\,\mathrm{rad\,s^{-1}}$ and $r \approx L = 1.0\,$m:

$$T = mg + m\omega^2 r = 14.5(9.8) + 14.5(4\pi)^2(1.0) = 142 + 2290 \approx 2.43\times10^3\,\mathrm{N}.$$
$$\Delta L = \frac{TL}{AY} = \frac{(2.43\times10^3)(1.0)}{(6.5\times10^{-6})(2.0\times10^{11})} = 1.87\times10^{-3}\,\mathrm{m} \approx 1.9\,\mathrm{mm}.$$

The whirling tension dwarfs gravity, so most of the stretch is "centrifugal." (Energy stored: $U = \tfrac12 T\,\Delta L \approx 2.3\,$J.)

## Common traps

- **Tension in a hanging wire is $F$, not $2F$.** The ceiling's pull and the weight are the action–reaction pair across a cut; stress $= F/A$.
- **Stress is not a vector.** It has no single direction; don't try to resolve it into components like a force.
- **"More elastic" = stretches *less*.** Steel beats rubber. Larger $Y$ means stiffer, more elastic.
- **Strain has no units; modulus has the units of stress (Pa).** Don't tack units onto $\Delta L/L$, and remember Poisson's ratio is also dimensionless.
- **Bulk modulus carries a minus sign**, but $B$ itself is positive — the sign just encodes "volume drops as pressure rises."
- **Energy density is $\tfrac12\sigma\varepsilon$, with the factor $\tfrac12$.** Forgetting it (using $\sigma\varepsilon$) is the single most common PE error — it's the triangular area under the linear graph.
- **Use the correct modulus.** Stretching → $Y$; twisting/sliding/coil springs → $G$; uniform squeezing → $B$. A stretched coil spring is governed by *shear*, not Young's modulus.
- **Series vs parallel wires.** Wires end-to-end share the same *tension*; side-by-side share the same *extension*. Pick the right invariant.
- **Gas bulk modulus depends on the process:** isothermal $B = p$, adiabatic $B = \gamma p$ — not a fixed material constant like for solids.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — Two wires of the same material and length but radii $r$ and $2r$ carry the same load. What is the ratio of their extensions?</summary>

$\Delta L = \dfrac{FL}{AY} \propto \dfrac{1}{A} \propto \dfrac{1}{r^2}$. The thicker wire ($2r$) has $4\times$ the area, so $\dfrac{\Delta L_{2r}}{\Delta L_r} = \dfrac14$. Thicker wire stretches one-quarter as much — area beats radius quadratically.

</details>

<details class="check"><summary>Checkpoint 2 — A wire is stretched to strain $\varepsilon$, storing energy density $u$. If you double the strain (still elastic), what happens to $u$?</summary>

$u = \tfrac12 Y\varepsilon^2 \propto \varepsilon^2$, so doubling the strain *quadruples* the stored energy density ($\times4$). It's the same square-law as spring PE $\tfrac12kx^2$.

</details>

<details class="check"><summary>Checkpoint 3 — Why does an I-beam resist sagging so much better than a square bar using the same amount of metal?</summary>

Sag $\delta = \dfrac{Wl^3}{4bd^3Y} \propto d^{-3}$: depth matters cubically, breadth only linearly. An I-section concentrates material top and bottom to maximise effective depth (resisting bend) while the thin web prevents buckling — maximum stiffness per kilogram of steel.

</details>

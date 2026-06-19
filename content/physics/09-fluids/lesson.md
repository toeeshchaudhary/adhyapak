# Mechanical Properties of Fluids

> When a submarine dives 1 km, the sea squeezes it with 100 atmospheres; when an aeroplane lifts 300 tonnes off a runway, it's the very same physics of pressure and moving fluid — this chapter is the rulebook for everything that flows, from your blood to a raindrop to a soap bubble.

**Prerequisites:** [[phy-04-work-energy-power]]

## The big idea

A **fluid** is anything that *flows* — liquids and gases both. The defining feature: a fluid cannot resist a **shear** (sideways) force the way a solid can. Push sideways on a brick and it stays put; push sideways on water and it just slides away. Fluids have essentially zero resistance to shape change.

That single fact splits this chapter cleanly into two halves:

1. **Fluids at rest (statics):** with no flow, a fluid can only push *perpendicular* to any surface. This gives us **pressure**, which grows with depth, and explains floating, hydraulic lifts and barometers.
2. **Fluids in motion (dynamics):** once a fluid moves, conservation of mass gives the **continuity equation**, and conservation of energy gives **Bernoulli's theorem** — which together explain aeroplane wings, spinning cricket balls, and water spurting from a tank.

A third strand — **surface tension** — comes from molecules at a liquid's *surface* having more energy than those buried inside, which is why drops are round, water climbs thin tubes, and bubbles need a puff to inflate.

The whole chapter is really just **[[phy-04-work-energy-power]]** (energy conservation) and **[[phy-03-laws-of-motion]]** (force balance) applied to squishy, flowing matter.

## Build-up

### Density and pressure

For a fluid of mass $m$ filling volume $V$, the **density** is

$$\rho = \frac{m}{V} \qquad [\text{kg m}^{-3}]$$

Water at $4^\circ\text{C}$ has $\rho = 1.0\times10^3\ \text{kg m}^{-3}$. **Relative density** (specific gravity) is the dimensionless ratio $\rho_\text{substance}/\rho_\text{water}$ — aluminium's is $2.7$.

**Pressure** is the normal force per unit area a fluid exerts:

$$P = \frac{F_\perp}{A}, \qquad P = \lim_{\Delta A\to 0}\frac{\Delta F}{\Delta A}$$

Crucially, **pressure is a scalar** — it has no direction. The *force* it produces is always **normal** to the surface (any sideways component would make a resting fluid flow, contradiction). SI unit: the **pascal**, $1\ \text{Pa} = 1\ \text{N m}^{-2}$, dimensions $[\text{ML}^{-1}\text{T}^{-2}]$. Handy conversions:

$$1\ \text{atm} = 1.013\times10^5\ \text{Pa}, \quad 1\ \text{bar} = 10^5\ \text{Pa}, \quad 1\ \text{torr} = 1\ \text{mm Hg} = 133\ \text{Pa}$$

### Pascal's law

Consider a tiny wedge-shaped fluid element at rest. Balancing forces on its faces (and shrinking it so gravity is negligible) shows the pressure on every face is equal:

$$P_a = P_b = P_c$$

This is **Pascal's law**: *in a fluid at rest, pressure is the same at all points at the same height, and is the same in all directions at a point.* A second, equally important form: **a pressure change applied to an enclosed fluid is transmitted undiminished to every point** of the fluid and the walls.

### Variation of pressure with depth

Take a vertical cylinder of fluid, base area $A$, height $h$, between point 1 (top) and point 2 (bottom). Vertical force balance: the upward push at the bottom must support the downward push at the top *plus* the weight $mg = \rho(hA)g$:

$$(P_2 - P_1)A = mg = \rho h A g \;\Rightarrow\; P_2 - P_1 = \rho g h$$

If point 1 is the open surface (at atmospheric pressure $P_a$), the **absolute pressure** at depth $h$ is

$$\boxed{P = P_a + \rho g h}$$

The excess over atmospheric, $P - P_a = \rho g h$, is the **gauge pressure** $P_g$ (what a tyre or blood-pressure gauge reads).

Notice $h$ is the only geometric quantity — **the shape and cross-section of the container don't matter.** This is the **hydrostatic paradox**: three differently-shaped vessels filled to the same height have the *same* bottom pressure, even though they hold different amounts of water.

**Barometer.** Invert a mercury-filled tube into a mercury dish; vacuum sits above the column. The column height $h$ measures atmospheric pressure: $P_a = \rho g h$. At sea level $h \approx 76\ \text{cm}$ of Hg. A **manometer** (U-tube) reads gauge pressure of a connected system from the height difference of liquid in its two arms.

### Buoyancy and Archimedes' principle

A submerged body feels more pressure on its bottom than its top (deeper = higher $P$). The net upward force is the **buoyant force**, equal to the weight of fluid *displaced*:

$$F_B = \rho_\text{fluid}\, V_\text{displaced}\, g$$

This is **Archimedes' principle**. A body **floats** when buoyancy balances weight; for a body of density $\rho_b$ floating in fluid of density $\rho_f$, the fraction submerged is

$$\frac{V_\text{sub}}{V_\text{total}} = \frac{\rho_b}{\rho_f}$$

(Why an iceberg shows only $\sim 10\%$ above water.) The buoyant force acts through the **centre of buoyancy** (centroid of displaced volume), key to ship stability — a force/equilibrium idea straight out of [[phy-03-laws-of-motion]].

### Hydraulic machines

Pascal's transmission law powers the **hydraulic lift**. Push a small piston (area $A_1$) with force $F_1$; the pressure $P = F_1/A_1$ appears undiminished at a large piston (area $A_2$), lifting

$$F_2 = P A_2 = F_1\frac{A_2}{A_1}$$

The **mechanical advantage** $A_2/A_1$ lets a gentle push lift a car. Incompressibility means volumes match: if the small piston moves $L_1$, the big one moves $L_2 = L_1 A_1/A_2$ — you trade distance for force, exactly as a lever trades them ([[phy-04-work-energy-power]] guarantees the *work* $F_1 L_1 = F_2 L_2$ is conserved). Hydraulic brakes work the same way.

### Streamline flow and the equation of continuity

Now the fluid moves. Flow is **steady (streamline/laminar)** if the velocity at every fixed point in space stays constant in time. A **streamline** is the path a fluid particle takes; its tangent gives the velocity there, and streamlines never cross. Above a **critical speed** the flow becomes chaotic — **turbulent**.

For an incompressible fluid in steady flow through a pipe, mass in = mass out. Since $\rho$ is constant, **volume flux is conserved**:

$$\boxed{A v = \text{constant}} \qquad A_1 v_1 = A_2 v_2$$

This is the **equation of continuity** — really just conservation of mass. Its punchline: **narrow pipe $\Rightarrow$ fast flow.** Squeeze a hose nozzle and the jet speeds up. The quantity $Av$ (m³/s) is the **volume flow rate**.

Whether flow stays laminar is governed by the dimensionless **Reynolds number**

$$Re = \frac{\rho v D}{\eta}$$

($D$ = pipe diameter, $\eta$ = viscosity). Intuitively, $Re$ is a tug-of-war: the top ($\rho v D$) measures the fluid's "pushiness" or inertia (how much it wants to keep barrelling forward), and the bottom ($\eta$) measures viscous friction (how much it wants to stay smooth and orderly). When inertia wins by a lot, the flow breaks into chaotic eddies. Roughly: $Re \lesssim 1000$ laminar, $\gtrsim 2000$ turbulent. (A nice application of [[phy-01-units-errors]] — it's built to be unitless.)

### Bernoulli's theorem

Apply the **work–energy theorem** ([[phy-04-work-energy-power]]) to a chunk of ideal fluid (incompressible, non-viscous, steady) moving through a pipe of changing area and height. The net work done by pressure forces, $W = (P_1 - P_2)\Delta V$, equals the change in kinetic plus potential energy:

$$(P_1 - P_2)\Delta V = \tfrac{1}{2}\rho\,\Delta V(v_2^2 - v_1^2) + \rho g\,\Delta V(h_2 - h_1)$$

Divide by $\Delta V$ and rearrange:

$$\boxed{P + \tfrac{1}{2}\rho v^2 + \rho g h = \text{constant}}$$

In words: along a streamline, **pressure + kinetic energy per unit volume + potential energy per unit volume is conserved.** It is energy conservation per unit volume. Each term has units of pressure.

Key consequences:

- **Faster flow $\Rightarrow$ lower pressure** (at the same height). This is the engine behind lift.
- For a fluid **at rest** ($v=0$), it reduces to $P_1 + \rho g h_1 = P_2 + \rho g h_2$, i.e. $P_2 - P_1 = \rho g(h_1 - h_2)$ — the hydrostatic result. Statics is just a special case.

**Torricelli's law (speed of efflux).** A tank of liquid has a small hole at depth $h$ below its open surface. With the top surface area $\gg$ hole area, $v_\text{top}\approx 0$. Bernoulli between surface and hole (both at $P_a$ if open) gives

$$\boxed{v = \sqrt{2gh}}$$

— exactly the speed of a body that *fell* through height $h$. If the tank is pressurised to $P$ above the hole, $v = \sqrt{2gh + 2(P-P_a)/\rho}$. The jet then follows projectile motion ([[phy-02-kinematics]]); maximising range is a classic problem.

**Dynamic lift.**
- *Aerofoil (wing):* the wing is shaped so streamlines crowd above it $\Rightarrow$ higher speed above $\Rightarrow$ lower pressure above $\Rightarrow$ net upward force. Lift $= \Delta P \times A$ balances the plane's weight.
- *Magnus effect (spinning ball):* a spinning ball drags air, speeding the flow on one side and slowing it on the other $\Rightarrow$ pressure difference $\Rightarrow$ the ball swerves. This is the cricketer's *swing* and the footballer's *banana kick*.

### Viscosity

Real fluids have internal friction — **viscosity**. Imagine fluid between a fixed plate and a top plate dragged at speed $v$. The fluid forms layers; the layer touching each plate moves with it (the **no-slip condition**), so velocity varies smoothly across the gap. To maintain the motion you must apply a tangential force. The shear stress is proportional to the **velocity gradient** (strain rate):

$$\frac{F}{A} = \eta\,\frac{dv}{dz} \qquad\Bigl(\text{simple case: } \frac{F}{A} = \eta\frac{v}{l}\Bigr)$$

$\eta$ is the **coefficient of viscosity**. SI unit: $\text{Pa s}$ (also $\text{N s m}^{-2}$ or *poiseuille*), dimensions $[\text{ML}^{-1}\text{T}^{-1}]$. The CGS unit is the *poise* ($1\ \text{Pa s} = 10\ \text{poise}$). Liquids get **less** viscous when heated; gases get **more** viscous. This is the same viscous friction that drains energy and breaks Bernoulli in real pipes — analogous to friction from [[phy-03-laws-of-motion]].

**Stokes' law.** A sphere of radius $a$ moving at speed $v$ through a fluid of viscosity $\eta$ feels a drag

$$\boxed{F = 6\pi\eta a v}$$

— a retarding force *proportional to velocity*. As a sphere falls under gravity, drag grows until it balances (weight $-$ buoyancy); thereafter the sphere falls at constant **terminal velocity**. Setting $6\pi\eta a v_t = \tfrac{4}{3}\pi a^3(\rho - \sigma)g$ (sphere density $\rho$, fluid density $\sigma$):

$$\boxed{v_t = \frac{2 a^2 (\rho - \sigma) g}{9\eta}}$$

So $v_t \propto a^2$ — big raindrops fall faster, tiny mist droplets hang in the air. This is a textbook "force proportional to velocity" approach to a steady state. (Poiseuille's formula for flow rate through a pipe, $Q = \pi P r^4/8\eta L$, is *excluded* from JEE Advanced — know it exists but don't memorise it.)

### Surface tension

Molecules inside a liquid are pulled equally in all directions; a molecule at the **surface** has neighbours only below, so it's pulled inward and has *extra* potential energy. A liquid therefore tries to **minimise its surface area** — which is why free drops are spherical (least area for given volume).

**Surface energy** $S$ = extra energy per unit area of surface ($\text{J m}^{-2}$). Equivalently, **surface tension** = force per unit length acting along the surface ($\text{N m}^{-1}$) — the two are numerically equal. To stretch a film of width $l$ by a distance $d$, the work done is $F\,d = S\,(2dl)$ because a film has **two** surfaces, giving

$$S = \frac{F}{2l}$$

Surface tension **falls with temperature** (it vanishes at the critical temperature).

**Angle of contact** $\theta$ — the angle (inside the liquid) between the liquid surface and the solid at the line of contact. Balancing the three interfacial tensions $S_{la}$ (liquid–air), $S_{sa}$ (solid–air), $S_{sl}$ (solid–liquid):

$$S_{la}\cos\theta + S_{sl} = S_{sa} \;\Rightarrow\; \cos\theta = \frac{S_{sa}-S_{sl}}{S_{la}}$$

- $\theta < 90^\circ$ (acute): liquid **wets** the solid, meniscus **concave** — water on glass.
- $\theta > 90^\circ$ (obtuse): liquid **doesn't wet**, meniscus **convex** — mercury on glass.

**Detergents** lower $\theta$ so water penetrates and cleans; **waterproofing** raises $\theta$.

**Excess pressure** across a curved surface. The concave side always has higher pressure:

$$\text{Liquid drop / air bubble in liquid (one surface):}\quad \Delta P = \frac{2S}{r}$$
$$\text{Soap bubble in air (two surfaces):}\quad \Delta P = \frac{4S}{r}$$

(That extra factor of 2 is why you must blow *hard* to start a soap bubble — and why small bubbles have *higher* internal pressure, so a small bubble empties into a big one.)

**Capillary rise.** Dip a thin tube (radius $a$) in a wetting liquid. The concave meniscus creates a pressure deficit just under it of $2S\cos\theta/a$; the liquid rises a height $h$ until $\rho g h$ matches this:

$$\boxed{h = \frac{2S\cos\theta}{\rho g a}}$$

Thinner tube $\Rightarrow$ higher rise (*capilla* = "hair" in Latin). If $\theta > 90^\circ$ (mercury), $\cos\theta < 0$ and the liquid is **depressed** instead. Capillarity is why sap climbs plants, oil rises in a wick, and ink soaks into blotting paper.

## Worked examples

**Example 1 — Pressure, gauge, and force on a window.**
A submarine is at depth $1000\ \text{m}$ in seawater ($\rho = 1.03\times10^3\ \text{kg m}^{-3}$, $g = 10\ \text{m s}^{-2}$, $P_a = 1.01\times10^5\ \text{Pa}$). Find the force on a $20\ \text{cm}\times20\ \text{cm}$ window if the interior is kept at atmospheric pressure.

*Solution.* The net pressure on the window is the **gauge** pressure (atmospheric cancels on both sides):
$$P_g = \rho g h = 1.03\times10^3 \times 10 \times 1000 = 1.03\times10^7\ \text{Pa}.$$
Area $A = 0.20\times0.20 = 0.04\ \text{m}^2$, so
$$F = P_g A = 1.03\times10^7 \times 0.04 \approx 4.1\times10^5\ \text{N}.$$
Over 40 tonnes of force on a small window — why deep-sea hulls are thick.

**Example 2 — Continuity + Bernoulli (Venturi idea).**
Water ($\rho = 10^3\ \text{kg m}^{-3}$) flows horizontally through a pipe that narrows from area $A_1 = 8\ \text{cm}^2$ to $A_2 = 2\ \text{cm}^2$. At the wide section the speed is $v_1 = 1\ \text{m s}^{-1}$ and pressure $P_1 = 2.0\times10^5\ \text{Pa}$. Find the pressure at the narrow section.

*Solution.* Continuity: $v_2 = v_1 A_1/A_2 = 1\times(8/2) = 4\ \text{m s}^{-1}$. Bernoulli (same height):
$$P_1 + \tfrac12\rho v_1^2 = P_2 + \tfrac12\rho v_2^2$$
$$P_2 = P_1 + \tfrac12\rho(v_1^2 - v_2^2) = 2.0\times10^5 + \tfrac12(10^3)(1 - 16) = 2.0\times10^5 - 7500 \approx 1.925\times10^5\ \text{Pa}.$$
Faster flow $\Rightarrow$ **lower** pressure — the principle of the Venturi flow-meter.

**Example 3 — Torricelli with a twist (range of the jet).**
A tank of water stands on the floor, water filled to height $H$. A small hole is punched at height $y$ above the floor. Find the horizontal distance $R$ where the jet lands, and the $y$ that maximises it.

*Solution.* Efflux speed (depth of hole below surface is $H - y$):
$$v = \sqrt{2g(H-y)}.$$
The jet then falls height $y$ as a projectile ([[phy-02-kinematics]]): time of flight $t = \sqrt{2y/g}$, so
$$R = v\,t = \sqrt{2g(H-y)}\,\sqrt{2y/g} = 2\sqrt{y(H-y)}.$$
Maximise $y(H-y)$: it's a downward parabola peaking at $y = H/2$, giving $R_\text{max} = 2\sqrt{(H/2)(H/2)} = H$. **The hole at mid-height throws water the farthest** — a JEE favourite.

**Example 4 — Terminal velocity (Stokes' law).**
A copper ball of radius $a = 2.0\ \text{mm}$ falls at terminal velocity $v_t = 6.5\ \text{cm s}^{-1}$ through oil. Copper $\rho = 8.9\times10^3$, oil $\sigma = 1.5\times10^3\ \text{kg m}^{-3}$, $g = 9.8\ \text{m s}^{-2}$. Find the oil's viscosity.

*Solution.* From $v_t = \dfrac{2a^2(\rho-\sigma)g}{9\eta}$,
$$\eta = \frac{2a^2(\rho-\sigma)g}{9 v_t} = \frac{2(2.0\times10^{-3})^2(8.9-1.5)\times10^3\times9.8}{9\times6.5\times10^{-2}}.$$
Numerator: $2\times4\times10^{-6}\times7.4\times10^3\times9.8 = 0.580$. Denominator: $0.585$. So
$$\eta \approx 0.99\ \text{Pa s} \approx 1.0\ \text{Pa s}.$$

## Common traps

- **Pressure depends only on depth, not on shape or amount of liquid** (hydrostatic paradox). A thin tall column and a fat short one to the same height have equal bottom pressure.
- **Gauge vs absolute pressure.** A "submarine window with atmosphere inside" or "open-to-air" problem usually needs *gauge* pressure $\rho g h$, not $P_a + \rho g h$. Read which one is asked.
- **Soap bubble = $4S/r$, but a drop or an air-cavity = $2S/r$.** A soap bubble has *two* liquid–air surfaces; a liquid drop or a bubble of gas in liquid has one. Count surfaces.
- **Surface tension film has two faces:** $S = F/2l$, not $F/l$. Forgetting the factor of 2 is the classic error.
- **Bernoulli requires non-viscous, incompressible, steady flow along a streamline.** Don't apply it across turbulent or viscous regions, or between points not on the same streamline.
- **Continuity is about $Av$, Bernoulli about energy — use both.** Narrowing speeds the fluid *and* drops its pressure; many problems need you to chain the two.
- **In capillary rise, mercury goes DOWN.** $\cos\theta$ is negative for $\theta > 90^\circ$, so $h$ is negative (depression).
- **Terminal velocity uses $(\rho - \sigma)$, the *effective* weight after buoyancy** — never the bare density. And $v_t \propto a^2$, not $a$.
- **Buoyant force uses the fluid's density and the *displaced* volume,** not the body's density or full volume (for a floating body only the submerged part displaces fluid).

## Checkpoints

<details class="check"><summary>Checkpoint 1 — A block floats with $80\%$ of its volume submerged in water ($\rho_w = 1000\ \text{kg m}^{-3}$). What is the block's density?</summary>

$\dfrac{V_\text{sub}}{V} = \dfrac{\rho_\text{block}}{\rho_w} = 0.80 \Rightarrow \rho_\text{block} = 800\ \text{kg m}^{-3}$. Floating means buoyancy = weight, so the submerged fraction equals the density ratio.

</details>

<details class="check"><summary>Checkpoint 2 — Water flows through a pipe whose radius halves. By what factor does the flow speed change, and does the pressure rise or fall?</summary>

Area $\propto r^2$, so halving $r$ quarters the area; continuity $Av=$ const $\Rightarrow$ speed becomes $4\times$. By Bernoulli, faster flow means **lower** pressure at the narrow part.

</details>

<details class="check"><summary>Checkpoint 3 — Why must you blow harder to start a small soap bubble than to enlarge a big one?</summary>

Excess pressure inside a soap bubble is $\Delta P = 4S/r$, which is *larger* for *smaller* $r$. A tiny bubble needs a higher internal pressure, so you blow harder at the start; as $r$ grows, the required excess pressure drops.

</details>

# Work, Energy & Power

> A roller coaster has no engine on the track — it's hauled up once, then the *stored height* alone whips it through every loop and dip. That single idea, "height can become speed and back again," is the energy method: a shortcut that solves problems Newton's laws would make agonising.

**Prerequisites:** [[phy-03-laws-of-motion]]

## The big idea

You already know how to grind through motion with forces: write $\vec F = m\vec a$, find acceleration, integrate to get velocity, integrate again for position. It works — but it's brutal when the force keeps changing (a stretching spring, a curving track, air drag).

**Energy is the cheat code.** Instead of tracking the *instant-by-instant* push, you track a single number — the energy — and demand that it be *accounted for* between the start and the end. The middle of the journey, however messy, simply doesn't matter. A ball dropped from height $h$ hits the ground at the same speed whether it falls straight, slides down a frictionless ramp, or loops through a frictionless wire — because in every case the same amount of "stored height" converted into the same amount of "speed."

Three words anchor the whole chapter:

- **Work** — the energy a force *transfers* to or from a body. It is the bridge between forces (last chapter) and energy.
- **Energy** — the capacity to do work. Kinetic (motion) and potential (position) are the two we meet here.
- **Power** — the *rate* at which work is done. Same job, done faster, needs more power.

Everything below is built from one master equation, the **work–energy theorem**, and one master shortcut, **conservation of energy**.

## Build-up

### Work done by a constant force — and why the dot product appears

Push a crate with a constant force $\vec F$ while it slides through a displacement $\vec d$. Only the part of the force *along* the motion does work. If $\theta$ is the angle between $\vec F$ and $\vec d$,

$$W = F\,d\cos\theta = \vec F \cdot \vec d.$$

That dot is the **scalar product** of two vectors: $\vec A \cdot \vec B = AB\cos\theta = A_xB_x + A_yB_y + A_zB_z$. It returns a *scalar* (no direction) — fitting, because work is a scalar. The component form is what you use when forces are given as $\hat i,\hat j,\hat k$ vectors (see [[math-18-vectors]]).

Read the sign of $\cos\theta$ carefully — it decides everything:

- $\theta < 90^\circ$ → $W>0$: force *speeds the body up* (energy in). A motor pulling a lift up.
- $\theta = 90^\circ$ → $W=0$: force perpendicular to motion does **no work**. Tension in a string on a circular path; the normal force on any surface; gravity on a horizontally-moving puck; the magnetic force on a charge.
- $\theta > 90^\circ$ → $W<0$: force *drains* energy. Friction ($\theta = 180^\circ$), air drag.

A famous trap hides here: holding a 20 kg suitcase still for an hour does *zero* physical work ($d=0$), even though your arm aches. And pushing a wall that doesn't move is zero work too. Work needs displacement.

The SI unit is the **joule**: $1\ \text{J} = 1\ \text{N}\cdot\text{m} = 1\ \text{kg}\,\text{m}^2\text{s}^{-2}$. Dimensions $[\text{ML}^2\text{T}^{-2}]$ — identical to energy, as they must be.

### Kinetic energy and the work–energy theorem

Start from kinematics, $v^2 - u^2 = 2\vec a\cdot\vec d$. Multiply by $\tfrac{m}{2}$ and use $\vec F = m\vec a$:

$$\tfrac{1}{2}mv^2 - \tfrac{1}{2}mu^2 = m\,\vec a\cdot\vec d = \vec F\cdot\vec d = W.$$

The quantity $K = \tfrac12 mv^2$ is the **kinetic energy** — the energy a body has *because it is moving*. The result is the **work–energy theorem**:

$$\boxed{\;W_{\text{net}} = K_f - K_i = \Delta K\;}$$

> **The work done by the *net* force equals the change in kinetic energy.** Not gravity alone, not friction alone — the *net* of all forces.

This is the workhorse of the chapter. It's a scalar, so directions get "integrated out" — you trade the directional richness of $\vec F = m\vec a$ for a single bookkeeping equation. Note $K = \tfrac12 m\, \vec v\cdot\vec v$ depends only on *speed*, so it's always $\ge 0$.

### Work done by a variable force

When $F$ changes along the path, slice the displacement into tiny pieces $\Delta x$ over which $F$ is nearly constant, sum $F\,\Delta x$, and let the slices shrink. The sum becomes an integral — the **area under the $F$–$x$ graph**:

$$W = \int_{x_i}^{x_f} F(x)\,dx \qquad\text{(1-D)}, \qquad W = \int \vec F\cdot d\vec r \quad\text{(general)}.$$

This is exactly the [[math-15-integrals]] idea of "area = accumulated quantity." The work–energy theorem still holds — differentiate $K=\tfrac12 mv^2$:

$$\frac{dK}{dt} = mv\frac{dv}{dt} = (ma)v = Fv = F\frac{dx}{dt}\ \Rightarrow\ dK = F\,dx \ \Rightarrow\ \int dK = \int F\,dx.$$

So $K_f - K_i = \int F\,dx$ — the theorem survives even for forces that vary.

### Conservative forces and potential energy

Some forces have a magical property: **the work they do depends only on the start and end points, not the path** — equivalently, the work around any closed loop is zero. These are **conservative forces**: gravity, the spring force, the electrostatic force. Friction and drag are **non-conservative** — their work *does* depend on the path (longer skid, more heat lost), and is nonzero around a loop.

For a conservative force we can invent a **potential energy** $V(x)$ — energy stored by virtue of *position or configuration* — defined so that the work done by the force equals the *drop* in potential energy:

$$W_{\text{cons}} = -\Delta V = V_i - V_f, \qquad F(x) = -\frac{dV}{dx}.$$

Read that second relation as: **the force points "downhill" on the potential-energy graph**, steepest where $V$ changes fastest. Stable equilibrium sits at a minimum of $V$ (a valley — pushed aside, the force shoves you back); unstable at a maximum (a hilltop). The zero of $V$ is *your choice* — only *differences* in $V$ are physical, so pick a convenient reference and stick with it.

**Gravitational PE (near Earth):** lifting mass $m$ to height $h$ requires work $mgh$ against gravity, stored as

$$V_{\text{grav}} = mgh.$$

(Valid while $h \ll R_E$ so $g$ is constant; the full $-GMm/r$ form belongs to [[phy-07-gravitation]].)

**Spring PE:** the spring obeys **Hooke's law** $F_s = -kx$ (restoring, opposing displacement $x$ from natural length). Work done *by* the spring stretching to $x_m$ is $\int_0^{x_m}(-kx)\,dx = -\tfrac12 kx_m^2$, so the energy stored is

$$V_{\text{spring}} = \tfrac12 kx^2.$$

The parabola $V=\tfrac12kx^2$ is the prototype of every oscillator — it's the launchpad for [[phy-13-shm]], where this exact PE gives simple harmonic motion. The same Hooke's law underlies [[phy-08-elasticity]].

### Conservation of mechanical energy

Combine the two big results. If *only conservative forces* do work, then $W_{\text{net}} = \Delta K$ and $W_{\text{net}} = -\Delta V$, so

$$\Delta K + \Delta V = 0 \ \Rightarrow\ \boxed{\;K_i + V_i = K_f + V_f\;}$$

The **total mechanical energy** $E = K + V$ is conserved. This is the roller-coaster principle: as the car drops, $V$ falls and $K$ rises by exactly the same amount. Drop a ball from height $H$: $mgH = \tfrac12 mv^2 \Rightarrow v = \sqrt{2gH}$ — independent of mass and of path.

**When friction or other non-conservative forces act**, mechanical energy is *not* conserved; the shortfall equals the work they do:

$$E_f - E_i = W_{\text{nc}} \qquad\text{(usually } W_{\text{nc}} = -f\,\cdot(\text{path length}) < 0\text{, lost as heat).}$$

This is the bridge to the truly universal law — *total* energy (mechanical + thermal + …) is always conserved; "lost" mechanical energy just becomes heat, which is the doorway to [[phy-11-thermodynamics]].

### Motion in a vertical circle — a classic energy + dynamics combo

A bob on a string (or a bead, or a ball inside a loop) swung in a vertical circle of radius $L$ is the showpiece problem because it forces you to combine **energy conservation** (to relate speeds at different heights) with **Newton's second law along the radius** (to handle the tension/normal force).

At the **top**, gravity and tension both point down toward the centre, providing centripetal force:

$$T + mg = \frac{mv_{\text{top}}^2}{L}.$$

The string can pull but not push, so $T\ge 0$. The **minimum** condition to just complete the loop is $T=0$ at the top:

$$v_{\text{top, min}} = \sqrt{gL}.$$

Energy conservation from bottom to top (height $2L$) then gives the minimum speed at the bottom:

$$\tfrac12 mv_{\text{bottom}}^2 = \tfrac12 m v_{\text{top}}^2 + mg(2L) \ \Rightarrow\ v_{\text{bottom, min}} = \sqrt{5gL}.$$

Subtle point for JEE: a **string or track-on-the-inside** needs $v_{\text{top}}\ge\sqrt{gL}$ to keep tension $\ge0$. A **rod** (or a bead on a wire) can *push*, so it only needs enough energy to *reach* the top with $v_{\text{top}}\ge 0$, i.e. $v_{\text{bottom}}\ge\sqrt{4gL}=2\sqrt{gL}$. Know which constraint applies. The circular-motion mechanics here lean on [[phy-03-laws-of-motion]].

### Power

Two motors that do the same work can be very different machines if one does it faster. **Power** is the rate of doing work.

$$P_{\text{avg}} = \frac{W}{t}, \qquad P_{\text{inst}} = \frac{dW}{dt} = \vec F\cdot\vec v.$$

The instantaneous form $P = \vec F\cdot\vec v$ is the one JEE loves — e.g. a car engine delivering constant power has $Fv = $ const, so as speed rises the available driving force falls, setting the top speed when $F$ just balances drag.

SI unit: the **watt**, $1\ \text{W} = 1\ \text{J s}^{-1}$, dimensions $[\text{ML}^2\text{T}^{-3}]$. Also $1\ \text{hp} = 746\ \text{W}$. Beware the **kilowatt-hour**: $1\ \text{kWh} = 10^3\,\text{W}\times 3600\,\text{s} = 3.6\times10^6\ \text{J}$ — it's a unit of *energy* (what your electricity bill charges for), not power.

### Collisions

A **collision** is a brief, intense interaction. Two facts organise the whole topic:

1. **Linear momentum is always conserved** (the mutual forces are internal, equal and opposite by Newton's third law, so they cancel for the system). True for *every* collision — elastic, inelastic, anything. This is the heart of [[phy-05-com-momentum-collisions]].
2. **Kinetic energy may or may not be conserved.** This is what classifies the collision.

**Elastic collision:** KE is conserved (no permanent deformation, no heat/sound lost).
**Inelastic collision:** some KE is lost. The extreme case is a **perfectly (completely) inelastic** collision, where the bodies stick and move together.

**1-D elastic collision, $m_1$ (speed $u_1$) hitting $m_2$ (speed $u_2$).** Conserving momentum and KE and solving the pair gives a clean result — the *relative velocity reverses*:

$$u_1 - u_2 = -(v_1 - v_2) \quad\Longleftrightarrow\quad v_1 = \frac{m_1-m_2}{m_1+m_2}u_1 + \frac{2m_2}{m_1+m_2}u_2,$$
$$v_2 = \frac{2m_1}{m_1+m_2}u_1 + \frac{m_2-m_1}{m_1+m_2}u_2.$$

Memorable special cases (with $m_2$ at rest, $u_2=0$):

- **Equal masses** ($m_1=m_2$): they *swap velocities* — $v_1=0,\ v_2=u_1$. (Newton's cradle.)
- **Heavy hits light** ($m_1\gg m_2$): $v_1\approx u_1$, $v_2\approx 2u_1$ — the light one rockets off at *twice* the speed.
- **Light hits heavy** ($m_1\ll m_2$): $v_1\approx -u_1$, $v_2\approx 0$ — the light one *bounces straight back* (ball off a wall).

**Coefficient of restitution** $e$ unifies all 1-D collisions:

$$e = \frac{\text{relative speed of separation}}{\text{relative speed of approach}} = \frac{v_2-v_1}{u_1-u_2}.$$

$e=1$ is elastic, $e=0$ is perfectly inelastic, $0<e<1$ is the realistic in-between. Solve any 1-D collision by pairing momentum conservation with the $e$-equation.

**KE lost** in a perfectly inelastic 1-D collision (target at rest):
$$\Delta K = \frac{1}{2}\frac{m_1 m_2}{m_1+m_2}u_1^2,$$
where $\tfrac{m_1m_2}{m_1+m_2}$ is the *reduced mass*. This loss is why crumple zones save lives — they turn deadly KE into harmless deformation.

**2-D collisions** conserve momentum *component-wise* ($x$ and $y$ separately). A neat elastic result: when a moving mass elastically strikes an *equal* stationary mass off-centre, the two fly off at **$90^\circ$** to each other.

## Worked examples

**Example 1 — Work by gravity vs. an unknown force (work–energy theorem).** A raindrop of mass $1.00\ \text{g}$ falls from a height of $1.00\ \text{km}$ and hits the ground at $50\ \text{m s}^{-1}$. Take $g=10\ \text{m s}^{-2}$. Find the work done by gravity and by air resistance.

Gravity: $W_g = mgh = (10^{-3})(10)(10^3) = 10.0\ \text{J}$.
Change in KE: $\Delta K = \tfrac12 mv^2 - 0 = \tfrac12(10^{-3})(50)^2 = 1.25\ \text{J}$.
By the theorem, $\Delta K = W_g + W_{\text{air}}$, so
$$W_{\text{air}} = \Delta K - W_g = 1.25 - 10 = -8.75\ \text{J}.$$
Negative, as drag must be. Notice we found the resistive work *without knowing the drag law* — the power of the theorem.

**Example 2 — Spring + friction (energy accounting).** A $1000\ \text{kg}$ car moving at $5\ \text{m s}^{-1}$ ($=18\ \text{km/h}$) hits a horizontal spring, $k = 6.25\times10^3\ \text{N m}^{-1}$, on a surface with $\mu = 0.5$. Find the maximum compression $x_m$. Take $g=10\ \text{m s}^{-2}$.

At maximum compression the car is momentarily at rest, so *all* its KE has gone into spring PE *plus* heat from friction (friction acts over distance $x_m$):

$$\tfrac12 mv^2 = \tfrac12 kx_m^2 + \mu mg\,x_m.$$

Plug in: $\tfrac12(1000)(25) = 12500$, and $\mu mg = 0.5(1000)(10)=5000\ \text{N}$:
$$3125\,x_m^2 + 5000\,x_m - 12500 = 0 \ \Rightarrow\ x_m^2 + 1.6\,x_m - 4 = 0.$$
Take the positive root (a [[math-03-quadratic-equations]]): $x_m = \dfrac{-1.6+\sqrt{1.6^2+16}}{2} \approx 1.35\ \text{m}$. (Less than the $2.00\ \text{m}$ you'd get with no friction — friction steals some KE.)

**Example 3 — Vertical circle (energy + Newton's law).** A bob of mass $m$ on a light string of length $L$ is given speed $v_0$ at the lowest point and *just* barely completes a vertical circle. Find $v_0$ and the speed at the top.

"Just completes" with a string ⟹ tension is zero at the top, so $mg = \dfrac{mv_{\text{top}}^2}{L} \Rightarrow v_{\text{top}} = \sqrt{gL}$.

Energy conservation, bottom to top (rise $2L$):
$$\tfrac12 mv_0^2 = \tfrac12 mv_{\text{top}}^2 + mg(2L) = \tfrac12 m(gL) + 2mgL = \tfrac52 mgL.$$
$$\boxed{v_0 = \sqrt{5gL}}, \qquad v_{\text{top}} = \sqrt{gL}.$$

**Example 4 — Neutron moderation (elastic collision, fractional KE transfer).** In a reactor a fast neutron (mass $m_1$, speed $u$) elastically hits a *stationary* nucleus of mass $m_2$ head-on. What fraction of the neutron's KE is transferred? Evaluate for deuterium ($m_2 = 2m_1$).

From the 1-D elastic formula with $u_2=0$: $v_1 = \dfrac{m_1-m_2}{m_1+m_2}u$. The fraction of KE *retained* by the neutron is
$$\frac{K_{1f}}{K_{1i}} = \left(\frac{m_1-m_2}{m_1+m_2}\right)^2,$$
so the **fraction transferred** is
$$f = 1 - \left(\frac{m_1-m_2}{m_1+m_2}\right)^2 = \frac{4m_1m_2}{(m_1+m_2)^2}.$$
For $m_2 = 2m_1$: $f = \dfrac{4\cdot m_1\cdot 2m_1}{(3m_1)^2} = \dfrac{8}{9} \approx 89\%$. Light nuclei make the best moderators — that's why reactors use heavy water or graphite, not lead.

## Common traps

- **"Work done" without saying *by which force*.** The phrase is meaningless alone. Always specify: work by gravity, by friction, by the net force, etc. Different forces do different work over the same displacement.
- **Net vs. individual force in the theorem.** $W_{\text{net}}=\Delta K$ uses the *net* force. Don't equate $\Delta K$ to the work of just one force unless it's the only one acting.
- **Sign of work.** $W=Fd\cos\theta$. Friction and drag give $W<0$; centripetal/normal/tension-perpendicular forces give $W=0$. Losing a minus sign here flips the whole answer.
- **Conservation of mechanical energy with friction present.** You may *not* write $K_i+V_i=K_f+V_f$ if friction/drag act. Use $E_f - E_i = W_{\text{nc}}$ instead.
- **Vertical circle: string vs. rod.** String/inside-of-loop needs $v_{\text{top}}\ge\sqrt{gL}$ (min bottom speed $\sqrt{5gL}$). A rod only needs $v_{\text{top}}\ge0$ (min bottom speed $2\sqrt{gL}$). Mixing these up is the single most common vertical-circle error.
- **Assuming KE is conserved in every collision.** *Momentum* is always conserved; KE only in *elastic* collisions. In inelastic ones, KE is lost — never set initial KE = final KE there.
- **kWh confusion.** $1\ \text{kWh}=3.6\times10^6\ \text{J}$ is *energy*, not power. A "100 W" rating is power.
- **Reference level for PE.** Differences in $V$ matter, not its absolute value — but once you pick the zero, *use it consistently* for every point in the problem.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — A box slides down a *rough* incline. Can you use $K_i + V_i = K_f + V_f$ to find its bottom speed? If not, what do you use?</summary>

No — friction (non-conservative) is doing work, so mechanical energy isn't conserved. Use $E_f - E_i = W_{\text{nc}}$, i.e. $\tfrac12 mv^2 - mgh = -f\cdot\ell$ (where $f\cdot\ell$ is the heat lost over the slope length $\ell$). Conservation of mechanical energy only holds when *all* forces doing work are conservative.

</details>

<details class="check"><summary>Checkpoint 2 — A ball of mass $m$ moving at speed $u$ hits a stationary ball of mass $m$ head-on, elastically. What are the two final velocities?</summary>

They *swap*: the first stops ($v_1=0$), the second moves off at $u$ ($v_2=u$). Equal-mass elastic collisions exchange velocities — momentum and KE conservation only allow that solution (Newton's cradle).

</details>

<details class="check"><summary>Checkpoint 3 — A car engine delivers constant power $P$. Why can't the car accelerate forever, and what sets its top speed?</summary>

Since $P=Fv$, the driving force $F=P/v$ *shrinks* as $v$ grows. Top speed is reached when $F$ just equals the total resistive force (drag + friction): $v_{\max}=P/F_{\text{resist}}$. With no further net force, acceleration is zero. Constant *power* is not constant *force*.

</details>

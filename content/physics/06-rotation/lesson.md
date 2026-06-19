# Rotational Motion

> A spinning ice skater pulls her arms in and speeds up — no one pushed her, she just *rearranged her mass*; the same law that does that lets a top defy gravity, a cat land on its feet, and a rolling ball beat a sliding block down a ramp. Rotation is where Newton's laws grow a second, twisted copy of themselves.

**Prerequisites:** [[phy-05-com-momentum-collisions]]

## The big idea

So far every body you studied could be shrunk to a single point — its **centre of mass** — and you tracked how that one point moved. That's the *translational* story, and it's only half of physics.

But real bodies **spin**. A door swings without going anywhere. A wheel rolls. A planet turns. For these, "where is the centre of mass?" is not enough — you also need to know **how the body is oriented**, and how fast that orientation is changing.

The beautiful trick of this chapter: **rotation about a fixed axis is a perfect mirror-image of straight-line motion.** Every quantity you know has a rotational twin:

$$x \leftrightarrow \theta, \quad v \leftrightarrow \omega, \quad a \leftrightarrow \alpha, \quad m \leftrightarrow I, \quad F \leftrightarrow \tau, \quad p \leftrightarrow L$$

Master the dictionary and almost every result transfers for free. The one genuinely new idea is **moment of inertia** $I$ — the rotational stand-in for mass — which depends not just on *how much* mass a body has but on *how far that mass sits from the axis*. That single fact explains the skater, the flywheel, and why a hollow pipe loses a race to a solid ball.

## Build-up

### What kind of motion can a rigid body have?

A **rigid body** is an idealisation: all distances between its particles stay fixed, so it can't stretch or bend. Such a body can do exactly two kinds of things:

- **Pure translation** — every particle has the *same velocity* at every instant (a block sliding down a ramp).
- **Rotation about a fixed axis** — every particle moves in a *circle* whose centre lies on the axis, and a point on the axis stays put.

A body that is pivoted or fixed along a line can only rotate. A free body does translation, or translation **plus** rotation (a rolling cylinder — that "plus rotation" is the whole second half of this chapter). We'll handle rotation about a **fixed axis** throughout, which needs just one variable, the angle $\theta$, to describe — one rotational degree of freedom.

### Angular kinematics — the rotational $v$, $a$, and SUVAT

Pick the axis as the $z$-axis. The body's orientation is one angle $\theta$. Define:

$$\omega = \frac{d\theta}{dt} \quad (\text{angular velocity}), \qquad \alpha = \frac{d\omega}{dt} \quad (\text{angular acceleration}).$$

These are the exact analogues of $v=dx/dt$ and $a=dv/dt$ from [[phy-02-kinematics]]. So when $\alpha$ is **constant**, the SUVAT equations copy over verbatim:

$$\omega = \omega_0 + \alpha t, \qquad \theta = \theta_0 + \omega_0 t + \tfrac{1}{2}\alpha t^2, \qquad \omega^2 = \omega_0^2 + 2\alpha(\theta-\theta_0).$$

A particle at perpendicular distance $r$ from the axis traces a circle, so its **linear** speed is

$$v = \omega r, \qquad a_t = \alpha r \;\;(\text{tangential}), \qquad a_c = \omega^2 r = \frac{v^2}{r} \;\;(\text{centripetal}).$$

Notice $\omega$ is the *same for every particle* of the body, but $v=\omega r$ grows with distance from the axis — the rim of a fan moves faster than the hub. ($\omega$ is genuinely a vector pointing along the axis by the right-hand rule, but for a fixed axis we can treat it as a signed scalar.)

### Torque — the rotational force

What makes a body's spin change? Not just force, but **where** you push. Pushing a door at its hinge does nothing; pushing at the far edge swings it easily. The rotational analogue of force is **torque** (moment of force):

$$\boldsymbol{\tau} = \mathbf{r} \times \mathbf{F}, \qquad \tau = rF\sin\theta = r_\perp F = r F_\perp.$$

Here $\mathbf{r}$ is the position vector from the axis (origin) to the application point, and the cross product (a [[math-18-vectors]] tool) makes $\boldsymbol{\tau}$ point along the axis by the right-hand rule. The two readings $r_\perp F$ ("perpendicular distance times force") and $r F_\perp$ ("distance times perpendicular component of force") are equal and both useful. Torque vanishes if the force passes through the axis ($\theta=0$ or $180^\circ$). Its SI unit is $\text{N·m}$ — same dimensions as energy, but it is a *vector*, not work.

### Angular momentum — the rotational momentum

The twin of linear momentum $\mathbf{p}=m\mathbf{v}$ is **angular momentum** (moment of momentum):

$$\mathbf{l} = \mathbf{r}\times\mathbf{p}, \qquad l = rp\sin\theta = r_\perp p.$$

For a system, add them: $\mathbf{L}=\sum_i \mathbf{r}_i\times\mathbf{p}_i$. Differentiate a single particle's $\mathbf{l}=\mathbf{r}\times\mathbf{p}$:

$$\frac{d\mathbf{l}}{dt} = \underbrace{\frac{d\mathbf{r}}{dt}\times\mathbf{p}}_{\mathbf{v}\times m\mathbf{v}=0} + \mathbf{r}\times\frac{d\mathbf{p}}{dt} = \mathbf{r}\times\mathbf{F} = \boldsymbol{\tau}.$$

Summing over the system and noting internal torques cancel in pairs (Newton's third law, forces along the line joining particles — same logic that conserved momentum in [[phy-05-com-momentum-collisions]]):

$$\boxed{\;\frac{d\mathbf{L}}{dt} = \boldsymbol{\tau}_{\text{ext}}\;}$$

This is Newton's second law for rotation. And immediately its most powerful corollary:

> **Conservation of angular momentum.** If $\boldsymbol{\tau}_{\text{ext}}=0$, then $\mathbf{L}=\text{constant}$.

This is *why* the skater speeds up: no external torque acts about her spin axis, so $L=I\omega$ is fixed; shrink $I$ by pulling arms in and $\omega$ must shoot up.

### Equilibrium of a rigid body

A rigid body is in **mechanical equilibrium** when both its momenta stop changing:

$$\sum \mathbf{F}_i = 0 \quad (\text{translational}), \qquad \sum \boldsymbol{\tau}_i = 0 \quad (\text{rotational}).$$

These are *independent* — a **couple** (two equal, opposite, non-collinear forces) has zero net force but nonzero torque, and spins the body in place. The moment of a couple is $|\boldsymbol{\tau}|=Fd$ where $d$ is the separation of the lines of action, and it is **independent of the origin** you choose. For coplanar forces, equilibrium reduces to three scalar conditions: $\sum F_x=0$, $\sum F_y=0$, $\sum \tau = 0$ (torques about *any* point — choose a clever one to kill unknowns). This is the engine behind every ladder, beam, and **principle of moments** (lever) problem: $d_1 F_1 = d_2 F_2$.

The **centre of gravity** is the point where the *total gravitational torque* is zero. In uniform gravity it coincides exactly with the centre of mass — which is why you can balance a body on a pin placed under its CM.

### Moment of inertia — the rotational mass

Now the genuinely new quantity. Compute the kinetic energy of a body spinning at $\omega$ by summing over particles ($v_i=\omega r_i$):

$$K = \sum_i \tfrac{1}{2}m_i v_i^2 = \tfrac{1}{2}\Big(\sum_i m_i r_i^2\Big)\omega^2 = \tfrac{1}{2}I\omega^2,$$

where we *define* the **moment of inertia** about the axis as

$$\boxed{\;I = \sum_i m_i r_i^2 = \int r^2\, dm\;}$$

with $r$ the **perpendicular distance from the axis**. Compare $K=\tfrac12 I\omega^2$ with $K=\tfrac12 mv^2$ from [[phy-04-work-energy-power]]: $I$ is mass and $\omega$ is velocity. But unlike mass, $I$ depends on the *axis* and on *how the mass is spread out* — distant mass costs much more ($r^2$, not $r$). We often write $I = Mk^2$, where $k$ is the **radius of gyration**: the distance at which the whole mass, concentrated at a point, would give the same $I$.

The standard results (memorise these — they recur in every exam):

| Body (mass $M$) | Axis | $I$ |
|---|---|---|
| Thin ring / hoop, radius $R$ | through centre, $\perp$ plane | $MR^2$ |
| Disc / solid cylinder, radius $R$ | central, along axis | $\tfrac{1}{2}MR^2$ |
| Thin rod, length $L$ | through centre, $\perp$ rod | $\tfrac{1}{12}ML^2$ |
| Thin rod, length $L$ | through one end, $\perp$ rod | $\tfrac{1}{3}ML^2$ |
| Solid sphere, radius $R$ | diameter | $\tfrac{2}{5}MR^2$ |
| Hollow (thin) sphere, radius $R$ | diameter | $\tfrac{2}{3}MR^2$ |
| Disc, radius $R$ | diameter | $\tfrac{1}{4}MR^2$ |

### The two axis theorems

You rarely need to re-integrate. Two theorems shift a known $I$ to a new axis.

**Parallel-axis theorem.** If $I_{\text{cm}}$ is the moment of inertia about an axis through the centre of mass, then about any *parallel* axis a distance $d$ away,

$$\boxed{\;I = I_{\text{cm}} + Md^2\;}$$

Example: a rod about its end is $I_{\text{cm}}+M(L/2)^2 = \tfrac{1}{12}ML^2 + \tfrac{1}{4}ML^2 = \tfrac{1}{3}ML^2$ — matching the table.

**Perpendicular-axis theorem** (for **planar laminae only**). If $x,y$ axes lie in the plane of a flat body and $z$ is perpendicular through their intersection,

$$\boxed{\;I_z = I_x + I_y\;}$$

Example: for a disc, $I_z = \tfrac12 MR^2$ and by symmetry $I_x=I_y$, so each diameter gives $I_x=\tfrac14 MR^2$ — again matching the table.

### Dynamics of rotation about a fixed axis

Put torque, $I$, and $\alpha$ together. From $L_z=I\omega$ (true when the axis is a symmetry axis), differentiate:

$$\tau = \frac{dL_z}{dt} = I\frac{d\omega}{dt} = I\alpha \qquad \Longleftrightarrow \qquad F=ma.$$

$$\boxed{\;\tau = I\alpha\;}$$

This is "$F=ma$" for spinning. Everything else follows by the dictionary:

$$W = \int \tau\, d\theta, \qquad P = \tau\omega, \qquad K_{\text{rot}} = \tfrac{1}{2}I\omega^2, \qquad L = I\omega.$$

The **work-energy theorem** carries over: net work by torque equals the change in rotational KE.

> A subtlety worth knowing: for a particle, $\mathbf{L}$ and $\boldsymbol{\omega}$ need **not** be parallel. The clean relation $\mathbf{L}=I\boldsymbol{\omega}$ holds only when the body is symmetric about the rotation axis (an axis of symmetry). For JEE, this condition is almost always met.

### Rolling without slipping — translation $+$ rotation united

A wheel rolling on the ground does *both* motions at once. The defining condition of **rolling without slipping** is that the contact point has zero velocity relative to the ground, which links the two motions:

$$\boxed{\;v_{\text{cm}} = \omega R, \qquad a_{\text{cm}} = \alpha R\;}$$

The total kinetic energy splits cleanly (the "King's theorem" decomposition, $K=K_{\text{cm}} + K_{\text{about cm}}$):

$$K = \tfrac{1}{2}M v_{\text{cm}}^2 + \tfrac{1}{2}I_{\text{cm}}\omega^2 = \tfrac{1}{2}M v_{\text{cm}}^2\left(1+\frac{I_{\text{cm}}}{MR^2}\right) = \tfrac{1}{2}Mv_{\text{cm}}^2\left(1+\frac{k^2}{R^2}\right).$$

The factor $\beta = I_{\text{cm}}/MR^2 = k^2/R^2$ is a pure shape number: ring $1$, disc/cylinder $\tfrac12$, solid sphere $\tfrac25$, hollow sphere $\tfrac23$. A body rolling down an incline of angle $\phi$ (no slipping) has acceleration

$$a_{\text{cm}} = \frac{g\sin\phi}{1+\dfrac{I_{\text{cm}}}{MR^2}} = \frac{g\sin\phi}{1+\beta}.$$

Smaller $\beta$ $\Rightarrow$ larger $a$ $\Rightarrow$ wins the race. So **solid sphere ($\tfrac25$) beats disc ($\tfrac12$) beats ring ($1$)** — independent of mass and radius! The friction needed for pure rolling is **static** (does no work, doesn't dissipate energy), and must satisfy $f \le \mu_s N$; below the steepness where this fails, the body rolls without slipping and energy is conserved. For rolling, the instantaneous contact point acts as a momentary axis, so you may also write $\tau_{\text{contact}} = I_{\text{contact}}\,\alpha$ with $I_{\text{contact}}=I_{\text{cm}}+MR^2$.

### Collisions and impulsive torques

The conservation law generalises every collision idea from [[phy-05-com-momentum-collisions]] to spin. When a point mass strikes a hinged rod or a body free to rotate, **angular momentum about the hinge is conserved** during the (impulsive, very short) collision because the hinge force passes through the axis and exerts no torque about it:

$$L_{\text{before}} = L_{\text{after}} \quad\Rightarrow\quad m v\, d = \big(I_{\text{rod}} + m d^2\big)\omega.$$

Linear momentum is generally *not* conserved here (the hinge supplies an external impulse), so reach for angular momentum about the pivot.

## Worked examples

**Example 1 — Conservation of angular momentum (the skater).** A turntable carries a child with arms out, moment of inertia $I_0$, spinning at $40\ \text{rev/min}$. He folds his arms, reducing $I$ to $\tfrac{2}{5}I_0$. Find the new angular speed and compare kinetic energies.

No external torque about the vertical axis, so $L=I\omega$ is conserved:
$$I_0\,\omega_0 = \tfrac{2}{5}I_0\,\omega \;\Rightarrow\; \omega = \tfrac{5}{2}\omega_0 = \tfrac{5}{2}(40) = 100\ \text{rev/min}.$$
Kinetic energy: $K=\tfrac12 I\omega^2 = \tfrac12 \frac{(I\omega)^2}{I} = \frac{L^2}{2I}$. Since $L$ is fixed and $I$ shrinks to $\tfrac25$, $K$ grows by $\tfrac{5}{2}$ — the extra energy comes from the *muscular work* the child does pulling his arms in against the centrifugal tendency. Conservation of $L$ does **not** mean conservation of $K$.

**Example 2 — $\tau=I\alpha$ with a string (the flywheel).** A cord wound on a flywheel (solid disc, $M=20\ \text{kg}$, $R=0.20\ \text{m}$) is pulled with a steady $F=25\ \text{N}$. Find the angular acceleration and the KE after $2\ \text{m}$ of cord unwinds.

$$\tau = FR = 25(0.20)=5.0\ \text{N·m}, \qquad I=\tfrac12 MR^2 = \tfrac12(20)(0.20)^2 = 0.40\ \text{kg·m}^2.$$
$$\alpha = \frac{\tau}{I} = \frac{5.0}{0.40} = 12.5\ \text{rad/s}^2.$$
Work done by the pull $= F\times(\text{length}) = 25\times 2 = 50\ \text{J}$. With frictionless bearings all of it becomes rotational KE, so $K=50\ \text{J}$. (Check: $\theta = 2/0.20 = 10\ \text{rad}$, $\omega^2 = 2\alpha\theta = 250$, $K=\tfrac12 I\omega^2 = \tfrac12(0.40)(250)=50\ \text{J}$. ✓)

**Example 3 — Rolling race down an incline.** A solid sphere and a ring, same mass and radius, are released from rest at the top of a height-$h$ incline and roll without slipping. Find each one's speed at the bottom and which wins.

Energy conservation, with $K=\tfrac12 Mv^2(1+\beta)$:
$$Mgh = \tfrac12 M v^2(1+\beta) \;\Rightarrow\; v = \sqrt{\frac{2gh}{1+\beta}}.$$
Solid sphere $\beta=\tfrac25$: $v = \sqrt{\frac{2gh}{1.4}} = \sqrt{\tfrac{10}{7}gh} \approx 1.20\sqrt{gh}$.
Ring $\beta=1$: $v = \sqrt{\frac{2gh}{2}} = \sqrt{gh} \approx 1.00\sqrt{gh}$.
The **sphere arrives faster** (and earlier), independent of $M$ and $R$ — smaller $\beta$ stores less energy in spin, leaving more for translation.

**Example 4 — Ballistic pendulum, rotational version.** A bullet of mass $m=10\ \text{g}$ moving at $v=200\ \text{m/s}$ embeds in the end of a uniform rod ($M=1\ \text{kg}$, $L=1\ \text{m}$) hinged at its top, initially hanging vertically. Find the angular speed just after impact.

The hinge force has no torque about the hinge, so conserve angular momentum about the hinge. Before: $L_i = m v L$ (bullet at distance $L$). After: rod rotates as $I_{\text{rod}}=\tfrac13 ML^2$ plus the embedded bullet $mL^2$:
$$m v L = \left(\tfrac13 M L^2 + m L^2\right)\omega.$$
$$\omega = \frac{m v L}{\big(\tfrac13 M + m\big)L^2} = \frac{m v}{\big(\tfrac13 M + m\big)L} = \frac{(0.01)(200)}{(0.333 + 0.01)(1)} = \frac{2}{0.343} \approx 5.83\ \text{rad/s}.$$
(Linear momentum is *not* conserved — the hinge supplies an impulse. If asked for the subsequent swing height, then use energy conservation *after* the collision.)

## Common traps

- **$L$ conserved $\ne$ $K$ conserved.** When $I$ changes (arms pulled in, mass falling onto a turntable), $L=I\omega$ holds but $K=\tfrac12 I\omega^2 = L^2/2I$ changes. Internal/muscular work or an inelastic "rotational collision" accounts for the difference.
- **Wrong $r$ in $I=\sum m r^2$.** $r$ is the **perpendicular distance from the axis**, not the distance from the centre or from the origin. Mass on the axis contributes nothing.
- **Perpendicular-axis theorem only works for flat (planar) bodies.** Never apply $I_z=I_x+I_y$ to a sphere or a solid block.
- **Parallel-axis theorem starts from the CM axis only.** $I = I_{\text{cm}}+Md^2$ requires the known axis to pass through the centre of mass. You can't hop between two arbitrary parallel axes in one step.
- **Forgetting rotational KE in rolling.** A rolling body's energy is $\tfrac12 Mv^2 + \tfrac12 I\omega^2$, *not* just $\tfrac12 Mv^2$. The $\beta$ factor is what makes rolling bodies "slow."
- **Static friction in rolling does no work.** Don't subtract a "friction loss" for rolling without slipping — the contact point is instantaneously at rest, so energy is conserved. Friction only does work when there *is* slipping.
- **Using linear-momentum conservation at a hinge.** A pivoted/hinged collision conserves **angular** momentum about the hinge, not linear momentum — the hinge exerts an external force.
- **Torque/angular-momentum need a reference point.** "$L$" or "$\tau$" is meaningless until you name the axis or origin. Pick one and stay consistent; for collisions, choose the hinge to kill the constraint force.
- **rpm vs rad/s.** Always convert: $\omega\,[\text{rad/s}] = \dfrac{2\pi}{60}\times(\text{rpm})$ before plugging into formulas.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — A solid disc and a thin ring of equal mass and radius roll down the same incline from rest. Which reaches the bottom first, and why?</summary>

The **disc**. Its $\beta = I/MR^2 = \tfrac12$ is smaller than the ring's $\beta = 1$, so its acceleration $a=\dfrac{g\sin\phi}{1+\beta}$ is larger. Less energy is locked into spin, so more goes to translation. (Mass and radius cancel out entirely.)

</details>

<details class="check"><summary>Checkpoint 2 — A merry-go-round spins freely. A child walks from the rim toward the centre. What happens to its angular speed?</summary>

It **increases**. No external torque acts, so $L=I\omega$ is conserved; moving the child inward lowers $I$ (smaller $r$, and $I\propto r^2$), so $\omega$ must rise to keep $L$ fixed — the same physics as the spinning skater.

</details>

<details class="check"><summary>Checkpoint 3 — Find the moment of inertia of a uniform thin rod (mass $M$, length $L$) about an axis through one end, perpendicular to the rod, using a theorem.</summary>

Parallel-axis from the centre: $I = I_{\text{cm}} + Md^2 = \tfrac{1}{12}ML^2 + M\big(\tfrac{L}{2}\big)^2 = \tfrac{1}{12}ML^2 + \tfrac{1}{4}ML^2 = \tfrac{1}{3}ML^2$.

</details>

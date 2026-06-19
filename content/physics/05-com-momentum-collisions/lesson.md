# Centre of Mass, Momentum & Collisions

> When a cricket bat shatters a ball, when a rocket claws its way to orbit on a column of exhaust, when two carrom coins click apart — there is one quantity that the universe refuses to let change: **momentum**. Master it and you can predict the outcome of a crash without knowing a single messy detail of what happened *during* it.

**Prerequisites:** [[phy-04-work-energy-power]]

## The big idea

Until now you've pretended every object is a single dot. A real ball spins, a real diver tucks and twists, a real firecracker bursts into a hundred pieces. How do you describe the motion of something that is *many particles at once*?

The trick is to find **one special point** that moves as simply as a single particle would — the **centre of mass (CoM)**. No matter how wildly the parts of a system tumble and explode, this one point obeys plain old $\vec F = m\vec a$ as if all the mass were squashed into it and all the external force applied there. Throw a wrench spinning across the room: every bit of it traces a complicated wobble, but its centre of mass sails along a clean parabola, exactly like [[phy-02-kinematics]] projectile motion.

The second big idea is **momentum**, $\vec p = m\vec v$ — "quantity of motion." Internal forces (the parts of a system pushing on each other) always come in Newton's-third-law pairs that cancel. So *internal forces can never shift the total momentum.* When no outside force acts, total momentum is **frozen** — conserved. That single sentence solves explosions, recoils, rockets, and every collision JEE can throw at you.

## Build-up

### Centre of mass of point masses

For two particles $m_1, m_2$ at positions $x_1, x_2$ on a line, the centre of mass is the **mass-weighted average** position:

$$x_{cm} = \frac{m_1 x_1 + m_2 x_2}{m_1 + m_2}$$

Heavier mass pulls the CoM toward itself. If $m_1 = m_2$, it sits exactly midway. For $n$ particles in 3D, write it as a vector:

$$\vec R_{cm} = \frac{\sum_i m_i \vec r_i}{\sum_i m_i} = \frac{1}{M}\sum_i m_i \vec r_i, \qquad M = \sum_i m_i$$

which is just three copies of the scalar formula, one per axis ($X = \frac{1}{M}\sum m_i x_i$, and likewise $Y, Z$). A handy fact: **if you put the origin at the CoM, then $\sum_i m_i \vec r_i = 0$.** That zero is the swiss-army knife of this chapter.

> **Two-body shortcut.** With origin on $m_1$, the CoM lies at $\dfrac{m_2 d}{m_1+m_2}$ from $m_1$ along the line to $m_2$ (where $d$ is their separation). The CoM divides the joining line in the ratio $m_2 : m_1$ — closer to the *heavier* mass.

### Centre of mass of continuous bodies

For a solid body, the sum becomes an integral over mass elements $dm$:

$$\vec R_{cm} = \frac{1}{M}\int \vec r \, dm$$

You almost never have to integrate from scratch in JEE if you know two weapons:

- **Symmetry.** For a *uniform* body, the CoM sits at the geometric centre whenever the body has a centre of symmetry: rod (midpoint), ring/disc (centre), sphere/shell (centre), rectangle (centre). It can lie *outside* the material — a ring's CoM is in the empty hole.
- **Known standard results** (uniform bodies, memorise these — derivations are routine integrals):
  - Semicircular **ring/wire**, radius $R$: CoM at $\dfrac{2R}{\pi}$ from centre along the axis of symmetry.
  - Semicircular **disc**, radius $R$: at $\dfrac{4R}{3\pi}$.
  - Solid **hemisphere**, radius $R$: at $\dfrac{3R}{8}$ from the flat face.
  - **Hemispherical shell**: at $\dfrac{R}{2}$.
  - **Triangular lamina**: at the centroid (average of the three vertices).
  - Solid **cone**, height $h$: at $\dfrac{h}{4}$ from the base; hollow cone at $\dfrac{h}{3}$.

These are areas/volumes under the hood, so [[math-15-integrals]] and [[found-08-geometry-mensuration]] are quietly doing the work.

### Composite bodies and the "negative mass" cavity trick

Treat a complicated shape as several simple pieces. Each piece acts like a point mass $m_i$ sitting at *its own* CoM, and you combine them with the discrete formula:

$$X_{cm} = \frac{\sum m_i x_i}{\sum m_i}$$

For a body with a **hole cut out**, model the hole as a piece of **negative mass**: full body (mass $+M$) plus a removed disc (mass $-m$) located at the hole's centre. The minus sign pushes the CoM *away* from the cavity — exactly right.

### Velocity and acceleration of the CoM

Differentiate $M\vec R_{cm} = \sum m_i \vec r_i$ once and twice:

$$M\vec v_{cm} = \sum_i m_i \vec v_i, \qquad M\vec a_{cm} = \sum_i m_i \vec a_i = \sum_i \vec F_i$$

Internal forces cancel in pairs (Newton's third law), so only **external** forces survive:

$$\boxed{\;\vec F_{ext} = M \vec a_{cm}\;}$$

This is the whole reason CoM matters: **the centre of mass moves as if it were a single particle of mass $M$ pushed by the net external force.** A shell explodes mid-flight; gravity is the only external force, so the CoM keeps gliding along the original parabola while the fragments scatter. (If it explodes, the fragments' CoM lands where the unexploded shell would have.)

### Linear momentum of a system

Total momentum is the same single object dressed differently:

$$\vec P = \sum_i m_i \vec v_i = M \vec v_{cm}$$

So the system's momentum is *the CoM's momentum*. Differentiating, $\dfrac{d\vec P}{dt} = M\vec a_{cm} = \vec F_{ext}$ — Newton's second law for a whole system. And immediately:

$$\boxed{\;\text{If }\vec F_{ext}=0 \implies \vec P = \text{constant}\;}$$

**Conservation of linear momentum.** Each component is independent: if $F_{ext,x}=0$ then $P_x$ is conserved *even if* $P_y$ isn't (e.g. a projectile bursting — horizontal momentum is conserved, vertical isn't because gravity acts). This builds directly on [[phy-03-laws-of-motion]].

### Impulse — the bridge for sudden forces

During a collision, forces are huge and brief, and you rarely know their exact shape. Integrate Newton's law over the contact time:

$$\vec J = \int \vec F\, dt = \Delta \vec p = \vec p_f - \vec p_i$$

**Impulse = change in momentum.** This is the magic of collisions: you never need the messy force-vs-time curve, only the *before* and *after*. The area under an $F$–$t$ graph is the impulse; an "average force" is $\bar F = J/\Delta t$. A long follow-through (large $\Delta t$) means a smaller peak force — why you bend your knees when landing and why airbags save lives.

### Collisions: what's conserved and what isn't

In **every** collision (the external impulse over the tiny contact time is negligible), **total linear momentum is conserved**. Kinetic energy is a different story:

- **Elastic collision** — KE is *also* conserved. No permanent deformation, no heat/sound lost. (Atomic and molecular collisions; idealised hard spheres.)
- **Inelastic collision** — KE drops (some becomes heat, sound, deformation). Momentum still conserved.
- **Perfectly inelastic** — the bodies *stick and move together*. Maximum possible KE loss consistent with momentum conservation.

> Momentum is conserved because of Newton's third law (internal forces cancel). KE is *not* generally conserved because internal forces can do net negative work on the system during deformation.

### Coefficient of restitution

The dial between elastic and perfectly inelastic is Newton's **coefficient of restitution** $e$, defined along the **line of impact**:

$$e = \frac{\text{relative speed of separation}}{\text{relative speed of approach}} = \frac{v_2 - v_1}{u_1 - u_2}$$

- $e = 1$: perfectly elastic. $e = 0$: perfectly inelastic (they separate with zero relative speed → stick). $0 < e < 1$: real-world inelastic.

For a ball dropped from height $h$ onto the floor and rebounding to $h'$: $e = \sqrt{h'/h}$, and after $n$ bounces it reaches $h_n = e^{2n}h$.

### One-dimensional collision — the master result

Two masses, head-on, initial velocities $u_1, u_2$, final $v_1, v_2$. Two equations:

$$m_1 u_1 + m_2 u_2 = m_1 v_1 + m_2 v_2 \quad\text{(momentum)}$$
$$v_2 - v_1 = e\,(u_1 - u_2) \quad\text{(restitution)}$$

Solving this $2\times 2$ system gives the **general one-line answers**:

$$v_1 = \frac{(m_1 - e m_2)u_1 + (1+e)m_2 u_2}{m_1 + m_2}, \qquad v_2 = \frac{(m_2 - e m_1)u_2 + (1+e)m_1 u_1}{m_1 + m_2}$$

For a **perfectly elastic** collision ($e=1$) these collapse to the clean classics:

$$v_1 = \frac{m_1 - m_2}{m_1 + m_2}u_1 + \frac{2 m_2}{m_1 + m_2}u_2, \qquad v_2 = \frac{m_2 - m_1}{m_1 + m_2}u_2 + \frac{2 m_1}{m_1 + m_2}u_1$$

A beautiful fact lives inside: for **elastic** collisions, the **relative velocity simply reverses**, $v_2 - v_1 = -(u_2-u_1)$. Read off the special cases (with $u_2=0$):

- **Equal masses** ($m_1 = m_2$): they *exchange velocities*. The cue ball stops dead, the target shoots off — Newton's cradle.
- **Heavy hits light** ($m_1 \gg m_2$): the heavy one barrels on ($v_1 \approx u_1$), the light one rockets off at $v_2 \approx 2u_1$.
- **Light hits heavy** ($m_1 \ll m_2$): the light one **bounces straight back** ($v_1 \approx -u_1$), the heavy wall barely moves. This is why neutrons in a reactor are slowed best by *light* nuclei (deuterium, carbon) — a head-on elastic hit with an equal-mass proton stops the neutron cold.

### Perfectly inelastic collision and KE loss

Set $e=0$, so $v_1 = v_2 = v$. Momentum gives the common velocity:

$$v = \frac{m_1 u_1 + m_2 u_2}{m_1 + m_2} = v_{cm}$$

Note this is exactly the CoM velocity — sticking together means everything moves with the CoM. The kinetic energy lost is

$$\Delta K = \frac{1}{2}\,\frac{m_1 m_2}{m_1 + m_2}\,(u_1 - u_2)^2$$

The combination $\mu = \dfrac{m_1 m_2}{m_1+m_2}$ is the **reduced mass**, and $\tfrac12\mu(u_1-u_2)^2$ is the KE *of relative motion*. In a perfectly inelastic collision all of that relative KE is destroyed; the CoM's KE is untouchable (it's protected by momentum conservation). More generally, the fraction of *relative* KE lost is $1-e^2$.

### Two-dimensional (oblique) collisions

When the centres aren't lined up with the velocity, momentum is conserved **componentwise**:

$$m_1 u_1 = m_1 v_1\cos\theta_1 + m_2 v_2\cos\theta_2, \qquad 0 = m_1 v_1\sin\theta_1 - m_2 v_2\sin\theta_2$$

The line joining the centres at impact is the **line of impact**; restitution acts only *along* it, while the perpendicular component of each ball's velocity is unchanged. A clean JEE result: when a moving ball strikes an **equal-mass** ball at rest **elastically and obliquely**, the two fly off at **$90^\circ$ to each other** (their final velocities are perpendicular). Resolving along components leans on [[phy-02-kinematics]] vector decomposition and [[found-10-intro-trig]].

### Variable-mass systems: the rocket equation

When a body sheds (or gains) mass, apply $\vec F_{ext} = \dfrac{d\vec P}{dt}$ to the *whole* system (rocket + ejected gas). For a rocket ejecting fuel at relative exhaust speed $v_r$, ignoring gravity:

$$M\frac{dv}{dt} = v_r\left(-\frac{dM}{dt}\right) \implies v - v_0 = v_r \ln\frac{M_0}{M}$$

The famous **Tsiolkovsky rocket equation** — the velocity gained depends on the *logarithm* of the mass ratio, so [[found-05-logarithms]] explains why rockets must be almost entirely fuel. With gravity over burn time $t$: $v = v_0 + v_r\ln(M_0/M) - gt$. The instantaneous thrust is $F_{thrust} = v_r\left|\dfrac{dM}{dt}\right|$.

## Worked examples

**Example 1 — CoM with a cavity.** A uniform disc of radius $R$ has a circular hole of radius $R/2$ punched out, the hole's edge touching the disc's centre (hole centre at distance $R/2$). Find the CoM of the remaining plate.

Use negative mass. Let surface density be $\sigma$. Full disc: mass $M = \sigma\pi R^2$ at $x=0$. Removed disc: mass $m = \sigma\pi(R/2)^2 = M/4$ at $x = R/2$.

$$x_{cm} = \frac{M(0) - (M/4)(R/2)}{M - M/4} = \frac{-MR/8}{3M/4} = -\frac{R}{6}$$

The CoM shifts $\dfrac{R}{6}$ *away* from the hole. The negative-mass bookkeeping does all the heavy lifting.

**Example 2 — recoil / momentum conservation.** A $50\,\text{kg}$ shell at rest explodes into two fragments of mass $20\,\text{kg}$ and $30\,\text{kg}$. The $20\,\text{kg}$ piece moves at $9\,\text{m/s}$. Find the speed of the other piece and the KE released.

Initial momentum $=0$, so the pieces fly apart oppositely:

$$20(9) = 30\,v \implies v = 6\,\text{m/s (opposite direction)}.$$

KE released $= \tfrac12(20)(9)^2 + \tfrac12(30)(6)^2 = 810 + 540 = 1350\,\text{J}$ — all from the explosive's chemical energy. (The CoM stays put: $\vec P$ remained zero throughout.)

**Example 3 — elastic 1D collision, special case.** A ball of mass $m$ moving at $u$ collides head-on **elastically** with a stationary ball of mass $3m$. Find the final velocities and the fraction of KE transferred.

Using the elastic formulas with $u_1=u,\,u_2=0,\,m_1=m,\,m_2=3m$:

$$v_1 = \frac{m-3m}{4m}u = -\frac{u}{2}, \qquad v_2 = \frac{2m}{4m}u = \frac{u}{2}.$$

The light ball bounces back at half speed; the heavy ball creeps forward at half speed. Fraction of KE transferred $= \dfrac{4 m_1 m_2}{(m_1+m_2)^2} = \dfrac{4(m)(3m)}{(4m)^2} = \dfrac{12}{16} = \dfrac{3}{4}$. Check: $K_2 = \tfrac12(3m)(u/2)^2 = \tfrac{3}{8}mu^2$, and initial $K=\tfrac12 mu^2$, ratio $3/4$. ✓

**Example 4 — restitution + bouncing ball.** A ball is dropped from height $h=5\,\text{m}$ onto a floor with $e=0.8$. Find the rebound height and the total distance travelled before it stops.

Rebound height after one bounce: $h_1 = e^2 h = 0.64\times 5 = 3.2\,\text{m}$.

Total path = initial drop + up-and-down for every subsequent bounce:

$$D = h + 2\sum_{n=1}^{\infty} e^{2n}h = h + 2h\frac{e^2}{1-e^2} = h\,\frac{1+e^2}{1-e^2}.$$

With $e^2 = 0.64$: $D = 5\cdot\dfrac{1.64}{0.36} \approx 22.8\,\text{m}$. (The geometric series is [[math-04-sequences-series]] in disguise.)

## Common traps

- **Momentum is a vector; KE is a scalar.** In 2D you must conserve momentum *componentwise* ($P_x$ and $P_y$ separately). Adding magnitudes is wrong.
- **Don't conserve KE in inelastic collisions.** Only momentum is conserved always. Use the restitution equation, not energy, unless told $e=1$.
- **Signs in 1D.** Pick a positive direction *once* and carry signs through every $u$ and $v$. A ball "bouncing back" has *negative* velocity; the rebound is built into the sign, not pasted on afterward.
- **Restitution is defined along the line of impact**, not along the original velocity. In oblique collisions, resolve onto the line joining the centres first.
- **External impulse during a collision is negligible, not zero — but only because $\Delta t$ is tiny.** Gravity, friction etc. act, but their impulse $\approx F\Delta t$ is dwarfed by the collision impulse, so $\vec P$ is "conserved." Over a finite explosion under gravity, vertical momentum is *not* conserved.
- **CoM can lie outside the body** (ring, L-shape, boomerang) and in empty space — that's fine.
- **"Maximum compression" in a spring/two-body collision** happens when both bodies move at the *common* velocity $v_{cm}$ (relative velocity zero), not when one is momentarily at rest.
- **Rocket: $v_r$ is the exhaust speed *relative to the rocket*, not relative to the ground.** Mixing frames is the classic blunder.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — A $2\,\text{kg}$ ball at $3\,\text{m/s}$ hits a stationary $2\,\text{kg}$ ball head-on elastically. What are the final velocities?</summary>

They **exchange velocities**: the first stops ($0$), the second moves at $3\,\text{m/s}$. Equal-mass elastic head-on collisions always swap velocities — momentum and KE both work out only that way (Newton's cradle).

</details>

<details class="check"><summary>Checkpoint 2 — A bomb at rest explodes into three equal pieces. Two fly off at $90^\circ$ to each other, each at $10\,\text{m/s}$. What is the velocity of the third piece?</summary>

Total momentum stays zero. The two known pieces have resultant $10\sqrt2\,\text{m/s}$ (perpendicular vectors), so the third must carry $10\sqrt2\,\text{m/s}$ in the *opposite* direction. Why: $\vec p_3 = -(\vec p_1+\vec p_2)$, and $|\vec p_1+\vec p_2|=\sqrt{10^2+10^2}=10\sqrt2$ for equal masses.

</details>

<details class="check"><summary>Checkpoint 3 — Two clay lumps, $1\,\text{kg}$ at $6\,\text{m/s}$ and $2\,\text{kg}$ at $-3\,\text{m/s}$, collide and stick. Find the common velocity and the KE lost.</summary>

$v = \dfrac{1(6)+2(-3)}{3} = 0\,\text{m/s}$ — the combined lump is at rest (the CoM was already at rest). KE lost $=$ all the initial KE $= \tfrac12(1)(36)+\tfrac12(2)(9) = 18+9 = 27\,\text{J}$, since final KE is zero. All relative-motion KE is destroyed in a perfectly inelastic collision.

</details>

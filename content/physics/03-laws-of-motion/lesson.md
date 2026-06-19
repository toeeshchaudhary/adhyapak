# Laws of Motion & Friction

> When a car brakes hard and your coffee lurches forward, when a rocket climbs by throwing fire backward, when you can walk at all without skating into the wall — every one of these is Newton's three laws quietly doing their job. Kinematics told you *how* things move; this chapter finally answers *why*.

**Prerequisites:** [[phy-02-kinematics]]

## The big idea

[[phy-02-kinematics]] gave you the vocabulary of motion — position, velocity, acceleration — but it never asked the deeper question: *what makes acceleration happen?* The answer is **force**, a push or a pull. And the entire chapter rests on one stunningly simple law that Newton wrote down:

$$\vec{F}_{\text{net}} = m\vec{a}$$

Read it slowly. The **net** force on a body (the vector sum of *all* pushes and pulls) equals its mass times its acceleration. That's it. If you can list every force on an object and add them as vectors, you know its acceleration — and from acceleration, [[phy-02-kinematics]] gives you everything else.

The deep, counter-intuitive part — the thing Aristotle got wrong for 2000 years — is this: **force causes acceleration, not velocity.** A puck gliding on frictionless ice needs *no* force to keep moving at constant speed. Things slow down on Earth not because motion "runs out," but because friction is a hidden force secretly pushing back. Remove friction and motion never stops. That single realization, due to Galileo and Newton, is the birth of modern physics.

## Build-up

### Newton's First Law — inertia, and what "force" really means

> **Every body continues in its state of rest or of uniform motion in a straight line, unless compelled by an external force to change that state.**

In modern words: **if the net force is zero, the acceleration is zero** — a body at rest stays at rest, a moving body keeps its velocity (same speed, same direction). This tendency to resist changes in motion is called **inertia**, and mass is its measure. A loaded truck is harder to start *and* harder to stop than a bicycle because it has more inertia.

The First Law is really a *definition of force*: force is whatever changes a body's velocity. It also quietly defines a special class of observers — **inertial frames** — frames in which a force-free body actually does move in a straight line at constant speed. The ground is (very nearly) inertial. An accelerating bus is *not*, and we'll fix that with pseudo-forces later.

A subtlety JEE loves: a book resting on a table has weight $W$ pulling down and normal force $N$ pushing up. The correct reasoning is **not** "$N = W$ so it stays at rest." It is "the book is observed at rest, therefore the net force *must* be zero, therefore $N = W$." Cause and effect run from observed motion to forces, not the other way.

### Momentum and Newton's Second Law

The Second Law is usually written $\vec F = m\vec a$, but Newton's original — and more general — statement uses **linear momentum**:

$$\vec{p} = m\vec{v}$$

a vector pointing along the velocity. The law says **the rate of change of momentum equals the net force**:

$$\vec{F}_{\text{net}} = \frac{d\vec{p}}{dt}$$

For a body of constant mass, $\dfrac{d\vec p}{dt} = \dfrac{d(m\vec v)}{dt} = m\dfrac{d\vec v}{dt} = m\vec a$, recovering the familiar form. The momentum form is more powerful: it still works when mass changes (rockets ejecting fuel) and it leads directly to conservation of momentum.

Key facts to internalize:

- **It's a vector equation** — really three scalar equations $F_x = ma_x$, $F_y = ma_y$, $F_z = ma_z$. A force perpendicular to the velocity changes only the *direction* of motion, not the speed (this is the seed of circular motion).
- **The unit of force** is the **newton**: $1\,\text{N} = 1\,\text{kg}\cdot\text{m/s}^2$ — the force giving a $1\,\text{kg}$ mass an acceleration of $1\,\text{m/s}^2$.
- **$\vec F$ is the *net external* force** on the body. Internal forces between parts of a system cancel.
- The Second Law is **local in time**: acceleration *now* depends on force *now*, with no memory of the past.

### Impulse — force × time

When a large force acts for a tiny time (a bat hitting a ball, a foot landing), the force and the duration are each hard to measure, but their product — the **impulse** — equals the change in momentum:

$$\vec{J} = \int \vec{F}\,dt = \Delta\vec{p} = \vec{p}_f - \vec{p}_i$$

For a roughly constant force, $\vec J = \vec F\,\Delta t$. This is why a cricketer *draws his hands back* while catching: lengthening $\Delta t$ for the same $\Delta p$ reduces the force on his palms. Same physics protects you with airbags and bent knees on landing.

### Newton's Third Law — forces come in pairs

> **To every action there is always an equal and opposite reaction.**

Precisely: the force on body A by body B is equal in magnitude and opposite in direction to the force on B by A:

$$\vec{F}_{AB} = -\vec{F}_{BA}$$

Three traps baked into this law:

1. **Action and reaction act on *different* bodies.** They never cancel each other, because they're never on the same object. Only forces on the *same* body can be added.
2. **There's no cause-and-effect ordering** — both forces appear at the same instant. Either may be called "action."
3. The pair forces are **always the same type** (both gravitational, or both normal contact, etc.).

This is why a rocket works: it pushes gas backward, the gas pushes the rocket forward. It's why you can walk: your foot pushes the ground backward, the ground pushes you forward.

### Conservation of momentum

Combine the Second and Third Laws. For an **isolated system** (no net *external* force), internal forces come in equal-and-opposite pairs, so the momentum they create cancels:

$$\vec{F}_{\text{ext}} = 0 \;\Longrightarrow\; \vec{p}_{\text{total}} = \text{constant}$$

A gun and bullet start at rest; after firing, $\vec p_{\text{bullet}} + \vec p_{\text{gun}} = 0$, so the gun recoils. This is the workhorse of [[phy-05-com-momentum-collisions]], where you'll push it all the way through elastic and inelastic collisions.

### Common forces in mechanics

To use $\vec F = m\vec a$ you must know which forces to draw. The cast of characters:

- **Weight** $\vec W = m\vec g$, gravity's pull, always vertically downward (more in [[phy-07-gravitation]]).
- **Normal force** $\vec N$, the push of a surface, always **perpendicular** to the surface. It's *self-adjusting* — exactly whatever it must be to prevent interpenetration. Do **not** assume $N = mg$; solve for it.
- **Tension** $\vec T$ in a string, pulling *along* the string, away from the body. For a **massless, ideal string over a frictionless pulley, tension is the same throughout** — a fact you'll use constantly.
- **Spring force** $\vec F = -k\vec x$ (Hooke's law): a restoring force proportional to stretch/compression $x$, opposing the displacement. The constant $k$ is the spring constant. This linear restoring force is the entire engine of [[phy-13-shm]].
- **Friction** — important enough to get its own section below.

### Free-body diagrams — the master technique

The single most valuable skill in this chapter: for each body, draw it alone and mark *every* force acting *on it* (and none of the forces it exerts on others). Then pick axes, write $\sum F_x = ma_x$ and $\sum F_y = ma_y$, and solve. For connected bodies (blocks joined by strings, stacked blocks), draw a separate FBD for each, and remember constraints (e.g. an inextensible string forces equal accelerations).

### Equilibrium of a particle

A particle is in equilibrium when the net force is zero, $\sum \vec F = 0$, i.e. it's at rest or moving uniformly. Component-wise, $\sum F_x = 0$, $\sum F_y = 0$, $\sum F_z = 0$. Geometrically, three concurrent forces in equilibrium form a closed triangle; $n$ forces form a closed polygon. A classic tool is **Lami's theorem**: for three concurrent forces in equilibrium,

$$\frac{F_1}{\sin\alpha} = \frac{F_2}{\sin\beta} = \frac{F_3}{\sin\gamma}$$

where $\alpha,\beta,\gamma$ are the angles *opposite* each force. Resolving forces into components uses the trig of [[found-10-intro-trig]] and the vectors of [[math-18-vectors]].

### Friction — the hidden force

Press two surfaces together and try to slide them; they resist. **Friction** is the component of the contact force *parallel* to the surfaces, opposing **relative motion** (or the tendency toward it).

**Static friction** $f_s$ acts when there's no sliding yet. It is *self-adjusting*: it grows to exactly match the applied force, keeping the body still — but only up to a limit:

$$f_s \le f_{s,\max} = \mu_s N$$

where $\mu_s$ is the **coefficient of static friction**. Push gently and $f_s$ equals your push; push past $\mu_s N$ and the body breaks free. A crucial JEE point: **static friction is not always $\mu_s N$** — it's only $\mu_s N$ at the verge of slipping. The rest of the time it's whatever is needed (and can be zero).

**Kinetic friction** $f_k$ acts once sliding has begun:

$$f_k = \mu_k N$$

a roughly constant force (independent of speed and of contact area), with $\mu_k < \mu_s$ — which is why an object "jumps" forward the instant it breaks loose. Both frictions oppose *relative* motion, not motion itself: static friction is exactly what pushes a car forward and lets you walk.

**The empirical laws of friction.** These two formulas are summaries of three experimental facts you should be able to recite, because the JEE syllabus names them directly:

1. Friction is **independent of the apparent area of contact** — a brick resists sliding equally on its big face or its small face. (Surprising, but true: real contact happens only at microscopic bumps, whose total area depends on the squeezing force, not the visible footprint.)
2. The limiting (maximum) friction is **proportional to the normal force**, $f_{\max} = \mu N$ — press harder, and it resists harder, in direct proportion.
3. Kinetic friction is **nearly independent of the sliding speed** — once moving, the resisting force barely changes whether you slide slowly or fast.

These are approximations (real surfaces misbehave at extremes), but they hold well enough that every JEE friction problem is built on them.

**Angle of repose / friction.** Tilt a plane until a block just slips. At that angle $\theta_{\max}$, $mg\sin\theta = \mu_s\, mg\cos\theta$, giving

$$\tan\theta_{\max} = \mu_s, \qquad \theta_{\max} = \tan^{-1}\mu_s$$

— independent of mass. **Rolling friction** (a rolling wheel) is far smaller than sliding friction, which is exactly why the wheel changed history.

### Block-on-incline (the canonical setup)

For a block of mass $m$ on a plane inclined at angle $\theta$, resolve gravity along and perpendicular to the surface:

$$mg\sin\theta \;(\text{down the slope}), \qquad mg\cos\theta \;(\text{into the slope}).$$

So $N = mg\cos\theta$ and, if frictionless, $a = g\sin\theta$ down the incline. With friction, kinetic friction $\mu_k N = \mu_k mg\cos\theta$ opposes the slide:

$$a = g(\sin\theta - \mu_k\cos\theta) \quad (\text{sliding down}).$$

### Uniform circular motion — centripetal force

A body moving in a circle of radius $R$ at speed $v$ has acceleration $v^2/R$ pointed *toward the center* (the [[phy-02-kinematics]] result). By the Second Law, *some* real force must supply it:

$$F_c = \frac{mv^2}{R} = m\omega^2 R$$

"Centripetal force" is **not a new force** — it's the *name for whatever real force points inward*: tension for a whirled stone, gravity for a planet (see [[phy-07-gravitation]]), friction for a turning car.

**Car on a level road.** Friction alone supplies the centripetal force, so $\dfrac{mv^2}{R} \le \mu_s N = \mu_s mg$, giving a maximum safe speed

$$v_{\max} = \sqrt{\mu_s R g}.$$

**Banked road.** Tilt the road by $\theta$ and the inward component of the normal force helps. The frictionless "optimum" speed (no friction needed) is

$$v_0 = \sqrt{Rg\tan\theta},$$

and with friction the maximum becomes

$$v_{\max} = \sqrt{Rg\left(\frac{\mu_s + \tan\theta}{1 - \mu_s\tan\theta}\right)}.$$

### Pseudo-forces and non-inertial frames

Newton's laws hold only in **inertial frames**. JEE Advanced explicitly tests *uniformly accelerated frames*. If you insist on working inside a frame accelerating with $\vec a_0$ (a braking bus, a lift), you can keep using $\vec F = m\vec a$ provided you add a fictitious **pseudo-force** on every body:

$$\vec{F}_{\text{pseudo}} = -m\vec{a}_0$$

— opposite to the frame's acceleration. This is why you lurch forward when a bus brakes (the pseudo-force throws you forward) and feel heavier in an upward-accelerating lift. In a lift with upward acceleration $a$, the apparent weight (normal force from the floor) is $N = m(g + a)$; in free fall ($a = -g$), $N = 0$ — weightlessness.

## Worked examples

**Example 1 — Lift / apparent weight.** A $60\,\text{kg}$ person stands on a scale in a lift accelerating *upward* at $2\,\text{m/s}^2$ ($g = 10\,\text{m/s}^2$). What does the scale read?

The scale reads the normal force $N$. Forces on the person: $N$ up, weight $mg$ down. Net upward force $= ma$:
$$N - mg = ma \;\Rightarrow\; N = m(g + a) = 60(10 + 2) = 720\,\text{N}.$$
The "apparent weight" is $720\,\text{N}$, more than the true $600\,\text{N}$ — you feel heavier. (Equivalently, in the lift frame add a downward pseudo-force $ma$, then $N = mg + ma$.)

**Example 2 — Connected blocks over a pulley (Atwood-like).** Masses $m_1 = 3\,\text{kg}$ and $m_2 = 2\,\text{kg}$ hang from a light string over a frictionless pulley. Find the acceleration and the tension. ($g = 10\,\text{m/s}^2$.)

The heavier mass descends, the lighter rises, with the same magnitude $a$ (inextensible string). Tension $T$ is equal throughout. FBDs:
$$m_1 g - T = m_1 a, \qquad T - m_2 g = m_2 a.$$
Add the two equations: $(m_1 - m_2)g = (m_1 + m_2)a$, so
$$a = \frac{(m_1 - m_2)g}{m_1 + m_2} = \frac{(3-2)(10)}{5} = 2\,\text{m/s}^2.$$
Then $T = m_2(g + a) = 2(12) = 24\,\text{N}.$

**Example 3 — Block on a rough incline.** A $4\,\text{kg}$ block sits on a $30^\circ$ incline with $\mu_s = 0.5$, $\mu_k = 0.4$. Does it slide, and if so with what acceleration? ($g = 10\,\text{m/s}^2$.)

Driving force down the slope: $mg\sin\theta = 4(10)(0.5) = 20\,\text{N}$. Maximum static friction: $\mu_s N = \mu_s mg\cos\theta = 0.5(4)(10)(0.866) = 17.3\,\text{N}$. Since $20 > 17.3$, the block **slides**. Now kinetic friction acts:
$$ma = mg\sin\theta - \mu_k mg\cos\theta \;\Rightarrow\; a = g(\sin\theta - \mu_k\cos\theta).$$
$$a = 10(0.5 - 0.4\times 0.866) = 10(0.5 - 0.346) = 1.54\,\text{m/s}^2 \text{ down the incline.}$$

**Example 4 — Momentum / recoil.** A $4\,\text{kg}$ rifle fires a $20\,\text{g}$ bullet at $400\,\text{m/s}$. Find the recoil speed of the rifle, and the impulse on the bullet.

No external horizontal force, so total momentum is conserved (initially zero):
$$0 = m_b v_b + m_r v_r \;\Rightarrow\; v_r = -\frac{m_b v_b}{m_r} = -\frac{0.02 \times 400}{4} = -2\,\text{m/s}.$$
The rifle recoils at $2\,\text{m/s}$ (the minus sign = opposite to the bullet). Impulse on the bullet equals its change in momentum:
$$J = m_b v_b = 0.02 \times 400 = 8\,\text{N·s}.$$
By the Third Law the rifle receives an equal and opposite impulse of $8\,\text{N·s}$.

## Common traps

- **"Centripetal force" is not an extra force.** Never *add* $mv^2/R$ to your free-body diagram. It is the *required net inward force*; set the real inward forces (tension, friction, gravity, normal component) equal to $mv^2/R$.
- **Static friction is not always $\mu_s N$.** It equals the applied parallel force and only reaches $\mu_s N$ at the verge of slipping. Writing $f = \mu_s N$ for a stationary block that isn't about to move is a classic error.
- **Action–reaction never cancel.** They act on *different* bodies. The pair to a book's weight (Earth pulling book) is the book pulling Earth — *not* the table's normal force.
- **Normal force ≠ weight in general.** On an incline $N = mg\cos\theta$; in an accelerating lift $N = m(g\pm a)$; under an extra push it changes again. Always solve for $N$ from the perpendicular equation.
- **Forgetting friction direction reverses on the verge.** Friction opposes *relative tendency*; on a banked road below the optimum speed, friction points *up* the slope, above it, *down*.
- **Mixing up $\mu_s$ and $\mu_k$.** Use $\mu_s$ to decide *whether* it moves; once it's sliding, use $\mu_k$ ($<\mu_s$) for the force.
- **Pseudo-force sign.** It is $-m\vec a_{\text{frame}}$ — *opposite* to the frame's acceleration, applied to every mass inside the frame. Only use it inside a non-inertial frame, never alongside ground-frame analysis.
- **Pulley/string assumptions.** "Light" string ⇒ uniform tension; "frictionless" pulley ⇒ tension unchanged across it; inextensible ⇒ connected bodies share the same acceleration magnitude.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — A block rests on the floor of a lift in free fall. What is the normal force on it, and what is the block's weight?</summary>

The normal force is **zero** ($a = -g$ gives $N = m(g - g) = 0$ — apparent weightlessness), but its true weight $mg$ is *unchanged*. Weight is gravity's pull; apparent weight is the normal force, and they differ whenever the frame accelerates.

</details>

<details class="check"><summary>Checkpoint 2 — A $2\,\text{kg}$ box on a horizontal floor has $\mu_s = 0.4$. You push it horizontally with $5\,\text{N}$. What is the friction force? ($g=10$)</summary>

Maximum static friction is $\mu_s N = 0.4(2)(10) = 8\,\text{N}$. Your $5\,\text{N}$ push is below this, so the box stays put and static friction is exactly $5\,\text{N}$ (it self-adjusts) — **not** $8\,\text{N}$.

</details>

<details class="check"><summary>Checkpoint 3 — Why can a car corner faster on a banked road than on a flat one?</summary>

On a flat road only friction ($\le \mu_s mg$) supplies the inward force. On a banked road the inward component of the *normal force* also contributes, so the required centripetal force can be met at higher speed — $v_{\max} = \sqrt{Rg\frac{\mu_s+\tan\theta}{1-\mu_s\tan\theta}} > \sqrt{\mu_s Rg}$.

</details>

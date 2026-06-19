# Kinematics

> A fielder sprints, judges a falling cricket ball, and catches it without solving a single equation — her brain runs kinematics in real time. Kinematics is the grammar of *how things move*: positions, velocities, accelerations, and the clean relationships between them. It asks **where** and **how fast** and **how changing** — never **why** (that's [[phy-03-laws-of-motion]]). Master it and half of mechanics becomes bookkeeping.

**Prerequisites:** [[phy-01-units-errors]], [[found-09-intro-coordinate]]

## The big idea

Pick a number line and a clock. The **position** $x(t)$ tells you *where* an object is at every instant $t$. That single function contains *everything* about the motion — every velocity, every acceleration is just a way of reading rates off the $x(t)$ graph.

There are really only two operations in this whole chapter:

- **Velocity is how fast position changes** — the *slope* of $x$ vs $t$.
- **Acceleration is how fast velocity changes** — the *slope* of $v$ vs $t$.

Run them backwards (area instead of slope) and you recover displacement from velocity. That's the entire skeleton. The "equations of motion" are just the special case when acceleration is **constant**, and projectiles and circular motion are just this same machinery applied in two dimensions. Build the slope/area intuition first and the formulas will feel inevitable rather than memorised.

## Build-up

### Position, displacement, distance

Fix an **origin** and a positive direction. **Position** is the coordinate $x$ of the object — it carries a sign. After motion from $x_1$ to $x_2$, the **displacement** is

$$\Delta x = x_2 - x_1.$$

Displacement is a **vector**: it has size *and* sign (direction). **Distance** is the *total path length* travelled — always non-negative, never decreasing. They are not the same thing.

Walk $3\text{ m}$ east, then $3\text{ m}$ west back to your start: distance $= 6\text{ m}$, displacement $= 0$. **Distance $\geq |\text{displacement}|$, always**, with equality only when the motion never reverses direction. This one distinction is the single most common JEE trap in the chapter.

In two or three dimensions the position becomes a vector $\vec r = x\,\hat i + y\,\hat j + z\,\hat k$ and displacement is $\Delta\vec r = \vec r_2 - \vec r_1$ (see [[math-18-vectors]]).

### Average vs instantaneous velocity

**Average velocity** over a time interval is displacement divided by elapsed time:

$$\bar v = \frac{\Delta x}{\Delta t} = \frac{x_2 - x_1}{t_2 - t_1}.$$

Note: average velocity uses *displacement*; **average speed** uses *distance*. For the out-and-back walk above, average velocity is $0$ but average speed is not.

Shrink the interval to an instant and you get **instantaneous velocity** — the derivative ([[math-14-differentiation-aod]]):

$$v = \lim_{\Delta t \to 0} \frac{\Delta x}{\Delta t} = \frac{dx}{dt}.$$

Geometrically, $v$ is the **slope of the $x$–$t$ graph** at that instant. Speed is $|v|$.

### Acceleration

**Acceleration** is the rate of change of velocity:

$$a = \frac{dv}{dt} = \frac{d^2x}{dt^2}, \qquad \bar a = \frac{\Delta v}{\Delta t}.$$

It is the **slope of the $v$–$t$ graph**. A useful trick when you want velocity as a function of *position* (not time) is the chain rule:

$$a = \frac{dv}{dt} = \frac{dv}{dx}\frac{dx}{dt} = v\frac{dv}{dx}.$$

This $v\,dv = a\,dx$ form is the seed of the third equation of motion and of all "find speed at this point" problems.

### The three equations of motion (constant $a$)

When acceleration is **constant**, the slope/area picture closes into three algebraic equations. Take $u$ = initial velocity (at $t=0$), $v$ = velocity at time $t$, $s$ = displacement, $a$ = constant acceleration.

**(1) $v = u + at$.** Acceleration is the constant slope of the $v$–$t$ line, so velocity grows linearly: starting value $u$, plus rate $a$ for time $t$. This *is* the definition $a = \Delta v/\Delta t$ rearranged.

**(2) $s = ut + \tfrac{1}{2}at^2$.** Displacement is the **area under the $v$–$t$ graph**. That graph is a straight line from $u$ to $v=u+at$ — a trapezium. Split it into a rectangle of height $u$ (area $ut$) and a triangle of base $t$, height $at$ (area $\tfrac12 \cdot t \cdot at = \tfrac12 at^2$):

$$s = ut + \tfrac{1}{2}at^2.$$

Equivalently, area of trapezium $= \tfrac12(u+v)t$ gives the handy **$s = \dfrac{u+v}{2}\,t$** (displacement = average velocity × time).

**(3) $v^2 = u^2 + 2as$.** Eliminate $t$. From (1), $t = (v-u)/a$. Put it in $s = \tfrac{u+v}{2}t$:

$$s = \frac{u+v}{2}\cdot\frac{v-u}{a} = \frac{v^2-u^2}{2a} \;\Rightarrow\; v^2 = u^2 + 2as.$$

This is the time-free equation — reach for it whenever the problem mentions speed and distance but **not** time. (It's also exactly the integral of $v\,dv = a\,ds$.)

> **Free fall** is just these equations with $a = g \approx 9.8\text{ m s}^{-2}$ directed downward. Choose a sign convention (e.g. up positive $\Rightarrow a = -g$) and *never change it mid-problem*.

### Motion graphs and "area = displacement"

Two graphs, read two ways:

- **$x$–$t$ graph:** its **slope** is velocity. Horizontal $\Rightarrow$ at rest; straight line $\Rightarrow$ constant velocity; curving up $\Rightarrow$ accelerating.
- **$v$–$t$ graph:** its **slope** is acceleration, and the **signed area between the curve and the time axis is the displacement**. Area below the axis (negative velocity) *subtracts*.

The area idea is general — it works for *any* $v(t)$, not just constant $a$, because $s = \int v\,dt$. For non-uniform motion you simply add up the area geometrically (triangles, trapezia) or by integration. A great deal of JEE graph problems are solved purely by computing trapezium areas — no formula needed.

### Relative velocity

Velocity is always measured *relative to a frame*. If A moves with velocity $\vec v_A$ and B with $\vec v_B$ (both in the ground frame), the velocity of **A as seen by B** is

$$\vec v_{AB} = \vec v_A - \vec v_B.$$

In one dimension this is plain subtraction with signs: two cars approaching at $60$ and $40\text{ m s}^{-1}$ close at $60-(-40)=100\text{ m s}^{-1}$. In two dimensions it's vector subtraction — the classic "swimmer crossing a river" and "rain falling on a moving man" problems. Note the antisymmetry $\vec v_{AB} = -\vec v_{BA}$.

To **cross a river** of width $d$ with stream speed $v_r$ and swimmer speed $v_s$ relative to water: aim upstream at angle $\theta$ so the upstream component cancels the stream ($v_s\sin\theta = v_r$) to land straight across; aim straight across ($\theta=0$) to minimise *time* ($t = d/v_s$, but you drift downstream).

### Projectile motion

A projectile near the Earth's surface feels only gravity. The masterstroke: **the horizontal and vertical motions are completely independent.** Decompose the launch velocity $u$ at angle $\theta$ into

$$u_x = u\cos\theta \quad (\text{constant}), \qquad u_y = u\sin\theta \quad (\text{accelerated by } -g).$$

Horizontally there is *no* acceleration, so $x = (u\cos\theta)\,t$. Vertically it's free fall:

$$y = (u\sin\theta)\,t - \tfrac{1}{2}g t^2.$$

Eliminating $t$ gives a **parabola**, $y = x\tan\theta - \dfrac{g x^2}{2u^2\cos^2\theta}$.

Now read off the landmarks (launch and landing at the same height):

- **Time of flight** — set $y=0$: $\;(u\sin\theta)t = \tfrac12 g t^2 \Rightarrow$
$$T = \frac{2u\sin\theta}{g}.$$
- **Maximum height** — at the top $v_y = 0$, so $u\sin\theta = gt_m$ giving $t_m = T/2$; using $v_y^2 = u_y^2 - 2gH$ with $v_y=0$:
$$H = \frac{u^2\sin^2\theta}{2g}.$$
- **Horizontal range** — horizontal distance in time $T$:
$$R = u\cos\theta \cdot T = \frac{u^2\sin 2\theta}{g}.$$

Because $\sin 2\theta$ peaks at $2\theta = 90^\circ$, **range is maximum at $\theta = 45^\circ$**, where $R_{\max} = u^2/g$. Also, complementary angles ($\theta$ and $90^\circ-\theta$) give the *same* range. At the topmost point the **vertical velocity is zero but the horizontal velocity $u\cos\theta$ and the acceleration $g$ are still very much present** — gravity never switches off.

### Uniform circular motion

An object going around a circle of radius $r$ at constant *speed* $v$ is still **accelerating**, because its velocity direction is constantly changing. The velocity is always tangent to the circle; the acceleration points straight to the **centre** — hence **centripetal** ("centre-seeking"). Its magnitude is

$$a_c = \frac{v^2}{r} = \omega^2 r, \qquad \omega = \frac{v}{r} = \frac{2\pi}{T},$$

where $\omega$ is the angular velocity (rad s$^{-1}$) and $T$ the period. The geometry: in time $\Delta t$ the velocity vector turns through the same angle as the position vector, so $|\Delta \vec v| = v\,\omega\,\Delta t$, giving $a = |\Delta\vec v|/\Delta t = v\omega = v^2/r$. This acceleration needs a real force to supply it — the bridge to [[phy-03-laws-of-motion]] and later [[phy-06-rotation]].

## Worked examples

**Example 1 — equations of motion (free fall).** A ball is thrown straight up at $20\text{ m s}^{-1}$. Take $g = 10\text{ m s}^{-2}$. Find (a) the maximum height and (b) the total time before it returns to the thrower's hand.

Take **up as positive**, so $a = -g = -10$, $u = +20$.

(a) At the top $v = 0$. Use $v^2 = u^2 + 2as$:
$$0 = 20^2 + 2(-10)s \Rightarrow s = \frac{400}{20} = 20\text{ m}.$$

(b) Return means net displacement $s = 0$. Use $s = ut + \tfrac12 at^2$:
$$0 = 20t - 5t^2 = 5t(4 - t) \Rightarrow t = 0 \text{ or } t = 4\text{ s}.$$
The ball is back after $\boxed{4\text{ s}}$, reaching $\boxed{20\text{ m}}$ at the halfway time $2\text{ s}$ — by symmetry, time up equals time down.

**Example 2 — projectile.** A stone is launched at $u = 25\text{ m s}^{-1}$ at $\theta = 37^\circ$ above horizontal ($\sin 37^\circ = 0.6,\ \cos 37^\circ = 0.8$), $g=10$. Find the time of flight, maximum height, range, and the speed at the highest point.

Components: $u_x = 25(0.8) = 20$, $u_y = 25(0.6) = 15\text{ m s}^{-1}$.

$$T = \frac{2u_y}{g} = \frac{2(15)}{10} = 3\text{ s}.$$
$$H = \frac{u_y^2}{2g} = \frac{15^2}{20} = \frac{225}{20} = 11.25\text{ m}.$$
$$R = u_x\,T = 20 \times 3 = 60\text{ m}.$$

At the highest point $v_y = 0$, so the speed is just the (unchanged) horizontal component $u_x = \boxed{20\text{ m s}^{-1}}$ — *not* zero. A frequent slip is to write "speed = 0 at the top."

**Example 3 — relative velocity (rain–man).** Rain falls vertically at $10\text{ m s}^{-1}$. A man runs horizontally at $10\text{ m s}^{-1}$. At what angle from the vertical must he tilt his umbrella, and how fast does the rain hit him?

Work in the **man's frame**. Velocity of rain *relative to man*:
$$\vec v_{rm} = \vec v_r - \vec v_m.$$
Take $x$ = direction of running, $y$ = up. $\vec v_r = (0,\,-10)$, $\vec v_m = (10,\,0)$, so
$$\vec v_{rm} = (0-10,\ -10-0) = (-10,\,-10).$$
This points down *and backward*, so to the running man rain appears to come **from the front** at
$$|\vec v_{rm}| = \sqrt{10^2 + 10^2} = 10\sqrt2 \approx 14.1\text{ m s}^{-1},$$
at angle $\tan^{-1}(10/10) = 45^\circ$ from the vertical. He tilts the umbrella $45^\circ$ **forward**.

**Example 4 — graph based.** A particle's $v$–$t$ graph is a straight line: $v = 8\text{ m s}^{-1}$ at $t=0$, falling uniformly to $v = -4\text{ m s}^{-1}$ at $t = 6\text{ s}$. Find (a) the acceleration, (b) the displacement, and (c) the total distance travelled in $6\text{ s}$.

(a) Slope: $a = \dfrac{-4 - 8}{6 - 0} = -2\text{ m s}^{-2}$ (constant).

(b) **Displacement = signed area.** The line crosses $v=0$ when $0 = 8 - 2t \Rightarrow t = 4\text{ s}$.
- From $0$ to $4\text{ s}$: a triangle above the axis, area $= \tfrac12 (4)(8) = +16\text{ m}$.
- From $4$ to $6\text{ s}$: a triangle below the axis, height $4$, base $2$, area $= \tfrac12(2)(4) = -4\text{ m}$.

Displacement $= 16 - 4 = \boxed{+12\text{ m}}$.

(c) **Distance = total *unsigned* area** $= 16 + 4 = \boxed{20\text{ m}}$. The particle went forward $16\text{ m}$, reversed, and came back $4\text{ m}$. Displacement and distance differ precisely because the velocity changed sign — the lesson of Example 4 in one line.

## Common traps

- **Distance $\neq$ displacement, speed $\neq$ velocity.** Whenever the motion reverses direction, they split. Average *velocity* uses displacement; average *speed* uses path length.
- **The three equations of motion require *constant* acceleration.** If $a$ varies with time or position, you must integrate ($v = \int a\,dt$, $x = \int v\,dt$, or $v\,dv = a\,dx$) — plugging into $v=u+at$ is simply wrong.
- **Sign conventions.** Choose one positive direction at the start and apply it to *every* vector quantity ($u, v, a, s$). Most "free fall" errors are a stray sign on $g$.
- **Gravity at the top of a trajectory.** At the apex the *vertical velocity* is zero, but $g$ still acts and the horizontal velocity is unchanged. The acceleration is never zero in projectile motion.
- **Adding speeds instead of velocities in relative-motion problems.** Relative velocity is a *vector* subtraction $\vec v_{AB}=\vec v_A-\vec v_B$; remember the signs/components, not just magnitudes.
- **Thinking uniform circular motion is unaccelerated.** Constant *speed* still means changing velocity *direction*, so there is a centripetal acceleration $v^2/r$ at every instant.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — A car covers the first half of a journey at $20\text{ m s}^{-1}$ and the second half (equal distance) at $30\text{ m s}^{-1}$. What is its average speed?</summary>

Average speed = total distance / total time, **not** the arithmetic mean. Let each half be $d$.
Time $= \dfrac{d}{20} + \dfrac{d}{30} = \dfrac{3d + 2d}{60} = \dfrac{5d}{60} = \dfrac{d}{12}$ for total distance $2d$.
$$\bar v = \frac{2d}{d/12} = 24\text{ m s}^{-1}.$$
This is the **harmonic mean** $\dfrac{2(20)(30)}{20+30}$, not $25$. (Equal-*time* halves would give the arithmetic mean $25$; equal-*distance* halves give the harmonic mean.)

</details>

<details class="check"><summary>Checkpoint 2 — Two projectiles are launched with the same speed at $30^\circ$ and $60^\circ$. Which travels farther, and which stays in the air longer?</summary>

**Range:** $R \propto \sin 2\theta$. Both give $\sin 60^\circ = \sin 120^\circ$, so the **ranges are equal** (complementary angles).
**Time of flight:** $T \propto \sin\theta$, and $\sin 60^\circ > \sin 30^\circ$, so the **$60^\circ$ shot stays up longer** (and rises higher). Same range, different airtime.

</details>

<details class="check"><summary>Checkpoint 3 — On a $v$–$t$ graph a particle moves with $v = +6\text{ m s}^{-1}$ for $2\text{ s}$, then $v = -6\text{ m s}^{-1}$ for $2\text{ s}$. Find its displacement and the distance travelled.</summary>

**Displacement** = signed area $= (+6)(2) + (-6)(2) = 12 - 12 = 0\text{ m}$.
**Distance** = total unsigned area $= 12 + 12 = 24\text{ m}$.
It went out $12\text{ m}$ and returned exactly to start — zero displacement, $24\text{ m}$ of path. The textbook illustration of why the two quantities are not interchangeable.

</details>

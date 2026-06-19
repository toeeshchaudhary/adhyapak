# Gravitation

> The same force that pulls an apple off a tree holds the Moon in its orbit, keeps GPS satellites circling overhead, and binds the entire galaxy together — and it all follows from one tiny equation with a $1/r^2$ in it. Newton's genius was realizing that "falling" and "orbiting" are the *same thing*: the Moon is perpetually falling toward Earth, it just keeps missing.

**Prerequisites:** [[phy-04-work-energy-power]]

## The big idea

Every chunk of matter in the universe tugs on every other chunk. Two masses, $m_1$ and $m_2$, separated by a distance $r$, attract each other along the line joining them with a force

$$F = \frac{G m_1 m_2}{r^2}, \qquad G = 6.67\times 10^{-11}\ \text{N m}^2\,\text{kg}^{-2}.$$

That's it. That's the whole law. Three things to feel in your bones before we build:

1. **It's always attractive.** Gravity never pushes. (Contrast this with [[phy-15-electrostatics]], where charges can repel.)
2. **It's an inverse-square law.** Double the distance, the force drops to a *quarter*. This $1/r^2$ is the secret engine behind every result in this chapter — orbits, escape, Kepler's laws, all of it.
3. **$G$ is absurdly small.** Gravity is by far the *weakest* of nature's forces. You don't feel your friend gravitationally pulling you because $G$ is microscopic — gravity only becomes a giant when one of the masses is planet-sized.

The chapter is really two stories braided together. **Story one:** how things fall near Earth's surface (where $g \approx 9.8\ \text{m/s}^2$) and how that $g$ changes with altitude and depth. **Story two:** how things *orbit* — satellites, moons, planets — governed by Kepler's three laws, which Newton showed are just consequences of that one $1/r^2$ force.

## Build-up

### Newton's universal law in vector form

The scalar $F = Gm_1m_2/r^2$ tells you the *magnitude*. To do real problems with several masses, you need the direction too. The force on $m_1$ **due to** $m_2$ is

$$\vec{F}_{12} = -\frac{G m_1 m_2}{r^2}\,\hat{r}_{12},$$

where $\hat{r}_{12}$ points *from* $m_1$ *to* $m_2$ and the minus sign makes the force point *toward* $m_2$ (attraction). By Newton's third law (see [[phy-03-laws-of-motion]]), $\vec{F}_{21} = -\vec{F}_{12}$ — equal and opposite.

**Superposition.** Gravity adds like vectors. If several masses $M_1, M_2, \dots$ pull on a mass $m$, the net force is just the vector sum:

$$\vec{F}_{\text{net}} = \sum_i \vec{F}_i.$$

Each mass pulls independently, blind to the others. This is why symmetric arrangements (an equilateral triangle, a square) often give *zero* net force at the centre — the pulls cancel pairwise. Vector addition here leans on [[math-18-vectors]].

### The shell theorem — why we can treat planets as points

Real objects aren't points. So why do we write $F = Gm_1m_2/r^2$ for the Earth and an apple? Because of two beautiful results Newton proved (with calculus you'll meet in [[math-15-integrals]]):

1. **A uniform spherical shell attracts an outside point mass as if all its mass were concentrated at its centre.** The sideways components from different parts of the shell cancel; only the inward component survives, and it adds up to exactly $GMm/r^2$.
2. **A uniform spherical shell exerts *zero* force on a mass placed *anywhere inside* it.** The near wall is small but close; the far wall is large but distant — and $1/r^2$ makes these *exactly* cancel.

Stack shells like onion layers and you get a solid sphere. So a uniform sphere (or anything spherically symmetric, like the idealised Earth) pulls external objects as though it were a point at its centre. This is the licence that turns "the Earth" into "a point of mass $M_E$." Note: gravity is **not shieldable** — unlike a metal shell that blocks electric fields, the gravitational shell doesn't screen *outside* masses from a mass inside.

### Acceleration due to gravity, $g$

On the surface, a mass $m$ feels $F = GM_E m / R_E^2$. By $F = mg$ (Newton's second law), the *acceleration* is

$$\boxed{g = \frac{GM_E}{R_E^2}}.$$

Crucially $g$ doesn't depend on $m$ — a feather and a hammer fall identically in vacuum (Galileo's famous insight). Rearranged, $GM_E = gR_E^2$, a substitution worth memorizing: it lets you replace the messy product $GM_E$ with the friendly $gR_E^2$ in almost any formula.

**Above the surface (altitude $h$):** distance from centre becomes $R_E + h$, so

$$g(h) = \frac{GM_E}{(R_E+h)^2} = \frac{g}{(1+h/R_E)^2}.$$

For $h \ll R_E$, binomial-expand (see [[math-06-binomial]]):

$$g(h) \approx g\left(1 - \frac{2h}{R_E}\right).$$

**Below the surface (depth $d$):** here the shell theorem earns its keep. Only the sphere *inside* your radius pulls you; the shell *above* you contributes nothing. With uniform density, the interior mass scales as radius cubed, and the algebra gives

$$g(d) = g\left(1 - \frac{d}{R_E}\right).$$

So $g$ is **maximum at the surface** and falls off whether you go up *or* down. At the very centre, $g = 0$ (you're inside every shell). Two extra wrinkles JEE loves: **Earth's rotation** reduces effective $g$ by $\omega^2 R_E\cos^2\lambda$ at latitude $\lambda$ (zero at the poles, max at the equator), and the equatorial **bulge** makes $R$ slightly larger at the equator, again lowering $g$ there.

### Gravitational field $\vec{g}$ — force per unit mass

Instead of asking "what force on *this* mass," define the **field** as the force a unit test mass would feel:

$$\vec{E}_g = \frac{\vec{F}}{m}, \qquad |\vec{E}_g| = \frac{GM}{r^2}\ \text{(for a point/sphere)}.$$

The field of a point mass points radially inward with magnitude $GM/r^2$ — numerically the same thing as "$g$" at that location. This field picture is the direct cousin of the electric field in [[phy-15-electrostatics]]; gravity and electrostatics share the same $1/r^2$ skeleton, so many results transplant directly. Useful field results to know:

- **Solid sphere, inside** ($r < R$): $E_g = \dfrac{GM r}{R^3}$ (grows linearly from centre).
- **Solid sphere, outside** ($r > R$): $E_g = \dfrac{GM}{r^2}$.
- **Ring of mass $M$, radius $a$, on its axis at distance $x$:** $E_g = \dfrac{GMx}{(a^2+x^2)^{3/2}}$.
- **Shell, inside:** $E_g = 0$; **outside:** $E_g = GM/r^2$.

### Gravitational potential energy — the $-GMm/r$ that replaces $mgh$

Gravity is a **conservative force**, so it has a potential energy (recall [[phy-04-work-energy-power]]). Near the surface we wrote $U = mgh$, but that assumes $g$ is constant — false once you go far. The honest formula, integrating $F = GMm/r^2$ from infinity inward, is

$$\boxed{U(r) = -\frac{GMm}{r}}, \qquad U(\infty) = 0.$$

Why negative? We *choose* $U = 0$ at infinity (the natural zero — masses infinitely far apart don't interact). To bring a mass in from infinity, gravity does positive work, so the system's PE *drops below zero*. The deeper you are in the well, the more negative your PE. Only **differences** in PE are physical; the negative sign is a bookkeeping choice, but a standard one.

For a **system of particles**, sum over every distinct *pair*:

$$U_{\text{system}} = -G\sum_{\text{pairs}} \frac{m_i m_j}{r_{ij}}.$$

A square of four equal masses $m$, side $l$: four edge-pairs at $l$ and two diagonal-pairs at $\sqrt{2}\,l$, giving $U = -\dfrac{Gm^2}{l}\left(4 + \dfrac{2}{\sqrt 2}\right) = -5.41\,\dfrac{Gm^2}{l}$.

### Gravitational potential $V$ — PE per unit mass

Just as field is force-per-mass, **potential** is PE-per-mass:

$$V(r) = \frac{U}{m} = -\frac{GM}{r}\ \text{(point mass)}, \qquad U = mV.$$

Potential is a *scalar* — no direction, so you just add the numbers from each source (much easier than adding field vectors). The field is the negative gradient of potential: $E_g = -\dfrac{dV}{dr}$. Key potentials:

- **Point mass / outside a sphere:** $V = -GM/r$.
- **Shell** (radius $R$): outside $V = -GM/r$; **inside, $V = -GM/R$ is constant** (so field is zero inside — constant potential means no gradient).
- **Solid sphere, inside** ($r<R$): $V = -\dfrac{GM}{2R^3}(3R^2 - r^2)$; at the centre $V_{\text{centre}} = -\dfrac{3GM}{2R}$.

### Escape speed — how fast to break free forever

Throw something up; it comes back. Throw it faster; it goes higher. Is there a speed so fast it *never* returns? Use energy conservation. To "escape" means reaching infinity ($U = 0$) with at least zero KE. So minimum escape happens when total energy $= 0$:

$$\frac{1}{2}mv_e^2 - \frac{GM_E m}{R_E} = 0 \quad\Longrightarrow\quad \boxed{v_e = \sqrt{\frac{2GM_E}{R_E}} = \sqrt{2gR_E}}.$$

For Earth: $v_e \approx 11.2\ \text{km/s}$. Notice it's **independent of the projectile's mass** and of the *direction* you throw it (energy is a scalar — direction doesn't enter). It does depend on the planet's $M$ and $R$: the Moon's escape speed is only $2.3\ \text{km/s}$, which is *why the Moon has no atmosphere* — gas molecules outrun its gravity. A tidy relation worth knowing: $v_e = \sqrt{2}\,v_o$, where $v_o$ is the orbital speed at the surface.

### Earth satellites — orbital speed, period, and a "black hole" of energies

A satellite in a circular orbit at radius $r = R_E + h$ needs centripetal force $mv_o^2/r$, supplied entirely by gravity $GM_E m/r^2$. Equate them ($m$ cancels — orbits don't care about the satellite's mass):

$$\boxed{v_o = \sqrt{\frac{GM_E}{r}}}.$$

Higher orbits are *slower*. The period follows from $v_o = 2\pi r/T$:

$$T^2 = \frac{4\pi^2}{GM_E}\,r^3 \quad\text{(Kepler's third law for satellites)}.$$

**Energies of the orbit** — a result JEE drills relentlessly:

$$K = \frac{1}{2}mv_o^2 = +\frac{GM_E m}{2r}, \qquad U = -\frac{GM_E m}{r}, \qquad E = K + U = -\frac{GM_E m}{2r}.$$

Memorize the pattern: $\;U = -2K$, and $\;E = -K = \tfrac{1}{2}U$. Total energy is **negative** — that's the signature of a *bound* orbit. If you pumped in enough energy to make $E \ge 0$, the satellite would escape. (For elliptical orbits, replace $r$ by the semi-major axis $a$: $E = -GM_E m/2a$.)

> **The slingshot paradox.** To move a satellite to a *higher* orbit you must add energy, yet it ends up moving *slower*. The added energy goes into climbing out of the well (raising $U$); KE actually drops. Don't let this surprise you — it's baked into $E = -K$.

**Geostationary satellite.** A satellite whose period matches Earth's rotation ($T = 24\ \text{h}$, equatorial, west-to-east) hangs over a fixed spot. Plug $T$ into Kepler's law to get $r \approx 42{,}000\ \text{km}$ (about $36{,}000\ \text{km}$ above the surface). This is why TV dishes point at one fixed direction in the sky.

**Weightlessness.** Astronauts float not because gravity is absent (it's nearly full strength up there!) but because they and the station are in *free fall* together — the floor falls away as fast as they do, so there's no normal force. "Weightlessness" = zero normal force, not zero gravity.

### Kepler's three laws — and why they follow from $1/r^2$

Kepler distilled them from Tycho Brahe's data *before* Newton; Newton then derived them from his force law.

1. **Law of orbits.** Every planet moves in an **ellipse** with the Sun at one **focus** (a circle is the special case of equal foci). Closest point = *perihelion*, farthest = *aphelion*. The geometry of ellipses connects to [[math-12-conics]].
2. **Law of areas.** The line from Sun to planet **sweeps equal areas in equal times**. This is nothing but **conservation of angular momentum** (see [[phy-06-rotation]]): since gravity is a *central* force (always along the radius), it exerts no torque about the Sun, so $L = mvr_\perp$ stays constant. Consequence: planets move *faster* near the Sun, slower when far. Combining $L = mr_P v_P = mr_A v_A$ gives $v_P r_P = v_A r_A$ (at peri/aphelion the velocity is perpendicular to the radius). This law is *not* special to $1/r^2$; it holds for **any** central force.
3. **Law of periods.** $T^2 \propto a^3$, where $a$ is the semi-major axis. For circular orbits this is exactly the $T^2 = (4\pi^2/GM)r^3$ we derived. *This* law is the one that genuinely needs the inverse-square law. It lets you "weigh" the Sun or a planet from a satellite's $T$ and $r$.

For an ellipse, total energy still obeys $E = -GMm/2a$, and angular momentum links to the semi-minor axis. But for JEE the workhorses are: $T^2\propto a^3$, $L$ conserved (so $v_P r_P = v_A r_A$), and $E$ conserved between any two points.

## Worked examples

**Example 1 — net force from a symmetric arrangement.** Three equal masses $m$ sit at the vertices of an equilateral triangle. Find the net gravitational force on a mass $M$ placed at the centroid, distance $\ell$ from each vertex.

Each vertex pulls $M$ with magnitude $F_0 = GMm/\ell^2$, directed toward that vertex. The three pulls point at $120^\circ$ to each other. Three equal vectors at $120^\circ$ sum to **zero** (they form a closed triangle). So $\vec{F}_{\text{net}} = 0$. The slick way: symmetry. Any non-zero answer would have to point "somewhere," but rotating the figure by $120^\circ$ maps it to itself, so no direction is special — the only rotation-invariant vector is zero.

**Example 2 — comparing weight at height and depth.** A body weighs $W = 250\ \text{N}$ on Earth's surface. What does it weigh (a) at altitude $h = R_E/2$, (b) at depth $d = R_E/2$? Assume uniform density.

(a) At altitude: $\;g(h) = \dfrac{g}{(1+h/R_E)^2} = \dfrac{g}{(1+1/2)^2} = \dfrac{g}{9/4} = \dfrac{4g}{9}.$
So weight $= \dfrac{4}{9}\times 250 \approx 111\ \text{N}.$

(b) At depth: $\;g(d) = g\left(1 - \dfrac{d}{R_E}\right) = g\left(1 - \tfrac{1}{2}\right) = \dfrac{g}{2}.$
So weight $= \tfrac{1}{2}\times 250 = 125\ \text{N}.$

Notice that at the *same* fractional distance, going up costs you more $g$ than going down — the inverse-square fall-off above is steeper than the linear fall-off below.

**Example 3 — energy to lift a satellite to a higher orbit.** A $400\ \text{kg}$ satellite orbits at radius $2R_E$. How much energy is needed to move it to a circular orbit of radius $4R_E$? Use $E = -GM_E m/2r$ and $GM_E = gR_E^2$.

$$E_i = -\frac{GM_E m}{2(2R_E)} = -\frac{GM_E m}{4R_E}, \qquad E_f = -\frac{GM_E m}{2(4R_E)} = -\frac{GM_E m}{8R_E}.$$

$$\Delta E = E_f - E_i = -\frac{GM_E m}{8R_E} + \frac{GM_E m}{4R_E} = \frac{GM_E m}{8R_E} = \frac{g R_E^2 m}{8R_E} = \frac{g m R_E}{8}.$$

Plug in $g = 9.81$, $m = 400$, $R_E = 6.37\times10^6$:

$$\Delta E = \frac{9.81 \times 400 \times 6.37\times 10^6}{8} \approx 3.13\times 10^9\ \text{J}.$$

Bonus check on the "slower-when-higher" theme: $\Delta K = K_f - K_i$. Since $K = -E$, $\;\Delta K = -\Delta E = -3.13\times10^9\ \text{J}$ — the satellite ends up with *less* KE. And $\Delta U = 2\Delta E = +6.25\times10^9\ \text{J}$.

**Example 4 — neutral point and minimum projection speed.** Two fixed uniform spheres, masses $M$ and $4M$, radii both $R$, centres $6R$ apart. A projectile of mass $m$ is fired from the surface of $M$ straight toward $4M$. Find the minimum launch speed to just reach $4M$.

First, the **neutral point** $N$ where the two pulls cancel. Let it be distance $r$ from $M$'s centre:

$$\frac{GMm}{r^2} = \frac{G(4M)m}{(6R-r)^2} \;\Rightarrow\; (6R-r)^2 = 4r^2 \;\Rightarrow\; 6R - r = 2r \;\Rightarrow\; r = 2R.$$

(The root $r=-6R$ is unphysical.) Past $N$, the bigger sphere takes over and pulls the projectile the rest of the way for free — so "minimum speed" just means *barely reaching $N$ with zero velocity*. Conserve energy from $M$'s surface (distance $R$ from $M$, distance $5R$ from $4M$) to $N$ (distance $2R$ from $M$, distance $4R$ from $4M$):

$$\frac{1}{2}mv^2 - \frac{GMm}{R} - \frac{4GMm}{5R} = 0 - \frac{GMm}{2R} - \frac{4GMm}{4R}.$$

Cancel $m$ and tidy:

$$\frac{1}{2}v^2 = \frac{GM}{R} + \frac{4GM}{5R} - \frac{GM}{2R} - \frac{GM}{R} = \frac{GM}{R}\left(\frac{4}{5} - \frac{1}{2}\right) = \frac{GM}{R}\cdot\frac{3}{10}.$$

$$v = \sqrt{\frac{3GM}{5R}}.$$

The key insight — *aim only for the neutral point, gravity finishes the job* — is a recurring JEE trick.

## Common traps

- **Forgetting the sign on PE.** Gravitational PE is $-GMm/r$, **negative**. Writing $+GMm/r$ flips every escape/orbit energy calculation. The zero is at infinity, and bound states are below it.
- **Using $mgh$ when $h$ is large.** $U = mgh$ is only the small-$h$ approximation of $-GMm/r$. For satellites, rockets going far, or any problem comparing surface to orbit, use $-GMm/r$.
- **Treating $g$ above and below the surface the same way.** Above: $g \propto 1/(R+h)^2$ (inverse-square). Below: $g \propto (R-d)$ (linear). They are *different* functions. Mixing them is a classic error.
- **Thinking escape speed depends on direction or mass.** It depends only on $M$ and $R$ of the planet. Energy is a scalar; throwing sideways vs. straight up needs the *same* escape speed (ignoring air/rotation).
- **Confusing "weightless" with "no gravity."** Orbiting astronauts have nearly full gravity; they're weightless because they're in free fall (zero normal force).
- **Assuming higher orbit = faster.** Higher orbits are *slower* ($v_o\propto 1/\sqrt r$) but have *more* total energy. KE and $E$ move in opposite directions because $E = -K$.
- **Adding fields as scalars or potentials as vectors.** Field $\vec{E}_g$ is a **vector** (add componentwise); potential $V$ is a **scalar** (just add). Don't swap them.
- **Plugging the wrong distance into Kepler's third law for ellipses.** Use the **semi-major axis** $a$, not the perihelion or aphelion distance.
- **Net force vs. net field inside a shell.** Inside a shell, field (and force) is zero, but the *potential* is non-zero and constant ($-GM/R$). "No force" $\ne$ "no potential."

## Checkpoints

<details class="check"><summary>Checkpoint 1 — At what height $h$ above Earth's surface does $g$ drop to one-fourth of its surface value?</summary>

$g(h) = g/(1+h/R_E)^2 = g/4$ requires $(1+h/R_E)^2 = 4$, so $1 + h/R_E = 2$, giving $h = R_E$. One Earth-radius up, gravity is quartered — because you've doubled your distance from the centre and $g\propto 1/r^2$.

</details>

<details class="check"><summary>Checkpoint 2 — A satellite's orbital radius is increased. Does its speed increase or decrease? Does its total energy increase or decrease?</summary>

Speed **decreases** ($v_o = \sqrt{GM/r} \propto 1/\sqrt r$), but total energy **increases** (becomes less negative: $E = -GMm/2r$). You must *add* energy to reach a higher, slower orbit — the energy goes into climbing the potential well, and KE actually falls.

</details>

<details class="check"><summary>Checkpoint 3 — Why is the escape speed exactly $\sqrt{2}$ times the orbital speed at the same radius?</summary>

Orbital: $v_o = \sqrt{GM/r}$. Escape: $v_e = \sqrt{2GM/r}$. Ratio $v_e/v_o = \sqrt 2$. Physically, escape demands total energy $\ge 0$, i.e. KE $\ge |U| = GMm/r$, which is *twice* the orbital KE ($\tfrac12 GMm/r$). Doubling the KE multiplies speed by $\sqrt 2$.

</details>

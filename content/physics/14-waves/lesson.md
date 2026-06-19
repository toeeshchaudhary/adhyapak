# Waves

> Drop a pebble in a pond and rings race outward — yet a floating cork just bobs in place: nothing *travels* but the disturbance. That single idea — patterns that carry energy without carrying matter — is how your voice reaches a friend, how a sitar string sings, and how a radar gun clocks a speeding car.

**Prerequisites:** [[phy-13-shm]]

## The big idea

A **wave** is a travelling pattern of disturbance. The medium (water, air, a string) stays put on average — each little piece just **oscillates about its own equilibrium**, exactly like the masses-on-springs of [[phy-13-shm]]. What moves is the *shape* of the disturbance, and with it **energy and information**.

The key mental picture: a wave is a whole *crowd* of [[phy-13-shm]] oscillators, each coupled to its neighbours by elastic forces. When one swings, it tugs the next, which tugs the next — and the swing-pattern marches down the line. The crowd never goes anywhere; the *Mexican wave* in a stadium does.

Two things define every mechanical wave:

- an **inertia** (mass that resists acceleration — string's mass-per-length, air's density),
- an **elasticity** (a restoring force that pulls displaced bits back — string tension, gas bulk modulus).

Inertia and elasticity together fix the **speed**. Everything in this chapter flows from this.

## Build-up

### Transverse vs longitudinal

Each medium particle oscillates — but in which *direction* relative to the wave's travel?

- **Transverse:** particles move **perpendicular** to propagation. A string jerked up-and-down sends a sideways ripple down its length. Light is transverse too (see [[phy-22-em-waves]]).
- **Longitudinal:** particles move **along** propagation. Sound is a chain of **compressions** (air bunched up, high pressure) and **rarefactions** (air spread out, low pressure) sliding forward.

A medium needs **shear elasticity** to carry transverse waves, so transverse waves travel only in **solids** (and on stretched strings / liquid surfaces). Longitudinal waves need only **bulk elasticity** (resistance to compression), which *every* medium has — so sound runs through solids, liquids, and gases alike. In steel, both kinds coexist; in air, only longitudinal.

### The travelling-wave equation

We want one function $y(x,t)$ that gives the displacement of the particle at position $x$ at time $t$. For a sinusoidal wave moving in the $+x$ direction:

$$y(x,t) = a\sin(kx - \omega t + \phi)$$

- $a$ = **amplitude** (max displacement),
- $k = \dfrac{2\pi}{\lambda}$ = **angular wave number** (rad/m); $\lambda$ = **wavelength**, the repeat distance,
- $\omega = \dfrac{2\pi}{T} = 2\pi\nu$ = **angular frequency**; $T$ = period, $\nu$ = frequency (Hz),
- $kx - \omega t + \phi$ = **phase**; $\phi$ = initial phase constant.

**Why does this *travel*?** Freeze time ($t = t_0$): you see a sine curve frozen in space. Freeze position ($x = x_0$): that particle does pure [[phy-13-shm]] in time. Now ask the crest to stay a crest: its phase must be constant, so as $t$ grows, $x$ must grow to compensate. The pattern slides right. A wave going in $-x$ instead reads $y = a\sin(kx + \omega t + \phi)$ — note the **sign between the two terms** tells you the direction. Quite generally, **any** function of the form $y = f(x - vt)$ is a wave moving right at speed $v$, and $f(x + vt)$ moves left.

### Wave speed — the master relation

In one period $T$ the pattern advances exactly one wavelength $\lambda$, so

$$\boxed{v = \frac{\lambda}{T} = \lambda\nu = \frac{\omega}{k}}$$

This is **geometry**, true for *every* progressive wave. But what *sets* $v$? The medium does — through its inertia and elasticity. The source picks $\nu$; the medium then fixes $\lambda$ via $\lambda = v/\nu$.

**Particle velocity vs wave velocity — don't confuse them.** The wave speed $v$ is how fast the *pattern* moves. The *particle* speed is

$$v_p = \frac{\partial y}{\partial t} = -a\omega\cos(kx-\omega t),$$

oscillating, max value $a\omega$. The slope of the string is $\dfrac{\partial y}{\partial x} = ak\cos(\dots)$, and dividing gives the beautiful identity

$$v_p = -v\,\frac{\partial y}{\partial x},$$

transverse particle velocity $=$ $-$(wave speed)$\times$(slope). Useful for "find the velocity of the point at this instant" questions.

### Speed on a stretched string

Restoring force = tension $T$; inertia = **linear mass density** $\mu = m/L$. By dimensions, $T/\mu$ has units of (speed)$^2$, and the exact derivation gives constant $1$:

$$\boxed{v = \sqrt{\frac{T}{\mu}}}$$

This rests on the elasticity ideas of [[phy-08-elasticity]] — tension is the string's restoring stress. Pull tighter (more $T$) → faster; use a heavier string (more $\mu$) → slower. This is *why* a guitar's thick low strings sound deep and tightening a peg raises the pitch.

### Speed of sound — Newton, then Laplace

Sound in a fluid: elasticity = **bulk modulus** $B$ (from [[phy-09-fluids]] / [[phy-08-elasticity]]), inertia = density $\rho$:

$$v = \sqrt{\frac{B}{\rho}}$$

In a thin solid bar it's Young's modulus instead: $v = \sqrt{Y/\rho}$.

**Newton** assumed the compressions are **isothermal** (slow enough for heat to flow out), giving $B = P$ and $v = \sqrt{P/\rho}$. This predicts $\approx 280\ \text{m/s}$ for air at STP — about **15% too low**.

**Laplace** fixed it: sound oscillations are too fast for heat exchange — they're **adiabatic** (recall [[phy-11-thermodynamics]]). For an adiabatic process $PV^\gamma = \text{const}$, so the relevant modulus is $B_{\text{ad}} = \gamma P$, and

$$\boxed{v = \sqrt{\frac{\gamma P}{\rho}}}$$

This gives $331\ \text{m/s}$ — bang on. Using the ideal-gas law $PV = nRT$ (see [[phy-12-kinetic-theory]]), write $P/\rho = RT/M$ ($M$ = molar mass), so

$$v = \sqrt{\frac{\gamma RT}{M}}.$$

Read off the consequences instantly: $v$ is **independent of pressure** (at fixed $T$, $P/\rho$ is constant), $\propto \sqrt{T}$ (in kelvin — so $v$ rises about $0.6\ \text{m/s}$ per °C near room temperature), and rises with **humidity** (moist air is lighter, smaller $M$).

### Superposition and interference

When two waves overlap, the net displacement is the **algebraic sum**:

$$y(x,t) = y_1(x,t) + y_2(x,t).$$

Each wave passes through the other unchanged — they only *add* during overlap. Take two waves on a string, same $a$, $\omega$, $k$, but a phase difference $\phi$:

$$y_1 = a\sin(kx-\omega t),\qquad y_2 = a\sin(kx-\omega t+\phi).$$

Using $\sin A + \sin B = 2\sin\frac{A+B}{2}\cos\frac{A-B}{2}$:

$$y = \underbrace{2a\cos\frac{\phi}{2}}_{\text{resultant amplitude}}\ \sin\!\left(kx-\omega t+\frac{\phi}{2}\right).$$

So the resultant amplitude is

$$\boxed{A = 2a\cos\frac{\phi}{2}}$$

- $\phi = 0$ (in phase): $A = 2a$ — **constructive interference**, brightest/loudest.
- $\phi = \pi$ (out of phase): $A = 0$ — **destructive interference**, silence.

For unequal amplitudes $a_1, a_2$, intensity $I \propto A^2$ gives $A^2 = a_1^2 + a_2^2 + 2a_1a_2\cos\phi$ — the same algebra you'll meet again in [[phy-24-wave-optics]] (Young's double slit). Constructive when path difference $\Delta x = n\lambda$; destructive when $\Delta x = (n+\tfrac12)\lambda$, since $\phi = \frac{2\pi}{\lambda}\Delta x$.

### Reflection and phase change

When a wave hits a boundary:

- **Rigid (fixed) end:** the point can't move, so the reflected wave must cancel the incident one there. It flips: a **phase change of $\pi$** (crest returns as trough). For sound, a closed pipe end is a **displacement node** but a **pressure antinode**.
- **Free (open) end:** no constraint — reflection with **no phase change**, displacement doubles at the end. An open pipe end is a **displacement antinode**, **pressure node**.

### Standing (stationary) waves

Confine a wave between two boundaries and it reflects back and forth. The forward and backward waves superpose into a **standing wave** that doesn't travel:

$$y_1 = a\sin(kx-\omega t),\quad y_2 = a\sin(kx+\omega t)$$
$$\Rightarrow\ y(x,t) = 2a\sin kx\,\cos\omega t.$$

Notice $kx$ and $\omega t$ are now **separated**, not combined into $kx-\omega t$. So the amplitude $2a\sin kx$ is **fixed in space**; every particle oscillates with the *same* $\omega$ but a *different* amplitude:

- **Nodes** (zero motion): $\sin kx = 0 \Rightarrow x = 0, \tfrac{\lambda}{2}, \lambda, \dots$ — spaced $\lambda/2$ apart.
- **Antinodes** (max swing): $\sin kx = \pm1 \Rightarrow x = \tfrac{\lambda}{4}, \tfrac{3\lambda}{4}, \dots$ — also $\lambda/2$ apart, midway between nodes.

No net energy travels — it sloshes back and forth between nodes. All particles between two nodes are **in phase** (move together), unlike a progressive wave where every particle lags its neighbour.

### Normal modes: strings and pipes

Boundaries **quantise** the allowed wavelengths — only certain frequencies "fit." These are the **normal modes / harmonics**.

**String fixed at both ends** (length $L$): both ends are nodes, so $L = n\frac{\lambda}{2}$, giving

$$\boxed{\nu_n = \frac{nv}{2L} = \frac{n}{2L}\sqrt{\frac{T}{\mu}}},\quad n = 1,2,3,\dots$$

Fundamental ($n=1$): $\nu_1 = \frac{v}{2L}$. **All** harmonics ($1,2,3,\dots$) are present.

**Open pipe** (both ends open → both antinodes): same condition, $\nu_n = \frac{nv}{2L}$, $n = 1,2,3,\dots$ — **all harmonics**.

**Closed pipe** (one end closed → node, other open → antinode): now $L = (n+\tfrac12)\frac{\lambda}{2}$, so

$$\boxed{\nu = (2n-1)\frac{v}{4L}},\quad n=1,2,3,\dots$$

Fundamental $= \frac{v}{4L}$ — half that of the same-length open pipe — and **only odd harmonics** ($1,3,5,\dots$). A real pipe needs an **end correction** $\approx 0.6r$ added to $L$ at each open end, but ignore it unless told.

**Resonance** is when a driving source matches a normal-mode frequency (the [[phy-13-shm]] forced-oscillation idea): amplitude blows up — that's why a tuning fork rings loud over the right air column (the resonance-column experiment in [[phy-29-practical-physics]] measures the speed of sound this way).

### Beats

Two sounds of *nearly* equal frequency $\nu_1, \nu_2$ interfere in *time*. At a fixed point,

$$s = a\cos\omega_1 t + a\cos\omega_2 t = \underbrace{2a\cos\!\left(2\pi\frac{\nu_1-\nu_2}{2}t\right)}_{\text{slowly varying amplitude}}\cos\!\left(2\pi\frac{\nu_1+\nu_2}{2}t\right).$$

You hear a tone at the **average** frequency whose loudness **waxes and wanes**. The amplitude peaks twice per cycle of the envelope, so the **beat frequency** is

$$\boxed{\nu_{\text{beat}} = |\nu_1 - \nu_2|}$$

Musicians tune by killing the beats. If loading/tightening a string changes the beat rate, that tells you which fork was higher (more tension raises $\nu$).

### Doppler effect (sound)

When source and observer move *relative to the medium*, the **observed frequency shifts**. With sound speed $v$ (fixed by the medium), source speed $v_s$, observer speed $v_o$:

$$\boxed{\nu' = \nu\left(\frac{v \pm v_o}{v \mp v_s}\right)}$$

**Sign convention** (the safe one): take velocities **positive when motion is *toward* the other party**. Approach raises pitch, recession lowers it — that's the rising-then-falling whine of a passing ambulance.

- Observer moving toward source: top sign $+v_o$.
- Source moving toward observer: bottom sign $-v_s$ (denominator shrinks → $\nu'$ rises).

Key facts: the shift is **not symmetric** in $v_s$ and $v_o$ — moving the source by $5\ \text{m/s}$ does *not* give the same result as moving the observer. If the medium (wind) moves at $w$ toward the observer, replace $v \to v + w$ in *both* places. The acoustic Doppler effect depends on motion relative to the medium; the light/EM Doppler effect (relativistic, [[phy-22-em-waves]]) depends only on *relative* velocity.

### Energy and intensity

A wave carries energy. For a string wave, average power transmitted is $P = \tfrac12\mu\omega^2 a^2 v$ — power $\propto a^2\omega^2$. **Intensity** (power per area) for sound falls as $I \propto 1/r^2$ for a point source (energy spreading over expanding spheres), and loudness is measured in decibels, $\beta = 10\log_{10}(I/I_0)$ — the [[found-05-logarithms]] show up because the ear responds logarithmically.

## Worked examples

**Example 1 — reading a wave equation.** A wave on a string is $y(x,t) = 0.005\sin(80.0\,x - 3.0\,t)$ (SI units). Find amplitude, wavelength, frequency, and the wave's speed and direction.

Compare with $y = a\sin(kx-\omega t)$: $a = 0.005\ \text{m} = 5\ \text{mm}$, $k = 80.0\ \text{rad/m}$, $\omega = 3.0\ \text{rad/s}$. The $kx - \omega t$ form means it moves in **$+x$**.

$$\lambda = \frac{2\pi}{k} = \frac{2\pi}{80} = 7.85\ \text{cm},\quad \nu = \frac{\omega}{2\pi} = \frac{3.0}{2\pi} = 0.48\ \text{Hz},\quad v = \frac{\omega}{k} = \frac{3.0}{80} = 0.0375\ \text{m/s}.$$

**Example 2 — closed-pipe resonance.** A $30.0\ \text{cm}$ pipe, open at both ends, resonates with a $1.1\ \text{kHz}$ source. Which harmonic? Then one end is closed — does it still resonate? ($v = 330\ \text{m/s}$.)

Open pipe: $\nu_n = \frac{nv}{2L} = \frac{n(330)}{2(0.30)} = 550n$ Hz. For $\nu_n = 1100$: $n = 2$ — the **second harmonic** resonates.

Closed pipe: $\nu = \frac{(2n-1)v}{4L} = \frac{(2n-1)(330)}{4(0.30)} = 275(2n-1)$ Hz, giving $275, 825, 1375,\dots$ — i.e. odd multiples of $275$. The source ($1100 = 4\times275$) is an **even** multiple, **not a mode** → **no resonance** once closed.

**Example 3 — beats and tension.** Two sitar strings A and B both play "Dha" but are slightly off, giving $5\ \text{Hz}$ beats. Tightening B drops the beats to $3\ \text{Hz}$. If $\nu_A = 427\ \text{Hz}$, find $\nu_B$.

Tightening **raises** B's frequency ($\nu \propto \sqrt{T}$). If B were *above* A, raising it would *increase* the beat rate — but the beats *fell*. So B is **below** A. Then $\nu_A - \nu_B = 5 \Rightarrow \nu_B = 427 - 5 = \mathbf{422\ \text{Hz}}$. (Check: raising $\nu_B$ toward $427$ shrinks the gap to $3$ — consistent.)

**Example 4 — Doppler with reflection.** A car moves toward a wall at $v_s = 10\ \text{m/s}$, horn at $\nu = 500\ \text{Hz}$, $v = 340\ \text{m/s}$. The driver hears the **echo**. Find its frequency and the beats with the direct horn.

Two-stage Doppler. **Stage 1:** wall (stationary observer) receives from approaching source:
$$\nu_1 = \nu\,\frac{v}{v - v_s} = 500\cdot\frac{340}{330} = 515.15\ \text{Hz}.$$
**Stage 2:** wall re-emits $\nu_1$ as a stationary source; the driver, now an observer *approaching* at $10\ \text{m/s}$, hears:
$$\nu' = \nu_1\,\frac{v + v_o}{v} = 515.15\cdot\frac{350}{340} = 530.3\ \text{Hz}.$$
A clean shortcut: $\nu' = \nu\dfrac{v+v_s}{v-v_s} = 500\cdot\dfrac{350}{330} = 530.3\ \text{Hz}$. Beats with the $500\ \text{Hz}$ horn: $\nu_{\text{beat}} = 530.3 - 500 \approx \mathbf{30\ \text{Hz}}$.

## Common traps

- **Wave speed $\ne$ particle speed.** $v = \omega/k$ is constant; the particle's max speed is $a\omega$ and varies. They're equal only by coincidence. Use $v_p = -v\,(\partial y/\partial x)$.
- **Direction from the sign.** $kx - \omega t \Rightarrow +x$; $kx + \omega t \Rightarrow -x$. A wave like $\sin(\omega t - kx)$ is *also* $+x$ (factor out $-1$, which just flips a sign on amplitude). Check the *relative* sign of $x$ and $t$ terms.
- **Newton vs Laplace.** Speed of sound in gas uses **$\gamma P$** (adiabatic), not $P$. Forgetting $\gamma$ undershoots by 15%.
- **Pressure node = displacement antinode** in a pipe (they're $\pi/2$ out of phase). At a closed end displacement is a node but pressure is an antinode. Mixing these up wrecks pipe problems.
- **Closed pipe → odd harmonics only.** Don't write $\nu_n = nv/4L$ for all $n$; it's $(2n-1)v/4L$. Even harmonics are forbidden.
- **Doppler sign chaos.** Pick one convention and stick to it. "Toward = positive" with $\nu' = \nu\frac{v\pm v_o}{v\mp v_s}$ (approach raises pitch) is safest. Wind shifts $v$, not $v_s$ or $v_o$.
- **Beats use $|\nu_1 - \nu_2|$**, the *difference* — not the average (that's the tone you hear).
- **$v = \sqrt{T/\mu}$ uses tension, not weight.** And $\mu$ is mass per *unit length*, not total mass.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — A string under tension carries waves at $v$. To **double** $v$ without changing the string, what must you do to the tension?</summary>

Quadruple it. Since $v = \sqrt{T/\mu}$, $v \propto \sqrt{T}$, so doubling $v$ needs $T \to 4T$.

</details>

<details class="check"><summary>Checkpoint 2 — A pipe closed at one end has fundamental $200\ \text{Hz}$. What is the fundamental of an open pipe of the **same length**?</summary>

$400\ \text{Hz}$. Closed: $\nu = v/4L$; open: $\nu = v/2L = 2\times(v/4L)$ — double the closed-pipe fundamental.

</details>

<details class="check"><summary>Checkpoint 3 — Two tuning forks give $4$ beats/s. Putting a tiny piece of wax on fork B (which **lowers** its frequency) makes the beats slow down. Was B originally higher or lower than A?</summary>

Lower. Lowering B and getting *fewer* beats means B moved *closer* to A, so B was already below A (lowering it narrowed the gap). If B had been *higher* than A, lowering it would have first *increased* the beat rate as B moved away from A — but the beats slowed straight away, so B must have started on the low side.

</details>

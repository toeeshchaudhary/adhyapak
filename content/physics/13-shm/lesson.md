# Oscillations (SHM)

> A pendulum clock, a guitar string, a child on a swing, the quartz crystal ticking inside your watch, even the atoms in this page jiggling about their lattice sites — every single one is doing the *same* piece of mathematics: a mass pulled back toward home by a force proportional to how far it strayed. Master that one idea and you've mastered a third of all of physics.

**Prerequisites:** [[phy-04-work-energy-power]]

## The big idea

Picture a marble at the bottom of a bowl. Nudge it and it rolls back, overshoots, climbs the far side, falls back, overshoots again — **to and fro, forever** (if there's no friction). The bowl's bottom is the **equilibrium position**: the one spot where no net force acts. Everywhere else, a **restoring force** points *back toward home*.

That "to and fro about a mean position" is **oscillation**. The simplest, cleanest, most important kind happens when the restoring force is **directly proportional to the displacement** and always points back to the centre:

$$F = -kx$$

The minus sign is the whole story: push right ($x>0$), force points left; push left ($x<0$), force points right. Always *opposing*, always *proportional*. Motion under this exact law is called **Simple Harmonic Motion (SHM)** — "harmonic" because the answer turns out to be a pure sine wave, the building block of all music and all waves.

Here's the punchline you should hold onto through the whole chapter: **SHM is what you get whenever a stable system is disturbed by a small amount.** Springs, pendulums, floating corks, atoms in solids, charges in an LC circuit — zoom in close enough to any stable equilibrium and the restoring force *always* looks like $-kx$. That universality is why this one chapter shows up disguised everywhere.

## Build-up

### Periodic vs. oscillatory motion

A **periodic** motion repeats itself after a fixed time. The smallest such time is the **period** $T$ (seconds). Its reciprocal is the **frequency**:

$$\nu = \frac{1}{T} \qquad \text{(unit: hertz, } 1\,\text{Hz} = 1\,\text{s}^{-1}\text{)}$$

Every **oscillatory** motion (to and fro about a mean position) is periodic — but not every periodic motion is oscillatory. A planet orbiting the Sun is periodic but never reverses direction, so it doesn't oscillate. Keep that distinction sharp: *oscillatory $\subset$ periodic.*

### Defining SHM: displacement as a sinusoid

A particle does SHM if its displacement from equilibrium varies in time as

$$x(t) = A\cos(\omega t + \phi)$$

Three constants pack all the meaning:

- **$A$ — amplitude:** the maximum displacement. The particle swings between $+A$ and $-A$.
- **$\omega$ — angular frequency** (rad/s): how fast the phase advances. Linked to period and frequency by $$\omega = \frac{2\pi}{T} = 2\pi\nu.$$
- **$\phi$ — phase constant** (phase angle): fixes *where in the cycle* the particle was at $t=0$. The full quantity $(\omega t + \phi)$ is the **phase**.

You'll also see SHM written as $x = A\sin(\omega t + \alpha)$ or $x = a\cos\omega t + b\sin\omega t$ — these are **completely equivalent** forms (a sine is just a cosine shifted by $\pi/2$). To convert $a\cos\omega t + b\sin\omega t$ into a single sinusoid, set $a = D\cos\phi$, $b = -D\sin\phi$, giving amplitude $D=\sqrt{a^2+b^2}$. This is the same "combine into one wave" trick from [[math-08-trigonometry]].

### Velocity and acceleration — just differentiate

Velocity is the time-derivative of displacement (the [[phy-02-kinematics]] definition, now with calculus from [[math-14-differentiation-aod]]):

$$v(t) = \frac{dx}{dt} = -\omega A\sin(\omega t + \phi)$$

$$a(t) = \frac{dv}{dt} = -\omega^2 A\cos(\omega t + \phi) = -\omega^2 x$$

(A quick notation heads-up you'll see soon: a dot over a symbol is just shorthand for "rate of change in time," so $\dot{x} = dx/dt$ is velocity and $\ddot{x} = d^2x/dt^2$ is acceleration — the two dots mean "differentiated twice.")

That last line is the **signature of SHM** — read it as a sentence: *acceleration is proportional to displacement and points oppositely.*

$$\boxed{a = -\omega^2 x}$$

If you can show a system obeys $a = -(\text{positive constant})\times x$, it's SHM, and that constant *is* $\omega^2$. Done — you instantly read off $\omega$, hence $T = 2\pi/\omega$. This is the single most useful move in the chapter.

A beautiful by-product: eliminate the phase using $\sin^2 + \cos^2 = 1$ to get **velocity as a function of position**:

$$v = \pm\,\omega\sqrt{A^2 - x^2}$$

So speed is **maximum at the centre** ($v_{\max} = \omega A$, where $x=0$) and **zero at the extremes** ($x = \pm A$). Acceleration is the opposite: zero at the centre, maximum $a_{\max} = \omega^2 A$ at the turning points. The three plots $x$, $v$, $a$ are all sinusoids of the same period, but $v$ leads $x$ by $\pi/2$ and $a$ is exactly out of phase ($\pi$) with $x$.

### The force law and the mass–spring system

By Newton's second law (from [[phy-03-laws-of-motion]]), $F = ma = -m\omega^2 x$. Writing $k \equiv m\omega^2$:

$$F = -kx \qquad\Longrightarrow\qquad \omega = \sqrt{\frac{k}{m}}, \quad T = 2\pi\sqrt{\frac{m}{k}}$$

This is **Hooke's law** (same spring constant idea as in [[phy-08-elasticity]]) and a mass on a spring is the textbook linear oscillator. Two things worth burning in:

- **The period is independent of amplitude.** Pull the spring twice as far and it still takes the *same* time per cycle — the extra distance is exactly compensated by extra speed. (Contrast Kepler's third law, where period *does* depend on orbit size — see [[phy-07-gravitation]].)
- **A vertical spring** oscillates about its *new* equilibrium (stretched by $x_0 = mg/k$… i.e. $mg = kx_0$). Gravity only shifts the centre; the restoring force about that centre is still $-kx$, so $T = 2\pi\sqrt{m/k}$ unchanged. Gravity drops out.

**Springs in combination** (you'll see these constantly):

- **Series** (springs end to end): same force, displacements add, so $\dfrac{1}{k_{\text{eff}}} = \dfrac{1}{k_1} + \dfrac{1}{k_2}$ — softer than either.
- **Parallel** (both pull the same mass): displacements equal, forces add, so $k_{\text{eff}} = k_1 + k_2$ — stiffer. A block between two walls with a spring on each side is parallel: $k_{\text{eff}} = 2k$.

### SHM as the shadow of circular motion

Here's the most elegant picture in the chapter. Take a particle $P$ going round a circle of radius $A$ at constant angular speed $\omega$ (this is uniform circular motion). Shine a light from the side and watch its **shadow** on a diameter. The shadow's position is

$$x(t) = A\cos(\omega t + \phi)$$

— *exactly* SHM. The "reference circle" makes everything visual: amplitude is the radius, angular frequency is the rotation rate, phase is the starting angle. Velocity of the shadow is the projection of the tangential velocity $\omega A$; acceleration is the projection of the centripetal acceleration $\omega^2 A$ (always pointing to the centre — which is why $a$ points back to the mean position). Project onto the *other* diameter and you get $y = A\sin(\omega t+\phi)$, an SHM differing in phase by $\pi/2$. Two such perpendicular SHMs, $\pi/2$ apart and equal amplitude, **reconstruct the circle.**

### Energy in SHM

Since the spring force is conservative, define potential energy (the area under $F = -kx$, exactly as in [[phy-04-work-energy-power]]):

$$U(x) = \frac{1}{2}kx^2 = \frac{1}{2}m\omega^2 A^2\cos^2(\omega t + \phi)$$

and kinetic energy:

$$K = \frac{1}{2}mv^2 = \frac{1}{2}m\omega^2 A^2\sin^2(\omega t + \phi)$$

Add them. The $\sin^2 + \cos^2$ collapses to $1$:

$$\boxed{E = K + U = \frac{1}{2}kA^2 = \frac{1}{2}m\omega^2 A^2 = \text{constant}}$$

**Total mechanical energy is constant** and proportional to *amplitude squared* — a fact that carries straight into [[phy-14-waves]], where wave intensity $\propto A^2$. While the total is fixed, $K$ and $U$ trade back and forth: all kinetic at the centre, all potential at the extremes. Both $K$ and $U$ are positive and each oscillates with period $T/2$ (they peak twice per cycle), at *twice* the frequency of the displacement. At any position, $K = E - U = \tfrac{1}{2}k(A^2 - x^2)$, which instantly regives $v = \omega\sqrt{A^2-x^2}$.

> **Energy shortcut for $\omega$:** if you can write the energy of a system as $E = \tfrac{1}{2}m_{\text{eff}}\dot{x}^2 + \tfrac{1}{2}k_{\text{eff}}x^2$ (a "$\dot x^2$ + $x^2$" form), then $\omega = \sqrt{k_{\text{eff}}/m_{\text{eff}}}$ by inspection. This handles tricky systems (rolling, liquids, magnetic) without ever drawing a force diagram.

### The simple pendulum

A bob of mass $m$ on a massless string of length $L$. Displace it by angle $\theta$. The restoring force is the tangential component of gravity, $-mg\sin\theta$. Working with torque about the pivot ($\tau = I\alpha$, from [[phy-06-rotation]], with $I = mL^2$):

$$mL^2\,\frac{d^2\theta}{dt^2} = -mgL\sin\theta$$

This is *not* SHM — $\sin\theta$ isn't proportional to $\theta$. **But for small angles**, $\sin\theta \approx \theta$ (with $\theta$ in radians; the error is under $1\%$ up to $\sim 20^\circ$, from the series $\sin\theta = \theta - \theta^3/3! + \cdots$). Then:

$$\ddot{\theta} = -\frac{g}{L}\theta \quad\Longrightarrow\quad \omega = \sqrt{\frac{g}{L}}, \qquad \boxed{T = 2\pi\sqrt{\frac{L}{g}}}$$

Notice the period depends **only** on $L$ and $g$ — not on mass, not on amplitude (Galileo's discovery). A "seconds pendulum" ($T = 2\,$s) is about $1\,$m long. Two famous variations:

- **Pendulum in an accelerating frame / effective gravity:** if the support accelerates (lift going up with $a$, or a car taking a circular turn), replace $g$ by the magnitude of the *effective* gravity $g_{\text{eff}} = |\vec g - \vec a|$. In a lift accelerating up: $T = 2\pi\sqrt{L/(g+a)}$. In a car turning with centripetal acceleration $v^2/R$: $g_{\text{eff}} = \sqrt{g^2 + (v^2/R)^2}$.
- **Physical pendulum:** any rigid body swinging about a pivot a distance $d$ from its centre of mass has $T = 2\pi\sqrt{I/(mgd)}$, where $I$ is the moment of inertia about the pivot. The simple pendulum is the special case $I = mL^2$, $d = L$.

For an **angular SHM** in general (a torsional pendulum, a disc on a wire), the law is $\tau = -C\theta$, giving $\omega = \sqrt{C/I}$ where $C$ is the torsional constant.

### Other oscillators worth recognising (all reduce to $a=-\omega^2 x$)

- **Floating cork / hydrometer:** depress a floating object by $x$, extra buoyancy (from [[phy-09-fluids]]) gives restoring force $-\rho_\ell A g\, x$, so $\omega = \sqrt{\rho_\ell A g/m}$.
- **Liquid in a U-tube:** total column length $\ell$, displace by $x$; gravity restores with $-2\rho A g\,x$ acting on mass $\rho A \ell$, giving $T = 2\pi\sqrt{\ell/(2g)}$.
- **Gas in a piston (adiabatic):** the gas pressure acts as a spring; $\omega = \sqrt{\gamma P A^2/(mV)}$ — SHM driven by the elasticity of a gas ([[phy-12-kinetic-theory]]).
- **LC circuit:** charge on a capacitor obeys $\ddot q = -q/(LC)$, pure SHM with $\omega = 1/\sqrt{LC}$ — you'll meet this in [[phy-21-ac]].

### Superposition and combining SHMs

Two SHMs of the *same* frequency along the same line add to another SHM. If $x_1 = A_1\cos\omega t$ and $x_2 = A_2\cos(\omega t + \delta)$, the resultant amplitude is found like adding vectors (phasors — same idea you'll use in [[phy-24-wave-optics]]):

$$A = \sqrt{A_1^2 + A_2^2 + 2A_1A_2\cos\delta}$$

In phase ($\delta=0$): amplitudes add. Out of phase ($\delta=\pi$): they subtract. This phasor bookkeeping is the gateway to interference.

### Damped oscillations

Real oscillators lose energy to friction/drag. Model the drag as $-b v$ (proportional to speed):

$$m\ddot{x} = -kx - b\dot{x}$$

For light damping the solution is an oscillation inside a **shrinking envelope**:

$$x(t) = A_0\, e^{-bt/2m}\cos(\omega' t + \phi), \qquad \omega' = \sqrt{\frac{k}{m} - \frac{b^2}{4m^2}}$$

Key features: the amplitude decays exponentially, the frequency $\omega'$ is *slightly less* than the natural $\omega_0 = \sqrt{k/m}$, and the mechanical energy (which $\propto$ amplitude$^2$) decays as $E(t) = E_0 e^{-bt/m}$. As damping grows you pass through **critical damping** (fastest return to rest, no overshoot — what good door-closers and shock absorbers aim for) into the **overdamped** regime (slow, no oscillation).

### Forced oscillations and resonance

Drive the oscillator with an external periodic force $F_0\cos\omega_d t$. After transients die, it settles into oscillation at the **driving** frequency $\omega_d$, with a steady amplitude:

$$A(\omega_d) = \frac{F_0/m}{\sqrt{(\omega_0^2 - \omega_d^2)^2 + (b\omega_d/m)^2}}$$

This amplitude **peaks sharply when $\omega_d \approx \omega_0$** (the natural frequency) — that's **resonance**. Pump a swing at its natural rhythm and it climbs higher and higher; that's resonance feeding energy in efficiently each cycle. The lighter the damping, the taller and narrower the resonance peak (at $b\to 0$ the amplitude would blow up). Resonance is why soldiers break step on bridges, why a wine glass shatters at the right pitch, and the principle behind tuning a radio — concepts you'll reuse in [[phy-14-waves]] (resonating air columns) and [[phy-21-ac]] (LCR resonance).

## Worked examples

**Example 1 — reading off SHM quantities.** A particle moves as $x = 5\cos\!\big(2\pi t + \tfrac{\pi}{4}\big)$ m. Find its displacement, speed and acceleration at $t = 1.5\,$s.

Here $A = 5\,$m, $\omega = 2\pi\,\text{s}^{-1}$ (so $T = 1\,$s), $\phi = \pi/4$. The phase is $2\pi(1.5) + \pi/4 = 3\pi + \pi/4$.

$$x = 5\cos(3\pi + \tfrac{\pi}{4}) = 5(-\cos\tfrac{\pi}{4}) = -3.54\,\text{m}$$
$$v = -\omega A\sin(\text{phase}) = -2\pi(5)\sin(3\pi+\tfrac{\pi}{4}) = -10\pi(-0.707) = 22\,\text{m/s}$$
$$a = -\omega^2 x = -(2\pi)^2(-3.54) = +140\,\text{m/s}^2$$

Positive $a$ confirms the force points back toward the centre (since $x<0$). 

**Example 2 — energy and amplitude.** A $1\,$kg block on a spring of $k = 50\,\text{N/m}$ is pulled $10\,$cm and released from rest. Find $\omega$, the total energy, and the speed when the block is $5\,$cm from the mean position.

$$\omega = \sqrt{k/m} = \sqrt{50} = 7.07\,\text{rad/s}.$$

Released from rest at the extreme, so $A = 0.10\,$m. Total energy:

$$E = \tfrac{1}{2}kA^2 = \tfrac{1}{2}(50)(0.10)^2 = 0.25\,\text{J}.$$

At $x = 0.05\,$m, use $v = \omega\sqrt{A^2 - x^2}$:

$$v = 7.07\sqrt{0.10^2 - 0.05^2} = 7.07\sqrt{0.0075} = 0.61\,\text{m/s}.$$

Check: $K = \tfrac12 (1)(0.61)^2 = 0.19\,$J, $U = \tfrac12(50)(0.05)^2 = 0.0625\,$J, and $K+U = 0.25\,$J ✓.

**Example 3 — combined springs and a clever geometry.** A block of mass $m$ sits between two walls, connected to each by springs of constant $k$. Show it does SHM and find $T$. Then: if instead two springs $k_1, k_2$ are joined in *series* and attached to $m$, find $T$.

Two springs, one on each side: displace the block right by $x$. The left spring stretches (pulls left, $-kx$); the right spring compresses (pushes left, $-kx$). Total $F = -2kx$ — that's a restoring force $\propto x$, so SHM with

$$k_{\text{eff}} = 2k, \qquad T = 2\pi\sqrt{\frac{m}{2k}}.$$

For the **series** case, $\dfrac{1}{k_{\text{eff}}} = \dfrac{1}{k_1}+\dfrac{1}{k_2} \Rightarrow k_{\text{eff}} = \dfrac{k_1 k_2}{k_1+k_2}$, so

$$T = 2\pi\sqrt{\frac{m(k_1+k_2)}{k_1 k_2}}.$$

**Example 4 — pendulum in disguise (effective gravity).** A simple pendulum of length $L$ hangs inside a car moving on a circular track of radius $R$ at constant speed $v$. Find the period of small radial oscillations.

The bob feels gravity $g$ down *and* (in the car's rotating frame) a centrifugal acceleration $v^2/R$ horizontally outward. These are perpendicular, so the effective gravity has magnitude

$$g_{\text{eff}} = \sqrt{g^2 + \left(\frac{v^2}{R}\right)^2}.$$

The pendulum hangs along $g_{\text{eff}}$ and oscillates about it with

$$T = 2\pi\sqrt{\frac{L}{g_{\text{eff}}}} = 2\pi\sqrt{\frac{L}{\sqrt{g^2 + v^4/R^2}}}.$$

The whole trick: **replace $g$ by $|\vec g - \vec a|$** whenever the support accelerates.

## Common traps

- **$\sin\theta \approx \theta$ needs radians and small angles.** The pendulum formula $T = 2\pi\sqrt{L/g}$ is *only* valid for small amplitudes. At large angles the period grows and the motion stops being simple harmonic.
- **Period of $K$ and $U$ is $T/2$, not $T$.** Energy peaks twice per displacement cycle because $\sin^2$ and $\cos^2$ repeat at double frequency. Examiners love this.
- **"$a$ proportional to $x$" is *not* SHM — you need the minus sign.** $a = +0.7x$ is not SHM (it runs away); $a = -10x$ is. And $a = -200x^2$ isn't SHM either (not *linear* in $x$).
- **Gravity does not change a vertical spring's period.** It only shifts the equilibrium point. $T = 2\pi\sqrt{m/k}$ regardless of orientation.
- **Series vs parallel springs are backwards from resistors-in-your-gut.** Springs in *parallel* add ($k_1+k_2$, stiffer); springs in *series* combine like parallel resistors ($k_1k_2/(k_1+k_2)$, softer). Reason it physically each time.
- **$v_{\max} = \omega A$ at the centre, $a_{\max} = \omega^2 A$ at the ends — don't swap them.** Max speed where force is zero; max acceleration where speed is zero.
- **Confusing $\omega$ (angular frequency, rad/s) with $\nu$ (frequency, Hz).** They differ by $2\pi$. The "$\omega$" in $A\cos\omega t$ is angular.
- **At resonance the response is at the *driving* frequency $\omega_d$, not the natural $\omega_0$** — even though the amplitude is largest when $\omega_d = \omega_0$.

## Checkpoints

<details class="check"><summary>A particle in SHM has amplitude $A$. At what displacement is its kinetic energy equal to its potential energy?</summary>

Set $K = U$: $\tfrac12 k(A^2 - x^2) = \tfrac12 k x^2 \Rightarrow A^2 = 2x^2 \Rightarrow x = \pm A/\sqrt{2}$. Why: total energy splits evenly only at $x = A/\sqrt2 \approx 0.707A$, since $U\propto x^2$ grows fast.

</details>

<details class="check"><summary>Two identical springs of constant $k$ support a mass $m$, once in series and once in parallel. What is the ratio of the two oscillation periods?</summary>

Parallel: $k_{\text{eff}} = 2k$, $T_p = 2\pi\sqrt{m/2k}$. Series: $k_{\text{eff}} = k/2$, $T_s = 2\pi\sqrt{2m/k}$. So $T_s/T_p = \sqrt{(2k)/(k/2)} = 2$. Series is "softer," so it oscillates twice as slowly.

</details>

<details class="check"><summary>A pendulum clock that keeps perfect time on Earth is taken to the Moon ($g_{\text{Moon}} = g/6$). Does it run fast or slow, and by what factor does its period change?</summary>

$T \propto 1/\sqrt{g}$, so $T_{\text{Moon}}/T_{\text{Earth}} = \sqrt{6} \approx 2.45$. The period is longer, so each "second" takes $\sqrt6$ times as long — the clock runs **slow**. Period only depends on $L$ and $g$, never on mass or amplitude.

</details>

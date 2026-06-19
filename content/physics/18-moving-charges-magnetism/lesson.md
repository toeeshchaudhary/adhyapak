# Moving Charges & Magnetism

> In 1820 Oersted set a compass beside a current-carrying wire and watched the needle swing — the first proof that **electricity in motion *is* magnetism**. That single twitch underlies every electric motor, the MRI scanner that images your brain, and the cyclotron that smashes protons; this chapter is the rulebook for the force that does it all.

**Prerequisites:** [[phy-17-current-electricity]]

## The big idea

A **stationary** charge makes an electric field — you met that in [[phy-15-electrostatics]]. The moment that charge **moves**, something new appears around it: a **magnetic field** $\vec{B}$. And a magnetic field, in turn, only pushes on charges that are *themselves moving*. So magnetism is the physics of **motion talking to motion**: moving charges *create* $\vec{B}$, and moving charges *feel* $\vec{B}$.

Two things are strange about that magnetic push, and both come from one fact — the force is a **cross product**:

$$\vec{F} = q\,\vec{v}\times\vec{B}$$

1. It is **sideways** — always perpendicular to the velocity. So it never speeds a particle up or slows it down; it only *bends* the path. Magnetic force does **zero work**.
2. It **vanishes** when the charge moves *along* the field. Only the part of the velocity *across* $\vec{B}$ matters.

Hold those two ideas — "sideways" and "does no work" — and most of this chapter is just consequences.

## Build-up

### The Lorentz force — the master equation

A charge $q$ sitting in both an electric field $\vec{E}$ and a magnetic field $\vec{B}$, moving with velocity $\vec{v}$, feels the **Lorentz force**:

$$\boxed{\;\vec{F} = q\big(\vec{E} + \vec{v}\times\vec{B}\big)\;}$$

The electric part $q\vec{E}$ acts whether or not the charge moves and lies *along* $\vec{E}$. The magnetic part $q\,\vec{v}\times\vec{B}$ needs motion and points *perpendicular* to both $\vec{v}$ and $\vec{B}$. Its magnitude is

$$F = qvB\sin\theta$$

where $\theta$ is the angle between $\vec{v}$ and $\vec{B}$. Maximum push when motion is perpendicular ($\theta = 90^\circ$), zero when parallel.

**Direction (right-hand rule).** Point your right fingers along $\vec{v}$, curl them toward $\vec{B}$; the thumb gives $\vec{v}\times\vec{B}$ — and that is $\vec{F}$ for a *positive* charge. For an electron, flip it. (Cross products are from [[math-18-vectors]] — if $\vec{v}\times\vec{B}$ feels shaky, that's the chapter to revisit.)

**The SI unit of $B$ is the tesla (T):** $1\,\text{T} = 1\,\text{N}\,\text{A}^{-1}\,\text{m}^{-1} = 1\,\text{N}\,\text{s}\,\text{C}^{-1}\,\text{m}^{-1}$. A handy smaller unit is the gauss, $1\,\text{G} = 10^{-4}\,\text{T}$; Earth's field is a few times $10^{-5}\,\text{T}$.

### Force on a current-carrying wire

A wire is just a pipe full of moving charges, so it must feel the magnetic force too. With $n$ carriers per unit volume, cross-section $A$, drift velocity $\vec{v}_d$, a length $\vec{l}$ of wire holds charge $nAl\,q$ drifting along. Summing $q\vec{v}_d\times\vec{B}$ over all of them and using $I = nAqv_d$ gives the clean result

$$\boxed{\;\vec{F} = I\,\vec{l}\times\vec{B}\;}\qquad F = BIl\sin\theta$$

where $\vec{l}$ points in the direction of conventional current. For a bent or curved wire, integrate $d\vec{F} = I\,d\vec{l}\times\vec{B}$ piece by piece. A neat corollary: in a **uniform** field the total force on *any* closed loop is zero, because $\oint d\vec{l} = 0$.

### Motion of a charge in a uniform field — circles and helices

Send a charge into a uniform $\vec{B}$ with $\vec{v}\perp\vec{B}$. The force $qvB$ is always perpendicular to $\vec{v}$, so it is a perfect **centripetal** force — the particle runs in a **circle**. Set magnetic force equal to $mv^2/r$:

$$qvB = \frac{mv^2}{r}\;\;\Rightarrow\;\; \boxed{\,r = \frac{mv}{qB} = \frac{p}{qB}\,}$$

Bigger momentum $\Rightarrow$ bigger circle. The **time period** and **angular/cyclotron frequency** are

$$T = \frac{2\pi m}{qB}, \qquad \omega = \frac{qB}{m}, \qquad \nu_c = \frac{qB}{2\pi m}.$$

The remarkable fact: **$T$, $\omega$ and $\nu_c$ do not depend on $v$ or $r$.** A fast charge runs a big circle fast; a slow charge runs a small circle slowly — both finish a lap in the same time. (This is exactly the constant-period idea you saw in [[phy-13-shm]], and it is the secret of the cyclotron.)

If the velocity *also* has a component $v_\parallel$ along $\vec{B}$, that component is untouched (no force along $\vec{B}$). The perpendicular part still circles; the parallel part drifts steadily — together they trace a **helix**. The forward distance per turn is the **pitch**:

$$p_{\text{pitch}} = v_\parallel \, T = \frac{2\pi m\,v_\parallel}{qB}, \qquad r = \frac{m v_\perp}{qB}.$$

**Velocity selector.** Cross $\vec{E}$ and $\vec{B}$ (perpendicular to each other and to $\vec{v}$). The electric force $qE$ and magnetic force $qvB$ can cancel. Particles pass undeflected only when $qE = qvB$, i.e. at the single speed $v = E/B$ — regardless of charge or mass. This is the heart of the mass spectrometer.

**The cyclotron.** Two D-shaped electrodes ("dees") sit in a uniform $\vec{B}$; an alternating voltage across the gap is tuned to the cyclotron frequency $\nu_c = qB/2\pi m$. Inside a dee the field bends the charge in a semicircle; each time it crosses the gap the field has reversed and gives it a kick, so it spirals outward, gaining energy on every gap-crossing. Because $\nu_c$ is independent of speed, the *same* tuned frequency keeps working all the way out. The maximum energy, set by the largest radius $R$, is

$$K_{\max} = \frac{1}{2}mv_{\max}^2 = \frac{q^2 B^2 R^2}{2m}.$$

### Biot–Savart law — currents make fields

Now the other half: how moving charge *creates* $\vec{B}$. The **Biot–Savart law** says a tiny current element $I\,d\vec{l}$ produces, at displacement $\vec{r}$ from it, a field

$$\boxed{\;d\vec{B} = \frac{\mu_0}{4\pi}\,\frac{I\,d\vec{l}\times\hat{r}}{r^2} = \frac{\mu_0}{4\pi}\,\frac{I\,d\vec{l}\times\vec{r}}{r^3}\;}\qquad dB = \frac{\mu_0}{4\pi}\frac{I\,dl\sin\theta}{r^2}$$

with the **permeability of free space** $\dfrac{\mu_0}{4\pi} = 10^{-7}\,\text{T m A}^{-1}$, so $\mu_0 = 4\pi\times10^{-7}\,\text{T m A}^{-1}$. Compare it with Coulomb's $1/r^2$ law from [[phy-15-electrostatics]]: same inverse-square fall-off and same superposition, but two twists — the source is a *vector* $I\,d\vec{l}$ (not a scalar charge), and $d\vec{B}$ is *perpendicular* to the plane of $d\vec{l}$ and $\vec{r}$ (not along $\vec{r}$). Note $dB = 0$ straight ahead of the element ($\theta = 0$).

There is a beautiful link buried here: $\mu_0\varepsilon_0 = 1/c^2$, tying magnetism to the speed of light — a thread you will pick up in [[phy-22-em-waves]].

**Straight wire (finite).** Integrating Biot–Savart for a straight wire, the field at perpendicular distance $a$, with the two ends subtending angles $\theta_1$ and $\theta_2$ at the foot of the perpendicular, is

$$B = \frac{\mu_0 I}{4\pi a}\,(\sin\theta_1 + \sin\theta_2).$$

For an **infinitely long** wire both angles $\to 90^\circ$, giving the famous

$$\boxed{\;B = \frac{\mu_0 I}{2\pi a}\;}$$

with field lines as concentric circles (right-hand grip rule: thumb along $I$, fingers curl along $\vec{B}$).

**On the axis of a circular loop.** Stacking up Biot–Savart contributions around a loop of radius $R$ (the perpendicular components cancel by symmetry, the axial ones add), the field at axial distance $x$ from the centre is

$$B = \frac{\mu_0 I R^2}{2\,(x^2+R^2)^{3/2}}.$$

At the **centre** ($x=0$): $\;B = \dfrac{\mu_0 I}{2R}\;$ (and $\dfrac{\mu_0 N I}{2R}$ for $N$ turns). For an **arc** subtending angle $\phi$ (in radians) at the centre, only the fraction $\phi/2\pi$ of the full loop contributes: $\;B = \dfrac{\mu_0 I}{4\pi R}\,\phi.$ For a semicircle, $\phi = \pi$ gives $B = \mu_0 I/4R$.

### Ampère's circuital law — the shortcut for symmetric cases

Just as Gauss's law repackages Coulomb's law for symmetric charge, **Ampère's law** repackages Biot–Savart for symmetric currents:

$$\boxed{\;\oint \vec{B}\cdot d\vec{l} = \mu_0 I_{\text{enc}}\;}$$

The line integral of $\vec{B}$ around *any* closed loop ("amperian loop") equals $\mu_0$ times the current threading it. Choose a loop where $\vec{B}$ is tangential and constant, and the integral collapses to $BL = \mu_0 I_{\text{enc}}$.

- **Long straight wire:** circle of radius $a$, $B(2\pi a) = \mu_0 I \Rightarrow B = \dfrac{\mu_0 I}{2\pi a}$ — instantly.
- **Inside a thick wire** (radius $R$, current uniformly spread), at $r<R$ only the enclosed fraction $Ir^2/R^2$ counts: $\;B = \dfrac{\mu_0 I r}{2\pi R^2}\;$ (grows linearly), then falls as $1/r$ outside.
- **Solenoid (long).** Take a rectangular loop straddling the wall; outside $B\approx 0$, the side-arms contribute nothing, so $Bh = \mu_0(nh)I$ giving the uniform interior field

$$\boxed{\;B = \mu_0 n I\;}$$

($n$ = turns per unit length). At the very end of a long solenoid the field is half this, $\mu_0 nI/2$.
- **Toroid.** A solenoid bent into a doughnut of $N$ total turns; a circular amperian loop of radius $r$ inside gives $\;B = \dfrac{\mu_0 N I}{2\pi r}\;$, and **zero** field both inside the hole and outside the toroid.

### Force between two parallel currents — and the ampere

Wire $a$ makes a field $B_a = \mu_0 I_a/2\pi d$ at wire $b$ a distance $d$ away; wire $b$ then feels $F = B_a I_b L$. Force per unit length:

$$\frac{F}{L} = \frac{\mu_0 I_a I_b}{2\pi d}.$$

The directions work out so that **parallel currents attract, antiparallel currents repel** — the *opposite* of how like charges behave in electrostatics. This force historically *defined* the ampere: two long wires $1\,\text{m}$ apart each carrying $1\,\text{A}$ feel $2\times10^{-7}\,\text{N}$ per metre.

### Current loop = magnetic dipole; torque in a field

A flat loop of $N$ turns, area $A$, current $I$ has a **magnetic dipole moment**

$$\boxed{\;\vec{m} = N I \vec{A}\;}\qquad (\text{unit: A m}^2),$$

with $\vec{A}$ along the loop's axis by the right-hand rule. In a uniform field the *net force is zero* but there is a **torque** that twists the loop's plane toward perpendicular to $\vec{B}$ (i.e., $\vec{m}$ toward $\vec{B}$):

$$\boxed{\;\vec{\tau} = \vec{m}\times\vec{B}\;}\qquad \tau = m B \sin\theta = N I A B\sin\theta.$$

This is the *exact analogue* of the electric dipole $\vec{\tau} = \vec{p}\times\vec{E}$ from [[phy-15-electrostatics]]. The matching potential energy and the field of a magnetic dipole carry the analogy further (you will develop $U = -\vec{m}\cdot\vec{B}$ in [[phy-19-magnetism-matter]]):

$$U = -\vec{m}\cdot\vec{B} = -mB\cos\theta.$$

Stable equilibrium at $\theta=0$ ($\vec{m}\parallel\vec{B}$, lowest energy); unstable at $\theta=\pi$. Far away on its axis a loop *looks like* a bar magnet: $\;B_{\text{axis}} = \dfrac{\mu_0}{4\pi}\dfrac{2m}{x^3}\;$ and on its perpendicular bisector $\;B = \dfrac{\mu_0}{4\pi}\dfrac{m}{x^3}\;$ — exactly the electric dipole pattern with $1/\varepsilon_0 \to \mu_0$ and $\vec{p}\to\vec{m}$.

> **Useful gyromagnetic fact:** a charge $q$ orbiting with angular momentum $L$ has $m = \dfrac{q}{2M}L$. For an electron this gives the Bohr magneton scale — a bridge to [[phy-26-atoms]].

### The moving-coil galvanometer — and meters

Put the torque to work. A coil in a **radial** field (a cylindrical soft-iron core keeps $\vec{B}$ always in the coil's plane, so $\sin\theta = 1$ always) twists until a spring's restoring torque $k\phi$ balances the magnetic torque $NIAB$:

$$k\phi = N I A B \;\Rightarrow\; \phi = \left(\frac{NAB}{k}\right) I.$$

Deflection $\propto$ current — a meter. **Current sensitivity** $= \phi/I = NAB/k$; **voltage sensitivity** $= \phi/V = NAB/kR_G$. (Doubling $N$ doubles current sensitivity but usually doubles $R_G$ too, so voltage sensitivity is unchanged — a classic trap.)

A bare galvanometer ($R_G$, full-scale current $I_g$) is converted to:

- an **ammeter** by a tiny **shunt** $S$ in *parallel*, so most current bypasses the coil: $\;S = \dfrac{I_g R_G}{I - I_g}\;$ (ideal ammeter $\to$ zero resistance).
- a **voltmeter** by a large resistance $R$ in *series*: $\;R = \dfrac{V}{I_g} - R_G\;$ (ideal voltmeter $\to$ infinite resistance).

These circuit conversions lean on the series/parallel and Kirchhoff reasoning from [[phy-17-current-electricity]].

## Worked examples

**Example 1 — Force and the right-hand rule.** A proton moves at $v = 2\times10^{5}\,\text{m s}^{-1}$ along $+x$ in a field $\vec{B} = 0.5\,\text{T}$ along $+y$. Find the magnetic force.

$\vec{F} = q\,\vec{v}\times\vec{B} = q(v\hat{x})\times(B\hat{y}) = qvB\,(\hat{x}\times\hat{y}) = qvB\,\hat{z}$.
$F = (1.6\times10^{-19})(2\times10^{5})(0.5) = 1.6\times10^{-14}\,\text{N}$, directed along $+z$.
For an electron (charge $-e$) everything is the same size but points along $-z$.

**Example 2 — Radius, period, pitch (helix).** An electron enters $\vec{B} = 4\times10^{-3}\,\text{T}$ with speed $3\times10^{6}\,\text{m s}^{-1}$ at $30^\circ$ to the field. Find the helix radius and pitch. ($m_e = 9.1\times10^{-31}\,\text{kg}$, $e = 1.6\times10^{-19}\,\text{C}$.)

Split the velocity: $v_\perp = v\sin30^\circ = 1.5\times10^{6}$, $v_\parallel = v\cos30^\circ = 2.6\times10^{6}\,\text{m s}^{-1}$.
Radius: $r = \dfrac{m v_\perp}{eB} = \dfrac{(9.1\times10^{-31})(1.5\times10^{6})}{(1.6\times10^{-19})(4\times10^{-3})} \approx 2.1\times10^{-3}\,\text{m} = 2.1\,\text{mm}.$
Period: $T = \dfrac{2\pi m}{eB} = \dfrac{2\pi(9.1\times10^{-31})}{(1.6\times10^{-19})(4\times10^{-3})} \approx 8.9\times10^{-9}\,\text{s}.$
Pitch: $p = v_\parallel T = (2.6\times10^{6})(8.9\times10^{-9}) \approx 2.3\times10^{-2}\,\text{m} = 2.3\,\text{cm}.$

**Example 3 — Field of a bent wire (Biot–Savart + arc).** A wire carries $I = 10\,\text{A}$ along the $x$-axis from $-\infty$, turns into a semicircular arc of radius $R = 0.20\,\text{m}$ in the plane of the page, then continues straight to $+\infty$. Find $\vec{B}$ at the centre of the arc.

The two straight segments are *radial* lines through the centre, so $d\vec{l}\times\hat{r} = 0$ along them — **they contribute nothing**. (Watch out: this is only true because the straights are aimed at/away from the centre.) The semicircle contributes half a full loop:
$B = \dfrac12\cdot\dfrac{\mu_0 I}{2R} = \dfrac{\mu_0 I}{4R} = \dfrac{(4\pi\times10^{-7})(10)}{4(0.20)} = 1.57\times10^{-5}\,\text{T}$, directed perpendicular to the page (into it, by the grip rule for this current sense).

**Example 4 — Galvanometer to ammeter.** A galvanometer of $R_G = 50\,\Omega$ gives full-scale deflection at $I_g = 2\,\text{mA}$. (a) Convert it to read $0$–$5\,\text{A}$. (b) What resistance converts it to a $0$–$10\,\text{V}$ voltmeter?

(a) Shunt: at full scale $I = 5\,\text{A}$ flows in; $I_g$ goes through the coil, the rest $I - I_g$ through the shunt, and both have the same voltage:
$S = \dfrac{I_g R_G}{I - I_g} = \dfrac{(2\times10^{-3})(50)}{5 - 0.002} = \dfrac{0.1}{4.998} \approx 0.020\,\Omega$ — a very small parallel resistance, as expected.
(b) Series resistor: $R = \dfrac{V}{I_g} - R_G = \dfrac{10}{2\times10^{-3}} - 50 = 5000 - 50 = 4950\,\Omega$ — large, in series.

## Common traps

- **Magnetic force does no work — ever.** Speed (and kinetic energy) is constant in a pure magnetic field; only direction changes. Don't write $W = \vec F\cdot\vec d$ expecting energy change.
- **$\vec{v}\times\vec{B}$ order matters.** $\vec{v}\times\vec{B} = -\vec{B}\times\vec{v}$. Swapping them flips the force. And electrons reverse it again because $q<0$.
- **$r = mv/qB$ uses $v_\perp$ only.** For a helix, plug in the *perpendicular* speed for $r$, the *parallel* speed for the pitch. Using full $v$ for the radius is wrong.
- **Straight segments aimed at the point give zero $B$.** When applying Biot–Savart to bent wires, a straight piece in line with the field point contributes nothing — but a straight piece *offset* from it does (use the $\sin\theta_1 + \sin\theta_2$ formula).
- **Arc field uses $\phi$ in radians**, and $\phi/2\pi$ of a full loop — not the chord, not degrees.
- **Parallel currents *attract*** (opposite of like charges). Many students copy the electrostatic rule by reflex.
- **Net force on a loop in a *uniform* field is zero**, but the torque generally is not. Don't confuse "no net force" with "no effect."
- **Ammeter shunt is small & parallel; voltmeter resistor is large & series.** Mixing these up (or swapping $I_g$ with $I$) is the most common meter-conversion slip.
- **Solenoid end field is half** the interior $\mu_0 nI$; the centre-vs-end distinction is a favourite.
- **$B$ inside an ideal long solenoid is uniform and independent of position/radius** — it does not fall off with distance from the axis the way a wire's field does.

## Checkpoints

<details class="check"><summary>A proton and an alpha particle ($q=2e$, $m=4m_p$) enter the same uniform field with the *same speed*, perpendicular to $\vec B$. Which has the larger circular radius, and what's the ratio of their periods?</summary>

$r = mv/qB$, so $\dfrac{r_\alpha}{r_p} = \dfrac{m_\alpha/q_\alpha}{m_p/q_p} = \dfrac{4/2}{1/1} = 2$ — the alpha's radius is twice as big. Period $T = 2\pi m/qB$, so $\dfrac{T_\alpha}{T_p} = \dfrac{m_\alpha/q_\alpha}{m_p/q_p} = 2$ as well. Both scale with the charge-to-mass ratio $m/q$; speed never enters $T$.

</details>

<details class="check"><summary>A long straight wire carries $5\,\text{A}$. At what distance is $B = 1\times10^{-5}\,\text{T}$?</summary>

$B = \dfrac{\mu_0 I}{2\pi a}\Rightarrow a = \dfrac{\mu_0 I}{2\pi B} = \dfrac{(4\pi\times10^{-7})(5)}{2\pi(1\times10^{-5})} = \dfrac{2\times10^{-7}\times5}{10^{-5}} = 0.1\,\text{m}$. Because $B\propto 1/a$, the field is a long-range, slowly-decaying one.

</details>

<details class="check"><summary>Why does a moving-coil galvanometer use a *radial* magnetic field instead of a uniform one?</summary>

Torque is $\tau = NIAB\sin\theta$. In a uniform field $\theta$ changes as the coil turns, so the scale would be non-linear ($\propto \sin\theta$). A radial field (made by a soft-iron cylinder) keeps $\vec B$ always in the coil's plane, so $\theta = 90^\circ$ and $\sin\theta = 1$ throughout — torque stays $NIAB$, giving $\phi \propto I$ and a **linear, evenly-spaced scale**.

</details>

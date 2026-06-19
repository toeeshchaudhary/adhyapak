# Electromagnetic Induction

> Every time you charge your phone wirelessly, every power station that lights your room, every credit-card swipe and metal detector at the airport — all of it runs on one stunning fact Faraday discovered in 1831: **a *changing* magnetic field creates electricity out of thin air.** A magnet pushed into a coil of wire pushes a current through it, with no battery anywhere.

**Prerequisites:** [[phy-18-moving-charges-magnetism]]

## The big idea

You already know from [[phy-18-moving-charges-magnetism]] that a *moving charge makes a magnetic field*. Faraday asked the reverse question: can a magnetic field make a charge move? He wound a coil, hooked it to a galvanometer (a sensitive current meter), and shoved a bar magnet at it. The needle kicked — but **only while the magnet was moving.** Hold the magnet still inside the coil, however strong it is, and nothing happens. Pull it out, and the needle kicks the *other* way.

The lesson is sharp and the whole chapter hangs on it:

> **It is not the magnetic field that drives a current — it is the *change* in the magnetic field threading the loop.**

The quantity that gets measured by "how much field threads the loop" is called **magnetic flux**. When that flux changes — because the field changes, or the loop moves, or the loop tilts or stretches — an electromotive force (emf) appears, and if the loop is closed, a current flows. The faster the change, the bigger the emf. That single sentence, made precise, *is* electromagnetic induction.

## Build-up

### Magnetic flux — the thing that must change

Picture a loop of area $A$ sitting in a magnetic field $\vec B$. **Flux** $\Phi_B$ counts how many field lines pierce the loop. If the field is uniform and makes angle $\theta$ with the loop's *normal* (the perpendicular to its face), then

$$\Phi_B = \vec B \cdot \vec A = BA\cos\theta.$$

For a non-uniform field, you integrate: $\Phi_B = \int \vec B \cdot d\vec A$. Flux is a **scalar**, measured in **weber** (Wb), where $1\ \text{Wb} = 1\ \text{T}\cdot\text{m}^2$. This is the exact magnetic analogue of electric flux from [[phy-15-electrostatics]].

Notice the three knobs you can turn to change $\Phi_B$: the field strength $B$, the area $A$, and the orientation angle $\theta$. **Wiggle any one and you induce an emf.** Every problem in this chapter is just "which knob is moving?"

### Faraday's law — the heart of the chapter

Faraday's experiments distil into one equation. The induced emf equals the rate of change of flux:

$$\boxed{\;\varepsilon = -\frac{d\Phi_B}{dt}\;}$$

For a tightly wound coil of $N$ turns, each turn sees the same flux change and the emfs add in series, so

$$\varepsilon = -N\frac{d\Phi_B}{dt}.$$

The product $N\Phi_B$ is called the **flux linkage**. If the loop has resistance $R$, the induced current is just Ohm's law (see [[phy-17-current-electricity]]):

$$I = \frac{\varepsilon}{R} = -\frac{1}{R}\frac{d\Phi_B}{dt}.$$

A subtle, beautiful consequence: the **charge** that flows depends only on the *total* flux change, not on how fast it happened:

$$q = \int I\, dt = \frac{N\,\Delta\Phi_B}{R}.$$

(This is exactly how a "fluxmeter" or ballistic galvanometer measures field strength.)

### Lenz's law — which way does the current go?

The minus sign in Faraday's law is not decoration; it encodes **Lenz's law**:

> The induced current flows in whatever direction *opposes the change in flux that created it.*

Push the north pole of a magnet toward a loop: flux into the loop increases, so the loop responds by making its *own* field out toward the magnet — i.e. the loop's near face becomes a north pole and **repels** the incoming magnet. Pull the magnet away: flux falls, the loop tries to *maintain* it, its near face becomes a south pole and **attracts** the receding magnet. Either way, the loop *fights the change*.

Why must it be opposition and never assistance? **Energy conservation.** If the induced current *helped* the magnet along, the magnet would speed up on its own, generating ever more current, ever more push — a perpetual motion machine producing free energy. Nature forbids it. So you must do work *against* the magnetic force; that work reappears as the electrical energy dissipated as heat ($I^2R$) in the loop. Lenz's law is just energy conservation wearing a direction-finding hat.

### Motional emf — induction from a moving wire

Now turn one of the knobs by hand. Slide a conducting rod of length $\ell$ along two rails, through a field $\vec B$ perpendicular to the plane, at speed $v$. The enclosed area grows at rate $\ell v$, so the flux grows at $\frac{d\Phi}{dt} = B\ell v$, and

$$\boxed{\;\varepsilon = B\ell v\;}$$

This is **motional emf**. There are two ways to see it, and both matter:

- **Flux view:** $\Phi = B\ell x$, so $\varepsilon = -\frac{d\Phi}{dt} = B\ell\frac{dx}{dt} = B\ell v$.
- **Force view:** each free charge $q$ in the moving rod feels the Lorentz force $q\vec v\times\vec B$ (from [[phy-18-moving-charges-magnetism]]), magnitude $qvB$, pushing it along the rod. This force does work $W = qvB\ell$ on the charge across the length, so the emf (work per unit charge) is $\varepsilon = W/q = B\ell v$. **The rod behaves like a battery of emf $B\ell v$.**

If a current $I$ flows, the field pushes *back* on the rod with force $F = BI\ell$ (a magnetic force on a current-carrying wire), always opposing the motion — Lenz again. To keep the rod moving at constant $v$ you supply mechanical power $P = Fv = BI\ell v = \varepsilon I$, exactly the electrical power dissipated. A perfect energy ledger.

**Rotating rod:** a rod of length $L$ spinning at angular speed $\omega$ about one end in a field $B$ (axis parallel to $B$) is a continuum of motional emfs. The bit at radius $r$ moves at $v = \omega r$, so

$$\varepsilon = \int_0^L B\,(\omega r)\,dr = \tfrac{1}{2}B\omega L^2.$$

This is the famous "spinning rod / wheel-spoke" result.

### Eddy currents

When the conductor is a solid sheet rather than a thin wire, induced currents swirl through its bulk in little whirlpools — **eddy currents**. By Lenz's law they oppose the motion, so they *brake* the conductor. This is how electromagnetic brakes in trains and the spinning aluminium disc in an old electricity meter work, and why transformer cores are laminated (thin insulated sheets) — to break up the eddy-current loops and cut wasteful $I^2R$ heating.

### Self-inductance — a coil resists changes in *its own* current

A coil carrying current $I$ makes its own flux through itself, and that flux is proportional to $I$:

$$N\Phi_B = L I,$$

where $L$ is the **self-inductance**, measured in **henry** (H). When the current changes, *its own* flux changes, inducing a "back-emf" that opposes the change:

$$\boxed{\;\varepsilon = -L\frac{dI}{dt}\;}$$

$L$ depends only on geometry and the core material — exactly like capacitance in [[phy-16-capacitance]] depends only on plate geometry and dielectric. For a long solenoid of $n$ turns per unit length, area $A$, length $\ell$ (so $N = n\ell$), the field inside is $B = \mu_0 n I$, giving flux linkage $N\Phi = (n\ell)(\mu_0 nI)(A)$ and therefore

$$L = \mu_0 n^2 A\ell \quad(\text{or } \mu_r\mu_0 n^2 A\ell \text{ with a core}).$$

Self-inductance is the **electrical analogue of inertia (mass)**: it opposes changes in current the way mass opposes changes in velocity. A coil "wants" its current to keep flowing.

### Energy stored in an inductor

To build current up against the back-emf, you do work. The instantaneous power delivered against the back-emf is $\varepsilon I = LI\frac{dI}{dt}$, so the total work to reach current $I$ is

$$W = \int_0^I L\,I'\,dI' = \tfrac{1}{2}LI^2.$$

$$\boxed{\;U = \tfrac{1}{2}LI^2\;}$$

Compare $\tfrac12 mv^2$ — again, $L$ plays the role of mass. This energy lives in the magnetic field itself. Dividing by the solenoid volume gives the universal **magnetic energy density**:

$$u_B = \frac{B^2}{2\mu_0},$$

the magnetic twin of the electric energy density $u_E = \tfrac12\varepsilon_0 E^2$ from [[phy-16-capacitance]].

### The LR circuit — current can't switch on instantly

Take a real circuit: a battery of emf $\varepsilon$, a resistor $R$, and an inductor $L$ in series, with a switch. The moment you close the switch, what does the current do? With just a resistor it would jump to $\varepsilon/R$ instantly. But the inductor refuses — remember, $L$ is electrical inertia, and a sudden jump in current means an enormous $dI/dt$, which means a huge back-emf $-L\,dI/dt$ fighting it. So the current has to ease in *gradually*.

Kirchhoff's voltage law around the loop says the battery's emf is split between the resistor and the inductor's back-emf:

$$\varepsilon = IR + L\frac{dI}{dt}.$$

This is a first-order differential equation (the same shape as the charging capacitor in [[phy-16-capacitance]]). Solving it with $I = 0$ at $t = 0$ gives an exponential approach to the final value $I_{\max} = \varepsilon/R$:

$$\boxed{\;I(t) = \frac{\varepsilon}{R}\left(1 - e^{-t/\tau}\right)\;}\qquad \tau = \frac{L}{R}.$$

The quantity $\tau = L/R$ is the **time constant** — it has units of seconds and sets the pace of the rise. After one $\tau$ the current has climbed to $1 - e^{-1} \approx 63\%$ of its final value; after about $5\tau$ it's essentially fully on. A bigger $L$ (more inertia) or smaller $R$ makes $\tau$ longer, so the current builds more slowly.

**Decay.** Now suppose the current has reached its steady value and you short the battery out, leaving just $L$ and $R$ in a loop. With no driving emf, $0 = IR + L\,dI/dt$, and the current dies away exponentially:

$$I(t) = I_0\,e^{-t/\tau},\qquad \tau = \frac{L}{R}.$$

The inductor, hating any change, now keeps the current going for a while using the energy $\tfrac12 LI^2$ it had stored in its magnetic field — that energy drains out as heat in $R$. (This is also why opening a switch on an inductive circuit can spark: the current tries to keep flowing and the voltage spikes.) The key takeaway for any LR problem: **current through an inductor is continuous — it never jumps.**

### Mutual inductance — one coil drives another

Put two coils near each other. Current $I_2$ in coil 2 makes flux through coil 1: $N_1\Phi_1 = M\,I_2$, where $M$ is the **mutual inductance**. A changing $I_2$ then induces emf in coil 1:

$$\varepsilon_1 = -M\frac{dI_2}{dt}.$$

A remarkable reciprocity theorem holds: **$M_{12} = M_{21} = M$** — coil 1's grip on coil 2 equals coil 2's grip on coil 1, however lopsided their sizes. For two long co-axial solenoids (inner radius $r_1$, turn densities $n_1, n_2$, length $\ell$):

$$M = \mu_0 n_1 n_2 \pi r_1^2\,\ell.$$

Mutual inductance is the principle behind every **transformer** (next chapter, [[phy-21-ac]]) and wireless charging.

### The AC generator — induction made useful

Spin a coil of $N$ turns and area $A$ at angular speed $\omega$ in a uniform field $B$. The angle is $\theta = \omega t$, so $\Phi_B = NBA\cos\omega t$, and Faraday's law gives

$$\varepsilon = -\frac{d}{dt}(NBA\cos\omega t) = NBA\,\omega\sin\omega t = \varepsilon_0 \sin\omega t,$$

with peak emf $\varepsilon_0 = NBA\omega$. The emf flips sign twice per turn — this is **alternating current**, the foundation of [[phy-21-ac]]. Note the emf is *largest* when the coil's plane is *parallel* to the field ($\theta = 90^\circ$): the flux is zero there, but it's changing fastest. Every power station on Earth is this machine, scaled up. (And a time-varying $B$ creating an electric field is the seed of [[phy-22-em-waves]].)

## Worked examples

**Example 1 — Faraday's law with a tilted, decaying field.**
A square loop of side $10\ \text{cm}$ and resistance $0.5\ \Omega$ sits in a field $0.10\ \text{T}$ that makes $45^\circ$ with the loop's normal. The field falls steadily to zero in $0.70\ \text{s}$. Find the induced emf and current.

Initial flux: $\Phi_i = BA\cos\theta = (0.10)(0.10^2)\cos45^\circ = (0.10)(0.01)\tfrac{1}{\sqrt2} = \dfrac{10^{-3}}{\sqrt2}\approx 7.07\times10^{-4}\ \text{Wb}$. Final flux $\Phi_f = 0$.

$$|\varepsilon| = \frac{|\Delta\Phi|}{\Delta t} = \frac{7.07\times10^{-4}}{0.70}\approx 1.0\times10^{-3}\ \text{V} = 1.0\ \text{mV}.$$
$$I = \frac{\varepsilon}{R} = \frac{1.0\times10^{-3}}{0.5} = 2.0\ \text{mA}.$$
(A steady background field, like Earth's, would add *constant* flux and induce *nothing* — only the change counts.)

**Example 2 — Rod on rails: force, current, power.**
A rod of length $\ell = 0.5\ \text{m}$, resistance $R = 2\ \Omega$, slides frictionlessly on rails at $v = 4\ \text{m/s}$ in a field $B = 0.8\ \text{T}$ perpendicular to the plane. The rails are shorted (negligible rail resistance). Find (a) the emf, (b) current, (c) force needed to keep $v$ constant, (d) power dissipated.

(a) $\varepsilon = B\ell v = (0.8)(0.5)(4) = 1.6\ \text{V}$.
(b) $I = \varepsilon/R = 1.6/2 = 0.8\ \text{A}$.
(c) The opposing magnetic force is $F = BI\ell = (0.8)(0.8)(0.5) = 0.32\ \text{N}$. You must apply this much to keep $v$ steady.
(d) $P = Fv = (0.32)(4) = 1.28\ \text{W}$. Check: $I^2R = (0.8)^2(2) = 1.28\ \text{W}$. Mechanical power in equals heat out — energy conserved.

**Example 3 — Rotating rod (spinning spoke).**
A $1\ \text{m}$ rod is rotated at $50\ \text{rev/s}$ about one end, the other end sweeping a ring, in a uniform field $1\ \text{T}$ parallel to the rotation axis. Find the emf between centre and ring.

Angular speed $\omega = 2\pi\nu = 2\pi(50) = 100\pi\ \text{rad/s}$.
$$\varepsilon = \tfrac{1}{2}B\omega L^2 = \tfrac{1}{2}(1)(100\pi)(1)^2 = 50\pi \approx 157\ \text{V}.$$
For a wheel with many spokes, the answer is the *same*: the spokes are emf sources in parallel, all with identical emf, so the count is irrelevant.

**Example 4 — Inductor energy and back-emf.**
A solenoid has $n = 1000$ turns/m, cross-section $A = 4\times10^{-4}\ \text{m}^2$, length $\ell = 0.5\ \text{m}$. (a) Find $L$. (b) If the current rises uniformly from $0$ to $3\ \text{A}$ in $0.1\ \text{s}$, find the back-emf. (c) Find the energy stored at $3\ \text{A}$.

(a) $L = \mu_0 n^2 A\ell = (4\pi\times10^{-7})(1000)^2(4\times10^{-4})(0.5)$.
$\;= (4\pi\times10^{-7})(10^6)(2\times10^{-4}) = (4\pi\times10^{-7})(200) = 8\pi\times10^{-5}\approx 2.51\times10^{-4}\ \text{H}$.
(b) $\varepsilon = L\dfrac{dI}{dt} = (2.51\times10^{-4})\dfrac{3}{0.1} = (2.51\times10^{-4})(30) \approx 7.5\times10^{-3}\ \text{V} = 7.5\ \text{mV}$.
(c) $U = \tfrac{1}{2}LI^2 = \tfrac{1}{2}(2.51\times10^{-4})(3)^2 \approx 1.13\times10^{-3}\ \text{J}$.

**Example 5 — LR circuit switch-on.**
A coil of inductance $L = 2\ \text{H}$ and resistance $R = 4\ \Omega$ is connected across a $12\ \text{V}$ battery. Find (a) the time constant, (b) the final steady current, (c) the current $0.5\ \text{s}$ after closing the switch.

(a) $\tau = L/R = 2/4 = 0.5\ \text{s}$.
(b) $I_{\max} = \varepsilon/R = 12/4 = 3\ \text{A}$ (long after switch-on, $dI/dt \to 0$, so the inductor acts like a plain wire).
(c) At $t = 0.5\ \text{s} = 1\tau$: $I = I_{\max}(1 - e^{-1}) = 3(1 - 0.368) = 3(0.632) \approx 1.9\ \text{A}$ — about $63\%$ of the final value, exactly as expected after one time constant.

## Common traps

- **"Strong field means current."** No — a strong but *constant* flux induces nothing. Only $d\Phi/dt \neq 0$ matters. A loop sitting still in the strongest magnet shows zero current.
- **Forgetting the angle/normal.** Use $\Phi = BA\cos\theta$ where $\theta$ is between $\vec B$ and the loop's *normal*, not the loop's plane. Emf from a rotating coil is *maximum* when the plane is parallel to $\vec B$ (flux zero, changing fastest), and *zero* when the plane is perpendicular.
- **Dropping the Lenz minus sign / guessing direction.** Always reason: is flux increasing or decreasing? The induced current opposes *that change*. The induced current does **not** simply oppose the existing field — it opposes the *change*.
- **Eddy/sheet vs. wire.** Induction needs a *conducting path*. A loop with a cut (open circuit) develops an emf across the cut but **no current**, so no $I^2R$ heating and no retarding force.
- **Confusing $L$ and $M$ roles.** Self-emf $\varepsilon=-L\,dI/dt$ uses the coil's *own* current; mutual emf $\varepsilon_1=-M\,dI_2/dt$ uses the *other* coil's current.
- **A loop fully inside a uniform field, moving uniformly, has constant flux → zero emf.** Emf appears only while the loop is *crossing the boundary* (entering or leaving) so the enclosed area-in-field changes.
- **Sign of charge flow.** $q = \Delta\Phi\cdot N/R$ ignores how fast — total charge depends only on net flux change, not the time taken.

## Checkpoints

<details class="check"><summary>A bar magnet is held perfectly still inside a coil connected to a galvanometer. The magnet is enormously strong. Does the galvanometer read a current?</summary>

No. Induction depends on $d\Phi_B/dt$, not on $\Phi_B$ itself. A constant flux — however large — induces zero emf and zero current. The needle moves only while the magnet is in motion.

</details>

<details class="check"><summary>A rod slides on rails generating a current. As the current grows, what happens to the force you must apply to keep the rod at constant speed, and where does your work go?</summary>

The induced current $I$ feels a retarding magnetic force $F = BI\ell$ (Lenz's law: it opposes the motion), so you must keep pushing with force $BI\ell$. Your mechanical power $Fv = B I\ell v = \varepsilon I$ exactly equals the electrical power $I^2R$ dissipated as heat — energy is conserved.

</details>

<details class="check"><summary>Two solenoids: a tiny one deep inside a huge one. Calculating the flux the *huge* one drives through the *tiny* one is easy; the reverse looks impossible. How do you get the mutual inductance both ways?</summary>

Use the reciprocity theorem $M_{12} = M_{21} = M$. Compute $M$ the easy way (the big solenoid's uniform field through the small coil), and that *same* $M$ governs the hard direction. The mutual inductance is symmetric regardless of the size mismatch.

</details>

<details class="check"><summary>You close a switch on a series LR circuit fed by a battery. Just *after* closing, and a long time *later*, what is the current through the inductor?</summary>

Just after closing, the current is **zero** — the inductor's back-emf opposes any sudden change, so current cannot jump and it starts from $0$. A long time later, $dI/dt \to 0$, the back-emf vanishes, and the inductor behaves like an ordinary wire, so the current settles at $I_{\max} = \varepsilon/R$. The crossover happens over a few time constants $\tau = L/R$.

</details>

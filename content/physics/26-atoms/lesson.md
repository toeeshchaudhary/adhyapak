# Atoms

> Strike a tube of hydrogen gas with electricity and it glows with exactly four visible colours — a red, a blue-green, and two violets — never anything in between. That razor-sharp "barcode" is the atom telling you its electrons live on a quantised staircase, and decoding it won Niels Bohr a Nobel Prize and birthed quantum theory.

**Prerequisites:** [[phy-25-dual-nature]]

## The big idea

An atom is mostly **empty space** with a tiny, dense, positively charged **nucleus** at its centre and electrons whirling around it — like a solar system, but held together by electric force instead of gravity.

That picture, due to Rutherford, has one fatal flaw: a charge moving in a circle is accelerating, and accelerating charges radiate energy (you'll meet this again in [[phy-22-em-waves]]). So a classical electron should spiral into the nucleus in about $10^{-11}$ s. Atoms would not exist. Yet here you are.

Bohr's fix is bold and simple: **decree** that the electron is allowed only certain special orbits, in which — by fiat — it does *not* radiate. On those orbits its energy is **quantised**: it can take only a discrete ladder of values, not a continuous range. When the electron hops *down* the ladder, it spits out the energy difference as a single photon of light. Because the ladder rungs are at fixed energies, the emitted photons have fixed energies, hence fixed colours — and that is the sharp line spectrum you see in the glowing tube.

So this whole chapter is the story of one number, $n$ (the **principal quantum number**), and the staircase of energies $E_n = -13.6/n^2$ eV that it labels.

## Build-up

### Thomson's plum pudding — the model that failed

Before Rutherford, J. J. Thomson pictured the atom as a uniform sphere of positive charge with electrons embedded in it "like seeds in a watermelon." It was electrically neutral and, crucially, it predicted that the positive charge was *smeared out* over the whole atom. A fast charged bullet fired at it should barely be deflected — there's no concentrated lump to push it hard. That prediction is exactly what the next experiment killed.

### The Geiger–Marsden (alpha-scattering) experiment

Rutherford had Geiger and Marsden fire a narrow beam of $\alpha$-particles (helium nuclei, charge $+2e$, kinetic energy a few MeV) at a gold foil only $\sim 2.1\times10^{-7}$ m thick, and watch where they landed using a rotatable zinc-sulphide scintillation screen.

What they found:

- **Most** $\alpha$-particles went almost straight through, undeflected.
- About $0.14\%$ scattered by more than $1^\circ$.
- About **1 in 8000** bounced back through more than $90^\circ$.

That last fact stunned Rutherford: "It was as if you fired a 15-inch shell at tissue paper and it came back and hit you." A diffuse Thomson pudding can never turn a fast $\alpha$ around. Only a **tiny, massive, highly concentrated positive charge** can deliver the violent Coulomb kick needed for a near head-on rebound. Conclusion:

> The positive charge and nearly all the mass sit in a **nucleus** of radius $\sim 10^{-15}$–$10^{-14}$ m, while the atom itself is $\sim 10^{-10}$ m. The nucleus is $\sim 10{,}000$–$100{,}000$ times smaller than the atom — the atom is overwhelmingly empty space.

### The scattering force, impact parameter, and distance of closest approach

The only force at play is the Coulomb repulsion between the $\alpha$ ($+2e$) and the nucleus ($+Ze$), straight out of [[phy-15-electrostatics]]:

$$F = \frac{1}{4\pi\varepsilon_0}\frac{(2e)(Ze)}{r^2}.$$

The trajectory is a **hyperbola** (the $\alpha$ swings around the nucleus and flies off). Which hyperbola depends on the **impact parameter** $b$ — the perpendicular distance from the nucleus to the line the $\alpha$ *would* have travelled undeflected:

- **Large $b$** → glancing pass → small scattering angle $\theta \approx 0$.
- **Small $b$** → close approach → large $\theta$.
- **$b = 0$** (dead-on aim) → head-on collision → the $\alpha$ stops and rebounds, $\theta \approx 180^\circ$.

The rarity of large-angle scattering directly tells you the nucleus is small.

For a **head-on collision**, find the **distance of closest approach** $r_0$ by energy conservation (a [[phy-04-work-energy-power]] argument): all the kinetic energy converts to electric potential energy at the turning point, where the $\alpha$ momentarily stops:

$$K = \frac{1}{4\pi\varepsilon_0}\frac{(2e)(Ze)}{r_0} \quad\Longrightarrow\quad r_0 = \frac{1}{4\pi\varepsilon_0}\frac{2Ze^2}{K}.$$

This $r_0$ is an **upper limit** on the nuclear radius (the $\alpha$ reverses before it "touches" the nucleus). For a $7.7$ MeV $\alpha$ on gold ($Z=79$), $r_0 \approx 3.0\times10^{-14}$ m.

### Electron orbits in the classical Rutherford atom

Treat the electron classically: the Coulomb attraction supplies the centripetal force needed (a [[phy-03-laws-of-motion]] / [[phy-06-rotation]] idea) for circular motion:

$$\frac{1}{4\pi\varepsilon_0}\frac{e^2}{r^2} = \frac{mv^2}{r} \quad\Longrightarrow\quad v^2 = \frac{e^2}{4\pi\varepsilon_0 m r}.$$

From this you get the kinetic and potential energies of the electron in a hydrogen atom:

$$K = \tfrac12 mv^2 = \frac{e^2}{8\pi\varepsilon_0 r}, \qquad U = -\frac{e^2}{4\pi\varepsilon_0 r}.$$

Note $U = -2K$ — a hallmark of inverse-square bound orbits (the same **virial** relation you saw for satellites in [[phy-07-gravitation]]). The total energy is

$$E = K + U = -\frac{e^2}{8\pi\varepsilon_0 r}.$$

$E < 0$ means the electron is **bound** — you must *supply* energy to rip it free. Good so far. But this classical atom radiates and collapses, and it predicts a *continuous* spectrum (the orbit frequency drifts smoothly as the electron spirals in). Both are wrong.

### Atomic spectra — the clue that broke classical physics

Excite a low-pressure gas (pass a current through it) and it emits only **certain discrete wavelengths** — bright lines on a dark background: an **emission line spectrum**. Shine white light through a cool gas and the *same* wavelengths appear as **dark lines** — the **absorption spectrum**. Every element has its own unique "barcode."

For hydrogen, the wavelengths organise into neat **series**. Balmer (1885) found the visible lines fit a simple formula; it generalises to the **Rydberg formula**:

$$\frac{1}{\lambda} = R\left(\frac{1}{n_f^2} - \frac{1}{n_i^2}\right), \qquad R = 1.097\times10^7 \ \text{m}^{-1},$$

where $R$ is the **Rydberg constant** and $n_i > n_f$. The series:

| Series | $n_f$ | Region |
|---|---|---|
| Lyman | 1 | Ultraviolet |
| Balmer | 2 | Visible |
| Paschen | 3 | Infrared |
| Brackett | 4 | Far IR |
| Pfund | 5 | Far IR |

No classical model could explain *why* nature picks these specific wavelengths. Bohr did.

### Bohr's three postulates

1. **Stationary states.** An electron can revolve in certain special orbits **without radiating**, contrary to classical electromagnetism. Each such orbit is a stationary state of definite energy.

2. **Quantisation of angular momentum.** The allowed orbits are those for which the angular momentum is an integer multiple of $\hbar = h/2\pi$:
$$L = m v r = \frac{nh}{2\pi}, \qquad n = 1, 2, 3, \dots$$

3. **Frequency condition.** When the electron jumps from a higher state $E_i$ to a lower state $E_f$, a single photon carries off the difference (energy quantisation from [[phy-25-dual-nature]]):
$$h\nu = E_i - E_f.$$

### Deriving the radii and energies (hydrogen-like, charge $+Ze$)

I'll do it for a general **hydrogen-like** (one-electron) atom — nucleus charge $+Ze$ — because JEE loves $\text{He}^+$ ($Z=2$) and $\text{Li}^{2+}$ ($Z=3$). Plain hydrogen is just $Z=1$.

The force balance with nucleus charge $Ze$:

$$\frac{1}{4\pi\varepsilon_0}\frac{Ze^2}{r^2} = \frac{mv^2}{r}. \tag{1}$$

The quantisation condition:

$$mvr = \frac{nh}{2\pi}. \tag{2}$$

Eliminate $v$ between (1) and (2) to get the **radius of the $n$-th orbit**:

$$\boxed{\,r_n = \frac{\varepsilon_0 h^2}{\pi m e^2}\cdot\frac{n^2}{Z} = a_0\frac{n^2}{Z}\,}, \qquad a_0 = \frac{\varepsilon_0 h^2}{\pi m e^2} = 0.529\ \text{Å} = 5.29\times10^{-11}\ \text{m}.$$

$a_0$ is the **Bohr radius** (the $n=1$, $Z=1$ orbit). So $r_n \propto n^2/Z$: orbits balloon as $n^2$ and shrink as $1/Z$.

The **speed** in the $n$-th orbit, from (2) with $r_n$:

$$\boxed{\,v_n = \frac{e^2}{2\varepsilon_0 h}\cdot\frac{Z}{n} = \alpha c\,\frac{Z}{n}\,}, \qquad v_n = 2.19\times10^6\,\frac{Z}{n}\ \text{m/s},$$

where $\alpha = e^2/(2\varepsilon_0 hc) \approx 1/137$ is the **fine-structure constant**. So $v_n \propto Z/n$ — even hydrogen's ground-state electron moves at $\sim 1\%$ of light speed.

Now the **energy**. Using $E = -\dfrac{Ze^2}{8\pi\varepsilon_0 r}$ (the bound-orbit result with charge $Ze$) and substituting $r_n$:

$$\boxed{\,E_n = -\frac{me^4}{8\varepsilon_0^2 h^2}\cdot\frac{Z^2}{n^2} = -13.6\,\frac{Z^2}{n^2}\ \text{eV}\,}.$$

For hydrogen ($Z=1$): $E_1 = -13.6$ eV, $E_2 = -3.40$ eV, $E_3 = -1.51$ eV, … converging to $0$ at $n=\infty$. The rungs **bunch up** near the top.

Two energies worth naming:

- **Kinetic** $K_n = -E_n = +13.6\,Z^2/n^2$ eV (it's $+|E_n|$).
- **Potential** $U_n = 2E_n = -27.2\,Z^2/n^2$ eV. Always $U_n = -2K_n$ and $E_n = -K_n$.

### Energy levels, ground state, ionisation, excitation

- **Ground state** = $n=1$, lowest (most negative) energy. For H, $E_1 = -13.6$ eV.
- **Ionisation energy** = energy to lift the electron from $n=1$ to $n=\infty$: $0-(-13.6) = 13.6$ eV for hydrogen ($13.6\,Z^2$ in general). This matched experiment beautifully — Bohr's triumph.
- **Excitation energy** = energy to jump to a higher level, e.g. $E_2-E_1 = 10.2$ eV (first excitation), $E_3-E_1=12.09$ eV.

A subtlety JEE exploits: a $10.2$ eV photon can excite hydrogen from $n=1$ to $n=2$, but a $10.0$ eV photon **cannot** (no level matches) — so it passes straight through. Yet a free *electron* with $10.0$ eV *can* excite the atom, because the electron need not give up *all* its energy; it keeps the leftover $0.2$ eV as recoil kinetic energy. Photons are all-or-nothing; particles can give partial energy.

### Back to the spectrum — recovering Rydberg

Drop the electron from $n_i$ to $n_f$. The emitted photon energy is

$$h\nu = E_{n_i} - E_{n_f} = 13.6\,Z^2\left(\frac{1}{n_f^2} - \frac{1}{n_i^2}\right)\ \text{eV}.$$

Convert to wavelength via $1/\lambda = \nu/c$:

$$\frac{1}{\lambda} = R Z^2\left(\frac{1}{n_f^2} - \frac{1}{n_i^2}\right), \qquad R = \frac{me^4}{8\varepsilon_0^2 h^3 c} = 1.097\times10^7\ \text{m}^{-1}.$$

Bohr **derived** the Rydberg constant from $m$, $e$, $\varepsilon_0$, $h$, $c$ — it agreed with the measured value to a fraction of a percent. That's why people believed him.

Useful counting facts for emission:

- From level $n$ down to ground, the maximum number of *distinct* spectral lines a sample can emit is $\dfrac{n(n-1)}{2}$ (every pair of levels gives one line).
- The **series limit** ($n_i\to\infty$) of any series is its shortest wavelength.
- Within a series, the **first line** (smallest $n_i$ jump, e.g. $3\to2$, "H$_\alpha$") is the **longest** wavelength / lowest energy.

### de Broglie's beautiful explanation of postulate 2

Bohr's quantisation rule looked arbitrary until de Broglie ([[phy-25-dual-nature]]) gave it a reason. Treat the orbiting electron as a **wave** of wavelength $\lambda = h/p = h/(mv)$. A stable orbit is one where the wave joins up smoothly with itself — a **standing wave** around the circle. That requires the circumference to fit a whole number of wavelengths:

$$2\pi r_n = n\lambda = \frac{nh}{mv} \quad\Longrightarrow\quad mvr_n = \frac{nh}{2\pi}.$$

That's exactly Bohr's second postulate. Quantisation isn't arbitrary — it's the resonance condition for the electron's matter-wave. (Connects naturally to standing waves on a string from [[phy-14-waves]].)

### Characteristic & continuous X-rays; Moseley's law (JEE-Advanced extra)

Fire **high-energy electrons** at a metal target (in an X-ray tube) and you get two things:

- **Continuous X-rays (Bremsstrahlung):** electrons decelerate abruptly in the target and radiate a *continuous* range of wavelengths. There's a sharp **minimum wavelength** (Duane–Hunt limit) set by an electron dumping *all* its energy into one photon:
$$\lambda_{\min} = \frac{hc}{eV} = \frac{1240\ \text{nm·V}}{V}\quad(\lambda_{\min}\text{ in nm, } V \text{ in volts}).$$
$\lambda_{\min}$ depends only on the tube voltage $V$, *not* on the target material.

- **Characteristic X-rays:** the bombarding electron knocks out an *inner-shell* electron; an outer electron falls in to fill the hole, emitting a sharp line ($K_\alpha$: $n=2\to1$, $K_\beta$: $n=3\to1$, etc.). These wavelengths depend on the **target element** — its fingerprint.

**Moseley's law** says the frequency of a characteristic line varies as

$$\sqrt{\nu} = a\,(Z - b),$$

a straight line in $\sqrt{\nu}$ vs $Z$. Here $b$ is a **screening constant** ($b\approx1$ for the $K_\alpha$ line, because the one remaining $K$-electron shields one unit of nuclear charge). Effectively the inner electron sees an effective charge $Z_{\text{eff}}=Z-b$, so $\nu \propto (Z-b)^2$. Moseley's law pinned down atomic number $Z$ as the true ordering principle of the periodic table (see [[chem-14-periodicity]], [[chem-03-atomic-structure]]).

### Limitations of the Bohr model

It's a brilliant but **semi-classical** patch, and it fails in important ways:

- Works only for **hydrogen-like (single-electron)** atoms — fails even for helium (can't handle electron–electron repulsion).
- Can't explain the **relative intensities** of spectral lines (some transitions are favoured).
- Can't explain **fine structure** (line splitting), the **Zeeman effect** (splitting in a magnetic field), or **chemical bonding**.
- It clashes with the **Heisenberg uncertainty principle**: a sharply defined orbit (exact $r$ *and* exact $p$ at once) isn't allowed. Modern **quantum mechanics** replaces Bohr's orbits with probability clouds (**orbitals**) and four quantum numbers $(n,\ell,m_\ell,m_s)$ — the foundation of [[chem-03-atomic-structure]] and [[chem-04-bonding]]. For a pure Coulomb potential the energy still depends only on $n$, which is why Bohr got the hydrogen *energies* right.

## Worked examples

**Example 1 — Distance of closest approach.** A $5.0$ MeV $\alpha$-particle is fired head-on at a stationary copper nucleus ($Z=29$). Find the distance of closest approach.

Energy conservation: $K = \dfrac{1}{4\pi\varepsilon_0}\dfrac{(2e)(Ze)}{r_0}$.

$$r_0 = \frac{2Ze^2}{4\pi\varepsilon_0 K} = \frac{(9\times10^9)(2)(29)(1.6\times10^{-19})^2}{5.0\times10^6\times1.6\times10^{-19}}.$$

Numerator: $9\times10^9 \times 2\times29 \times 2.56\times10^{-38} = 1.336\times10^{-26}$. Denominator: $8.0\times10^{-13}$ J.

$$r_0 = \frac{1.336\times10^{-26}}{8.0\times10^{-13}} \approx 1.67\times10^{-14}\ \text{m} \approx 16.7\ \text{fm}.$$

**Example 2 — Radius, speed, energy of an excited He$^+$ ion.** For singly ionised helium ($Z=2$) in the $n=2$ state, find $r$, $v$, and $E$.

Use the scaling $r_n = a_0 n^2/Z$, $v_n = 2.19\times10^6\,Z/n$ m/s, $E_n=-13.6\,Z^2/n^2$ eV.

$$r = 0.529\,\text{Å}\times\frac{2^2}{2} = 0.529\times2 = 1.06\ \text{Å}.$$
$$v = 2.19\times10^6\times\frac{2}{2} = 2.19\times10^6\ \text{m/s}.$$
$$E = -13.6\times\frac{2^2}{2^2} = -13.6\ \text{eV}.$$

Neat coincidence: He$^+$ at $n=2$ has the *same* energy as H at $n=1$ — because $E\propto Z^2/n^2$ and $2^2/2^2 = 1^2/1^2$.

**Example 3 — Spectral line and counting.** A hydrogen sample is excited so that all atoms reach $n=4$. (a) How many distinct emission lines appear? (b) Find the wavelength of the longest-wavelength line in the Balmer series produced.

(a) Lines $=\dfrac{n(n-1)}{2}=\dfrac{4\cdot3}{2}=6$.

(b) Longest wavelength in Balmer ($n_f=2$) is the smallest-energy jump reaching $n=2$: that's $n_i=3\to n_f=2$ (H$_\alpha$).
$$\frac{1}{\lambda} = R\left(\frac{1}{2^2}-\frac{1}{3^2}\right) = 1.097\times10^7\left(\frac14-\frac19\right) = 1.097\times10^7\times\frac{5}{36}.$$
$$\frac{1}{\lambda} = 1.524\times10^6\ \text{m}^{-1} \Rightarrow \lambda = 6.56\times10^{-7}\ \text{m} = 656\ \text{nm}\ (\text{red}).$$

**Example 4 — Photon vs electron excitation; recoil.** A hydrogen atom in the ground state is hit by a photon of $12.5$ eV. What happens? Then repeat with a free electron of kinetic energy $12.5$ eV.

Allowed levels above ground (energy needed from $n=1$): $n=2$ needs $10.2$ eV, $n=3$ needs $12.09$ eV, $n=4$ needs $12.75$ eV.

- **Photon (all-or-nothing):** $12.5$ eV doesn't match any transition exactly (the largest it *can* fully supply is $12.09$ eV to $n=3$; $n=4$ needs $12.75 > 12.5$). A photon can only be absorbed if it *exactly* matches a level gap, so the $12.5$ eV photon is **not absorbed** — it passes through. (If the question instead asks about a beam that *does* excite, you'd need exactly $10.2$, $12.09$, or $12.75$ eV.)

- **Electron (can give partial energy):** the electron can excite the atom to $n=3$ (cost $12.09$ eV) and walk away with the leftover $12.5-12.09 = 0.41$ eV as kinetic energy. So the atom *is* excited to $n=3$. The atom then de-excites, emitting up to $\frac{3\cdot2}{2}=3$ lines (transitions $3\to2$, $3\to1$, $2\to1$).

This photon-vs-particle distinction is a classic JEE trap.

## Common traps

- **Forgetting the $Z^2$ / $Z$ scaling.** For hydrogen-like ions: $E\propto Z^2/n^2$, $r\propto n^2/Z$, $v\propto Z/n$. Plugging hydrogen's bare numbers for He$^+$ or Li$^{2+}$ loses factors of 4 and 9.
- **Sign and factor confusion in energies.** $E_n = -13.6\,Z^2/n^2$ eV. Kinetic $K=-E=+|E|$; potential $U=2E=-2K$. Total energy is **negative**; ionisation energy is **positive** $=|E_n|$.
- **Photon all-or-nothing vs electron partial transfer.** A photon must match a level gap *exactly* to be absorbed; a colliding electron need only have *at least* the gap energy and keeps the rest. Don't treat them the same.
- **Rydberg with the wrong rung order.** $\dfrac1\lambda = RZ^2\big(\tfrac{1}{n_f^2}-\tfrac{1}{n_i^2}\big)$ with $n_i>n_f$. "First line of a series" = smallest jump = **longest** $\lambda$; "series limit" = $n_i\to\infty$ = **shortest** $\lambda$.
- **Distance of closest approach $\ne$ nuclear radius.** $r_0$ is only an *upper bound*; the $\alpha$ reverses before touching the nucleus.
- **Number of spectral lines.** From level $n$ to ground it's $\dfrac{n(n-1)}{2}$ for a *sample* of many atoms; a *single* atom emits only one photon per de-excitation step.
- **$\lambda_{\min}$ of continuous X-rays depends on tube voltage, not target;** characteristic-line wavelengths depend on the target element, not voltage. Don't swap them.
- **Bohr orbits aren't real paths.** They violate the uncertainty principle; the model just happens to get hydrogen *energies* right.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — For the $\text{Li}^{2+}$ ion ($Z=3$), what is the ground-state energy and the radius of the $n=2$ orbit?</summary>

$E_1 = -13.6\times\dfrac{3^2}{1^2} = -122.4$ eV. Radius $r_2 = 0.529\times\dfrac{2^2}{3} = 0.705$ Å. Because $E\propto Z^2$, Li$^{2+}$ is bound far more tightly than hydrogen; because $r\propto n^2/Z$, its orbits are smaller for given $n$.

</details>

<details class="check"><summary>Checkpoint 2 — Why does the Rutherford atom fail, and which one of Bohr's postulates directly fixes it?</summary>

A circling electron accelerates, so classically it must radiate, spiral in, and the atom collapses while emitting a continuous spectrum. Bohr's **first postulate** (stationary, non-radiating orbits) fixes the collapse; the quantisation (second) plus the frequency condition (third) then give the discrete line spectrum.

</details>

<details class="check"><summary>Checkpoint 3 — A hydrogen atom emits a photon of energy $12.09$ eV. Between which levels did the electron jump, and to which spectral series does this line belong?</summary>

$12.09$ eV $= 13.6\big(\tfrac{1}{1^2}-\tfrac{1}{3^2}\big) = 13.6\times\tfrac{8}{9}$ eV, so the jump is $n=3\to n=1$. Since $n_f=1$, it's the **Lyman series** (ultraviolet) — specifically the second Lyman line.

</details>

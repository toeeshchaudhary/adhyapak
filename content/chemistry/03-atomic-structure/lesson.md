# Atomic Structure

> When you switch on a sodium street lamp and it glows that exact orange, or when a chemist identifies an unknown sample by the precise colours it emits in a flame, you are watching electrons jump between fixed energy "shelves" inside atoms — this chapter is the rulebook for those shelves, and it underwrites the entire periodic table, every chemical bond, and every spectrum you'll ever meet.

**Prerequisites:** [[chem-01-mole-concept]]

## The big idea

An atom is almost entirely empty space. At its heart sits a tiny, dense, positively charged **nucleus** (protons + neutrons), and around it live the **electrons** — but *not* like planets on neat tracks. The deep surprise of the 20th century was this: **an electron's energy can only take certain discrete values, never anything in between.** It's like a staircase, not a ramp. You can stand on step 1 or step 2, but never halfway between.

Everything in this chapter is the story of pinning down *which* steps are allowed, *how far* the electron sits from the nucleus on each one, and *where in space* it is likely to be found. Get those three things — energy, size, shape — and you can predict an element's chemistry. That's why the same handful of rules explains why helium is inert, why sodium burns orange, and why chromium breaks the filling pattern.

## Build-up

### Counting the pieces: $Z$, $A$, isotopes

An atom is built from three particles. Their charges and masses (you should know these cold):

| Particle | Charge | Mass |
|---|---|---|
| Electron $e^-$ | $-1.602\times10^{-19}$ C | $9.109\times10^{-31}$ kg ($\approx 0$ u) |
| Proton $p$ | $+1.602\times10^{-19}$ C | $1.673\times10^{-27}$ kg ($\approx 1$ u) |
| Neutron $n$ | $0$ | $1.675\times10^{-27}$ kg ($\approx 1$ u) |

We label a species $^{A}_{Z}\text{X}$ where

$$Z = \text{atomic number} = \text{number of protons}, \qquad A = \text{mass number} = Z + N$$

with $N$ the number of neutrons. In a **neutral** atom, electrons $=$ protons $= Z$. For an ion, count protons from $Z$ but adjust electrons by the charge; neutrons are *always* $A-Z$.

- **Isotopes:** same $Z$, different $A$ (e.g. $^{1}_{1}\text{H}$, $^{2}_{1}\text{H}$, $^{3}_{1}\text{H}$). Same chemistry (chemistry is run by electrons), different mass.
- **Isobars:** same $A$, different $Z$ (e.g. $^{14}_{6}\text{C}$ and $^{14}_{7}\text{N}$).
- **Isotones:** same $N$. **Isoelectronic:** same number of electrons (e.g. $\text{N}^{3-}$, $\text{O}^{2-}$, $\text{F}^-$, $\text{Ne}$, $\text{Na}^+$ all have 10).

The famous early experiments — Thomson's $e/m_e = 1.758\times10^{11}\ \text{C kg}^{-1}$ from cathode rays, Millikan's oil-drop giving $e = 1.602\times10^{-19}$ C as the quantum of charge, and Rutherford's $\alpha$-scattering (most $\alpha$ pass straight through; a few in 20000 bounce back) — together proved the atom is a tiny nucleus in a vast empty cloud of electrons.

### Light first: the language we use to probe atoms

Atoms talk to us through **light**, so we need the vocabulary of electromagnetic radiation. A wave is described by its wavelength $\lambda$, frequency $\nu$, and the wavenumber $\bar\nu$. In vacuum all EM waves travel at $c = 3.0\times10^{8}\ \text{m s}^{-1}$:

$$c = \nu\lambda, \qquad \bar\nu = \frac{1}{\lambda} = \frac{\nu}{c}$$

$\bar\nu$ (units $\text{cm}^{-1}$) counts waves per unit length — beloved in spectroscopy. This wave picture explains interference and diffraction beautifully. But three experiments refused to fit a pure wave picture, and cracked atoms open. (The deeper physics of light as a wave lives in [[phy-24-wave-optics]] and [[phy-22-em-waves]].)

### Planck's quantum and the photon

Hot bodies glow (black-body radiation), and the colour shifts blue as they get hotter. Classical wave theory predicted the intensity wrongly. **Planck (1900)** fixed it by a radical assumption: energy is emitted/absorbed only in discrete packets,

$$E = h\nu = \frac{hc}{\lambda}, \qquad h = 6.626\times10^{-34}\ \text{J s}$$

A packet of light is a **photon**, and its energy is $h\nu$ — proportional to frequency, *not* brightness. (This is the same quantisation idea that underlies [[phy-25-dual-nature]] and [[phy-26-atoms]].)

### The photoelectric effect

Shine light on a metal and electrons fly off — but only if $\nu$ exceeds a metal-specific **threshold** $\nu_0$, no matter how bright the light. Einstein (1905) explained it with photons: one photon kicks out one electron, paying first the **work function** $W_0 = h\nu_0$ (energy to escape the surface), and the rest becomes kinetic energy:

$$h\nu = W_0 + \tfrac{1}{2}m_e v^2 = h\nu_0 + \tfrac{1}{2}m_e v_{\max}^2$$

Brighter light = more photons = more electrons ejected, but each electron's KE depends only on $\nu$. (The full circuit treatment — stopping potential $V_0$ with $eV_0 = \tfrac12 m_e v_{\max}^2$ — is in [[phy-25-dual-nature]].)

### Atomic spectra and the Bohr model

A hot gas of hydrogen doesn't glow with all colours — it emits only specific, sharp **lines**. Balmer and Rydberg found the visible lines obey a strikingly simple formula:

$$\bar\nu = R_H\left(\frac{1}{n_1^{2}} - \frac{1}{n_2^{2}}\right), \qquad R_H = 1.09677\times10^{7}\ \text{m}^{-1}$$

This discreteness is the staircase, screaming. **Bohr (1913)** explained it for hydrogen with three postulates:

1. The electron orbits in certain **stationary states** of fixed energy — it does *not* radiate while in them (rescuing the atom from collapsing, which classical physics in [[phy-18-moving-charges-magnetism]] would otherwise demand).
2. **Angular momentum is quantised:** $\;m_e v r = n\dfrac{h}{2\pi}, \quad n = 1, 2, 3, \dots$
3. Radiation is emitted/absorbed only on a jump between states: $\;\Delta E = E_2 - E_1 = h\nu$ (Bohr's frequency rule).

Setting Coulomb attraction equal to the centripetal force needed for the circular orbit (the physics of [[phy-15-electrostatics]] and circular motion),

$$\frac{kZe^{2}}{r^{2}} = \frac{m_e v^{2}}{r},$$

and combining with the quantisation condition gives the three master results for a **hydrogen-like (one-electron) species** of nuclear charge $Z$:

$$r_n = 0.529\,\frac{n^{2}}{Z}\ \text{Å}, \qquad v_n = 2.18\times10^{6}\,\frac{Z}{n}\ \text{m s}^{-1},$$

$$E_n = -2.18\times10^{-18}\,\frac{Z^{2}}{n^{2}}\ \text{J} = -13.6\,\frac{Z^{2}}{n^{2}}\ \text{eV}$$

Read these like a story: orbits grow as $n^2$ and shrink as nuclear charge $Z$ rises; speed grows with $Z$ and falls with $n$. Energy is **negative** — that just means the electron is *bound* (it would take energy to drag it to $n=\infty$, where $E=0$). The most negative state, $n=1$, is the **ground state**: most stable. The energy to fully remove the ground-state electron, $13.6\,Z^2$ eV, is the **ionisation energy**.

For a transition $n_i \to n_f$,

$$\Delta E = 13.6\,Z^{2}\left(\frac{1}{n_i^{2}} - \frac{1}{n_f^{2}}\right)\text{eV}, \qquad \bar\nu = R_H Z^{2}\left(\frac{1}{n_f^{2}} - \frac{1}{n_i^{2}}\right)$$

The hydrogen series are named by where the electron *lands*: Lyman ($n_f=1$, UV), Balmer ($n_f=2$, visible), Paschen ($n_f=3$), Brackett ($n_f=4$), Pfund ($n_f=5$) — all IR. A useful counting fact: the number of distinct spectral lines from level $n$ down to the ground state is $\dfrac{n(n-1)}{2}$.

Bohr nailed hydrogen but **failed** elsewhere: he couldn't explain multi-electron spectra, fine-structure doublets, the Zeeman (magnetic) and Stark (electric) splittings, or bonding. And he illegally assumed a definite orbit *and* a definite speed at once — which the next idea forbids.

### Matter waves: de Broglie

If light (a wave) carries momentum like a particle, then maybe particles carry a wavelength like a wave. **de Broglie (1924):**

$$\lambda = \frac{h}{p} = \frac{h}{mv}$$

This is huge but tiny — a cricket ball has $\lambda \sim 10^{-34}$ m (undetectable); an electron's is atom-sized (and gives us electron microscopes). A neat consequence: Bohr's quantisation $m_e v r = nh/2\pi$ is exactly the condition that a whole number of electron wavelengths fits around the orbit, $2\pi r = n\lambda$ — the orbit is a standing wave. Handy forms for an electron accelerated through potential $V$:

$$\lambda = \frac{h}{\sqrt{2mKE}} = \frac{h}{\sqrt{2meV}} = \frac{12.27}{\sqrt{V}}\ \text{Å (electron, } V \text{ in volts)}$$

(Same matter-wave idea as [[phy-25-dual-nature]].)

### Heisenberg's uncertainty principle

If the electron is wave-like, it cannot have both a definite position and a definite momentum. Heisenberg (1927):

$$\Delta x\,\Delta p_x \geq \frac{h}{4\pi}, \qquad \text{equivalently}\quad \Delta x\,\Delta v_x \geq \frac{h}{4\pi m}$$

For a cricket ball this limit is laughably small (irrelevant); for an electron it's enormous — pin its position and its velocity becomes wildly uncertain. **This is the death certificate of the Bohr orbit:** "the electron is here, moving at this speed" is forbidden. We must replace certainty with **probability**.

### The quantum-mechanical model: orbitals and quantum numbers

Schrödinger (1926) wrote a wave equation $\hat{H}\psi = E\psi$ whose solutions $\psi$ (wave functions) describe the electron. $\psi$ itself has no physical meaning, but $|\psi|^2$ is the **probability density** — the chance per unit volume of finding the electron at a point (Born's interpretation). A one-electron wave function is called an **atomic orbital**. Solving the equation throws out three quantum numbers *automatically*; a fourth is added for spin.

- **Principal quantum number $n = 1, 2, 3, \dots$** — sets the shell (K, L, M, N), the **size**, and (mostly) the **energy**. Larger $n$ = bigger, higher-energy orbital, electron farther out.
- **Azimuthal / orbital quantum number $\ell = 0, 1, \dots, (n-1)$** — sets the **subshell and shape** (and orbital angular momentum $|\vec L| = \sqrt{\ell(\ell+1)}\,\dfrac{h}{2\pi}$). Names: $\ell = 0,1,2,3 \to s, p, d, f$.
- **Magnetic quantum number $m_\ell = -\ell, \dots, 0, \dots, +\ell$** — sets the **orientation** in space; gives $2\ell+1$ orbitals per subshell ($1$ s, $3$ p, $5$ d, $7$ f).
- **Spin quantum number $m_s = +\tfrac12$ or $-\tfrac12$** — the electron's intrinsic spin, two states ($\uparrow\downarrow$).

So each shell holds $n^2$ orbitals and (by spin) $2n^2$ electrons. An orbital is fully fixed by $(n, \ell, m_\ell)$; an electron by all four.

### Shapes, nodes, and radial plots

- **s orbitals** ($\ell=0$): spherical, non-directional. Size grows $1s < 2s < 3s$.
- **p orbitals** ($\ell=1$): dumbbell, two lobes along an axis ($p_x, p_y, p_z$), with one nodal **plane** through the nucleus.
- **d orbitals** ($\ell=2$): mostly four-lobed cloverleaf ($d_{xy}, d_{yz}, d_{xz}, d_{x^2-y^2}$) plus the distinctive $d_{z^2}$; two angular nodes each. (These shapes drive crystal-field splitting in [[chem-20-coordination]].)

Where $|\psi|^2 = 0$ you have a **node** — a surface of zero probability. There are two kinds, and the totals are worth memorising:

$$\text{radial (spherical) nodes} = n - \ell - 1, \quad \text{angular (planar) nodes} = \ell, \quad \text{total nodes} = n - 1$$

(For hydrogen, the **radial probability** $4\pi r^2|\psi|^2$ peaks at $r = a_0 = 0.529$ Å for $1s$ — exactly the Bohr radius, a lovely consistency check.)

**How $\psi$ and $\psi^2$ actually vary with $r$ (the $1s$ and $2s$ plots).** It pays to picture three different curves, because exams ask you to recognise them by eye. Think of $r$ as simply "how far out from the nucleus we are."

- **$1s$:** the wave function $\psi$ starts at a maximum *at the nucleus* ($r=0$) and decays smoothly to zero as $r$ grows — never crossing zero, never changing sign (no node). The probability density $\psi^2$ does the same: highest right at the nucleus, fading out. But the **radial distribution** $4\pi r^2\psi^2$ — the chance of finding the electron in a thin shell at distance $r$ — is zero at the nucleus (the shell has no volume there), rises to a single hump peaking at $a_0 = 0.529$ Å, then falls. So "most probable distance" $\ne$ "highest density"; the $r^2$ factor pushes the *likeliest shell* outward.
- **$2s$:** now there is **one radial node**. The wave function $\psi$ starts positive at the nucleus, drops, **crosses zero** (changes sign — that crossing is the node, a sphere where $\psi=0$ and so $\psi^2=0$), goes negative, then climbs back toward zero far out. Squaring it, $\psi^2$ shows **two humps with a gap of zero probability between them** (the node). The radial distribution $4\pi r^2\psi^2$ likewise has two peaks, the outer one larger and farther from the nucleus than the $1s$ peak — which is just $2s$ being a bigger, higher-energy orbital.

The takeaway: counting sign-changes of $\psi$ against $r$ literally counts the radial nodes ($n-\ell-1$), and the dip-to-zero in $\psi^2$ marks where the electron is *never* found.

### Energies of orbitals and the $(n+\ell)$ rule

For **hydrogen (one electron)** energy depends only on $n$: $\;2s = 2p$, $\;3s = 3p = 3d$ (these are *degenerate*). But in **multi-electron atoms**, inner electrons partially **shield** the nucleus, so an outer electron feels a reduced **effective nuclear charge**

$$Z_{\text{eff}} = Z - \sigma \quad (\sigma = \text{screening constant}).$$

Penetration matters: $s$ penetrates closer to the nucleus than $p$, which beats $d$ — so within a shell $E_s < E_p < E_d < E_f$. The order of filling follows the **$(n+\ell)$ rule**: lower $(n+\ell)$ fills first; for ties, lower $n$ wins. This is why $4s$ ($n+\ell=4$) fills before $3d$ ($n+\ell=5$). The resulting sequence:

$$1s,\ 2s,\ 2p,\ 3s,\ 3p,\ 4s,\ 3d,\ 4p,\ 5s,\ 4d,\ 5p,\ 6s,\ 4f,\ 5d,\ 6p,\ 7s\dots$$

(This ordering is the skeleton of [[chem-14-periodicity]] and the whole [[chem-19-d-f-block]].)

### Filling the orbitals: Aufbau, Pauli, Hund

Three rules build the **electronic configuration**:

1. **Aufbau:** fill lowest-energy orbitals first (the $(n+\ell)$ sequence above).
2. **Pauli exclusion:** no two electrons share all four quantum numbers — so an orbital holds at most **two** electrons, and they must be opposite-spin.
3. **Hund's rule of maximum multiplicity:** within a set of degenerate orbitals, place one electron in each (parallel spins) before any pairing. Singly-filled-first maximises spin and stabilises via **exchange energy**.

**Stability of half- and fully-filled subshells.** Symmetrical distributions ($p^3, p^6, d^5, d^{10}, f^7, f^{14}$) are extra stable (small shielding + maximum exchange energy). This is why **chromium is $[\text{Ar}]3d^5 4s^1$**, not $3d^4 4s^2$, and **copper is $[\text{Ar}]3d^{10}4s^1$**, not $3d^9 4s^2$.

**One subtle trap with ions:** electrons are *removed* from the highest-$n$ shell first. So for transition metals you fill $4s$ before $3d$, but you **ionise $4s$ before $3d$**. Thus $\text{Fe}$ is $[\text{Ar}]3d^6 4s^2$ but $\text{Fe}^{2+}$ is $[\text{Ar}]3d^6$ (not $3d^4 4s^2$).

## Worked examples

**Example 1 — counting particles in an ion.** How many protons, neutrons and electrons are in $^{56}_{26}\text{Fe}^{3+}$?

$Z=26$ so protons $=26$. Neutrons $=A-Z = 56-26 = 30$. The $3+$ charge means 3 fewer electrons than protons: electrons $= 26 - 3 = 23$. (Note neutrons never depend on charge.)

**Example 2 — Bohr energy and a spectral line.** Find the energy of the $n=3 \to n=2$ photon for hydrogen, and its wavelength.

$$\Delta E = 13.6\left(\frac{1}{2^2} - \frac{1}{3^2}\right) = 13.6\left(\frac{1}{4} - \frac{1}{9}\right) = 13.6\times\frac{5}{36} = 1.89\ \text{eV}.$$

Convert: $\Delta E = 1.89\times1.602\times10^{-19} = 3.03\times10^{-19}$ J. Then

$$\lambda = \frac{hc}{\Delta E} = \frac{(6.626\times10^{-34})(3.0\times10^{8})}{3.03\times10^{-19}} = 6.56\times10^{-7}\ \text{m} = 656\ \text{nm}.$$

That's the red H$_\alpha$ line of the Balmer series ($n_f=2$, visible) — exactly where it should be.

**Example 3 — uncertainty principle.** An electron's position is known to $\Delta x = 0.1$ Å $= 1.0\times10^{-11}$ m. Find the minimum uncertainty in its velocity.

$$\Delta v_x \geq \frac{h}{4\pi m\,\Delta x} = \frac{6.626\times10^{-34}}{4\pi(9.11\times10^{-31})(1.0\times10^{-11})} = 5.8\times10^{6}\ \text{m s}^{-1}.$$

That uncertainty is comparable to the electron's own Bohr speed — which is *exactly why* a definite orbit (Bohr's picture) is impossible and we need orbitals.

**Example 4 — quantum numbers, nodes, configuration.** For a $4d$ orbital: give $n$, $\ell$, the allowed $m_\ell$, and count radial, angular and total nodes. Then write the ground-state configuration of $\text{Cr}$ ($Z=24$) and of $\text{Cu}^{+}$ ($Z=29$).

$4d$: $n=4$, $\ell=2$, so $m_\ell \in \{-2,-1,0,+1,+2\}$ (five orbitals). Nodes: radial $= n-\ell-1 = 4-2-1 = 1$; angular $= \ell = 2$; total $= n-1 = 3$. ✓

$\text{Cr}$ ($Z=24$): naive Aufbau gives $[\text{Ar}]3d^4 4s^2$, but the half-filled $d^5$ is more stable, so $\boxed{[\text{Ar}]3d^5 4s^1}$.

$\text{Cu}$ ($Z=29$) is $[\text{Ar}]3d^{10}4s^1$ (fully-filled $d^{10}$ exception). To form $\text{Cu}^+$ remove the $4s$ electron first: $\text{Cu}^+ = \boxed{[\text{Ar}]3d^{10}}$.

## Common traps

- **Bohr formulas only apply to one-electron species** ($\text{H}, \text{He}^+, \text{Li}^{2+}, \text{Be}^{3+}$). Don't use $-13.6\,Z^2/n^2$ for neutral helium or anything with $\geq 2$ electrons.
- **Fill $4s$ before $3d$, but ionise $4s$ before $3d$.** $\text{Fe}^{2+} = [\text{Ar}]3d^6$, *not* $3d^4 4s^2$. This single point trips up huge numbers of students.
- **Energy is negative; "more negative" means more stable / lower.** $E_2 = -3.4$ eV is *higher* than $E_1 = -13.6$ eV. Don't be fooled by the minus sign — bigger magnitude = deeper well.
- **Photoelectron KE depends on frequency, not intensity.** Brighter light ejects *more* electrons, not *faster* ones. And below $\nu_0$, no electrons come out however bright the beam.
- **Use $\dfrac{h}{4\pi}$ in Heisenberg, not $h$ or $\dfrac{h}{2\pi}$.** A factor slip here is a guaranteed lost mark.
- **$n+\ell$ ties break by lower $n$.** $3d$ ($n+\ell=5$) vs $4p$ ($n+\ell=5$): $3d$ fills first because $n=3<4$.
- **Number of orbitals $=2\ell+1$, electrons per orbital $\leq 2$.** A "subshell" $\ell$ holds $2(2\ell+1)$ electrons; don't confuse orbitals with electrons.
- **Radial vs angular nodes.** Total nodes $= n-1$; of these, $\ell$ are angular (planar), the rest $(n-\ell-1)$ are radial. The $n-2$ "number of nodes" line you may recall from p-orbitals is the *radial* count for that specific case.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — A photon of wavelength 300 nm ejects an electron from a metal whose work function is $3.0\times10^{-19}$ J. What is the electron's maximum kinetic energy?</summary>

Photon energy $E = hc/\lambda = \dfrac{(6.626\times10^{-34})(3.0\times10^8)}{300\times10^{-9}} = 6.63\times10^{-19}$ J. Then $\text{KE}_{\max} = E - W_0 = 6.63\times10^{-19} - 3.0\times10^{-19} = 3.6\times10^{-19}$ J. Because Einstein's equation just splits the photon's energy into "escape cost" plus leftover kinetic energy.

</details>

<details class="check"><summary>Checkpoint 2 — How many radial and angular nodes does a $3p$ orbital have, and how many total?</summary>

$n=3$, $\ell=1$. Radial $= n-\ell-1 = 3-1-1 = 1$; angular $= \ell = 1$; total $= n-1 = 2$. The radial node is a sphere of zero probability; the angular node is the plane through the nucleus separating the two lobes.

</details>

<details class="check"><summary>Checkpoint 3 — Write the ground-state electronic configuration of $\text{Cu}$ ($Z=29$) and explain why it isn't $[\text{Ar}]3d^9 4s^2$.</summary>

$\text{Cu} = [\text{Ar}]3d^{10}4s^1$. One electron shifts from $4s$ to $3d$ because a completely-filled $d^{10}$ subshell has extra stability (symmetrical charge distribution, minimal shielding, maximal exchange energy) that outweighs the small $4s$–$3d$ energy gap.

</details>

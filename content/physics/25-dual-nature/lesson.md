# Dual Nature of Radiation & Matter

> Shine dim blue light on a metal and electrons fly off *instantly*; shine a million times brighter red light and *nothing* happens — that single stubborn fact broke classical physics, forced Einstein to declare light is made of bullets called photons, and won him his only Nobel Prize. This is where light learned to be a particle and electrons learned to be waves.

**Prerequisites:** [[phy-22-em-waves]]

## The big idea

By 1900 physicists were *certain* light was a wave. Interference, diffraction, polarisation — Maxwell's electromagnetic theory ([[phy-22-em-waves]]) explained all of it beautifully, and Hertz had even generated radio waves in the lab. Case closed.

Then a handful of experiments refused to fit. Shine ultraviolet light on a clean metal and electrons pop out — fine, light carries energy. But the *details* were all wrong. A wave should dump energy into the metal gradually, like the sea slowly filling a bucket, so faint light should *eventually* free an electron after a wait. Instead, emission was **instantaneous** or it didn't happen at all. A wave's energy lives in its *brightness* (intensity), so brighter light should kick electrons out faster. Instead, brightness changed *how many* electrons came out, never *how fast*. And below a certain **frequency** — no matter how blinding the light — *zero* electrons emerged.

Einstein's answer was outrageous: light isn't a smooth wave delivering energy continuously. It comes in **lumps** — discrete packets called **photons**, each carrying energy $E = h\nu$. One photon hits one electron, all-or-nothing. That one idea explains every weird detail.

And then de Broglie flipped the whole thing on its head: if waves can be particles, maybe **particles can be waves**. Every electron, every cricket ball, has a wavelength $\lambda = h/p$. This is the seed of all of quantum mechanics — the bridge to [[phy-26-atoms]].

## Build-up

### Getting electrons out of a metal: the work function

A metal is a lattice of positive ions in a sea of free electrons (the same electrons that carry current in [[phy-17-current-electricity]]). These electrons drift freely *inside* but can't escape — if one pokes out, the metal becomes positive and yanks it back. To break free, an electron needs a minimum energy called the **work function** $\phi_0$ (sometimes written $W$).

$$\phi_0 = \text{minimum energy to liberate an electron from the metal surface}$$

It's measured in **electron-volts**. One electron-volt is the energy an electron gains falling through $1$ volt:

$$1\ \text{eV} = 1.602 \times 10^{-19}\ \text{J}$$

Different metals have different $\phi_0$: caesium $\approx 2.1$ eV (easy, responds to visible light), zinc $\approx 4.3$ eV (needs UV). You can supply this energy three ways: **thermionic emission** (heat it — how old vacuum tubes work), **field emission** (a huge electric field $\sim 10^8\ \text{V/m}$ rips electrons out), or **photoelectric emission** (shine light on it). This chapter is about the third.

### The photoelectric experiment — what actually happens

A quick bit of history first, because JEE names the people. In **1887 Heinrich Hertz** — the same man who proved light is an electromagnetic wave — noticed *by accident* that a spark jumps across a metal gap more easily when **ultraviolet light** falls on the negative electrode. Light was somehow helping electrons leave the metal. He recorded the fact but didn't explain it. A few years later **Philipp Lenard** built the controlled apparatus that pinned the effect down: he showed the emitted particles were **electrons**, and measured how the photocurrent depended on light intensity, frequency, and the plate voltage. Those careful **Hertz–Lenard observations** are exactly the four facts we map out next.

The setup (Lenard's apparatus): an evacuated tube with a photosensitive **emitter** plate C and a **collector** plate A, a battery that can make A positive or negative relative to C, a voltmeter, and a microammeter. Monochromatic light hits C; freed electrons (**photoelectrons**) cross to A and register as a **photocurrent**. By dialling intensity, frequency, and plate voltage, the experimenters mapped four facts that no wave theory could survive:

**Fact 1 — Photocurrent vs intensity.** With A positive and frequency fixed, the photocurrent rises *linearly* with intensity. More intensity → more electrons per second. Makes sense for a wave *and* a particle, so far.

**Fact 2 — Photocurrent vs collector voltage; stopping potential.** Make A more and more positive and the current rises then **saturates** — every emitted electron is now being collected (the *saturation current*). Now make A *negative* (retarding). Electrons are repelled; only the fastest reach A. Crank the negative voltage until even the most energetic electron is turned back and the current hits **exactly zero**. That critical voltage is the **stopping potential** $V_0$. It measures the maximum kinetic energy of the photoelectrons:

$$K_{\max} = e V_0$$

The shock: **$V_0$ does not depend on intensity.** Brighter light of the same colour gives a bigger saturation current but the *same* stopping potential. So the *energy* of each electron is fixed by something other than brightness.

**Fact 3 — $V_0$ vs frequency; threshold frequency.** Now hold intensity fixed and change the *colour*. Higher frequency → larger $V_0$ → more energetic electrons. Plot $V_0$ against $\nu$ and you get a **straight line**. Below a certain **threshold frequency** $\nu_0$, $V_0$ would be zero — and in fact below $\nu_0$ *no electrons come out at all*, however intense the light. $\nu_0$ depends only on the metal.

**Fact 4 — No time lag.** Above threshold, emission begins within $\sim 10^{-9}$ s, even for absurdly dim light. There is no warm-up period.

### Why the wave theory dies

In the wave picture, an electron sits on the wavefront soaking up energy continuously from the whole beam. Then:

- Brighter light = bigger field amplitude = more energy per electron, so $K_{\max}$ *should* grow with intensity. **It doesn't** (Fact 2). ✗
- *Any* frequency, given enough time and brightness, should eventually free an electron. There should be **no threshold**. **There is** (Fact 3). ✗
- Dim light spreads thin over many electrons; calculation says a single electron would need *hours* to accumulate $\phi_0$. **Emission is instant** (Fact 4). ✗

Three strikes. The wave theory of light cannot explain the photoelectric effect. Something is fundamentally wrong with "light delivers energy continuously."

### Einstein's photon: light comes in lumps

In 1905 Einstein proposed that radiation energy isn't continuous — it's bundled into **quanta** (photons), each with energy

$$\boxed{E = h\nu = \frac{hc}{\lambda}}$$

where $h = 6.626 \times 10^{-34}\ \text{J·s}$ is **Planck's constant** and $c = 3 \times 10^8\ \text{m/s}$. The photoelectric effect is then a *single billiard-ball collision*: one photon hands all its energy $h\nu$ to one electron, all at once. The electron spends $\phi_0$ escaping and keeps the rest as kinetic energy. The maximum-energy electrons (those right at the surface, loosely bound) come out with

$$\boxed{K_{\max} = h\nu - \phi_0} \qquad \text{(Einstein's photoelectric equation)}$$

This *one line* nails every fact:

- **Threshold:** $K_{\max} \ge 0$ requires $h\nu \ge \phi_0$, i.e. $\nu \ge \nu_0$ where $$\nu_0 = \frac{\phi_0}{h}, \qquad \lambda_0 = \frac{hc}{\phi_0}.$$ Below $\nu_0$ a single photon simply lacks the energy to free an electron — and you only ever get *one* photon per electron, so piling on more dim photons never helps. ✓
- **Independence of intensity:** intensity = number of photons per second. More photons → more electrons (bigger current, Fact 1) but each collision is one-on-one, so $K_{\max}$ is untouched. ✓
- **Linear $V_0$ vs $\nu$:** combine $K_{\max}=eV_0$ with Einstein's equation: $$V_0 = \frac{h}{e}\,\nu - \frac{\phi_0}{e}.$$ A straight line of **slope $h/e$** (same for every metal!) and intercept $-\phi_0/e$. Millikan measured this slope, extracted $h$, and — having set out to *disprove* Einstein — proved him right instead. ✓
- **No time lag:** absorption of a single quantum is instantaneous. ✓

Two more handy forms. Since $K_{\max}=\tfrac{1}{2}mv_{\max}^2 = eV_0$, the fastest electron has speed

$$v_{\max} = \sqrt{\frac{2eV_0}{m}} = \sqrt{\frac{2(h\nu-\phi_0)}{m}}.$$

And in wavelength form, $K_{\max} = \dfrac{hc}{\lambda} - \phi_0$. A useful exam constant:

$$hc \approx 1240\ \text{eV·nm} \quad\Longrightarrow\quad E(\text{eV}) = \frac{1240}{\lambda\,(\text{nm})}.$$

### The photon as a particle: momentum

If light is particles, those particles should carry **momentum**. From relativity a massless particle has $E = pc$, so a photon's momentum is

$$\boxed{p = \frac{E}{c} = \frac{h\nu}{c} = \frac{h}{\lambda}}$$

Photons therefore exert **radiation pressure** and can knock electrons around — confirmed in 1924 by **Compton scattering** of X-rays. Key properties of a photon to memorise:

- Energy $E=h\nu$, momentum $p=h/\lambda$, speed $c$, **zero rest mass**.
- Electrically **neutral** — undeflected by electric and magnetic fields (unlike the charges in [[phy-18-moving-charges-magnetism]]).
- Photon number is *not* conserved — photons get created and absorbed; but total energy and momentum *are* conserved in any collision.
- Intensity controls photon *number*, never per-photon energy.

> **Radiation force tip:** A beam of power $P$ delivers photons carrying total momentum at rate $P/c$. Fully absorbed, the force is $F = P/c$; perfectly reflected (momentum reverses), $F = 2P/c$.

### Wave nature of matter: de Broglie's leap

In 1924 de Broglie argued nature should be symmetric: if waves act like particles, particles should act like waves. He gave every moving particle a **matter wave** of wavelength

$$\boxed{\lambda = \frac{h}{p} = \frac{h}{mv}}$$

Check it on a photon: $p = h/\lambda$ rearranges to exactly $\lambda = h/p$ — consistent. For matter, $\lambda$ is tiny because $h$ is tiny. A $0.12$ kg ball at $20$ m/s has $\lambda \sim 10^{-34}$ m — utterly unmeasurable, which is why cricket balls don't diffract. But an electron is $10^{30}$ times lighter: its $\lambda$ lands near $0.1$ nm — the spacing of atoms in a crystal. **Davisson–Germer** (1927) fired electrons at a nickel crystal and saw a *diffraction* pattern, exactly as for X-rays. Electrons are waves. (This wavelength being comparable to atomic spacing is precisely why electron microscopes outresolve light microscopes, and why de Broglie waves underpin the [[phy-26-atoms]] Bohr orbits.)

**de Broglie wavelength from kinetic energy.** Since $K = \dfrac{p^2}{2m}$, we get $p=\sqrt{2mK}$, so

$$\lambda = \frac{h}{\sqrt{2mK}}.$$

**From an accelerating voltage.** An electron (charge $e$, mass $m$) accelerated from rest through potential $V$ gains $K = eV$, hence

$$\lambda = \frac{h}{\sqrt{2meV}}.$$

Plug in the constants for an *electron* and you get the famous shortcut:

$$\boxed{\lambda_e = \frac{12.27}{\sqrt{V}}\ \text{Å}} \qquad (V \text{ in volts},\ 1\ \text{Å}=10^{-10}\ \text{m}).$$

So a $100$ V electron has $\lambda \approx 1.23$ Å. (At very high $V$ relativistic corrections matter, but JEE uses the non-relativistic form.)

> **Photon vs matter-wave — don't mix them up.** For a *photon*, $E=pc$ so $E = \dfrac{hc}{\lambda}$. For a *non-relativistic particle*, $E = \dfrac{p^2}{2m}$ so $E = \dfrac{h^2}{2m\lambda^2}$ — energy goes as $1/\lambda^2$, *not* $1/\lambda$. A photon and an electron of the *same wavelength* have very different energies.

## Worked examples

**Example 1 — Counting photons (energy & rate).**
A $2.0\ \text{mW}$ laser emits light of frequency $6.0 \times 10^{14}$ Hz. Find the energy per photon and the number emitted per second.

Energy per photon:
$$E = h\nu = (6.63\times10^{-34})(6.0\times10^{14}) = 3.98\times10^{-19}\ \text{J}.$$
The beam carries power $P = NE$ where $N$ is photons per second:
$$N = \frac{P}{E} = \frac{2.0\times10^{-3}}{3.98\times10^{-19}} = 5.0\times10^{15}\ \text{photons/s}.$$

**Example 2 — Full photoelectric workup.**
Caesium has $\phi_0 = 2.14$ eV. Light of wavelength $454$ nm strikes it. Find (a) the threshold wavelength, (b) $K_{\max}$, (c) the stopping potential, (d) the max electron speed.

(a) $\lambda_0 = \dfrac{hc}{\phi_0} = \dfrac{1240\ \text{eV·nm}}{2.14\ \text{eV}} = 579\ \text{nm}.$ Since $454 < 579$ nm, emission occurs. ✓

(b) Photon energy $E = \dfrac{1240}{454} = 2.73$ eV. Then
$$K_{\max} = E - \phi_0 = 2.73 - 2.14 = 0.59\ \text{eV}.$$

(c) $eV_0 = K_{\max} \Rightarrow V_0 = 0.59\ \text{V}.$ (In volts, the eV value of $K_{\max}$ *is* $V_0$ — a neat shortcut.)

(d) $K_{\max} = 0.59\times1.6\times10^{-19} = 9.4\times10^{-20}$ J.
$$v_{\max} = \sqrt{\frac{2K_{\max}}{m}} = \sqrt{\frac{2(9.4\times10^{-20})}{9.11\times10^{-31}}} \approx 4.6\times10^{5}\ \text{m/s}.$$

**Example 3 — Measuring Planck's constant from the slope.**
A $V_0$–$\nu$ plot for a metal is a straight line of slope $4.12\times10^{-15}$ V·s. Find $h$.

From $V_0 = \dfrac{h}{e}\nu - \dfrac{\phi_0}{e}$, slope $= h/e$, so
$$h = e\times\text{slope} = (1.6\times10^{-19})(4.12\times10^{-15}) = 6.6\times10^{-34}\ \text{J·s}. \checkmark$$
The slope is the *same for every metal* — only the intercept ($-\phi_0/e$) changes. That universality was Einstein's smoking gun.

**Example 4 — Matter wave from an accelerating voltage, plus a photon comparison.**
(a) Find the de Broglie wavelength of an electron accelerated through $100$ V. (b) A photon has the *same* wavelength. Find the ratio of the photon's energy to the electron's kinetic energy.

(a) Use the shortcut:
$$\lambda = \frac{12.27}{\sqrt{100}} = 1.227\ \text{Å} = 0.123\ \text{nm}.$$

(b) The electron's kinetic energy is $K_e = eV = 100$ eV. The photon's energy at $\lambda = 0.1227$ nm:
$$E_\gamma = \frac{1240}{0.1227} \approx 1.01\times10^{4}\ \text{eV} = 10.1\ \text{keV}.$$
$$\frac{E_\gamma}{K_e} = \frac{10100}{100} \approx 101.$$
The photon carries about $100\times$ more energy despite identical wavelength — because $E_\gamma \propto 1/\lambda$ while $K_e \propto 1/\lambda^2$. This is *the* trap to internalise.

## Common traps

- **$K_{\max} = h\nu - \phi_0$, not $h\nu$.** The photon energy is split: part pays the work function, the *rest* is kinetic. Forgetting $\phi_0$ is the most common slip.
- **Intensity ≠ energy per electron.** Brighter light → more photoelectrons (bigger current) but the *same* $K_{\max}$ and same $V_0$. Frequency, not intensity, sets the electron's energy.
- **Below threshold, nothing happens — period.** If $\nu < \nu_0$ (or $\lambda > \lambda_0$), increasing intensity, exposure time, or beam power gives *zero* photocurrent. No accumulation.
- **Stopping potential is set by the most energetic electron.** Not all photoelectrons have $K_{\max}$; $V_0$ stops the fastest ones. And $V_0$ is independent of intensity.
- **Photon energy: $E=hc/\lambda$. Matter-particle energy: $E=p^2/2m=h^2/2m\lambda^2$.** Never apply $E=hc/\lambda$ to an electron, and never apply $E=p^2/2m$ to a photon (a photon has no rest mass).
- **de Broglie $\lambda = h/p$ uses momentum, not speed alone.** A proton and electron at the *same speed* have very different $\lambda$ (different mass); at the same *kinetic energy*, $\lambda=h/\sqrt{2mK}$, so the lighter particle has the longer wavelength.
- **Use consistent units.** If $\phi_0$ is in eV, keep photon energy in eV ($E=1240/\lambda_{\text{nm}}$); if in joules, convert. Mixing eV and J silently breaks the arithmetic.
- **Saturation current** depends on intensity; **stopping potential** depends on frequency. Swapping these on a graph question is a classic error.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — Light of wavelength $600$ nm shines on a metal with work function $2.5$ eV. Does it emit photoelectrons?</summary>

Photon energy $E = \dfrac{1240}{600} = 2.07$ eV, which is *less* than $\phi_0 = 2.5$ eV. So no emission — no matter how bright the light. (Equivalently $\lambda_0 = 1240/2.5 = 496$ nm, and $600 > 496$ nm.)

</details>

<details class="check"><summary>Checkpoint 2 — You double the intensity of the incident light (frequency unchanged, above threshold). What happens to the saturation current and to the stopping potential?</summary>

Saturation current **doubles** (twice as many photons → twice as many photoelectrons per second). Stopping potential is **unchanged** — $K_{\max}=h\nu-\phi_0$ depends only on frequency, not intensity.

</details>

<details class="check"><summary>Checkpoint 3 — An electron and a proton have the same kinetic energy. Which has the longer de Broglie wavelength?</summary>

$\lambda = \dfrac{h}{\sqrt{2mK}}$. With $K$ equal, $\lambda \propto 1/\sqrt{m}$. The electron is far lighter, so the **electron** has the longer wavelength (by a factor $\sqrt{m_p/m_e}\approx 43$).

</details>

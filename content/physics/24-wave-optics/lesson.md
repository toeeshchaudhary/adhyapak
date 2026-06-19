# Wave Optics

> The shimmering rainbow on a soap bubble, the spread of colours off the back of a CD, the reason a telescope can't separate two stars no matter how much you magnify — none of these make sense if light is a ray. They all melt into one idea once you admit light is a **wave** that can add to and cancel itself.

**Prerequisites:** [[phy-14-waves]] , [[phy-23-ray-optics]]

## The big idea

In [[phy-23-ray-optics]] we treated light as a bundle of straight-line **rays** — good enough to build lenses and mirrors. That worked because the wavelength of light ($\sim 500\,\text{nm}$) is tiny next to a lens. But light is really a **wave** (an [[phy-22-em-waves|electromagnetic wave]]), and the instant two beams of light overlap, something a ray can never do happens: **they can add up to make it brighter, or cancel out to make it darker.** That is *interference*, and it is the whole heart of this chapter.

The single mental tool that organises everything here is the **wavefront**: imagine a surface joining all the points of a wave that are *oscillating in step* (same phase) — a crest sheet, if you like. A point source makes spherical wavefronts; far away those spheres flatten into **plane wavefronts**. Light energy always travels *perpendicular* to the wavefront — that perpendicular direction is exactly the "ray." Wave optics is the story of what happens when wavefronts meet, bend around edges, and get filtered by direction.

## Build-up

### Huygens' principle — how a wavefront moves

Christiaan Huygens (1678) gave a beautifully simple recipe for advancing a wavefront in time:

> **Every point on a wavefront acts as a source of tiny spherical "secondary wavelets" that spread forward at the wave speed $v$. After time $t$, the new wavefront is the common tangent (the forward envelope) of all these wavelets.**

Draw little spheres of radius $vt$ on every point of the current wavefront, wrap a surface around their front edges, and that surface is where the wave is at time $t$. (The backward-going envelope is discarded — a wavelet's amplitude is maximum forward and zero backward.)

This one construction reproduces all of ray optics:

**Law of reflection.** A plane wavefront hits a mirror at angle $i$. The part that lands first starts sending out wavelets while the rest of the wavefront is still arriving. Geometry of the two congruent right triangles forces the reflected wavefront to leave at angle $r = i$. Reflection law, recovered.

**Law of refraction (Snell's law).** A plane wavefront crosses from medium 1 (speed $v_1$) into medium 2 (speed $v_2$). While the trailing edge travels $BC = v_1 t$ in medium 1, the wavelet from the leading edge travels only $AE = v_2 t$ in medium 2. With $AC$ the shared hypotenuse:

$$\sin i = \frac{v_1 t}{AC}, \qquad \sin r = \frac{v_2 t}{AC} \;\Rightarrow\; \frac{\sin i}{\sin r} = \frac{v_1}{v_2}.$$

Writing $n = c/v$ for the [[phy-23-ray-optics|refractive index]], this is **Snell's law** $n_1 \sin i = n_2 \sin r$. Crucially the wave model predicts the dense medium is the *slow* one ($v_2 < v_1$ when bending toward the normal) — the opposite of Newton's corpuscle model, and experiment proved the wave right.

Two facts fall out for free when light enters a denser medium:

$$\boxed{\nu \text{ (frequency) stays the same}}, \qquad \lambda_{\text{medium}} = \frac{\lambda_{\text{vacuum}}}{n}, \qquad v = \frac{v_{\text{vacuum}}}{n}.$$

Frequency is set by the source and cannot change at a boundary; so when $v$ drops, $\lambda$ must drop in step ($v = \nu\lambda$). This is why **optical path length** $= n \times (\text{geometric path})$ — light "uses up" more wavelengths per metre in glass.

### Superposition and the interference idea

From [[phy-14-waves]]: when two waves overlap, displacements **add** (principle of superposition). Take two waves of equal amplitude $a$ meeting with a phase difference $\phi$:

$$y = a\cos\omega t + a\cos(\omega t + \phi) = \underbrace{2a\cos\tfrac{\phi}{2}}_{\text{resultant amplitude}}\cos\!\left(\omega t + \tfrac{\phi}{2}\right).$$

Intensity goes as amplitude squared, so

$$\boxed{I = 4 I_0 \cos^2\!\frac{\phi}{2}}$$

where $I_0$ is the intensity of one wave alone. Read this off:

- $\phi = 0, 2\pi, 4\pi, \dots$ → $\cos^2 = 1$ → $I = 4I_0$: **constructive interference** (brightest).
- $\phi = \pi, 3\pi, \dots$ → $\cos^2 = 0$ → $I = 0$: **destructive interference** (dark).

A **path difference** $\Delta x$ corresponds to a **phase difference** via the conversion you must have automatic:

$$\phi = \frac{2\pi}{\lambda}\,\Delta x.$$

So constructive: $\Delta x = n\lambda$; destructive: $\Delta x = (n+\tfrac12)\lambda$, with $n = 0,1,2,\dots$

**Coherence — the catch.** This stable bright/dark pattern only appears if $\phi$ stays *fixed in time*. Two independent bulbs flicker their phase every $\sim 10^{-10}\,\text{s}$, so $\phi$ scrambles and the $\cos^2$ term averages to $\tfrac12$: intensities just add, $I = 2I_0$, no fringes. Sources with a locked, constant phase difference are **coherent**. The trick to making coherent light is to split *one* source into two.

### Young's double-slit experiment (YDSE)

Thomas Young (1801) split one source by passing it through a single slit $S$, then through two close slits $S_1, S_2$. Because both daughter beams come from the *same* parent, they are coherent. They overlap on a screen a distance $D$ away and paint **fringes** — proof, finally, that light is a wave.

Geometry: slit separation $d$, screen distance $D \gg d$, a point on the screen at height $y$ from the centre. The extra path the $S_2$ wave travels is

$$\Delta x = d\sin\theta \approx d\tan\theta = \frac{y\,d}{D}.$$

**Bright fringe** (maximum) when $\Delta x = n\lambda$:

$$y_n = \frac{n\lambda D}{d}, \qquad n = 0, \pm1, \pm2,\dots$$

**Dark fringe** (minimum) when $\Delta x = (n+\tfrac12)\lambda$:

$$y_n = \left(n+\tfrac12\right)\frac{\lambda D}{d}.$$

Consecutive bright (or dark) fringes are evenly spaced. The gap between them — the **fringe width** — is the workhorse formula:

$$\boxed{\beta = \frac{\lambda D}{d}}.$$

Notice: $\beta \propto \lambda$ (red fringes wider than blue), $\beta \propto D$, $\beta \propto 1/d$. The central fringe ($n=0$, zero path difference) is bright and **white** in white light; coloured fringes flank it because each $\lambda$ has its own $\beta$.

**Intensity across the screen.** Since $\phi = \frac{2\pi}{\lambda}\Delta x = \frac{2\pi d y}{\lambda D}$,

$$I(y) = I_{\max}\cos^2\!\left(\frac{\pi d y}{\lambda D}\right), \qquad I_{\max} = 4I_0.$$

**Unequal amplitudes / general intensities.** If the two slits send intensities $I_1, I_2$ (amplitudes $a_1, a_2$):

$$I = I_1 + I_2 + 2\sqrt{I_1 I_2}\,\cos\phi, \qquad I_{\max} = (\sqrt{I_1}+\sqrt{I_2})^2,\quad I_{\min} = (\sqrt{I_1}-\sqrt{I_2})^2.$$

The **fringe visibility** (contrast) is $V = \dfrac{I_{\max}-I_{\min}}{I_{\max}+I_{\min}} = \dfrac{2\sqrt{I_1 I_2}}{I_1+I_2}$ — best ($V=1$) when the slits are equally bright.

**Two consequences JEE loves:**

1. **Immerse the apparatus in a liquid** of index $\mu$: the wavelength shrinks to $\lambda/\mu$, so every fringe narrows, $\beta' = \beta/\mu$.
2. **Put a thin transparent sheet** (thickness $t$, index $\mu$) over one slit: it adds extra optical path $(\mu-1)t$ to that beam. The whole pattern *shifts* toward that slit. The central maximum moves to where $(\mu-1)t = d\sin\theta$, i.e. a shift of

$$\Delta y = \frac{D}{d}(\mu-1)t = \frac{\beta}{\lambda}(\mu-1)t.$$

### Diffraction at a single slit

Replace the two slits with **one slit of width $a$** and a broad pattern appears: a bright **central maximum** twice as wide as the others, flanked by progressively fainter side maxima. This is **diffraction** — a wave bending around an obstacle, the same reason you hear someone around a corner.

The trick (Huygens–Fresnel): treat the slit as a row of secondary sources and add them with their phase differences. Split the slit into two halves. For light at angle $\theta$, the path difference between the slit's two *edges* is $a\sin\theta$. A **minimum** (total cancellation) occurs when you can pair each point in the top half with a point in the bottom half exactly out of phase — that happens when the edge-to-edge path difference is a whole wavelength:

$$\boxed{a\sin\theta = n\lambda}, \qquad n = \pm1, \pm2, \dots \quad(\text{dark}).$$

(Note: here $n\lambda$ gives **dark**, the opposite of YDSE — a classic trap.) The faint secondary maxima sit roughly at $a\sin\theta = (n+\tfrac12)\lambda$.

The **central maximum** stretches between the first minima at $\theta = \pm\lambda/a$. Its angular half-width is $\lambda/a$, and its linear width on a screen distance $D$ away is

$$\boxed{\text{width of central max} = \frac{2\lambda D}{a}}.$$

A narrower slit → wider central blob (more spreading); a wider slit → tight beam approaching ray optics. This sets the boundary where geometric optics breaks down.

### Resolving power and the limit of optical instruments

Diffraction puts a hard floor on how fine a detail any lens can see. A circular aperture of diameter $D_{\text{ap}}$ spreads a point source into a diffraction disc; two point sources are *just resolvable* when the central max of one falls on the first minimum of the other (**Rayleigh's criterion**). The smallest resolvable angle is

$$\theta_{\min} = \frac{1.22\,\lambda}{D_{\text{ap}}}.$$

For a microscope, the smallest resolvable separation is $d_{\min} = \dfrac{1.22\lambda}{2\mu\sin\beta}$, where $\beta$ here is the half-angle of the cone of light the lens catches from the object (not the fringe width). The quantity $\mu\sin\beta$ in the denominator is called the **numerical aperture** — loosely, "how wide a cone of light the lens scoops up"; a fatter cone means finer detail resolved. This is *why* bigger telescope mirrors and shorter wavelengths (electron microscopes!) resolve more — magnification alone cannot beat diffraction.

### Polarisation — light is transverse

Interference and diffraction happen for *all* waves, even longitudinal sound. **Polarisation** is the one phenomenon unique to **transverse** waves — and it proves light's electric field oscillates *perpendicular* to its direction of travel (consistent with [[phy-22-em-waves]], where $\vec E \perp \vec B \perp$ propagation).

Natural light is **unpolarised**: the $\vec E$ vector points every which way in the transverse plane, flipping randomly. A **polaroid** is a sheet that transmits only the $\vec E$ component along its **pass-axis** and absorbs the perpendicular component.

- Unpolarised light through one polaroid → intensity drops to exactly **half** ($I_0/2$), and rotating that single polaroid changes nothing (the random directions average out).
- Already-polarised light of intensity $I_0$ through a polaroid whose axis makes angle $\theta$ with the polarisation → only the component $E\cos\theta$ passes, and since $I \propto E^2$:

$$\boxed{I = I_0 \cos^2\theta} \quad(\textbf{Malus' law}).$$

Two crossed polaroids ($\theta = 90°$) block everything; sneaking a third between them at $45°$ lets light through again — a neat conceptual puzzle.

**Polarisation by reflection — Brewster's law.** Light reflecting off a non-metallic surface (glass, water) is partially polarised; at one special **Brewster angle** $i_B$ the reflected ray is *completely* polarised (parallel to the surface). This happens when the reflected and refracted rays are exactly $90°$ apart. Then $i_B + r = 90°$, so $r = 90° - i_B$, and Snell's law gives:

$$\mu = \frac{\sin i_B}{\sin r} = \frac{\sin i_B}{\sin(90°-i_B)} = \frac{\sin i_B}{\cos i_B} \;\Rightarrow\; \boxed{\tan i_B = \mu}.$$

This is **Brewster's law**. Polaroid sunglasses are cut to block the horizontally-polarised glare reflected off roads and water.

> **Interference & diffraction conserve energy.** Light is only *redistributed* — the energy missing from a dark fringe reappears in the bright ones. Averaged over the pattern you recover the plain $I_1 + I_2$. No energy is created or destroyed.

## Worked examples

**Example 1 — basic fringe width.** In a YDSE, slits are $0.28\,\text{mm}$ apart and the screen is $1.4\,\text{m}$ away. The distance from the central bright fringe to the **fourth** bright fringe is $1.2\,\text{cm}$. Find $\lambda$.

The fourth bright fringe sits at $y_4 = 4\beta = \dfrac{4\lambda D}{d}$. So

$$\lambda = \frac{y_4\, d}{4 D} = \frac{(1.2\times10^{-2})(0.28\times10^{-3})}{4(1.4)} = \frac{3.36\times10^{-6}}{5.6} = 6.0\times10^{-7}\,\text{m} = 600\,\text{nm}.$$

**Example 2 — intensity at a given path difference.** In a YDSE with wavelength $\lambda$, the intensity at a point where the path difference is $\lambda$ is $K$. Find the intensity where the path difference is $\lambda/3$.

At path difference $\lambda$: $\phi = 2\pi$, so $I = 4I_0\cos^2\pi = 4I_0 = K$. Thus $4I_0 = K$.
At path difference $\lambda/3$: $\phi = \dfrac{2\pi}{\lambda}\cdot\dfrac{\lambda}{3} = \dfrac{2\pi}{3}$, so

$$I = 4I_0\cos^2\!\left(\frac{\pi}{3}\right) = K\left(\frac12\right)^2 = \frac{K}{4}.$$

**Example 3 — overlapping wavelengths.** White-light-free beam of two wavelengths $650\,\text{nm}$ and $520\,\text{nm}$ feeds a YDSE with $d = 2\,\text{mm}$, $D = 1.2\,\text{m}$. (a) Find the position of the 3rd bright fringe for $650\,\text{nm}$. (b) Find the least distance from centre where bright fringes of the two coincide.

(a) $y_3 = \dfrac{3\lambda D}{d} = \dfrac{3(650\times10^{-9})(1.2)}{2\times10^{-3}} = 1.17\times10^{-3}\,\text{m} = 1.17\,\text{mm}.$

(b) Coincidence needs $n_1\lambda_1 = n_2\lambda_2$, i.e. $650\,n_1 = 520\,n_2 \Rightarrow \dfrac{n_1}{n_2} = \dfrac{520}{650} = \dfrac{4}{5}$. Smallest integers: $n_1=4,\, n_2=5$. The coincidence is at

$$y = \frac{n_1\lambda_1 D}{d} = \frac{4(650\times10^{-9})(1.2)}{2\times10^{-3}} = 1.56\times10^{-3}\,\text{m} = 1.56\,\text{mm}.$$

**Example 4 — Brewster + Malus combined.** Light reflects off a glass plate ($\mu = 1.5$). (a) At what incidence angle is the reflected light fully polarised? (b) This polarised beam of intensity $I_0$ then passes through a polaroid whose axis is $30°$ from the polarisation. Find the transmitted intensity.

(a) $\tan i_B = \mu = 1.5 \Rightarrow i_B = \tan^{-1}(1.5) \approx 56.3°.$ (Refraction angle $r = 90° - 56.3° = 33.7°$.)

(b) Malus: $I = I_0\cos^2 30° = I_0\left(\dfrac{\sqrt3}{2}\right)^2 = \dfrac{3}{4}I_0.$

## Common traps

- **Single-slit minima use $a\sin\theta = n\lambda$ (dark); double-slit maxima use $d\sin\theta = n\lambda$ (bright).** The same-looking formula means *opposite* things. Memorise which gives dark vs bright.
- **The central diffraction maximum is twice as wide** as the side fringes (width $2\lambda D/a$, not $\lambda D/a$). Don't quote $\beta = \lambda D/a$ for diffraction — that mixes it up with interference fringe width.
- **A thin sheet over one slit shifts the pattern but does NOT change $\beta$.** The shift is $\frac{D}{d}(\mu-1)t$; the spacing $\lambda D/d$ is unchanged.
- **Use the wavelength *in the medium*.** Immersing YDSE in liquid of index $\mu$ shrinks $\lambda \to \lambda/\mu$ and so $\beta \to \beta/\mu$. Forgetting this is a top error.
- **Unpolarised light through one polaroid → exactly $I_0/2$** (and rotating it does nothing). Malus' $I_0\cos^2\theta$ applies only to *already-polarised* incident light.
- **Frequency never changes** crossing a medium boundary — only $v$ and $\lambda$ do. $\nu = v/\lambda$ is fixed by the source.
- **Coherence is mandatory for fringes.** Two independent lamps (even identical) give no stable pattern — their relative phase scrambles, $I = I_1 + I_2$.
- **Intensity, not amplitude, adds with the cross term:** $I = I_1 + I_2 + 2\sqrt{I_1 I_2}\cos\phi$. For $I_{\max}/I_{\min}$ use amplitude sums/differences, $(\sqrt{I_1}\pm\sqrt{I_2})^2$.
- **Brewster's angle uses $\tan$, the critical angle uses $\sin$.** $\tan i_B = \mu$ vs $\sin i_c = 1/\mu$ — don't swap the functions.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — A YDSE pattern is moved from air into water ($\mu = 1.33$). What happens to the fringe width?</summary>

It shrinks by a factor $1.33$: $\beta' = \beta/1.33 \approx 0.75\beta$. In water the wavelength becomes $\lambda/\mu$, and $\beta \propto \lambda$, so the whole pattern packs closer together.

</details>

<details class="check"><summary>Checkpoint 2 — In single-slit diffraction, light of $600\,\text{nm}$ falls on a $0.2\,\text{mm}$ slit, screen $1\,\text{m}$ away. How wide is the central bright band?</summary>

Width $= \dfrac{2\lambda D}{a} = \dfrac{2(600\times10^{-9})(1)}{0.2\times10^{-3}} = 6\times10^{-3}\,\text{m} = 6\,\text{mm}.$ Because the central maximum spans from the first minimum on one side ($\theta=\lambda/a$) to the other.

</details>

<details class="check"><summary>Checkpoint 3 — Two crossed polaroids transmit zero light. You slip a third polaroid between them at $45°$. Is the output zero?</summary>

No — light gets through. After the first polaroid intensity is $I_0$; through the $45°$ middle one it becomes $I_0\cos^2 45° = I_0/2$; that light is now polarised at $45°$, and the last polaroid (at $90°$ to the first, hence $45°$ to the middle) passes another $\cos^2 45° = \tfrac12$, giving $I_0/4$. The middle polaroid "rotates" the polarisation so the crossed pair no longer fully blocks it.

</details>

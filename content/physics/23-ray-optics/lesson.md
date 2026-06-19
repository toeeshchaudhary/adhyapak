# Ray Optics

> A straw looks bent in a glass of water, a diamond fires off rainbow sparks, and a tiny lens turns a microscope into a window onto bacteria — all of it falls out of two stubbornly simple rules about how light bounces and bends, which is exactly what this chapter teaches you to wield.

**Prerequisites:** [[phy-02-kinematics]]

## The big idea

When the thing you're studying — a hair, a star, a coin at the bottom of a pond — is much bigger than the wavelength of light ($\sim 500\text{ nm}$), you can forget that light is a wave entirely. You can pretend light travels as infinitely thin **rays**: straight arrows that go in a perfectly straight line until they hit a surface, where exactly one of two things happens.

1. They **bounce off** (reflection) — the rule is *angle in = angle out*.
2. They **bend through** into a new medium (refraction) — the rule is *Snell's law*, $n_1\sin i = n_2\sin r$.

That's the *entire* physics of this chapter. Everything else — mirrors, lenses, prisms, microscopes, the very reason your reflection in a spoon is upside-down — is just these two rules applied to curved surfaces, plus a bookkeeping system (a **sign convention**) so you never lose track of which side of the mirror you're on. Get the sign convention into your bones and ray optics becomes almost mechanical. The "wave" story (why two beams of light can *cancel*) is a separate chapter, [[phy-24-wave-optics]]; here, light is just arrows.

## Build-up

### Reflection and the law of bouncing

Draw the **normal** — the line perpendicular to the surface at the point where the ray lands. The **angle of incidence** $i$ is measured from this normal, *not* from the surface. The law of reflection:

$$\angle i = \angle r, \qquad \text{incident ray, reflected ray, normal all in one plane.}$$

For a **plane mirror** this gives a virtual image: as far *behind* the mirror as the object is in front, same size, erect, laterally inverted (your right hand looks like a left hand). If you rotate a mirror by angle $\theta$ while the incident ray is fixed, the reflected ray turns by $2\theta$ — a fact behind every galvanometer and laser-scanner.

### Spherical mirrors and the sign convention

Bend the mirror into a piece of a sphere of radius $R$. The centre of that sphere is the **centre of curvature** $C$; the midpoint of the mirror is the **pole** $P$; the line $PC$ is the **principal axis**. A **concave** mirror curves toward you (caves in); a **convex** mirror bulges out.

To handle every case with one formula, we adopt the **Cartesian sign convention**, the single most important habit in this chapter:

- Measure all distances **from the pole** $P$.
- Distances measured **in the direction the light travels** are $+$; **against** it are $-$. Since incident light goes from object to mirror, a real object in front sits at $u < 0$.
- Heights **above** the axis are $+$, below are $-$.

A parallel beam (light from infinity) reflects to cross the **focus** $F$, a distance $f$ from the pole. Using the paraxial approximation (rays close to the axis, small angles so $\tan\theta \approx \theta$), geometry gives

$$f = \frac{R}{2}.$$

For a concave mirror $f<0$ (focus is real, in front); for convex $f>0$ (focus virtual, behind).

The master equation, derived from similar triangles, is the **mirror equation**:

$$\boxed{\;\frac{1}{v} + \frac{1}{u} = \frac{1}{f}\;}$$

and the **magnification** (image height over object height):

$$m = \frac{h'}{h} = -\frac{v}{u}.$$

A negative $m$ means inverted; $|m|>1$ means enlarged. To find an image fast, draw any two of the standard rays: (i) a ray parallel to the axis reflects through $F$; (ii) a ray through $C$ retraces itself; (iii) a ray through $F$ reflects parallel. Their intersection is the image.

> **Speed of a moving image.** Differentiate $\tfrac1v+\tfrac1u=\tfrac1f$: $-\tfrac{1}{v^2}\frac{dv}{dt} - \tfrac{1}{u^2}\frac{du}{dt}=0$, so $\frac{dv}{dt} = -\frac{v^2}{u^2}\frac{du}{dt} = -m^2\,\frac{du}{dt}$. Image speed along the axis is $m^2$ times object speed — pure [[phy-02-kinematics]] chained onto optics. This is *why* a jogger in your side mirror seems to suddenly rush at you up close.

### Refraction and Snell's law

When light crosses into a new transparent medium, its speed changes, and so it bends. The **refractive index** is

$$n = \frac{c}{v} \ge 1,$$

the ratio of light's speed in vacuum to its speed in the medium. Denser optically = bigger $n$ = slower light. **Snell's law**:

$$n_1 \sin i = n_2 \sin r.$$

Going into a denser medium ($n_2 > n_1$), the ray bends **toward** the normal ($r<i$); into a rarer medium, **away**. Refractive index also obeys $n_{21} = 1/n_{12}$ and the chaining rule $n_{31} = n_{32}\,n_{21}$.

Two everyday consequences:

- **Slab — lateral shift.** Through a parallel-sided glass slab, the ray refracts twice and emerges *parallel* to its original direction (no deviation) but sideways-shifted by $\;d = \dfrac{t\,\sin(i-r)}{\cos r}\;$ for thickness $t$.
- **Apparent depth.** A pool of real depth $h$ viewed from straight above looks only $h' = h/n$ deep — which is why the coin looks raised and you misjudge the bottom of a pool. (Reading from inside out, an object looks $n$ times *farther*.)

### Total internal reflection (TIR)

Go the *other* way — from dense to rare ($n_1 > n_2$). Now $r > i$, so as you increase $i$ the refracted ray swings toward grazing the surface. At the **critical angle** $i_c$, the refracted ray is bent a full $90^\circ$:

$$\sin i_c = \frac{n_2}{n_1} \qquad\left(\text{for medium-to-air: } \sin i_c = \frac{1}{n}\right).$$

Beyond $i_c$, refraction is *impossible* and **all** the light reflects — total internal reflection, a perfect mirror with no losses. This powers:

- **Optical fibres**: light zig-zags down a glass core (clad in lower-$n$ glass), bouncing by TIR for kilometres with $<5\%$ loss. The backbone of the internet.
- **Diamond's sparkle**: $n=2.42$ gives $i_c \approx 24.4^\circ$, so light entering a cut diamond bounces many times before escaping.
- **Mirage** and **totally-reflecting prisms** in binoculars and periscopes.

### Refraction at a single spherical surface

Now curve the interface. For a single spherical refracting surface (radius $R$, from medium $n_1$ into $n_2$), the paraxial result is

$$\frac{n_2}{v} - \frac{n_1}{u} = \frac{n_2 - n_1}{R}.$$

This one relation, applied **twice** in succession, builds the whole theory of lenses.

### Lenses: the lens maker's formula and the lens equation

A **thin lens** is two spherical surfaces close together. Apply the single-surface formula at surface 1 (forming a virtual image), then feed that as the object into surface 2. Adding the two equations, the intermediate image cancels and you get the **lens maker's formula**:

$$\frac{1}{f} = \left(\frac{n_2}{n_1} - 1\right)\left(\frac{1}{R_1} - \frac{1}{R_2}\right),$$

where $n_2$ is the lens material, $n_1$ the surroundings, and $R_1, R_2$ are the two radii (with signs!). For a lens in air this is just $\frac1f = (n-1)\left(\frac1{R_1}-\frac1{R_2}\right)$. The same derivation collapses to the **thin lens equation**:

$$\boxed{\;\frac{1}{v} - \frac{1}{u} = \frac{1}{f}\;}, \qquad m = \frac{v}{u}.$$

> Watch the signs — the lens formula has a **minus** ($\tfrac1v-\tfrac1u$) and $m=+v/u$, whereas the mirror formula has a **plus** and $m=-v/u$. Mixing these up is the single most common ray-optics error.

Convex (converging) lens: $f>0$. Concave (diverging): $f<0$. A subtle JEE favourite: the *same* lens has a **different** focal length in water, because $n_2/n_1$ changes — and a lens can even flip from converging to diverging if surrounded by a medium denser than itself.

### Power and combinations

The **power** of a lens measures how strongly it bends light:

$$P = \frac{1}{f\,(\text{in metres})}, \qquad \text{unit: dioptre (D)} = \text{m}^{-1}.$$

Thin lenses **in contact** combine by adding powers:

$$\frac{1}{f} = \frac{1}{f_1} + \frac{1}{f_2} + \cdots, \qquad P = P_1 + P_2 + \cdots, \qquad m = m_1 m_2 \cdots.$$

For two lenses separated by distance $d$: $\;P = P_1 + P_2 - d\,P_1 P_2$. Lenses *not* in contact are handled by relaying the image of one as the object of the next, exactly as the single-surface formula was chained.

### Combinations of mirrors and lenses (the silvered lens)

The syllabus also asks for systems that mix a mirror with one or more lenses. There are two ways such a problem shows up, and both reduce to chaining the formulas you already have.

**Light passes straight through (separate elements).** When light meets several mirrors/lenses one after another along its path, just relay the image: the image formed by element 1 becomes the object for element 2, and so on. Track each $v$ carefully — a real image on the far side of one element is a real object for the next; if the light is cut off before reaching the image, it becomes a *virtual* object. Use the lens equation for lenses and the mirror equation for mirrors at each stage; the final magnification is the product, $m = m_1 m_2 \cdots$.

**Light retraces (a silvered lens = one equivalent mirror).** The classic case is a lens with one face silvered (a thin film of reflecting paint), so light goes *lens → mirror → lens again*. Because the light passes the lens twice and the mirror once, the whole thing behaves like a single mirror whose **power adds up the powers it meets along the path**:

$$P_{\text{eq}} = 2P_{\text{lens}} + P_{\text{mirror}}, \qquad P_{\text{lens}} = (n-1)\!\left(\frac1{R_1}-\frac1{R_2}\right), \quad P_{\text{mirror}} = \frac{2}{R_{\text{silvered}}}.$$

Here "power" is just $1/f$ counted as positive for a converging element. The equivalent focal length is $f_{\text{eq}} = 1/P_{\text{eq}}$, and you then treat the silvered lens as **one mirror** with that focal length, using the mirror equation $\tfrac1v+\tfrac1u=\tfrac1{f_{\text{eq}}}$. (If the back surface of the lens is the one silvered, that surface is the mirror; if a plane face is silvered, $R_{\text{silvered}}\to\infty$ so $P_{\text{mirror}}=0$ and the equivalent mirror's power is just $2P_{\text{lens}}$.)

### Prism: deviation and dispersion

A prism of apex angle $A$ refracts a ray at both faces. With angles of refraction $r_1, r_2$ inside and incidence/emergence $i, e$:

$$r_1 + r_2 = A, \qquad \delta = i + e - A,$$

where $\delta$ is the **deviation**. Plotting $\delta$ vs $i$ gives a U-shaped curve with a single minimum, the **angle of minimum deviation** $\delta_m$. At minimum the ray passes symmetrically ($i = e$, $r_1 = r_2 = A/2$), giving the prism formula used to measure $n$:

$$n = \frac{\sin\!\left(\frac{A+\delta_m}{2}\right)}{\sin\!\left(\frac{A}{2}\right)}.$$

For a **thin prism** ($A$ small), $\delta_m \approx (n-1)A$.

**Dispersion**: $n$ depends slightly on colour (violet bends most, red least, because $n_{\text{violet}} > n_{\text{red}}$). White light fans into a spectrum. The **angular dispersion** between red and violet is $(\delta_v - \delta_r) = (n_v - n_r)A$, and the **dispersive power** is $\omega = \dfrac{n_v - n_r}{n_y - 1}$ ($n_y$ = mean/yellow). This is the wave-length dependence behind rainbows — and behind **chromatic aberration**, the coloured fringing that drove telescope makers to use mirrors instead of lenses (a mirror has no dispersion).

### Optical instruments

The eye relaxes when an object sits at the **near point**, $D \approx 25\text{ cm}$. Magnifiers beat this limit by letting the object sit closer while the eye sees a comfortable virtual image.

- **Simple microscope** (one converging lens): $\;m = 1 + \dfrac{D}{f}\;$ (image at near point), or $\;m = \dfrac{D}{f}\;$ (image at infinity, relaxed eye).
- **Compound microscope** (objective + eyepiece): $\;m = m_o \, m_e = \dfrac{L}{f_o}\!\left(1+\dfrac{D}{f_e}\right) \approx \dfrac{L}{f_o}\cdot\dfrac{D}{f_e}$, where $L$ is the tube length. Want big magnification? Make both focal lengths *small*.
- **Astronomical telescope** (in normal adjustment, final image at infinity): $\;m = \dfrac{f_o}{f_e}\;$, with tube length $L = f_o + f_e$. Here you want the objective focal length *large*. Reflecting telescopes (Cassegrain) swap the objective lens for a concave mirror to kill chromatic aberration and support huge apertures.

## Worked examples

**Example 1 — concave mirror, real image.** An object sits $30\text{ cm}$ in front of a concave mirror of focal length $20\text{ cm}$. Find the image position, nature and magnification.

Sign convention: $u = -30$, $f = -20$ (concave). Mirror equation:
$$\frac1v = \frac1f - \frac1u = \frac{1}{-20} - \frac{1}{-30} = -\frac{1}{20} + \frac{1}{30} = \frac{-3+2}{60} = -\frac{1}{60}.$$
So $v = -60\text{ cm}$ — in front of the mirror, hence **real**. Magnification $m = -v/u = -\dfrac{-60}{-30} = -2$: inverted and twice as large. (Object between $F$ and $C$ → real, inverted, magnified beyond $C$. Sanity check passes.)

**Example 2 — apparent depth in two layers.** A tank holds $8\text{ cm}$ of water ($n=4/3$) above $9\text{ cm}$ of a liquid ($n=1.5$), all on a coin. How deep does the coin appear from directly above?

Each layer contributes apparent depth = real depth / $n$ (viewing from outside in, near-normal):
$$h' = \frac{8}{4/3} + \frac{9}{1.5} = 6 + 6 = 12\text{ cm}.$$
The coin looks $12\text{ cm}$ down though it is $17\text{ cm}$ down. Layers just add their individual apparent depths.

**Example 3 — lens maker's formula and a medium swap.** A double-convex lens of glass ($n=1.5$) has both radii $20\text{ cm}$. Find its focal length in air, then in water ($n=4/3$).

In air, $R_1 = +20$, $R_2 = -20$:
$$\frac{1}{f} = (1.5-1)\left(\frac{1}{20} - \frac{1}{-20}\right) = 0.5 \cdot \frac{2}{20} = \frac{1}{20} \Rightarrow f = 20\text{ cm}.$$
In water, replace $(n-1)$ by $\left(\frac{n_{\text{glass}}}{n_{\text{water}}}-1\right) = \frac{1.5}{4/3}-1 = 1.125 - 1 = 0.125$:
$$\frac{1}{f_w} = 0.125 \cdot \frac{2}{20} = \frac{1}{80} \Rightarrow f_w = 80\text{ cm}.$$
Same lens, **four times weaker** in water — the lens bends light less when the surroundings are nearly as dense as the glass.

**Example 4 — prism at minimum deviation.** A prism of angle $A=60^\circ$ gives minimum deviation $\delta_m = 30^\circ$. Find $n$, then the angle of incidence at minimum deviation.

$$n = \frac{\sin\!\left(\frac{60+30}{2}\right)}{\sin\!\left(\frac{60}{2}\right)} = \frac{\sin 45^\circ}{\sin 30^\circ} = \frac{1/\sqrt2}{1/2} = \sqrt2 \approx 1.414.$$
At minimum deviation $i = (A+\delta_m)/2 = (60+30)/2 = 45^\circ$, and the ray inside runs parallel to the base with $r_1 = r_2 = 30^\circ$. (Check: $\sin45^\circ = \sqrt2\sin30^\circ$? $0.707 = 1.414\times0.5 = 0.707$. ✓)

## Common traps

- **Wrong formula's sign/magnification.** Mirror: $\frac1v+\frac1u=\frac1f$, $m=-v/u$. Lens: $\frac1v-\frac1u=\frac1f$, $m=+v/u$. They are *not* interchangeable — memorise both with their signs.
- **Forgetting the sign convention on $R$, $u$, $f$.** A real object is always $u<0$. Concave mirror and convex lens have... opposite focal-length signs ($f_{\text{concave mirror}}<0$, $f_{\text{convex lens}}>0$). Plug signs *in*, don't guess the answer's sign afterward.
- **Critical angle only exists dense→rare.** $\sin i_c = n_{\text{rare}}/n_{\text{dense}}$. There is no TIR going rare→dense. And TIR needs $i>i_c$ *and* the dense-to-rare direction.
- **Apparent depth direction.** Looking *into* water, depth shrinks ($h/n$). Looking *out* from underwater, things look farther ($nh$). Pick the right one.
- **"Lens always converges."** A converging lens can become diverging in a denser medium (sign of $n_2/n_1 - 1$ flips). Don't assume.
- **Minimum deviation conditions.** $\delta_m$ requires $i=e$ and $r_1=r_2=A/2$ — only then is the prism formula valid. For a general ray use $\delta = i+e-A$.
- **Telescope vs microscope optimisation.** Telescope: large $f_o$, small $f_e$. Microscope: *both* small. Mixing these up wrecks the magnifying-power logic.
- **Paraxial assumption.** All these neat formulas assume small angles / rays near the axis. Marginal rays cause **spherical aberration** — real lenses aren't perfect points.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — An object is placed at the centre of curvature $C$ of a concave mirror ($R = 40\text{ cm}$). Where is the image?</summary>

$f = R/2 = -20$, $u = -40$. Then $\frac1v = \frac1f - \frac1u = -\frac1{20}+\frac1{40} = -\frac1{40}$, so $v=-40\text{ cm}$ — right back at $C$, real, inverted, same size ($m=-1$). An object at $C$ images onto itself.

</details>

<details class="check"><summary>Checkpoint 2 — Light goes from glass ($n=1.5$) to air. What is the critical angle, and does a ray hitting at $30^\circ$ undergo TIR?</summary>

$\sin i_c = 1/1.5 = 0.667$, so $i_c \approx 41.8^\circ$. A ray at $30^\circ < i_c$ does **not** TIR — it refracts out into the air. TIR needs $i > i_c$.

</details>

<details class="check"><summary>Checkpoint 3 — Two thin lenses, $+10\text{ cm}$ and $-15\text{ cm}$, are placed in contact. What is the focal length and power of the combination?</summary>

$\frac1f = \frac1{10} + \frac1{-15} = \frac{3-2}{30} = \frac1{30}$, so $f = +30\text{ cm}$ (converging). Power $P = 1/0.30\text{ m} = +3.33\text{ D}$ (equivalently $P_1+P_2 = 10 - 6.67$). Powers add directly in contact.

</details>

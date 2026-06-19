# Electrostatics

> Rub a balloon on your hair and it sticks to the wall; that same invisible force — charges pulling and pushing across empty space — is what holds every atom together and powers every circuit you'll ever analyse. Electrostatics is where you learn to *count* it.

**Prerequisites:** [[phy-04-work-energy-power]]

## The big idea

Matter carries a hidden property called **charge**. There are two flavours — call them $+$ and $-$ — and the one rule your whole intuition rests on is: **like charges repel, unlike charges attract.** Charge is measured in **coulombs (C)**, and it comes in tiny indivisible lumps of size $e = 1.6\times10^{-19}\,\text{C}$ (the charge of one proton; the electron is $-e$).

Here's the conceptual leap that makes the entire subject tractable. A charge doesn't reach across space and grab another charge directly. Instead, **every charge fills the space around it with an invisible "field"** — a kind of weather report that says, at each point, "if you put a charge here, this is the force per unit charge you'd feel." A second charge then simply responds to the *local* field where it sits. This **field** picture (and its energy-bookkeeping twin, the **potential**) is the spine of everything from circuits to light. Most of this chapter is just two questions asked over and over:

1. **Given some charges, what field and potential do they create?**
2. **Given a field and potential, what force and energy does a charge feel?**

Everything else — dipoles, Gauss's law, conductors — is machinery for answering these fast.

## Build-up

### Charge: the three sacred properties

Three facts about charge are tested relentlessly, so name them:

- **Quantisation.** Charge comes only in integer multiples of $e$: $\;q = n e,\; n\in\mathbb{Z}$. You cannot have half an electron's worth.
- **Conservation.** The total charge of an isolated system never changes. Charges can move, pair-create, or recombine, but the algebraic sum is fixed.
- **Additivity.** Charge is a scalar; total charge is just the signed sum $q_1+q_2+\cdots$.

When two identical conducting spheres (charges $q_1,q_2$) touch and separate, the charge shares equally: each ends up with $\dfrac{q_1+q_2}{2}$. That's conservation plus symmetry — a JEE favourite.

### Coulomb's law — the force between two point charges

The force between two stationary point charges $q_1,q_2$ separated by $r$ is

$$F = \frac{1}{4\pi\varepsilon_0}\frac{q_1 q_2}{r^2} = k\,\frac{q_1 q_2}{r^2},\qquad k=\frac{1}{4\pi\varepsilon_0}\approx 9\times10^{9}\ \text{N·m}^2\text{C}^{-2}.$$

Here $\varepsilon_0 = 8.85\times10^{-12}\ \text{C}^2\text{N}^{-1}\text{m}^{-2}$ is the **permittivity of free space**. The force is along the line joining the charges, repulsive for like signs, attractive for unlike. Notice the shape: it's the *same inverse-square form* as Newton's gravitation in [[phy-07-gravitation]] — but $\sim 10^{36}$ times stronger and it can push as well as pull.

In vector form, the force on charge $q_2$ due to $q_1$ is

$$\vec{F}_{21} = \frac{1}{4\pi\varepsilon_0}\frac{q_1 q_2}{r^2}\,\hat{r}_{21},$$

where $\hat{r}_{21}$ points *from* $q_1$ *to* $q_2$. The signs of $q_1,q_2$ automatically give the right direction.

**In a medium** of dielectric constant (relative permittivity) $K=\varepsilon_r$, the force weakens by a factor $K$: replace $\varepsilon_0\to K\varepsilon_0$. Water ($K\approx 80$) screens charges dramatically — that's why salt dissolves.

### Superposition — many charges at once

Coulomb's law is for *two* charges. For many, the **principle of superposition** says the net force is just the **vector sum** of the individual pairwise forces — each pair acts as if the others weren't there:

$$\vec{F}_1 = \sum_{i\neq 1}\frac{1}{4\pi\varepsilon_0}\frac{q_1 q_i}{r_{1i}^2}\,\hat{r}_{i1}.$$

This linearity is what makes the field idea so powerful: you build complicated fields by adding simple ones. Vector addition here leans on [[math-18-vectors]] and the component method from [[phy-02-kinematics]].

### The electric field — force per unit charge

Define the **electric field** $\vec{E}$ at a point as the force a small positive **test charge** $q_0$ would feel there, divided by $q_0$:

$$\vec{E} = \frac{\vec{F}}{q_0}\qquad(\text{units: N/C} = \text{V/m}).$$

We divide out $q_0$ so the field describes the *source charges alone*, independent of whatever we probe with. For a single point charge $q$, dropping a test charge and dividing gives

$$\boxed{\ \vec{E} = \frac{1}{4\pi\varepsilon_0}\frac{q}{r^2}\,\hat{r}\ }$$

pointing **away** from $q$ if $q>0$, **toward** it if $q<0$. The force on *any* charge $Q$ placed in a field is then simply $\vec{F}=Q\vec{E}$ — that's how you "feel" a field. By superposition the field of many charges is the vector sum $\vec{E}=\sum_i \vec{E}_i$.

### Field lines — drawing the weather report

We visualise fields with **field lines**: curves whose tangent gives $\vec{E}$'s direction, drawn denser where $\vec{E}$ is stronger. The rules:

- Lines start on $+$ charges, end on $-$ charges (or run to/from infinity).
- They **never cross** (the field has one definite direction at each point).
- They are continuous, never closed loops (electrostatic fields are *conservative* — see potential below).
- Field lines are **perpendicular** to the surface of any conductor.

### Continuous charge distributions

When charge is smeared over a line, surface, or volume, replace the point-charge sum with an integral, using three densities:

- **Linear:** $\lambda = dq/d\ell$ (C/m)
- **Surface:** $\sigma = dq/dA$ (C/m²)
- **Volume:** $\rho = dq/dV$ (C/m³)

and $\displaystyle \vec{E}=\frac{1}{4\pi\varepsilon_0}\int\frac{dq}{r^2}\,\hat r$. Two standard results worth memorising (you can also get them from Gauss's law below):

- **Ring** of charge $Q$, radius $R$, field on its axis at distance $x$:
$$E_{\text{axis}} = \frac{1}{4\pi\varepsilon_0}\frac{Qx}{(R^2+x^2)^{3/2}},$$
which is zero at the centre, peaks at $x=R/\sqrt2$, and looks like a point charge for $x\gg R$.

### The electric dipole

A **dipole** is two equal-and-opposite charges $+q,-q$ separated by a small distance $2a$. Its strength and direction are bundled into the **dipole moment**

$$\vec{p} = q\,(2a)\,\hat{p},\qquad \text{pointing from } -q \text{ to } +q\quad(\text{units C·m}).$$

The dipole is the building block for molecules and dielectrics, so its two signature fields (for $r\gg a$, a "point dipole") are standard:

- **On the axis** (end-on), distance $r$ from centre:
$$E_{\text{axial}} = \frac{1}{4\pi\varepsilon_0}\frac{2p}{r^3}\quad(\text{parallel to }\vec p).$$
- **On the equatorial plane** (broadside-on):
$$E_{\text{equat}} = \frac{1}{4\pi\varepsilon_0}\frac{p}{r^3}\quad(\text{anti-parallel to }\vec p).$$

The crucial qualitative point: a dipole field falls off as $1/r^3$, **faster** than a point charge's $1/r^2$, because the two charges nearly cancel at distance. The general-angle field magnitude is $E=\dfrac{1}{4\pi\varepsilon_0}\dfrac{p}{r^3}\sqrt{1+3\cos^2\theta}$.

**Dipole in a uniform field.** Place $\vec p$ in a uniform field $\vec E$. The two charges feel equal-opposite forces, so the *net force is zero* — but they form a couple. The **torque** is

$$\vec{\tau} = \vec{p}\times\vec{E},\qquad |\tau| = pE\sin\theta,$$

which twists $\vec p$ to align with $\vec E$. The stored **potential energy** is

$$U = -\vec{p}\cdot\vec{E} = -pE\cos\theta,$$

minimum ($-pE$) when aligned ($\theta=0$, stable), maximum ($+pE$) when anti-aligned ($\theta=180^\circ$, unstable). This is exactly the energy/torque bookkeeping you met in [[phy-04-work-energy-power]] and the restoring-torque setup of [[phy-13-shm]] — a dipole oscillates like a pendulum about $\theta=0$.

### Electric flux

**Flux** measures "how much field pierces a surface." For a small flat patch $\vec{dA}$ (vector along the normal),

$$d\Phi = \vec{E}\cdot \vec{dA} = E\,dA\cos\theta,\qquad \Phi = \int \vec{E}\cdot \vec{dA}.$$

Think of $\vec E$ as the velocity of a fluid and flux as the volume flowing through the surface per second — field lines threading through. Flux is maximal when $\vec E$ is perpendicular to the surface, zero when parallel to it.

### Gauss's law — the master shortcut

For **any closed surface**, the total flux out equals the enclosed charge over $\varepsilon_0$:

$$\boxed{\ \oint \vec{E}\cdot \vec{dA} = \frac{q_{\text{enclosed}}}{\varepsilon_0}\ }$$

This is Coulomb's law in disguise (you can derive it by counting flux $\Phi=\frac{q}{4\pi\varepsilon_0 r^2}\cdot 4\pi r^2=\frac{q}{\varepsilon_0}$ through a sphere around a point charge — the $r^2$ cancels, which is *why* the law works). Its power: when the charge distribution has **symmetry**, you can pull $E$ out of the integral and solve for it in one line. Choose a **Gaussian surface** matching the symmetry. Three must-know results:

**1. Infinite line charge**, density $\lambda$. Use a coaxial cylinder (radius $r$, length $\ell$); flux only through the curved side $E\cdot 2\pi r\ell$:
$$E\cdot 2\pi r\ell = \frac{\lambda \ell}{\varepsilon_0}\ \Rightarrow\ E = \frac{\lambda}{2\pi\varepsilon_0 r}\quad(\propto 1/r).$$

**2. Infinite charged sheet**, density $\sigma$. Use a pillbox piercing the sheet (area $A$ each face); flux $2EA$:
$$2EA = \frac{\sigma A}{\varepsilon_0}\ \Rightarrow\ E = \frac{\sigma}{2\varepsilon_0}\quad(\text{independent of distance!}).$$
Two oppositely charged sheets (a capacitor) give $E=\sigma/\varepsilon_0$ between them and $0$ outside.

**3. Spherical shell / solid sphere**, total charge $Q$, radius $R$. Use a concentric sphere:
$$E_{\text{outside}}(r>R) = \frac{1}{4\pi\varepsilon_0}\frac{Q}{r^2}\quad(\text{acts like a point charge at the centre}).$$
For a **shell**, $E_{\text{inside}}=0$ (no enclosed charge — like a hollow safe). For a **uniformly charged solid sphere**, only the charge within radius $r$ counts, giving $E_{\text{inside}} = \dfrac{1}{4\pi\varepsilon_0}\dfrac{Qr}{R^3}\;(\propto r)$. Same logic as the gravitational shell theorem in [[phy-07-gravitation]].

### Electric potential — the energy view

Because the electrostatic force is **conservative**, we can define a potential energy. The **electric potential** $V$ at a point is the work done *per unit charge* to bring a positive test charge from infinity to that point (units: **volt**, $1\,\text{V}=1\,\text{J/C}$):

$$V = \frac{W_{\infty\to P}}{q_0} = -\int_\infty^P \vec E\cdot \vec{d\ell}.$$

Potential is a **scalar** — that's its superpower: for many charges you just *add numbers*, no vectors. For a point charge,

$$\boxed{\ V = \frac{1}{4\pi\varepsilon_0}\frac{q}{r}\ },\qquad V_{\text{system}}=\sum_i\frac{1}{4\pi\varepsilon_0}\frac{q_i}{r_i}.$$

Note $V$ keeps the *sign* of $q$ (no squaring), and falls as $1/r$ (slower than the $1/r^2$ field). The **potential energy** of an actual charge $Q$ sitting where the potential is $V$ is

$$U = QV.$$

**Field from potential.** Field and potential are two views of the same thing. $\vec E$ points "downhill" in $V$, steepest descent:

$$E_x = -\frac{\partial V}{\partial x},\qquad \vec E = -\nabla V,\qquad E = -\frac{dV}{dr}.$$

In plain words: the field component in any direction is just *minus the rate at which $V$ changes as you step in that direction*. The symbol $\nabla V$ ("grad $V$") is shorthand for "bundle the three slopes $\partial V/\partial x,\,\partial V/\partial y,\,\partial V/\partial z$ into a vector"; the minus sign says the field points the way $V$ drops fastest, like a ball rolling downhill on a contour map. A useful integrated form: along any path, $V_A - V_B = \displaystyle\int_A^B \vec E\cdot \vec{d\ell}$. The differentiation/gradient here is the multivariable cousin of [[math-14-differentiation-aod]].

**Dipole potential** (point $r\gg a$, angle $\theta$ from $\vec p$):
$$V = \frac{1}{4\pi\varepsilon_0}\frac{p\cos\theta}{r^2}=\frac{1}{4\pi\varepsilon_0}\frac{\vec p\cdot\hat r}{r^2},$$
which is $0$ on the entire equatorial plane ($\theta=90^\circ$) — a hallmark check.

### Equipotential surfaces

An **equipotential** is a surface where $V$ is constant. Three consequences:

- $\vec E$ is **always perpendicular** to equipotentials (no work is done moving along them, so $\vec E\cdot\vec{d\ell}=0$).
- No work is needed to move a charge along an equipotential.
- Closely spaced equipotentials mean a strong field (steep $V$).

For a point charge equipotentials are concentric spheres; for a uniform field they are parallel planes.

### Potential energy of a system of charges

Assembling charges costs (or releases) energy. Bring them in one at a time; each new charge $q_i$ arrives into the potential of those already placed. The total is the sum over **distinct pairs**:

$$U = \frac{1}{4\pi\varepsilon_0}\sum_{i<j}\frac{q_i q_j}{r_{ij}}.$$

For two charges, $U=\dfrac{1}{4\pi\varepsilon_0}\dfrac{q_1 q_2}{r_{12}}$. This $U$ is the work done **by you** against the field — it equals the field's stored energy. (Energy-conservation problems then track $\Delta(\text{KE}) = -\Delta U$, straight from [[phy-04-work-energy-power]].)

### Conductors in electrostatics

A **conductor** has free charges that rearrange until equilibrium. Five rock-solid properties (all derivable from "in equilibrium, free charges feel no force, so $\vec E=0$ inside"):

1. $\vec{E} = 0$ **everywhere inside** the bulk of a conductor.
2. **All excess charge resides on the surface** (Gauss: zero field inside ⇒ zero enclosed charge in the interior).
3. The whole conductor (surface and interior) is an **equipotential** ($\vec E=0$ ⇒ $V$ constant).
4. **Just outside** the surface, $\vec E$ is perpendicular to it with magnitude $E=\sigma/\varepsilon_0$.
5. **Electrostatic shielding**: a cavity inside a conductor (with no charge in it) has $\vec E=0$ — the conductor screens its interior. This is why a car or a metal cage protects you from lightning (a Faraday cage).

A dielectric's free charges *can't* fully move, but they polarise — partially cancelling the internal field by factor $K$ — which seeds the [[phy-16-capacitance]] story. Conductors are also the gateway to charge flow in [[phy-17-current-electricity]].

### Dielectrics and polarisation

A **dielectric** (insulator) has no free charges to migrate, but it isn't inert in a field. Put a slab in an external field $\vec E_0$ and each molecule responds. Two ways this happens: **polar** molecules (like water) already carry a permanent dipole moment and simply *rotate* to line up with the field; **non-polar** molecules (like $\text{O}_2$) have no built-in dipole, but the field nudges their electrons one way and nuclei the other, *inducing* a small dipole. Either way, you end up with a sea of tiny dipoles all pointing roughly along $\vec E_0$. This alignment is called **polarisation**.

Picture the slab once the dipoles line up: inside the bulk, the $+$ end of one molecule sits next to the $-$ end of its neighbour and they cancel — but at the two faces of the slab there's nothing to cancel against, so a thin layer of **bound charge** appears: $-$ on the face the field enters, $+$ on the face it leaves. These bound surface charges set up their own field $\vec E_{\text{ind}}$ pointing *opposite* to $\vec E_0$ (from the $+$ face back to the $-$ face inside the slab). So the net field inside the dielectric is weakened:

$$E_{\text{inside}} = E_0 - E_{\text{ind}} = \frac{E_0}{K},$$

where $K=\varepsilon_r$ is the **dielectric constant** — the same factor that softened Coulomb's law in a medium. A bigger $K$ means the material polarises more easily and screens the field harder. We summarise "how strongly the material is polarised" by the **polarisation vector** $\vec P$ = dipole moment per unit volume; for ordinary (linear) dielectrics it's proportional to the field inside, $\vec P = \varepsilon_0\chi_e \vec E$, where $\chi_e = K-1$ is the **electric susceptibility**. The key contrast with a conductor: a conductor drives the internal field all the way to **zero** ($K\to\infty$); a dielectric only knocks it down by the finite factor $K$. This partial screening is exactly what lets a dielectric slab boost a capacitor's capacitance in [[phy-16-capacitance]].

## Worked examples

**Example 1 — Coulomb + superposition (vector force).** Three charges $+q$ sit at the corners of an equilateral triangle of side $L$. Find the net force on one of them.

Each of the other two charges pushes our charge with $F_0 = \dfrac{1}{4\pi\varepsilon_0}\dfrac{q^2}{L^2}$, along the two sides meeting at our corner, $60^\circ$ apart. Add as vectors: the resultant of two equal vectors $F_0$ at $60^\circ$ is
$$F_{\text{net}} = 2F_0\cos\!\left(\frac{60^\circ}{2}\right) = 2F_0\cos30^\circ = \sqrt{3}\,F_0 = \frac{\sqrt3}{4\pi\varepsilon_0}\frac{q^2}{L^2},$$
directed radially outward (along the bisector, away from the centroid). The $\sqrt3$ factor is the signature of an equilateral arrangement.

**Example 2 — Field where it vanishes (null point).** Charges $+4q$ and $+q$ are fixed a distance $d$ apart. Where on the line joining them is $\vec E=0$?

The null point lies **between** them (both push outward there; only between can they oppose). Let it be at distance $x$ from $+4q$, so $d-x$ from $+q$. Set magnitudes equal:
$$\frac{4q}{x^2} = \frac{q}{(d-x)^2}\ \Rightarrow\ \frac{2}{x} = \frac{1}{d-x}\ \Rightarrow\ 2(d-x)=x\ \Rightarrow\ x = \frac{2d}{3}.$$
The null point is $\tfrac{2}{3}d$ from the bigger charge — closer to it would be wrong; it sits *farther* from the stronger charge so the weaker one can compete. (Note: this is where the *field* is zero; the *potential* is never zero between two positive charges.)

**Example 3 — Energy of assembly & a moving charge.** Four equal charges $+q$ are fixed at the corners of a square of side $a$. (a) Find the system's potential energy. (b) A fifth charge $+Q$ is released from the centre; find its speed far away (mass $m$).

(a) There are $\binom{4}{2}=6$ pairs: 4 edges (distance $a$) and 2 diagonals (distance $a\sqrt2$):
$$U = \frac{1}{4\pi\varepsilon_0}\left[4\cdot\frac{q^2}{a} + 2\cdot\frac{q^2}{a\sqrt2}\right] = \frac{q^2}{4\pi\varepsilon_0 a}\left(4 + \sqrt2\right).$$

(b) Potential at the centre due to the four charges (each at distance $a/\sqrt2$):
$$V_c = 4\cdot\frac{1}{4\pi\varepsilon_0}\frac{q}{a/\sqrt2} = \frac{4\sqrt2\,q}{4\pi\varepsilon_0 a}=\frac{\sqrt2\,q}{\pi\varepsilon_0 a}.$$
By energy conservation, all of $QV_c$ converts to kinetic energy ($V_\infty=0$):
$$\tfrac12 m v^2 = QV_c\ \Rightarrow\ v = \sqrt{\frac{2QV_c}{m}} = \sqrt{\frac{2\sqrt2\,qQ}{\pi\varepsilon_0 a\,m}}.$$

**Example 4 — Gauss's law with a solid sphere.** A solid insulating sphere of radius $R$ carries total charge $Q$ uniformly. Find $E$ at $r=R/2$ and at $r=2R$, and the potential at the centre.

*Inside* ($r=R/2$): only the charge within radius $r$ matters, $q_{\text{enc}}=Q\dfrac{r^3}{R^3}$. Gauss: $E\cdot4\pi r^2 = q_{\text{enc}}/\varepsilon_0$, so
$$E(r) = \frac{1}{4\pi\varepsilon_0}\frac{Qr}{R^3}\ \Rightarrow\ E\!\left(\tfrac{R}{2}\right) = \frac{1}{4\pi\varepsilon_0}\frac{Q}{2R^2}.$$
*Outside* ($r=2R$): full charge enclosed, acts as a point charge:
$$E(2R) = \frac{1}{4\pi\varepsilon_0}\frac{Q}{(2R)^2} = \frac{1}{4\pi\varepsilon_0}\frac{Q}{4R^2}.$$
*Potential at the centre*: integrate $E$ in from infinity. The standard result for a uniform solid sphere is
$$V_{\text{centre}} = \frac{3}{2}\,V_{\text{surface}} = \frac{3}{2}\cdot\frac{1}{4\pi\varepsilon_0}\frac{Q}{R} = \frac{3Q}{8\pi\varepsilon_0 R}.$$
The field is continuous (peaks at the surface, $E=\frac{Q}{4\pi\varepsilon_0 R^2}$), but the potential is highest at the centre — field and potential really are different stories.

## Common traps

- **Adding fields like scalars.** $\vec E$ is a **vector** — you must add components, never just magnitudes. $V$ *is* a scalar — add those directly (with sign). Mixing these up is the #1 error.
- **Sign of $V$ vs sign of $E$-magnitude.** Potential carries the charge's sign ($V<0$ near a negative charge). The *field magnitude* doesn't, but the field *direction* does. Keep them straight.
- **Null point on the wrong side.** The point where $\vec E=0$ is always **nearer the smaller charge** (between two like charges) and lies *outside* the pair, beyond the smaller charge, for two *unlike* charges.
- **Gauss's law gives net flux, not $E$ directly.** $\oint\vec E\cdot d\vec A$ depends only on enclosed charge, but you can solve for $E$ *only when symmetry* lets you pull it out. Nearby external charges still affect $\vec E$ on the surface (they just contribute zero *net* flux).
- **Forgetting the medium factor $K$.** Force and field drop by $K$ in a dielectric; many problems quietly sit in a medium.
- **Dipole field falls as $1/r^3$, not $1/r^2$.** And its potential as $1/r^2$, not $1/r$. Use the dipole formulas, not the point-charge ones.
- **$E=0$ doesn't mean $V=0$** (e.g. midpoint between two equal $+$ charges: field zero, potential large). And $V=0$ doesn't mean $E=0$ (e.g. on a dipole's equatorial plane: $V=0$ but $E\neq0$).
- **Charge inside a cavity.** If a cavity *contains* a charge $q$, the inner wall holds induced $-q$ and the field inside the cavity is **not** zero — shielding only applies to an *empty* cavity.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — Two identical conducting spheres carry $+8\,\mu\text{C}$ and $-2\,\mu\text{C}$. They are touched together and separated. What charge does each carry, and how does the force between them change?</summary>

Charge conserves and shares equally: each gets $\dfrac{8+(-2)}{2}=+3\,\mu\text{C}$. Before, the charges were unlike → attractive; after, both $+3\,\mu\text{C}$ → repulsive. (Magnitude before $\propto |8\times2|=16$; after $\propto 3\times3=9$, so the force is weaker too, for the same separation.)

</details>

<details class="check"><summary>Checkpoint 2 — A charge $+Q$ sits at the centre of a cube. What is the electric flux through one face?</summary>

Total flux out of the closed cube is $Q/\varepsilon_0$ (Gauss's law). By symmetry it splits equally among the 6 faces, so each face has $\dfrac{Q}{6\varepsilon_0}$. No integration needed — symmetry does the work.

</details>

<details class="check"><summary>Checkpoint 3 — An electric dipole $\vec p$ is placed in a uniform field $\vec E$ at $90^\circ$. What is the net force, the torque, and the work to rotate it to $0^\circ$?</summary>

Net force $=0$ (uniform field → equal-opposite forces). Torque $=pE\sin90^\circ = pE$ (maximum). Work done by you $=\Delta U = U_{0^\circ}-U_{90^\circ} = (-pE\cos0)-(-pE\cos90^\circ) = -pE - 0 = -pE$ — *negative*, because the field does positive work pulling the dipole into alignment (its low-energy, stable state).

</details>

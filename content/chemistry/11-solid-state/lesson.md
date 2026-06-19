# Solid State

> The shiny face of a salt crystal, the brilliance of a diamond, the magnet on your fridge, the silicon in your phone — all of it is decided by *how a handful of atoms decide to stack*. This chapter is the geometry of stacking spheres, and once you see it, density, hardness, colour, and conductivity stop being magic.

**Prerequisites:** [[chem-04-bonding]]

## The big idea

Take a billion identical marbles and pour them into a box. They don't land randomly — gravity and their round shape force them into neat, repeating layers. **A crystalline solid is exactly this: a pattern of particles that repeats in all three directions, forever.**

That single word — **repeats** — is the whole chapter. If you know the contents of *one* tiny repeating box (the **unit cell**) and how to tile it, you know the entire crystal: how many atoms it holds, how tightly they pack, how dense it is, what radius each atom has. Solid state is the art of zooming into that one box and reading everything off it.

Two big questions drive everything:

1. **How do identical spheres pack as tightly as possible?** (close packing → fcc, hcp, bcc).
2. **What happens in the gaps, and what happens when the pattern has mistakes?** (voids, ionic crystals, defects).

Everything that follows is just careful bookkeeping of spheres and the holes between them.

## Build-up

### Crystalline vs amorphous — order is everything

Solids come in two flavours:

- **Crystalline** (NaCl, diamond, quartz, metals): long-range order, a sharp melting point, **anisotropic** (properties like refractive index or conductivity differ with direction), and clean flat faces. They are **true solids**.
- **Amorphous** (glass, rubber, plastics): only short-range order, **isotropic** (same in all directions), no sharp melting point — they soften over a range. Glass is really a **supercooled liquid** (a *pseudo-solid*); very old glass panes flow imperceptibly and thicken at the bottom over centuries.

Crystalline solids are further classified by *what holds the particles together* — this is where [[chem-04-bonding]] pays off directly:

| Type | Particles | Force | Example | Properties |
|---|---|---|---|---|
| Molecular | molecules | van der Waals / H-bond | ice, dry ice, $\text{I}_2$ | soft, low m.p., insulator |
| Ionic | ions | electrostatic | $\text{NaCl}$, $\text{ZnS}$ | hard, brittle, high m.p., conduct *molten* |
| Metallic | $\text{M}^+$ + e⁻ sea | metallic bond | Cu, Fe | malleable, conduct solid & molten |
| Covalent (network) | atoms | covalent | diamond, $\text{SiO}_2$ | very hard, very high m.p., insulator (except graphite) |

Two famous twists: **graphite** is a covalent solid that conducts (delocalised electrons between layers) and is *soft* (layers slide). **Diamond** is the same element but insulating and the hardest natural material — same atoms, different stacking. That contrast is the spirit of the whole chapter.

### The unit cell and the seven crystal systems

The **unit cell** is the smallest repeating brick of the crystal. Stack identical bricks edge-to-edge and you rebuild the whole crystal. A unit cell is described by three edge lengths $a, b, c$ and three angles $\alpha, \beta, \gamma$ (the **cell parameters**). All possible distinct shapes give exactly **seven crystal systems**, and adding the allowed centrings (face/body/base) gives **14 Bravais lattices**.

| System | Edges | Angles | Example |
|---|---|---|---|
| Cubic | $a=b=c$ | $\alpha=\beta=\gamma=90^\circ$ | NaCl |
| Tetragonal | $a=b\neq c$ | $90^\circ$ all | $\text{SnO}_2$ |
| Orthorhombic | $a\neq b\neq c$ | $90^\circ$ all | rhombic S |
| Hexagonal | $a=b\neq c$ | $\alpha=\beta=90^\circ,\gamma=120^\circ$ | graphite |
| Rhombohedral (trigonal) | $a=b=c$ | $\alpha=\beta=\gamma\neq90^\circ$ | calcite |
| Monoclinic | $a\neq b\neq c$ | $\alpha=\gamma=90^\circ,\beta\neq90^\circ$ | monoclinic S |
| Triclinic | $a\neq b\neq c$ | all $\neq$, none $90^\circ$ | $\text{CuSO}_4\cdot5\text{H}_2\text{O}$ |

For JEE, the **cubic** systems are king: **primitive (simple), body-centred (bcc), and face-centred (fcc)**.

### Counting atoms per unit cell — the sharing rule

An atom sitting on a corner or face is *shared* with neighbouring cells. The fraction that "belongs" to one cell:

- **Corner** atom → shared by 8 cells → contributes $\tfrac{1}{8}$.
- **Face** atom → shared by 2 cells → contributes $\tfrac{1}{2}$.
- **Edge** atom → shared by 4 cells → contributes $\tfrac{1}{4}$.
- **Body-centre** atom → belongs entirely → contributes $1$.

Apply this to the three cubic cells:

- **Simple cubic (scc):** 8 corners only $= 8\times\tfrac18 = \mathbf{1}$ atom.
- **bcc:** 8 corners $+$ 1 centre $= 1 + 1 = \mathbf{2}$ atoms.
- **fcc (ccp):** 8 corners $+$ 6 faces $= 1 + 6\times\tfrac12 = \mathbf{4}$ atoms.

This number $Z$ (formula units per cell) is the lynchpin of every density calculation. This "weight each shared piece by how many boxes share it" idea is the same proportional reasoning you met in [[found-03-ratio-percent]].

### Close packing — how nature stacks spheres

Spread identical spheres in a single layer so each touches six others — that's the tightest a layer can be (**hexagonal layer A**). Now stack a second layer **B** in the dents. For the third layer you have a choice:

- Put it directly over **A** → pattern **ABAB…** → **hexagonal close packing (hcp)**.
- Put it over the *other* set of dents (**C**) → pattern **ABCABC…** → **cubic close packing (ccp)**, which is identical to **fcc**.

Both hcp and ccp are the densest possible packings of spheres: **74% of space filled**, **coordination number 12** (each sphere touches 12 others — 6 in-plane, 3 above, 3 below). They differ only in stacking sequence, not in tightness. bcc (ABAB of a slightly looser arrangement) gives coordination number **8** and **68%** filling; simple cubic gives coordination number **6** and only **52%**.

### Voids — the holes that hold the second element

When spheres pack, they leave gaps. Two kinds matter:

- **Tetrahedral void:** a small hole surrounded by **4** spheres (radius ratio for a fitting sphere $r/R = 0.225$). In a close-packed structure of $N$ spheres there are **$2N$** tetrahedral voids.
- **Octahedral void:** a larger hole surrounded by **6** spheres ($r/R = 0.414$). There are **$N$** octahedral voids per $N$ spheres.

So in ccp with 4 atoms per cell: **4 octahedral + 8 tetrahedral** voids. Ionic compounds are built by close-packing the larger ions (usually anions) and dropping the smaller ions (cations) into these voids — *which* void and *how many* are filled fixes the formula.

### Packing efficiency — deriving the famous numbers

**Packing efficiency** $= \dfrac{\text{volume of spheres in cell}}{\text{volume of cell}}\times100\%$. The trick every time is to relate the **edge $a$** to the **radius $r$** by spotting which line the spheres touch along.

**Simple cubic** — spheres touch along the *edge*, so $a = 2r$:
$$\text{P.E.} = \frac{1\cdot\frac43\pi r^3}{(2r)^3} = \frac{\pi}{6} = 52.4\%.$$

**bcc** — spheres touch along the *body diagonal* (length $a\sqrt3$), which spans 4 radii, so $\sqrt3\,a = 4r$:
$$\text{P.E.} = \frac{2\cdot\frac43\pi r^3}{a^3}, \quad a=\frac{4r}{\sqrt3} \;\Rightarrow\; \text{P.E.} = \frac{\sqrt3\,\pi}{8} = 68.0\%.$$

**fcc / ccp** — spheres touch along the *face diagonal* (length $a\sqrt2$), spanning 4 radii, so $\sqrt2\,a = 4r$:
$$\text{P.E.} = \frac{4\cdot\frac43\pi r^3}{a^3}, \quad a=\frac{4r}{\sqrt2} \;\Rightarrow\; \text{P.E.} = \frac{\pi}{3\sqrt2} = 74.0\%.$$

**Memorise the touching lines, not the answers** — every numerical problem reduces to "which diagonal do they touch along?" The use of the Pythagoras-style space diagonal $a\sqrt3$ leans on the geometry from [[found-08-geometry-mensuration]].

### Density of a unit cell — the master formula

A single cell contains $Z$ atoms (or formula units), each of molar mass $M$. Its mass is $\dfrac{Z\,M}{N_A}$ and its volume is $a^3$. So:

$$\boxed{\;\rho = \dfrac{Z\,M}{N_A\,a^3}\;}$$

with $a$ in cm and $\rho$ in $\text{g cm}^{-3}$ when $M$ is in $\text{g mol}^{-1}$ and $N_A = 6.022\times10^{23}$. This one equation links the **macroscopic** density you can weigh to the **atomic** spacing $a$ — it's how X-ray crystallography "weighs" a single atom. Rearranged, it lets you find $Z$ (and hence *which* cubic structure a metal has) from measured density and edge length. The mole-counting here is straight out of [[chem-01-mole-concept]].

### Ionic radii, radius ratio, and predicting structure

In an ionic crystal the cation sits in a void of the anion lattice. A cation is **stable** in a void only if it touches all surrounding anions — too small and it "rattles" (unstable); too big and it pushes the anions apart. The decisive number is the **radius ratio** $\rho_{\text{rr}} = r_+/r_-$:

| $r_+/r_-$ | Coordination number | Geometry | Example |
|---|---|---|---|
| $0.155–0.225$ | 3 | trigonal planar | $\text{B}_2\text{O}_3$ |
| $0.225–0.414$ | 4 | tetrahedral | ZnS |
| $0.414–0.732$ | 6 | octahedral | NaCl |
| $0.732–1.000$ | 8 | body-centred cubic | CsCl |

The limiting values come from pure geometry — e.g. for octahedral coordination, the cation and two anions lie along the face diagonal so $2(r_++r_-)=a$ while $2r_-=a/\sqrt2$, giving $r_+/r_- = \sqrt2-1 = 0.414$. Larger ratio → cation comfortably holds more neighbours.

**Three structures you must know cold:**

- **Rock salt (NaCl):** $\text{Cl}^-$ in ccp, $\text{Na}^+$ in **all octahedral voids**. Each ion 6-coordinate; $Z = 4$ formula units. $a = 2(r_++r_-)$.
- **Zinc blende (ZnS):** $\text{S}^{2-}$ in ccp, $\text{Zn}^{2+}$ in **half the tetrahedral voids** (alternate ones). Both 4-coordinate; $Z = 4$. Body diagonal: $\sqrt3\,a = 4(r_++r_-)$.
- **Caesium chloride (CsCl):** $\text{Cl}^-$ at corners (simple cubic), $\text{Cs}^+$ at body centre (not bcc of one element — it's two interpenetrating simple-cubic lattices). Each ion 8-coordinate; $Z = 1$. Body diagonal: $\sqrt3\,a = 2(r_++r_-)$.

> **Fluorite ($\text{CaF}_2$)**: $\text{Ca}^{2+}$ in ccp, $\text{F}^-$ in **all tetrahedral voids** (8-tet per 4 cations → ratio 1:2 ✓). **Antifluorite ($\text{Na}_2\text{O}$)** swaps the roles: anions ccp, cations in all tetrahedral voids.

### Point defects — when the perfect pattern slips

Real crystals at $T>0$ are never perfect. Two families:

**Stoichiometric defects** (composition unchanged):

- **Schottky defect:** a *pair* of one cation and one anion both go missing. Density **decreases** (fewer particles in same volume). Seen when cation and anion are similar in size and high coordination — **NaCl, KCl, CsCl, AgBr**.
- **Frenkel (dislocation) defect:** a (usually small) cation leaves its lattice site and squeezes into an **interstitial** void. Density **unchanged** (nothing left the crystal). Seen with a large size difference — **ZnS, AgCl, AgBr, AgI**. (AgBr shows *both*.)

**Non-stoichiometric defects** (composition shifts):

- **Metal excess (F-centres):** an anion is missing and an electron sits in its place. This trapped electron absorbs visible light → **colour**. This is why NaCl heated in Na vapour turns yellow, KCl turns violet/lilac. F-centre = *Farbenzentre*, "colour centre."
- **Metal excess via extra interstitial cations:** e.g. ZnO heated turns yellow as $\text{Zn}^{2+}$ + e⁻ enter interstitial sites.
- **Metal deficiency:** e.g. $\text{FeO}$ actually found as $\text{Fe}_{0.95}\text{O}$ — some $\text{Fe}^{2+}$ sites are vacant and balanced by $\text{Fe}^{3+}$ elsewhere.

**Doping (impurity defects):** add a higher-valent ion (e.g. $\text{SrCl}_2$ into $\text{NaCl}$): each $\text{Sr}^{2+}$ replaces two $\text{Na}^+$ but fills one site → creates a **cation vacancy**. This deliberate defect engineering underlies **semiconductors** — adding group-15 dopant to Si gives n-type, group-13 gives p-type — the bridge to [[phy-28-semiconductors]].

### Electrical and magnetic properties — a quick map

- **Conductors / semiconductors / insulators** differ by **band gap** (the energy between filled valence band and empty conduction band). Metals: overlapping bands. Semiconductors: small gap, conductivity *rises* with temperature (more electrons jump up) — opposite to metals.
- **Magnetism** mirrors [[phy-19-magnetism-matter]]: **diamagnetic** (no unpaired e⁻, weakly repelled), **paramagnetic** (unpaired e⁻, weakly attracted), **ferromagnetic** (Fe, Co, Ni — domains align, strong permanent magnet), **antiferromagnetic** ($\text{MnO}$ — domains cancel), **ferrimagnetic** ($\text{Fe}_3\text{O}_4$ — unequal opposing domains, net small moment).

These macroscopic electrical/thermal behaviours connect back to [[phy-17-current-electricity]] and [[phy-10-thermal-properties]].

## Worked examples

**Example 1 — Atoms per cell and packing.** An element crystallises in a face-centred cubic lattice. How many atoms per unit cell, and what is the coordination number?

fcc has 8 corners ($\times\tfrac18$) and 6 face centres ($\times\tfrac12$):
$$Z = 8\times\tfrac18 + 6\times\tfrac12 = 1 + 3 = 4.$$
Coordination number in ccp/fcc is **12**. Packing efficiency **74%**. (Done by definition — fcc *is* ccp.)

**Example 2 — Density of a bcc metal.** Tungsten crystallises bcc with edge $a = 316\text{ pm}$ and $M = 184\text{ g mol}^{-1}$. Find its density.

bcc → $Z=2$. Convert $a = 316\text{ pm} = 3.16\times10^{-8}\text{ cm}$, so $a^3 = 3.16^3\times10^{-24} = 3.16\times10^{-23}\text{ cm}^3$ (since $3.16^3\approx31.6$).
$$\rho = \frac{ZM}{N_A a^3} = \frac{2\times184}{6.022\times10^{23}\times3.16\times10^{-23}} = \frac{368}{19.03} \approx 19.3\ \text{g cm}^{-3}.$$
Spot-on for tungsten — confirming our $Z=2$ guess was right.

**Example 3 — Finding the structure from data.** A metal ($M = 56\text{ g mol}^{-1}$, density $7.87\text{ g cm}^{-3}$) has cubic edge $a = 286.65\text{ pm}$. Is it scc, bcc or fcc?

Solve the density formula for $Z$:
$$Z = \frac{\rho N_A a^3}{M}, \quad a^3 = (2.8665\times10^{-8})^3 = 2.356\times10^{-23}\text{ cm}^3.$$
$$Z = \frac{7.87\times6.022\times10^{23}\times2.356\times10^{-23}}{56} = \frac{111.6}{56} \approx 2.0.$$
$Z = 2 \Rightarrow$ **body-centred cubic**. (This is iron, $\alpha$-Fe — exactly bcc.)

**Example 4 — Voids and formula.** A compound has anions $\text{X}$ in ccp and cations $\text{A}$ occupying $\tfrac13$ of the **tetrahedral** voids. What is the formula?

Per ccp cell there are $N=4$ anions and $2N = 8$ tetrahedral voids. Cations fill $\tfrac13\times8 = \tfrac83$ of them.
$$A : X = \tfrac83 : 4 = 8 : 12 = 2 : 3 \;\Rightarrow\; \mathbf{A_2X_3}.$$
The "fraction of voids" is just a ratio — translate it into whole-number subscripts and you're done.

## Common traps

- **CsCl is NOT bcc.** It is a *simple cubic* lattice of one ion with the other at the body centre — two different ions. "bcc" describes a single-element lattice; using it for CsCl loses you the $Z=1$ count.
- **Coordination number 8 ≠ packing efficiency 74%.** bcc is CN 8 *and* 68%; ccp/hcp are CN 12 *and* 74%. Don't cross-wire them.
- **Schottky lowers density, Frenkel doesn't.** Frenkel just relocates an ion *inside* the crystal — same particle count, same mass, same volume → density unchanged.
- **Tetrahedral voids = $2N$, octahedral = $N$**, not the reverse. Tetrahedral (smaller, $r/R=0.225$) are more numerous.
- **Edge–radius relation depends on the structure.** scc: $a=2r$; bcc: $\sqrt3 a = 4r$; fcc: $\sqrt2 a = 4r$. Pick the touching line *first*; using the wrong one is the single most common density-problem error.
- **Use the radius-*ratio* lower limit, not midpoint.** A ratio of $0.40$ is below $0.414$, so it predicts tetrahedral (CN 4), not octahedral — the boundary value matters.
- **Convert pm to cm before cubing.** $1\text{ pm} = 10^{-10}\text{ cm}$. Forgetting this throws density off by powers of ten.
- **Glass is amorphous, isotropic, no sharp m.p.** — don't call it crystalline just because it's transparent and hard.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — In a ccp lattice with $N$ spheres, how many octahedral and tetrahedral voids are there, and where does NaCl's $\text{Na}^+$ sit?</summary>

$N$ octahedral voids and $2N$ tetrahedral voids. In NaCl, $\text{Cl}^-$ forms the ccp and $\text{Na}^+$ fills **all the octahedral voids** → each ion is 6-coordinate, $Z=4$.

*Why:* octahedral voids equal the number of close-packed spheres, and filling all of them with cations gives a 1:1 formula at CN 6.

</details>

<details class="check"><summary>Checkpoint 2 — A metal is bcc with edge $a$. Express the atomic radius $r$ in terms of $a$, and state the packing efficiency.</summary>

In bcc the atoms touch along the body diagonal ($a\sqrt3 = 4r$), so $r = \dfrac{\sqrt3}{4}a$. Packing efficiency $= 68\%$.

*Why:* the body diagonal passes through corner-centre-corner, spanning 4 radii; plugging $a=4r/\sqrt3$ into $\frac{2\cdot\frac43\pi r^3}{a^3}$ gives $\frac{\sqrt3\pi}{8}=0.68$.

</details>

<details class="check"><summary>Checkpoint 3 — When NaCl is heated in sodium vapour it turns yellow. Name the defect and explain the colour.</summary>

A **metal-excess defect with F-centres**: a $\text{Cl}^-$ vacancy traps an electron. The trapped electron has quantised energy levels and absorbs visible light, so the crystal shows the complementary colour (yellow for NaCl, violet for KCl).

*Why:* excess Na means extra $\text{Na}^+$ at surface plus electrons occupying anion vacancies; these "colour centres" (Farbenzentre) are the light-absorbing species.

</details>

# Chemical Bonding & Molecular Structure

> Why is water a liquid you can drink while $\text{CO}_2$ is a gas, why does table salt shatter but copper bends, and why is the very oxygen you breathe magnetic? Every one of these answers lives in *how* atoms hold hands — and this chapter is the rulebook for that handshake.

**Prerequisites:** [[chem-03-atomic-structure]]

## The big idea

A lone atom (except a noble gas) is restless. Its outer shell isn't "full," and full shells are *low-energy, stable* arrangements — which is what nature always slides toward. So atoms team up. **A chemical bond is just nature lowering the energy of the system** by letting atoms share or trade electrons until everyone looks (roughly) like the nearest noble gas.

There are two clean ways to do this:

- **Give and take** — one atom hands an electron to another. Now you have a $+$ ion and a $-$ ion, and opposite charges attract. That's the **ionic bond** (NaCl).
- **Share** — two atoms pool a pair of electrons that *both* count as theirs. That's the **covalent bond** ($\text{H}_2$, $\text{CH}_4$).

Everything else in this chapter — Lewis dots, VSEPR shapes, hybridisation, molecular orbitals, hydrogen bonds — is a progressively sharper microscope on that one idea: *atoms rearrange electrons to reach a lower energy.* We'll build four lenses (Lewis → VSEPR → Valence Bond → Molecular Orbital), each fixing what the previous one couldn't see.

## Build-up

### Lens 1: Lewis dots and the octet rule

**Kössel & Lewis (1916)** noticed the noble gases sit between the reactive alkali metals and halogens, each with eight outer electrons ($ns^2np^6$). Their rule: atoms combine to get **eight electrons in their valence shell** (the *octet*; hydrogen wants just two — a *duplet*).

A **Lewis symbol** is the element with one dot per valence electron: $\dot{\text{N}}$ with five dots, etc. To draw a **Lewis structure** of a molecule or ion:

1. Count all valence electrons. Add one per negative charge, subtract one per positive charge. (For $\text{CO}_3^{2-}$: $4 + 3\times 6 + 2 = 24$.)
2. Put the **least electronegative** atom in the centre (H and F never go centre).
3. Draw single bonds (one shared pair each), then distribute remaining electrons as lone pairs to complete octets.
4. Short of electrons? Form **double/triple bonds** by sharing more pairs.

**Bond order** = number of shared pairs between two atoms ($1$ for $\text{H}_2$, $2$ for $\text{O}=\text{O}$, $3$ for $\text{N}\equiv\text{N}$).

**Formal charge** keeps your electron bookkeeping honest:

$$\text{FC} = (\text{valence } e^-) - (\text{lone-pair } e^-) - \tfrac{1}{2}(\text{bonding } e^-)$$

The best Lewis structure is the one with **formal charges closest to zero**, and (when nonzero) with negative charge on the more electronegative atom. For ozone $\text{O}_3$, the central O carries $+1$, one end O carries $-1$.

**Where the octet breaks (know these for JEE):**
- **Incomplete octet** — central atom has $<8$: $\text{BeCl}_2$ (4), $\text{BCl}_3$, $\text{BF}_3$, $\text{AlCl}_3$ (6).
- **Odd-electron molecules** — can't pair everything: $\text{NO}$ (11 valence $e^-$), $\text{NO}_2$.
- **Expanded octet** — period-3-and-beyond atoms use $d$-orbitals to hold $>8$: $\text{PF}_5$ (10), $\text{SF}_6$ (12), $\text{H}_2\text{SO}_4$, $\text{XeF}_2$.

The octet rule also says nothing about *shape*, *bond energy*, or why $\text{O}_2$ is magnetic. That's why we need more lenses.

### Resonance: when one picture isn't enough

Experiment says all three C–O bonds in $\text{CO}_3^{2-}$ are *identical* (length $\approx 128$ pm, between a single and a double bond). But any single Lewis structure shows two single bonds and one double — unequal. The fix: **resonance**. The real molecule is a *single* structure — the **resonance hybrid** — that is a blend of several equivalent-energy **canonical forms** (drawn with a double-headed arrow $\leftrightarrow$).

Crucial truths to nail:
- Canonical forms **do not exist** individually; the molecule does *not* flicker between them.
- Resonance **lowers energy** (the hybrid is more stable than any single form) — this stabilization is the **resonance energy**.
- More (and more equivalent) canonical forms ⇒ more stabilization. This same delocalisation idea powers acidity, basicity and aromaticity in [[chem-24-goc]].

### Ionic bonding: lattices, not molecules

When a metal's low ionization enthalpy meets a non-metal's high (negative) electron-gain enthalpy, electrons transfer. The ions then stack into a 3D **crystal lattice** (think rock-salt $\text{NaCl}$), not discrete molecules. The glue is the **lattice enthalpy** — the energy to pull one mole of solid apart into gaseous ions ($\text{NaCl}$: $788\ \text{kJ mol}^{-1}$).

Here's the subtle point: forming $\text{Na}^+ + \text{Cl}^-$ from atoms actually *costs* energy ($495.8 - 348.7 = +147.1\ \text{kJ mol}^{-1}$). The compound is stable only because the lattice enthalpy ($-788$) more than pays it back. **Stability of an ionic solid is governed by lattice enthalpy, not by "achieving an octet."** (Lattice enthalpies link forward to Born–Haber cycles in [[chem-05-thermodynamics]] and to crystal packing in [[chem-11-solid-state]].)

No bond is purely ionic. **Fajans' rules** say covalent character *increases* when:
- the cation is **small** and **highly charged** (high *polarising power*),
- the anion is **large** (high *polarisability*),
- the cation has a non-noble-gas (e.g. transition-metal $(n-1)d^x ns^0$) configuration.

A small, high-charge cation distorts the anion's cloud, piling electron density between the nuclei — which is exactly what a covalent bond looks like.

### Metallic bonding: a sea of shared electrons

Ionic and covalent bonding both involve a non-metal. But what holds a chunk of pure copper or sodium together? Metal atoms have *low* ionization enthalpy, so their loosely-held valence electrons drift away easily. Picture the metal as a regular array of **positive ion-cores** (the nuclei plus inner electrons) bathed in a **"sea" of delocalised valence electrons** that belong to no single atom and roam freely through the whole crystal. The metallic bond is the electrostatic glue between those fixed $+$ cores and the mobile electron sea.

This one picture explains the everyday properties of metals:

- **Electrical & thermal conductivity** — the free electrons carry charge and energy through the lattice.
- **Malleability and ductility** (copper bends, salt shatters) — sliding one layer of ion-cores over another doesn't break any directional bond, because the electron sea simply re-adjusts. An ionic lattice, by contrast, brings like charges next to each other when a layer slips, so it cleaves.
- **Metallic lustre** — the mobile electrons re-emit light that strikes the surface.

Bond strength rises with **more delocalised electrons per atom and smaller ion-cores**, which is why transition metals (many valence electrons) are hard and high-melting while soft alkali metals (one valence electron, big cores) melt easily.

### Bond parameters

- **Bond length** — equilibrium internuclear distance; roughly $r_A + r_B$ (sum of covalent radii). Decreases as bond order rises ($\text{C–C } 154 > \text{C=C } 134 > \text{C}\equiv\text{C } 120$ pm).
- **Bond enthalpy** — energy to break one mole of bonds in the gas phase ($\text{H–H}: 435.8\ \text{kJ mol}^{-1}$). Higher bond order ⇒ higher bond enthalpy. In polyatomics we quote a **mean** bond enthalpy (e.g. water's two O–H bonds average to $\approx 464\ \text{kJ mol}^{-1}$).
- **Bond angle** — angle between bonding orbitals at the central atom; the fingerprint of molecular shape.

### Polarity and dipole moment

First, a word we'll lean on: **electronegativity** is an atom's *pull* on the shared electrons of a bond — how greedily it tugs the pair toward itself. It rises across a period and falls down a group, peaking at fluorine (the most electronegative element). It's a *relative* tendency (Pauling put it on a scale where F $= 4.0$), not a measured energy — but it's the single number that decides which way a bond's electrons lean.

Now: share a pair between *identical* atoms ($\text{H}_2$) and it sits dead centre — **nonpolar**. Between different atoms ($\text{HF}$), the more electronegative atom (F) pulls it closer — **polar**. The separation of $+$ and $-$ centres gives a **dipole moment**:

$$\mu = Q \times r \qquad (1\ \text{D} = 3.33564\times 10^{-30}\ \text{C m})$$

$\mu$ is a **vector** — for polyatomics the molecular dipole is the **vector sum of bond dipoles**. This is why symmetry rules everything:

- $\text{CO}_2$ (linear): two equal C=O dipoles point opposite ⇒ $\mu = 0$.
- $\text{H}_2\text{O}$ (bent, $104.5^\circ$): the two O–H dipoles add to $\mu = 1.85$ D.
- $\text{BF}_3$ (trigonal planar): three bond dipoles at $120^\circ$ sum to zero.

The classic JEE trap: **$\text{NH}_3$ ($\mu = 1.47$ D) has a *larger* dipole than $\text{NF}_3$ ($0.23$ D)** even though F is more electronegative than H. Reason: in $\text{NH}_3$ the lone-pair (orbital) dipole points the *same* way as the N–H bond resultant and reinforces it; in $\text{NF}_3$ the lone-pair dipole opposes the N–F resultant and largely cancels it.

### Lens 2: VSEPR — predicting shape

Lewis is silent on geometry. **Valence Shell Electron Pair Repulsion** theory fixes that with one idea: **electron pairs around the central atom repel and spread out as far as possible.** Count the **steric number** = (bonded atoms) + (lone pairs); a multiple bond counts as *one* pair.

| Steric no. | Electron geometry | Bond angle |
|---|---|---|
| 2 | linear | $180^\circ$ |
| 3 | trigonal planar | $120^\circ$ |
| 4 | tetrahedral | $109.5^\circ$ |
| 5 | trigonal bipyramidal | $120^\circ$ & $90^\circ$ |
| 6 | octahedral | $90^\circ$ |

Lone pairs are fatter than bond pairs (localised on one atom, not shared), so repulsion ranks:

$$\textbf{lp–lp} > \textbf{lp–bp} > \textbf{bp–bp}$$

That ordering bends ideal angles and decides *molecular* shape (count only atoms, ignore lone pairs when naming the shape):

- $\text{AB}_2\text{E}$: bent ($\text{SO}_2$, $119.5^\circ$).
- $\text{AB}_3\text{E}$: trigonal pyramidal ($\text{NH}_3$, $107^\circ$).
- $\text{AB}_2\text{E}_2$: bent ($\text{H}_2\text{O}$, $104.5^\circ$ — two lone pairs squeeze harder, so the angle drops further than in $\text{NH}_3$).
- $\text{AB}_4\text{E}$: **see-saw** ($\text{SF}_4$ — lone pair takes an *equatorial* slot, fewer $90^\circ$ repulsions).
- $\text{AB}_3\text{E}_2$: **T-shaped** ($\text{ClF}_3$).
- $\text{AB}_2\text{E}_3$: linear ($\text{XeF}_2$).
- $\text{AB}_5\text{E}$: square pyramidal ($\text{BrF}_5$); $\text{AB}_4\text{E}_2$: square planar ($\text{XeF}_4$).

In a trigonal bipyramid, **lone pairs always prefer equatorial positions** (only two $90^\circ$ neighbours vs three for axial) — memorise this; it generates see-saw, T-shape and linear.

### Lens 3: Valence Bond Theory — overlap and hybridisation

VSEPR predicts shape but never *explains* it, and is silent on bond energy. **Valence Bond (VB) theory** (Heitler, London, Pauling) says: **a covalent bond forms by the overlap of two half-filled atomic orbitals with opposite-spin electrons.** Greater overlap ⇒ stronger bond. Bring two H atoms together and the potential energy dips to a minimum at $74$ pm (the bond length); that dip's depth *is* the bond enthalpy.

Two overlap geometries:
- **Sigma ($\sigma$) bond** — head-on (axial) overlap along the internuclear axis ($s$–$s$, $s$–$p$, $p$–$p$). Strong (large overlap). Every single bond is a $\sigma$.
- **Pi ($\pi$) bond** — sidewise overlap of parallel $p$ orbitals, electron cloud above and below the axis. Weaker. The *second and third* bonds of a multiple bond are $\pi$.

So: a **double bond = 1$\sigma$ + 1$\pi$**, a **triple bond = 1$\sigma$ + 2$\pi$**.

But raw $p$-orbitals point at $90^\circ$ — that would force $90^\circ$ bond angles in $\text{CH}_4$, contradicting the real $109.5^\circ$. Pauling's fix: **hybridisation** — atomic orbitals of similar energy *mix* into an equal number of new, equivalent **hybrid orbitals** that point in the shape-determining directions.

| Hybridisation | Orbitals mixed | Geometry | s-character | Example |
|---|---|---|---|---|
| $sp$ | $s + p$ | linear $180^\circ$ | 50% | $\text{BeCl}_2$, $\text{C}_2\text{H}_2$ |
| $sp^2$ | $s + 2p$ | trigonal planar $120^\circ$ | 33% | $\text{BCl}_3$, $\text{C}_2\text{H}_4$ |
| $sp^3$ | $s + 3p$ | tetrahedral $109.5^\circ$ | 25% | $\text{CH}_4$, $\text{NH}_3$, $\text{H}_2\text{O}$ |
| $sp^3d$ | $s + 3p + d$ | trigonal bipyramidal | — | $\text{PCl}_5$ |
| $sp^3d^2$ | $s + 3p + 2d$ | octahedral | — | $\text{SF}_6$ |
| $dsp^2$ | $d + s + 2p$ | square planar | — | $[\text{Ni}(\text{CN})_4]^{2-}$ |

The **number of hybrid orbitals = steric number** — so hybridisation and VSEPR geometry march in lockstep. A quick electron-count shortcut:

$$H = \tfrac{1}{2}\big[\,V + M - c + a\,\big]$$

where $V$ = central-atom valence electrons, $M$ = monovalent atoms attached, $c$/$a$ = charge for cation/anion. $H=2\!\to\! sp$, $3\!\to\! sp^2$, $4\!\to\! sp^3$, $5\!\to\! sp^3d$, $6\!\to\! sp^3d^2$.

Lone pairs occupy hybrid orbitals too: in $\text{NH}_3$ and $\text{H}_2\text{O}$ the central atom is $sp^3$, but lone pairs in some of those hybrids push the bond angle below $109.5^\circ$ ($107^\circ$, then $104.5^\circ$). Hybridisation is the VB language for *exactly* the same trends VSEPR predicts — and it's the foundation for $\sigma/\pi$ bonding and shapes in [[chem-25-hydrocarbons]] and the bonding of coordination complexes in [[chem-20-coordination]].

### Lens 4: Molecular Orbital Theory — the magnetic-oxygen lens

VB theory still can't explain why $\text{O}_2$ is **paramagnetic** (it has unpaired electrons), or why $\text{He}_2$ doesn't exist. **Molecular Orbital (MO) theory** (Hund, Mulliken) goes furthest: atomic orbitals **combine across the whole molecule** into molecular orbitals that belong to *all* the nuclei.

By **LCAO** (linear combination of atomic orbitals), two AOs $\psi_A, \psi_B$ give two MOs:

$$\sigma = \psi_A + \psi_B \ (\textbf{bonding, lower energy}) \qquad \sigma^* = \psi_A - \psi_B \ (\textbf{antibonding, higher energy})$$

The bonding MO piles electron density *between* the nuclei (constructive interference) and stabilises; the antibonding MO has a **node** between the nuclei (destructive interference) and destabilises. AOs combine only if they have **comparable energy, matching symmetry, and good overlap**.

Filling follows Aufbau, Pauli and Hund, just like atoms. The energy order is:

For $\text{O}_2$, $\text{F}_2$, $\text{Ne}_2$:
$$\sigma 1s < \sigma^* 1s < \sigma 2s < \sigma^* 2s < \sigma 2p_z < (\pi 2p_x = \pi 2p_y) < (\pi^* 2p_x = \pi^* 2p_y) < \sigma^* 2p_z$$

For $\text{B}_2$, $\text{C}_2$, $\text{N}_2$ (lighter, $s$–$p$ mixing flips two levels — $\pi$ drops *below* $\sigma 2p_z$):
$$\dots < \sigma^* 2s < (\pi 2p_x = \pi 2p_y) < \sigma 2p_z < (\pi^* 2p_x = \pi^* 2p_y) < \sigma^* 2p_z$$

Then:

$$\textbf{Bond order} = \tfrac{1}{2}(N_b - N_a)$$

with $N_b, N_a$ = electrons in bonding / antibonding MOs. **Positive bond order ⇒ stable; zero ⇒ no molecule.** Higher bond order ⇒ shorter, stronger bond. **All MOs doubly filled ⇒ diamagnetic; any unpaired electron ⇒ paramagnetic.**

Worked predictions you must know cold:
- $\text{H}_2$: $(\sigma 1s)^2$, BO $= 1$, diamagnetic. ✓
- $\text{He}_2$: $(\sigma 1s)^2(\sigma^*1s)^2$, BO $= 0$ ⇒ **doesn't exist**. Same logic kills $\text{Be}_2$.
- $\text{N}_2$: BO $= 3$, diamagnetic, one of the strongest diatomic bonds ($946\ \text{kJ mol}^{-1}$).
- $\text{O}_2$: BO $= 2$, with **two unpaired electrons** in $\pi^*2p_x, \pi^*2p_y$ ⇒ **paramagnetic** — MO theory's triumph, since Lewis and VB both wrongly predict it diamagnetic.

Isoelectronic species share bond order: $\text{N}_2$, $\text{CO}$, $\text{NO}^+$ all have BO $3$; $\text{O}_2^{2-}$ and $\text{F}_2$ both BO $1$. For the $\text{O}_2$ family the trend $\text{O}_2^+ (2.5) > \text{O}_2 (2) > \text{O}_2^- (1.5) > \text{O}_2^{2-} (1)$ ranks bond strength and bond length.

### Hydrogen bonding: the weak bond that runs your life

When H is covalently bonded to a small, very electronegative atom (**F, O, or N**), H becomes strongly $\delta^+$ and is attracted to a lone pair on F/O/N of *another* molecule: $\text{X}^{\delta-}\!\!-\!\text{H}^{\delta+}\cdots\text{X}^{\delta-}$. This **hydrogen bond** (a few percent of a covalent bond's strength) is why:

- water is liquid (not gas) at room temperature, ice floats, and HF boils high;
- DNA strands pair and proteins fold (forward to [[chem-30-biomolecules]]).

Two flavours:
- **Intermolecular** — between separate molecules (water, alcohols, HF). Raises boiling point.
- **Intramolecular** — within one molecule (e.g. *o*-nitrophenol), which *lowers* boiling point relative to the *para* isomer because the H is "used up" internally.

That's the full toolkit: four lenses, each sharper than the last, plus the weak-bond glue that shapes the molecular world.

## Worked examples

**Example 1 — Shape & hybridisation of $\text{ClF}_3$.**

Central Cl: $V = 7$, three F atoms ($M = 3$), neutral. Steric/hybrid number:
$$H = \tfrac{1}{2}(7 + 3) = 5 \ \Rightarrow\ sp^3d.$$
So 3 bond pairs + 2 lone pairs → $\text{AB}_3\text{E}_2$. In a trigonal bipyramid both lone pairs take **equatorial** slots (fewest $90^\circ$ repulsions), leaving the three F at the two axial positions and one equatorial → **T-shaped**, with F–Cl–F angles bent slightly below $90^\circ$.

**Example 2 — Dipole reasoning, $\text{CO}_2$ vs $\text{H}_2\text{O}$.**

Both are triatomic $\text{AB}_2$. $\text{CO}_2$: C is $sp$ hybridised (steric number 2, no lone pairs on C) ⇒ **linear**; the two equal C=O bond dipoles point exactly opposite ⇒ vector sum $\mu = 0$ (nonpolar). $\text{H}_2\text{O}$: O is $sp^3$ with **two lone pairs** (steric number 4) ⇒ **bent** at $104.5^\circ$; the two O–H dipoles add to a net $\mu = 1.85$ D (polar). Shape — set by lone pairs — decides polarity.

**Example 3 — MO analysis of the $\text{O}_2$ family.**

$\text{O}_2$ has 16 electrons. Filling the heavy-element order:
$$\text{O}_2: \ KK\,(\sigma 2s)^2(\sigma^*2s)^2(\sigma 2p_z)^2(\pi 2p_x)^2(\pi 2p_y)^2(\pi^*2p_x)^1(\pi^*2p_y)^1$$
$N_b = 10,\ N_a = 6 \Rightarrow \text{BO} = \tfrac{1}{2}(10-6) = 2$; two unpaired $\pi^*$ electrons ⇒ **paramagnetic**.

- $\text{O}_2^+$ (remove one $\pi^*$ electron): BO $= \tfrac{1}{2}(10-5) = 2.5$, still paramagnetic (1 unpaired).
- $\text{O}_2^-$ (add one): BO $= \tfrac{1}{2}(10-7) = 1.5$, paramagnetic.
- $\text{O}_2^{2-}$ (add two): BO $= \tfrac{1}{2}(10-8) = 1$, diamagnetic.

Bond strength/order: $\text{O}_2^+ > \text{O}_2 > \text{O}_2^- > \text{O}_2^{2-}$; bond length is the reverse. (Removing an *antibonding* electron *strengthens* the bond — a favourite JEE twist.)

**Example 4 — Resonance and formal charge in $\text{NO}_3^-$.**

Total valence electrons: $5 + 3\times 6 + 1 = 24$. N is central, $sp^2$ (steric number 3, no lone pair on N) ⇒ **trigonal planar**, $120^\circ$. One canonical form has one N=O double bond and two N–O single bonds; in it the double-bonded O has FC $= 6 - 4 - \tfrac12(4) = 0$, each single-bonded O has FC $= 6 - 6 - \tfrac12(2) = -1$, and N has FC $= 5 - 0 - \tfrac12(8) = +1$. By **resonance** among the three equivalent forms, all three N–O bonds are identical with bond order $\tfrac{4}{3} \approx 1.33$ and length between single and double — exactly what experiment shows.

## Common traps

- **Counting electron geometry vs molecular shape.** $\text{H}_2\text{O}$ is *tetrahedral* in electron geometry but *bent* in molecular shape. Name the shape from atoms only; use lone pairs to bend angles.
- **Forgetting lone pairs prefer equatorial** in trigonal bipyramidal — this is what makes $\text{SF}_4$ a see-saw and $\text{ClF}_3$ T-shaped, not the "obvious" symmetric guesses.
- **$\text{NH}_3$ vs $\text{NF}_3$ dipole.** More electronegative F does *not* mean bigger $\mu$. The lone-pair dipole's *direction* (with vs against the bond resultant) is what wins. $\mu(\text{NH}_3) > \mu(\text{NF}_3)$.
- **Removing an electron always weakens a bond? No.** If it comes from an *antibonding* MO ($\text{O}_2 \to \text{O}_2^+$), bond order *rises* and the bond gets stronger and shorter.
- **MO energy order is element-dependent.** $\sigma 2p_z$ is *below* the $\pi$ pair for $\text{O}_2,\text{F}_2,\text{Ne}_2$, but *above* it for $\text{B}_2,\text{C}_2,\text{N}_2$. Use the wrong order and you'll mispredict $\text{B}_2$'s paramagnetism.
- **Canonical forms are not real isomers.** No flickering, no equilibrium, no separate existence — the molecule is one fixed hybrid.
- **Ionic stability ≠ "octet achieved."** It's lattice enthalpy that decides; the gas-phase ion-formation step can even be endothermic.
- **Multiple bonds count once in VSEPR.** A C=O double bond is *one* "electron domain," not two, when you count steric number.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — What is the hybridisation, electron geometry, and molecular shape of $\text{SF}_4$, and why is its bond angle distorted?</summary>

Central S: $H = \tfrac12(6 + 4) = 5 \Rightarrow sp^3d$, trigonal-bipyramidal electron geometry. With 4 bond pairs + 1 lone pair ($\text{AB}_4\text{E}$) and the lone pair in an **equatorial** slot (fewer $90^\circ$ repulsions), the shape is **see-saw**. The fat equatorial lone pair pushes the bonds, so angles drop below the ideal $120^\circ$/$90^\circ$ — lp–bp repulsion exceeds bp–bp.

</details>

<details class="check"><summary>Checkpoint 2 — Using MO theory, is $\text{N}_2^+$ more or less stable than $\text{N}_2$, and is it para- or diamagnetic?</summary>

$\text{N}_2$ has BO $3$ (14 electrons). $\text{N}_2^+$ loses one electron from the highest filled MO ($\sigma 2p_z$, a *bonding* orbital, in the light-element order), giving BO $= \tfrac12(9-4) = 2.5$ — **less stable / longer bond** than $\text{N}_2$ — and one unpaired electron ⇒ **paramagnetic**. (Contrast with $\text{O}_2^+$, where the electron leaves an *antibonding* MO and the bond gets stronger.)

</details>

<details class="check"><summary>Checkpoint 3 — Why does $\text{CO}_2$ have zero dipole moment but $\text{SO}_2$ does not, given both are $\text{AB}_2$ triatomics?</summary>

$\text{CO}_2$: C is $sp$ with no lone pair → **linear**, so the two equal bond dipoles cancel ($\mu = 0$). $\text{SO}_2$: S is $sp^2$ with **one lone pair** → **bent** ($\approx 119^\circ$), so the two bond dipoles don't cancel and add to a nonzero $\mu$. The presence of a lone pair on the central atom bends the molecule and makes it polar.

</details>

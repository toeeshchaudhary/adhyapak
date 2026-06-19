# s-Block Elements

> Drop a pea-sized piece of sodium into water and it skates across the surface, hissing, melting into a silver ball, sometimes bursting into a yellow flame — and that *one* reaction encodes the personality of the entire s-block: soft, light, wildly reactive metals that would rather be ions than atoms.

**Prerequisites:** [[chem-14-periodicity]]

## The big idea

The **s-block** is the two leftmost columns of the periodic table: **Group 1** (the **alkali metals** — Li, Na, K, Rb, Cs, Fr) and **Group 2** (the **alkaline earth metals** — Be, Mg, Ca, Sr, Ba, Ra). They are called the s-block because their outermost electron enters an **s-orbital**: Group 1 ends in $ns^1$, Group 2 in $ns^2$.

That single fact — *one or two loosely-held electrons sitting outside a noble-gas core* — explains almost everything that follows. These electrons are far from the nucleus and poorly shielded, so they are **easy to remove**. The atoms therefore:

- have **low ionization enthalpies** (the lowest in each period),
- are **strong reducing agents** (they hand electrons away eagerly),
- form **+1 (Group 1) or +2 (Group 2) ions** with noble-gas configurations,
- are **electropositive and metallic**, bonding mostly **ionically**.

Everything in this chapter is a consequence of "how badly does this atom want to lose its outer s-electrons, and how big is the ion left behind?" Master that and you don't need to memorize a hundred unrelated facts — you can *derive* the trends. All the periodic reasoning you built in [[chem-14-periodicity]] is the engine here.

## Build-up

### Electronic configuration — the source code

| Group 1 | config | Group 2 | config |
|---|---|---|---|
| Li | $[\text{He}]\,2s^1$ | Be | $[\text{He}]\,2s^2$ |
| Na | $[\text{Ne}]\,3s^1$ | Mg | $[\text{Ne}]\,3s^2$ |
| K  | $[\text{Ar}]\,4s^1$ | Ca | $[\text{Ar}]\,4s^2$ |
| Rb | $[\text{Kr}]\,5s^1$ | Sr | $[\text{Kr}]\,5s^2$ |
| Cs | $[\text{Xe}]\,6s^1$ | Ba | $[\text{Xe}]\,6s^2$ |

Group 1 loses one electron to reach the previous noble gas: $\text{M} \to \text{M}^+ + e^-$. Group 2 loses two: $\text{M} \to \text{M}^{2+} + 2e^-$. The resulting cations are small, hard spheres with no leftover valence electrons.

### Atomic and ionic size — biggest atoms in their period

Down a group a new shell is added each step, so **size increases down the group**: $\text{Li} < \text{Na} < \text{K} < \text{Rb} < \text{Cs}$. The alkali metals are the **largest atoms** in their respective periods (only one weakly-pulled outer electron, maximally shielded). Group 2 atoms are *smaller* than their Group 1 neighbours because the extra proton pulls the same shell in harder.

The cations are much smaller than the parent atoms (a whole shell vanishes), and $\text{M}^{2+}$ is smaller than the **isoelectronic** $\text{M}^+$ from the next group ($\text{Na}^+ > \text{Mg}^{2+}$, both like Ne) because of higher nuclear charge. *Isoelectronic* just means "same number of electrons" — here both ions have the 10 electrons of neon, so the one with more protons ($\text{Mg}^{2+}$) pulls that identical electron cloud in tighter and ends up smaller.

### Ionization enthalpy — the lowest around

It takes the least energy in each period to pluck an electron off an alkali metal:

$$\text{IE}_1: \quad \text{Li} > \text{Na} > \text{K} > \text{Rb} > \text{Cs}$$

decreasing down the group as the outer electron gets farther out. Group 2 has **higher** $\text{IE}_1$ than Group 1 (bigger nuclear charge, smaller atom) but a **much larger jump to $\text{IE}_2$** for Group 1: removing a *second* electron from $\text{M}^+$ means breaking the noble-gas core, which is brutally costly — this is *why Group 1 is rigidly +1*. For Group 2, $\text{IE}_2$ is still attainable, so they go +2; the **third** ionization breaks the core and is never reached chemically.

### Hydration enthalpy — why small ions love water

A cation in water is surrounded by water molecules (their $\text{O}$ atoms pointing at the $+$ charge). The energy released is the **hydration enthalpy**, and it scales with charge density $\propto \dfrac{q}{r}$. Smaller ions hydrate more strongly:

$$\text{Li}^+ > \text{Na}^+ > \text{K}^+ > \text{Rb}^+ > \text{Cs}^+$$

So $\text{Li}^+$, though the smallest *bare* ion, is the **largest when hydrated** and the **least mobile** in solution. Charge density also explains lattice energies, solubilities and thermal stabilities below.

### Electrode potential and reducing power — the lithium surprise

In the gas phase, Cs loses its electron most easily, so you'd expect Cs to be the strongest reducing agent. But **in water**, $\text{Li}$ has the **most negative standard electrode potential** $E^\circ \approx -3.04\ \text{V}$ — making it the **strongest reducing agent in aqueous solution**. The reason is a three-step (Born–Haber) cycle:

$$\text{M(s)} \xrightarrow{\Delta_{sub}H} \text{M(g)} \xrightarrow{\text{IE}} \text{M}^+(g) \xrightarrow{\Delta_{hyd}H} \text{M}^+(aq)$$

Lithium's enormous hydration enthalpy (tiny ion) over-compensates its higher ionization energy, dragging $E^\circ$ to the most negative value. Memorize the lesson: **gas-phase reducing power follows IE; aqueous reducing power is dominated by hydration.** This Born–Haber bookkeeping is straight [[chem-05-thermodynamics]] applied to electrode potentials of [[chem-09-electrochemistry]].

### Flame colours and photoelectric effect — loose electrons, bright light

Because the outer electron is so loosely bound, even a Bunsen flame can excite it; relaxation emits visible light:

| Li | Na | K | Rb | Cs | Ca | Sr | Ba |
|---|---|---|---|---|---|---|---|---|
| crimson red | golden yellow | lilac/violet | red-violet | blue | brick red | crimson | apple green |

Be and Mg show **no flame colour** — their electrons are too tightly held for a flame to excite. For the same reason Cs and K (lowest IE) show the **photoelectric effect** readily and are used in photocells; this is the chemistry side of [[phy-25-dual-nature]].

### Reactivity towards air, water, dihydrogen, halogens, acids

The whole block is a reactivity ladder that **increases down each group** (lower IE = easier to oxidize).

**With air / oxygen** — different metals favour different oxides, and *this is a favourite JEE distinction*:

$$4\text{Li} + \text{O}_2 \to 2\text{Li}_2\text{O} \quad(\text{normal oxide only})$$
$$2\text{Na} + \text{O}_2 \to \text{Na}_2\text{O}_2 \quad(\text{peroxide, } \text{O}_2^{2-})$$
$$\text{K} + \text{O}_2 \to \text{KO}_2 \quad(\text{superoxide, } \text{O}_2^{-})$$

So **Li → oxide, Na → peroxide, K/Rb/Cs → superoxide.** The big, low-charge-density cations (K$^+$, Rb$^+$, Cs$^+$) can stabilize the big, fragile $\text{O}_2^-$ anion. $\text{KO}_2$ is used in breathing masks/submarines: $4\text{KO}_2 + 2\text{CO}_2 \to 2\text{K}_2\text{CO}_3 + 3\text{O}_2$.

**With water** — vigorous, giving the hydroxide and $\text{H}_2$:

$$2\text{M} + 2\text{H}_2\text{O} \to 2\text{MOH} + \text{H}_2\uparrow$$

Group 1 is violent (Li slow, Na fast, K bursts into flame). Group 2 is gentler: Be doesn't react, Mg reacts only with hot water/steam, Ca/Sr/Ba react readily.

**With dihydrogen** — form ionic (saline) hydrides $\text{M}^+\text{H}^-$ and $\text{M}^{2+}(\text{H}^-)_2$; e.g. $2\text{Na} + \text{H}_2 \to 2\text{NaH}$. (BeH$_2$ and MgH$_2$ are covalent/polymeric — anomaly alert.) These hydrides are strong reducing/basic agents and link to [[chem-15-hydrogen]].

**With halogens** — form ionic halides $\text{MX}$, $\text{MX}_2$ directly: $2\text{Na} + \text{Cl}_2 \to 2\text{NaCl}$.

**With acids** — being far below H in the activity series, they displace $\text{H}_2$ explosively: $\text{M} + \text{HCl} \to \text{MCl} + \tfrac12\text{H}_2$. (Redox bookkeeping from [[chem-08-redox]].)

### Solutions in liquid ammonia — the blue electron

Alkali (and heavier alkaline earth) metals **dissolve in liquid ammonia** without reacting, giving a striking **deep blue** solution:

$$\text{M} + (x+y)\text{NH}_3 \to \text{M}^+(\text{NH}_3)_x + e^-(\text{NH}_3)_y$$

The blue colour and paramagnetism come from **ammoniated (solvated) electrons**. These solutions are powerful reducing agents. Concentrated solutions become **bronze-coloured** and conduct like metals (electron pairing). On standing, the slow reaction $\text{M} + \text{NH}_3 \to \text{MNH}_2 + \tfrac12\text{H}_2$ (amide) bleaches the colour.

### General characteristics of the compounds

**Oxides & hydroxides — basicity rises down the group.** All s-block oxides/hydroxides are basic; basicity and solubility **increase down the group** (lattice energy falls faster than hydration energy). $\text{LiOH}$ is a moderately strong base; $\text{CsOH}$ is among the strongest. **BeO and Be(OH)₂ are amphoteric** (dissolve in both acid and alkali) — anomaly. Group 2 hydroxide solubility increases down: $\text{Be(OH)}_2$ and $\text{Mg(OH)}_2$ sparingly soluble, $\text{Ba(OH)}_2$ fairly soluble.

**Solubility trends (Group 2) — opposite for sulphates and hydroxides.**
- **Hydroxides:** solubility **increases** down (Be→Ba). With the small $\text{OH}^-$ anion, lattice energy falls faster down the group than cation hydration energy, so the salts get more soluble.
- **Sulphates:** solubility **decreases** down ($\text{BeSO}_4, \text{MgSO}_4$ soluble; $\text{BaSO}_4$ insoluble). With a *large* anion like $\text{SO}_4^{2-}$, hydration energy of the cation falls faster down the group than lattice energy, so big cations make insoluble salts. ($\text{BaSO}_4$ insolubility is why it's a barium-meal X-ray contrast agent.)

**Thermal stability of carbonates / nitrates.**
- **Group 1 carbonates** are very stable (don't decompose on heating, except $\text{Li}_2\text{CO}_3$). **Group 2 carbonates** decompose on heating, stability **increasing down** ($\text{BeCO}_3 < \text{MgCO}_3 < \dots < \text{BaCO}_3$): big, low-charge-density cations don't polarize/distort the carbonate, so it survives heat (Fajans/polarization logic). ("Polarize" here means a small, concentrated $+$ charge tugging on a nearby anion's electron cloud, stretching and weakening its bonds — a tiny $\text{Mg}^{2+}$ does this hard, a big $\text{Ba}^{2+}$ barely at all.)
- **Nitrates:** Group 1 nitrates (except Li) give nitrite + $\text{O}_2$: $2\text{NaNO}_3 \to 2\text{NaNO}_2 + \text{O}_2$. $\text{LiNO}_3$ and **all Group 2 nitrates** give the **oxide** + $\text{NO}_2 + \text{O}_2$: $2\text{Ca(NO}_3)_2 \to 2\text{CaO} + 4\text{NO}_2 + \text{O}_2$.

**Halides & salts of oxoacids.** Halides are ionic, high-melting, water-soluble (LiCl, BeCl₂ more covalent — anomaly). Lithium and Group 2 salts of large anions show extra covalent character (polarizing power); much of this is the **Fajans' rules** logic from [[chem-04-bonding]].

### Anomalous behaviour of lithium and beryllium — the "first-element" rule

The first member of each group differs from the rest because it is **very small, has high charge density, high polarizing power, and no available d-orbitals.** Memorize the headline differences:

**Lithium (vs Na, K…):**
- Hardest, highest m.p./b.p. in Group 1; least reactive (most covalent character).
- Forms **only the normal oxide** $\text{Li}_2\text{O}$ (not peroxide/superoxide).
- $\text{LiNO}_3$ → oxide; $\text{Li}_2\text{CO}_3$, LiOH, LiF unstable/sparingly soluble (unlike Na salts).
- $\text{Li}_3\text{N}$ — the **only** alkali metal that reacts directly with $\text{N}_2$ to form a nitride.
- $\text{LiHCO}_3$ exists only in solution (no solid bicarbonate).
- $\text{LiCl}\cdot 2\text{H}_2\text{O}$ is deliquescent/covalent; LiCl is soluble in organic solvents.

**Beryllium (vs Mg, Ca…):**
- Doesn't react with water; **amphoteric** oxide/hydroxide.
- Forms **covalent**, polymeric, electron-deficient compounds; **$\text{BeCl}_2$ is covalent**, a chloro-bridged polymer in solid state, Lewis acid, fumes in moist air.
- Coordination number limited to **4** (no d-orbitals); Be forms many complexes.
- Doesn't show a flame colour; $\text{Be}^{2+}$ salts hydrolyse.

### Diagonal relationship — friends across the diagonal

Because moving down increases size and moving right decreases it, the first element of a group resembles the **second element of the next group** (diagonally down-right), where the two effects cancel to give similar charge density:

$$\text{Li} \leftrightarrow \text{Mg}, \qquad \text{Be} \leftrightarrow \text{Al}$$

- **Li–Mg:** both form nitrides ($\text{Li}_3\text{N}, \text{Mg}_3\text{N}_2$); carbonates decompose to oxides; nitrates give oxides; LiCl·, MgCl₂ deliquescent; both form normal oxides only.
- **Be–Al:** both amphoteric; both have covalent, polymeric chlorides that are Lewis acids; both passivated by conc. $\text{HNO}_3$; both dissolve in NaOH releasing $\text{H}_2$. ($\text{Be} \to \text{Na}_2\text{BeO}_2$, $\text{Al} \to \text{NaAlO}_2$.)

### Important sodium compounds

**Sodium chloride (NaCl), common salt.** From sea water/brine; the feedstock for almost every other Na compound and for chlor-alkali industry.

**Sodium hydroxide (NaOH), caustic soda.** Made by the **chlor-alkali (Castner–Kellner) electrolysis** of brine:
$$\text{NaCl} \to \text{Na}^+ + \text{Cl}^- ;\quad \text{at cathode } 2\text{H}_2\text{O} + 2e^- \to \text{H}_2 + 2\text{OH}^-,\ \text{at anode } 2\text{Cl}^- \to \text{Cl}_2 + 2e^-$$
A strong base used to make soap, paper, rayon; deliquescent.

**Sodium carbonate (Na₂CO₃·10H₂O), washing soda.** Made by the **Solvay (ammonia-soda) process**:
$$\text{NH}_3 + \text{CO}_2 + \text{H}_2\text{O} \to \text{NH}_4\text{HCO}_3$$
$$\text{NH}_4\text{HCO}_3 + \text{NaCl} \to \text{NaHCO}_3\downarrow + \text{NH}_4\text{Cl}$$
$$2\text{NaHCO}_3 \xrightarrow{\Delta} \text{Na}_2\text{CO}_3 + \text{H}_2\text{O} + \text{CO}_2$$
$\text{NH}_3$ is recovered: $2\text{NH}_4\text{Cl} + \text{Ca(OH)}_2 \to 2\text{NH}_3 + \text{CaCl}_2 + 2\text{H}_2\text{O}$. **Note: Solvay cannot make $\text{K}_2\text{CO}_3$** because $\text{KHCO}_3$ is too soluble to precipitate. Used in water softening, glass, detergents.

**Sodium hydrogencarbonate (NaHCO₃), baking soda.** From saturating $\text{Na}_2\text{CO}_3$ solution with $\text{CO}_2$. A mild antacid; baking agent (releases $\text{CO}_2$ on heating: $2\text{NaHCO}_3 \to \text{Na}_2\text{CO}_3 + \text{H}_2\text{O} + \text{CO}_2$).

### Important calcium compounds

**Calcium oxide (CaO), quicklime.** $\text{CaCO}_3 \xrightarrow{\sim1070\,\text{K}} \text{CaO} + \text{CO}_2$. Basic oxide; reacts violently with water.

**Calcium hydroxide, Ca(OH)₂, slaked lime.** $\text{CaO} + \text{H}_2\text{O} \to \text{Ca(OH)}_2$ (slaking). Its suspension is **milk of lime**; the clear solution is **limewater**, which turns milky with $\text{CO}_2$: $\text{Ca(OH)}_2 + \text{CO}_2 \to \text{CaCO}_3\downarrow + \text{H}_2\text{O}$ (the classic $\text{CO}_2$ test), clearing again with excess $\text{CO}_2$ as $\text{Ca(HCO}_3)_2$.

**Calcium carbonate, CaCO₃ (limestone, marble, chalk).** $\text{CaCO}_3 + 2\text{HCl} \to \text{CaCl}_2 + \text{H}_2\text{O} + \text{CO}_2$; used in cement, antacids, toothpaste.

**Calcium sulphate, CaSO₄·2H₂O (gypsum) and Plaster of Paris.** Heating gypsum to ~393 K gives **Plaster of Paris**:
$$2(\text{CaSO}_4\cdot 2\text{H}_2\text{O}) \xrightarrow{393\,\text{K}} 2(\text{CaSO}_4)\cdot \text{H}_2\text{O} + 3\text{H}_2\text{O}$$
i.e. $\text{CaSO}_4\cdot\tfrac12\text{H}_2\text{O}$ (hemihydrate). Mixed with water it *sets hard* by reforming gypsum — used for plaster casts, moulds. Above ~473 K it loses all water to **anhydrous (dead-burnt) plaster**.

### Uses of the elements themselves

The syllabus asks not just for the compounds but for what the **bare metals** are good for — and each use traces straight back to the personality we built up (easy electron loss, low density, strong reduction).

- **Lithium:** the lightest metal — used in **rechargeable Li-ion batteries** (its very negative $E^\circ$ gives a high cell voltage), in light, strong **Al/Mg alloys** for aircraft, and $\text{Li}$ greases.
- **Sodium:** liquid Na (and Na–K alloy) is a **coolant** in fast-breeder nuclear reactors (it conducts heat well and stays liquid over a wide range); used in **sodium-vapour street lamps** (the golden flame-colour line), and as a powerful **reducing agent** in extracting metals like Ti.
- **Potassium / Caesium:** lowest ionization enthalpies, so their electrons escape under light — Cs and K are the **photo-sensitive cathodes** in photocells (the photoelectric link to [[phy-25-dual-nature]]).
- **Magnesium:** burns with a brilliant white light → **flash photography, fireworks, flares**; light **Mg alloys** in aircraft; a sacrificial anode in **cathodic protection** against rust.
- **Calcium:** a **reducing/deoxidizing agent** in metallurgy (removes O and S from molten metals) and to make Ca alloys.
- **Beryllium:** Be–Cu alloys are hard, non-sparking, and springy — used for **spark-proof tools** and aerospace parts; Be windows are transparent to X-rays.

The recurring theme: low density and strong reducing power make these metals **structural lightweights and electron-donors**, while the loosely-held outer electron makes the lightest ones **good at emitting light**.

### Biological importance (in brief)

$\text{Na}^+/\text{K}^+$ run nerve signals and the **sodium–potassium pump** (Na$^+$ outside, K$^+$ inside cells). $\text{Mg}^{2+}$ is the central ion of **chlorophyll** and a cofactor for many enzymes (ATP). $\text{Ca}^{2+}$ builds **bones and teeth** (as hydroxyapatite/phosphate), and triggers muscle contraction and blood clotting.

## Worked examples

**Example 1 — Why is lithium the strongest reducing agent in water?**
Reducing power in aqueous solution is measured by the standard electrode potential $E^\circ(\text{M}^+/\text{M})$, fixed by the Born–Haber cycle
$$\Delta H \approx \Delta_{sub}H + \text{IE} - \Delta_{hyd}H.$$
Although $\text{Li}$ has the highest IE in Group 1, $\text{Li}^+$ is the smallest cation and so has by far the largest (most exothermic) $\Delta_{hyd}H$. This hydration term over-rides the IE term, pushing $E^\circ(\text{Li}^+/\text{Li})$ to $-3.04\ \text{V}$, the most negative in the group. Hence **Li is the strongest reducing agent in solution**, even though Cs is in the gas phase.

**Example 2 — Oxide products with $\text{O}_2$.**
*Which of Li, Na, K forms a superoxide on burning in excess oxygen, and why?* **Potassium.** Forming $\text{KO}_2$ requires stabilizing the large, weakly-held $\text{O}_2^-$ anion. By the lattice-energy/charge-density argument, only a large cation with low charge density (K$^+$, Rb$^+$, Cs$^+$) can do this. The tiny Li$^+$ stabilizes only the small $\text{O}^{2-}$ (normal oxide $\text{Li}_2\text{O}$); intermediate Na$^+$ gives the peroxide $\text{Na}_2\text{O}_2$.

**Example 3 — Thermal decomposition.**
*Write the products of heating (a) $\text{NaNO}_3$, (b) $\text{LiNO}_3$, (c) $\text{Ca(NO}_3)_2$.*
(a) Group 1 (except Li): nitrate → nitrite + $\text{O}_2$: $\;2\text{NaNO}_3 \to 2\text{NaNO}_2 + \text{O}_2$.
(b) Lithium behaves like Group 2 (diagonal/anomaly): nitrate → **oxide** + $\text{NO}_2 + \text{O}_2$: $\;4\text{LiNO}_3 \to 2\text{Li}_2\text{O} + 4\text{NO}_2 + \text{O}_2$.
(c) Group 2: $\;2\text{Ca(NO}_3)_2 \to 2\text{CaO} + 4\text{NO}_2 + \text{O}_2$.

**Example 4 — Solvay process stoichiometry & a trap.**
*In the Solvay process, $1.0\ \text{kg}$ of $\text{NaCl}$ is fully converted via $\text{NaHCO}_3$ to $\text{Na}_2\text{CO}_3$. What mass of $\text{Na}_2\text{CO}_3$ forms? Could the same process make $\text{K}_2\text{CO}_3$?*
Moles $\text{NaCl} = 1000/58.5 = 17.1\ \text{mol}$. Two $\text{NaCl}$ → two $\text{NaHCO}_3$ → one $\text{Na}_2\text{CO}_3$, so $\text{mol Na}_2\text{CO}_3 = 17.1/2 = 8.55\ \text{mol}$. Mass $= 8.55 \times 106 \approx 906\ \text{g} \approx 0.91\ \text{kg}$. (Mole-bridge from [[chem-01-mole-concept]].) **No** — Solvay fails for potassium because $\text{KHCO}_3$ is too soluble to precipitate out, so the intermediate never separates.

## Common traps

- **Gas-phase vs aqueous reducing power.** Cs is the best gas-phase reducer (lowest IE), but **Li** is the strongest in aqueous solution (hydration enthalpy wins). Don't conflate them.
- **Oxide products.** Li → normal oxide, Na → peroxide ($\text{O}_2^{2-}$), K/Rb/Cs → superoxide ($\text{O}_2^-$). Get the anion charges right: peroxide $-1$ per O, superoxide $-\tfrac12$ per O.
- **Solubility direction flips by anion.** Group 2 **hydroxides** get *more* soluble down the group, but **sulphates** get *less* soluble ($\text{BaSO}_4$ insoluble). Different anion size → different dominant term.
- **Lithium and beryllium are exceptions, not the rule.** $\text{Li}_2\text{CO}_3$/$\text{LiNO}_3$ decompose to oxides; $\text{LiF}$, $\text{Li}_2\text{CO}_3$ are sparingly soluble; BeCl₂ and BeO are covalent/amphoteric. State the anomaly explicitly when a question singles out the first element.
- **Solvay only makes sodium carbonate.** It cannot produce $\text{K}_2\text{CO}_3$ (soluble $\text{KHCO}_3$).
- **Be and Mg show no flame colour;** writing "Mg = brick red" is wrong (that's **Ca**). Memorize: Li crimson, Na golden-yellow, K lilac, Ca brick-red, Sr crimson, Ba apple-green.
- **$\text{Li}_2\text{O}$ vs Na₂O₂.** Only Li reacts directly with $\text{N}_2$ to give $\text{Li}_3\text{N}$ — a uniquely lithium (Li–Mg diagonal) feature.
- **Plaster of Paris formula** is the **hemihydrate** $\text{CaSO}_4\cdot\tfrac12\text{H}_2\text{O}$, not the dihydrate (that's gypsum). It *sets* by *taking up* water back to gypsum.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — Arrange $\text{Li}^+, \text{Na}^+, \text{K}^+, \text{Cs}^+$ in order of (a) bare ionic radius and (b) hydrated radius.</summary>

(a) Bare radius increases down the group: $\text{Li}^+ < \text{Na}^+ < \text{K}^+ < \text{Cs}^+$.
(b) Hydrated radius is the **reverse**: $\text{Li}^+ > \text{Na}^+ > \text{K}^+ > \text{Cs}^+$. The smallest bare ion ($\text{Li}^+$) has the highest charge density, so it grabs the most water and ends up the *largest* (and least mobile) hydrated ion.

</details>

<details class="check"><summary>Checkpoint 2 — A Group 2 metal M dissolves in NaOH liberating $\text{H}_2$, has an amphoteric oxide, and a covalent chloride. Identify M and name its diagonal partner.</summary>

$\text{M} = \text{Be}$ (beryllium). It is the anomalous first member of Group 2: amphoteric $\text{BeO}/\text{Be(OH)}_2$, covalent polymeric $\text{BeCl}_2$, and reacts with NaOH to give $\text{Na}_2\text{BeO}_2 + \text{H}_2$. Its **diagonal relationship** partner is **aluminium (Al)** — also amphoteric, covalent chloride, passivated by conc. $\text{HNO}_3$.

</details>

<details class="check"><summary>Checkpoint 3 — Why does $\text{BaCO}_3$ require a much higher temperature to decompose than $\text{MgCO}_3$?</summary>

Decomposition removes $\text{CO}_2$ from the carbonate. The small, high-charge-density $\text{Mg}^{2+}$ strongly polarizes (distorts) the carbonate ion, weakening a C–O bond and easing $\text{CO}_2$ loss. The large, low-charge-density $\text{Ba}^{2+}$ barely polarizes $\text{CO}_3^{2-}$, so the carbonate is stable and needs far more heat. Thermal stability therefore **increases down** Group 2: $\text{MgCO}_3 < \text{CaCO}_3 < \dots < \text{BaCO}_3$.

</details>

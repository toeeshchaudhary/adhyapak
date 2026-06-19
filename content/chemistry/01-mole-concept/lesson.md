# Some Basic Concepts (Mole Concept)

> An atom weighs about $10^{-23}$ grams — far too little for any balance to feel. Yet chemistry happens one atom at a time. The **mole** is the trick that closes this gap: it lets you *count* particles by *weighing* grams, turning the invisible atomic world into something you can scoop, pour, and titrate. Master this chapter and half of physical chemistry becomes bookkeeping.

**Prerequisites:** [[found-01-arithmetic]], [[found-03-ratio-percent]]

## The big idea

A chemical reaction is a story about *numbers of particles*. When hydrogen burns, **two** $\text{H}_2$ molecules grab **one** $\text{O}_2$ molecule to make **two** $\text{H}_2\text{O}$ molecules — the equation $2\text{H}_2 + \text{O}_2 \to 2\text{H}_2\text{O}$ is a *counting* statement.

But you cannot count atoms one by one; there are far too many. A teaspoon of water holds roughly $10^{23}$ molecules. So chemists do something clever: they bundle particles into a fixed-size pack — the **mole** — chosen so that the *mass* of one pack, in grams, equals the particle's mass in atomic units. Carbon atoms weigh $12\,\text{u}$ each; one mole of them weighs $12\,\text{g}$. **One number you weigh on a balance instantly tells you how many particles you hold.**

That bridge — *grams you can measure* $\leftrightarrow$ *particles that react* — is the entire point of the mole. Everything below is built on it.

## Build-up

### Matter, atoms, molecules

All matter is made of **atoms**. Atoms of the same kind form an **element** (e.g. all-carbon graphite). Atoms of different kinds bonded in fixed ratios form a **compound** (e.g. $\text{H}_2\text{O}$, always 2 H to 1 O). A group of bonded atoms travelling as a unit is a **molecule** ($\text{O}_2$, $\text{CO}_2$). Ionic solids like $\text{NaCl}$ have no discrete molecule, so we speak of a **formula unit** instead. (For more on how these arrange into solids, liquids and gases, see [[chem-02-states-of-matter]].)

### Laws of chemical combination

Before atoms were proven, chemists noticed mass behaves with iron regularity:

- **Conservation of mass** (Lavoisier): in a reaction, total mass in = total mass out. Nothing is created or destroyed.
- **Definite proportions** (Proust): a given compound *always* has the same elements in the same mass ratio. Water is *always* $\approx 8:1$ oxygen to hydrogen by mass.
- **Multiple proportions** (Dalton): when two elements form more than one compound, the masses of one that combine with a fixed mass of the other are in small whole-number ratios. ($\text{CO}$ vs $\text{CO}_2$: oxygen masses per gram of carbon are in $1:2$.)
- **Gay-Lussac's law of gaseous volumes**: gases combine in simple whole-number volume ratios.
- **Avogadro's law**: equal volumes of gases (same $T$, $P$) contain equal *numbers* of molecules.

These laws *demand* that matter come in discrete, countable units — they are the experimental seed of the atom and, ultimately, of the mole.

### Dalton's atomic theory

In 1808 **John Dalton** turned those experimental laws into a single picture: matter is built from tiny indivisible particles called **atoms**. His theory makes a few sharp claims:

- Matter is made of indivisible atoms.
- All atoms of a given element are identical in mass and properties; atoms of different elements differ.
- Compounds form when atoms of different elements combine in fixed, small whole-number ratios.
- In a chemical reaction atoms are only rearranged — never created, destroyed, or changed into other atoms.

Notice how neatly this *explains* the laws above: atoms being unchanged in reactions gives conservation of mass; fixed ratios of atoms give definite and multiple proportions. The theory isn't perfect by modern standards — atoms *are* divisible (into protons, neutrons, electrons), and atoms of one element can differ in mass (those are **isotopes**, which we use next). But as the first quantitative model of the atom, it is the foundation everything in this chapter stands on.

### Atomic and molecular mass

Atoms are weighed relative to a standard: $\tfrac{1}{12}$ of the mass of a carbon-12 atom $= 1$ **atomic mass unit** ($\text{u}$, or dalton). So a carbon-12 atom is exactly $12\,\text{u}$; hydrogen is $\approx 1\,\text{u}$; oxygen $\approx 16\,\text{u}$.

Because elements occur as mixtures of isotopes, the value in the periodic table is the **average atomic mass** — weighted by natural abundance. Chlorine ($75\%$ $^{35}\text{Cl}$, $25\%$ $^{37}\text{Cl}$) averages to

$$0.75\times 35 + 0.25\times 37 = 35.5\,\text{u}.$$

The **molecular mass** of a compound is just the sum of the atomic masses of its atoms. Water: $2(1.0) + 16.0 = 18.0\,\text{u}$. For ionic compounds we call the same sum the **formula mass**: $\text{NaCl} = 23.0 + 35.5 = 58.5\,\text{u}$.

### The mole and Avogadro's number

The **mole** (mol) is the SI unit for *amount of substance*. One mole is defined to contain exactly

$$N_A = 6.022\times 10^{23} \text{ entities.}$$

$N_A$ is **Avogadro's number** (the **Avogadro constant** when carried with units, $6.022\times10^{23}\,\text{mol}^{-1}$). A mole is just a counting word, like "dozen $=12$" or "ream $=500$" — only enormously bigger. One mole of *anything* (atoms, molecules, ions, electrons) is $6.022\times10^{23}$ of them.

The magic is the size was chosen so that **$N_A$ atomic mass units $= 1$ gram.** That is why a particle weighing $M$ atomic units has a mole weighing $M$ grams exactly.

### Molar mass

The **molar mass** is the mass of one mole of a substance, in grams per mole ($\text{g mol}^{-1}$). Numerically it equals the atomic/molecular/formula mass, just with the unit swapped from $\text{u}$ to $\text{g mol}^{-1}$:

$$M(\text{H}_2\text{O}) = 18.0\,\text{g mol}^{-1}, \qquad M(\text{NaCl}) = 58.5\,\text{g mol}^{-1}.$$

### The central conversion: three faces of "moles"

Number of moles $n$ can be found three equivalent ways, depending on what you're given:

$$\boxed{\,n = \frac{\text{mass}}{\text{molar mass}} = \frac{\text{number of particles}}{N_A} = \frac{\text{volume of gas at STP}}{22.4\,\text{L}}\,}$$

The last face uses **molar volume**: by Avogadro's law, one mole of *any* ideal gas occupies the same volume — **$22.4\,\text{L}$ at STP** ($0^\circ\text{C} = 273.15\,\text{K}$, $1\,\text{atm}$). Treat $n$ as the *hub*: convert mass $\to n$, do the chemistry in moles, then $n \to$ whatever you need.

> **Worked micro-example.** How many molecules in $9.0\,\text{g}$ of water?
> $n = 9.0/18.0 = 0.50\,\text{mol}$, so molecules $= 0.50\times 6.022\times10^{23} = 3.01\times10^{23}$.

### Percentage composition

The **mass percent** of an element in a compound tells how much of the total mass it owns:

$$\%\,\text{element} = \frac{\text{mass of that element in 1 mol}}{\text{molar mass}}\times 100.$$

In $\text{H}_2\text{O}$: oxygen is $\tfrac{16.0}{18.0}\times100 = 88.9\%$, hydrogen $11.1\%$. (This is pure [[found-03-ratio-percent]] applied to masses.)

### Empirical vs molecular formula

- **Empirical formula** = the *simplest whole-number ratio* of atoms. 
- **Molecular formula** = the *actual* number of atoms per molecule. It is a whole-number multiple of the empirical formula:

$$\text{molecular formula} = n \times (\text{empirical formula}), \qquad n = \frac{\text{molecular mass}}{\text{empirical formula mass}}.$$

Glucose is $\text{C}_6\text{H}_{12}\text{O}_6$ (molecular) but $\text{CH}_2\text{O}$ (empirical); here $n=6$. Benzene $\text{C}_6\text{H}_6$ has empirical formula $\text{CH}$, $n=6$.

**Deriving an empirical formula** from percentage composition follows a fixed recipe — *percent $\to$ moles $\to$ ratio $\to$ whole numbers*:

> A compound is $40.0\%$ C, $6.7\%$ H, $53.3\%$ O by mass. Take $100\,\text{g}$, so those percentages become grams.
> | Element | mass (g) | $\div$ atomic mass | mol | $\div$ smallest |
> |---|---|---|---|---|
> | C | $40.0$ | $/12.0$ | $3.33$ | $3.33/3.33 = 1$ |
> | H | $6.7$ | $/1.0$ | $6.7$ | $6.7/3.33 = 2$ |
> | O | $53.3$ | $/16.0$ | $3.33$ | $3.33/3.33 = 1$ |
> Ratio $\text{C}:\text{H}:\text{O} = 1:2:1 \Rightarrow$ empirical formula $\text{CH}_2\text{O}$. If told the molar mass is $180\,\text{g mol}^{-1}$: empirical mass $= 30$, so $n = 180/30 = 6$, giving molecular formula $\text{C}_6\text{H}_{12}\text{O}_6$ (glucose).

If a ratio comes out like $1 : 1.5$, **multiply all by a small integer** (here $\times 2 \to 2:3$) rather than rounding.

### Stoichiometry and the limiting reagent

A balanced equation is a recipe in moles. Its coefficients are **mole ratios**:

$$\text{N}_2 + 3\text{H}_2 \to 2\text{NH}_3$$

reads "1 mol $\text{N}_2$ reacts with 3 mol $\text{H}_2$ to give 2 mol $\text{NH}_3$." To solve any stoichiometry problem: convert each given mass to moles, scale through the coefficient ratio, convert back.

When two reactants are mixed in arbitrary amounts, one usually runs out first — the **limiting reagent**. It caps how much product can form; the other is in **excess**. To find it, compute $\dfrac{\text{moles available}}{\text{coefficient}}$ for each reactant; the **smallest** value is the limiting reagent. *Never* just compare raw moles — you must divide by the coefficient first.

### Concentration terms

For solutions (the heavy machinery of [[chem-12-solutions]]), "how concentrated?" has several precise meanings:

- **Molarity** $\;M = \dfrac{\text{moles of solute}}{\text{litres of solution}}$ — unit $\text{mol L}^{-1}$. Convenient but **temperature-dependent** (volume expands when heated).
- **Molality** $\;m = \dfrac{\text{moles of solute}}{\text{kg of solvent}}$ — unit $\text{mol kg}^{-1}$. Uses *mass*, so it is **temperature-independent**.
- **Mole fraction** $\;x_A = \dfrac{n_A}{n_A + n_B + \cdots}$. Dimensionless; all mole fractions sum to $1$.
- **Normality** $\;N = \dfrac{\text{gram-equivalents of solute}}{\text{litres of solution}}$. A "gram-equivalent" is just a mole scaled by how many reactive units the molecule carries — that scaling factor is the **$n$-factor** (number of H$^+$ released per molecule for an acid, or electrons exchanged for a redox species). So $N = M\times n\text{-factor}$: e.g. $\text{H}_2\text{SO}_4$ has $n$-factor $2$, so $1\,\text{M}$ sulfuric acid is $2\,\text{N}$. (Crucial for titrations and [[chem-08-redox]].)
- **Parts per million** $\;\text{ppm} = \dfrac{\text{mass of solute}}{\text{mass of solution}}\times 10^6$ — for trace amounts (pollutants, hardness).

A relation worth memorising: $\;\text{moles of solute} = M\times V_{\text{(L)}}$, the workhorse of every dilution and titration calculation.

## Worked examples

**Example 1 — mass $\leftrightarrow$ particles.** How many oxygen *atoms* are in $4.4\,\text{g}$ of $\text{CO}_2$?

Molar mass $\text{CO}_2 = 12 + 2(16) = 44\,\text{g mol}^{-1}$. Moles of $\text{CO}_2 = 4.4/44 = 0.10\,\text{mol}$. Each molecule has $2$ oxygen atoms:
$$\text{O atoms} = 0.10 \times 2 \times 6.022\times10^{23} = 1.20\times10^{23}.$$

**Example 2 — empirical & molecular formula.** A hydrocarbon contains $85.7\%$ C and $14.3\%$ H; its molar mass is $56\,\text{g mol}^{-1}$. Find both formulae.

Per $100\,\text{g}$: $\;n_\text{C} = 85.7/12 = 7.14$, $\;n_\text{H} = 14.3/1 = 14.3$. Divide by the smaller ($7.14$): C $= 1$, H $= 2.0$. Empirical formula $\text{CH}_2$, empirical mass $= 14$. Then $n = 56/14 = 4$, so molecular formula $\text{C}_4\text{H}_8$.

**Example 3 — limiting reagent.** $28\,\text{g}$ of $\text{N}_2$ is mixed with $6\,\text{g}$ of $\text{H}_2$. How much $\text{NH}_3$ forms? ($\text{N}_2 + 3\text{H}_2 \to 2\text{NH}_3$.)

Moles: $n_{\text{N}_2} = 28/28 = 1.0$; $n_{\text{H}_2} = 6/2 = 3.0$. Divide by coefficients: $\text{N}_2: 1.0/1 = 1.0$; $\text{H}_2: 3.0/3 = 1.0$. They are *exactly equal* — neither is in excess; the mixture is stoichiometric. Product: $2\,\text{mol}$ $\text{NH}_3$ per $1\,\text{mol}$ $\text{N}_2$, so $2.0\,\text{mol} = 2.0\times17 = 34\,\text{g}$ $\text{NH}_3$. (Check conservation: $28+6 = 34$. ✓)

Now perturb it: with only $4\,\text{g}$ $\text{H}_2$, $n_{\text{H}_2} = 2.0$, ratio $2.0/3 = 0.67 < 1.0$, so **$\text{H}_2$ is limiting**. $\text{NH}_3 = 2.0\times\tfrac{2}{3} = 1.33\,\text{mol}$.

**Example 4 — molarity and dilution.** What volume of $0.50\,\text{M}$ $\text{HCl}$ is needed to prepare $250\,\text{mL}$ of $0.10\,\text{M}$ $\text{HCl}$?

Moles needed $= M\times V = 0.10\times 0.250 = 0.025\,\text{mol}$. From the stock, $V = n/M = 0.025/0.50 = 0.050\,\text{L} = 50\,\text{mL}$. (Equivalently, dilution law $M_1V_1 = M_2V_2$: $0.50\times V_1 = 0.10\times 250 \Rightarrow V_1 = 50\,\text{mL}$.) Top up to $250\,\text{mL}$ with water.

## Common traps

- **Molarity changes with temperature, molality does not.** Molarity is per litre of *solution* (a volume that swells when heated); molality is per kg of *solvent* (a mass). In any "heat it up" or "colligative property" question, prefer molality.
- **Limiting reagent: divide by the coefficient first.** Comparing raw moles is wrong. In $\text{N}_2+3\text{H}_2$, having *more* moles of $\text{H}_2$ than $\text{N}_2$ doesn't make $\text{N}_2$ limiting — compute moles$/$coefficient for each.
- **$22.4\,\text{L}$ is only at STP, only for (ideal) gases.** It does not apply to liquids, solids, or gases at other $T,P$. Note the modern IUPAC STP ($0^\circ\text{C}, 1\,\text{bar}$) gives $22.7\,\text{L}$; JEE/NCERT use $1\,\text{atm}$ and $22.4\,\text{L}$ — use that unless told otherwise.
- **Empirical-ratio rounding.** A mole ratio of $1.33$ is $4/3$, not $1$ — multiply through by $3$. Never round $1.5$ to $1$ or $2$; clear the fraction.
- **Significant figures.** Carry extra digits through the working and round *only the final answer*. A molarity reported as $0.1\,\text{M}$ claims one sig fig; $0.10\,\text{M}$ claims two — they are different statements about precision.
- **Mass vs molecular weight confusion.** Always sum atomic masses *times their subscript count*: $\text{Ca(OH)}_2 = 40 + 2(16+1) = 74$, not $40+16+1$.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — How many moles, and how many atoms, are in $11.5\,\text{g}$ of sodium? ($M_\text{Na} = 23$.)</summary>

$n = 11.5/23 = 0.50\,\text{mol}$. Atoms $= 0.50 \times 6.022\times10^{23} = 3.01\times10^{23}$.

</details>

<details class="check"><summary>Checkpoint 2 — A compound is $52.2\%$ C, $13.0\%$ H, $34.8\%$ O, with molar mass $46\,\text{g mol}^{-1}$. Find the molecular formula.</summary>

Per $100\,\text{g}$: C $=52.2/12 = 4.35$, H $=13.0/1 = 13.0$, O $=34.8/16 = 2.18$. Divide by smallest ($2.18$): C $=2$, H $=6$, O $=1$. Empirical $\text{C}_2\text{H}_6\text{O}$, empirical mass $= 46$. Since $n = 46/46 = 1$, molecular formula is also $\text{C}_2\text{H}_6\text{O}$ (ethanol).

</details>

<details class="check"><summary>Checkpoint 3 — $6.5\,\text{g}$ of zinc reacts with $100\,\text{mL}$ of $1.0\,\text{M}$ $\text{HCl}$: $\text{Zn} + 2\text{HCl}\to\text{ZnCl}_2 + \text{H}_2$. Which is limiting, and what volume of $\text{H}_2$ at STP forms? ($M_\text{Zn}=65$.)</summary>

$n_\text{Zn} = 6.5/65 = 0.10\,\text{mol}$; $n_\text{HCl} = 1.0\times0.100 = 0.10\,\text{mol}$. Divide by coefficients: Zn $= 0.10/1 = 0.10$; HCl $= 0.10/2 = 0.05$. Smaller is HCl $\Rightarrow$ **HCl is limiting**. $\text{H}_2$ formed $= 0.10\,\text{mol HCl}\times\tfrac{1\,\text{H}_2}{2\,\text{HCl}} = 0.05\,\text{mol}$. Volume $= 0.05\times 22.4 = 1.12\,\text{L}$.

</details>

# States of Matter: Gases & Liquids

> When you pump up a bicycle tyre and feel it grow warm, when a pressure cooker hisses, when a diver's lungs must not over-expand on the way up — you are watching $PV = nRT$ in action. Gases are the one state of matter whose behaviour we can predict with a single, beautiful equation, and this chapter teaches you to read it.

**Prerequisites:** [[chem-01-mole-concept]]

## The big idea

A **gas** is matter that has forgotten where it is. Its molecules fly around at hundreds of metres per second, almost never touching, filling whatever container you give them. Because the molecules are so far apart and so weakly bound, their bulk behaviour is astonishingly simple: four numbers — **pressure $P$, volume $V$, temperature $T$, and amount $n$** — fix everything, and they are tied together by **one equation**.

That equation, $PV = nRT$, is an *idealization*: it pretends molecules are points with no size and no attraction for each other. Real gases obey it almost perfectly when they are hot and dilute, and break from it when they are cold and squeezed. Understanding both the law **and its failure** is the whole story. Then, near the end, we cool a gas until the attractions win and it collapses into a **liquid** — and we study the three properties that define liquids: vapour pressure, surface tension, and viscosity.

The deep idea underneath it all is the **kinetic molecular theory**: pressure is just molecules drumming on the walls, and temperature is just their average kinetic energy. Everything macroscopic is microscopic chaos, averaged. This is the same picture physics builds in [[phy-12-kinetic-theory]] — we approach it from the chemist's side.

## Build-up

### Measuring a gas: $P$, $V$, $T$

**Pressure** is force per unit area, $P = F/A$. A gas presses outward on its container because molecules collide with the walls. The SI unit is the **pascal**, $1\ \text{Pa} = 1\ \text{N m}^{-2}$. Chemists also use:

$$1\ \text{atm} = 101325\ \text{Pa} = 760\ \text{mmHg} = 760\ \text{torr} = 1.01325\ \text{bar}.$$

A mercury **barometer** measures atmospheric pressure as the height of a mercury column it can support: $P = \rho g h$. (Why mercury? Its density of $13.6\ \text{g cm}^{-3}$ keeps the column a sane $76\ \text{cm}$ instead of $\sim 10\ \text{m}$ of water — see [[phy-09-fluids]] for the hydrostatics.)

**Temperature** must be measured on the **absolute (Kelvin) scale** for gas laws: $T(\text{K}) = t(^{\circ}\text{C}) + 273.15$. Kelvin matters because the gas laws are *proportionalities in $T$*, and only an absolute zero of temperature makes "double the temperature" meaningful.

### The empirical gas laws

Long before anyone believed in molecules, experimenters found three regularities. Each holds two variables fixed and relates the other two.

**Boyle's law** (fixed $T$, $n$): volume is inversely proportional to pressure.

$$PV = \text{constant} \qquad \Rightarrow \qquad P_1 V_1 = P_2 V_2.$$

Squeeze a gas to half the volume and the pressure doubles. A plot of $P$ vs $1/V$ is a straight line; a plot of $PV$ vs $P$ is flat.

**Charles's law** (fixed $P$, $n$): volume is directly proportional to absolute temperature.

$$\frac{V}{T} = \text{constant} \qquad \Rightarrow \qquad \frac{V_1}{T_1} = \frac{V_2}{T_2}.$$

Extrapolating $V$ vs $t(^{\circ}\text{C})$ to zero volume hits $-273.15\ ^{\circ}\text{C}$ for *every* gas — which is exactly **absolute zero**, the origin of the Kelvin scale.

**Gay-Lussac's law** (fixed $V$, $n$): pressure is directly proportional to absolute temperature.

$$\frac{P}{T} = \text{constant}.$$

This is why a sealed aerosol can explodes in a fire.

**Avogadro's law** (fixed $P$, $T$): equal volumes of gases contain equal numbers of molecules, so $V \propto n$. At **STP** ($0\ ^{\circ}\text{C}$, $1\ \text{bar}$ by the modern IUPAC definition) one mole of an ideal gas occupies $22.7\ \text{L}$; on the older $1\ \text{atm}$ STP it is $22.4\ \text{L}$. (The mole and Avogadro number come from [[chem-01-mole-concept]].)

### Stitching them into the ideal gas equation

Combine all four ($V \propto 1/P$, $V \propto T$, $V \propto n$):

$$V \propto \frac{nT}{P} \qquad \Rightarrow \qquad \boxed{PV = nRT}.$$

$R$ is the **universal gas constant** — the single number that all four laws were secretly sharing:

$$R = 8.314\ \text{J K}^{-1}\text{mol}^{-1} = 0.0821\ \text{L atm K}^{-1}\text{mol}^{-1} = 2\ \text{cal K}^{-1}\text{mol}^{-1}.$$

*Always* match $R$ to your units: use $0.0821$ when pressure is in atm and volume in litres; use $8.314$ for SI (and for energy, since $R$ also appears in [[chem-05-thermodynamics]]).

Two recasts you will use constantly. Writing $n = m/M$ (mass over molar mass) gives a **density form**:

$$PV = \frac{m}{M}RT \qquad \Rightarrow \qquad \boxed{PM = \rho RT}, \qquad \rho = \frac{PM}{RT}.$$

So at fixed $P,T$, denser gas = heavier molecules. And for a *fixed amount* of gas changing state, $R$ cancels into the **combined gas law**:

$$\frac{P_1 V_1}{T_1} = \frac{P_2 V_2}{T_2}.$$

### Dalton's law of partial pressures

In a mixture of non-reacting gases, each gas exerts the pressure it *would* exert alone — its **partial pressure** — and these add:

$$P_{\text{total}} = p_1 + p_2 + p_3 + \cdots$$

Each partial pressure is the total scaled by that gas's **mole fraction**:

$$p_i = x_i\, P_{\text{total}}, \qquad x_i = \frac{n_i}{n_{\text{total}}}.$$

A vital experimental use: when you collect a gas **over water**, the gas is mixed with water vapour, so you must subtract the water's vapour pressure (its **aqueous tension**):

$$p_{\text{dry gas}} = P_{\text{total}} - p_{\text{water}}.$$

### Kinetic molecular theory — where the laws come from

Now we explain *why* gases behave this way. The model makes five postulates:

1. Gas molecules are tiny points; their own volume is negligible vs the container.
2. They are in constant, random, straight-line motion, colliding with walls and each other.
3. All collisions are perfectly **elastic** — no kinetic energy is lost.
4. There are **no intermolecular forces** between collisions.
5. The **average kinetic energy is proportional to absolute temperature** $T$.

From these you can *derive* the pressure a gas exerts. For $N$ molecules of mass $m$ in volume $V$ moving with mean-square speed $\overline{v^2}$ (the average of each molecule's *squared* speed — we square first because the molecules fly in all directions, and squaring keeps every contribution positive):

$$PV = \frac{1}{3} N m\, \overline{v^2}.$$

Set this equal to $nRT$ and identify $N = n N_A$, $M = m N_A$. The average translational kinetic energy per mole comes out as

$$E_k = \frac{1}{2} M\, \overline{v^2} = \frac{3}{2}RT,$$

so **temperature literally *is* average kinetic energy** — the kinetic interpretation of $T$. This is the same result as the physics derivation in [[phy-12-kinetic-theory]]; the chemist just keeps $R$ per mole instead of $k_B$ per molecule (with $k_B = R/N_A$).

### Three speeds and the Maxwell distribution

Molecules don't all move at one speed — they have a spread, the **Maxwell–Boltzmann distribution**. Three characteristic speeds summarise it:

$$v_{\text{rms}} = \sqrt{\overline{v^2}} = \sqrt{\frac{3RT}{M}}, \qquad v_{\text{avg}} = \sqrt{\frac{8RT}{\pi M}}, \qquad v_{\text{mp}} = \sqrt{\frac{2RT}{M}}.$$

Their ordering is fixed and worth memorising:

$$v_{\text{mp}} : v_{\text{avg}} : v_{\text{rms}} = \sqrt{2} : \sqrt{\tfrac{8}{\pi}} : \sqrt{3} \approx 1 : 1.128 : 1.224.$$

So $v_{\text{rms}}$ is always the largest. All three scale as $\sqrt{T/M}$: **heat a gas, molecules speed up; use heavier molecules, they slow down.** Raising $T$ shifts the whole distribution to the right and flattens it (the curve broadens); the area under the curve stays $1$.

### Graham's law of diffusion / effusion

Because speed $\propto 1/\sqrt{M}$, the rate at which a gas spreads (diffusion) or squeezes through a pinhole (effusion) obeys **Graham's law** at the same $T$ and $P$:

$$\frac{r_1}{r_2} = \sqrt{\frac{M_2}{M_1}} = \sqrt{\frac{\rho_2}{\rho_1}}.$$

Light gases escape faster — this is how isotopes of uranium were separated (as $\text{UF}_6$) and why a helium balloon deflates faster than an air-filled one.

### Real gases: where ideality breaks

Real molecules **do** have size and **do** attract one another (postulates 1 and 4 are lies). Deviations show up at **high pressure** and **low temperature**, where molecules are forced close together. We measure the deviation with the **compressibility factor**:

$$Z = \frac{PV}{nRT}.$$

For an ideal gas $Z = 1$ exactly. For real gases:

- $Z < 1$ — **attractions dominate**, the gas is *more* compressible than ideal (typical at moderate pressures).
- $Z > 1$ — **molecular volume dominates**, the gas is *less* compressible (typical at very high pressures; $\text{H}_2$ and $\text{He}$ have $Z>1$ at almost all pressures).

You can also write $Z = V_{\text{real}}/V_{\text{ideal}}$: $Z>1$ means the gas takes up *more* room than ideal predicts.

### The van der Waals equation

Johannes van der Waals fixed the ideal law with two correction terms:

$$\left(P + \frac{an^2}{V^2}\right)(V - nb) = nRT.$$

- The **pressure correction** $\dfrac{an^2}{V^2}$ adds back the pressure "lost" because attractions pull wall-bound molecules inward (so real $P$ is lower than ideal $P$). The constant **$a$ measures attraction strength** — larger $a$, stickier gas, easier to liquefy.
- The **volume correction** $nb$ subtracts the space the molecules themselves occupy (their *excluded volume*). The constant **$b$ measures molecular size** — roughly four times the actual molar volume of the molecules.

Units: $a$ in $\text{atm L}^2\,\text{mol}^{-2}$, $b$ in $\text{L mol}^{-1}$. Comparing two gases: bigger $a$ ⇒ stronger forces (e.g. $\text{NH}_3, \text{CO}_2 > \text{H}_2, \text{He}$); bigger $b$ ⇒ bulkier molecules.

Two limiting behaviours to *feel*:

- At **low pressure** (large $V$), $b$ is negligible and the $a$-term lowers pressure: $Z < 1$.
- At **high pressure** (small $V$), the $a$-term is negligible and the $nb$ subtraction makes $V$ effectively larger: $Z > 1$.

The crossover where attraction and size exactly cancel and the gas behaves ideally over a range of pressures is the **Boyle temperature** $T_B = a/(Rb)$.

### Liquefaction and the critical point

Compress a gas at fixed temperature and the van der Waals attractions can win — it **liquefies**. But only below a special temperature: the **critical temperature $T_c$**, above which *no amount of pressure* can liquefy the gas (the molecules are simply moving too fast for attractions to trap them). At $T_c$ the gas-liquid distinction vanishes. The pressure needed to liquefy exactly at $T_c$ is the **critical pressure $P_c$**, and the corresponding molar volume is $V_c$. They link to van der Waals constants by:

$$T_c = \frac{8a}{27Rb}, \qquad P_c = \frac{a}{27b^2}, \qquad V_c = 3b.$$

A gas with large $a$ (strong attractions, like $\text{CO}_2$ or $\text{NH}_3$) has a high $T_c$ and liquefies easily; $\text{H}_2$ and $\text{He}$ have tiny $a$, low $T_c$, and are devilishly hard to liquefy.

### Intermolecular forces

Whether a substance is gas, liquid or solid at room temperature is a tug-of-war between thermal energy (which scatters molecules) and **intermolecular attractions** (which gather them). From weakest to strongest:

- **London dispersion forces** — present in *all* molecules; arise from instantaneous, fluctuating dipoles. They grow with molecular size/polarizability and **fall off as $1/r^6$**. (They are why larger noble gases boil higher than smaller ones.)
- **Dipole–dipole forces** — between permanent dipoles in polar molecules; also $\sim 1/r^6$ on average for freely rotating molecules.
- **Hydrogen bonding** — a strong special case of dipole–dipole, when H is bonded to $\text{N}$, $\text{O}$ or $\text{F}$. It explains water's anomalously high boiling point. (The polarity that drives these comes from electronegativity and bond geometry — see [[chem-04-bonding]].)

Stronger forces ⇒ higher boiling point, higher surface tension and viscosity, lower vapour pressure, and a larger van der Waals $a$. This single thread connects gases, liquids, and solids ([[chem-11-solid-state]]).

### Liquids: vapour pressure, surface tension, viscosity

A **liquid** keeps fixed volume but flows to fit its container — molecules touch but still slide. Three measurable properties:

**Vapour pressure.** In a closed container, fast surface molecules escape into the vapour until escape and return balance — a dynamic equilibrium. The pressure of that vapour is the **(equilibrium) vapour pressure**. It rises with temperature (more molecules have escape energy) following the Clausius–Clapeyron relation. **Boiling** happens when vapour pressure equals the external pressure; at lower external pressure (a mountaintop, or [[phy-09-fluids]] low-pressure environments) liquids boil cooler. Stronger intermolecular forces ⇒ *lower* vapour pressure and *higher* boiling point. (Adding a non-volatile solute lowers it further — the foundation of [[chem-12-solutions]].)

**Surface tension $\gamma$.** A surface molecule is pulled inward (no neighbours above it), so the liquid minimises its surface area — that inward pull per unit length is surface tension, $\gamma$ (units $\text{N m}^{-1}$). It is what beads water into spheres, lets insects walk on ponds, and drives capillary rise. It *decreases* with temperature and *increases* with intermolecular force strength. (The mechanics of $\gamma$, excess pressure $\frac{2\gamma}{r}$ inside a drop, and capillarity live in [[phy-09-fluids]].)

**Viscosity $\eta$.** The internal friction resisting flow — honey vs water. It comes from molecules dragging on adjacent layers, $F = \eta A \frac{dv}{dx}$ (units $\text{Pa s}$). Viscosity *decreases* sharply with temperature (hot honey pours easily) and increases with intermolecular force strength and hydrogen bonding (glycerol is viscous because of extensive H-bonding).

## Worked examples

**Example 1 — combined gas law.** A gas occupies $2.0\ \text{L}$ at $300\ \text{K}$ and $1.0\ \text{atm}$. What volume does it occupy at $400\ \text{K}$ and $2.0\ \text{atm}$?

Use $\dfrac{P_1V_1}{T_1} = \dfrac{P_2V_2}{T_2}$ (amount fixed):

$$V_2 = V_1 \cdot \frac{P_1}{P_2}\cdot\frac{T_2}{T_1} = 2.0 \times \frac{1.0}{2.0}\times\frac{400}{300} = 2.0 \times 0.5 \times 1.333 = 1.33\ \text{L}.$$

Heating expands, but doubling the pressure more than offsets it — net shrink.

**Example 2 — density and molar mass.** A gas has density $1.96\ \text{g L}^{-1}$ at $0\ ^{\circ}\text{C}$ and $1\ \text{atm}$. Identify it.

Use $\rho = \dfrac{PM}{RT} \Rightarrow M = \dfrac{\rho RT}{P}$:

$$M = \frac{1.96 \times 0.0821 \times 273}{1.0} = 43.9\ \text{g mol}^{-1}.$$

That is $\text{CO}_2$ ($M = 44$). The density form turns a balance reading into a molecular identity — pure [[chem-01-mole-concept]] in gaseous disguise.

**Example 3 — Graham's law / Dalton's law combined.** Equal volumes of $\text{He}$ ($M=4$) and an unknown gas effuse through a pinhole; $\text{He}$ takes $40\ \text{s}$ and the unknown $100\ \text{s}$ for the same amount. Find the unknown's molar mass.

Rate $\propto 1/\text{time}$, so $\dfrac{r_{\text{He}}}{r_{\text{X}}} = \dfrac{t_{\text{X}}}{t_{\text{He}}} = \dfrac{100}{40} = 2.5$. By Graham's law:

$$\frac{r_{\text{He}}}{r_{\text{X}}} = \sqrt{\frac{M_{\text{X}}}{M_{\text{He}}}} \;\Rightarrow\; 2.5 = \sqrt{\frac{M_{\text{X}}}{4}} \;\Rightarrow\; M_{\text{X}} = 4 \times 2.5^2 = 25\ \text{g mol}^{-1}.$$

**Example 4 — real gas and van der Waals.** One mole of $\text{CO}_2$ ($a = 3.6\ \text{atm L}^2\text{mol}^{-2}$, $b = 0.043\ \text{L mol}^{-1}$) is held in $0.50\ \text{L}$ at $300\ \text{K}$. Compare the ideal and van der Waals pressures.

Ideal: $P = \dfrac{nRT}{V} = \dfrac{1\times 0.0821\times 300}{0.50} = 49.3\ \text{atm}.$

van der Waals: $P = \dfrac{nRT}{V-nb} - \dfrac{an^2}{V^2}$:

$$P = \frac{1\times 0.0821\times 300}{0.50 - 0.043} - \frac{3.6\times 1}{0.50^2} = \frac{24.63}{0.457} - 14.4 = 53.9 - 14.4 = 39.5\ \text{atm}.$$

The real pressure ($39.5$) is **below** ideal ($49.3$): at this moderate compression, $\text{CO}_2$'s strong attractions dominate, so $Z = PV/nRT = (39.5\times 0.50)/(0.0821\times 300) = 0.80 < 1$. Exactly the regime the van der Waals $a$-term was built for.

## Common traps

- **Forgetting Kelvin.** Charles's, Gay-Lussac's, and *every* $PV=nRT$ calculation need absolute temperature. Plugging $^{\circ}\text{C}$ is the single most common gas-law error.
- **Wrong $R$ for the units.** Use $0.0821\ \text{L atm K}^{-1}\text{mol}^{-1}$ with atm + litres; $8.314\ \text{J K}^{-1}\text{mol}^{-1}$ with SI. Mixing them silently corrupts the answer.
- **STP ambiguity.** Modern IUPAC STP is $1\ \text{bar}$, $0\ ^{\circ}\text{C}$, molar volume $22.7\ \text{L}$; many problems still mean $1\ \text{atm}$ → $22.4\ \text{L}$. Read which one the question uses.
- **Speed ordering.** $v_{\text{rms}}$ is the *largest*, $v_{\text{mp}}$ the smallest. Don't confuse $v_{\text{avg}}$ (the $8/\pi$ one) with $v_{\text{rms}}$ (the $3$ one).
- **Sign of the deviation.** $Z<1$ means attractions dominate (low–moderate $P$); $Z>1$ means molecular volume dominates (high $P$). $\text{H}_2$/$\text{He}$ have $Z>1$ almost everywhere.
- **van der Waals constants mixed up.** $a$ = attraction (liquefaction ease, high $T_c$); $b$ = size (excluded volume). Bigger $a$ ⇒ more non-ideal at low $T$; bigger $b$ ⇒ matters at high $P$.
- **Collecting gas over water.** You must subtract the aqueous tension to get the dry gas pressure — students routinely forget Dalton's correction here.
- **Effusion uses rate, not time.** Rate $\propto 1/\sqrt{M}$ and rate $\propto 1/t$, so the *slower* (longer-time) gas is the *heavier* one. Invert carefully.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — At the same temperature, which moves faster on average: $\text{O}_2$ or $\text{H}_2$, and by what factor in $v_{\text{rms}}$?</summary>

$\text{H}_2$ is faster. Since $v_{\text{rms}} \propto 1/\sqrt{M}$, the ratio is $\sqrt{M_{\text{O}_2}/M_{\text{H}_2}} = \sqrt{32/2} = \sqrt{16} = 4$. Hydrogen's rms speed is **4 times** oxygen's — lighter molecules zip around faster at the same $T$.

</details>

<details class="check"><summary>Checkpoint 2 — A real gas has $Z = 0.7$ at some $P,T$. Are attractive or repulsive (volume) effects dominating, and is the gas easier or harder to compress than ideal?</summary>

$Z<1$ ⇒ **attractive forces dominate**; the gas occupies less volume than ideal predicts, so it is **easier to compress** than an ideal gas. This is the typical low-to-moderate-pressure regime where the van der Waals $a$-term rules.

</details>

<details class="check"><summary>Checkpoint 3 — Why does water have a much higher boiling point and surface tension than $\text{H}_2\text{S}$, even though $\text{H}_2\text{S}$ is heavier?</summary>

**Hydrogen bonding.** Water's O–H bonds let molecules form a strong H-bonded network; $\text{H}_2\text{S}$ has only weak dipole–dipole forces. Stronger intermolecular attraction raises the energy needed to vaporise (higher boiling point) and the inward surface pull (higher surface tension), overwhelming the small mass difference.

</details>

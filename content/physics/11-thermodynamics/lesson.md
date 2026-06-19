# Thermodynamics

> Rub your palms together on a cold morning and they warm up; a steam engine does the reverse, turning the "heat" of boiling water into the motion that once pulled trains across continents — thermodynamics is the rulebook for *trading heat and work back and forth*, and it tells you exactly how far that trade can ever go.

**Prerequisites:** [[phy-10-thermal-properties]]

## The big idea

Thermodynamics is bookkeeping for energy — but a special kind of bookkeeping that *forgets the molecules*. You don't track $10^{23}$ jiggling particles. Instead you describe a chunk of gas by a handful of **macroscopic variables** you can actually measure: pressure $P$, volume $V$, temperature $T$, and the total **internal energy** $U$ hiding inside.

There are really just two big questions, and they map onto the two great laws:

1. **First law — *can* energy be created or destroyed?** No. Heat and work are two ways of pouring energy into a system, and every joule is accounted for. This is just [[phy-04-work-energy-power]]'s conservation of energy, dressed for gases.
2. **Second law — *which way* does energy naturally flow?** Heat flows hot → cold, never cold → hot on its own. A movie of an egg un-scrambling looks wrong. This "arrow of time" is what the first law alone can't explain, and it sets a hard ceiling on every engine ever built.

Hold those two ideas — *energy is conserved* and *processes have a preferred direction* — and the whole chapter hangs off them.

## Build-up

### State, equilibrium, and the zeroth law

A system is in **thermodynamic equilibrium** when its macroscopic variables ($P, V, T$) stop changing in time. Only then can we even *speak* of "the pressure" — mid-explosion, a gas has no single well-defined $P$.

Two systems separated by a **diathermic** (heat-conducting) wall exchange energy until they stop; we say they've reached **thermal equilibrium**. Separated by an **adiabatic** (insulating) wall, nothing flows. The **Zeroth Law** says:

> If $A$ is in thermal equilibrium with $C$, and $B$ is in thermal equilibrium with $C$, then $A$ is in thermal equilibrium with $B$.

That sounds obvious, but it's profound: it guarantees there's a single number — **temperature** — that's equal for all systems in mutual thermal equilibrium. Temperature is *defined* by this law. (It's "zeroth" because it was named after the first and second laws were already numbered, but it logically comes before them.)

### Internal energy — the state function $U$

The **internal energy** $U$ is the total kinetic + potential energy of all the molecules, *measured in the frame where the system's centre of mass is at rest*. Fire a bullet and its bulk KE is huge, but that's [[phy-02-kinematics]] motion, not internal energy — $U$ only counts the *disordered* molecular jiggling. (Kinetic theory — [[phy-12-kinetic-theory]] — will later tell us that for an ideal gas, $U$ depends **only on temperature**, $U = U(T)$. Remember this; it's the lever for half the problems here.)

The crucial property: **$U$ is a state function.** Its value depends only on *where you are* (the current $P, V, T$), not on *how you got there*. Travel from state $A$ to state $B$ by any path you like — $\Delta U$ is the same. That's exactly like gravitational potential energy depending only on height, not on the trail you climbed.

### Heat and work — energy *in transit*

Heat $Q$ and work $W$ are **not** state functions. They are *modes of transfer*. A system never "contains heat"; it contains internal energy, and heat is energy crossing the boundary because of a temperature difference. Work is energy crossing by mechanical means (a piston moving).

When a gas pushes a piston of area $A$ out by $\mathrm{d}x$ against pressure $P$, the force is $PA$ and the work the gas does is $P A\,\mathrm{d}x = P\,\mathrm{d}V$. Summing:

$$W = \int_{V_1}^{V_2} P\,\mathrm{d}V$$

This is the **area under the $P$–$V$ curve** — and because the *shape* of that curve depends on the path, so does $W$. (Same calculus tool as work in [[phy-04-work-energy-power]], just $\int P\,\mathrm dV$ instead of $\int F\,\mathrm dx$.) Sign convention used throughout: **$W > 0$ means the gas does work on the surroundings** (it expands); **$Q > 0$ means heat is added to the gas.**

### Quasi-static processes

To even *draw* a path on a $P$–$V$ diagram, the gas must have a well-defined $P$ and $T$ at every instant — so we imagine a **quasi-static** process: infinitely slow, the system always in equilibrium with its surroundings (external pressure differs only infinitesimally from internal). Real slow processes approximate this; fast ones (a free expansion, an explosion) do **not** trace a curve at all.

### The first law of thermodynamics

Conservation of energy for a thermodynamic system:

$$\boxed{\;\Delta Q = \Delta U + \Delta W\;}$$

Heat supplied goes partly into raising internal energy, partly into doing work on the surroundings. Equivalently $\Delta U = \Delta Q - \Delta W$. Since $\Delta U$ is path-independent but $\Delta Q$ and $\Delta W$ each depend on path, their *difference* is always path-independent. In differential form: $\mathrm{d}Q = \mathrm{d}U + P\,\mathrm{d}V$.

### Equivalence of heat and work

The first law quietly assumes something that took decades to nail down: **heat and work are the same currency — energy — just exchanged in different ways.** Before this was understood, people measured heat in its own unit, the **calorie** (the heat that raises $1$ g of water by $1\,^\circ\text{C}$), as if it were a separate fluid called "caloric." Joule's paddle-wheel experiment settled it: he let a falling weight stir water through paddles, and the *mechanical work* done by the weight warmed the water by exactly the amount you'd expect if you'd added the equivalent *heat* directly. Stir hard enough and you can boil water with no flame at all — pure friction.

The exchange rate he measured is the **mechanical equivalent of heat**:

$$J = \frac{W}{Q} = 4.186 \ \text{joule per calorie},$$

i.e. spending $4.186$ J of mechanical work produces the same temperature rise as supplying $1$ calorie of heat. In SI we measure both heat and work in joules, so $J=1$ and the conversion vanishes — but the *idea* is what makes the first law legal: you can freely add a heat term and a work term because they are denominated in the same units. Whenever a problem mentions friction, churning, or an electric heater doing work that ends up as warmth, it is using this equivalence.

### Specific and molar heat capacities of a gas

The heat needed to raise a substance's temperature: molar heat capacity $C = \dfrac{1}{\mu}\dfrac{\Delta Q}{\Delta T}$ (per mole), specific heat $s = \dfrac{1}{m}\dfrac{\Delta Q}{\Delta T}$ (per kg). (Here $\mu$ is the **number of moles** of gas — how many "batches" of $6.02\times10^{23}$ molecules you have; it's the symbol that appears in $PV=\mu RT$ throughout this chapter.) For a gas, $C$ depends on the *process*, so a gas has **two** principal values:

- **At constant volume** ($\Delta V = 0$, so no work): $\;\mathrm{d}Q = \mathrm{d}U$, giving
$$C_V = \left(\frac{\partial U}{\partial T}\right)_V = \frac{1}{\mu}\frac{\mathrm dU}{\mathrm dT}.$$
(The curly-$\partial$ with a subscript $V$ just means "rate of change of $U$ with $T$ *while holding $V$ fixed*" — the subscript reminds you what you're keeping constant.)
Because $U=U(T)$ for an ideal gas, **$\Delta U = \mu C_V \Delta T$ in *every* process**, not just constant-volume ones. This is one of the most-used facts in the chapter.

- **At constant pressure**, some heat also does work $P\,\mathrm dV$, so $C_P > C_V$.

**Mayer's relation.** Take one mole, $PV = RT$. At constant $P$, differentiating gives $P\,\mathrm dV = R\,\mathrm dT$. Then
$$C_P = \frac{\mathrm dQ}{\mathrm dT} = \frac{\mathrm dU + P\,\mathrm dV}{\mathrm dT} = C_V + R \;\;\Rightarrow\;\; \boxed{C_P - C_V = R}.$$

Define the **adiabatic index** $\gamma = \dfrac{C_P}{C_V}$. Kinetic theory ([[phy-12-kinetic-theory]]) supplies the numbers via degrees of freedom $f$: $C_V = \tfrac{f}{2}R$, so

| gas | $f$ | $C_V$ | $C_P$ | $\gamma$ |
|---|---|---|---|---|
| monatomic (He, Ar) | 3 | $\tfrac32 R$ | $\tfrac52 R$ | $5/3 \approx 1.67$ |
| diatomic (N₂, O₂) | 5 | $\tfrac52 R$ | $\tfrac72 R$ | $7/5 = 1.40$ |

For a *solid*, the law of equipartition gives $C \approx 3R$ (the Dulong–Petit value).

### The four named processes

Each is just the first law with one variable pinned down.

**Isochoric (constant $V$).** $\Delta W = 0$, so $\Delta Q = \Delta U = \mu C_V \Delta T$. All heat becomes internal energy. Vertical line on a $P$–$V$ diagram.

**Isobaric (constant $P$).** $\Delta W = P\Delta V = \mu R\,\Delta T$, and $\Delta Q = \mu C_P \Delta T$. Horizontal line; work is the rectangle under it.

**Isothermal (constant $T$).** $\Delta U = 0$ (since $U=U(T)$), so **all heat becomes work**: $\Delta Q = \Delta W$. With $PV=\mu RT$ constant (Boyle's law),
$$W = \int_{V_1}^{V_2} \frac{\mu RT}{V}\,\mathrm dV = \mu RT \ln\frac{V_2}{V_1} = \mu RT\ln\frac{P_1}{P_2}.$$
The $\ln$ comes from integrating $1/V$ — a direct use of [[found-05-logarithms]] and [[math-15-integrals]]. An isotherm is a hyperbola $PV=\text{const}$.

**Adiabatic (no heat, $Q = 0$).** From the first law, $\Delta U = -\Delta W$: the gas does work *only* by spending internal energy, so it cools on expansion. Starting from $\mathrm dU + P\,\mathrm dV = 0$, i.e. $\mu C_V\,\mathrm dT + P\,\mathrm dV = 0$, and eliminating $\mathrm dT$ via $PV=\mu RT$, you get the **adiabatic relations**:

$$\boxed{PV^{\gamma} = \text{const}}, \qquad TV^{\gamma-1} = \text{const}, \qquad T^{\gamma}P^{1-\gamma}=\text{const}.$$

Work done by the gas in an adiabatic change from $(P_1,V_1,T_1)$ to $(P_2,V_2,T_2)$:

$$W = \frac{P_1V_1 - P_2V_2}{\gamma - 1} = \frac{\mu R(T_1 - T_2)}{\gamma - 1} = \mu C_V (T_1 - T_2).$$

On a $P$–$V$ plot an adiabat is **steeper** than an isotherm through the same point (slope ratio $\gamma$), because the gas loses temperature as it expands. Adiabatic compression heats a gas — this is why a bicycle pump warms up and why diesel engines ignite fuel without a spark.

### Bulk modulus of a gas — isothermal vs adiabatic

The **bulk modulus** $K$ measures how hard a substance resists being squeezed: $K = -V\,\dfrac{\mathrm dP}{\mathrm dV}$ (the minus sign makes $K$ positive, since squeezing — a *drop* in $V$ — *raises* $P$). For a gas the answer depends on *how* you squeeze it, because pressure responds differently when heat can escape than when it can't.

**Isothermal squeeze** (slow, heat leaks out, $T$ fixed). From $PV=\text{const}$, differentiate: $P\,\mathrm dV + V\,\mathrm dP = 0$, so $-V\dfrac{\mathrm dP}{\mathrm dV}=P$. Hence
$$K_{\text{iso}} = P.$$
The isothermal bulk modulus of a gas is simply its current pressure.

**Adiabatic squeeze** (fast, no heat escapes, $T$ rises). From $PV^\gamma=\text{const}$, differentiate: $\mathrm dP\,V^\gamma + P\gamma V^{\gamma-1}\,\mathrm dV = 0$, which gives $-V\dfrac{\mathrm dP}{\mathrm dV}=\gamma P$. Hence
$$K_{\text{adia}} = \gamma P.$$

So $K_{\text{adia}} = \gamma\,K_{\text{iso}}$: a gas squeezed quickly feels **$\gamma$ times stiffer** than the same gas squeezed slowly, because the trapped heat pushes back. This is the same factor $\gamma$ that makes the adiabat steeper on the $P$–$V$ plot — it is literally the slope ratio in disguise. (It also fixes the speed of sound: sound waves compress air too fast for heat to escape, so the correct speed uses $K_{\text{adia}}=\gamma P$, not $P$ — a famous correction Laplace made to Newton's formula.)

**Cyclic process.** The system returns to its start, so $\Delta U_{\text{cycle}} = 0$ and therefore $\Delta Q_{\text{cycle}} = \Delta W_{\text{cycle}}$. On a $P$–$V$ diagram the work per cycle equals the **enclosed area** — clockwise loop ⇒ net work *by* the gas (engine); anticlockwise ⇒ work *on* the gas (refrigerator).

### Polytropic processes (the unifying view)

All of the above are special cases of $PV^{n} = \text{const}$: isobaric $n=0$, isothermal $n=1$, adiabatic $n=\gamma$, isochoric $n\to\infty$. The molar heat capacity along such a process is
$$C = C_V + \frac{R}{1-n},$$
which neatly gives $C_V$ ($n\to\infty$), $C_P$ ($n=0$), $\infty$ for isothermal, and $0$ for adiabatic. Handy when a problem hands you a weird path.

### The second law and the arrow of time

The first law would happily allow a cup of coffee to *spontaneously* heat up by drawing energy from the cooler room — energy is still conserved. Yet it never happens. The **second law** forbids it. Two equivalent statements:

- **Kelvin–Planck:** No process can have as its *sole* result the complete conversion of heat from a single reservoir into work. (No 100%-efficient engine.)
- **Clausius:** No process can have as its *sole* result the transfer of heat from a colder body to a hotter body. (A fridge needs a plug.)

These look different but are provably equivalent. The deep content: real spontaneous processes are **irreversible**.

### Reversible vs irreversible processes

A process is **reversible** if you can run it backward and restore *both* the system *and* the surroundings to their original states with no trace left anywhere. This requires (i) quasi-static evolution and (ii) **no dissipation** (no friction, viscosity, or finite temperature gaps). It's an idealisation — every real process (friction in [[phy-03-laws-of-motion]], viscous drag in [[phy-09-fluids]], free expansion) is irreversible. Reversibility matters because reversible engines are the *most efficient possible*.

### Heat engines and refrigerators

A **heat engine** is any cyclic device that absorbs $Q_1$ from a hot reservoir ($T_1$), dumps $Q_2$ to a cold one ($T_2$), and outputs work $W = Q_1 - Q_2$. Its **efficiency**:

$$\eta = \frac{W}{Q_1} = \frac{Q_1 - Q_2}{Q_1} = 1 - \frac{Q_2}{Q_1}.$$

A **refrigerator/heat pump** runs the cycle backward: work $W$ is *input* to pull $Q_2$ from the cold reservoir and dump $Q_1=Q_2+W$ to the hot one. Its **coefficient of performance**:

$$\alpha = \frac{Q_2}{W} = \frac{Q_2}{Q_1 - Q_2} \quad(\text{refrigerator}), \qquad \alpha_{\text{heat pump}} = \frac{Q_1}{W}.$$

The second law says $\eta$ can never reach $1$ and $\alpha$ can never reach $\infty$.

### The Carnot engine — the ultimate limit

Carnot asked: between two fixed temperatures, what's the *best possible* engine? The answer is a reversible cycle of four quasi-static steps:

1. **Isothermal expansion** at $T_1$: absorb $Q_1 = \mu R T_1 \ln(V_2/V_1)$.
2. **Adiabatic expansion** $T_1 \to T_2$ (no heat).
3. **Isothermal compression** at $T_2$: release $Q_2 = \mu R T_2 \ln(V_3/V_4)$.
4. **Adiabatic compression** $T_2 \to T_1$, back to start.

Using $TV^{\gamma-1}=\text{const}$ on the two adiabats forces $\dfrac{V_2}{V_1} = \dfrac{V_3}{V_4}$, so the logarithms cancel:

$$\frac{Q_2}{Q_1} = \frac{T_2}{T_1} \;\;\Longrightarrow\;\; \boxed{\eta_{\text{Carnot}} = 1 - \frac{T_2}{T_1}} \quad (T\text{ in kelvin}).$$

**Carnot's theorem:** (a) no engine working between the same two reservoirs can beat the Carnot efficiency, and (b) that efficiency is *independent of the working substance*. The proof is a beautiful contradiction: couple a "super-Carnot" engine to a reversed Carnot refrigerator and you'd build a perpetual machine that violates Kelvin–Planck. Because $\eta_{\text{Carnot}}$ depends only on the two temperatures, the relation $Q_1/Q_2 = T_1/T_2$ even lets us *define* an absolute (kelvin) temperature scale, free of any particular thermometer.

Notice: efficiency $\to 1$ only as $T_2 \to 0$ K (impossible) or $T_1 \to \infty$. Real power plants run maybe $T_1 \approx 800$ K, $T_2 \approx 300$ K, capping $\eta$ near $0.6$ — and that's *before* friction.

## Worked examples

**Example 1 — First law bookkeeping.** $200$ J of heat is added to a gas, which expands and does $150$ J of work. Find $\Delta U$. Then the gas is compressed back to its original volume, $300$ J of work being done *on* it with no heat exchange; find the new $\Delta U$ and total $\Delta U$.

Step 1: $\Delta U = \Delta Q - \Delta W = 200 - 150 = +50$ J.
Step 2: work *on* the gas means $\Delta W = -300$ J; adiabatic so $\Delta Q = 0$: $\Delta U = 0 - (-300) = +300$ J.
Since $U$ is a state function, the *total* internal-energy change depends only on endpoints, but here the gas is at a different state (same $V$, higher $T$), so total $\Delta U = 50 + 300 = +350$ J. The takeaway: track signs religiously — work *on* the system is negative $\Delta W$.

**Example 2 — Isothermal vs adiabatic.** One mole of an ideal monatomic gas ($\gamma = 5/3$) at $T_1 = 300$ K, $V_1$ doubles its volume. Compare the final pressure for (a) isothermal and (b) adiabatic expansion.

(a) Isothermal: $P_2 = P_1 \dfrac{V_1}{V_2} = \dfrac{P_1}{2} = 0.50\,P_1$.
(b) Adiabatic: $P_2 = P_1\left(\dfrac{V_1}{V_2}\right)^{\gamma} = P_1\left(\tfrac12\right)^{5/3} = P_1 \cdot 2^{-5/3} \approx 0.315\,P_1$.
The adiabatic pressure drops *more* (and the gas cools: $T_2 = T_1(V_1/V_2)^{\gamma-1} = 300\cdot 2^{-2/3} \approx 189$ K). Adiabats are steeper — that 0.315 < 0.50 is the steepness made numerical.

**Example 3 — Cyclic work from a $P$–$V$ rectangle.** A gas is taken around a rectangular cycle on a $P$–$V$ diagram: $A(P_0, V_0) \to B(3P_0, V_0) \to C(3P_0, 3V_0) \to D(P_0, 3V_0) \to A$, traversed clockwise. Find the net work per cycle.

Work is the enclosed area. Width $= 3V_0 - V_0 = 2V_0$, height $= 3P_0 - P_0 = 2P_0$. Area $= (2P_0)(2V_0) = 4P_0V_0$. Clockwise ⇒ net work is done **by** the gas: $W_{\text{cycle}} = +4P_0V_0$. Since $\Delta U_{\text{cycle}} = 0$, the gas also absorbed net heat $Q = 4P_0V_0$. (No integration needed — just the enclosed area, a trick that saves time in the exam.)

**Example 4 — Carnot engine plus refrigerator.** A Carnot engine operates between $500$ K and $300$ K, absorbing $1000$ J per cycle from the hot reservoir. (a) Find its efficiency and work output. (b) The same engine is run in reverse as a refrigerator extracting heat from the $300$ K reservoir; find its coefficient of performance.

(a) $\eta = 1 - \dfrac{300}{500} = 0.40$. Work $W = \eta Q_1 = 0.40 \times 1000 = 400$ J. Heat rejected $Q_2 = Q_1 - W = 600$ J.
(b) As a refrigerator, $\alpha = \dfrac{Q_2}{W} = \dfrac{T_2}{T_1 - T_2} = \dfrac{300}{500-300} = \dfrac{300}{200} = 1.5$. So $1$ J of work pumps $1.5$ J of heat out of the cold space — note $\alpha$ can exceed $1$, unlike $\eta$. Cross-check: $\eta = 1 - 1/(1+\alpha)$? Here $1 - 1/2.5 = 0.6 \ne 0.4$ — they're *different machines' figures of merit*, don't conflate them; $\alpha_{\text{fridge}} = (1-\eta)/\eta = 0.6/0.4 = 1.5$. ✓

## Common traps

- **Sign conventions.** Physics (this chapter) uses $\Delta Q = \Delta U + \Delta W$ with $W$ = work done *by* the gas. Chemistry ([[chem-05-thermodynamics]]) uses $\Delta U = q + w$ with $w$ = work done *on* the system. Same physics, flipped sign on work — know which book you're in.
- **"Adiabatic" ≠ "isothermal."** Both can be expansions, but adiabatic means $Q=0$ (temperature *changes*); isothermal means $T$ fixed (heat flows). Students swap $PV=\text{const}$ and $PV^\gamma=\text{const}$ constantly.
- **$\Delta U = \mu C_V \Delta T$ works for *every* process**, not only isochoric — because $U=U(T)$ for an ideal gas. Forgetting this is the single most common error.
- **Carnot efficiency needs *kelvin*.** Plugging Celsius into $1 - T_2/T_1$ is wrong. Convert first.
- **Free expansion is special.** A gas expanding into vacuum does *no* work ($P_{\text{ext}}=0$) and exchanges no heat (insulated), so $\Delta U = 0$ and $T$ is unchanged for an ideal gas — *even though the volume changed*. It is not quasi-static, so you can't draw it as a curve or use $\int P\,\mathrm dV$.
- **Heat capacity isn't a single number for a gas.** Always ask "at constant $V$ or constant $P$?" — and along a weird path, use $C = C_V + R/(1-n)$.
- **Efficiency vs COP.** $\eta \le 1$ always; $\alpha$ can be (and usually is) greater than $1$. They are reciprocally related for a reversed Carnot machine but are not the same quantity.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — An ideal gas expands freely into a vacuum inside a perfectly insulated container. What happens to its temperature, and why?</summary>

It stays the **same**. No work is done ($P_{\text{ext}}=0 \Rightarrow W=0$) and no heat flows (insulated, $Q=0$), so $\Delta U = 0$; for an ideal gas $U=U(T)$, hence $\Delta T = 0$. (Real gases cool slightly — intermolecular forces — but that's beyond the ideal model.)

</details>

<details class="check"><summary>Checkpoint 2 — Why is the work done in an adiabatic compression greater (in magnitude) than in an isothermal compression between the same two volumes?</summary>

In adiabatic compression no heat escapes, so the gas heats up and its pressure rises faster — the adiabat is steeper, lying *above* the isotherm during compression. More area under the curve means more work must be done on the gas. ($PV^\gamma=$const with $\gamma>1$ falls/rises faster than $PV=$const.)

</details>

<details class="check"><summary>Checkpoint 3 — A Carnot engine between 400 K and 300 K is claimed to have 40% efficiency. Possible?</summary>

No. $\eta_{\text{Carnot}} = 1 - 300/400 = 0.25 = 25\%$, the *maximum* possible between these reservoirs. By Carnot's theorem no engine here can beat 25%, so 40% violates the second law.

</details>

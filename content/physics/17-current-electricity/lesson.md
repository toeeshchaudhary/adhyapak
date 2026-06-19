# Current Electricity

> Flip a switch and a lamp lights *instantly* — yet the electrons inside the wire are crawling slower than a snail, about a millimetre per second. This chapter resolves that paradox and hands you the toolkit (Ohm's law, Kirchhoff, bridges) to crack any DC circuit JEE can throw at you.

**Prerequisites:** [[phy-16-capacitance]]

## The big idea

In [[phy-15-electrostatics]] charges sat still and we asked *where the field points*. Now we let them **move**. A steady river of charge through a wire is an **electric current**, and almost everything in this chapter is about answering two questions: *how much charge flows*, and *what pushes it*.

The push is an electric field maintained inside the wire by a **battery**. Left alone, charges would rearrange until the field inside a conductor vanished (that's electrostatics). A battery is a pump that refuses to let that happen — it keeps shovelling charge "uphill" so a field, and hence a current, persists. The genius of the subject is that the messy microscopic chaos of $10^{29}$ jiggling electrons collapses into one clean, almost embarrassingly simple law: $V = IR$. Master that plus two bookkeeping rules (Kirchhoff's), and a circuit is just algebra.

## Build-up

### What current actually is

**Current** is the rate at which charge crosses a section of wire:

$$I = \frac{dq}{dt}, \qquad \text{(steady current) } I = \frac{q}{t}.$$

Unit: ampere, $1\text{ A} = 1\text{ C/s}$. Current is a **scalar** — even though we draw it with an arrow, currents add like numbers, not vectors (the arrow only tells you *along which wire*). By convention current points the way **positive** charge would move; in a metal the actual carriers are electrons drifting the *opposite* way.

A cell drives current round the **external** circuit from $+$ to $-$, and internally from $-$ to $+$. Crucially the circuit must be **closed** — break it anywhere and the steady current stops everywhere.

### Drift velocity — why electrons crawl but signals fly

With no field, conduction electrons rattle around at huge thermal speeds ($\sim 10^5\text{ m/s}$) in random directions, so their *average* velocity is zero — no net current. Switch on a field $\vec E$ and each electron feels $\vec a = -e\vec E/m$. But every $\sim\tau$ seconds (the **relaxation time**) it slams into an ion and forgets its acquired velocity. Averaging, electrons acquire a tiny steady **drift velocity**:

$$\vec v_d = -\frac{e\vec E}{m}\,\tau.$$

The current through a wire of cross-section $A$ with $n$ carriers per unit volume is

$$\boxed{I = n e A v_d}, \qquad \vec j = n e \vec v_d = \frac{I}{A}\hat n,$$

where $\vec j$ is the **current density**. The drift speed is laughably small ($\sim 1\text{ mm/s}$ for a few amps in copper). So why does a lamp light at once? Because the *field* — the "command to move" — propagates at nearly the speed of light through the wire. Every electron everywhere starts drifting almost simultaneously; you don't wait for one to travel the length of the wire. (Same reason a long pipe already full of water gushes the instant you open the tap.)

**Mobility** packages the drift response to the field:

$$\mu = \frac{|v_d|}{E} = \frac{e\tau}{m}, \qquad [\mu] = \text{m}^2\text{V}^{-1}\text{s}^{-1}.$$

### Ohm's law and resistance

Combine $I = neAv_d$ with $v_d = eE\tau/m$ and $E = V/l$. After a line of algebra:

$$\vec j = \frac{ne^2\tau}{m}\,\vec E \equiv \sigma\vec E \qquad(\text{microscopic Ohm's law}),$$

with **conductivity** $\sigma = ne^2\tau/m$ and **resistivity** $\rho = 1/\sigma = m/(ne^2\tau)$. Notice this is just $F=ma$ plus collisions — no new physics, yet it reproduces the experimental law

$$V = IR.$$

$R$ is the **resistance** (unit ohm, $\Omega = \text{V/A}$). It depends on the *shape*, not just the material:

$$\boxed{R = \rho\,\frac{l}{A}}.$$

Longer wire $\Rightarrow$ more collisions $\Rightarrow$ more resistance; fatter wire $\Rightarrow$ more parallel paths $\Rightarrow$ less. Resistivity $\rho$ is the intrinsic, geometry-free property of the material. **Trap-killer:** if you stretch a wire to new length, its *volume stays fixed* ($Al = $ const), so $R = \rho l^2 / (\text{volume})\propto l^2$ — stretching to double the length quadruples $R$, it does **not** merely double it.

> **Ohmic vs non-ohmic.** $V=IR$ defines $R$ for *any* device. Ohm's *law* is the stronger claim that $R$ is constant — the $I$–$V$ graph is a straight line through the origin. Diodes (one-way), filament bulbs ($R$ rises as it heats), and GaAs (multivalued) all break it; you'll meet diodes in [[phy-28-semiconductors]].

### Temperature dependence

Heat a metal and the ions jiggle harder, so $\tau$ drops and $\rho$ rises. Over a modest range it's linear:

$$\rho_T = \rho_0\big[1 + \alpha(T - T_0)\big], \qquad R_T = R_0\big[1 + \alpha(T - T_0)\big],$$

with $\alpha$ the **temperature coefficient of resistivity** ($\text{°C}^{-1}$). For metals $\alpha > 0$. For semiconductors $n$ rockets up with temperature, swamping the $\tau$ effect, so $\rho$ *falls* — $\alpha < 0$. Alloys like nichrome, manganin and constantan have near-zero $\alpha$, which is why standard resistors are wound from them. This kinetic-theory-flavoured picture of collisions echoes [[phy-12-kinetic-theory]].

### Energy and power

Each charge $dq$ drops through potential $V$ and loses PE $V\,dq$, dumped as heat into the lattice. Power dissipated:

$$\boxed{P = VI = I^2 R = \frac{V^2}{R}}.$$

This is **Joule heating** — the basis of heaters, fuses, and incandescent bulbs. Pick the form that matches what's *fixed*: for resistors in **series** (same $I$) use $P = I^2R$ (bigger $R$ gets hotter); in **parallel** (same $V$) use $P = V^2/R$ (smaller $R$ gets hotter). Energy is $W = Pt$; the commercial "unit" is the kilowatt-hour, $1\text{ kWh} = 3.6\times10^6\text{ J}$.

Power transmission wastes $P_c = P^2 R_c / V^2$ in the cables — hence the high voltages on transmission lines: crank $V$ up, current down, $I^2R_c$ loss plummets. (Stepping the voltage back down needs a transformer — see [[phy-21-ac]].)

### EMF and internal resistance

A real cell isn't a perfect source. Its **emf** $\varepsilon$ is the work done per unit charge by the chemical pump — equivalently, the terminal voltage on **open circuit** ($I=0$). But the electrolyte has **internal resistance** $r$, so when current $I$ flows, the **terminal voltage** is

$$V = \varepsilon - Ir.$$

(While *charging* — current forced backwards into the cell — it becomes $V = \varepsilon + Ir$.) Connect a load $R$:

$$I = \frac{\varepsilon}{R + r}, \qquad V = IR = \frac{\varepsilon R}{R+r}.$$

The cell delivers **maximum power to the load** when $R = r$ (maximum-power transfer), giving $P_{\max} = \varepsilon^2/4r$ at 50% efficiency. The biggest current possible is the short-circuit $I_{\max} = \varepsilon/r$.

### Combining resistors

**Series** (same current, voltages add):

$$R_{\text{eq}} = R_1 + R_2 + \cdots$$

**Parallel** (same voltage, currents add):

$$\frac{1}{R_{\text{eq}}} = \frac{1}{R_1} + \frac{1}{R_2} + \cdots, \qquad \text{two resistors: } R_{\text{eq}} = \frac{R_1 R_2}{R_1 + R_2}.$$

Parallel resistance is always *smaller* than the smallest branch. Current splits in inverse proportion to resistance (**current divider**): $I_1 = I\,\dfrac{R_2}{R_1+R_2}$.

### Combining cells

**Series** (same current through each): $\varepsilon_{\text{eq}} = \varepsilon_1 + \varepsilon_2 + \cdots$, $\;r_{\text{eq}} = r_1 + r_2 + \cdots$. (Reverse a cell and its emf enters with a minus sign.)

**Parallel** of two cells:

$$\varepsilon_{\text{eq}} = \frac{\varepsilon_1 r_2 + \varepsilon_2 r_1}{r_1 + r_2}, \qquad \frac{1}{r_{\text{eq}}} = \frac{1}{r_1} + \frac{1}{r_2}.$$

The slick way to remember it: $\dfrac{\varepsilon_{\text{eq}}}{r_{\text{eq}}} = \dfrac{\varepsilon_1}{r_1} + \dfrac{\varepsilon_2}{r_2}$ (the "short-circuit currents add").

### Kirchhoff's rules — the universal solver

When series/parallel reduction fails (bridges, ladders), use the two laws that *never* fail:

- **Junction rule (KCL):** $\displaystyle\sum I_{\text{in}} = \sum I_{\text{out}}$ at every node. (Conservation of charge — nothing piles up.)
- **Loop rule (KVL):** $\displaystyle\sum_{\text{closed loop}} \Delta V = 0.$ (Conservation of energy — potential is single-valued.)

**Sign bookkeeping for the loop rule** (this is where marks are lost): going *along* your assumed current through a resistor, the potential **drops** by $IR$ (write $-IR$); going *against* it, $+IR$. Crossing a cell from $-$ to $+$ terminal, gain $+\varepsilon$; from $+$ to $-$, $-\varepsilon$. Set up one equation per independent loop, solve. A negative answer just means you guessed that current's direction backwards — the magnitude is still right.

### Wheatstone bridge & meter bridge

Four resistors in a diamond, a galvanometer $G$ across one diagonal, a cell across the other. The bridge is **balanced** when $G$ reads zero ($I_g = 0$). Applying Kirchhoff to the two halves:

$$\boxed{\frac{P}{Q} = \frac{R}{S}} \qquad\left(\text{equivalently } \frac{R_1}{R_2} = \frac{R_3}{R_4}\right).$$

At balance, $B$ and $D$ sit at the same potential, so the galvanometer branch carries nothing and can be ignored — which lets you find the equivalent resistance of an otherwise nasty network. The **meter bridge** is a practical Wheatstone bridge: a $1\text{ m}$ resistance wire replaces two arms. With a known $R$ and the null point at length $\ell$ cm from one end, the unknown is

$$S = R\,\frac{(100 - \ell)}{\ell}.$$

The bridge is most sensitive when all four arms are comparable. This is core [[phy-29-practical-physics]] material.

### Potentiometer — measuring without drawing current

A potentiometer is a long uniform wire carrying a steady current from a driver cell, giving a **constant potential gradient** $k = V/L$ (volts per metre). To measure an unknown emf $\varepsilon$, you slide a jockey until the galvanometer nulls; at that **balance length** $\ell$, no current flows from the test cell, so

$$\varepsilon = k\ell.$$

Because it draws **zero current at balance**, the potentiometer reads the *true* emf, not the terminal voltage — its superpower over a voltmeter (which always draws a little current and thus reads $\varepsilon - Ir$). Comparing two cells: $\dfrac{\varepsilon_1}{\varepsilon_2} = \dfrac{\ell_1}{\ell_2}$. To measure **internal resistance**, balance the open cell (length $\ell_1$), then shunt it with $R$ and rebalance (length $\ell_2$):

$$r = R\left(\frac{\ell_1 - \ell_2}{\ell_2}\right).$$

### Galvanometer, ammeter, voltmeter

A galvanometer of resistance $G$ deflects full-scale at a tiny current $I_g$. To make it an **ammeter** (reads up to $I$), bolt a small **shunt** $S$ in parallel to bypass the excess: $S = \dfrac{I_g\,G}{I - I_g}$. An ideal ammeter has *zero* resistance and goes in **series**. To make a **voltmeter** (reads up to $V$), add a large series resistance $R = \dfrac{V}{I_g} - G$. An ideal voltmeter has *infinite* resistance and goes in **parallel**. (The galvanometer's inner workings live in [[phy-18-moving-charges-magnetism]].)

### RC circuits — charging through a resistor

Hook a capacitor (see [[phy-16-capacitance]]) to a cell through a resistor and charge builds up gradually as the growing capacitor voltage fights the emf:

$$q(t) = C\varepsilon\left(1 - e^{-t/RC}\right), \qquad I(t) = \frac{\varepsilon}{R}\,e^{-t/RC}.$$

**Discharging:** $q(t) = q_0\,e^{-t/RC}$. The product $\tau = RC$ is the **time constant** — the time to reach $\sim 63\%$ of full charge (or decay to $37\%$). At $t=0$ a capacitor acts like a plain wire (uncharged $\Rightarrow$ no back-voltage); after a long time ($t\gg RC$) it's **fully charged and carries no current** — it behaves like an open switch. Those two limiting tricks crack most "find the steady-state / initial current" problems instantly. The exponential and its half-life echo the decay maths of [[chem-10-kinetics]].

## Worked examples

**Example 1 — drift speed reality check.** A copper wire of cross-section $1.0\times10^{-7}\text{ m}^2$ carries $1.5\text{ A}$. With $n = 8.5\times10^{28}\text{ m}^{-3}$, find $v_d$.

$$v_d = \frac{I}{neA} = \frac{1.5}{(8.5\times10^{28})(1.6\times10^{-19})(1.0\times10^{-7})} \approx 1.1\times10^{-3}\text{ m/s}.$$

About $1\text{ mm/s}$ — slower than a snail, yet the bulb lights instantly because the field (not the electrons) carries the "go" signal at $\sim c$.

**Example 2 — terminal voltage and power.** A cell of emf $\varepsilon = 6\text{ V}$, internal resistance $r = 0.5\,\Omega$, drives a $5.5\,\Omega$ resistor. Find $I$, terminal voltage $V$, power in $R$, and the load for maximum power.

$$I = \frac{\varepsilon}{R+r} = \frac{6}{6} = 1\text{ A}, \quad V = IR = 5.5\text{ V}, \quad P_R = I^2 R = 5.5\text{ W}.$$

Maximum power transfer needs $R = r = 0.5\,\Omega$, giving $P_{\max} = \dfrac{\varepsilon^2}{4r} = \dfrac{36}{2} = 18\text{ W}$. Notice the $5.5\,\Omega$ load is *not* the max-power condition — efficiency and max power are different goals.

**Example 3 — Kirchhoff network.** Two cells: $\varepsilon_1 = 10\text{ V}$ (left) and $\varepsilon_2 = 4\text{ V}$ (right) oppose each other, joined by a middle branch with $R = 2\,\Omega$; each cell has a $1\,\Omega$ resistor in its branch. Let $I_1$ leave the $10\text{ V}$ cell, $I_2$ leave the $4\text{ V}$ cell, both feeding the middle resistor, so middle current $= I_1 + I_2$ downward.

Junction: middle current $= I_1 + I_2$.
Left loop: $10 - I_1(1) - (I_1+I_2)(2) = 0 \Rightarrow 3I_1 + 2I_2 = 10$.
Right loop: $4 - I_2(1) - (I_1+I_2)(2) = 0 \Rightarrow 2I_1 + 3I_2 = 4$.

Subtract the two loop equations: $I_1 - I_2 = 6$. Solve the pair — multiply first by 3, second by 2: $9I_1+6I_2=30$, $4I_1+6I_2=8$, subtract $\Rightarrow 5I_1 = 22 \Rightarrow I_1 = 4.4\text{ A}$, then $I_2 = (10 - 3(4.4))/2 = -1.6\text{ A}$. The negative $I_2$ means the $4\text{ V}$ cell is actually being *charged* — current flows into it. Middle current $= 4.4 - 1.6 = 2.8\text{ A}$.

**Example 4 — meter bridge.** In a meter bridge the unknown $S$ is in the right gap, a known $R = 4\,\Omega$ in the left gap. The balance point is at $\ell = 40\text{ cm}$ from the left end. Find $S$.

$$\frac{R}{S} = \frac{\ell}{100-\ell} \;\Rightarrow\; S = R\,\frac{100-\ell}{\ell} = 4\times\frac{60}{40} = 6\,\Omega.$$

If you then learn the wire end-resistances introduce error, you'd swap $R$ and $S$ and average — that's the JEE-Advanced refinement, but $6\,\Omega$ is the clean answer.

## Common traps

- **Stretching a wire:** $R\propto l^2$ (volume fixed), *not* $\propto l$. Equivalently $R\propto 1/A^2$. Doubling length $\Rightarrow$ $4\times$ resistance.
- **Emf $\ne$ terminal voltage.** A voltmeter across a working cell reads $\varepsilon - Ir$, *less* than emf. Only on open circuit (or with a potentiometer) do you measure the true emf. While charging, terminal voltage *exceeds* emf.
- **Sign errors in the loop rule.** Drops are $-IR$ along the current; cells add $+\varepsilon$ entering at $-$. Pick a consistent loop direction and stick to it. A negative current is fine — it just means your guessed arrow was backwards.
- **Which power formula?** Series (same $I$): larger $R$ dissipates more ($I^2R$). Parallel (same $V$): smaller $R$ dissipates more ($V^2/R$). Mixing these up is a classic "which bulb glows brighter" blunder.
- **Adding cells in parallel:** the emf does **not** add. Identical cells in parallel give the *same* emf but lower internal resistance (more current capacity). Series cells add emf.
- **Ideal meters:** ammeter = zero resistance, in series; voltmeter = infinite resistance, in parallel. Putting an ammeter in parallel short-circuits it (and can destroy it).
- **Capacitor at steady state carries no current** — in DC, after a long time treat a charged capacitor branch as an open circuit; at $t=0$ (uncharged) treat it as a wire.
- **Balanced Wheatstone bridge:** when $P/Q = R/S$, the galvanometer arm carries *no current* and can be deleted — only then. Don't delete it for an unbalanced bridge.

## Checkpoints

<details class="check"><summary>A wire is stretched until its length doubles (volume conserved). By what factor does its resistance change?</summary>

$\times 4$. With volume fixed, $R = \rho l/A = \rho l^2/V \propto l^2$, so doubling $l$ gives $2^2 = 4$ times the resistance. (The cross-section also halves, compounding the effect.)

</details>

<details class="check"><summary>A cell of emf $\varepsilon$ and internal resistance $r$ is short-circuited (load $R=0$). What is the terminal voltage and the current?</summary>

$I = \varepsilon/r$ (maximum), and terminal voltage $V = \varepsilon - Ir = 0$. All the cell's energy is dumped inside the cell itself — which is why short circuits overheat batteries.

</details>

<details class="check"><summary>Why does a potentiometer measure the true emf of a cell while a voltmeter cannot?</summary>

At balance the potentiometer draws **zero current** from the test cell, so there's no $Ir$ drop and $V = \varepsilon$ exactly. A voltmeter always draws a small current, so it reads $\varepsilon - Ir < \varepsilon$. Zero-current measurement is the potentiometer's whole advantage.

</details>

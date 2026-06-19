# Chemical Equilibrium

> Open a soda bottle and it goes "psssh" — dissolved $\text{CO}_2$ rushing out to find a new balance with the air; Haber's ammonia plants, feeding half the planet's crops, are nothing but engineers nudging one tireless tug-of-war between $\text{N}_2 + \text{H}_2$ and $\text{NH}_3$. Equilibrium is that balance point where the forward and backward reactions never stop — they just *cancel*.

**Prerequisites:** [[chem-05-thermodynamics]]

## The big idea

Most reactions don't run to completion and then sit dead. They are **reversible**: products turn back into reactants even as reactants turn into products. Picture two crews bailing water between two boats. At first crew A bails fast (lots of reactant), crew B barely moves (no product yet). As product piles up, B speeds up and A slows down. Eventually **both bail at exactly the same rate** — the water level in each boat stops changing, *even though both crews are still working furiously*.

That frozen-looking, still-busy state is **dynamic equilibrium**:

$$\text{rate}_{\text{forward}} = \text{rate}_{\text{backward}}$$

Two things to lock in immediately:

- **Dynamic, not static.** Nothing has stopped. We know this because if you drop radioactive sugar into a saturated *non*-radioactive sugar solution, the radioactivity spreads into the solid crystals — molecules are still crossing both ways. Haber's plant proved it with deuterium: start with $\text{D}_2$ instead of $\text{H}_2$ and the D atoms scramble through all of $\text{NH}_3$, $\text{NH}_2\text{D}$, $\text{NHD}_2$, $\text{ND}_3$. If the reaction had truly *stopped*, no scrambling would happen.
- **Constant macroscopic properties.** Concentrations, colour, pressure, density — all freeze. You can reach the *same* equilibrium mixture from either side (start with reactants, or start with products). That's the fingerprint of true equilibrium.

The whole chapter is then one question: *at that balance point, what is the relationship between the amounts of everything?* The answer is a single number, the **equilibrium constant**.

## Build-up

### Physical equilibria — warming up the idea

Before reactions, the same logic governs phase changes in a **closed** container (an open one can never equilibrate — stuff escapes):

- **Liquid $\rightleftharpoons$ vapour:** $\text{H}_2\text{O}(l) \rightleftharpoons \text{H}_2\text{O}(g)$. Rate of evaporation = rate of condensation. The constant pressure reached is the **vapour pressure**, fixed at a given temperature. (This is the foundation under [[chem-12-solutions]]: Raoult's law, boiling point elevation.)
- **Solid $\rightleftharpoons$ liquid:** coexist only at one temperature (the melting point) at $1$ atm.
- **Solid $\rightleftharpoons$ vapour:** $\text{I}_2(s) \rightleftharpoons \text{I}_2(g)$ (sublimation).
- **Gas in liquid:** $\text{CO}_2(g) \rightleftharpoons \text{CO}_2(aq)$ — Henry's law, the soda bottle. (Also [[chem-12-solutions]].)
- **Gas $\rightleftharpoons$ gas:** two gases can sit in equilibrium too — e.g. $2\text{NO}_2(g) \rightleftharpoons \text{N}_2\text{O}_4(g)$, both in the same gas phase. (This one straddles the line into chemical equilibrium, but the "gas-gas" balance is the same dynamic idea.)

The takeaway: equilibrium is universal, dynamic, and reached only in a closed system.

### The law of mass action — where $K$ comes from

For a general reversible reaction at equilibrium

$$a\text{A} + b\text{B} \rightleftharpoons c\text{C} + d\text{D}$$

Guldberg and Waage (1864) found experimentally that one combination of equilibrium concentrations stays constant no matter what initial amounts you start with:

$$K_c = \frac{[\text{C}]^c \, [\text{D}]^d}{[\text{A}]^a \, [\text{B}]^b}$$

Products on top, reactants on the bottom, each raised to its **stoichiometric coefficient**. This is the **Law of Chemical Equilibrium**, and $K_c$ is the **equilibrium constant** (subscript $c$ = concentrations in $\text{mol L}^{-1}$). Square brackets always mean *equilibrium* molar concentration here.

Why *these* powers? You can verify it from data. For $\text{H}_2 + \text{I}_2 \rightleftharpoons 2\text{HI}$, the ratio $[\text{HI}]/[\text{H}_2][\text{I}_2]$ wanders all over the place across experiments, but $[\text{HI}]^2/[\text{H}_2][\text{I}_2]$ nails the same constant every time. The exponents *are* the coefficients.

> **A microscopic sanity check.** If forward and reverse steps were elementary, $\text{rate}_f = k_f[\text{A}]^a[\text{B}]^b$ and $\text{rate}_b = k_b[\text{C}]^c[\text{D}]^d$. Setting them equal gives $K_c = k_f/k_b$. This is *why* equilibrium constant and rates are cousins — but $K_c$ itself says **nothing about how fast** equilibrium is reached. That's [[chem-10-kinetics]]'s job. A reaction with a huge $K$ can still be glacially slow (that's why $\text{SO}_2 \to \text{SO}_3$ needs a catalyst).

### Rules for manipulating $K$

These four are constant exam fodder:

1. **Reverse the reaction** $\Rightarrow$ invert: $K_c' = 1/K_c$.
2. **Multiply all coefficients by $n$** $\Rightarrow$ raise to the power: $K_c''' = K_c^{\,n}$. (So halving coefficients gives $\sqrt{K_c}$.)
3. **Add two reactions** $\Rightarrow$ multiply their constants: $K = K_1 \times K_2$ (Hess's law for $K$, mirroring enthalpy addition in [[chem-05-thermodynamics]]).
4. $K$ depends **only on temperature** — never on initial concentrations, pressure, or a catalyst.

Because the value changes when you rewrite the equation, **always quote $K$ alongside its balanced equation.**

### $K_p$ — the partial-pressure version for gases

For gas reactions it's tidier to use partial pressures:

$$K_p = \frac{(p_\text{C})^c \, (p_\text{D})^d}{(p_\text{A})^a \, (p_\text{B})^b}$$

Since $p = \dfrac{n}{V}RT = [\text{gas}]\,RT$ for an ideal gas (see [[chem-02-states-of-matter]]), substitute to get the master link:

$$\boxed{K_p = K_c \,(RT)^{\Delta n}}, \qquad \Delta n = (\text{moles of gaseous products}) - (\text{moles of gaseous reactants})$$

**Derivation:** each pressure becomes $[\,]\,RT$, so the $RT$ factors collect to a net power of $(c+d) - (a+b) = \Delta n$.

- If $\Delta n = 0$ (e.g. $\text{H}_2 + \text{I}_2 \rightleftharpoons 2\text{HI}$), then $K_p = K_c$.
- For $\text{N}_2 + 3\text{H}_2 \rightleftharpoons 2\text{NH}_3$, $\Delta n = 2 - 4 = -2$, so $K_p = K_c (RT)^{-2}$.

Use $R = 0.0831\ \text{bar L mol}^{-1}\text{K}^{-1}$ (pressures in **bar**, the standard state) — or $0.0821\ \text{atm L mol}^{-1}\text{K}^{-1}$ if the problem is in atm. Count *only gaseous* species in $\Delta n$.

> **Units & dimensionlessness.** Strictly, $K$ is built from *activities* (each concentration divided by the standard state $1\ \text{M}$, each pressure divided by $1\ \text{bar}$), so the "true" thermodynamic $K$ is **dimensionless**. In practice we often carry units (e.g. $K_c$ in $\text{mol L}^{-1}$ when $\Delta n \ne 0$). For the $\Delta G^\circ = -RT\ln K$ relation below, $K$ **must** be the dimensionless one.

### Heterogeneous equilibria — leave out pure solids and liquids

When phases differ, the concentration of a **pure solid or pure liquid is constant** (independent of amount), so it's folded into $K$ and **never appears**. For limestone roasting:

$$\text{CaCO}_3(s) \rightleftharpoons \text{CaO}(s) + \text{CO}_2(g) \qquad K_c = [\text{CO}_2], \quad K_p = p_{\text{CO}_2}$$

Both solids vanish from the expression. (But they must still be *physically present* for equilibrium to exist.) Same trick for $\text{C}(s) + \text{CO}_2(g) \rightleftharpoons 2\text{CO}(g)$, where only gases appear. This is exactly the logic behind solubility product $K_{sp}$ in [[chem-07-ionic-equilibrium]].

### What the magnitude of $K$ tells you

$K$ measures **how far** a reaction goes (extent), *not how fast*:

- $K > 10^3$: products dominate — essentially complete. ($\text{H}_2 + \text{Cl}_2 \rightleftharpoons 2\text{HCl}$, $K_c = 4 \times 10^{31}$.)
- $K < 10^{-3}$: reactants dominate — barely proceeds. ($\text{N}_2 + \text{O}_2 \rightleftharpoons 2\text{NO}$, $K_c \approx 5 \times 10^{-31}$.)
- $10^{-3} \le K \le 10^3$: appreciable amounts of both at equilibrium.

### Reaction quotient $Q$ — which way will it go?

$Q$ has the **exact same formula** as $K$, but uses concentrations/pressures at *any* moment, not necessarily equilibrium:

$$Q_c = \frac{[\text{C}]^c[\text{D}]^d}{[\text{A}]^a[\text{B}]^b} \quad \text{(at any instant)}$$

Compare $Q$ to $K$ like a compass:

- $Q < K$: too few products $\Rightarrow$ reaction runs **forward** (left $\to$ right).
- $Q > K$: too many products $\Rightarrow$ reaction runs **backward** (right $\to$ left).
- $Q = K$: **already at equilibrium**, no net change.

(Mnemonic: $Q$ chases $K$. Whatever direction makes $Q$ move toward $K$ is the direction the reaction takes.)

### The thermodynamic bridge — $K$ and Gibbs energy

This is the chapter's deepest link to [[chem-05-thermodynamics]]. The Gibbs energy at any instant is

$$\Delta G = \Delta G^\circ + RT \ln Q$$

At equilibrium $\Delta G = 0$ and $Q = K$, so $0 = \Delta G^\circ + RT \ln K$, giving the two crown jewels:

$$\boxed{\Delta G^\circ = -RT \ln K} \qquad\Longleftrightarrow\qquad \boxed{K = e^{-\Delta G^\circ / RT}}$$

Read it physically:

- $\Delta G^\circ < 0 \Rightarrow K > 1$ — products favoured (spontaneous in the standard sense).
- $\Delta G^\circ > 0 \Rightarrow K < 1$ — reactants favoured.
- $\Delta G^\circ = 0 \Rightarrow K = 1$.

Combine with $\Delta G^\circ = \Delta H^\circ - T\Delta S^\circ$ and you get the **van't Hoff** temperature dependence, $\ln K = -\dfrac{\Delta H^\circ}{RT} + \dfrac{\Delta S^\circ}{R}$, which underpins the temperature rule below and reappears in [[chem-09-electrochemistry]] (Nernst equation: $\Delta G^\circ = -nFE^\circ$).

### Le Chatelier's principle — how to *push* the balance

> *If a system at equilibrium is disturbed, it shifts in the direction that counteracts the disturbance.*

A qualitative master-rule. Apply it through $Q$ vs $K$ whenever you can — it makes the answer fall out automatically.

**(1) Concentration.** Add a reactant (or remove a product) $\Rightarrow$ $Q$ drops below $K$ $\Rightarrow$ shift **forward**. Remove a reactant (or add a product) $\Rightarrow$ shift backward. Industrially: continuously *removing* $\text{NH}_3$ (liquefy it) or $\text{CO}_2$ (let it escape the kiln) drags the reaction to completion. $K$ itself is **unchanged** — only the position shifts.

**(2) Pressure / volume.** Only matters when $\Delta n_{\text{gas}} \ne 0$. **Increase pressure (compress)** $\Rightarrow$ shift toward the **side with fewer gas moles**. For $\text{N}_2 + 3\text{H}_2 \rightleftharpoons 2\text{NH}_3$ ($4 \to 2$ mol), high pressure favours $\text{NH}_3$. If $\Delta n_{\text{gas}} = 0$, pressure has no effect. $K$ unchanged.

**(3) Inert gas added at constant volume.** **No effect.** Partial pressures and concentrations of the real species are untouched — $Q$ doesn't move. *But* adding inert gas at **constant pressure** forces the volume up, dilutes everything, and shifts toward the side with **more** gas moles (same as lowering pressure). Read the wording carefully.

**(4) Temperature — the only factor that changes $K$ itself.** Treat heat as a reagent:

- **Exothermic** ($\Delta H < 0$): heat is a "product." Raising $T$ shifts **backward**, so $K$ **decreases**. (Why ammonia synthesis wants *low* $T$ for yield — but then needs a catalyst to go fast enough.)
- **Endothermic** ($\Delta H > 0$): heat is a "reactant." Raising $T$ shifts **forward**, $K$ **increases**.

Demo: $2\text{NO}_2(g) \rightleftharpoons \text{N}_2\text{O}_4(g)$ ($\Delta H < 0$) — cool it and the brown $\text{NO}_2$ fades to colourless $\text{N}_2\text{O}_4$; heat it and the brown deepens.

**(5) Catalyst.** Speeds up **forward and reverse equally** — lowers the activation energy of both by the same amount. It helps you reach equilibrium *faster* but **does not shift the position** and **does not change $K$**. ($\text{V}_2\text{O}_5$ in the contact process, Fe in Haber — purely kinetic helpers; more in [[chem-10-kinetics]].)

### Degree of dissociation $\alpha$

For dissociations like $\text{PCl}_5 \rightleftharpoons \text{PCl}_3 + \text{Cl}_2$ or $\text{N}_2\text{O}_4 \rightleftharpoons 2\text{NO}_2$, let $\alpha$ = fraction dissociated. Starting from $1$ mol of $\text{A} \rightleftharpoons n\text{B}$ in volume $V$ at total pressure $P$, a tidy general result for $\text{N}_2\text{O}_4 \rightleftharpoons 2\text{NO}_2$ type is

$$K_p = \frac{4\alpha^2}{1-\alpha^2}\,P$$

showing directly that raising $P$ suppresses $\alpha$ (Le Chatelier, fewer-moles side). This $\alpha$ machinery is the same engine you'll use for the van't Hoff factor in [[chem-12-solutions]] and weak-acid dissociation in [[chem-07-ionic-equilibrium]].

## Worked examples

**Example 1 — write and compute $K_c$.** At $500\ \text{K}$, $[\text{N}_2] = 1.5\times10^{-2}\ \text{M}$, $[\text{H}_2] = 3.0\times10^{-2}\ \text{M}$, $[\text{NH}_3] = 1.2\times10^{-2}\ \text{M}$ for $\text{N}_2 + 3\text{H}_2 \rightleftharpoons 2\text{NH}_3$. Find $K_c$.

$$K_c = \frac{[\text{NH}_3]^2}{[\text{N}_2][\text{H}_2]^3} = \frac{(1.2\times10^{-2})^2}{(1.5\times10^{-2})(3.0\times10^{-2})^3} = \frac{1.44\times10^{-4}}{4.05\times10^{-7}} \approx 3.6\times10^{2}.$$

$K_c$ is large $\Rightarrow$ products favoured at this temperature.

**Example 2 — $K_p$ from $K_c$.** For $2\text{NOCl}(g) \rightleftharpoons 2\text{NO}(g) + \text{Cl}_2(g)$, $K_c = 3.75\times10^{-6}$ at $1069\ \text{K}$. Find $K_p$.

$\Delta n = (2+1) - 2 = +1$, so

$$K_p = K_c(RT)^{\Delta n} = 3.75\times10^{-6} \times (0.0831 \times 1069)^1 = 3.75\times10^{-6}\times 88.8 \approx 3.3\times10^{-4}.$$

**Example 3 — ICE table with a quadratic.** $3.00\ \text{mol}$ of $\text{PCl}_5$ in a $1\ \text{L}$ vessel at $380\ \text{K}$; $K_c = 1.80$. Find the equilibrium composition for $\text{PCl}_5 \rightleftharpoons \text{PCl}_3 + \text{Cl}_2$.

Let $x$ mol $\text{L}^{-1}$ dissociate. ICE:

| | $\text{PCl}_5$ | $\text{PCl}_3$ | $\text{Cl}_2$ |
|---|---|---|---|
| Initial | $3.0$ | $0$ | $0$ |
| Equil. | $3.0-x$ | $x$ | $x$ |

$$K_c = \frac{[\text{PCl}_3][\text{Cl}_2]}{[\text{PCl}_5]} = \frac{x^2}{3.0-x} = 1.80 \;\Rightarrow\; x^2 + 1.8x - 5.4 = 0.$$

By the quadratic formula (see [[math-03-quadratic-equations]]), $x = \dfrac{-1.8 + \sqrt{3.24 + 21.6}}{2} = \dfrac{-1.8+4.98}{2} = 1.59$. Reject the negative root (no negative concentration). So $[\text{PCl}_5] = 1.41\ \text{M}$, $[\text{PCl}_3] = [\text{Cl}_2] = 1.59\ \text{M}$.

**Example 4 — $\Delta G^\circ$ and direction.** Sucrose hydrolysis $\text{Sucrose} + \text{H}_2\text{O} \rightleftharpoons \text{Glucose} + \text{Fructose}$ has $K_c = 2\times10^{13}$ at $300\ \text{K}$. (a) Find $\Delta G^\circ$. (b) If at some instant $Q = 5\times10^{14}$, which way does it go?

(a) $\Delta G^\circ = -RT\ln K_c = -(8.314)(300)\ln(2\times10^{13}) = -(2494)(30.6) \approx -7.6\times10^{4}\ \text{J mol}^{-1} = -76\ \text{kJ mol}^{-1}.$ Strongly product-favoured, consistent with the huge $K$.

(b) $Q = 5\times10^{14} > K = 2\times10^{13}$, so $Q > K$ $\Rightarrow$ reaction runs **backward** (re-forms sucrose) until $Q$ falls to $K$. (Check via $\Delta G = \Delta G^\circ + RT\ln Q > 0$ here, confirming the reverse direction is spontaneous.)

## Common traps

- **Including pure solids/liquids in $K$.** $\text{CaCO}_3(s)$ and $\text{CaO}(s)$ do **not** appear; only $p_{\text{CO}_2}$ does. Same for the solvent in dilute aqueous reactions.
- **Forgetting $K$ depends on how you wrote the equation.** Reverse it $\to 1/K$; double the coefficients $\to K^2$. A bare number means nothing without its balanced equation.
- **Thinking a catalyst increases yield.** It only changes *speed*; equilibrium position and $K$ are untouched. Likewise, $K$ is **independent of initial concentrations and of pressure** — only $T$ changes $K$.
- **$\Delta n$ counting.** Use **gas moles only** (skip solids/liquids), and it's products minus reactants. A wrong sign on $\Delta n$ flips $K_p/K_c$.
- **Inert gas confusion.** Constant *volume* $\to$ no effect. Constant *pressure* $\to$ shifts like a pressure drop (toward more gas moles). The exam hinges on which is held fixed.
- **Units in $\ln K$.** $\Delta G^\circ = -RT\ln K$ needs the **dimensionless** $K$; use $R = 8.314\ \text{J mol}^{-1}\text{K}^{-1}$ and watch kJ vs J.
- **Pressure on $\Delta n_{\text{gas}} = 0$ reactions.** Compressing $\text{H}_2 + \text{I}_2 \rightleftharpoons 2\text{HI}$ does *nothing* to the position — equal gas moles on both sides.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — For $\text{N}_2(g)+3\text{H}_2(g)\rightleftharpoons 2\text{NH}_3(g)$, you compress the equilibrium mixture into half the volume. Which way does it shift, and does $K$ change?</summary>

Shifts **forward** (toward $\text{NH}_3$): the forward side has $2$ gas moles vs $4$ on the reactant side, so the system relieves the pressure rise by going to fewer moles. $K$ is **unchanged** — pressure never alters $K$ (only $T$ does).

</details>

<details class="check"><summary>Checkpoint 2 — A reaction has $K_c = 50$. At a moment, $Q_c = 200$. Direction? And what's the sign of $\Delta G$ at that instant?</summary>

$Q_c > K_c$ $\Rightarrow$ reaction proceeds **backward** (toward reactants) until $Q$ drops to $50$. Since $\Delta G = RT\ln(Q/K)$ and $Q/K > 1$, $\Delta G > 0$ — forward is non-spontaneous, reverse is spontaneous.

</details>

<details class="check"><summary>Checkpoint 3 — For an exothermic reaction, you raise the temperature. What happens to $K$ and to the yield of product? Why?</summary>

Both **decrease**. Treat heat as a product: adding heat shifts equilibrium backward, lowering $K$ and the product yield. (Mathematically, van't Hoff: $\Delta H<0 \Rightarrow \ln K$ falls as $T$ rises.) This is the central tension in the Haber process — low $T$ helps yield but kills rate, so a catalyst plus moderate $T$ is the compromise.

</details>

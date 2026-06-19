# Ionic Equilibrium

> The lemon you squeezed, the antacid that calmed your stomach, the way your blood holds its pH at $7.4$ no matter what you eat — all of it is the same equilibrium math, just played out by ions in water. This chapter teaches you to predict whether a solution is acidic, basic, or buffered, and *by exactly how much*.

**Prerequisites:** [[chem-06-equilibrium]] , [[found-05-logarithms]]

## The big idea

[[chem-06-equilibrium]] taught you that reversible reactions settle at a balance governed by an equilibrium constant $K$. **Ionic equilibrium is that same idea, applied to ions in water** — mostly to the splitting (ionization) of acids, bases, salts, and water itself.

Here's the one mental picture that unlocks the whole chapter: when you dissolve something in water, it sets up a tug-of-war between **staying together** (molecule) and **breaking apart** (ions). A *strong* acid loses the tug almost completely — it falls apart. A *weak* acid mostly holds together, with only a tiny fraction ionized at any instant. The equilibrium constant for that splitting tells you exactly what fraction breaks apart, and from that you can compute the one number everyone cares about: the **pH**.

Everything else — buffers, salt hydrolysis, solubility — is just bookkeeping on the same equilibrium constant. Master the weak-acid setup and you've mastered $90\%$ of the chapter.

## Build-up

### Acids and bases: three lenses

There are three definitions, each broader than the last.

**Arrhenius:** an acid releases $\text{H}^+$ in water, a base releases $\text{OH}^-$. Simple, but it only works in water and can't explain why $\text{NH}_3$ (no $\text{OH}$ in it) is basic.

**Brønsted–Lowry** (the workhorse for JEE): an **acid is a proton ($\text{H}^+$) donor**, a **base is a proton acceptor**. When an acid $\text{HA}$ donates its proton, what's left ($\text{A}^-$) can accept it back — so $\text{A}^-$ is a base, called the **conjugate base**. An acid–base pair differing by exactly one proton is a **conjugate pair**:

$$\text{HA} + \text{H}_2\text{O} \rightleftharpoons \text{H}_3\text{O}^+ + \text{A}^-$$

Here $\text{HA}/\text{A}^-$ and $\text{H}_3\text{O}^+/\text{H}_2\text{O}$ are the two conjugate pairs. The crucial rule:

> **A strong acid has a weak conjugate base, and vice versa.** $\text{HCl}$ is strong, so $\text{Cl}^-$ is a feeble base. $\text{CH}_3\text{COOH}$ is weak, so $\text{CH}_3\text{COO}^-$ is a decent base (this is *exactly* why a sodium acetate solution is basic — foreshadowing hydrolysis).

Water is **amphoteric**: it can donate a proton (acting as acid) or accept one (acting as base), depending on its partner.

**Lewis** (the broadest): an **acid is an electron-pair acceptor**, a **base is an electron-pair donor**. This lets species with no proton at all qualify — $\text{BF}_3$, $\text{AlCl}_3$, and metal cations like $\text{Fe}^{3+}$ are Lewis acids; $\text{NH}_3$, $\text{H}_2\text{O}$, $\text{OH}^-$, $\text{Cl}^-$ are Lewis bases. This idea is the backbone of [[chem-20-coordination]] (a complex is a Lewis acid–base adduct) and of electrophile/nucleophile reasoning in [[chem-24-goc]].

### Electrolytes: strong vs. weak

Before we talk about acids specifically, one umbrella word. An **electrolyte** is any substance that, when dissolved in water, breaks into ions and so lets the solution conduct electricity. (Sugar dissolves but stays as whole molecules — it conducts nothing, so it's a *non*-electrolyte.) Electrolytes come in two flavours, and the split is exactly the tug-of-war from the big idea:

- A **strong electrolyte** ionizes almost completely — nearly every formula unit falls apart into ions. Strong acids ($\text{HCl}$, $\text{HNO}_3$, $\text{H}_2\text{SO}_4$), strong bases ($\text{NaOH}$, $\text{KOH}$), and most soluble salts ($\text{NaCl}$) are strong electrolytes.
- A **weak electrolyte** ionizes only partly — at any instant most of it sits as intact molecules, with a small fraction split into ions, the two in equilibrium. Weak acids ($\text{CH}_3\text{COOH}$), weak bases ($\text{NH}_3$), and water itself are weak electrolytes.

This single distinction decides which tool you reach for: a strong electrolyte's ion concentrations come straight from its molarity (no $K$ needed), while a weak electrolyte demands the equilibrium-constant machinery ($K_a$, $K_b$, Ostwald's law) that fills the rest of this chapter.

### The self-ionization of water and $K_w$

Even pure water conducts a whisper of current, because water reacts with itself:

$$2\,\text{H}_2\text{O} \rightleftharpoons \text{H}_3\text{O}^+ + \text{OH}^-$$

The equilibrium constant, with the (constant) concentration of liquid water folded in, is the **ionic product of water**:

$$K_w = [\text{H}^+][\text{OH}^-]$$

At $298\text{ K}$, $K_w = 1.0\times 10^{-14}$. In pure water $[\text{H}^+] = [\text{OH}^-] = \sqrt{K_w} = 10^{-7}\text{ M}$. This relation holds in **any** aqueous solution: add acid and $[\text{H}^+]$ rises, forcing $[\text{OH}^-]$ down so the product stays $10^{-14}$. Because ionization of water is endothermic, $K_w$ rises with temperature (Le Chatelier — see [[chem-06-equilibrium]]), so neutral pH is below $7$ in hot water.

### The pH scale — logarithms to the rescue

Concentrations span huge ranges ($1\text{ M}$ down to $10^{-14}\text{ M}$), so we compress them with [[found-05-logarithms]]:

$$\text{pH} = -\log_{10}[\text{H}^+], \qquad \text{pOH} = -\log_{10}[\text{OH}^-]$$

Take $-\log$ of $K_w = [\text{H}^+][\text{OH}^-]$:

$$\boxed{\text{pH} + \text{pOH} = 14 \quad (\text{at } 298\text{ K})}$$

Neutral is $\text{pH} = 7$, acidic is $<7$, basic is $>7$. Each unit of pH is a *tenfold* change in $[\text{H}^+]$ — pH $3$ is ten times more acidic than pH $4$. The same $\text{p}(\cdot) = -\log(\cdot)$ trick names $\text{p}K_a = -\log K_a$, $\text{p}K_b = -\log K_b$, $\text{p}K_w = 14$.

### Strong acids and bases — full ionization

A strong acid (e.g. $\text{HCl}$, $\text{HNO}_3$, $\text{H}_2\text{SO}_4$) ionizes essentially $100\%$, so $[\text{H}^+] \approx$ the acid's molarity. For $0.01\text{ M}\ \text{HCl}$: $[\text{H}^+] = 10^{-2}$, pH $=2$. Likewise a strong base gives $[\text{OH}^-] \approx$ its molarity.

> **Watch the dilute limit.** For $10^{-8}\text{ M}\ \text{HCl}$ you *cannot* say pH $= 8$ (that would make a strong acid basic!). Water's own $\text{H}^+$ now dominates. The fix is to count *every* source of $\text{H}^+$: the acid contributes $C$, and water contributes another $K_w/[\text{H}^+]$ (whatever $\text{OH}^-$ water makes, it makes the same amount of $\text{H}^+$). Adding both gives $[\text{H}^+] = C + \dfrac{K_w}{[\text{H}^+]}$, which you solve as a quadratic; the answer is a pH just slightly below $7$.

### Weak acids: $K_a$, degree of ionization, and Ostwald's law

A weak acid $\text{HA}$ only partly ionizes. Its **acid ionization constant** is

$$K_a = \frac{[\text{H}^+][\text{A}^-]}{[\text{HA}]}$$

A bigger $K_a$ (smaller $\text{p}K_a$) means a stronger acid. Now set up the equilibrium with initial concentration $C$ and **degree of ionization** $\alpha$ (the fraction that splits):

| | $\text{HA}$ | $\text{H}^+$ | $\text{A}^-$ |
|---|---|---|---|
| initial | $C$ | $0$ | $0$ |
| change | $-C\alpha$ | $+C\alpha$ | $+C\alpha$ |
| equilibrium | $C(1-\alpha)$ | $C\alpha$ | $C\alpha$ |

Substituting:

$$K_a = \frac{(C\alpha)(C\alpha)}{C(1-\alpha)} = \frac{C\alpha^2}{1-\alpha}$$

This is **Ostwald's dilution law**. For a *weak* acid $\alpha \ll 1$, so $1-\alpha \approx 1$ and

$$K_a \approx C\alpha^2 \;\Longrightarrow\; \boxed{\alpha \approx \sqrt{\frac{K_a}{C}}}, \qquad [\text{H}^+] = C\alpha \approx \sqrt{K_a\,C}$$

Two consequences worth burning into memory:
- **Dilution increases $\alpha$** (as $C\downarrow$, $\alpha\uparrow$) — but the *amount* of $\text{H}^+$ still falls, so pH rises. Diluting an acid never makes it stronger.
- A clean pH formula: $\text{pH} = \tfrac{1}{2}(\text{p}K_a - \log C)$.

The approximation $\alpha\ll 1$ is valid when $C/K_a \gtrsim 100$ (i.e. $\alpha \lesssim 5\%$); otherwise solve the full quadratic $C\alpha^2 + K_a\alpha - K_a = 0$ — a direct callback to [[found-07-quadratics-intuition]].

Weak bases work identically with $K_b = \dfrac{[\text{BH}^+][\text{OH}^-]}{[\text{B}]}$ and $\alpha \approx \sqrt{K_b/C}$, $[\text{OH}^-]\approx \sqrt{K_b C}$.

For a **conjugate pair**, multiply $K_a$ of the acid by $K_b$ of its conjugate base:

$$\boxed{K_a \cdot K_b = K_w} \qquad\Longleftrightarrow\qquad \text{p}K_a + \text{p}K_b = 14$$

This single relation lets you convert between acid and base strengths without new data.

### Polyprotic acids

Acids like $\text{H}_2\text{CO}_3$, $\text{H}_3\text{PO}_4$, $\text{H}_2\text{S}$ donate protons in steps, each with its own constant: $K_{a_1} \gg K_{a_2} \gg K_{a_3}$ (removing a second proton from an already-negative ion is much harder). Because $K_{a_1}$ dominates, **the pH is almost entirely set by the first ionization** — treat it as a monoprotic acid with $K_{a_1}$, and use $K_{a_2}$ only when asked for the concentration of the doubly-deprotonated species (where $[\text{A}^{2-}] \approx K_{a_2}$, independent of dilution).

### Common ion effect

Add a common ion to a weak-electrolyte equilibrium and you push it backward (Le Chatelier). Add sodium acetate ($\text{CH}_3\text{COO}^-$) to acetic acid and the acetate suppresses the acid's ionization — $\alpha$ drops, pH rises. This *suppression of ionization by a shared ion* is the engine behind both **buffers** and **selective precipitation**.

### Salt hydrolysis — why salts aren't always neutral

A salt is the product of an acid–base neutralization, but its solution need not be neutral. Whichever parent was **weak** leaves behind an ion that reacts with water:

- **Strong acid + strong base** (e.g. $\text{NaCl}$): neither ion hydrolyzes → **neutral**, pH $=7$.
- **Strong base + weak acid** (e.g. $\text{CH}_3\text{COONa}$): the anion is a strong conjugate base, grabs $\text{H}^+$ from water → **basic**, pH $>7$.
- **Strong acid + weak base** (e.g. $\text{NH}_4\text{Cl}$): the cation donates $\text{H}^+$ → **acidic**, pH $<7$.
- **Weak acid + weak base** (e.g. $\text{CH}_3\text{COONH}_4$): both hydrolyze; pH depends on the relative $K_a, K_b$.

For a salt of weak acid + strong base, the hydrolysis constant is $K_h = \dfrac{K_w}{K_a}$, and

$$\text{pH} = 7 + \tfrac{1}{2}\big(\text{p}K_a + \log C\big)$$

For weak base + strong acid, $K_h = \dfrac{K_w}{K_b}$ and $\text{pH} = 7 - \tfrac{1}{2}(\text{p}K_b + \log C)$. For weak acid + weak base, the slick result is $\text{pH} = 7 + \tfrac{1}{2}(\text{p}K_a - \text{p}K_b)$ — concentration drops out entirely.

### Buffers — solutions that resist pH change

A **buffer** holds its pH nearly constant when small amounts of acid or base are added. It's a mixture of a **weak acid and its conjugate base** (acidic buffer, e.g. $\text{CH}_3\text{COOH} + \text{CH}_3\text{COONa}$) or a **weak base and its conjugate acid** (basic buffer, e.g. $\text{NH}_3 + \text{NH}_4\text{Cl}$). Added $\text{H}^+$ is mopped up by the base partner; added $\text{OH}^-$ by the acid partner.

Start from $K_a = \dfrac{[\text{H}^+][\text{A}^-]}{[\text{HA}]}$, take $-\log$, and rearrange to get the **Henderson–Hasselbalch equation**:

$$\boxed{\text{pH} = \text{p}K_a + \log\frac{[\text{salt}]}{[\text{acid}]} = \text{p}K_a + \log\frac{[\text{A}^-]}{[\text{HA}]}}$$

Key reads of this formula:
- When $[\text{salt}] = [\text{acid}]$, $\log 1 = 0$, so $\text{pH} = \text{p}K_a$. **Pick an acid whose $\text{p}K_a$ is near your target pH.**
- Buffer **capacity** is maximal at the $1{:}1$ ratio; useful buffering range is roughly $\text{p}K_a \pm 1$.
- Because only the *ratio* appears, **dilution doesn't change a buffer's pH** (both concentrations scale together).
- For a basic buffer: $\text{pOH} = \text{p}K_b + \log\dfrac{[\text{salt}]}{[\text{base}]}$, then $\text{pH} = 14 - \text{pOH}$.

This is precisely how blood holds $\text{pH}\approx 7.4$ via the $\text{H}_2\text{CO}_3/\text{HCO}_3^-$ buffer.

### Solubility product $K_{sp}$

For a sparingly soluble salt, the dissolved bit sits in equilibrium with the solid:

$$\text{A}_x\text{B}_y(s) \rightleftharpoons x\,\text{A}^{y+}(aq) + y\,\text{B}^{x-}(aq), \qquad K_{sp} = [\text{A}^{y+}]^x[\text{B}^{x-}]^y$$

If the **molar solubility** is $s$, then for $\text{AB}$ (like $\text{AgCl}$): $K_{sp} = s^2$, so $s=\sqrt{K_{sp}}$. For $\text{AB}_2$ or $\text{A}_2\text{B}$ (like $\text{CaF}_2$, $\text{Ag}_2\text{CrO}_4$): $K_{sp} = 4s^3$. In general $K_{sp} = x^x y^y\, s^{(x+y)}$.

To predict precipitation, compute the **ionic product** $Q$ (same expression as $K_{sp}$ but with *current* concentrations) and compare:
- $Q < K_{sp}$ → unsaturated, no precipitate (more can dissolve).
- $Q = K_{sp}$ → saturated, equilibrium.
- $Q > K_{sp}$ → supersaturated → **precipitate forms** until $Q$ falls back to $K_{sp}$.

**Common ion effect on solubility:** adding a shared ion (e.g. $\text{Cl}^-$ to an $\text{AgCl}$ solution) shifts the equilibrium left, *decreasing* solubility — the principle behind washing precipitates with a dilute common-ion solution and behind **selective precipitation / qualitative analysis** ([[chem-22-qualitative-analysis]], where group reagents exploit different $K_{sp}$ values). The reverse — a *non*-common ion — slightly increases solubility (the salt effect).

## Worked examples

**Example 1 — pH of a weak acid.** Find the pH of $0.1\text{ M}$ acetic acid, $K_a = 1.8\times 10^{-5}$.

Check the approximation: $C/K_a = 0.1/(1.8\times10^{-5}) \approx 5600 \gg 100$, so $\alpha\ll1$ is safe.
$$[\text{H}^+] = \sqrt{K_a C} = \sqrt{1.8\times10^{-5}\times 0.1} = \sqrt{1.8\times10^{-6}} = 1.34\times10^{-3}\text{ M}.$$
$$\text{pH} = -\log(1.34\times10^{-3}) = 3 - \log 1.34 = 3 - 0.127 = 2.87.$$
(And $\alpha = [\text{H}^+]/C = 1.34\%$ — confirming the approximation.)

**Example 2 — designing a buffer.** What ratio of acetate to acetic acid gives $\text{pH} = 5.0$? ($\text{p}K_a = 4.74$.)

Henderson–Hasselbalch:
$$5.0 = 4.74 + \log\frac{[\text{salt}]}{[\text{acid}]} \;\Rightarrow\; \log\frac{[\text{salt}]}{[\text{acid}]} = 0.26 \;\Rightarrow\; \frac{[\text{salt}]}{[\text{acid}]} = 10^{0.26} \approx 1.82.$$
So use about $1.82$ mol of acetate per mol of acetic acid. Since the target pH is within $\text{p}K_a\pm 1$, this is a good, effective buffer.

**Example 3 — hydrolysis pH.** Find the pH of $0.1\text{ M}\ \text{NH}_4\text{Cl}$, given $K_b(\text{NH}_3) = 1.8\times10^{-5}$.

$\text{NH}_4^+$ is the conjugate acid of a weak base, so the solution is acidic. Its $K_a = K_w/K_b = 10^{-14}/(1.8\times10^{-5}) = 5.6\times10^{-10}$.
$$[\text{H}^+] = \sqrt{K_a C} = \sqrt{5.6\times10^{-10}\times 0.1} = \sqrt{5.6\times10^{-11}} = 7.5\times10^{-6}\text{ M}.$$
$$\text{pH} = -\log(7.5\times10^{-6}) = 6 - \log 7.5 = 6 - 0.875 = 5.13. \;(\text{acidic, as expected.})$$

**Example 4 — solubility with a common ion.** $K_{sp}(\text{AgCl}) = 1.8\times10^{-10}$. Find its solubility (a) in pure water, (b) in $0.01\text{ M}\ \text{NaCl}$.

(a) $K_{sp} = s^2 \Rightarrow s = \sqrt{1.8\times10^{-10}} = 1.34\times10^{-5}\text{ M}$.

(b) Now $[\text{Cl}^-] \approx 0.01\text{ M}$ (dominated by the salt). Let solubility be $s'$:
$$K_{sp} = [\text{Ag}^+][\text{Cl}^-] = s'(0.01) \;\Rightarrow\; s' = \frac{1.8\times10^{-10}}{0.01} = 1.8\times10^{-8}\text{ M}.$$
Solubility crashed by a factor of $\sim 750$ — the common ion effect in action.

## Common traps

- **$10^{-8}\text{ M}$ strong acid has pH $\approx 6.96$, not $8$.** Below $\sim 10^{-6}\text{ M}$, water's own ionization dominates — never report a strong acid as basic.
- **Diluting a weak acid raises $\alpha$ but raises pH too.** Higher degree of ionization $\ne$ more $\text{H}^+$; the total amount still drops. Don't confuse "more ionized" with "more acidic."
- **Forgetting the stoichiometric power/coefficient in $K_{sp}$.** For $\text{CaF}_2$, $K_{sp} = [\text{Ca}^{2+}][\text{F}^-]^2 = 4s^3$, *not* $s^2$. The $\text{F}^-$ concentration is $2s$ and it's squared.
- **Using $K_a$ when you need $K_b$ (or vice versa) in hydrolysis.** For $\text{NH}_4^+$ use $K_a = K_w/K_b$; for $\text{CH}_3\text{COO}^-$ use $K_b = K_w/K_a$. Track which ion is actually reacting with water.
- **Applying the $\alpha\ll1$ shortcut when it's invalid.** If $C/K_a < 100$, the shortcut over- or under-estimates; solve the quadratic.
- **Buffer pH and dilution.** A buffer's pH barely changes on dilution because only the salt-to-acid *ratio* matters — but its *capacity* (ability to absorb added acid/base) does drop.
- **$Q$ vs $K_{sp}$ direction.** Precipitation occurs when $Q > K_{sp}$ (too many ions), not the other way round.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — A weak acid $\text{HA}$ has $K_a = 10^{-6}$. Estimate $\alpha$ and pH for a $0.1\text{ M}$ solution.</summary>

$\alpha = \sqrt{K_a/C} = \sqrt{10^{-6}/0.1} = \sqrt{10^{-5}} = 3.16\times10^{-3}$ ($0.32\%$). Then $[\text{H}^+] = \sqrt{K_a C} = \sqrt{10^{-7}} = 3.16\times10^{-4}$, so $\text{pH} = 3.5$. Valid because $C/K_a = 10^5 \gg 100$.

</details>

<details class="check"><summary>Checkpoint 2 — Will $\text{NaCN}$ (salt of $\text{HCN}$, a weak acid, and $\text{NaOH}$, a strong base) give an acidic, basic, or neutral solution? Why?</summary>

**Basic.** The strong partner ($\text{NaOH}$) leaves a spectator $\text{Na}^+$; the weak partner leaves $\text{CN}^-$, a strong conjugate base that hydrolyzes ($\text{CN}^- + \text{H}_2\text{O} \rightleftharpoons \text{HCN} + \text{OH}^-$), releasing $\text{OH}^-$. So pH $>7$.

</details>

<details class="check"><summary>Checkpoint 3 — Will a precipitate of $\text{BaSO}_4$ ($K_{sp}=1.1\times10^{-10}$) form on mixing equal volumes of $2\times10^{-4}\text{ M}\ \text{BaCl}_2$ and $2\times10^{-4}\text{ M}\ \text{Na}_2\text{SO}_4$?</summary>

Mixing equal volumes halves each: $[\text{Ba}^{2+}] = [\text{SO}_4^{2-}] = 1\times10^{-4}\text{ M}$. Then $Q = (10^{-4})(10^{-4}) = 10^{-8}$. Since $Q = 10^{-8} > K_{sp} = 1.1\times10^{-10}$, **yes, a precipitate forms.**

</details>

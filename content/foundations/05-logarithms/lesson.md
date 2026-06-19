# Logarithms

> You just learned that $2^{10} = 1024$ — exponents pack big numbers into tiny ones. A **logarithm** runs that machine in reverse: it asks *"what power do I need?"* That one question turns multiplication into addition (the original reason log tables existed), and it secretly powers **pH**, the **Nernst equation**, and **half-lives**. Learn it once and three chapters of chemistry stop being scary.

**Prerequisites:** [[found-04-exponents-roots]]

## The big idea

An exponent takes a base and a power and *gives you a number*: feed in $2$ and $3$, out comes $2^3 = 8$.

A logarithm is the **reverse question**. You already know the base and the *answer*; you want the **power**. "$2$ raised to *what* gives $8$?" The answer — $3$ — is the logarithm.

We write it like this:

$$\log_a b = x \quad\Longleftrightarrow\quad a^x = b$$

Read the left side out loud as *"log base $a$ of $b$"*. The double arrow $\iff$ means these two statements are **the same fact wearing different clothes**. Whenever you're stuck on a log, translate it back into an exponent:

$$\log_2 8 = 3 \;\text{ because }\; 2^3 = 8.$$
$$\log_{10} 1000 = 3 \;\text{ because }\; 10^3 = 1000.$$
$$\log_5 25 = 2 \;\text{ because }\; 5^2 = 25.$$

That's the whole secret. **A logarithm is an exponent** — specifically, it's the exponent you'd have to put on the base to reach the argument. Everything else in this chapter is just consequences of that one line.

## Build-up

### From exponent to log, and back

Three numbers live in $a^x = b$: the **base** $a$, the **exponent** $x$, and the **result** $b$. Exponent notation hands you $a$ and $x$ and asks for $b$. Log notation hands you $a$ and $b$ and asks for $x$. Same triangle, different corner hidden:

$$a^x = b \quad\Longleftrightarrow\quad \log_a b = x.$$

Drill this both directions until it's automatic:

- $3^4 = 81 \;\Rightarrow\; \log_3 81 = 4$
- $\log_2 32 = 5 \;\Rightarrow\; 2^5 = 32$
- $10^{-2} = 0.01 \;\Rightarrow\; \log_{10} 0.01 = -2$ (logs can be negative — the argument just shrinks below $1$).

### Two famous bases: common and natural

You *could* use any base, but two show up everywhere:

- **Common log** — base $10$, written $\log_{10}$ or just $\log$. When you see "$\log$" with no base in a chemistry or physics problem, assume base $10$. It matches our decimal world: $\log 10 = 1$, $\log 100 = 2$, $\log 1000 = 3$. Each step of $+1$ multiplies the number by $10$.
- **Natural log** — base $e$, written $\ln$, where $e \approx 2.718$ is a special constant that grows out of continuous growth and calculus. So $\ln x$ means $\log_e x$. You'll meet $e$ properly later; for now just treat $\ln$ as "log, base $e$."

> **Heads-up on notation.** In most JEE *math* problems, an unsubscripted $\log$ often means base $e$ (i.e. $\ln$), while in *chemistry* $\log$ means base $10$. Always check the convention of the chapter you're in. When in doubt, write the base explicitly.

### The laws of logs — where the magic lives

Because a log *is* an exponent, the exponent rules you already know reappear as log rules. The headline: **logs turn multiplication into addition.**

**Product law.**
$$\log_a(mn) = \log_a m + \log_a n$$

Why? Say $m = a^x$ and $n = a^y$, so $\log_a m = x$ and $\log_a n = y$. Then $mn = a^x \cdot a^y = a^{x+y}$, which means $\log_a(mn) = x + y = \log_a m + \log_a n$. The exponent rule $a^x a^y = a^{x+y}$ *is* the product law in disguise. Example: $\log_2 32 = \log_2(4 \cdot 8) = \log_2 4 + \log_2 8 = 2 + 3 = 5$. ✓

**Quotient law.** Same trick with division ($a^x / a^y = a^{x-y}$):
$$\log_a\!\left(\frac{m}{n}\right) = \log_a m - \log_a n$$

Division becomes subtraction. Example: $\log_{10}\frac{1}{1000} = \log_{10} 1 - \log_{10} 1000 = 0 - 3 = -3$. ✓

**Power law.** A power inside the log comes out front as a multiplier:
$$\log_a(m^p) = p\,\log_a m$$

Why? $m^p = (a^x)^p = a^{xp}$, so $\log_a(m^p) = xp = p\log_a m$. This is the one that collapses ugly exponents into tame products — it's how logs "rescue" an unknown stuck up in an exponent (like the $t$ in a half-life). Example: $\log_{10}(1000^2) = 2\log_{10}1000 = 2 \cdot 3 = 6$.

### Two freebies you'll use constantly

Plug $b = a$ and $b = 1$ into the definition:

$$\log_a a = 1 \quad(\text{since } a^1 = a), \qquad \log_a 1 = 0 \quad(\text{since } a^0 = 1).$$

So $\log_{10} 10 = 1$, $\ln e = 1$, and **the log of $1$ is $0$ in every base** (anything to the power $0$ is $1$). These two facts kill terms instantly in long expressions.

### Change of base — escaping a stuck base

Calculators only carry $\log_{10}$ and $\ln$. What if you need $\log_2 50$? **Change of base** rewrites any log in terms of a base you have:

$$\log_a b = \frac{\log_c b}{\log_c a}$$

for any new base $c$. So $\log_2 50 = \dfrac{\log_{10} 50}{\log_{10} 2} = \dfrac{1.699}{0.301} \approx 5.64$. A neat special case (set $c = b$): $\log_a b = \dfrac{1}{\log_b a}$ — flipping the base inverts the log.

### Why the argument must be positive

Look back at $\log_a b = x \iff a^x = b$. If the base $a$ is positive, then $a^x$ is **always positive** — a positive number raised to any real power can never be zero or negative. So there's simply no power $x$ that makes $a^x = 0$ or $a^x = -5$.

**Conclusion: $\log_a b$ only exists when $b > 0$.** The log of $0$ or of a negative number is *undefined* (over the real numbers). This is a constant source of "no solution" / domain restrictions in JEE — whenever you write $\log(\text{something})$, that something is silently demanding to be positive. (We also require the base $a > 0$, $a \neq 1$, so the machine behaves.)

### What the graph looks like

Plot $y = \log_{10} x$ and you see the personality of a log:

- It passes through $(1, 0)$ — because $\log 1 = 0$, always.
- It climbs through $(10, 1)$, $(100, 2)$, $(1000, 3)$ — to gain one unit of height you must **multiply $x$ by $10$**. Growth slows dramatically; logs *compress* huge ranges.
- As $x \to 0^+$, the curve plunges to $-\infty$. It never touches the $y$-axis (that vertical line $x=0$ is an asymptote), and it never appears left of it — matching the domain $x > 0$.

This compressing behaviour is exactly the mirror image of the explosive exponential $y = a^x$: a log graph is an exponential graph reflected across the line $y = x$ (because they undo each other).

### Worked applications: logs in the wild

**pH — squeezing a billion-fold range into a 0–14 scale.** Hydrogen-ion concentrations span from about $1$ down to $10^{-14}$ mol/L. Writing those out is miserable, so chemists take the (negative) log:

$$\text{pH} = -\log_{10}[\text{H}^+].$$

If $[\text{H}^+] = 10^{-3}$, then $\text{pH} = -\log_{10}(10^{-3}) = -(-3) = 3$. A change of **one** pH unit is a **ten-fold** change in acidity — that's the log talking. This is the gateway to [[chem-07-ionic-equilibrium]].

**Orders of magnitude.** "How many digits does $2^{100}$ have?" Don't compute it — take a log: $\log_{10}(2^{100}) = 100\log_{10}2 \approx 100 \times 0.301 = 30.1$. A number with log between $30$ and $31$ has $31$ digits. Logs let you reason about the *size* of monsters without ever writing them down.

The same machinery powers the **Nernst equation** in [[chem-09-electrochemistry]] (cell voltage depends on $\log$ of a concentration ratio) and **rate laws / half-lives** in [[chem-10-kinetics]] (taking $\ln$ of an exponential decay turns it into a straight line). It also runs underneath logarithmic series and progressions in [[math-04-sequences-series]].

## Worked examples

**Example 1 — straight from the definition.** Evaluate $\log_8 16$.

Translate to an exponent: we want $x$ with $8^x = 16$. Write both as powers of $2$: $8 = 2^3$, $16 = 2^4$, so $(2^3)^x = 2^4$, i.e. $2^{3x} = 2^4$. Match exponents: $3x = 4$, so

$$\log_8 16 = \frac{4}{3}.$$

**Example 2 — expanding a log (split a product/quotient/power into pieces).** Expand $\log_{10}\!\dfrac{x^3 \sqrt{y}}{z}$ in terms of $\log x$, $\log y$, $\log z$.

Quotient law splits top from bottom; product law splits the top; power law (remember $\sqrt{y} = y^{1/2}$) pulls exponents out front:

$$\log_{10}\frac{x^3\sqrt{y}}{z} = \log_{10}(x^3\sqrt{y}) - \log_{10} z = \log_{10} x^3 + \log_{10} y^{1/2} - \log_{10} z = 3\log_{10}x + \tfrac{1}{2}\log_{10}y - \log_{10}z.$$

**Example 3 — condensing logs (run Example 2 backward into one log).** Write $2\log_5 3 + \log_5 4 - \log_5 6$ as a single logarithm.

Push coefficients back inside as powers, then turn $+$ into multiply and $-$ into divide:

$$2\log_5 3 = \log_5 3^2 = \log_5 9, \qquad \log_5 9 + \log_5 4 = \log_5(9\cdot 4) = \log_5 36,$$
$$\log_5 36 - \log_5 6 = \log_5\frac{36}{6} = \log_5 6.$$

So the whole expression equals $\log_5 6$.

**Example 4 — change of base / pH.** A solution has $[\text{H}^+] = 4.0 \times 10^{-5}$ mol/L. Find its pH.

$$\text{pH} = -\log_{10}(4.0\times 10^{-5}) = -\big(\log_{10}4.0 + \log_{10}10^{-5}\big) = -\big(0.602 + (-5)\big) = -(-4.398) = 4.40.$$

We used the **product law** to split the scientific-notation number, then $\log_{10}10^{-5} = -5$. The solution is acidic (pH below $7$), as expected.

## Common traps

- **$\log(m+n) \neq \log m + \log n$.** The product law is about *multiplication inside*, not addition. There is **no** law that simplifies the log of a sum — leave $\log(x+1)$ alone. (Quick sanity check: $\log_{10}(10+90)=\log_{10}100=2$, but $\log_{10}10 + \log_{10}90 = 1 + 1.954 = 2.954$. Not equal.)
- **Log of zero or a negative is undefined.** $\log(-4)$ and $\log 0$ don't exist over the reals. Before solving a log equation, demand every argument $>0$ — and *throw out* any "solution" that violates it.
- **Base confusion.** $\log$ means base $10$ in chemistry but often base $e$ in JEE math. Mixing them up corrupts every number. When unsure, write the base.
- **$(\log x)^2$ vs $\log(x^2)$.** These are different beasts: $\log(x^2) = 2\log x$ (power law), but $(\log x)^2$ is the log *squared* — no law touches it. Watch where the exponent sits.
- **Coefficient ≠ exponent on the base.** $3\log_2 x = \log_2 x^3$, **not** $\log_2 3x$ and **not** $\log_8 x$. The coefficient becomes a power on the *argument*.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — Evaluate $\log_3 81 + \log_{10} 0.001 - \log_7 1$.</summary>

$\log_3 81 = 4$ (since $3^4 = 81$); $\log_{10}0.001 = \log_{10}10^{-3} = -3$; $\log_7 1 = 0$ (log of $1$ is always $0$). Total: $4 + (-3) - 0 = \boxed{1}$.

</details>

<details class="check"><summary>Checkpoint 2 — Condense $\tfrac{1}{2}\log x + 3\log y - \log z$ into one logarithm (same base throughout).</summary>

Coefficients go in as powers: $\tfrac{1}{2}\log x = \log x^{1/2} = \log\sqrt{x}$ and $3\log y = \log y^3$. Then $+$ multiplies, $-$ divides:
$$\log\sqrt{x} + \log y^3 - \log z = \log\frac{\sqrt{x}\,y^3}{z}.$$

</details>

<details class="check"><summary>Checkpoint 3 — A solution has pH $= 5$. What is $[\text{H}^+]$, and is it acidic or basic?</summary>

From $\text{pH} = -\log_{10}[\text{H}^+] = 5$, we get $\log_{10}[\text{H}^+] = -5$, so $[\text{H}^+] = 10^{-5}$ mol/L. Since pH $< 7$, it's **acidic**. (Notice: each whole pH unit is a factor of $10$ in concentration — that's the log compressing a huge range.)

</details>

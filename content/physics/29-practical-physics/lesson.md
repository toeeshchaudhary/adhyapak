# Practical Physics & Experimental Skills

> A toppers' secret: every JEE has a handful of "lab" questions — a vernier reading, a screw-gauge zero error, a meter-bridge balance point — that are pure *free marks* if you know the instrument, and pure panic if you don't. This chapter turns the cartoon scales in your textbook into reflexes: read the diagram, write the number, propagate the error, done.

**Prerequisites:** [[phy-01-units-errors]]

## The big idea

Every experiment in physics is the same three-act play. **Measure** some quantities directly with instruments. **Combine** them through a formula to get the thing you actually want ($g$, Young's modulus, a resistance, a focal length). **Honestly state how uncertain the answer is**, because a measurement without an error bar is a rumour, not a result.

The single concept that runs through *all* of it is the **least count (LC)** — the smallest amount an instrument can resolve. A metre scale has $\text{LC} = 1\,\text{mm}$; a vernier calliper sharpens that to $0.1\,\text{mm}$; a screw gauge to $0.01\,\text{mm}$. The least count is simultaneously the *resolution* of the instrument and the *least-count error* in any single reading. Master how a few clever pieces of brass beat a plain ruler, learn the half-dozen standard experiments, and feed it all through [[phy-01-units-errors]] for the uncertainty, and you own the entire "General" experimental section of the syllabus.

## Build-up

### Significant figures, fast recap

A measurement carries **only the digits you actually know** plus one estimated digit. $2.308\,\text{cm}$ has four significant figures. Rules you must reflexively apply (full treatment in [[phy-01-units-errors]]):

- All non-zero digits are significant; zeros *between* non-zeros are significant ($1.007$ → 4 s.f.).
- Leading zeros are **not** significant ($0.0023$ → 2 s.f.); trailing zeros after a decimal **are** ($2.300$ → 4 s.f.).
- In $\times$ and $\div$, the answer keeps as many s.f. as the *least precise* factor. In $+$ and $-$, keep as many *decimal places* as the term with the fewest.

Round only at the very end. Carry a guard digit through intermediate steps.

### The least count of a scale

Read the smallest division on any scale and that's the least count. On a metre scale the divisions are $1\,\text{mm}$ apart, so $\text{LC} = 1\,\text{mm} = 0.1\,\text{cm}$. You can *estimate* one further digit by eye (the position between two marks), so a careful scale reading is good to about $\pm 0.5\,\text{mm}$. To do better you need a **vernier** or a **screw**.

### Vernier callipers — beating the eye to $0.1\,\text{mm}$

The trick is a second sliding scale (the **vernier scale, VS**) whose divisions are *slightly smaller* than the main scale's. Standard design: $10$ vernier divisions span exactly $9$ main-scale divisions.

$$\text{LC} = 1\ \text{MSD} - 1\ \text{VSD} = \frac{\text{value of 1 MSD}}{\text{number of VSDs}}.$$

With $1\ \text{MSD} = 1\,\text{mm}$ and $10$ VSDs:

$$\text{LC} = \frac{1\,\text{mm}}{10} = 0.1\,\text{mm} = 0.01\,\text{cm}.$$

**Reading the instrument.** Note the **main-scale reading (MSR)** just *before* the vernier's zero. Then run along the vernier until you find the division that lines up *most perfectly* with any main-scale line — call it the **vernier coincidence** $n$. The reading is

$$\boxed{\text{Reading} = \text{MSR} + n \times \text{LC}.}$$

Example: zero of vernier sits past $2.3\,\text{cm}$, the $4^\text{th}$ vernier line coincides → reading $= 2.3 + 4(0.01) = 2.34\,\text{cm}$.

**Zero error.** Close the jaws fully. If the vernier zero does *not* sit on the main-scale zero, the instrument lies by a fixed amount — the **zero error** — which you subtract (with sign) from every reading.

- **Positive** zero error: vernier zero is to the *right* of main zero; the $p^\text{th}$ vernier line coincides → $\text{ZE} = +p\times\text{LC}$.
- **Negative** zero error: vernier zero is to the *left*; the $q^\text{th}$ line coincides, so $\text{ZE} = -(N-q)\times\text{LC}$ where $N$ is the total number of VSDs (count *backwards* from $N$).

$$\boxed{\text{Correct reading} = \text{Observed reading} - \text{Zero error (with its sign)}.}$$

A *negative* error means you **add** its magnitude — that double-negative is the single most common slip in the exam.

### Screw gauge (micrometre) — beating it to $0.01\,\text{mm}$

A screw converts rotation into tiny linear motion. The **pitch** is the distance the spindle advances in **one full turn** of the thimble:

$$\text{pitch} = \frac{\text{distance moved on main scale}}{\text{number of rotations}}.$$

The thimble (circular scale) is divided into $N$ equal parts (usually $100$ or $50$). One division of the thimble corresponds to advancing by

$$\boxed{\text{LC} = \frac{\text{pitch}}{N}.}$$

For pitch $=1\,\text{mm}$, $N=100$: $\text{LC} = 0.01\,\text{mm}$. The reading is

$$\boxed{\text{Reading} = \text{MSR} + (\text{CSD coinciding with reference line}) \times \text{LC}.}$$

Zero error works exactly as for the vernier (positive if the circular-scale zero sits *below* the reference line when closed, negative if above), and you subtract it *with sign*.

**Backlash error**: always turn the thimble in *one direction* while taking a reading; reversing leaves slack in the threads. Use the **ratchet**, not the thimble, for the final tightening so you apply the same gentle pressure every time.

### From raw readings to an error-barred result

You measure things directly (each good to its least count) and plug them into a formula. The fractional error in the *result* is built from the fractional errors of the *inputs* (this is the core of [[phy-01-units-errors]]):

$$\text{for } Z = \frac{A^a B^b}{C^c}, \qquad \frac{\Delta Z}{Z} = a\,\frac{\Delta A}{A} + b\,\frac{\Delta B}{B} + c\,\frac{\Delta C}{C}.$$

Errors **always add** (you take the worst case, so every exponent enters with a $+$ sign and absolute value). The takeaway that decides experiment design: **the quantity with the largest fractional error, especially one raised to a high power, dominates** — so measure *that* one most carefully. In $g = 4\pi^2 L/T^2$, the period $T$ enters squared, which is why we time *many* oscillations.

### The standard JEE experiments

You don't perform these in the exam — you reason about *which quantities are measured with which instrument*, the working formula, and where the dominant error lives.

**1. $g$ with a simple pendulum.** Time $n$ oscillations (e.g. $n=20$) with a stopwatch and measure length $L$ (to the centre of the bob) with a scale. Then

$$T = \frac{t}{n}, \qquad g = \frac{4\pi^2 L}{T^2}, \qquad \frac{\Delta g}{g} = \frac{\Delta L}{L} + 2\,\frac{\Delta t}{t}.$$

Timing many swings divides the human reaction-time error by $n$. A graph of $L$ vs $T^2$ is a straight line through the origin with slope $g/4\pi^2$. A second variant in the syllabus studies the **dissipation of energy**: because of air drag the amplitude slowly decays, and since a pendulum's energy $\propto (\text{amplitude})^2$, a plot of *amplitude squared versus time* falls off steadily — the visual signature of energy bleeding away to the surroundings. (Theory: [[phy-13-shm]].)

**2. Young's modulus of a wire.** Hang a load $Mg$ on a wire of length $L$, radius $r$, measure the extension $\ell$ with a vernier/micrometre arrangement (Searle's apparatus):

$$Y = \frac{Mg\,L}{\pi r^2 \ell}, \qquad \frac{\Delta Y}{Y} = \frac{\Delta M}{M} + \frac{\Delta L}{L} + 2\,\frac{\Delta r}{r} + \frac{\Delta \ell}{\ell}.$$

The radius is tiny and **squared**, so the screw-gauge measurement of $r$ is the error bottleneck. (Theory: [[phy-08-elasticity]].)

**3. Surface tension by capillary rise.** Water climbs a fine tube of radius $r$ to height $h$:

$$T = \frac{r\,h\,\rho g}{2}.$$

Read $h$ and $r$ with a travelling microscope. Adding **detergent lowers $T$**, so the rise $h$ drops — that's the qualitative point examiners love. (Theory: [[phy-09-fluids]].)

**4. Coefficient of viscosity by terminal velocity.** Drop a sphere (radius $r$, density $\rho$) through a liquid of density $\sigma$; it reaches a constant terminal speed $v_t$ when weight $=$ buoyancy $+$ Stokes drag:

$$\eta = \frac{2\,r^2 (\rho - \sigma)\,g}{9\,v_t}.$$

Measure $v_t$ by timing the sphere between two marks. (Theory: [[phy-09-fluids]].)

**5. Specific heat of a liquid by method of mixtures.** Use a calorimeter and the principle *heat lost = heat gained*:

$$m_{\text{hot}} s_{\text{hot}}(\theta_{\text{hot}} - \theta_f) = (m_{\text{cal}} s_{\text{cal}} + m_{\text{liq}} s_{\text{liq}})(\theta_f - \theta_{\text{cold}}).$$

Solve for the unknown $s$. The big real-world error is heat lost to surroundings. (Theory: [[phy-10-thermal-properties]].)

**6. Speed of sound by resonance column.** A tuning fork of frequency $f$ resonates with the air column when the length hits an odd quarter-wavelength. The **two-resonance method kills the end-correction**: if $\ell_1$ and $\ell_2$ are the first and second resonant lengths,

$$\lambda = 2(\ell_2 - \ell_1), \qquad v = f\lambda = 2f(\ell_2 - \ell_1).$$

End correction $e = (\ell_2 - 3\ell_1)/2$. (Theory: [[phy-14-waves]].)

**7. Ohm's law — verifying with voltmeter & ammeter.** Plot $V$ (voltmeter) against $I$ (ammeter); a straight line through the origin confirms $V = IR$ and the slope is $R$. Watch the meter ranges and least counts. (Theory: [[phy-17-current-electricity]].)

**8. Specific resistance by metre bridge.** A Wheatstone bridge laid flat as a $1\,\text{m}$ wire. With the unknown $R$ in one gap, a known $S$ in the other, slide the jockey to the null point (galvanometer reads zero) at length $\ell$ from the left:

$$\frac{R}{S} = \frac{\ell}{100 - \ell} \;\Rightarrow\; R = S\,\frac{\ell}{100-\ell}, \qquad \rho = \frac{R\,\pi r^2}{L}.$$

Errors are smallest when the balance point is **near the middle** of the wire (so choose $S$ to make $\ell \approx 50\,\text{cm}$). (Theory: [[phy-17-current-electricity]].)

**9. Post office box.** A compact Wheatstone bridge with plug resistances. Balance $\frac{P}{Q} = \frac{R}{X}$ and read $X$ directly; choosing the $P:Q$ ratio sets the precision.

**10. Focal length by $u$–$v$ method (concave mirror / convex lens).** Measure object distance $u$ and image distance $v$ for a sharp real image and apply

$$\frac{1}{v} - \frac{1}{u} = \frac{1}{f}.$$

A graph of $\frac{1}{v}$ vs $\frac{1}{u}$ is a straight line; either intercept gives $1/f$. Sign conventions are everything. (Theory: [[phy-23-ray-optics]].)

**11. Refractive index / prism experiments.** Plot angle of deviation $\delta$ vs angle of incidence $i$; the minimum $\delta_m$ gives

$$\mu = \frac{\sin\!\big(\frac{A+\delta_m}{2}\big)}{\sin\!\big(\frac{A}{2}\big)}.$$

A travelling microscope (vernier on a screw) measures real-vs-apparent depth for a slab. (Theory: [[phy-23-ray-optics]].)

**12. Diode characteristics.** Plot $I$ vs $V$ for a $p$–$n$ junction (sharp turn-on $\sim 0.7\,\text{V}$ in forward bias, tiny leakage in reverse) and for a Zener (reverse breakdown at a fixed $V_Z$). (Theory: [[phy-28-semiconductors]].)

**13. Mass of a body by the principle of moments (metre scale).** Balance a metre scale on a knife-edge to find its centre of gravity, then hang the unknown mass $m$ at distance $d_1$ on one side and a known mass $M$ (or a standard weight) at distance $d_2$ on the other until it balances again. At balance the clockwise and anticlockwise torques about the pivot are equal:

$$m\,g\,d_1 = M\,g\,d_2 \;\Rightarrow\; m = M\,\frac{d_2}{d_1}.$$

The gravitational $g$ cancels, so the result is just a ratio of lever arms — that's the whole charm of a balance. Keep both arms long and read $d_1,d_2$ to the scale's least count. (Theory: torque, [[phy-06-rotation]].)

**14. Resistance and figure of merit of a galvanometer (half-deflection method).** Send a current through the galvanometer ($G$) with a large series resistance $R$ and note the full deflection $\theta$. Now connect a shunt $S$ across the galvanometer and adjust it until the deflection halves to $\theta/2$. At half deflection the shunt carries the same current as the galvanometer, so its resistance equals the galvanometer's:

$$G = \frac{R\,S}{R - S}.$$

The **figure of merit** $k$ is the current needed per division of deflection. With EMF $E$, total series resistance $R$, and $\theta$ divisions:

$$k = \frac{E}{(R+G)\,\theta} \quad(\text{ampere per division}).$$

A smaller $k$ means a more sensitive galvanometer. (Theory: [[phy-18-moving-charges-magnetism]], [[phy-17-current-electricity]].)

**15. Identifying components from a mixed collection.** Given an unlabelled diode, LED, resistor, and capacitor, you tell them apart by behaviour, not by looks. With a multimeter on the resistance/continuity setting: a **resistor** conducts the *same* both ways (a fixed resistance). A **diode** conducts one way only (low resistance forward, very high reverse) — an LED is a diode that *also lights up* when forward-biased. A **capacitor** briefly conducts then blocks DC (the meter reading drifts toward infinity as it charges), and across an LED the polarity that lights it marks the anode. This is pure pattern-recognition — examiners ask "which terminal is which" or "which item is the capacitor." (Theory: [[phy-28-semiconductors]], [[phy-16-capacitance]].)

### Graphs: physics' lie detector

Whenever possible, *linearise* and **plot**, don't average raw numbers. A straight-line fit automatically averages out random scatter, exposes systematic error (a wrong intercept = a zero error), and its **slope/intercept give the answer with less bias than any single reading**. Choose axes so the relation is $y = mx + c$: $L$ vs $T^2$, $\frac1v$ vs $\frac1u$, $V$ vs $I$. Spread points across the full axis range; draw the best line so points scatter evenly on both sides.

## Worked examples

**Example 1 — Vernier with zero error.** A calliper has $10$ VSD $= 9$ MSD and $1\ \text{MSD}=1\,\text{mm}$. With jaws closed, the $7^\text{th}$ vernier line coincides with a main line. Measuring a rod, the main scale reads $3.5\,\text{cm}$ and the $4^\text{th}$ vernier line coincides. Find the true diameter.

$\text{LC} = 1\,\text{mm}/10 = 0.01\,\text{cm}$. Jaws closed, the vernier zero is *left* of main zero (it's the $7^\text{th}$ line counted forward that matches), so the zero error is **negative**: $\text{ZE} = -(10-7)\times 0.01 = -0.03\,\text{cm}$.

Observed reading $= 3.5 + 4(0.01) = 3.54\,\text{cm}$.

$$\text{True} = \text{Observed} - \text{ZE} = 3.54 - (-0.03) = 3.57\,\text{cm}.$$

A negative zero error gets **added** in magnitude.

**Example 2 — Screw gauge least count and reading.** A screw gauge has pitch $0.5\,\text{mm}$ and $50$ divisions on the circular scale; zero error is $+3$ divisions. Measuring a wire, the main scale shows $2.5\,\text{mm}$ and the $42^\text{nd}$ circular division is at the reference line. Find the diameter and the fractional error.

$$\text{LC} = \frac{0.5\,\text{mm}}{50} = 0.01\,\text{mm}.$$

Observed $= 2.5 + 42(0.01) = 2.92\,\text{mm}$. Zero error $= +3(0.01) = +0.03\,\text{mm}$, subtract it:

$$d = 2.92 - 0.03 = 2.89\,\text{mm}.$$

Error in a single reading $=$ one LC $= 0.01\,\text{mm}$, so $\dfrac{\Delta d}{d} = \dfrac{0.01}{2.89} \approx 0.0035 = 0.35\%$.

**Example 3 — $g$ from a pendulum, full error.** A student times $20$ oscillations as $t = 40.0\,\text{s}$ with a stopwatch of LC $0.1\,\text{s}$, and measures $L = 100.0\,\text{cm}$ with a scale of LC $0.1\,\text{cm}$. Find $g$ and its percentage error.

$$T = \frac{40.0}{20} = 2.00\,\text{s}, \qquad g = \frac{4\pi^2 L}{T^2} = \frac{4\pi^2(1.000)}{(2.00)^2} = \pi^2 \approx 9.87\,\text{m/s}^2.$$

$$\frac{\Delta g}{g} = \frac{\Delta L}{L} + 2\frac{\Delta t}{t} = \frac{0.1}{100.0} + 2\cdot\frac{0.1}{40.0} = 0.001 + 0.005 = 0.006 = 0.6\%.$$

The timing term, doubled, dominates — exactly why we count $20$ swings, not one.

**Example 4 — Metre bridge with end error.** In a metre bridge, the unknown $R$ is in the left gap and a known $S = 10\,\Omega$ in the right gap. The balance point is at $\ell = 40.0\,\text{cm}$. Find $R$, and find how the percentage error in $R$ depends on $\ell$.

$$R = S\,\frac{\ell}{100-\ell} = 10\cdot\frac{40.0}{60.0} = 6.67\,\Omega.$$

For error, $R = S\dfrac{\ell}{100-\ell}$, so $\dfrac{\Delta R}{R} = \dfrac{\Delta\ell}{\ell} + \dfrac{\Delta\ell}{100-\ell} = \Delta\ell\!\left(\dfrac{1}{\ell}+\dfrac{1}{100-\ell}\right) = \dfrac{100\,\Delta\ell}{\ell(100-\ell)}.$

This is *minimised* when $\ell(100-\ell)$ is largest, i.e. $\ell = 50\,\text{cm}$. So you should pick $S$ to push the balance point toward the centre — here a smaller $S$ would help. With $\Delta\ell = 0.1\,\text{cm}$: $\dfrac{\Delta R}{R} = \dfrac{100(0.1)}{40\cdot 60} = 0.0042 = 0.42\%$.

## Common traps

- **Sign of zero error.** *Positive* zero error is **subtracted**; *negative* zero error is **added** (subtracting a negative). The double negative trips up more candidates than any other single thing here.
- **Counting a negative vernier/circular error.** For a negative error, count *backwards* from the total: $\text{ZE} = -(N - q)\times\text{LC}$, not $-q\times\text{LC}$.
- **Pitch ≠ least count.** Pitch is the advance per *full turn*; LC is pitch divided by the number of circular divisions. Don't report the pitch as the LC.
- **Forgetting the factor on a squared/cubed quantity.** In $g\propto 1/T^2$ and $Y\propto 1/r^2$, the exponent multiplies the fractional error. Measure the high-power quantity most precisely.
- **Errors subtract? Never.** When you propagate, errors *add* in the worst case even if the formula has a division. Use absolute values of the exponents.
- **Metre-bridge balance near the ends.** A null at $5\,\text{cm}$ or $95\,\text{cm}$ has a large error — adjust the known resistance to bring it near $50\,\text{cm}$.
- **Backlash & parallax.** Always turn the screw one way; always read scales eye-perpendicular to the mark. Use the *ratchet* on a screw gauge for consistent pressure.
- **Significant figures in the final answer.** Don't quote $9.8765\,\text{m/s}^2$ from data good to $0.6\%$ — round the result so its precision matches the error ($g = 9.9 \pm 0.1\,\text{m/s}^2$).

## Checkpoints

<details class="check"><summary>Checkpoint 1 — A vernier calliper has $20$ divisions on the vernier scale coinciding with $19$ main-scale divisions, with $1\ \text{MSD} = 1\,\text{mm}$. What is its least count?</summary>

$\text{LC} = \dfrac{1\ \text{MSD}}{\text{no. of VSD}} = \dfrac{1\,\text{mm}}{20} = 0.05\,\text{mm} = 0.005\,\text{cm}$.

Because $20$ VSD span $19$ MSD, each vernier division is $\tfrac{19}{20}$ mm, and the difference $1 - \tfrac{19}{20} = \tfrac{1}{20}$ mm is the LC.

</details>

<details class="check"><summary>Checkpoint 2 — A screw gauge shows a *negative* zero error of $4$ divisions ($\text{LC}=0.01\,\text{mm}$). An observed reading is $1.86\,\text{mm}$. What is the corrected reading?</summary>

Zero error $= -4\times 0.01 = -0.04\,\text{mm}$. Corrected $=$ observed $-$ ZE $= 1.86 - (-0.04) = 1.90\,\text{mm}$.

A negative zero error is added back, because the instrument was under-reading.

</details>

<details class="check"><summary>Checkpoint 3 — In $g = 4\pi^2 L / T^2$, if $L$ is measured to $0.5\%$ and $T$ to $0.5\%$, what is the percentage error in $g$?</summary>

$\dfrac{\Delta g}{g} = \dfrac{\Delta L}{L} + 2\dfrac{\Delta T}{T} = 0.5\% + 2(0.5\%) = 1.5\%$.

The period enters squared, so its error is doubled — the reason for timing many oscillations to shrink $\Delta T/T$.

</details>

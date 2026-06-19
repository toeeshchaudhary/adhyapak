# Alternating Current

> The 230 V humming in your wall socket isn't a steady push — it's a voltage swinging from $+325$ V to $-325$ V and back, **fifty times a second**. That sinusoidal swing is why a transformer can step it up for transmission, why your radio tunes to one station out of hundreds, and why a capacitor "passes" current it would block on DC. This chapter is the physics of circuits that breathe.

**Prerequisites:** [[phy-20-emi]] , [[phy-13-shm]]

## The big idea

A **direct current** (DC) source — a battery — pushes charge one way, forever. An **alternating current** (AC) source reverses its push periodically. The mains supply is a voltage that varies as a sine wave:

$$v = v_m \sin\omega t$$

where $v_m$ is the **peak voltage** (amplitude) and $\omega = 2\pi\nu$ is the angular frequency ($\nu = 50$ Hz in India). The current it drives is *also* sinusoidal — but, crucially, it need not rise and fall *in step* with the voltage. In a pure resistor they march together. In an inductor the current drags behind; in a capacitor it runs ahead.

That single fact — **phase lag and lead** — is the whole story of AC. Resistors, inductors and capacitors each respond to the *changing-ness* of the signal differently, and when you wire them together the result is a beautiful tug-of-war that peaks dramatically at one special **resonant** frequency. The mathematics is exactly the driven [[phy-13-shm]] you already know, just dressed in volts and amps.

The trick that tames all of it is the **phasor**: instead of juggling sines and cosines, we draw each oscillating quantity as a rotating arrow and add them like vectors. Two ideas — *sinusoids as rotating arrows* and *reactance as frequency-dependent resistance* — unlock the entire chapter.

## Build-up

### AC through a pure resistor — everything in phase

Apply $v = v_m\sin\omega t$ across a resistance $R$. Ohm's law holds instant by instant (from [[phy-17-current-electricity]]):

$$i = \frac{v}{R} = \frac{v_m}{R}\sin\omega t = i_m\sin\omega t, \qquad i_m = \frac{v_m}{R}.$$

Voltage and current hit zero, peak and trough at the *same* instants — they are **in phase**. The resistor doesn't care that the signal is changing; it only sees the present voltage.

### RMS values — the "DC-equivalent"

The average current over a cycle is zero (it spends as long negative as positive), so averaging $i$ is useless. But power isn't zero, because heating goes as $i^2$, which is always positive:

$$p = i^2 R = i_m^2 R \sin^2\omega t.$$

The average of $\sin^2\omega t$ over a cycle is $\tfrac12$ (since $\sin^2\theta = \tfrac12(1-\cos2\theta)$ and $\langle\cos2\omega t\rangle = 0$). So

$$\bar p = \tfrac12 i_m^2 R.$$

To make this look like the DC formula $P = I^2 R$, define the **root-mean-square** current — the steady DC current that would dissipate the same average power:

$$\boxed{I_{\text{rms}} = \frac{i_m}{\sqrt2} = 0.707\, i_m}, \qquad V_{\text{rms}} = \frac{v_m}{\sqrt2}.$$

So "$230$ V mains" is an *rms* value; its peak is $v_m = \sqrt2\times230 \approx 325$ V. Every meter you'll ever read reports rms. (For a *symmetric* sine; for other waveforms the factor $\sqrt2$ changes — see the traps.) With rms values, $P = V_{\text{rms}}I_{\text{rms}} = I_{\text{rms}}^2 R$, identical in form to DC.

### Phasors — sinusoids as rotating arrows

Picture an arrow of length $v_m$ rotating counter-clockwise at angular speed $\omega$. Its *vertical projection* is $v_m\sin\omega t$ — exactly our voltage. That arrow is a **phasor**. Two sinusoids of the same frequency are two phasors with a fixed angle between them (their phase difference). Because vertical projections add linearly, **adding two sinusoids = adding two phasors like vectors**. This converts trig-heavy algebra into geometry — Pythagoras and right triangles. (They aren't true vectors; it's a bookkeeping trick that happens to obey vector addition.)

### AC through a pure inductor — current lags by $90°$

An inductor opposes *changes* in current via a back-emf $L\,di/dt$ (Faraday/Lenz, from [[phy-20-emi]]). Kirchhoff's loop rule gives $v_m\sin\omega t = L\dfrac{di}{dt}$, so

$$\frac{di}{dt} = \frac{v_m}{L}\sin\omega t \;\Rightarrow\; i = -\frac{v_m}{\omega L}\cos\omega t = \frac{v_m}{\omega L}\sin\!\Big(\omega t - \frac{\pi}{2}\Big).$$

The current **lags** the voltage by $\pi/2$. The ratio of peak voltage to peak current is the **inductive reactance**:

$$\boxed{X_L = \omega L = 2\pi\nu L}, \qquad i_m = \frac{v_m}{X_L}.$$

Reactance has units of ohms and plays the role of resistance. Notice $X_L \propto \nu$: an inductor blocks high frequencies and passes DC freely (at $\nu=0$, $X_L=0$ — a plain wire). **Why no power?** Average power $\propto \langle\sin\omega t\cdot\cos\omega t\rangle = \tfrac12\langle\sin2\omega t\rangle = 0$. The inductor stores energy in its magnetic field for a quarter cycle, then hands it all back — a **wattless** element.

### AC through a pure capacitor — current leads by $90°$

For a capacitor, $q = Cv$, so $i = dq/dt = C\,dv/dt = \omega C v_m\cos\omega t$:

$$i = \omega C v_m \sin\!\Big(\omega t + \frac{\pi}{2}\Big).$$

The current **leads** the voltage by $\pi/2$. The **capacitive reactance** is

$$\boxed{X_C = \frac{1}{\omega C} = \frac{1}{2\pi\nu C}}, \qquad i_m = \frac{v_m}{X_C}.$$

Here $X_C \propto 1/\nu$: a capacitor *blocks* DC (infinite reactance at $\nu=0$, consistent with [[phy-16-capacitance]]) but passes high frequencies. Like the inductor, it stores energy (in its electric field) and returns it — **zero average power**.

> **Memory hook — "CIVIL":** in a **C**apacitor, **I** leads **V**; **V** leads **I** in an **L** (inductor).

### The series LCR circuit — the centerpiece

Put $R$, $L$, $C$ in series across $v = v_m\sin\omega t$. The same current $i = i_m\sin(\omega t + \phi)$ flows through all three (series). Using phasors with the *current* as reference:

- $V_R = i_m R$ is **in phase** with $i$,
- $V_L = i_m X_L$ is **$90°$ ahead** of $i$,
- $V_C = i_m X_C$ is **$90°$ behind** $i$.

$V_L$ and $V_C$ point in exactly opposite directions, so they partly cancel: their resultant is $|V_L - V_C| = i_m|X_L - X_C|$, perpendicular to $V_R$. By Pythagoras the source voltage is the hypotenuse:

$$v_m = \sqrt{V_R^2 + (V_L - V_C)^2} = i_m\sqrt{R^2 + (X_L - X_C)^2}.$$

Define the **impedance** $Z$ — the AC analogue of resistance:

$$\boxed{Z = \sqrt{R^2 + (X_L - X_C)^2}}, \qquad i_m = \frac{v_m}{Z}, \qquad I_{\text{rms}} = \frac{V_{\text{rms}}}{Z}.$$

The current's phase relative to the voltage:

$$\boxed{\tan\phi = \frac{X_L - X_C}{R}}.$$

If $X_L > X_C$ the circuit is **inductive** ($\phi>0$, current lags); if $X_C > X_L$ it's **capacitive** ($\phi<0$, current leads). The **impedance triangle** has legs $R$ and $(X_L - X_C)$ and hypotenuse $Z$, with $\cos\phi = R/Z$.

**Special cases** drop out by deleting an element: a series $RL$ circuit has $Z=\sqrt{R^2+X_L^2}$; series $RC$ has $Z=\sqrt{R^2+X_C^2}$; series $LC$ has $Z=|X_L-X_C|$. The same circuits with a *DC* source (from [[phy-20-emi]]) are the transient charging/decay limits ($\omega\to0$): the inductor becomes a wire, the capacitor an open switch.

### Resonance — the dramatic peak

The impedance $Z = \sqrt{R^2 + (X_L - X_C)^2}$ is *smallest* when the reactances cancel, $X_L = X_C$:

$$\omega_0 L = \frac{1}{\omega_0 C} \;\Rightarrow\; \boxed{\omega_0 = \frac{1}{\sqrt{LC}}}, \qquad \nu_0 = \frac{1}{2\pi\sqrt{LC}}.$$

At this **resonant frequency**, $Z = R$ (minimum), so the current is *maximum*: $i_m = v_m/R$. The circuit looks purely resistive ($\phi = 0$, $\cos\phi = 1$), and $V_L$ and $V_C$ — though individually large — cancel exactly. This is identical to driven [[phy-13-shm]] at its natural frequency: $\omega_0 = 1/\sqrt{LC}$ is the natural frequency of the LC oscillator, just as $\omega_0=\sqrt{k/m}$ is for a spring. **Resonance needs both $L$ and $C$** — an $RL$ or $RC$ circuit can never resonate.

This is exactly how a radio **tunes**: you vary $C$ until $\nu_0$ matches one station's frequency, and that station's signal drives a huge current while all others are off-resonance and ignored.

### Sharpness of resonance — the quality factor $Q$

How *selectively* the circuit peaks is measured by the **quality factor**. The current falls to $1/\sqrt2$ of its peak (half-power points) at frequencies $\omega_0 \pm \Delta\omega$, with **bandwidth** $2\Delta\omega = R/L$. Define

$$\boxed{Q = \frac{\omega_0 L}{R} = \frac{1}{\omega_0 C R} = \frac{1}{R}\sqrt{\frac{L}{C}} = \frac{\omega_0}{2\Delta\omega}}.$$

High $Q$ (small $R$) means a sharp, selective peak — good radio tuning. $Q$ also equals the voltage magnification: at resonance $V_L = V_C = Q\,V_{\text{source}}$, so the voltage across $L$ or $C$ can be many times the source voltage (Example 4). Small $R$, large $Q$, sharp tuning.

### Power in an AC circuit — the power factor

The instantaneous power is $p = vi = v_m i_m \sin\omega t\,\sin(\omega t+\phi)$. Averaging over a cycle (using $\sin A\sin B = \tfrac12[\cos(A-B)-\cos(A+B)]$ and $\langle\cos(2\omega t + \phi)\rangle = 0$):

$$\boxed{P_{\text{avg}} = V_{\text{rms}} I_{\text{rms}} \cos\phi = I_{\text{rms}}^2 R}.$$

The factor $\cos\phi = R/Z$ is the **power factor**. Key cases:

- **Pure $R$:** $\phi=0$, $\cos\phi=1$ — full power.
- **Pure $L$ or $C$:** $\phi=\pm90°$, $\cos\phi=0$ — *zero* power. The current still flows but does no net work: a **wattless current**.
- **At resonance:** $\phi=0$, $\cos\phi=1$ — maximum power $I_{\text{rms}}^2 R$.

Only the **resistor** ever dissipates energy. A low power factor (large $\phi$) wastes transmission capacity: to deliver a given power you must push more current, and the extra current burns $I^2R$ in the lines. Power companies add capacitors to **correct** an inductive load's power factor back toward $1$ — the leading wattless current of the capacitor cancels the lagging wattless current of the inductive load.

### The LC oscillator — free oscillations

Charge a capacitor, connect it across an inductor (no $R$), and energy sloshes between the electric field of $C$ and the magnetic field of $L$ — undamped electrical [[phy-13-shm]]. The charge obeys $L\dfrac{d^2q}{dt^2} + \dfrac{q}{C} = 0$, giving $q = q_0\cos\omega_0 t$ with $\omega_0 = 1/\sqrt{LC}$. Total energy $\tfrac{q^2}{2C} + \tfrac12 Li^2$ stays constant — the analogue of $\tfrac12 kx^2 + \tfrac12 mv^2$ ($L\leftrightarrow m$, $1/C\leftrightarrow k$). Real circuits have $R$, so the oscillation damps.

### The AC generator — where the sine comes from

Every sine wave in this chapter starts at a power station, and the machine that makes it is the **AC generator** (alternating-current dynamo). Spin a coil of $N$ turns and area $A$ at angular speed $\omega$ inside a uniform magnetic field $B$ (the detailed derivation lives in [[phy-20-emi]]). As the coil turns, the flux through it is $\Phi = NBA\cos\omega t$ — maximum when the coil faces the field, zero when its plane lies along the field. Faraday's law turns that *changing* flux into an emf:

$$\varepsilon = -\frac{d\Phi}{dt} = NBA\,\omega\sin\omega t = \varepsilon_0\sin\omega t, \qquad \varepsilon_0 = NBA\,\omega.$$

That is exactly the $v = v_m\sin\omega t$ we started the chapter with — so the sinusoid isn't an arbitrary choice, it falls straight out of a rotating coil. The peak emf $\varepsilon_0 = NBA\omega$ grows with more turns, a bigger coil, a stronger field, or faster rotation. The coil ends connect to the outside circuit through **slip rings** and brushes, which (unlike the split-ring commutator of a DC motor) keep the output alternating rather than flipping it. The mains frequency $\nu = 50$ Hz simply means the generator coil spins $50$ times per second.

### Transformers — why AC won

A **transformer** changes AC voltage using mutual induction ([[phy-20-emi]]). A primary coil of $N_p$ turns and secondary of $N_s$ turns share an iron core, so the same flux per turn links both. The induced emfs are $v_p = -N_p\,d\phi/dt$ and $v_s = -N_s\,d\phi/dt$, so

$$\boxed{\frac{V_s}{V_p} = \frac{N_s}{N_p}}.$$

For an ideal (lossless) transformer, power in $=$ power out, $V_p I_p = V_s I_s$, so

$$\frac{I_s}{I_p} = \frac{N_p}{N_s} = \frac{V_p}{V_s}.$$

$N_s > N_p$ **steps up** voltage (and steps *down* current); $N_s < N_p$ **steps down**. This is the killer feature of AC: step up to hundreds of kV for transmission so that line current — and hence $I^2R$ loss — is tiny, then step back down for safe household use. Real losses come from flux leakage, winding resistance, **eddy currents** (cut by laminating the core) and **hysteresis** (cut by soft magnetic material, from [[phy-19-magnetism-matter]]).

## Worked examples

**Example 1 — rms and peak (warm-up).** A $100\ \text{W}$ bulb runs on a $220\ \text{V}$, $50\ \text{Hz}$ supply. Find its resistance, the peak supply voltage, and the rms current.

$220$ V is rms. Resistance: $R = V_{\text{rms}}^2/P = (220)^2/100 = 484\ \Omega$. Peak voltage: $v_m = \sqrt2\,V_{\text{rms}} = 1.414\times220 = 311\ \text{V}$. RMS current: $I = P/V_{\text{rms}} = 100/220 = 0.455\ \text{A}$.

**Example 2 — series RC impedance and the voltage "paradox."** A $200\ \Omega$ resistor and a $15.0\ \mu\text{F}$ capacitor are in series across $220\ \text{V}$, $50\ \text{Hz}$. Find the current and the voltages across $R$ and $C$.

$X_C = \dfrac{1}{2\pi\nu C} = \dfrac{1}{2\pi(50)(15\times10^{-6})} = 212\ \Omega.$ Impedance $Z = \sqrt{R^2 + X_C^2} = \sqrt{200^2 + 212^2} = 291.5\ \Omega.$

$I = V/Z = 220/291.5 = 0.755\ \text{A}.$ Then $V_R = IR = 0.755\times200 = 151\ \text{V}$ and $V_C = IX_C = 0.755\times212 = 160\ \text{V}$.

Their *arithmetic* sum is $311$ V $> 220$ V — impossible? No: they are $90°$ out of phase, so they add as **vectors**: $\sqrt{V_R^2 + V_C^2} = \sqrt{151^2+160^2} = 220\ \text{V}$ — exactly the source. **Never add AC voltages algebraically.**

**Example 3 — full LCR with power.** A peak voltage $283\ \text{V}$, $50\ \text{Hz}$ source drives a series circuit with $R = 3\ \Omega$, $L = 25.48\ \text{mH}$, $C = 796\ \mu\text{F}$. Find $Z$, $\phi$, and the power dissipated.

$X_L = 2\pi\nu L = 2\pi(50)(25.48\times10^{-3}) = 8\ \Omega.$ $X_C = \dfrac{1}{2\pi\nu C} = \dfrac{1}{2\pi(50)(796\times10^{-6})} = 4\ \Omega.$

$Z = \sqrt{R^2 + (X_L-X_C)^2} = \sqrt{3^2 + (8-4)^2} = \sqrt{9+16} = 5\ \Omega.$

$\tan\phi = \dfrac{X_L - X_C}{R} = \dfrac{8-4}{3} = 1.33 \Rightarrow \phi = +53.1°$. Since $X_L > X_C$ the circuit is **inductive** and the current *lags* the voltage by $53.1°$.

$V_{\text{rms}} = 283/\sqrt2 = 200\ \text{V}$, $I_{\text{rms}} = V_{\text{rms}}/Z = 200/5 = 40\ \text{A}$. Power $P = I_{\text{rms}}^2 R = 40^2\times3 = 4800\ \text{W}$. Power factor $\cos\phi = R/Z = 3/5 = 0.6$.

**Example 4 — resonance and voltage magnification (JEE favourite).** For a series LCR circuit with $R = 10\ \Omega$, $L = 1.0\ \text{H}$, $C = 1.0\ \mu\text{F}$ driven at resonance by a $10\ \text{V}$ (rms) source, find the resonant frequency, the current, the $Q$-factor, and the voltage across the inductor.

Resonant angular frequency: $\omega_0 = \dfrac{1}{\sqrt{LC}} = \dfrac{1}{\sqrt{1.0\times10^{-6}}} = 1000\ \text{rad/s}$, so $\nu_0 = \omega_0/2\pi \approx 159\ \text{Hz}.$

At resonance $Z = R = 10\ \Omega$, so $I = V/R = 10/10 = 1.0\ \text{A}.$

$Q = \dfrac{\omega_0 L}{R} = \dfrac{1000\times1.0}{10} = 100.$

Voltage across $L$: $V_L = I X_L = I\,\omega_0 L = 1.0\times1000\times1.0 = 1000\ \text{V}$ — a hundred times the source ($= Q\times V$). $V_C$ is equal and opposite, so the *net* across the LC pair is zero, yet each individually carries $1000$ V. This voltage magnification is real and can be dangerous in high-$Q$ circuits.

## Common traps

- **Adding AC voltages/currents arithmetically.** $V_R$, $V_L$, $V_C$ are out of phase. The source voltage is $\sqrt{V_R^2 + (V_L-V_C)^2}$, *never* $V_R+V_L+V_C$. The sum of magnitudes can legitimately exceed the source.
- **Forgetting peak vs rms.** "$220$ V supply" is rms; $v_m = \sqrt2\times220$. The $\sqrt2$ factor only holds for a *sine*; a square wave has $I_{\text{rms}} = i_m$, a triangular wave $i_m/\sqrt3$.
- **Thinking reactive elements dissipate power.** Pure $L$ and pure $C$ have $\cos\phi=0$ — *zero* average power. Only $R$ dissipates. $P = V_{\text{rms}}I_{\text{rms}}$ (without $\cos\phi$) is wrong unless $\phi=0$.
- **Resonance in RL or RC.** Impossible — you need both $L$ and $C$ for the reactances to cancel.
- **$X_L = X_C$ does not mean $V_L = V_C$ at all frequencies** — it's only true *at* resonance. Off resonance the reactances differ.
- **Maximum voltage across $C$ (or $L$) is not exactly at $\omega_0$.** The *current* peaks at resonance, but $V_C = I X_C$ peaks at a slightly *lower* frequency than $\omega_0$ (and $V_L$ slightly higher) — a subtle high-$Q$ effect that appears in tough JEE problems.
- **Power factor sign.** $\cos\phi$ is always taken positive for power; the *sign* of $\phi$ only tells you lead vs lag, not the magnitude of power.
- **Transformer doesn't create energy.** Stepping voltage up steps current down by the same ratio — $V_pI_p = V_sI_s$. A transformer does nothing on DC (no changing flux).

## Checkpoints

<details class="check"><summary>Checkpoint 1 — A pure inductor is connected to a $50$ Hz mains and draws current $I_1$. The frequency is doubled to $100$ Hz at the same rms voltage. What happens to the current?</summary>

The current **halves**. $X_L = 2\pi\nu L$ doubles when $\nu$ doubles, and $I = V/X_L$, so the current becomes $I_1/2$. (A capacitor would do the opposite — current would double, since $X_C \propto 1/\nu$.)

</details>

<details class="check"><summary>Checkpoint 2 — In a series LCR circuit at resonance, what is the impedance, the phase angle, and the power factor?</summary>

$Z = R$ (minimum), $\phi = 0$, power factor $\cos\phi = 1$. At resonance $X_L = X_C$ cancel, the circuit is purely resistive, current is maximum ($V/R$), and power dissipation $I^2R$ is maximum.

</details>

<details class="check"><summary>Checkpoint 3 — An ideal step-up transformer has $N_s/N_p = 5$. The primary draws $10$ A at $200$ V. What are the secondary voltage and current?</summary>

$V_s = (N_s/N_p)V_p = 5\times200 = 1000\ \text{V}$, and $I_s = (N_p/N_s)I_p = (1/5)\times10 = 2\ \text{A}$. Voltage steps up $5\times$, current steps down $5\times$; power is conserved ($200\times10 = 1000\times2 = 2000\ \text{W}$).

</details>

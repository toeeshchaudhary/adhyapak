# Alternating Current — Formula Sheet

| # | Formula | When to use |
|---|---------|-------------|
| 1 | $v = v_m\sin\omega t,\quad \omega = 2\pi\nu$ | Standard AC source voltage; $v_m$ = peak, $\nu$ = frequency |
| 2 | $I_{\text{rms}} = \dfrac{i_m}{\sqrt2} = 0.707\,i_m,\quad V_{\text{rms}} = \dfrac{v_m}{\sqrt2}$ | Convert peak ↔ rms for a sinusoid (e.g. 220 V mains → $v_m=311$ V) |
| 3 | $P = I_{\text{rms}}^2 R = V_{\text{rms}}I_{\text{rms}}$ (pure $R$) | Power in a resistive AC circuit; rms makes it look like DC |
| 4 | $i = i_m\sin\omega t,\ i_m = v_m/R$ | Pure resistor: current in phase with voltage |
| 5 | $X_L = \omega L = 2\pi\nu L$ | Inductive reactance (ohms); current **lags** $v$ by $90°$ |
| 6 | $X_C = \dfrac{1}{\omega C} = \dfrac{1}{2\pi\nu C}$ | Capacitive reactance (ohms); current **leads** $v$ by $90°$ |
| 7 | $i_m = \dfrac{v_m}{X_L}$ (inductor),  $i_m = \dfrac{v_m}{X_C}$ (capacitor) | Peak current in a purely reactive element |
| 8 | $Z = \sqrt{R^2 + (X_L - X_C)^2}$ | Impedance of a series LCR circuit |
| 9 | $i_m = \dfrac{v_m}{Z},\quad I_{\text{rms}} = \dfrac{V_{\text{rms}}}{Z}$ | Current amplitude / rms current in any series AC circuit |
| 10 | $\tan\phi = \dfrac{X_L - X_C}{R}$ | Phase of current relative to voltage; $\phi>0$ lags (inductive) |
| 11 | $\cos\phi = \dfrac{R}{Z}$ | Power factor of the circuit |
| 12 | $V = \sqrt{V_R^2 + (V_L - V_C)^2}$ | Combine element voltages (vector, NOT algebraic sum) |
| 13 | $Z_{RL} = \sqrt{R^2+X_L^2},\ Z_{RC}=\sqrt{R^2+X_C^2},\ Z_{LC}=|X_L-X_C|$ | Series RL, RC, LC special cases |
| 14 | $\omega_0 = \dfrac{1}{\sqrt{LC}},\quad \nu_0 = \dfrac{1}{2\pi\sqrt{LC}}$ | Resonant frequency ($X_L=X_C$); $Z=R$ min, $I$ max |
| 15 | $i_m^{\text{(res)}} = \dfrac{v_m}{R}$ | Peak current at resonance |
| 16 | $Q = \dfrac{\omega_0 L}{R} = \dfrac{1}{\omega_0 C R} = \dfrac{1}{R}\sqrt{\dfrac{L}{C}}$ | Quality factor / sharpness of resonance |
| 17 | $\text{Bandwidth} = 2\Delta\omega = \dfrac{R}{L} = \dfrac{\omega_0}{Q}$ | Width between half-power points |
| 18 | $V_L = V_C = Q\,V_{\text{source}}$ (at resonance) | Voltage magnification across $L$ or $C$ |
| 19 | $P_{\text{avg}} = V_{\text{rms}}I_{\text{rms}}\cos\phi = I_{\text{rms}}^2 R$ | Average power dissipated in any AC circuit |
| 20 | $\langle\sin^2\omega t\rangle = \langle\cos^2\omega t\rangle = \tfrac12,\ \langle\sin\omega t\cos\omega t\rangle = 0$ | Cycle-averages used to derive rms and power |
| 21 | $L\dfrac{d^2q}{dt^2}+\dfrac{q}{C}=0,\ \ q=q_0\cos\omega_0 t$ | LC free oscillations; $\omega_0 = 1/\sqrt{LC}$ |
| 22 | $\dfrac{V_s}{V_p} = \dfrac{N_s}{N_p}$ | Ideal transformer voltage ratio |
| 23 | $V_p I_p = V_s I_s,\ \ \dfrac{I_s}{I_p} = \dfrac{N_p}{N_s}$ | Ideal transformer current ratio (power conserved) |
| 24 | $v_m = \sqrt2\,V_{\text{rms}}$; square wave $I_{\text{rms}}=i_m$; triangular $I_{\text{rms}}=i_m/\sqrt3$ | rms for non-sinusoidal waveforms |

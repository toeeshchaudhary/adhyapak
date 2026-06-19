# Semiconductor Electronics — Formula Sheet

| # | Formula | When to use |
|---|---------|-------------|
| 1 | $E_g \approx 0$ (metal), $E_g < 3\,\text{eV}$ (semiconductor), $E_g > 3\,\text{eV}$ (insulator) | Classify a material from its band gap |
| 2 | $E_g(\text{C})=5.4$, $E_g(\text{Si})=1.1$, $E_g(\text{Ge})=0.7\,\text{eV}$ | Standard group-IV band gaps |
| 3 | $n_e = n_h = n_i$ | Intrinsic semiconductor carrier balance |
| 4 | $I = I_e + I_h$ | Total current is electron + hole contributions |
| 5 | $\sigma = e\,(n_e\mu_e + n_h\mu_h),\quad \rho = 1/\sigma$ | Conductivity from carrier densities and mobilities |
| 6 | $n_e \gg n_h$ (n-type), $\;n_h \gg n_e$ (p-type) | Majority/minority carriers in extrinsic material |
| 7 | $n_e n_h = n_i^2$ | Mass-action law (any doping); find the minority carrier |
| 8 | $n_e \approx N_D,\; n_h = n_i^2/N_D$ (n-type); $\;n_h \approx N_A,\; n_e = n_i^2/N_A$ (p-type) | Heavily-doped approximation |
| 9 | $n_i \propto T^{3/2}\,e^{-E_g/2k_BT}$ | Temperature dependence of intrinsic carriers |
| 10 | $V_0 \approx 0.3\,\text{V (Ge)},\ 0.7\,\text{V (Si)}$; width $\sim 10^{-7}\,\text{m}$ | Built-in barrier potential and depletion width |
| 11 | Forward: effective barrier $= V_0 - V$; Reverse: $= V_0 + V$ | Effect of bias on the junction barrier |
| 12 | $I = I_0\!\left(e^{eV/k_BT}-1\right)$ | Ideal diode equation (V–I characteristic) |
| 13 | $r_d = \dfrac{\Delta V}{\Delta I}$ | Dynamic (AC) resistance from the V–I slope |
| 14 | Threshold: $\sim 0.2\,\text{V (Ge)},\ 0.7\,\text{V (Si)}$ | Cut-in voltage for forward conduction |
| 15 | $I_s = \dfrac{V_{in}-V_Z}{R_s},\quad I_s = I_Z + I_L,\quad V_{out}=V_Z$ | Zener voltage-regulator analysis |
| 16 | $h\nu = E_g,\quad \lambda = \dfrac{hc}{E_g}$ ($hc = 1240\,\text{eV·nm}$) | LED emission wavelength / solar-cell matching |
| 17 | Half-wave: $f_{out}=f_{in}$; Full-wave: $f_{out}=2f_{in}$ | Ripple frequency of a rectifier |
| 18 | Half-wave: $V_{dc}=\dfrac{V_m}{\pi}$; Full-wave: $V_{dc}=\dfrac{2V_m}{\pi}$ | DC output of a rectifier (ideal diode) |
| 19 | Half-wave: $I_{rms}=\dfrac{I_m}{2}$; Full-wave: $I_{rms}=\dfrac{I_m}{\sqrt2}$ | RMS current of a rectifier |
| 20 | $\tau = R_L C$ | Capacitor-filter time constant (smoothing) |
| 21 | $Y=\bar A$ (NOT), $Y=A+B$ (OR), $Y=A\cdot B$ (AND), $Y=\overline{A\cdot B}$ (NAND), $Y=\overline{A+B}$ (NOR) | Boolean expressions for the five logic gates |

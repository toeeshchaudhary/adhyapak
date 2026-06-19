# Semiconductor Electronics — Previous-Year Questions

_246 questions · scraped from ExamSide_

### Q1. (JEE MAIN 2026 · medium)

$$ \text { The output } Y \text { for the given inputs } A \text { and } B \text { to the circuit is : } $$

![](https://app-content.cdn.examgoal.net/image/6y3zli1mnsiw09r/e6ab0794-3423-4203-8527-09b817424a30/31ec6ef0-34a6-11f1-8461-75c223c4ecce/file-6y3zli1mnsiw09s.png)

A. ![](https://app-content.cdn.examgoal.net/image/6y3zli1mnsixzvh/4f86407b-600a-4774-9e45-d95a924d85d2/693c48d0-34a6-11f1-8461-75c223c4ecce/file-6y3zli1mnsixzvi.png)
B. ![](https://app-content.cdn.examgoal.net/image/6y3zli1mnsixtv8/2fb4e841-16ab-46ef-90e9-9bc0ec238698/64986340-34a6-11f1-8461-75c223c4ecce/file-6y3zli1mnsixtv9.png)
C. ![](https://app-content.cdn.examgoal.net/image/6y3zli1mnsixkzh/dab8aa88-dffa-4c37-b117-54beb0d69541/5dbbf2d0-34a6-11f1-8461-75c223c4ecce/file-6y3zli1mnsixkzi.png)
D. ![](https://app-content.cdn.examgoal.net/image/6y3zli1mnsiwpiw/2f05b40c-6ed2-44a6-a710-00a7e539adcd/456e7b80-34a6-11f1-8461-75c223c4ecce/file-6y3zli1mnsiwpix.png)

**Answer:** B

<details><summary>Solution</summary>

The inputs are,

Interval I: From $\mathrm{t}=0$ to $\mathrm{t}=1$, Input $\mathrm{A}=0$, Input $\mathrm{B}=1$.

Interval II: From $\mathrm{t}=1$ to $\mathrm{t}=2$, Input $\mathrm{A}=1$, Input $\mathrm{B}=1$.

Interval III: From $\mathrm{t}=2$ to $\mathrm{t}=3$, Input $\mathrm{A}=1$, Input $\mathrm{B}=0$.

  

    Interval

    Input A

    Input B

  

  

    I

    0

    1

  

  

    II

    1

    1

  

  

    III

    1

    0

  

![](https://app-content.cdn.examgoal.net/image/6y3zli1mo2zlvm6/905510fb-399a-48b0-9c6d-60c6dc76bc2e/69ecdfd0-3a67-11f1-a0ae-9da33830bb19/file-6y3zli1mo2zlvm7.png)

For the output $Y_1$ the inputs are $A$ and $B$ directly. The corresponding logic gate is AND gate.

$$ \mathrm{Y}_1=\mathrm{A} \cdot \mathrm{~B} $$

$$ \begin{array}{|l|l|l|l|} \hline \text { Interval } & \text { Input A } & \text { Input B } & \text { Output } \mathrm{Y}_1 \\ \hline \text { I } & 0 & 1 & 0 \cdot 1=0 \\ \hline \text { II } & 1 & 1 & 1 \cdot 1=1 \\ \hline \text { III } & 1 & 0 & 1 \cdot 0=0 \\ \hline \end{array} $$

For the output $\mathrm{Y}_2$ the input B is directly but input A passes through a NOT gate .

$$ Y_2=\bar{A} \cdot B $$

$$ \begin{array}{|l|l|l|l|l|} \hline \text { Interval } & \text { Input A } & & \bar{A} & \text { Input B } \\ \hline \text { I } & 0 & 1 & 1 & \text { Output } \mathrm{Y}_2 \\ \hline \text { II } & 1 & 0 & 1 & 0 \cdot 1=0 \\ \hline \text { III } & 1 & 0 & 0 & 0 \cdot 0=0 \\ \hline \end{array} $$

For the final output Y the inputs are $\mathrm{Y}_1$ and $\mathrm{Y}_2$. The corresponding gate is OR gate.

$$ Y=Y_1+Y_2 $$

  

    Interval

    Input A

    Input B

    Y_{1}

    Y_{2}

    Y = Y_{1} + Y_{2}

  

  

    I

    0

    1

    0

    1

    0 + 1 = 1

  

  

    II

    1

    1

    1

    0

    1 + 0 = 1

  

  

    III

    1

    0

    0

    0

    0 + 0 = 0

  

![](https://app-content.cdn.examgoal.net/image/6y3zli1mnsixtv8/2fb4e841-16ab-46ef-90e9-9bc0ec238698/64986340-34a6-11f1-8461-75c223c4ecce/file-6y3zli1mnsixtv9.png)

Based on the logic analysis of the timing intervals, the correct output graph is represented in option (B).

</details>

---

### Q2. (JEE MAIN 2026 · easy)

Refer to the logic circuit given below. For two inputs ( $A=1, B=1$ ) and ( $A=0, B=1$ ), output ( Y ) will be $\_\_\_\_$ .

![](https://app-content.cdn.examgoal.net/image/6y3zli1mnt2wtlq/cae23d14-5d00-45ad-bb39-875dcc1118c7/7f2a4fe0-34f4-11f1-a0ba-554d230e3732/file-6y3zli1mnt2wtlr.png)

A. 1, 0 respectively
B. 0, 1 respectively
C. 0, 0 respectively
D. 1, 1 respectively

**Answer:** C

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/6y3zli1mo4fa6et/2e05c888-f196-4aed-96df-2b1c13b0cadb/7f457250-3b31-11f1-8c42-c7a7a182458c/file-6y3zli1mo4fa6eu.png)

$Y_1$ is the output of NOT Gate which takes input $A . Y_1=\bar{A}$

$$ \begin{array}{|l|l|} \hline \text { Input }(\mathrm{A}) & \text { Output }\left(\mathrm{Y}_1=\overline{\mathrm{A}}\right) \\ \hline 1 & 0 \\ \hline 0 & 1 \\ \hline \end{array} $$

$Y_2$ is the output of OR Gate which takes inputs $Y_1$ and $B . Y_2=Y_1+B=\bar{A}+B$

  

    A

    Y_{1} = A

    B

    Output (Y_{2} = A + B)

  

  

    1

    0

    1

    1

  

  

    0

    1

    1

    1

  

$Y_3$ is the output of AND Gate which takes inputs $Y_1$ and $B \cdot Y_3=Y_1 \cdot B=\bar{A} \cdot B$

  

    A

    Y_{1} = A

    B

    Output (Y_{3} = A · B)

  

  

    1

    0

    1

    0

  

  

    0

    1

    1

    1

  

$Y$ is the output of NOR Gate which takes inputs $Y_2$ and $Y_3 . Y=\overline{Y_2+Y_3}$

  

    A

    B

    Y_{2} = A + B

    Y_{3} = A · B

    Y = Y_{2} + Y_{3}

  

  

    1

    1

    1

    0

    1 + 0 = 1 = 0

  

  

    0

    1

    1

    1

    1 + 1 = 1 = 0

  

For both input sets ( $A=1, B=1$ ) and ( $A=0, B=1$ ), the output $Y$ is 0 . 

Thus, the correct option is ( $C$ ).

</details>

---

### Q3. (JEE MAIN 2026 · medium)

The maximum rated power of the LED is 2 mW and it is used in the circuit with input voltage of 5 V as shown in the figure below. The current through resistance $R_S$ is 0.5 mA .

The minimum value of the resistance of $R_S$, to ensure that the LED is not damaged is $\_\_\_\_$ $\mathrm{k} \Omega$.

![](https://app-content.cdn.examgoal.net/image/6y3zli1mo5o9w11/70b9de56-1036-4030-b152-bd2e1ded389a/72100950-3be1-11f1-aafb-6f2b8ad54979/file-6y3zli1mo5o9w12.png)

A. 6
B. 2
C. 4
D. 5

**Answer:** B

<details><summary>Solution</summary>

The input voltage is $\mathrm{V}_{\mathrm{s}}=5 \mathrm{~V}$.

The total current in shunt resistance is $\mathrm{I}_{\mathrm{s}}=0.5 \mathrm{~mA}=0.5 \times 10^{-3} \mathrm{~A}$.

The power rating of LED is $\mathrm{P}_{\mathrm{LED}}=2 \mathrm{~mW}=2 \times 10^{-3} \mathrm{~W}$.

The resistance added parallel to LED is R $=1 \mathrm{k} \Omega=1000 \Omega$.

As the diode in branch containing $R$ is in reverse biased, so current through it is zero. Hence, the current through LED is same as that through $\mathrm{R}_{\mathrm{S}}, \mathrm{I}_{\text {LED }}=0.5 \mathrm{~mA}=0.5 \times 10^{-3} \mathrm{~A}$

The power rating of LED is $2 \times 10^{-3} \mathrm{~W}$,

Since $\mathrm{V}_{\mathrm{L}}=\mathrm{I}_{\mathrm{R}} \times \mathrm{R}$, we have $\mathrm{I}_{\mathrm{R}}=\frac{\mathrm{V}_{\mathrm{L}}}{1000}$.

To find the maximum safe operating voltage for the LED, we use the power formula:

$$ \mathrm{P}=\mathrm{V} \times \mathrm{I} $$

The power consumed by the LED is $\mathrm{P}_{\mathrm{LED}}=\mathrm{V}_{\mathrm{L}} \times \mathrm{I}_{\mathrm{LED}}$.

$$ 2 \times 10^{-3}=V_L \times 0.5 \times 10^{-3} \Rightarrow V_L=4 V $$

From the circuit, the voltage drop across $R_S$ is $V_{R_S}=V_S-V_L$.

$$ V_{R_S}=5 \mathrm{~V}-4 \mathrm{~V}=1 \mathrm{~V} $$

By Ohm's Law $\mathrm{R}_{\mathrm{S}}=\frac{\mathrm{V}_{\mathrm{R}_{\mathrm{S}}}}{\mathrm{I}_{\mathrm{s}}}=\frac{1}{0.5 \times 10^{-3}}=2 \times 10^3 \Omega=2 \mathrm{k} \Omega$

Therefore, the minimum value of the resistance $\mathrm{R}_{\mathrm{S}}$ to ensure that LED is not damaged is $2 \mathrm{k} \Omega$. Thus, the correct option is (B).

</details>

---

### Q4. (JEE MAIN 2026 · easy)

In a semiconductor $p$-n diode, the doping concentrations on $p$-side and $n$-side are $10^{15}$ atoms $/ \mathrm{cm}^3$ and $10^{18}$ atoms $/ \mathrm{cm}^3$, respectively. Which one of the following statements is true?

A. Widths of depletion region on either side of the interface are equal
B. The depletion region width is more on p -side compared to that in n -side
C. The depletion region width is more on $n$-side compared to that in $p$-side
D. No depletion region forms because of unequal doping concentrations on p and n -sides

**Answer:** B

<details><summary>Solution</summary>

When a $\mathrm{p}-\mathrm{n}$ junction is formed, holes from the p -side and electrons from the n -side diffuse across the junction, leaving behind immobile ionized dopant atoms. The total negative charge on the p -side of the depletion region must exactly balance the total positive charge on the n -side:

$$ \left|Q_p\right|=\left|Q_n\right| $$

The charge in each region is the product of the electronic charge ( e ), the doping concentration and the volume of region (V).

$$ \mathrm{Q}=\mathrm{eNV} $$

The volume of region is the product of width of the depletion region ( w ) and the cross-sectional area (A),

$$ \mathrm{V}=\mathrm{Aw} $$

So, the charge in each region is $\mathrm{Q}=\mathrm{eNAw}$

On the p -side: $\mathrm{Q}_{\mathrm{p}}=\mathrm{e} \cdot \mathrm{A} \cdot \mathrm{N}_{\mathrm{a}} \cdot \mathrm{w}_{\mathrm{p}} \ldots$ (i)

On the n -side: $\mathrm{Q}_{\mathrm{n}}=\mathrm{q} \cdot \mathrm{A} \cdot \mathrm{N}_{\mathrm{d}} \cdot \mathrm{w}_{\mathrm{n}} \ldots$ (ii)

Where $w_p$ and $w_n$ are the widths of the depletion layer in the $p$ and $n$ regions, and $N_a$ and $N_d$ are the acceptor and donor concentrations.

Equating the two:

$$ e A N_a w_p=e A N_d w_n $$

$$\Rightarrow $$ $$ \frac{\mathrm{w}_{\mathrm{p}}}{\mathrm{w}_{\mathrm{n}}}=\frac{\mathrm{N}_{\mathrm{d}}}{\mathrm{~N}_{\mathrm{a}}} $$

The acceptor concentration in p -side is $\mathrm{N}_{\mathrm{a}}=10^{15}$ atoms $/ \mathrm{cm}^3$

The donor concentration in n -side is $\mathrm{N}_{\mathrm{d}}=10^{18}$ atoms $/ \mathrm{cm}^3$

Since $\mathrm{N}_{\mathrm{d}}>\mathrm{N}_{\mathrm{a}} \Rightarrow \mathrm{x}_{\mathrm{p}}>\mathrm{x}_{\mathrm{n}}$.

So, the depletion region penetrates deeper into the side that is more lightly doped.

Because the p -side has a much lower concentration ( $10^{15}$ ) than the n -side ( $10^{18}$ ), the depletion region width is more on the p-side. 

Thus, the correct option is (B).

</details>

---

### Q5. (JEE MAIN 2026 · easy)

For the given logic circuit, which of the following inputs combination will make both LED-1 and LED-2 to glow?

![](https://app-content.cdn.examgoal.net/image/6y3zli1mnumvn4s/ee26259d-4c6f-4c4f-8158-d9abbf999418/5d9711c0-35cf-11f1-afe3-1d14009f2e59/file-6y3zli1mnumvn4t.png)

A. $$ \mathrm{A}=0, \mathrm{~B}=1, \mathrm{C}=1 $$
B. $$ \mathrm{A}=1, \mathrm{~B}=0, \mathrm{C}=0 $$
C. $$ \mathrm{A}=1, \mathrm{~B}=0, \mathrm{C}=1 $$
D. $$ \mathrm{A}=1, \mathrm{~B}=1, \mathrm{C}=0 $$

**Answer:** C

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/6y3zli1mobtacfv/10730ec8-cb81-4312-b472-a371d16e3155/c04864b0-3f41-11f1-945b-a7f83dc9b71d/file-6y3zli1mobtacfw.webp)

$Y_1$ is the output of an OR gate whose inputs are $A$ and $B$,

$$ Y_1=A+B $$

$Y_2$ is an AND gate taking $Y_1$ and $C$ as input

$$ Y_2=(A+B) \cdot C $$

$Y_3$ is an AND gate taking $Y_2$ and $A$ as input,

$$ \begin{gathered} Y_3=[(A+B) \cdot C] \cdot A \\ Y_3=A \cdot(A+B) \cdot C=A \cdot C \end{gathered} $$

So, the truth table is,

  

    A

    B

    C

    Y_{1} = A + B

    Y_{2} = (A + B) · C

    Y_{3} = A · C

  

  

    0

    0

    0

    0

    0

    0

  

  

    0

    0

    1

    0

    0

    0

  

  

    0

    1

    0

    1

    0

    0

  

  

    0

    1

    1

    1

    1

    0

  

  

    1

    0

    0

    1

    0

    0

  

  

    1

    0

    1

    1

    1

    1

  

  

    1

    1

    0

    1

    0

    0

  

  

    1

    1

    1

    1

    1

    1

  

LED1 glows when $Y_1=1$ and LED2 glows when $Y_3=1$

So for both the LEDs to glow we need $Y_1=1$ and $Y_3=1$

From the table, this happens when:

Since $\mathrm{Y}_3=\mathrm{A} \cdot \mathrm{C}$, so $\mathrm{A}=1, \mathrm{C}=1$

And $\mathrm{Y}_1$ will automatically be 1 because $\mathrm{A}=1$

Hence, the possible combinations are ( $A=1, B=0, C=1$ ) and ( $A=1, B=1, C=1$ ). 

Thus, the correct option is (C).

</details>

---

### Q6. (JEE MAIN 2026 · easy)

Given below are two statements: one is labelled as Assertion A and the other is labelled as Reason $\mathbf{R}$

**Assertion A :** A diode under reverse-biased condition provides very small current which is nearly independent of voltage until a critical limit at which the current increases drastically.

**Reason R :** Below the critical voltage limit, only majority charge carriers flow which increases drastically above critical voltage.

choose the correct answer from the options given below

A. Both $\mathbf{A}$ and $\mathbf{R}$ are true and $\mathbf{R}$ is the correct explanation of $\mathbf{A}$
B. Both $\mathbf{A}$ and $\mathbf{R}$ are true but $\mathbf{R}$ is NOT the correct explanation of $\mathbf{A}$
C. A is true but $\mathbf{R}$ is false
D. A is false but $\mathbf{R}$ is true

**Answer:** C

<details><summary>Solution</summary>

In reverse bias, the positive terminal of the battery is connected to the n-side and the negative terminal to the p-side. This widens the depletion layer and increases the potential barrier.

![](https://app-content.cdn.examgoal.net/image/6y3zli1modcul4x/64ad90e5-7015-4f0e-b414-1724d374494f/09497620-401b-11f1-8e53-37cb4caa39f1/file-6y3zli1modcul4y.webp)

Only a very small current, known as the reverse saturation current, flows.

This current is caused by the drift of minority charge carriers (electrons in p-type and holes in n-type) across the junction.

Because the number of minority carriers is small and depends mainly on temperature, the current remains nearly constant (independent of voltage) until a high enough voltage, called the Zener or Breakdown voltage, is reached.

At this critical limit, the current increases drastically due to junction breakdown. Therefore, Assertion A is true.

So, the current flowing below the breakdown voltage is due to minority charge carriers, not majority carriers.

Majority carriers are pushed away from the junction in reverse bias, which is why they do not contribute to the current. Therefore, the statement that "only majority charge carriers flow" is incorrect in the reverse bias. Therefore, Reason R is false.

Thus, assertion A is true, but reason R is false. 

Hence, the correct option is (C).

</details>

---

### Q7. (JEE MAIN 2026 · easy)

Two 4 bits binary numbers, $A=1101$ and $B=1010$ are given in the inputs of a logic circuit shown in figure below. The output $(Y)$ will be :

![](https://app-content.cdn.examgoal.net/image/6y3zli1moe1u4a0/a82216ff-b496-420f-ba83-6c689dee2e9a/c07e2190-407c-11f1-82b7-995bb104edcb/file-6y3zli1moe1u4a1.png)

A. $$ Y=1101 $$
B. $$ Y=0010 $$
C. $$ Y=0111 $$
D. $$ Y=1000 $$

**Answer:** A

<details><summary>Solution</summary>

Gate 1 is a NOT gate connected to input A . It flips the bits of input A .

$$ \begin{array}{|l|l|l|} \hline \text { Bit } & \text { Input A } & \text { Output of Gate 1 (NOT) } \\ \hline 1^{\text {st }} & 1 & 0 \\ \hline 2^{\text {nd }} & 1 & 0 \\ \hline 3^{\text {rd }} & 0 & 1 \\ \hline 4^{\text {th }} & 1 & 0 \\ \hline \end{array} $$

So, the output of NOT gate is 0010 .

An AND gate performs a bitwise logical multiplication. The output Y is 1 only if both corresponding input bits are 1 ; otherwise, the output is 0 .

The inputs to the final NAND gate are the output of the NOT gate ( 0010 ) and the input $\mathrm{B}=1010$. The Boolean expression for the NAND gate is $Y=\overline{(N O T A) \cdot B}$.

  

    NOT A

    B

    AND operation

    NAND operation (Y)

  

  

    0

    1

    0

    1

  

  

    0

    0

    0

    1

  

  

    1

    1

    1

    0

  

  

    0

    0

    0

    1

  

Combining the bits from the NAND operation, we get $\mathrm{Y}=1101$. 

Hence, the correct option is (A).

</details>

---

### Q8. (JEE MAIN 2026 · easy)

Consider a circuit consisting of a capacitor $(20 \mu \mathrm{~F})$, resistor $(100 \Omega)$ and two identical diodes as shown in figure. The resistance of diode under forward biasing condition is $10 \Omega$. The time constant of the circuit is $\alpha \times 10^{-3} \mathrm{~s}$. The value of $\alpha$ is $\_\_\_\_$

![](https://app-content.cdn.examgoal.net/image/6y3zli1moe2kgrb/db099333-5b16-46e1-a83b-32d49e8b0010/9d2bbe70-407f-11f1-82b7-995bb104edcb/file-6y3zli1moe2kgrc.png)

A. 2.2
B. 2.0
C. 2.1
D. 2.4

**Answer:** A

<details><summary>Solution</summary>

In the given circuit, the two diodes are connected in parallel but with opposite polarities. When a DC voltage V is applied,

![](https://app-content.cdn.examgoal.net/image/6y3zli1moe2n4wj/6587bb8e-9d1a-408e-9e30-62628660012e/e770ce30-407f-11f1-82b7-995bb104edcb/file-6y3zli1moe2n4wk.png)

Diode $\mathrm{D}_1$ will be forward biased, acting as a closed switch with resistance $10 \Omega$.

The other diode $\mathrm{D}_2$ will be reverse biased, acting as an open switch with infinite resistance.

Therefore, only one diode branch conducts current at any given time.

The resultant circuit is,

![](https://app-content.cdn.examgoal.net/image/6y3zli1moe2p2bp/711f337c-6ab7-446c-9349-d9815a8c848e/1d112350-4080-11f1-82b7-995bb104edcb/file-6y3zli1moe2p2bq.png)

The circuit is a series combination of the capacitor ( C ), the main resistor ( R ), and the forward-biased diode resistance ( $R_d$ ).

$$ \mathrm{R}_{\text {total }}=\mathrm{R}+\mathrm{R}_{\mathrm{d}} $$

Given $\mathrm{R}=100 \Omega$ and $\mathrm{R}_{\mathrm{d}}=10 \Omega$ :

$$ \mathrm{R}_{\text {total }}=100+10=110 \Omega $$

The time constant of an RC circuit is defined as the product of the total resistance and the capacitance:

$$ \tau=\mathrm{R}_{\text {total }} \times \mathrm{C} $$

The capacitance is given as $\mathrm{C}=20 \mu \mathrm{~F}=20 \times 10^{-6} \mathrm{~F}$ :

$$ \tau=110 \times\left(20 \times 10^{-6}\right) $$

$$\Rightarrow $$ $\tau=2200 \times 10^{-6} \mathrm{~s}$

$$\Rightarrow $$ $\tau=2.2 \times 10^{-3} \mathrm{~s}=\alpha \times 10^{-3}$

$$ \Rightarrow \alpha=2.2 . $$

Therefore, the correct option is (A).

</details>

---

### Q9. (JEE MAIN 2026 · medium)

If X and Y are the inputs, the given circuit works as _________.

![](https://app-content.cdn.examgoal.net/image/6y3zli1mnrqovzd/ab0a8240-4937-4cd4-b031-5f669b96900e/ec549d90-3437-11f1-87a1-6b3ff65a2683/file-6y3zli1mnrqovze.png)

A. OR gate
B. AND gate
C. NAND gate
D. NOR gate

**Answer:** D

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/6y3zli1mol3zhxb/3b234faa-3977-445e-ae1c-28f4687b75f7/a4e260f0-445e-11f1-8597-8b52232dc129/file-6y3zli1mol3zhxc.png)

All four gates in the circuit are NAND gates.

For the output $\mathrm{Z}_1$ and $\mathrm{Z}_2$ :

The inputs to these NAND gates are shorted together. When both inputs of a NAND gate are the same, it acts as a NOT gate.

$$ \mathrm{Z}_1=\overline{\mathrm{X} \cdot \mathrm{X}}=\overline{\mathrm{X}} $$

  

    X

    X

    X · X

    Z_{1} = X · X

  

  

    0

    0

    0

    1

  

  

    0

    0

    0

    1

  

  

    1

    1

    1

    0

  

  

    1

    1

    1

    0

  

$\mathrm{Z}_2=\overline{\mathrm{Y} \cdot \mathrm{Y}}=\overline{\mathrm{Y}}$

  

    Y

    Y

    Y · Y

    Z_{2} = Y · Y

  

  

    0

    0

    0

    1

  

  

    1

    1

    1

    0

  

  

    0

    0

    0

    1

  

  

    1

    1

    1

    0

  

For the output $\mathrm{Z}_3$ :

This NAND gate takes the outputs $\mathrm{Z}_1$ and $\mathrm{Z}_2$ as its inputs.

$$ \mathrm{Z}_3=\overline{\mathrm{Z}_1 \cdot \mathrm{Z}_2}=\overline{\overline{\mathrm{X}} \cdot \overline{\mathrm{Y}}} $$

  

    Z_{1}

    Z_{2}

    Z_{1} · Z_{2}

    Z_{3} = Z_{1} · Z_{2}

  

  

    1

    1

    1

    0

  

  

    1

    0

    0

    1

  

  

    0

    1

    0

    1

  

  

    0

    0

    0

    1

  

Using De Morgan's Theorem $\overline{\mathrm{A} \cdot \mathrm{B}}=\overline{\mathrm{A}}+\overline{\mathrm{B}}$ :

$$ \mathrm{Z}_3=\overline{\overline{\mathrm{X}}}+\overline{\overline{\mathrm{Y}}}=\mathrm{X}+\mathrm{Y} $$

So, the gate 3 behaves as an OR gate.

For the final output $\mathrm{Z}_4$ :

The final gate is again a NAND gate with shorted inputs, acting as another NOT gate. It inverts the output $\mathrm{Z}_3$

  

    Z_{3}

    Z_{3}

    Z_{3} · Z_{3}

    Z_{4} = Z_{3} · Z_{3}

  

  

    0

    0

    0

    1

  

  

    1

    1

    1

    0

  

  

    1

    1

    1

    0

  

  

    1

    1

    1

    0

  

So, output $=\overline{\mathrm{Z}_3}=\overline{\mathrm{X}+\mathrm{Y}}$

The final expression $\overline{X+Y}$ corresponds to the truth table of a NOR gate.

  

    X

    Y

    Z_{4} (Output)

  

  

    0

    0

    1

  

  

    0

    1

    0

  

  

    1

    0

    0

  

  

    1

    1

    0

  

Therefore, the given circuit works as a NOR gate. 

Hence, the correct option is (D).

</details>

---

### Q10. (JEE MAIN 2026 · medium)

For the given circuit (shown in part (A)) the time dependent input voltage $v_{in}(t)$ and corresponding output $v_{o}(t)$ are shown in part (B) and part (C), respectively. Identify the components that are used in the circuit between points X and Y.

![](https://app-content.cdn.examgoal.net/image/6y3zli1mon0p2a6/a2db1b4b-8cd6-425a-b778-f5420952d304/589edee0-456b-11f1-a090-2f49797ebef7/file-6y3zli1mon0p2a7.png)
![](https://app-content.cdn.examgoal.net/image/6y3zli1mon0qlqa/dae4b44c-fa18-4aa7-bbfb-a3e684f2d0cb/8373d620-456b-11f1-a090-2f49797ebef7/file-6y3zli1mon0qlqb.png)

A. ![](https://app-content.cdn.examgoal.net/image/6y3zli1mnrkndmp/88fc96d5-1dcf-46ba-90e7-9a73b8dfebbb/4b91f310-3420-11f1-b6b2-bf17a61cc83e/file-6y3zli1mnrkndmq.png)
B. ![](https://app-content.cdn.examgoal.net/image/6y3zli1mnrkn6yk/a09088da-7ddf-40b8-afb1-12b1e456cb5d/466ad3c0-3420-11f1-b6b2-bf17a61cc83e/file-6y3zli1mnrkn6yl.png)
C. ![](https://app-content.cdn.examgoal.net/image/6y3zli1mnrkmzcn/d8724c34-f616-406e-bd8a-66780f86a281/408a2870-3420-11f1-b6b2-bf17a61cc83e/file-6y3zli1mnrkmzco.png)
D. ![](https://app-content.cdn.examgoal.net/image/6y3zli1mnrkmsnm/12f94687-ad12-47b3-a788-7ce2ff1b6e9f/3b5e2720-3420-11f1-b6b2-bf17a61cc83e/file-6y3zli1mnrkmsnn.png)

**Answer:** B

<details><summary>Solution</summary>

The input voltage is a sine wave with a peak value of 20 V .

The output voltage is clipped at +5 V during the positive half-cycle and at -5 V during the negative half-cycle.

The clipping levels are symmetrical and equal to the Zener voltage ( $\mathrm{V}_{\mathrm{Z}}=5 \mathrm{~V}$ )

To clip both halves of the waveform at the Zener voltage, two Zener diodes must be connected in seriesopposing (back-to-back) order.

For positive half-cycle ( $\mathrm{v}_{\text {in }}>5 \mathrm{~V}$ ):

One Zener diode becomes forward-biased (acting like a regular diode with a drop of $\approx 0 \mathrm{~V}$ for an ideal case, while the other reaches its breakdown region $\left(\mathrm{V}_{\mathrm{Z}}=5 \mathrm{~V}\right)$. The total voltage drop across the pair is 5 V , which appears as the output $\mathrm{v}_{\mathrm{o}}$.

For negative half-cycle ( $\mathrm{v}_{\mathrm{in}}The roles are reversed. The diode that was in breakdown now becomes forward-biased, and the other reaches its breakdown region at -5 V .

In part (A) of the given, the circuit already contains an ideal diode and a Zener diode in series. However, a standard symmetrical clipper that produces the output shown in part (C) typically uses two Zener diodes connected back-to-back.

Looking at the options, the circuit that corresponds to this clipping at $\pm 5 \mathrm{~V}$ is a pair of Zener diodes connected in series with their anodes or cathodes facing each other.

So, based on the output waveform , the correct component configuration between X and Y is the one that allows clipping at the Zener breakdown level in both directions.

Thus, the component between X and Y be with two diodes in opposite directions. Hence, the correct option is (B).

</details>

---

### Q11. (JEE MAIN 2026 · easy)

Two p-n junction diodes $D_1$ and $D_2$ are connected as shown in figure. $A$ and $B$ are input signals and $C$ is the output. The given circuit will function as a ________.

![](https://app-content.cdn.examgoal.net/image/6y3zli1ml7y1w37/c56dbff5-3491-444e-9ba1-b9b61835cf6e/9a16f030-01bc-11f1-8b93-a5765c7fcaf0/file-6y3zli1ml7y1w38.png)

A. AND Gate
B. OR Gate
C. NOR Gate
D. NAND Gate

**Answer:** A

<details><summary>Solution</summary>

For the input voltages at A and B we assume a positive logic system where 0 V represents logic 0 (LOW) and 5 V represents logic 1 (HIGH).

The supply voltage $\mathrm{V}_{\mathrm{dc}}=5 \mathrm{~V}$ connected through a resistor R to the output C .

Diodes $\mathrm{D}_1$ and $\mathrm{D}_2$ are connected with their n -sides (cathodes) toward the inputs A and B . They act as switches.

$$ \mathrm{A}=0 \mathrm{~V}, \mathrm{~B}=0 \mathrm{~V} \text { (Both LOW) } $$

Both diodes are forward-biased because the p -side (connected to $\mathrm{V}_{\mathrm{dc}}$ ) is at a higher potential than the n -side (connected to 0 V ). Current flows through the diodes to the ground. This pulls the potential at C down to approximately 0 V , i.e., output $\mathrm{C}=0$ (LOW).

$$ \begin{array}{|l|l|l|} \hline \text { A } & \text { B } & \text { C } \\ \hline 0 & 0 & 0 \\ \hline \end{array} $$

$\mathrm{A}=0 \mathrm{~V}, \mathrm{~B}=5 \mathrm{~V}$ (One LOW, One HIGH)

Diode $\mathrm{D}_1$ is forward-biased and conducts current to the 0 V input. This shorts point C to ground through the conducting diode. Diode $\mathrm{D}_2$ is reverse-biased and does not conduct. Because $\mathrm{D}_1$ is conducting, point C remains at approximately 0 V , i.e., output $\mathrm{C}=0$ (LOW).

$$ \begin{array}{|l|l|l|} \hline \text { A } & \text { B } & \text { C } \\ \hline 0 & 1 & 0 \\ \hline \end{array} $$

$$ \mathrm{A}=5 \mathrm{~V}, \mathrm{~B}=0 \mathrm{~V} \text { (One HIGH, One LOW) } $$

Diode $\mathrm{D}_2$ is forward-biased and conducts current to the 0 V input at B . This pulls point C down to ground level, i.e., output $\mathrm{C}=0$ (LOW).

$$ \begin{array}{|l|l|l|} \hline \text { A } & \text { B } & \text { C } \\ \hline 1 & 0 & 0 \\ \hline \end{array} $$

$$ \mathrm{A}=5 \mathrm{~V}, \mathrm{~B}=5 \mathrm{~V} \text { (Both HIGH) } $$

Both n -sides and p -sides of the diodes are at 5 V (or the n -side is higher than the p -side). The diodes do not conduct, i.e., they are OFF. Since no current flows through the resistor R, there is no voltage drop across it. Therefore, point C stays at the supply voltage of 5 V , i.e., output $\mathrm{C}=1(\mathrm{HIGH})$.

$$ \begin{array}{|l|l|l|} \hline \text { A } & \text { B } & \text { C } \\ \hline 1 & 1 & 1 \\ \hline \end{array} $$

The resulting truth table for the given circuit is,

$$ \begin{array}{|l|l|l|} \hline A & B & C \\ \hline 0 & 0 & 0 \\ \hline 0 & 1 & 0 \\ \hline 1 & 0 & 0 \\ \hline 1 & 1 & 1 \\ \hline \end{array} $$

Hence, the logic gate is an AND Gate, where the output is HIGH only when all inputs are HIGH. 

**Hence, the correct option is (A).**

</details>

---

### Q12. (JEE MAIN 2026 · medium)

Assuming in forward bias condition there is a voltage drop of 0.7 V across a silicon diode, the current through diode $D_1$ in the circuit is $\_\_\_\_$ mA .

(Assume all diodes in the given circuit are identical)

![](https://app-content.cdn.examgoal.net/image/6y3zli1ml83cfof/f511ca24-624d-42ec-bf39-1113cb30c9a5/4cf58ef0-01d1-11f1-9078-a3f6a36b05f8/file-6y3zli1ml83cfog.png)

A. 17.6
B. 18.8
C. 20.15
D. 11.7

**Answer:** B

<details><summary>Solution</summary>

For diodes $\mathrm{D}_1$ and $\mathrm{D}_3$, the p -side (anode) of these diodes is connected toward the positive terminal of the 12 V source. Therefore, $D_1$ and $D_3$ are forward biased.

In diode $D_2$ the $n$-side (cathode) of this diode is connected toward the positive terminal. Therefore, $D_2$ is reverse biased and acts as an open circuit (no current flows through it).

Since $\mathrm{D}_1$ and $\mathrm{D}_3$ are in forward bias and are silicon diodes, the voltage drop across them is fixed at $\mathrm{V}_{\mathrm{d}}=0.7 \mathrm{~V}$. Because they are in parallel, the voltage at the junction after resistor $R_1$ is 0.7 V relative to the ground.

![](https://app-content.cdn.examgoal.net/image/6y3zli1mlga7grh/5f3ebedc-55ed-4ae5-a680-92c07e779c36/67d9fbe0-0652-11f1-9c0e-cff5e3170228/file-6y3zli1mlga7gri.png)

The total current flows through the resistor $\mathrm{R}_1=0.3 \mathrm{k} \Omega$. Using Ohm's Law :

$$\Rightarrow $$ $$ V_{R 1}=V_{\text {source }}-V_d $$

$$ \mathrm{V}_{\mathrm{R} 1}=12 \mathrm{~V}-0.7 \mathrm{~V}=11.3 \mathrm{~V} $$

So, the total current is,

$$ \mathrm{i}_{\text {total }}=\frac{\mathrm{V}_{\mathrm{R} 1}}{\mathrm{R}_1}=\frac{11.3}{0.3 \mathrm{k} \Omega} $$

$$\Rightarrow $$ $$ \mathrm{i}_{\text {total }} \approx 37.7 \mathrm{~mA} $$

The total current $I_{\text {total }}$ reaches the parallel junction and splits between the two forward-biased diodes, $D_1$ and $\mathrm{D}_3$. Since the diodes are identical, the current splits equally:

$$ \mathrm{i}_{\mathrm{D} 1}=\frac{\mathrm{I}_{\mathrm{total}}}{2} $$

$$\Rightarrow $$ $$ \mathrm{i}_{\mathrm{D} 1}=\frac{37.7}{2} \approx 18.8 \mathrm{~mA} $$

Hence, the correct option is (B).

</details>

---

### Q13. (JEE MAIN 2026 · easy)

$$ \text { Identify the correct truth table of the given logic circuit. } $$

![](https://app-content.cdn.examgoal.net/image/6y3zli1ml99shkf/37d23c22-e81a-4282-bbe8-e74d86a47160/4ac9f7f0-0277-11f1-bf92-8d689bc79bfa/file-6y3zli1ml99shkg.png)

A. $$ \begin{array}{|c|c|c|} \hline \text { A } & \text { B } & \text { Y } \\ \hline \hline 0 & 0 & 0 \\ \hline \hline 0 & 1 & 0 \\ \hline 1 & 0 & 1 \\ \hline 1 & 1 & 0 \\ \hline \end{array} $$
B. $$ \begin{array}{|c|c|c|} \hline \text { A } & \text { B } & \text { Y } \\ \hline \hline 0 & 0 & 0 \\ \hline \hline 0 & 1 & 1 \\ \hline 1 & 0 & 1 \\ \hline 1 & 1 & 0 \\ \hline \end{array} $$
C. $$ \begin{array}{|c|c|c|} \hline \text { A } & \text { B } & \text { Y } \\ \hline \hline 0 & 0 & 1 \\ \hline \hline 0 & 1 & 1 \\ \hline \hline 1 & 0 & 1 \\ \hline \hline 1 & 1 & 0 \\ \hline \end{array} $$
D. $$ \begin{array}{|c|c|c|} \hline \text { A } & \text { B } & \text { Y } \\ \hline \hline 0 & 0 & 1 \\ \hline \hline 0 & 1 & 0 \\ \hline 1 & 0 & 1 \\ \hline 1 & 1 & 0 \\ \hline \end{array} $$

**Answer:** A

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/6y3zli1mljaj3e2/f7490ec6-f9df-4a8e-a035-5813e5753f20/052dc4a0-07fa-11f1-a513-671ec3d625a9/file-6y3zli1mljaj3e3.png)

Logic gate 1 is an AND gate with both inputs shorted together to $A$. So, the output $\left(Y_1\right)$ is just $A$.

$$ \begin{array}{|c|c|c|} \hline A & B & Y_1 \\ \hline 0 & 0 & 0 \\ \hline 0 & 1 & 0 \\ \hline 1 & 0 & 1 \\ \hline 1 & 1 & 1 \\ \hline \end{array} $$

Logic Gate 2 is an NAND gate with inputs A and B and its output is $\mathrm{Y}_2$.

$$ \begin{array}{|c|c|c|c|} \hline A & B & A \cdot B & Y_2=\overline{A \cdot B} \\ \hline 0 & 0 & 0 & 1 \\ \hline 0 & 1 & 0 & 1 \\ \hline 1 & 0 & 0 & 1 \\ \hline 1 & 1 & 1 & 0 \\ \hline \end{array} $$

Logic gate 3 is an AND gate with both inputs shorted to the output of the logic gate 2. So, the output ( $Y_3$ ) is just the output of logic gate 2.

$$ \begin{array}{|c|c|c|c|c|} \hline A & B & A \cdot B & Y_2=\overline{A \cdot B} & Y_3 \\ \hline 0 & 0 & 0 & 1 & 1 \\ \hline 0 & 1 & 0 & 1 & 1 \\ \hline 1 & 0 & 0 & 1 & 1 \\ \hline 1 & 1 & 1 & 0 & 0 \\ \hline \end{array} $$

Logic gate 4 is an AND gate that takes the output from the outputs $(\mathrm{Y})$ of logic gate 1 and the logic gate 3.

$$ \begin{array}{|c|c|c|c|c|} \hline A & B & Y_1 & Y_3 & Y=Y_1 \cdot Y_3 \\ \hline 0 & 0 & 0 & 1 & 0 \\ \hline 0 & 1 & 0 & 1 & 0 \\ \hline 1 & 0 & 1 & 1 & 1 \\ \hline 1 & 1 & 1 & 0 & 0 \\ \hline \end{array} $$

Therefore, the truth table of the given logic gate is,

$$ \begin{aligned} &\begin{array}{|c|c|c|} \hline A & B & Y \\ \hline 0 & 0 & 0 \\ \hline 0 & 1 & 0 \\ \hline 1 & 0 & 1 \\ \hline 1 & 1 & 0 \\ \hline \end{array}\\ &\text { Hence, the correct option is (A) } \end{aligned} $$

</details>

---

### Q14. (JEE MAIN 2026 · easy)

$$ \text { For the given logic gate circuit, which of the following is the correct truth table? } $$

![](https://app-content.cdn.examgoal.net/image/6y3zli1ml8w9dwt/0a71a29e-a35e-4038-b06c-a89b38de1249/60e985d0-0242-11f1-88dd-c7214e4b90e3/file-6y3zli1ml8w9dwu.png)

A. $$ \begin{array}{c|c|c} n & m & z \\ \hline 0 & 0 & 1 \\ 0 & 1 & 1 \\ 1 & 1 & 0 \\ 1 & 0 & 0 \end{array} $$
B. $$ \begin{array}{c|c|c} n & m & z \\ \hline 0 & 0 & 1 \\ 0 & 1 & 0 \\ 1 & 1 & 1 \\ 1 & 0 & 0 \end{array} $$
C. $$ \begin{array}{c|c|c} n & m & z \\ \hline 0 & 0 & 0 \\ 0 & 1 & 1 \\ 1 & 1 & 0 \\ 1 & 0 & 1 \end{array} $$
D. $$ \begin{array}{c|c|c} n & m & z \\ \hline 0 & 0 & 1 \\ 0 & 1 & 0 \\ 1 & 1 & 0 \\ 1 & 0 & 0 \end{array} $$

**Answer:** A

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/6y3zli1mlahapen/97194d51-8487-4060-ae17-c8519be044f3/6df67af0-0321-11f1-ae98-255c285222ce/file-6y3zli1mlahapeo.png)

The gate I is OR Gate. It receives inputs n and m . Its output is $\mathrm{Y}_1=\mathrm{n}+\mathrm{m}$.

Gate II is NAND Gate. It receives two inputs, the original input n and the output of the OR gate $\left(\mathrm{Y}_1\right)$. Its output z is the result of an AND operation followed by a NOT operation, $\mathrm{z}=\overline{\mathrm{n} \cdot(\mathrm{n}+\mathrm{m})}$.

Using Boolean algebra laws :

$$ \mathrm{z}=\overline{\mathrm{n} \cdot(\mathrm{n}+\mathrm{m})} $$

$$\Rightarrow $$ $$ \mathrm{z}=\overline{(\mathrm{n} \cdot \mathrm{n})+(\mathrm{n} \cdot \mathrm{~m})} $$

Since $\mathrm{n} \cdot \mathrm{n}=\mathrm{n}$, the expression simplifies to $\mathrm{z}=\overline{\mathrm{n}+(\mathrm{n} \cdot \mathrm{m})}=\overline{\mathrm{n}}$

Truth table,

  

    n

    m

    Y_{1} = n + m

    NAND Input

    z = n · Y_{1}

  

  

    

    

    

    n

    Y_{1}

    

  

  

    0

    0

    0

    0

    0

    1

  

  

    0

    1

    1

    0

    1

    1

  

  

    1

    1

    1

    1

    1

    0

  

  

    1

    0

    1

    1

    1

    0

  

The output z is purely the inverse of input n . When $\mathrm{n}=0, \mathrm{z}=1$. When $\mathrm{n}=1, \mathrm{z}=0$.

$$ \begin{array}{c|c|c} n & m & z \\ \hline 0 & 0 & 1 \\ 0 & 1 & 1 \\ 1 & 1 & 0 \\ 1 & 0 & 0 \end{array} $$

Therefore, the correct option is (A).

</details>

---

### Q15. (JEE MAIN 2026 · medium)

The following diagram shows a Zener diode as a voltage regulator. The Zener diode is rated at $V_z=5 \mathrm{~V}$ and the desired current in load is 5 mA . The unregulated voltage source can supply upto 25 V . Considering the Zener diode can withstand four times of the load current, the value of resistor $R_s$ (shown in circuit) should be $\_\_\_\_$ $\Omega$.

![](https://app-content.cdn.examgoal.net/image/6y3zli1ml8vn60f/eb97585a-767b-496d-bb6b-2b77c088e05c/f7023bf0-023f-11f1-88dd-c7214e4b90e3/file-6y3zli1ml8vn60g.png)

A. 100
B. 10
C. 1000
D. 4000

**Answer:** A

<details><summary>Solution</summary>

For a Zener regulator, the series resistor $R_s$ must drop the extra voltage and also limit the current so that the Zener current does not exceed its safe value.

Given:

- Zener voltage $V_Z = 5\text{ V}$

- Load current $I_L = 5\text{ mA}$

- Maximum source voltage $V_{in} = 25\text{ V}$

- Zener can withstand four times the load current

So maximum Zener current is

$$ I_Z = 4I_L = 4 \times 5\text{ mA} = 20\text{ mA} $$

At maximum input voltage, the current through $R_s$ is

$$ I = I_L + I_Z = 5\text{ mA} + 20\text{ mA} = 25\text{ mA} $$

Voltage across $R_s$ is

$$ V_{R_s} = V_{in} - V_Z = 25 - 5 = 20\text{ V} $$

Now,

$$ R_s = \frac{V_{R_s}}{I} = \frac{20}{25\times 10^{-3}} = 800\ \Omega $$

So the required resistor is

$$ \boxed{800\ \Omega} $$

</details>

---

### Q16. (JEE MAIN 2026 · easy)

The correct truth table for the given input data of the following logic gate is :

![](https://app-content.cdn.examgoal.net/image/6y3zli1ml8tyqx1/3687725b-21a8-4a74-ab84-16bcb285a300/66ccdf50-0239-11f1-88dd-c7214e4b90e3/file-6y3zli1ml8tyqx2.png)

A. .tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-baqh{text-align:center;vertical-align:top}

  
    Inputs
    Output
  

  
    A
    B
    C
    D
    Y
  
  
    1
    1
    0
    1
    1
  
  
    0
    0
    1
    1
    0
  
  
    1
    0
    1
    0
    0
  
  
    1
    1
    1
    1
    1
B. .tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-baqh{text-align:center;vertical-align:top}

  
    Inputs
    Output
  

  
    A
    B
    C
    D
    Y
  
  
    1
    1
    0
    1
    0
  
  
    0
    0
    1
    1
    1
  
  
    1
    0
    1
    0
    1
  
  
    1
    1
    1
    1
    1
C. .tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-baqh{text-align:center;vertical-align:top}

  
    Inputs
    Output
  

  
    A
    B
    C
    D
    Y
  
  
    1
    1
    0
    1
    1
  
  
    0
    0
    1
    1
    0
  
  
    1
    0
    1
    0
    1
  
  
    1
    1
    1
    1
    0
D. .tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-baqh{text-align:center;vertical-align:top}

  
    Inputs
    Output
  

  
    A
    B
    C
    D
    Y
  
  
    1
    1
    0
    1
    0
  
  
    0
    0
    1
    1
    0
  
  
    1
    0
    1
    0
    1
  
  
    1
    1
    1
    1
    1

**Answer:** A

<details><summary>Solution</summary>

The given logic gate is,

![](https://app-content.cdn.examgoal.net/image/6y3zli1mlxig2y6/8e9f0f5e-e991-409b-9b5d-63579da6f278/f38910e0-0fcb-11f1-a394-37c86c2244c4/file-6y3zli1mlxig2y7.png)

Gate 1 is an AND gate for the inputs A and $\mathrm{B}, \Rightarrow \mathrm{Y}_1=\mathrm{A} \cdot \mathrm{B}$

  

    Input

    Output

  

  

    A

    B

    Y_{1} = A · B

  

  

    1

    1

    1

  

  

    0

    0

    0

  

  

    1

    0

    0

  

  

    1

    1

    1

  

Gate 2 is an OR gate for the inputs C and $\mathrm{D}, \Rightarrow \mathrm{Y}_2=\mathrm{C}+\mathrm{D}$

  

    Input

    Output

  

  

    C

    D

    Y_{2} = C + D

  

  

    0

    1

    1

  

  

    1

    1

    1

  

  

    1

    0

    1

  

  

    1

    1

    1

  

Gate 3 is a NOT gate for which the input is $Y_1$ (the output of gate 1), $Y_3=\overline{Y_1}$

  

    Input

    Output

  

  

    Y_{1}

    Y_{3} = Y_{1}

  

  

    1

    0

  

  

    0

    1

  

  

    0

    1

  

  

    1

    0

  

Gate 4 is an AND gate for inputs $Y_2$ and $Y_3, Y_4=Y_3 \cdot Y_2$

  

    Input

    Output

  

  

    Y_{2}

    Y_{3}

    Y_{4} = Y_{2} + Y_{3}

  

  

    1

    0

    0

  

  

    1

    1

    1

  

  

    1

    1

    1

  

  

    1

    0

    0

  

Gate 5 is a NOT gate which inverts the output of Gate 4 to give the final output, $Y=\overline{\mathrm{Y}_4}$

  

    Input

    Output

  

  

    Y_{4}

    Y = Y_{4}

  

  

    0

    1

  

  

    1

    0

  

  

    1

    0

  

  

    0

    1

  

So, the final truth table is,

  

    A

    B

    C

    D

    Output Y

  

  

    1

    1

    0

    1

    1

  

  

    0

    0

    1

    1

    0

  

  

    1

    0

    1

    0

    0

  

  

    1

    1

    1

    1

    1

  

Hence, the correct option is (A).

</details>

---

### Q17. (JEE MAIN 2026 · medium)

Find the correct combination of $\mathrm{A}, \mathrm{B}, \mathrm{C}$ and D inputs which can cause the LED to glow.

![](https://app-content.cdn.examgoal.net/image/6y3zli1ml8ubiki/5ea6a32f-9e52-4db4-bcd3-afe24bbe1338/c9deda20-023a-11f1-88dd-c7214e4b90e3/file-6y3zli1ml8ubikj.png)

A. 1000
B. 0011
C. 0100
D. 1101

**Answer:** D

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/6y3zli1mm2crsxj/94428fcb-20aa-40f3-a9fb-9cdae2608e10/adfa9470-1275-11f1-93d5-25d452404dca/file-6y3zli1mm2crsxk.png)

Gate 1 is a NOR gate with both inputs tied together to A. A NOR gate with shorted inputs acts as a NOT gate.

$$ Y_1=\overline{A+A}=\bar{A} $$

  

    Inputs

    

      Output, Y_{1} = 

      A+ A  

      = A

    

  

  

    1

    1

    0

  

  

    0

    0

    1

  

Gate 2 is also a NOR gate with both inputs tied to B , which acts as a NOT gate.

$$ Y_2=\overline{B+B}=\bar{B} $$

  

    Inputs

    

      Output, Y_{2} = 

      B+ B  

      = B

    

  

  

    1

    1

    0

  

  

    0

    0

    1

  

Gate 3 is a NAND gate receiving inputs $Y_1$ and $Y_2$.

$$ Y_3=\overline{Y_1 \cdot Y_2} $$

  

    A

    B

    Y_{1} = A

    Y_{2} = B

    Y_{1} · Y_{2}

    

      $Y_3=\overline{Y_1 \cdot Y_2}$

      

    

  

  

    1

    1

    0

    0

    0

    1

  

  

    1

    0

    0

    1

    0

    1

  

  

    0

    1

    1

    0

    0

    1

  

  

    0

    0

    1

    1

    1

    0

  

Gate 4 is a NOR gate receiving inputs C and D .

$$ Y_4=\overline{C+D} $$

  

    C

    D

    C + D

    

      Y_{4} =

      

        C + D

      

    

  

  

    1

    1

    1

    0

  

  

    1

    0

    1

    0

  

  

    0

    1

    1

    0

  

  

    0

    0

    0

    1

  

For the LED to emit light, it must be forward-biased. The anode is connected to output of gate 1 and gate 2, i.e., $Y_3$. The cathode is connected to the output of gate 4 , i.e., $Y_4$.

To achieve forward bias in a digital logic circuit, the anode must be at a HIGH voltage (1) and the cathode must be at a LOW voltage (0). Therefore, the required conditions are:

$$ Y_3=1 * Y_4=0 $$

  

    Options

    A

    B

    Y_{3} (Anode)

    C

    D

    Y_{4} (Cathode)

    ONN/OFF

  

  

    (1)

    1

    0

    1

    0

    0

    1

    OFF

  

  

    (2)

    0

    0

    0

    1

    1

    0

    OFF

  

  

    (3)

    0

    1

    1

    0

    0

    1

    OFF

  

  

    (4)

    1

    1

    1

    0

    1

    0

    ONN

  

In case of 1101 , the anode is HIGH and the cathode is LOW. The LED is forward-biased and ON. 

Therefore, the correct option is (D).

</details>

---

### Q18. (JEE MAIN 2026 · medium)

The charge stored by the capacitor C in the given circuit in the steady state is __________ µC.

![](https://app-content.cdn.examgoal.net/image/6y3zli1mm4gbd67/0b0334b8-48fc-4c70-9852-a2e491d4d35f/1aac9ff0-139d-11f1-aacc-3b5c559fc870/file-6y3zli1mm4gbd68.png)

A. 7.5
B. 5
C. 10
D. 12.5

**Answer:** C

<details><summary>Solution</summary>

At steady state (very long time), in a DC circuit, a capacitor is fully charged and it acts as an open circuit. No current flows through the branch containing the capacitor.

The diodes are ideal which acts as a closed switch (conducting) in forward-biased state and acts as a open switch (non-conducting) in reverse-biased state.

$1 \Omega$ resistor is connected directly across the battery. So, the current flows here.

$2 \Omega$ resistor is connected directly across the battery. Current flows here before reaching steady state.

The diode $D_1$ is pointing toward the positive terminal. This means it is reverse-biased. So, no current flows through this branch.

The diode $\mathrm{D}_2$ is pointing away from the positive terminal toward the negative terminal. This means it is forward-biased. Current flows through this branch.

![](https://app-content.cdn.examgoal.net/image/6y3zli1mm4gflew/a69dc576-87d1-4dd9-bf1a-b1fcb1f14c56/9046fa80-139d-11f1-aacc-3b5c559fc870/file-6y3zli1mm4gflex.png)

In the steady state, when capacitor is fully charged and acts as open circuit; the resulting circuit will be,

![](https://app-content.cdn.examgoal.net/image/6y3zli1mm4gh97j/be346e5b-bc01-4192-91ea-45ff8a76d0ae/be77c6f0-139d-11f1-aacc-3b5c559fc870/file-6y3zli1mm4gh97k.png)

The voltage across the capacitor is equal to the voltage across points B and G , i.e., between A and H .

The current in the close loop ABCDEFGH ,

$$ \mathrm{i}=\frac{2.5}{1+4} \mathrm{~A}=0.5 \mathrm{~A} $$

So, the voltage across the capacitor is, $\mathrm{V}_{\mathrm{BG}}=\mathrm{V}_{\mathrm{AH}}=(2.5-1 \times 0.5) \mathrm{V}=2.0 \mathrm{~V}$

The formula for charge stored in a capacitor is :

$$ \mathrm{Q}=\mathrm{C} \times \mathrm{V} $$

The capacitance is $\mathrm{C}=5 \mu \mathrm{~F}$

$$ Q=5 \mu \mathrm{~F} \times 2.0 \mathrm{~V} $$

$$\Rightarrow $$ $$ Q=10.0 \mu \mathrm{C} $$

Therefore, the charge stored by the capacitor in the steady state is $10.0 \mu \mathrm{C}$.

Hence, the correct option is (C).

</details>

---

### Q19. (JEE MAIN 2026 · easy)

$$ \text { The given circuit works as : } $$

![](https://app-content.cdn.examgoal.net/image/6y3zli1ml8ayqpf/30da82d4-73e5-40c5-9a1c-166e358104dd/192ee030-01ef-11f1-bb8c-db351d97a854/file-6y3zli1ml8ayqpg.png)

A. NOR gate
B. OR gate
C. AND gate
D. NAND gate

**Answer:** D

<details><summary>Solution</summary>

The circuit is composed entirely of NOR gates. A NOR gate with its inputs tied together (or receiving the same signal) acts as a NOT gate.

If input is $A$, the output is $\overline{A+A}=\bar{A}$

$$ \begin{array}{|l|l|l|l|} \hline \text { Input 1 } & \text { Input 2 } & \text { OR Output } & \text { NOR Output } \\ \hline 1 & 1 & 1 & 0 \\ \hline 0 & 0 & 0 & 1 \\ \hline \end{array} $$

![](https://app-content.cdn.examgoal.net/image/6y3zli1mm4l5mcq/3de7509a-79d5-4250-8b31-51f94865dddd/088ebca0-13b0-11f1-865a-8bf6aebc55a0/file-6y3zli1mm4l5mcr.png)

$$ \begin{array}{|l|l|l|l|l|l|} \hline \mathrm{A} & \mathrm{~B} & \mathrm{Y}_1=\overline{\mathrm{A}} & \mathrm{Y}_2=\overline{\mathrm{B}} & \mathrm{Y}_3=\overline{\mathrm{Y}_1+\mathrm{Y}_2} & \mathrm{Y}_4=\overline{\mathrm{Y}_3} \\ \hline 1 & 1 & 0 & 0 & 1 & 0 \\ \hline 1 & 0 & 0 & 1 & 0 & 1 \\ \hline 0 & 1 & 1 & 0 & 0 & 1 \\ \hline 0 & 0 & 1 & 1 & 0 & 1 \\ \hline \end{array} $$

The final expression $\mathrm{Y}=\overline{\mathrm{A} \cdot \mathrm{B}}$ is the characteristic equation for a NAND gate.

Therefore, the circuit functions as a NAND gate. 

Hence, the correct option is (D).

</details>

---

### Q20. (JEE MAIN 2026 · easy)

A diode has Zener voltage of 10 V and maximum power dissipation of 0.5 W , then the minimum resistance to be used in series with this diode for safety when it is connected to a 25 V power supply is $\_\_\_\_$ $\Omega$.


**Answer:** 300

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/6y3zli1modcxac5/b655b860-96f7-43ab-88f5-bea6c175fb4a/545f1c50-401b-11f1-8e53-37cb4caa39f1/file-6y3zli1modcxac6.png)

Power $(\mathrm{P})$ dissipated in a Zener diode is the product of the Zener voltage $\left(\mathrm{V}_{\mathrm{z}}\right)$ and the current through it $\left(\mathrm{I}_{\mathrm{z}}\right)$ :

$$ \mathrm{P}=\mathrm{V}_{\mathrm{z}} \times \mathrm{I}_{\mathrm{z}} $$

For maximum current (I_max) :

$$ I_{\max }=\frac{P_{\max }}{V_Z} $$

Substituting the given values ( $\mathrm{P}_{\max }=0.5 \mathrm{~W}, \mathrm{~V}_{\mathrm{z}}=10 \mathrm{~V}$ ):

$$ I_{\max }=\frac{0.5}{10}=0.05 \mathrm{~A} \text { or } 50 \mathrm{~mA} $$

The diode is connected to a power supply ( $\mathrm{V}_{\mathrm{s}}=25 \mathrm{~V}$ ) in series with a resistor (R). According to Kirchhoff's Voltage Law :

$$ V_s=V_R+V_z $$

$$\Rightarrow $$ $$ V_R=V_s-V_z $$

Substituting the values:

$$ \mathrm{V}_{\mathrm{R}}=25-10=15 \mathrm{~V} $$

To keep the diode safe, the current in the circuit should not exceed $\mathrm{I}_{\max }$.

From Ohm's Law ( $\mathrm{V}=\mathrm{IR}$ ) :

$$ \mathrm{R}=\frac{\mathrm{V}_{\mathrm{R}}}{\mathrm{I}} $$

To find the minimum resistance that limits the current to exactly $\mathrm{I}_{\max }$ :

$$ \mathrm{R}_{\min }=\frac{\mathrm{V}_{\mathrm{R}}}{\mathrm{I}_{\max }} $$

Substituting the values :

$$ \mathrm{R}_{\min }=\frac{15}{0.05} $$

$$\Rightarrow $$ $$ \mathrm{R}_{\min }=\frac{1500}{5}=300 \Omega $$

Therefore, the minimum resistance to be used in series is $300 \Omega$. 

Hence, the correct answer is 300 .

</details>

---

### Q21. (JEE MAIN 2026 · easy)

A voltage regulating circuit consisting of Zener diode, having break-down voltage of 10 V and maximum power dissipation of 0.4 W , is operated at 15 V . The approximate value of protective resistance in this circuit is $\_\_\_\_$ $\Omega$.


**Answer:** 125

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/6y3zli1mlncld2p/9ce4aca1-01e0-47d8-9441-663bb7d6a98d/39224e10-0a35-11f1-bd6f-a77e3b4a8273/file-6y3zli1mlncld2q.png)

The series protective resistance limits the current flowing through the Zener diode so that it does not exceed the power rating.

The Zener diode maintains a constant voltage $\left(V_z\right)$ across load resistance $R_L$. The excess voltage from the source ( $V_{\text {in }}-V_z$ ) is dropped across the resistor $R_s$.

The Zener breakdown voltage $\mathrm{V}_{\mathrm{Z}}=10 \mathrm{~V}$

Maximum power dissipation $\mathrm{P}_{\text {max }}=0.4 \mathrm{~W}$

Using the power formula $\mathrm{P}=\mathrm{V} \times \mathrm{I}$.

$$ I_{\max }=\frac{P_{\max }}{V_z} $$

$$\Rightarrow $$ $$ I_{\max }=\frac{0.4 \mathrm{~W}}{10 \mathrm{~V}}=0.04 \mathrm{~A} $$

The resistor is connected in series with the Zener diode. According to Kirchhoff's Voltage Law (KVL), the sum of voltage drops must equal the supply voltage.

$V_{i n}=V_{R s}+V_z$

$$\Rightarrow $$ $V_{R s}=V_{i n}-V_z$

$$\Rightarrow $$ $$ V_{R s}=15 \mathrm{~V}-10 \mathrm{~V}=5 \mathrm{~V} $$

To protect the diode, we choose the resistance such that the current flowing through it does not exceed $\mathrm{I}_{\max }$.

$$ \mathrm{R}_{\mathrm{s}}=\frac{\mathrm{V}_{\mathrm{Rs}}}{\mathrm{I}_{\mathrm{max}}} $$

$$\Rightarrow $$ $\mathrm{R}_{\mathrm{s}}=\frac{5}{0.04} \Omega=125 \Omega$

</details>

---

### Q22. (JEE MAIN 2025 · easy)

The output voltage in the following circuit is (Consider ideal diode case)

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m9dngtxu/826f3f37-2ffe-4bfd-bf27-93201504154b/507ee720-174d-11f0-b3ee-394826e52c33/file-jaoe38c1m9dngtxv.png)

A. 0 V
B. +5 V
C. −5 V
D. 10 V

**Answer:** A

<details><summary>Solution</summary>

In this circuit, diode $ D_1 $ is reverse biased, meaning it does not conduct current. On the other hand, diode $ D_2 $ is forward biased, so it allows current to flow through it.

Due to this configuration, there is a current flowing through $ D_2 $, and a voltage drop of 5 V occurs across the resistor connected in the circuit. As a result, the output voltage ($ V_{\text{out}} $) is 0 V.

</details>

---

### Q23. (JEE MAIN 2025 · easy)

Consider the following logic circuit.

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m9e80yi2/4c64871d-9847-4ec7-bab2-0cb1f0e4176e/b6c910a0-179d-11f0-9533-f7fd455b47a9/file-jaoe38c1m9e80yi3.png)
The output is Y = 0 when :

A. A = 1 and B = 0
B. A = 0 and B = 0
C. A = 1 and B = 1
D. A = 0 and B = 1

**Answer:** C

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m9ksqa5v/5ffb9f16-3b00-462f-b307-5ad8eba9370d/61806430-1b3b-11f0-8234-eff1154e7d32/file-jaoe38c1m9ksqa5w.png)

$$\begin{aligned}
& \mathrm{Y}_1=\mathrm{A} \cdot \mathrm{~B}, \mathrm{Y}_2=\overline{\mathrm{A}}+\mathrm{B} \\
& \mathrm{Y}=\overline{\mathrm{Y}_1 \cdot \mathrm{Y}_2}=\overline{\mathrm{Y}}_1+\overline{\mathrm{Y}}_2 \\
& \mathrm{Y}=\overline{\mathrm{A} \cdot \mathrm{~B}}+\overline{\overline{\mathrm{A}}+\mathrm{B}} \\
& \mathrm{Y}=\overline{\mathrm{A}}+\overline{\mathrm{B}}+\mathrm{A} \cdot \overline{\mathrm{~B}}
\end{aligned}$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m9ksrjik/4cbd4442-4950-4686-9d2e-a2a9fdb4612b/84890cc0-1b3b-11f0-8234-eff1154e7d32/file-jaoe38c1m9ksrjil.png)

</details>

---

### Q24. (JEE MAIN 2025 · medium)

In the following circuit, the reading of the ammeter will be

$($ Take Zener breakdown voltage $=4 \mathrm{~V})$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m9gjd2fx/8e0a966a-739b-4d0c-8a4f-8dcbd1ede23e/9d4234d0-18e3-11f0-a103-9bd1ffe79f48/file-jaoe38c1m9gjd2fy.png)

A. 60 mA
B. 80 mA
C. 10 mA
D. 24 mA

**Answer:** C

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m9obwzei/36373716-f45b-4373-9d66-abaaf2dd21cd/c34179a0-1d2c-11f0-ae5e-19047862b6d9/file-jaoe38c1m9obwzej.png)

$$\mathrm{V}_1=\frac{400}{100+400} \times 12 \mathrm{~V}=\frac{4}{5} \times 12=\frac{48}{5} \mathrm{~V}$$

here, $\mathrm{V}_1>\mathrm{V}_{\mathrm{z}},\left(\mathrm{V}_{\mathrm{z}}=\right.$ Zener Voltage $)$

So, Zener breakdown will be take place So, voltage across $400 \Omega$ will be 4 V

$$\mathrm{I}=\frac{4}{400} \mathrm{~A}=\frac{1}{100 \mathrm{~A}}=10 \mathrm{~mA}$$

</details>

---

### Q25. (JEE MAIN 2025 · medium)

Consider a n-type semiconductor in which $\mathrm{n}_{\mathrm{e}}$ and $\mathrm{n}_{\mathrm{h}}$ are number of electrons and holes, respectively.

(A) Holes are minority carriers

(B) The dopant is a pentavalent atom

(C) $\mathrm{n}_{\mathrm{e}} \mathrm{n}_{\mathrm{h}} \neq \mathrm{n}_i^2$

(where $\mathrm{n}_i$ is number of electrons or holes in semiconductor when it is intrinsic form)

(D) $\mathrm{n}_{\mathrm{e}} \mathrm{n}_{\mathrm{h}} \geqslant \mathrm{n}_i^2$

(E) The holes are not generated due to the donors

Choose the correct answer from the options given below :

A. (A), (B), (E) only
B. (A), (C), (E) only
C. (A), (B), (C) only
D. (A), (C), (D) only

**Answer:** A

<details><summary>Solution</summary>

(A) n type semiconductor holes are minority carriers and $\mathrm{e}^{-}$are majority carriers

(B) Dopant are pentavalent atom.

(C) $\mathrm{n}_{\mathrm{e}} \cdot \mathrm{n}_{\mathrm{h}}=\mathrm{n}_{\mathrm{i}}^2$ for intrinsic semiconductor

(E) In $n$ type semiconductor primary source of holes generation are thermal excitation.

</details>

---

### Q26. (JEE MAIN 2025 · medium)

The Boolean expression $\mathrm{Y}=A \bar{B} C+\bar{A} \bar{C}$ can be realised with which of the following gate configurations.

A. One 3-input AND gate, 3 NOT gates and one 2-input OR gate, One 2-input AND gate,

B. One 3 -input AND gate, 1 NOT gate, One 2 -input NOR gate and one 2 -input OR gate

C. 3 -input OR gate, 3 NOT gates and one 2 -input AND gate

Choose the correct answer from the options given below:

A. B, C Only
B. A, B, C Only
C. A, B Only
D. A, C Only

**Answer:** C

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m9uvp62z/e5c6ed4c-68d2-4ecc-a8f6-70b95eb75116/d46c0db0-20c6-11f0-8e41-d1a13c0c5e77/file-jaoe38c1m9uvp630.png)

$\because \overline{\mathrm{A}} \cdot \overline{\mathrm{C}}+\overline{\mathrm{A}+\mathrm{C}} \equiv$ NOR gate

</details>

---

### Q27. (JEE MAIN 2025 · easy)

$$ \text {The truth table corresponding to the circuit given below is: } $$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m9hww0dc/c8ffbccb-da9f-4027-b4b4-645e90778352/4b5c3e00-19a5-11f0-ae75-a7596cbc7562/file-jaoe38c1m9hww0dd.png)

A. $$ \begin{array}{|c|c|c|} \hline \mathrm{A} & \mathrm{~B} & \mathrm{C} \\ \hline 0 & 0 & 0 \\ \hline 0 & 1 & 0 \\ \hline 1 & 0 & 1 \\ \hline 1 & 1 & 1 \\ \hline \end{array} $$
B. $$ \begin{array}{|c|c|c|} \hline \text { A } & \mathrm{B} & \mathrm{C} \\ \hline 0 & 0 & 1 \\ \hline 1 & 0 & 0 \\ \hline 0 & 1 & 0 \\ \hline 1 & 1 & 0 \\ \hline \end{array} $$
C. $$ \begin{array}{|c|c|c|} \hline \text { A } & \mathrm{B} & \mathrm{C} \\ \hline 0 & 0 & 1 \\ \hline 0 & 1 & 0 \\ \hline 1 & 0 & 0 \\ \hline 1 & 1 & 0 \\ \hline \end{array} $$
D. $$ \begin{array}{|c|c|c|} \hline \mathrm{A} & \mathrm{~B} & \mathrm{C} \\ \hline 0 & 0 & 0 \\ \hline 1 & 0 & 0 \\ \hline 0 & 1 & 0 \\ \hline 1 & 1 & 1 \\ \hline \end{array} $$

**Answer:** A

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m9z500n8/9c5704a2-835c-4403-9a32-9ab5299a9280/56e1e040-231e-11f0-bcb1-dbfef96cfccf/file-jaoe38c1m9z500n9.png)

</details>

---

### Q28. (JEE MAIN 2025 · easy)

$$ \text { Choose the correct logic circuit for the given truth table having inputs } A \text { and } B \text {. } $$

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-c3ow{border-color:inherit;text-align:center;vertical-align:top}

  
    Inputs
    Output
  

  
    A
    B
    Y
  
  
    0
    0
    0
  
  
    0
    1
    0
  
  
    1
    0
    1
  
  
    1
    1
    1

A. ![](https://app-content.cdn.examgoal.net/image/jaoe38c1m9ginetp/ac63bdfd-ab91-48a8-8316-a473daab35c8/d3c96ee0-18e0-11f0-a103-9bd1ffe79f48/file-jaoe38c1m9ginetq.png)
B. ![](https://app-content.cdn.examgoal.net/image/jaoe38c1m9gintfu/51f43b57-6fc0-4e8a-a6a2-07112a811d9a/df1372a0-18e0-11f0-a103-9bd1ffe79f48/file-jaoe38c1m9gintfv.png)
C. ![](https://app-content.cdn.examgoal.net/image/jaoe38c1m9gio7ke/fb18d4c3-57bb-4bc7-813b-fe6fb3eced0a/e9fd06e0-18e0-11f0-a103-9bd1ffe79f48/file-jaoe38c1m9gio7kf.png)
D. ![](https://app-content.cdn.examgoal.net/image/jaoe38c1m9gioocu/2139619b-7293-4587-872b-c2aef3dd76f4/f6f556e0-18e0-11f0-a103-9bd1ffe79f48/file-jaoe38c1m9gioocv.png)

**Answer:** A

<details><summary>Solution</summary>

Only option (B) matches with the truth table.

</details>

---

### Q29. (JEE MAIN 2025 · easy)

$$ \text { In the digital circuit shown in the figure, for the given inputs the } P \text { and } Q \text { values are : } $$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m9fqhkue/757f5352-76d6-4a71-a245-6303aa8329a0/b1f70660-1872-11f0-a7dd-51762233016a/file-jaoe38c1m9fqhkuf.png)

A. $P=0, Q=1$
B. $P=1, Q=0$
C. $\mathrm{P}=0, \mathrm{Q}=0$
D. $P=1, Q=1$

**Answer:** C

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1mafc5a33/abffa186-85ec-493b-865a-1940eb753914/d383edf0-2c06-11f0-bf88-ff84dceebac9/file-jaoe38c1mafc5a34.png)

</details>

---

### Q30. (JEE MAIN 2025 · medium)

A zener diode with 5 V zener voltage is used to regulate an unregulated dc voltage input of 25 V . For a $400 \Omega$ resistor connected in series, the zener current is found to be 4 times load current. The load current $\left(I_L\right)$ and load resistance $\left(R_L\right)$ are :

A. $\mathrm{I}_{\mathrm{L}}=0.02 \mathrm{~mA} ; \mathrm{R}_{\mathrm{L}}=250 \Omega$
B. $\mathrm{I}_{\mathrm{L}}=10 \mathrm{~A} ; \mathrm{R}_{\mathrm{L}}=0.5 \Omega$
C. $\mathrm{I}_{\mathrm{L}}=10 \mathrm{~mA} ; \mathrm{R}_{\mathrm{L}}=500 \Omega$
D. $\mathrm{I}_{\mathrm{L}}=20 \mathrm{~mA} ; \mathrm{R}_{\mathrm{L}}=250 \Omega$

**Answer:** C

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1mahuahdn/ffd922e9-12eb-4ba6-ba48-ed881e850cbb/59d184b0-2d67-11f0-a1b5-2f2fdede538a/file-jaoe38c1mahuahdo.png)

From the circuit diagram,

$$\begin{aligned}
& 5 \mathrm{i}=\frac{20}{400}=\frac{1}{20} \mathrm{~A} \\
& \therefore \mathrm{i}=\frac{1}{100} \mathrm{~A}=10 \mathrm{~mA}=\text { Load current }
\end{aligned}$$

Also, $\mathrm{V}_{\mathrm{L}}=5 \mathrm{~V}$

$$\therefore \mathrm{R}_{\mathrm{L}}=\frac{5}{10 \times 10^{-3}} \Omega=500 \Omega$$

</details>

---

### Q31. (JEE MAIN 2025 · easy)

The truth table for the circuit given below is:

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m6qjablt/e2a33071-ed44-4aaa-b90d-8e484b1c6077/81446b10-e2fe-11ef-9d65-2b094293796d/file-jaoe38c1m6qjablu.png)

A. ABY000111101011
B. ABY000101010110
C. ABY000100110011
D. ABY000011101110

**Answer:** D

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m6xpk2l1/0a90b1ec-9366-424b-8a2b-262b9ba18da2/83b5e450-e6f0-11ef-b104-c92cb842bf9b/file-jaoe38c1m6xpk2l2.png)

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-baqh{text-align:center;vertical-align:top}
.tg .tg-amwm{font-weight:bold;text-align:center;vertical-align:top}

  
    A
    B
    $$\overline A $$
    $$\overline B $$
    $$A.\overline B $$
    $$\overline A .B$$
    $\mathrm{Y=A.\bar{B}+\bar{A} . B}$
  

  
    0
    0
    1
    1
    0
    0
    0
  
  
    0
    1
    1
    0
    0
    1
    1
  
  
    1
    0
    0
    1
    1
    0
    1
  
  
    1
    1
    0
    0
    0
    0
    0
  

Hence, option 4 is correct.

</details>

---

### Q32. (JEE MAIN 2025 · easy)

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m6qnwjik/0ba40b43-eff0-4613-a104-b92a19baa334/8fb1f0c0-e310-11ef-8776-4d1aa8be3497/file-jaoe38c1m6qnwjil.png)
For the circuit shown above, equivalent GATE is :

A. NOT gate
B. NAND gate
C. AND gate
D. OR gate

**Answer:** D

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m73ffuz5/d335b84c-6caf-427d-8076-9ee7148e8df3/a733b010-ea15-11ef-8e2b-a35da2b57ee8/file-jaoe38c1m73ffuz6.png)

$$\Rightarrow \text { OR Gate }$$

</details>

---

### Q33. (JEE MAIN 2025 · easy)

Which of the following circuits has the same output as that of the given circuit?

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m6w0fetw/7a4faa56-fd26-47ab-8eda-f18ef5155adc/753f1940-e601-11ef-80a5-67ab586ae463/file-jaoe38c1m6w0fetx.png)

A. ![](https://app-content.cdn.examgoal.net/image/jaoe38c1m6w0fvsf/c4807397-4e1a-4d92-be85-02417ed29650/8258d3f0-e601-11ef-80a5-67ab586ae463/file-jaoe38c1m6w0fvsg.png)
B. ![](https://app-content.cdn.examgoal.net/image/jaoe38c1m6w0g983/ebc0cf4c-d8c1-400c-801f-7fc155254271/8cb9b030-e601-11ef-80a5-67ab586ae463/file-jaoe38c1m6w0g984.png)
C. ![](https://app-content.cdn.examgoal.net/image/jaoe38c1m6w0gwds/20cef619-8f3a-4b9d-9c4b-6e1a7a1dd470/9e9d4f00-e601-11ef-80a5-67ab586ae463/file-jaoe38c1m6w0gwdt.png)
D. ![](https://app-content.cdn.examgoal.net/image/jaoe38c1m6w0h7tj/64f8feae-e8c5-4922-8236-4fbf1cce8ab2/a7734580-e601-11ef-80a5-67ab586ae463/file-jaoe38c1m6w0h7tk.png)

**Answer:** A

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m7ijuw98/4ff43eaa-bb21-45da-b247-6ae6acc09b54/af95f0c0-f266-11ef-a32d-fb024e0b0102/file-jaoe38c1m7ijuw99.png)

$$Y = \overline {A.B + A.\overline B }  = \overline {A(B + \overline B )}  = \overline {AI} $$

$$ \Rightarrow Y = \overline A $$

1. ![](https://app-content.cdn.examgoal.net/image/jaoe38c1m7ijxb5t/b0e776a0-096e-418b-b8a4-217730eb87d7/f2b7c310-f266-11ef-a32d-fb024e0b0102/file-jaoe38c1m7ijxb5u.png)

(As $$A\,.\,A = A$$

Hence, option 1 is correct.

</details>

---

### Q34. (JEE MAIN 2025 · easy)

The output of the circuit is low (zero) for :

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m6usa7tr/894f4621-1dbd-4e3a-aa11-78f98e20561c/d31b9af0-e554-11ef-918b-9f97f398b68b/file-jaoe38c1m6usa7ts.png)

(A) $X=0, Y=0$

(B) $X=0, Y=1$

(C) $X=1, Y=0$

(D) $X=1, Y=1$

Choose the correct answer from the options given below :

A. (A), (B) and (C) only
B. (A), (C) and (D) only
C. (B), (C) and (D) only
D. (A), (B) and (D) only

**Answer:** C

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m79aghg8/40ee9279-7beb-4a5e-a184-5802644eff19/ded04d80-ed4e-11ef-b738-0f60b25bf061/file-jaoe38c1m79aghg9.png)

</details>

---

### Q35. (JEE MAIN 2025 · medium)

Consider the following statements :

A. The junction area of solar cell is made very narrow compared to a photo diode.

B. Solar cells are not connected with any external bias.

C. LED is made of lightly doped p-n junction.

D. Increase of forward current results in continuous increase of LED light intensity.

E. LEDs have to be connected in forward bias for emission of light.

Choose the correct answer from the options given below :

A. A, C, E Only
B. B, E Only
C. A, C Only
D. B, D, E Only

**Answer:** B

<details><summary>Solution</summary>

**Statement A: The junction area of solar cell is made very narrow compared to a photo diode.**

- Let's think about the purpose of a solar cell. Its main job is to collect as much sunlight as possible to generate electricity.

- To collect more light, it needs a larger surface area. Therefore, the $p-n$ junction of a solar cell is made with a **very large area** (typically a few square centimeters).

- This statement says the area is narrow, which is the opposite. So, statement A is **Incorrect**.

**Statement B: Solar cells are not connected with any external bias.**

- Remember, a solar cell is like a small battery. It generates an electromotive force (e.m.f.) or voltage when light shines on it. It gives power; it doesn't take power from an external battery to work.

- We don't apply any external bias to it. We simply connect a load, like a bulb, across it to use the electricity it produces.

- So, statement B is **Correct**.

**Statement C: LED is made of lightly doped p-n junction.**

- An LED (Light Emitting Diode) works by the recombination of electrons and holes at the junction. To get bright light, we need a very high rate of recombination.

- A high rate of recombination is only possible if there are a large number of electrons on the n-side and holes on the p-side.

- To achieve this high concentration of charge carriers, the $p-n$ junction of an LED is **heavily doped**, not lightly doped.

- So, statement C is **Incorrect**.

**Statement D: Increase of forward current results in continuous increase of LED light intensity.**

- It is true that the intensity of light from an LED increases as we increase the forward current. More current means more electrons and holes are crossing the junction and recombining per second, which produces more light.

- However, we cannot increase the current indefinitely. Every LED has a maximum current rating mentioned by the manufacturer. If we pass a current higher than this safe limit, the LED will overheat and get permanently damaged.

- So, the increase is not "continuous" without any limit.

- Therefore, this statement is **Incorrect**.

**Statement E: LEDs have to be connected in forward bias for emission of light.**

- This is the basic condition for an LED to work. When we connect it in forward bias, the potential barrier at the junction is lowered.

- This allows the majority carriers to flow across the junction and recombine. This recombination process releases energy in the form of light (photons).

- In reverse bias, the barrier height increases, very little current flows, and no light is emitted.

- So, statement E is **Correct**.

**Final Conclusion:**

Based on our step-by-step analysis, the only correct statements are **B and E**.

Looking at the options provided:

Option A: A, C, E Only

Option B: B, E Only

Option C: A, C Only

Option D: B, D, E Only

Thus, the correct choice is **Option B**.

</details>

---

### Q36. (JEE MAIN 2025 · easy)

What is the current through the battery in the circuit shown below?

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m6suzxxp/0ea7f1d8-bc76-4d0d-9dc6-e3c7354cece0/df7703d0-e445-11ef-81ae-4b2aa671f64e/file-jaoe38c1m6suzxxq.png)

A. 1.5 A
B. 0.25 A
C. 1.0 A
D. 0.5 A

**Answer:** D

<details><summary>Solution</summary>

To determine the current through the battery in this circuit, we need to consider the equivalent resistance and the biasing of the components involved.

Both components in the circuit are forward-biased. Given this, the equivalent resistance ($R_{\text{eq}}$) is $10 \, \Omega$.

The current ($i$) through the circuit can be calculated using Ohm's law:

$ i = \frac{V}{R} = \frac{5 \, \text{V}}{10 \, \Omega} = 0.5 \, \text{A} $

Thus, the current through the battery is $0.5 \, \text{A}$.

</details>

---

### Q37. (JEE MAIN 2025 · medium)

Refer to the circuit diagram given in the figure. which of the following observations are correct?

A. Total resistance of circuit is $6 \Omega$

B. Current in Ammeter is 1 A

C. Potential across $A B$ is 4 Volts.

D. Potential across CD is 4 Volts

E. Total resistance of the circuit is $8 \Omega$.

Choose the correct answer from the options given below:

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m6s3p3fi/18ca17a2-994c-4475-a0e6-d7e3fbd747db/1b5282f0-e3db-11ef-bddf-17ae0b8643c1/file-jaoe38c1m6s3p3fj.png)

A. B, C and E Only
B. A, C and D Only
C. A, B and C Only
D. A, B and D Only

**Answer:** D

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m7fqimjy/f700fd12-4050-4372-a332-ed7854da8fc9/60564ce0-f0da-11ef-8d4f-0f689eb64e43/file-jaoe38c1m7fqimjz.png)

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m7fqiqi5/fb702f70-4411-4e8d-a139-46c02a490e3a/636365d0-f0da-11ef-8d4f-0f689eb64e43/file-jaoe38c1m7fqiqi6.png)

Current through ammeter $=1 \mathrm{~A}$

$$ \mathrm{R}_{\text {net }}=6 \Omega $$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m7fqki8k/decdebea-fd8f-427e-88d2-dc2d37df8172/949f0140-f0da-11ef-8d4f-0f689eb64e43/file-jaoe38c1m7fqki8l.png)

$$ \begin{aligned} & \mathrm{V}_{\mathrm{AB}}=0.5 \times 4=2 \mathrm{volt} \\ & \mathrm{~V}_{\mathrm{CD}}=1 \times 4=4 \mathrm{volt} \end{aligned} $$

$\mathrm{A}, \mathrm{B} \& \mathrm{D}$ are correct

</details>

---

### Q38. (JEE MAIN 2025 · easy)

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m6rek5fk/2af9dfd7-28de-4565-a199-735f8087e97d/cd97e800-e378-11ef-ab94-bb713ae2a9d6/file-jaoe38c1m6rek5fl.png)

To obtain the given truth table, following logic gate should be placed at G :

A. NOR Gate
B. OR Gate
C. AND Gate
D. NAND Gate

**Answer:** A

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m7g08r41/f5a371bd-2106-4eb9-a74e-4f9bbe7875d1/690eb400-f100-11ef-afc4-279cdb88492c/file-jaoe38c1m7g08r42.png)

For NOR gate : $\overline{\mathrm{A}} \overline{\mathrm{B}}=\overrightarrow{\mathrm{A}}+\mathrm{B}$

$\therefore$ Truth table $$ \begin{array}{ccc} \mathrm{A} & \mathrm{~B} & \mathrm{Y} \\ 0 & 0 & 1 \\ 0 & 1 & 1 \\ 1 & 0 & 0 \\ 1 & 1 & 1 \end{array}$$

$\therefore$ Bonus

</details>

---

### Q39. (JEE MAIN 2025 · easy)

Which of the following circuits represents a forward biased diode?

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m6qpyoyg/8bd614a9-e540-4e74-bf08-9e21adf609b0/9dc68c90-e318-11ef-988c-d59d3feee846/file-jaoe38c1m6qpyoyh.png)

Choose the correct answer from the options given below:

A. (C) and (E) only
B. (A) and (D) only
C. (B), (D) and (E) only
D. (B), (C) and (E) only

**Answer:** D

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m7slyvyl/7863c914-0658-4a3d-8255-032e9e8c0229/c758afd0-f7ee-11ef-b129-4bab5261e889/file-jaoe38c1m7slyvym.png)

We know, if $V_A > V_B$ then diode is forward biased.

Hence, (B), (C) and (E) only.

</details>

---

### Q40. (JEE MAIN 2024 · easy)

![](https://app-content.cdn.examgoal.net/image/1luxnbo48/bc2e3ae5-349e-4bea-9129-1c5cf465f9d7/2f4213a0-f955-11ee-bf80-8b3326eef985/file-1luxnbo5s.png)

In the truth table of the above circuit the value of X and Y are :

A. 1, 1
B. 0, 1
C. 1, 0
D. 0, 0

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& Y=\overline{A B+\overline{A B}} \\
& \text { for } A=0, B=1, Y=1 \\
& \text { for } A=1, B=0, Y=1
\end{aligned}$$

</details>

---

### Q41. (JEE MAIN 2024 · easy)

The $$I$$-$$V$$ characteristics of an electronic device shown in the figure. The device is :

![](https://app-content.cdn.examgoal.net/image/1luxolsfx/39ad1b0b-1cf6-415c-a9e6-2e9b33c19f39/31d2de60-f95a-11ee-bf80-8b3326eef985/file-1luxolsg6.png)

A. a solar cell
B. a transistor which can be used as an amplifier
C. a diode which can be used as a rectifier
D. a zener diode which can be used as a voltage regulator

**Answer:** D

<details><summary>Solution</summary>

As this is a reverse bias characteristic. It should be for Zener diode working as voltage regulator.

</details>

---

### Q42. (JEE MAIN 2024 · easy)

A light emitting diode (LED) is fabricated using GaAs semiconducting material whose band gap is $$1.42 \mathrm{~eV}$$. The wavelength of light emitted from the LED is :

A. 1243 nm
B. 875 nm
C. 650 nm
D. 1400 nm

**Answer:** B

<details><summary>Solution</summary>

The wavelength of light emitted by a Light Emitting Diode (LED) fabricated using a semiconducting material can be determined by the energy band gap of the material. The energy of the photon emitted, which corresponds to the band gap energy, is given by the equation:

$$E = \frac{hc}{\lambda}$$

Where:

- **$E$** is the energy of the emitted photon (in joules when $h$ and $c$ are in SI units), corresponding to the band gap energy of the material.

- **$h$** is Planck's constant ($6.626 \times 10^{-34} \, \mathrm{m^2\,kg/s}$).

- **$c$** is the speed of light in vacuum ($3.0 \times 10^{8} \,\mathrm{m/s}$).

- **$\lambda$** is the wavelength of the emitted light (in meters).

However, since the energy band gap given is in electronvolts (eV), and we are looking for the wavelength in nanometers (nm), we can use the energy formula directly in terms of eV and then do the unit conversion conveniently. The conversion between energy (in eV) and wavelength (in nm) without needing to convert eV to Joules is facilitated by the equation:

$$\lambda(\mathrm{nm}) = \frac{1240}{E(\mathrm{eV})}$$

Here, 1240 nm·eV is a conversion factor used for directly converting energy in eV to wavelength in nm.

Given the band gap energy of GaAs is $1.42 \mathrm{~eV}$, the wavelength ($\lambda$) of light emitted can be found as:

$$\lambda = \frac{1240}{1.42} = 873.24 \mathrm{~nm}$$

Thus, the wavelength of light emitted from the LED is approximately 873.24 nm, which is closest to:

Option B: 875 nm.

</details>

---

### Q43. (JEE MAIN 2024 · easy)

The output $$\mathrm{Y}$$ of following circuit for given inputs is :

![](https://app-content.cdn.examgoal.net/image/1lv4tj6qv/e9a511ea-444f-42a8-9ee9-bfecf1f4af41/f3a1cf70-fd46-11ee-8075-a71888d2298c/file-1lv4tj6qw.png)

A. $$A \cdot B$$
B. $$\bar{A} \cdot B$$
C. $$\Lambda \cdot B(\Lambda+B)$$
D. 0

**Answer:** D

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1lw904k8n/f6f067f0-c7b4-4a19-860e-0604f9e4607e/16ccbf80-1360-11ef-a2b1-a5535752b4da/file-1lw904k8o.png)

</details>

---

### Q44. (JEE MAIN 2024 · easy)

The acceptor level of a p-type semiconductor is $$6 \mathrm{~eV}$$. The maximum wavelength of light which can create a hole would be : Given $$\mathrm{hc}=1242 \mathrm{~eV} \mathrm{~nm}$$.

A. 407 nm
B. 103.5 nm
C. 414 nm
D. 207 nm

**Answer:** D

<details><summary>Solution</summary>

The energy required to create a hole in a p-type semiconductor can be directly related to the acceptor level because this energy level represents the minimum energy required to excite an electron from the valence band into the acceptor level, effectively creating a hole. The acceptor level is given as $$6 \, \text{eV}$$.

To find the maximum wavelength of light that can excite an electron into this level, we use the equation that relates the energy ($$E$$) of a photon to its wavelength ($$\lambda$$):

$$E = \frac{hc}{\lambda}$$

Where:

- $$E$$ is the energy in electronvolts (eV),

- $$h$$ is Planck's constant,

- $$c$$ is the speed of light, and

- $$\lambda$$ is the wavelength in nanometers (nm).

The product of $$hc$$ is given as $$1242 \, \text{eV nm}$$, allowing us to solve for $$\lambda$$ directly:

$$\lambda = \frac{hc}{E}$$

Substituting the given values:

$$\lambda = \frac{1242 \, \text{eV nm}}{6 \, \text{eV}} = 207 \, \text{nm}$$

Thus, the maximum wavelength of light that can create a hole in the semiconductor by exciting an electron into the acceptor level is $$207 \, \text{nm}$$. Therefore, the correct answer is Option D: 207 nm.

</details>

---

### Q45. (JEE MAIN 2024 · easy)

The correct truth table for the following logic circuit is :

![](https://app-content.cdn.examgoal.net/image/1lvbwjke2/03e879d3-3927-4ffd-9175-d58a2acc20a1/361b1cb0-012c-11ef-bd95-41d7775c8dbd/file-1lvbwjke3.png)

A. ![](https://app-content.cdn.examgoal.net/image/1lvbwjz76/5bb3ab19-932a-4cf3-b0cb-e8fbedbca72f/418b6d20-012c-11ef-bd95-41d7775c8dbd/file-1lvbwjz77.png)
B. ![](https://app-content.cdn.examgoal.net/image/1lvbwkcpm/84216272-bb86-45d7-9095-326fc9538325/4bfb8ba0-012c-11ef-bd95-41d7775c8dbd/file-1lvbwkcpn.png)
C. ![](https://app-content.cdn.examgoal.net/image/1lvbwkplf/0cdd92c4-738b-49d7-8d00-287df4d051f1/55ef4e30-012c-11ef-bd95-41d7775c8dbd/file-1lvbwkplg.png)
D. ![](https://app-content.cdn.examgoal.net/image/1lvbwl3az/dd63c69b-2666-4deb-b512-cf2e7943aaae/60867cb0-012c-11ef-bd95-41d7775c8dbd/file-1lvbwl3b0.png)

**Answer:** B

<details><summary>Solution</summary>

NOT, OR and AND gate.

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-baqh{text-align:center;vertical-align:top}

  
    $$A$$
    $$B$$
    $$Y$$
  

  
    0
    0
    1
  
  
    0
    1
    1
  
  
    1
    0
    0
  
  
    1
    1
    1

</details>

---

### Q46. (JEE MAIN 2024 · easy)

The output (Y) of logic circuit given below is 0 only when :

![](https://app-content.cdn.examgoal.net/image/1lv9hy9jg/47359141-c06f-4eef-921e-189fb4b7e252/949ff0c0-ffd9-11ee-a65d-61c1e650eee9/file-1lv9hy9jh.png)

A. $$\mathrm{A}=0, \mathrm{~B}=0$$
B. $$\mathrm{A}=0, \mathrm{~B}=1$$
C. $$\mathrm{A}=1, \mathrm{~B}=0$$
D. $$\mathrm{A=1, B=1}$$

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
Y & =(A+B)+(B \cdot 1) \\
& =A+B+B \\
& =A+B
\end{aligned}$$

</details>

---

### Q47. (JEE MAIN 2024 · easy)

Following gates section is connected in a complete suitable circuit.

![](https://app-content.cdn.examgoal.net/image/1lv7l2x4g/29a8a03c-0370-49d5-a440-3ca16699ceb8/402ae300-fecc-11ee-8116-e195dc03b165/file-1lv7l2x4h.png)

For which of the following combination, bulb will glow (ON) :

A. $$\mathrm{A}=1, \mathrm{~B}=1, \mathrm{C}=1, \mathrm{D}=0$$
B. $$\mathrm{A}=1, \mathrm{~B}=0, \mathrm{C}=0, \mathrm{D}=0$$
C. $$\mathrm{A}=0, \mathrm{~B}=0, \mathrm{C}=0, \mathrm{D}=1$$
D. $$\mathrm{A}=0, \mathrm{~B}=1, \mathrm{C}=1, \mathrm{D}=1$$

**Answer:** B

<details><summary>Solution</summary>

For bulb to glow, there should be low-high combination across the bulb.

If $$A=1, B=0, C=0$$ & $$D=0$$
$$\overline{\overline{1}+1}=0 \quad \& \quad \overline{0}=1$$

So, bulb will glow.

</details>

---

### Q48. (JEE MAIN 2024 · easy)

Which of the diode circuit shows correct biasing used for the measurement of dynamic resistance of p-n junction diode :

A. ![](https://app-content.cdn.examgoal.net/image/1lv1rqkk4/e2e8ac5d-a47d-4380-8846-10747fd0ae40/94c26540-fb99-11ee-aecf-73c37d9c3a58/file-1lv1rqkk5.png)
B. ![](https://app-content.cdn.examgoal.net/image/1lv1rqwsw/119a6e3e-4acb-4608-8245-fca37eb702e0/9e37a900-fb99-11ee-aecf-73c37d9c3a58/file-1lv1rqwsx.png)
C. ![](https://app-content.cdn.examgoal.net/image/1lv1rrk97/02ef7148-e67b-49db-aa2d-5947e1009b6a/b05591b0-fb99-11ee-aecf-73c37d9c3a58/file-1lv1rrk98.png)
D. ![](https://app-content.cdn.examgoal.net/image/jaoe38c1m313ba8p/e795414c-3726-4739-a5be-19b9d74c6272/cb958890-999b-11ef-bd68-dd88f5ad1e42/file-jaoe38c1m313ba8q.png)

**Answer:** D

<details><summary>Solution</summary>

In the given diagram, only the diode given in 
option (D) is forward bias, so this circuit can be 
used to measure dynamic resistance of p-n junction 
diode.

</details>

---

### Q49. (JEE MAIN 2024 · easy)

Identify the logic gate given in the circuit :

![](https://app-content.cdn.examgoal.net/image/1lv1skcmj/f8e00b3f-9699-4b6a-86de-00523f1fda7c/d0e7dbb0-fb9c-11ee-aecf-73c37d9c3a58/file-1lv1skcmk.png)

A. OR gate
B. NAND gate
C. NOR gate
D. AND gate

**Answer:** A

<details><summary>Solution</summary>

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-baqh{text-align:center;vertical-align:top}

  
    $$A$$
    $$B$$
    $$y$$
  

  
    0
    0
    0
  
  
    1
    0
    1
  
  
    0
    1
    1
  
  
    1
    1
    1
  

So, $$Y=A+B$$

</details>

---

### Q50. (JEE MAIN 2024 · easy)

The value of net resistance of the network as shown in the given figure is :

![](https://app-content.cdn.examgoal.net/image/1lv0ceych/43ea2d94-670f-45b3-861c-0b3fde37baac/e01d1d10-fad0-11ee-891c-2b72d88c1441/file-1lv0ceyci.png)

A. $$(30 / 11) \Omega$$
B. $$6 \Omega$$
C. $$(5 / 2) \Omega$$
D. $$(15 / 4) \Omega$$

**Answer:** B

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1lwkd84wi/74f38ab5-62c3-4b8a-bddd-2690f23688ca/f002e230-199f-11ef-aa4f-494cd5f40ef0/file-1lwkd84wj.png)

Here $$D_1$$ is forward wise while $$D_2$$ is reversed wise

So net resistance between end, $$R=\frac{15 \times 10}{25}=6 \Omega$$

</details>

---

### Q51. (JEE MAIN 2024 · medium)

To measure the temperature coefficient of resistivity $\alpha$ of a semiconductor, an electrical arrangement shown in the figure is prepared. The arm BC is made up of the semiconductor. The experiment is being conducted at $25^{\circ} \mathrm{C}$ and resistance of the semiconductor arm is $3 \mathrm{~m} \Omega$. Arm $\mathrm{BC}$ is cooled at a constant rate of $2^{\circ} \mathrm{C} / \mathrm{s}$. If the galvanometer $\mathrm{G}$ shows no deflection after $10 \mathrm{~s}$, then $\alpha$ is :

![](https://app-content.cdn.examgoal.net/image/6y3zli1lsaqp7a4/862a4a97-dc65-47ce-8139-ed6a6955e295/ed45b5c0-c523-11ee-94a9-d124b3795c4c/file-6y3zli1lsaqp7a5.png)

A. $-1 \times 10^{-2}{ }^{\circ} \mathrm{C}^{-1}$
B. $-2 \times 10^{-2}{ }^{\circ} \mathrm{C}^{-1}$
C. $-2.5 \times 10^{-2}{ }^{\circ} \mathrm{C}^{-1}$
D. $-1.5 \times 10^{-2}{ }^{\circ} \mathrm{C}^{-1}$

**Answer:** A

<details><summary>Solution</summary>

For no deflection $\frac{0.8}{1}=\frac{R}{3}$

$$
\Rightarrow \mathrm{R}=2.4 \mathrm{~m} \Omega
$$

Temperature fall in $10 \mathrm{~s}=20^{\circ} \mathrm{C}$

$$
\begin{aligned}
& \Delta \mathrm{R}=\mathrm{R} \alpha \Delta \mathrm{t} \\\\
& \alpha=\frac{\Delta \mathrm{R}}{\mathrm{R} \Delta \mathrm{t}}=\frac{-0.6}{3 \times 20} \\\\
& =-10^{-2} \mathrm{C}^{-1}
\end{aligned}
$$

</details>

---

### Q52. (JEE MAIN 2024 · medium)

In the given circuit if the power rating of Zener diode is $10 \mathrm{~mW}$, the value of series resistance $R_s$ to regulate the input unregulated supply is :

![](https://app-content.cdn.examgoal.net/image/6y3zli1lsbnnbg9/ab98fbdb-cc04-4b1f-9f13-5ae886cefb95/c6233a90-c5a4-11ee-b548-b72f0a3d41f6/file-6y3zli1lsbnnbga.png)

A. $10 \mathrm{k} \Omega$
B. $10 \Omega$
C. $1 \mathrm{k} \Omega$
D. $$ \frac{3}{7} \mathrm{k} \Omega<\mathrm{R}_{\mathrm{s}}<\frac{3}{5} \mathrm{k} \Omega$$

**Answer:** D

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/6y3zli1lsrmwwr0/effd390e-f450-41c2-a91f-014110fc7249/722250c0-ce6e-11ee-991d-5322ace9b43e/file-6y3zli1lsrmwwr1.png)

Pd across $R_s$

$$
\mathrm{V}_1=8-5=3 \mathrm{~V}
$$

Current through the load resistor

$$
\mathrm{I}=\frac{5}{1 \times 10^3}=5 \mathrm{~mA}
$$

Maximum current through Zener diode

$$
\mathrm{I}_{\mathrm{z} \max .}=\frac{10}{5}=2 \mathrm{~mA}
$$

And minimum current through Zener diode

$$
\begin{gathered}
\mathrm{I}_{\mathrm{z} \text { min. }}=0 \\\\
\therefore \mathrm{I}_{\mathrm{s} \text { max. }}=5+2=7 \mathrm{~mA}
\end{gathered}
$$

And $\mathrm{R}_{\mathrm{s} \text { min }}=\frac{\mathrm{V}_1}{\mathrm{I}_{\mathrm{s} \text { max }}}=\frac{3}{7} \mathrm{k} \Omega$

Similarly
$$
\mathrm{I}_{\mathrm{s} \min .}=5 \mathrm{~mA}
$$

And $\mathrm{R}_{\mathrm{s} \text { max. }}=\frac{\mathrm{V}_1}{\mathrm{I}_{\mathrm{s} \text { min. }}}=\frac{3}{5} \mathrm{k} \Omega$

$$
\therefore \frac{3}{7} \mathrm{k} \Omega<\mathrm{R}_{\mathrm{s}}<\frac{3}{5} \mathrm{k} \Omega
$$

</details>

---

### Q53. (JEE MAIN 2024 · easy)

![](https://app-content.cdn.examgoal.net/image/6y3zli1lsdw7izc/50ff117e-8806-4688-b674-74496297b400/d2782580-c6df-11ee-878f-6db133fe392f/file-6y3zli1lsdw7izd.png)

The output of the given circuit diagram is -

A. ![](https://app-content.cdn.examgoal.net/image/6y3zli1lsdwa2rq/6766ce84-2dde-488d-90ea-7042a8178070/195fb260-c6e0-11ee-878f-6db133fe392f/file-6y3zli1lsdwa2rr.png)
B. ![](https://app-content.cdn.examgoal.net/image/6y3zli1lsdw9xkf/d53c9d9e-f92f-4298-af16-56195e715f68/155acbf0-c6e0-11ee-878f-6db133fe392f/file-6y3zli1lsdw9xkg.png)
C. ![](https://app-content.cdn.examgoal.net/image/6y3zli1lsdw9sme/1c637ebd-7227-4dfc-8aee-f46f25627e81/1188dc60-c6e0-11ee-878f-6db133fe392f/file-6y3zli1lsdw9smf.png)
D. ![](https://app-content.cdn.examgoal.net/image/6y3zli1lsdw9ndt/8dd674fb-c0f9-44a6-903d-5868033203fe/0d7cf110-c6e0-11ee-878f-6db133fe392f/file-6y3zli1lsdw9ndu.png)

**Answer:** D

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/6y3zli1lsiikatj/7edefe17-bd48-4436-99e7-e57520d14984/611f6d70-c96a-11ee-b416-eff853096672/file-6y3zli1lsiikatk.png)

$$\begin{aligned}
\text { If } \mathrm{A} & =0 ; \overline{\mathrm{A}}=1 \\
\mathrm{~A} & =1 ; \overline{\mathrm{A}}=0 \\
\mathrm{~B} & =0 ; \overline{\mathrm{B}}=1 \\
\mathrm{~B} & =1 ; \overline{\mathrm{B}}=0 \\
\mathrm{Y} & =\overline{(\mathrm{A}+\overline{\mathrm{B}})+(\overline{\mathrm{A}}+\mathrm{B})}=\overline{(1+1)}=0
\end{aligned}$$

</details>

---

### Q54. (JEE MAIN 2024 · easy)

Identify the logic operation performed by the given circuit.

![](https://app-content.cdn.examgoal.net/image/6y3zli1lseglsgi/edeb27ee-3d02-4a53-8b9b-466305c49bf4/95b37320-c72f-11ee-8cb5-7deab4010c9e/file-6y3zli1lseglsgj.png)

A. AND
B. NOR
C. OR
D. NAND

**Answer:** C

<details><summary>Solution</summary>

$$\mathrm{Y}=\overline{\overline{\mathrm{A}} \cdot \overline{\mathrm{B}}}=\overline{\overline{\mathrm{A}}}+\overline{\overline{\mathrm{B}}}=\mathrm{A}+\mathrm{B}$$

(De-Morgan's law)

</details>

---

### Q55. (JEE MAIN 2024 · easy)

![](https://app-content.cdn.examgoal.net/image/6y3zli1lshj2zw0/effadbc7-0d62-48ae-bbd6-6f0968044976/a0672300-c8df-11ee-8501-bb04786aa212/file-6y3zli1lshj2zw1.png)

In the given circuit, the voltage across load resistance (R$$_L$$) is :

A. 8.75 V
B. 9.00 V
C. 8.50 V
D. 14.00 V

**Answer:** A

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/6y3zli1lsoiusgl/8457d265-c9b5-44d9-adb2-693cf7dc0d9d/38bccc50-ccb8-11ee-8ef5-472d1767d2da/file-6y3zli1lsoiusgm.png)

$$\begin{aligned}
& \mathrm{i}=\frac{14}{4}=3.5 \mathrm{~mA} \\
& \mathrm{~V}_{\mathrm{L}}=\mathrm{iR}_{\mathrm{L}}=3.5 \times 2.5 \text { volt } \\
& \quad=8.75 \text { volt }
\end{aligned}$$

</details>

---

### Q56. (JEE MAIN 2024 · easy)

A Zener diode of breakdown voltage $$10 \mathrm{~V}$$ is used as a voltage regulator as shown in the figure. The current through the Zener diode is :

![](https://app-content.cdn.examgoal.net/image/6y3zli1lshgb5of/570dcf28-8b8a-437f-8f8b-8bcac6cb4adf/c7f5f0f0-c8d4-11ee-adc8-974b9031006b/file-6y3zli1lshgb5og.png)

A. 0
B. 30 mA
C. 20 mA
D. 50 mA

**Answer:** B

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/6y3zli1lsqm8ndf/1dbfaeed-43ad-4771-8e24-ce5fe7ea4306/06d24a30-cddf-11ee-a0d3-7b75c4537559/file-6y3zli1lsqm8ndg.png)

Zener is in breakdown region.

$$\begin{aligned}
& I_3=\frac{10}{500}=\frac{1}{50} \\\\
& I_1=\frac{10}{200}=\frac{1}{20} \\\\
& I_2=I_1-I_3 \\\\
& I_2=\left(\frac{1}{20}-\frac{1}{50}\right)=\left(\frac{3}{100}\right)=30 \mathrm{~mA}
\end{aligned}$$

</details>

---

### Q57. (JEE MAIN 2024 · easy)

The truth table for this given circuit is :

![](https://app-content.cdn.examgoal.net/image/6y3zli1lsg9lao2/fef87562-6a05-410b-8bad-afb5550489f0/b95a9930-c82d-11ee-8c6b-bfa4f1fff66a/file-6y3zli1lsg9lao3.png)

A. ![](https://app-content.cdn.examgoal.net/image/6y3zli1lsg9mo0u/da195833-96f9-45b0-b43d-77209b08fd69/df7a93e0-c82d-11ee-8c6b-bfa4f1fff66a/file-6y3zli1lsg9mo0v.png)
B. ![](https://app-content.cdn.examgoal.net/image/6y3zli1lsg9mh9n/dba7e9e4-491b-4f28-9552-81457c496499/da42abb0-c82d-11ee-8c6b-bfa4f1fff66a/file-6y3zli1lsg9mh9o.png)
C. ![](https://app-content.cdn.examgoal.net/image/6y3zli1lsg9o8nb/cdab7fe6-d18d-4f48-84a6-579a7967e519/0b383d70-c82e-11ee-8c6b-bfa4f1fff66a/file-6y3zli1lsg9o8nc.png)
D. ![](https://app-content.cdn.examgoal.net/image/6y3zli1lsg9of82/c7ee305f-1709-49df-82a4-107308f15eb7/104cbf20-c82e-11ee-8c6b-bfa4f1fff66a/file-6y3zli1lsg9of83.png)

**Answer:** B

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/6y3zli1lsr7szfm/c0218e5b-64d4-45dd-a40b-226646ed04a3/5c088420-ce33-11ee-9412-cd4f9c6f2c40/file-6y3zli1lsr7szfn.png)

$$\begin{aligned}
\mathrm{Y} & =\mathrm{A} \cdot \mathrm{B}+\overline{\mathrm{A}} \cdot \mathrm{B} \\
& =(\mathrm{A}+\overline{\mathrm{A}}) \cdot \mathrm{B} \\
\mathrm{Y} & =1 \cdot \mathrm{B} \\
\mathrm{Y} & =\mathrm{B}
\end{aligned}$$

</details>

---

### Q58. (JEE MAIN 2024 · easy)

In the given circuit, the breakdown voltage of the Zener diode is $$3.0 \mathrm{~V}$$. What is the value of $$\mathrm{I}_{\mathrm{z}}$$ ?

![](https://app-content.cdn.examgoal.net/image/6y3zli1lsfm7q5u/64cb94a9-ecfe-47e7-9a05-53165c4f4a08/4e060120-c7d2-11ee-a6e7-91ff3070e761/file-6y3zli1lsfm7q5v.png)

A. 3.3 mA
B. 10 mA
C. 5.5 mA
D. 7 mA

**Answer:** C

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1lt2saq9l/d2272837-507b-46bc-a645-f1cefcdc9fae/1f3e4da0-d490-11ee-9383-19a774a872fb/file-1lt2saq9m.png)

$$\mathrm{V}_{\mathrm{z}}=3 \mathrm{~V}$$

Let potential at $$\mathrm{B}=0 \mathrm{~V}$$

Potential at $$E\left(V_E\right)=10 V$$

$$\begin{aligned}
& V_C=V_A=3 V \\
& I_z+I_1=I \\
& I=\frac{10-3}{1000}=\frac{7}{1000} A \\
& I_1=\frac{3}{2000} A
\end{aligned}$$

Therefore $$I_z=\frac{7-1.5}{1000}=5.5 \mathrm{~mA}$$

</details>

---

### Q59. (JEE MAIN 2024 · easy)

The truth table of the given circuit diagram is :

![](https://app-content.cdn.examgoal.net/image/6y3zli1lsd25rz4/fdcf9347-86a9-48a7-b4ac-713f03252ecb/4fec8e00-c66a-11ee-9e75-ed145f26bf63/file-6y3zli1lsd25rz5.png)

A. ![](https://app-content.cdn.examgoal.net/image/6y3zli1lsd287b8/cbf09c5f-9ea0-43cf-85e9-f8e750b12752/9363ac40-c66a-11ee-9e75-ed145f26bf63/file-6y3zli1lsd287b9.png)
B. ![](https://app-content.cdn.examgoal.net/image/6y3zli1lsd283dx/3faca0c1-1035-436f-8900-dc703fb54349/905b7550-c66a-11ee-9e75-ed145f26bf63/file-6y3zli1lsd283dy.png)
C. ![](https://app-content.cdn.examgoal.net/image/6y3zli1lsd27zcb/182ccf8c-4796-470c-b9cc-e4721530f2c3/8d3b97b0-c66a-11ee-9e75-ed145f26bf63/file-6y3zli1lsd27zcc.png)
D. ![](https://app-content.cdn.examgoal.net/image/6y3zli1lsd27v7z/cc31f90c-e400-40bf-b8e1-7821cd940e06/8a0cc5f0-c66a-11ee-9e75-ed145f26bf63/file-6y3zli1lsd27v80.png)

**Answer:** A

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1lt1ijy0x/7346896e-e887-474e-b075-7409e93b447f/3b93f710-d3dd-11ee-b732-196aad4e0551/file-1lt1ijy0y.png)

$$\mathrm{Y}=\mathrm{A} \cdot \overline{\mathrm{B}}+\overline{\mathrm{A}} \cdot \mathrm{B}$$

This is XOR GATE

</details>

---

### Q60. (JEE MAIN 2024 · easy)

Which of the following circuits is reverse - biased?

A. ![](https://app-content.cdn.examgoal.net/image/6y3zli1lscu01pj/f618670d-38be-4444-940a-d84af3e39812/678e4280-c64a-11ee-9d8b-f1be86a1b2f3/file-6y3zli1lscu01pk.png)
B. ![](https://app-content.cdn.examgoal.net/image/6y3zli1lsctzx27/73b58e7a-4fcb-4030-b997-d3554c574b9b/63f6eaf0-c64a-11ee-9d8b-f1be86a1b2f3/file-6y3zli1lsctzx28.png)
C. ![](https://app-content.cdn.examgoal.net/image/6y3zli1lsctzr97/2463a965-09a3-4135-8b40-33284ff3b8bb/5f7ad8b0-c64a-11ee-9d8b-f1be86a1b2f3/file-6y3zli1lsctzr98.png)
D. ![](https://app-content.cdn.examgoal.net/image/6y3zli1lsctztyj/a867b47a-39c6-4e69-9f7e-6fd4fd8d5f72/619183b0-c64a-11ee-9d8b-f1be86a1b2f3/file-6y3zli1lsctztyk.png)

**Answer:** D

<details><summary>Solution</summary>

$$\mathrm{P}$$ end should be at higher potential for forward biasing.

</details>

---

### Q61. (JEE MAIN 2024 · easy)

A potential divider circuit is connected with a dc source of $$20 \mathrm{~V}$$, a light emitting diode of glow in voltage $$1.8 \mathrm{~V}$$ and a zener diode of breakdown voltage of $$3.2 \mathrm{~V}$$. The length (PR) of the resistive wire is $$20 \mathrm{~cm}$$. The minimum length of PQ to just glow the LED is _________ $$\mathrm{cm}$$.

![](https://app-content.cdn.examgoal.net/image/1lv3ujs35/9a900ee1-2348-4d25-a368-f657618d1dad/2498e610-fcbe-11ee-82a9-4bd4585cebcd/file-1lv3ujs36.png)


**Answer:** 5

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1lw4ykcw1/c0ebfc05-a984-4600-8269-47ebea6aff55/d9362b10-1126-11ef-a578-c5791ecd573d/file-1lw4ykcw2.png)

For minimum length of $$P Q$$,

$$\begin{aligned}
& \mathrm{V}_{\text {diodes }}=1.8+3.2=5 \mathrm{~V} \\
& \therefore \quad I_{P Q}=\frac{20}{20} \times 5 \\
& =5 \mathrm{~cm} \\
&
\end{aligned}$$

</details>

---

### Q62. (JEE MAIN 2023 · medium)

In the given circuit, the current (I) through the battery will be

![](https://app-content.cdn.examgoal.net/image/1lgo1i6cv/4e1a093c-7a5b-4353-8ab7-da94ead4ec72/c63603f0-dee1-11ed-b698-2fe19822fe38/file-1lgo1i6cw.png)

A. 1A
B. $2.5 \mathrm{~A}$
C. $2 \mathrm{~A}$
D. $1.5 \mathrm{~A}$

**Answer:** D

<details><summary>Solution</summary>

In the circuit $\mathrm{D}_1$ and $\mathrm{D}_3$ are forward biased and $\mathrm{D}_2$ is reverse biased.

![](https://app-content.cdn.examgoal.net/image/1lgrhdw4r/e8ffc3f1-b2d2-4f88-a9c8-31b798dd071b/3b171bb0-e0c6-11ed-bc46-2ff4981b0558/file-1lgrhdw4s.png)

$$
\therefore \mathrm{I}=\frac{10}{20 / 3}=\frac{3}{2} \mathrm{~A}=1.5 \mathrm{~A}
$$

</details>

---

### Q63. (JEE MAIN 2023 · easy)

The output from NAND gate having inputs A and B given below will be,

![](https://app-content.cdn.examgoal.net/image/1lgpkmftn/2d9d82ba-6686-4cbc-95f7-601b6537088d/52dccfa0-dfb9-11ed-ae63-1b5c56cec3c4/file-1lgpkmfto.png)

A. ![](https://app-content.cdn.examgoal.net/image/1lgpkoswv/db7a7629-148e-49af-82a4-11f3980bb054/9497bef0-dfb9-11ed-ae63-1b5c56cec3c4/file-1lgpkosww.png)
B. ![](https://app-content.cdn.examgoal.net/image/1lgpkp2ez/4b185774-373b-47c0-9412-b9068ba8f926/9bef04b0-dfb9-11ed-ae63-1b5c56cec3c4/file-1lgpkp2f0.png)
C. ![](https://app-content.cdn.examgoal.net/image/1lgpkpg7c/5c5b4ca3-b2f6-44d0-8a3b-782e44ed596d/a695c390-dfb9-11ed-ae63-1b5c56cec3c4/file-1lgpkpg7d.png)
D. ![](https://app-content.cdn.examgoal.net/image/1lgpkpq9r/722e3d63-8b22-48a8-b357-55668a827f7a/ae5c6cf0-dfb9-11ed-ae63-1b5c56cec3c4/file-1lgpkpq9s.png)

**Answer:** B

<details><summary>Solution</summary>

$$
\begin{aligned}
&\text {Truth table for NAND gate is }\\\\
&\begin{array}{|c|c|c|}
\hline \mathrm{A} & \mathrm{B} & \mathrm{Y}=\overline{\mathrm{A} \cdot \mathrm{B}} \\
\hline 0 & 0 & 1 \\
\hline 0 & 1 & 1 \\
\hline 1 & 0 & 1 \\
\hline 1 & 1 & 0 \\
\hline
\end{array}
\end{aligned}
$$

On the basis of given input $\mathrm{A}$ and $\mathrm{B}$ the truth table is

.tg  {border-collapse:collapse;border-spacing:0;width:100%}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-c3ow{border-color:inherit;text-align:center;vertical-align:top}

  
    $\mathrm{A}$
    $\mathrm{B}$
    $\mathrm{Y}$
  

  
    1
    1
    0
  
  
    0
    0
    1
  
  
    0
    1
    1
  
  
    1
    0
    1
  
  
    1
    1
    0
  
  
    0
    0
    1
  
  
    0
    1
    1

</details>

---

### Q64. (JEE MAIN 2023 · easy)

For the following circuit and given inputs A and B, choose the correct option for output '$$Y$$'

![](https://app-content.cdn.examgoal.net/image/1lgraksk7/f9de57b1-f4e1-4668-8ba6-9069bf0b346a/9b177a70-e0ab-11ed-8a10-31d4de64e522/file-1lgraksk8.png)

A. ![](https://app-content.cdn.examgoal.net/image/1lgqypjb9/60b04dc2-bc33-44a3-9cdb-64c37301ea83/31718350-e07d-11ed-baf9-87204e3a7c88/file-1lgqypjba.png)
B. ![](https://app-content.cdn.examgoal.net/image/1lgqypuhj/86315f63-0ef4-4b3e-a591-a4c085035dc0/3a134a70-e07d-11ed-baf9-87204e3a7c88/file-1lgqypuhk.png)
C. ![](https://app-content.cdn.examgoal.net/image/1lgqyq72r/a750c5b4-1979-4a76-bcb7-5d1e63cc8d47/43ccea30-e07d-11ed-baf9-87204e3a7c88/file-1lgqyq72s.png)
D. ![](https://app-content.cdn.examgoal.net/image/1lgqyqlja/612073bb-c4a3-472b-9e8b-6c6e9183e29f/4efd7280-e07d-11ed-baf9-87204e3a7c88/file-1lgqyqlk8.png)

**Answer:** D

<details><summary>Solution</summary>

$$
\begin{aligned}
& Y=\left(A^{\prime} \cdot B\right)^{\prime} \\\\
& =A+B^{\prime} \\\\
& \Rightarrow \text { Option } D .
\end{aligned}
$$

</details>

---

### Q65. (JEE MAIN 2023 · easy)

In an n-p-n common emitter (CE) transistor the collector current changes from 5 $$\mathrm{mA}$$ to $$16 \mathrm{~mA}$$ for the change in base current from $$100~ \mu \mathrm{A}$$ and $$200 ~\mu \mathrm{A}$$, respectively. The current gain of transistor is __________.

A. 210
B. 0.9
C. 9
D. 110

**Answer:** D

<details><summary>Solution</summary>

The current gain of a transistor in common emitter configuration is given by:

$$\beta = \frac{I_C}{I_B}$$

where $$I_C$$ is the collector current and $$I_B$$ is the base current.

In this case, the collector current changes from $$5 \mathrm{~mA}$$ to $$16 \mathrm{~mA}$$ for the change in base current from $$100~ \mu \mathrm{A}$$ to $$200 ~\mu \mathrm{A}$$. Therefore, we have:

$$\Delta I_C = 16 \mathrm{~mA} - 5 \mathrm{~mA} = 11 \mathrm{~mA}$$

$$\Delta I_B = 200~ \mu \mathrm{A} - 100~ \mu \mathrm{A} = 100~ \mu \mathrm{A}$$

Therefore, the current gain of the transistor is:

$$\beta = \frac{\Delta I_C}{\Delta I_B} = \frac{11 \mathrm{~mA}}{100~ \mu \mathrm{A}} = 110$$

Therefore, the current gain of the transistor is 110.

</details>

---

### Q66. (JEE MAIN 2023 · easy)

The logic operations performed by the given digital circuit is equivalent to:

![](https://app-content.cdn.examgoal.net/image/1lgtub7x3/38d9bf4d-1bba-406d-a4be-5a19c0ef52ca/58bec760-e212-11ed-a71b-5bec0e8df462/file-1lgtub7x4.png)

A. NOR
B. AND
C. NAND
D. OR

**Answer:** B

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1lib76axm/10785b44-0f53-4b38-a504-1712bd7ec2f8/3120e8d0-ff6a-11ed-be52-3d539499df54/file-1lib76axq.png)

$$
\begin{aligned}
Z  =\overline{(A+B) \cdot(A \cdot B)} \\\\
Y  =\bar{Z}=(A+B) \cdot(A \cdot B) \\\\
\end{aligned}
$$

$$
Y=A \cdot(A B)+B \cdot(A B)
$$

$$
\begin{aligned}
& =A B+A B \\\\
& =(A B)
\end{aligned}
$$

$\therefore$ It is an AND gate.

</details>

---

### Q67. (JEE MAIN 2023 · easy)

The logic performed by the circuit shown in figure is equivalent to :

![](https://app-content.cdn.examgoal.net/image/1lgveerhx/18c96f87-c326-4212-8faa-11dd08611cd3/ba879e50-e2ed-11ed-9a37-9d7cc94c05fd/file-1lgveerhy.png)

A. NAND
B. AND
C. OR
D. NOR

**Answer:** B

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1libatw7l/19597932-40fb-4f1c-b21e-d35139a53d2e/7c8f7c10-ff78-11ed-84fc-bb23324267e4/file-1libatw7m.png)

$$
Y=\overline{\bar{a}+\overline{\mathrm{b}}}=a \cdot b
$$

The truth table for the given circuit will be

$$
\begin{array}{|c|c|c|}
\hline \mathrm{a} & \mathrm{b} & \text { output } \\
\hline 0 & 0 & 0 \\
\hline 0 & 1 & 0 \\
\hline 1 & 0 & 0 \\
\hline 1 & 1 & 1 \\
\hline
\end{array}
$$

Hence it will be equivalent to **AND** gate.

</details>

---

### Q68. (JEE MAIN 2023 · easy)

If each diode has a forward bias resistance of $$25 ~\Omega$$ in the below circuit,

![](https://app-content.cdn.examgoal.net/image/1lib8kogk/372ba3a7-af64-4c32-8f3b-5df0d5245612/aa085940-ff6f-11ed-9ba6-21b4d8b62881/file-1lib8kogl.png)

Which of the following options is correct :

A. $$\frac{I_{3}}{I_{4}}=1$$
B. $$\frac{\mathrm{I}_{1}}{\mathrm{I}_{2}}=2$$
C. $$\frac{I_{2}}{\mathrm{I}_{3}}=1$$
D. $$\frac{I_{1}}{I_{2}}=1$$

**Answer:** B

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1lib8ra0m/aeb12d78-03d0-4bab-b7d1-da35b543de49/618a3160-ff70-11ed-9ba6-21b4d8b62881/file-1lib8ra0n.png)

$$
\begin{aligned}
& \mathrm{R}_{\mathrm{eq}}=\frac{150 \times 150}{300}+25=100 \Omega \\\\
& \mathrm{I}_1=\frac{5}{10}=0.05 \mathrm{~A} \\\\
& \mathrm{I}_2=\mathrm{I}_4=\frac{0.05}{2}=0.025 \mathrm{~A} \\\\
& \frac{\mathrm{I}_1}{\mathrm{I}_2}=2
\end{aligned}
$$

</details>

---

### Q69. (JEE MAIN 2023 · medium)

A zener diode of power rating 1.6 W is to be used as voltage regulator. If the zener diode has a breakdown of 8V and it has to regulate voltage fluctuating between 3 V and 10 V. The value of resistance R_{s} for safe operation of diode will be

![](https://app-content.cdn.examgoal.net/image/1lgzn41m0/71fe0fa3-32e8-48fc-a72f-7363b465a3ab/e533c190-e542-11ed-8d50-d941312069b0/file-1lgzn41m1.png)

A. 13 $$\Omega$$
B. 13.3 $$\Omega$$
C. 10 $$\Omega$$
D. 12 $$\Omega$$

**Answer:** C

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/6y3zli1loi4yuu3/f13a5540-e704-44ac-bafb-671374c2a5c7/5896a6b0-7a04-11ee-bbdd-cfc3c972af88/file-6y3zli1loi4yuu4.png)

Power rating of zener $=1.6 \mathrm{~W}$

Maximum voltage across zener $=8 \mathrm{~V}$

Using $P=V I$, for zenner diode,

$$
I=\frac{P}{V}=\frac{1.6}{8}=0.2 \mathrm{~A}
$$

Hence, for safe operation, $2 \mathrm{~V}$ (excess voltage of $10 \mathrm{~V}$ from $8 \mathrm{~V}$ ), potential drop must occur in series resistor $R_S$.

For $R_S, V=2 \mathrm{~V}$ and $I=0.2 \mathrm{~A}$

Using $V=I R$,

$$
R=\frac{2}{0.2}=10 \Omega
$$

</details>

---

### Q70. (JEE MAIN 2023 · easy)

For a given transistor amplifier circuit in $$\mathrm{CE}$$ configuration $$\mathrm{V}_{\mathrm{CC}}=1 \mathrm{~V}, \mathrm{R}_{\mathrm{C}}=1 ~\mathrm{k} \Omega, \mathrm{R}_{\mathrm{b}}=100 ~\mathrm{k} \Omega$$ and $$\beta=100$$. Value of base current $$\mathrm{I}_{\mathrm{b}}$$ is

![](https://app-content.cdn.examgoal.net/image/1lgznn3k9/3a47cd32-db85-4075-bc55-921f6dab50e8/f7152b90-e544-11ed-8d50-d941312069b0/file-1lgznn3ka.png)

A. $$\mathrm{I}_{\mathrm{b}}=100 ~\mu \mathrm{A}$$
B. $$\mathrm{I}_{\mathrm{b}}=0.1 ~\mu \mathrm{A}$$
C. $$\mathrm{I}_{\mathrm{b}}=1.0 ~\mu \mathrm{A}$$
D. $$\mathrm{I}_{\mathrm{b}}=10 ~\mu \mathrm{A}$$

**Answer:** D

<details><summary>Solution</summary>

In saturation mode $\mathrm{V}_{\mathrm{CE}}=0$

![](https://app-content.cdn.examgoal.net/image/1lgznn3k9/3a47cd32-db85-4075-bc55-921f6dab50e8/f7152b90-e544-11ed-8d50-d941312069b0/file-1lgznn3ka.png)

Now

$$
\begin{aligned}
& \mathrm{V}_{\mathrm{CC}}-\mathrm{I}_{\mathrm{c}} \mathrm{R}_{\mathrm{c}}=0 ~~~~\text{(from KVL)}\\\\
& \Rightarrow \mathrm{I}_{\mathrm{b}}=\frac{\mathrm{V}_{\mathrm{CC}}}{\mathrm{R}_{\mathrm{C}}}=\frac{1}{1 \times 10^3}=10^{-3} \mathrm{~A}
\end{aligned}
$$

Given that

$$
\beta=100=\frac{I_c}{I_b}
$$

$\begin{aligned} & \Rightarrow \mathrm{I}_b=\frac{\mathrm{I}_c}{100}=\frac{10^{-3}}{100}=10^{-5} \mathrm{~A} \\\\ & \Rightarrow \mathrm{I}_b=10 \mu \mathrm{A}\end{aligned}$

</details>

---

### Q71. (JEE MAIN 2023 · easy)

For the logic circuit shown, the output waveform at $$\mathrm{Y}$$ is:

![](https://app-content.cdn.examgoal.net/image/1lh1hix8c/b8b2fdb8-be40-4241-af21-4debb5f88646/9d8435a0-e646-11ed-9b1f-cf98cc51cb3d/file-1lh1hixa2.png)

A. ![](https://app-content.cdn.examgoal.net/image/1lh1hjc3c/d051a1ed-53f2-43df-b8d4-b4fd9c5fb3cb/a8f59780-e646-11ed-9b1f-cf98cc51cb3d/file-1lh1hjc3d.png)
B. ![](https://app-content.cdn.examgoal.net/image/1lh1hjmig/451e17cd-daeb-49b4-b07f-b516ac101cc0/b1022380-e646-11ed-9b1f-cf98cc51cb3d/file-1lh1hjmih.png)
C. ![](https://app-content.cdn.examgoal.net/image/1lh1hjwem/dd38b341-0c7b-44b7-a16d-5f78dc84d0b0/b8a6ed00-e646-11ed-9b1f-cf98cc51cb3d/file-1lh1hjweo.png)
D. ![](https://app-content.cdn.examgoal.net/image/1lh1hk9xj/2595390f-7740-4a3f-851d-7a8c7a5aae3b/c3195570-e646-11ed-9b1f-cf98cc51cb3d/file-1lh1hk9xk.png)

**Answer:** B

<details><summary>Solution</summary>

$$
\begin{aligned}
&\text {For the given circuit the truth table would be : }\\\\
&\begin{array}{|c|c|c|}
\hline \mathbf{A} & \mathbf{B} & \mathbf{Y} \\
\hline 0 & 0 & 0 \\
\hline 0 & 1 & 1 \\
\hline 1 & 0 & 1 \\
\hline 1 & 1 & 1 \\
\hline
\end{array}
\end{aligned}
$$

The truth table shows that the output graph is given by :

![](https://app-content.cdn.examgoal.net/image/1lh1hjmig/451e17cd-daeb-49b4-b07f-b516ac101cc0/b1022380-e646-11ed-9b1f-cf98cc51cb3d/file-1lh1hjmih.png)

</details>

---

### Q72. (JEE MAIN 2023 · medium)

Given below are two statements: one is labelled as Assertion A and the other is labelled as Reason R

Assertion A: Diffusion current in a p-n junction is greater than the drift current in magnitude if the junction is forward biased.

Reason R: Diffusion current in a p-n junction is from the $$\mathrm{n}$$-side to the p-side if the junction is forward biased.

In the light of the above statements, choose the most appropriate answer from the options given below

A. Both A and R are correct but R is NOT the correct explanation of A
B. A is correct but R is not correct
C. A is not correct but R is correct
D. Both A and R are correct and R is the correct explanation of A

**Answer:** B

<details><summary>Solution</summary>

A p-n junction consists of a p-type semiconductor (which has an excess of holes) in contact with an n-type semiconductor (which has an excess of electrons). In a forward-biased p-n junction, an external voltage is applied such that the positive terminal is connected to the p-side and the negative terminal is connected to the n-side. This configuration promotes the flow of majority charge carriers (holes from the p-side and electrons from the n-side) across the junction.

There are two types of currents in a p-n junction: drift current and diffusion current. Drift current is caused by the electric field due to the built-in potential, which opposes the flow of majority charge carriers. Diffusion current is caused by the concentration gradient of the charge carriers, which promotes the flow of majority charge carriers.

When the p-n junction is forward biased, the applied voltage reduces the potential barrier, allowing more majority charge carriers to flow across the junction. This results in an increase in the diffusion current. In a forward-biased p-n junction, the diffusion current is indeed greater than the drift current in magnitude, so **Assertion A** is correct.

Regarding **Reason R**: The diffusion current in a p-n junction is actually from the p-side to the n-side, as holes (majority charge carriers in the p-side) move from the p-side to the n-side, and electrons (majority charge carriers in the n-side) move from the n-side to the p-side. Therefore, Reason R is incorrect.

</details>

---

### Q73. (JEE MAIN 2023 · easy)

Name the logic gate equivalent to the diagram attached

![](https://app-content.cdn.examgoal.net/image/1lh300fpp/57300155-c704-4fa4-a153-fcc3749779a2/b17c4cc0-e71b-11ed-ab3e-bf3b57063390/file-1lh300fpq.png)

A. NOR
B. NAND
C. AND
D. OR

**Answer:** A

<details><summary>Solution</summary>

If we consider the given logic circuit, then we get the following output.

$$
\begin{array}{lll}
\hline A & B & Y \\
\hline 0 & 0 & 1 \\
\hline 1 & 0 & 0 \\
\hline 0 & 1 & 0 \\
\hline 1 & 1 & 0 \\
\hline
\end{array}
$$

Output $Y$ shows the output of NOR Gate.

Hence, option (a) correct.

</details>

---

### Q74. (JEE MAIN 2023 · easy)

The resistivity $$(\rho)$$ of semiconductor varies with temperature. Which of the following curve represents the correct behaviour :

A. ![](https://app-content.cdn.examgoal.net/image/1lh30axh1/d88a935b-04a4-40ac-b389-5d6bd2abbb00/d54bd250-e71c-11ed-ab3e-bf3b57063390/file-1lh30axh2.png)
B. ![](https://app-content.cdn.examgoal.net/image/1lh30bfxa/a28b1287-845e-41c5-b601-c072d28bc45d/e38ca7e0-e71c-11ed-ab3e-bf3b57063390/file-1lh30bfxb.png)
C. ![](https://app-content.cdn.examgoal.net/image/1lh30c798/9a741ad2-1388-4790-9e06-92972f20960e/f8a99fc0-e71c-11ed-ab3e-bf3b57063390/file-1lh30c7as.png)
D. ![](https://app-content.cdn.examgoal.net/image/1lh30cl1k/c0c89882-15f4-467c-85ba-607bfa0b947b/03501080-e71d-11ed-ab3e-bf3b57063390/file-1lh30cl1l.png)

**Answer:** D

<details><summary>Solution</summary>

A semiconductor start conduction more as the temperature increases. It means resistance decreases with increase in temperature. So if temperature increases, its resistivity decreases.

Also, $$
\rho=\frac{m}{n e^2 \tau}
$$

as temperature increases, $\tau$ decreases but $n$ increases and $n$ is dominant over $\tau$.

![](https://app-content.cdn.examgoal.net/image/1lh30cl1k/c0c89882-15f4-467c-85ba-607bfa0b947b/03501080-e71d-11ed-ab3e-bf3b57063390/file-1lh30cl1l.png)

$\therefore$ Option (a) is correct.

</details>

---

### Q75. (JEE MAIN 2023 · easy)

Choose the correct statement about Zener diode :

A. It works as a voltage regulator in reverse bias and behaves like simple pn junction diode in forward bias.
B. It works as a voltage regulator in both forward and reverse bias.
C. It works as a voltage regulator only in forward bias.
D. It works as a voltage regulator in forward bias and behaves like simple pn junction diode in reverse bias.

**Answer:** A

<details><summary>Solution</summary>

Option A is the correct statement about Zener diode. It works as a voltage regulator in reverse bias and behaves like a simple pn junction diode in forward bias. When a Zener diode is reverse-biased, it operates in the breakdown region, where a relatively constant voltage is maintained across the diode, regardless of the current flowing through it. This property makes it useful as a voltage regulator. In forward bias, the voltage applied across the diode is in the same direction as the normal direction of current flow. In this condition, the Zener diode behaves like a simple pn junction diode and allows current to flow in the forward direction.

</details>

---

### Q76. (JEE MAIN 2023 · easy)

Match List I with List II:

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-amwm{font-weight:bold;text-align:center;vertical-align:top}
.tg .tg-0lax{text-align:left;vertical-align:top}

  
    
    List I
    
    List II
  

  
    A.
    Intrinsic semiconductor
    I.
    Fermi-level near the valence bond
  
  
    B.
    n-type semiconductor
    II.
    Fermi-level in the middle of valence and conduction band.
  
  
    C.
    p-type semiconductor
    III.
    Fermi-level near the conduction band
  
  
    D.
    Metals
    IV.
    Fermi-level inside the conduction band
  

Choose the correct answer from the options given below :

A. A-III, B-I, C-II, D-IV
B. A-II, B-I, C-III, D-IV
C. A-I, B-II, C-III, D-IV
D. A-II, B-III, C-I, D-IV

**Answer:** D

<details><summary>Solution</summary>

(A) Intrinsic semiconductor $\rightarrow$ II

(B) n-type semiconductor $\rightarrow$ III

(C) p-type semiconductor $\rightarrow 1$

(D) Metals $\rightarrow$ IV

</details>

---

### Q77. (JEE MAIN 2023 · easy)

Given below are two statements :

**Statement I:** In a typical transistor, all three regions emitter, base and collector have same doping level.

**Statement II:** In a transistor, collector is the thickest and base is the thinnest segment.

In the light of the above statements, choose the most appropriate answer from the options given below.

A. **Statement I** is correct but **Statement II** is incorrect
B. Both **Statement I** and **Statement II** are incorrect
C. **Statement I** is incorrect but **Statement II** is correct
D. Both **Statement I** and **Statement II** are correct

**Answer:** C

<details><summary>Solution</summary>

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-baqh{text-align:center;vertical-align:top}
.tg .tg-amwm{font-weight:bold;text-align:center;vertical-align:top}

  
    Emitter
    Base
    Collector
  

  
    Moderate size
    Thin
    Thick
  
  
    Maximum Doping
    Minimum Doping
    Moderate Doping

</details>

---

### Q78. (JEE MAIN 2023 · easy)

The effect of increase in temperature on the number of electrons in conduction band ($$\mathrm{n_e}$$) and resistance of a semiconductor will be as:

A. $$\mathrm{n}_{\mathrm{e}}$$ decreases, resistance increases
B. Both $$\mathrm{n}_{\mathrm{e}}$$ and resistance increase
C. $$\mathrm{n}_{\mathrm{e}}$$ increases, resistance decreases
D. Both $$\mathrm{n}_{\mathrm{e}}$$ and resistance decrease

**Answer:** C

<details><summary>Solution</summary>

As temperature increases $n_{e}$ increases, this results in increase in conductance.

$\therefore T$ increases, $n_{e}$ increases and $R$ decreases.

</details>

---

### Q79. (JEE MAIN 2023 · medium)

The output $Y$ for the inputs $A$ and $B$ of circuit is given by

![](https://app-content.cdn.examgoal.net/image/1ldqzsgib/9f19ca6e-7ad4-41dc-86ac-493063ce931b/c5b27e30-a51c-11ed-8305-97c1292784a6/file-1ldqzsgic.png)

Truth table of the shown circuit is:

A. ![](https://app-content.cdn.examgoal.net/image/1ldqzud12/349960f0-87fa-4023-963f-57e1206fc7c4/faa0c160-a51c-11ed-8305-97c1292784a6/file-1ldqzud13.png)
B. ![](https://app-content.cdn.examgoal.net/image/1ldr006rl/6c57762e-4941-4062-b5f7-e41c497013ae/9ca53220-a51d-11ed-8305-97c1292784a6/file-1ldr006rm.png)
C. ![](https://app-content.cdn.examgoal.net/image/1ldqzwfhc/501dc797-8f8a-437c-86e6-cd818f0bc8b2/34241d10-a51d-11ed-8305-97c1292784a6/file-1ldqzwfhd.png)
D. ![](https://app-content.cdn.examgoal.net/image/1ldqzwzk9/cce4c7df-5de5-4ded-9e7e-058b63e94e69/43a70f90-a51d-11ed-8305-97c1292784a6/file-1ldqzwzka.png)

**Answer:** A

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1leoho6h8/1416d239-a3d2-499b-888d-937d610b06d1/9077a9b0-b788-11ed-8877-d5d81ac5ff88/file-1leoho6h9.png)

$$Y = \overline {\left( {\overline A  + AB} \right)\left( {\overline B  + AB} \right)}  = \left( {A + B} \right)\left( {\overline A  + \overline B } \right)$$

$$ = A\overline B  + B\overline A $$ (XOR gate)

![](https://app-content.cdn.examgoal.net/image/1leohpbid/70b5b780-efda-4356-9e66-fbb2911ba1cf/b029fb50-b788-11ed-8877-d5d81ac5ff88/file-1leohpbie.png)

</details>

---

### Q80. (JEE MAIN 2023 · easy)

The output waveform of the given logical circuit for the following inputs A and B as shown below, is :

![](https://app-content.cdn.examgoal.net/image/1ldrdz1uh/fef8a835-d4da-46b5-aa79-24f80aaff9a4/3cd7e090-a554-11ed-803e-f1576252b48d/file-1ldrdz1ui.png)

A. ![](https://app-content.cdn.examgoal.net/image/1ldre2spm/c320db3c-d613-4f12-94e2-b216b7615984/a5061ab0-a554-11ed-803e-f1576252b48d/file-1ldre2spn.png)
B. ![](https://app-content.cdn.examgoal.net/image/1ldre2bb5/042b9cad-15da-4fc5-8d30-26ae3ff290fb/9794a310-a554-11ed-803e-f1576252b48d/file-1ldre2bb6.png)
C. ![](https://app-content.cdn.examgoal.net/image/1ldre1ymd/c3a006c5-a6b3-4780-9510-25a8477c91e6/8dc77b50-a554-11ed-803e-f1576252b48d/file-1ldre1yme.png)
D. ![](https://app-content.cdn.examgoal.net/image/1ldrm8bs6/cae15819-e239-4046-baae-865832961d2b/87d5ab70-a574-11ed-8f78-bf6c08dc6ee8/file-1ldrm8bs7.png)

**Answer:** D

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1lepy7kib/6ed1c30f-3da9-4671-bb77-352009e3a787/06653e30-b856-11ed-8195-4f3c56fa1eb5/file-1lepy7kic.png)

![](https://app-content.cdn.examgoal.net/image/1lepy8va8/621048dd-681d-444c-98c7-f4fc7c83b7c6/2a885770-b856-11ed-8195-4f3c56fa1eb5/file-1lepy8vaf.png)

</details>

---

### Q81. (JEE MAIN 2023 · easy)

For the given logic gates combination, the correct truth table will be

![](https://app-content.cdn.examgoal.net/image/1ldsnr7hs/cb403261-97f6-481c-ac73-293418dc09ad/46ac9210-a607-11ed-a0ed-57f9f4967d00/file-1ldsnr7ht.png)

A. ![](https://app-content.cdn.examgoal.net/image/1ldsnsylx/934e5e50-4199-4e12-b6e0-ddb1b8dcbbac/776dcd60-a607-11ed-a0ed-57f9f4967d00/file-1ldsnsyly.png)
B. ![](https://app-content.cdn.examgoal.net/image/1ldsnwbhz/6874011a-da45-4584-8080-5cacc5b1dc52/d4d03470-a607-11ed-a0ed-57f9f4967d00/file-1ldsnwbi0.png)
C. ![](https://app-content.cdn.examgoal.net/image/1ldsnx2w2/be4877ec-d55b-4ce6-93fb-6ab4c4074d77/e9f9af70-a607-11ed-a0ed-57f9f4967d00/file-1ldsnx2w7.png)
D. ![](https://app-content.cdn.examgoal.net/image/1ldsnxlrd/80ba194c-22a4-4f61-b68d-81597f8b05aa/f88c7590-a607-11ed-a0ed-57f9f4967d00/file-1ldsnxlre.png)

**Answer:** D

<details><summary>Solution</summary>

As per the circuit,

$$X=A'B+AB'$$

If : $$A=0,B=0\Rightarrow X=0$$

$$A=0,B=1\Rightarrow X=1$$

$$A=1,B=0\Rightarrow X=1$$

$$A=1,B=1\Rightarrow X=0$$

</details>

---

### Q82. (JEE MAIN 2023 · easy)

Which one of the following statement is **not** correct in the case of light emitting diodes?

A. It is a heavily doped p-n junction.

B. It emits light only when it is forward biased.

C. It emits light only when it is reverse biased.

 D. The energy of the light emitted is equal to or slightly less than the energy gap of the semiconductor used.

Choose the correct answer from the options given below:

A. A
B. B
C. C and D
D. C

**Answer:** D

<details><summary>Solution</summary>

The correct answer is C. It is not correct that a light-emitting diode (LED) emits light only when it is reverse biased. In fact, an LED emits light only when it is forward biased, which is stated correctly in option B.

Option A is also correct, as an LED is indeed a heavily doped p-n junction. Option D is also correct, as the energy of the light emitted by an LED is equal to or slightly less than the energy gap of the semiconductor material used in the device.

Therefore, the statement that is not correct in the case of light-emitting diodes is C.

</details>

---

### Q83. (JEE MAIN 2023 · easy)

Statement I : When a Si sample is doped with Boron, it becomes P type and when doped by Arsenic it becomes N-type semi conductor such that P-type has excess holes and N-type has excess electrons.

Statement II : When such P-type and N-type semi-conductors, are fused to make a junction, a current will automatically flow which can be detected with an externally connected ameter.

In the light of above statements, choose the most appropriate answer from the options given below

A. Statement I is incorrect but statement II is correct
B. Both Statement I and statement II are correct
C. Statement I is correct but statement II is incorrect
D. Both Statement I and Statement II are incorrect

**Answer:** C

<details><summary>Solution</summary>

Statement I is correct but in statement II we cannot
detect the current through ammeter thus the
statement II is incorrect.

</details>

---

### Q84. (JEE MAIN 2023 · medium)

Given below are two statements : one is labelled as Assertion A and the other is labelled as Reason R

Assertion A : Photodiodes are used in forward bias usually for measuring the light intensity.

Reason R : For a p-n junction diode, at applied voltage V the current in the forward bias is more than the current in the reverse bias for $$\mathrm{|{V_z}| >  \pm v \ge |{v_0}|}$$ where $$\mathrm{v_0}$$ is the threshold voltage and $$\mathrm{V_z}$$ is the breakdown voltage.

In the light of the above statements, choose the correct answer from the options given below

A. Both A and R are true but R is NOT the correct explanation of A
B. A is true but R is false
C. Both A and R are true and R is the correct explanation of A
D. A is false but R is true

**Answer:** D

<details><summary>Solution</summary>

Photodiodes are used in reverse bias therefore the assertion is incorrect.

</details>

---

### Q85. (JEE MAIN 2023 · easy)

![](https://app-content.cdn.examgoal.net/image/1ldxi6mxy/1af46e75-be9c-414b-971c-00cdb5ee8bb5/68378460-a8b1-11ed-bd23-af131e87cc72/file-1ldxi6mxz.png)

The logic gate equivalent to the given circuit diagram is :

A. NOR
B. OR
C. NAND
D. AND

**Answer:** C

<details><summary>Solution</summary>

The truth table for the circuit will be given as below

.tg  {border-collapse:collapse;border-spacing:0;width:100%}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-c3ow{border-color:inherit;text-align:center;vertical-align:top}

  
    $A$
    $B$
    $Y$
  

  
    0
    0
    1
  
  
    0
    1
    1
  
  
    1
    0
    1
  
  
    1
    1
    0
  

The above truth table is of NAND Gate.

</details>

---

### Q86. (JEE MAIN 2023 · medium)

Given below are two statements : one is labelled as Assertion A and the other is labelled as Reason R

Assertion A : Photodiodes are preferably operated in reverse bias condition for light intensity measurement.

Reason R : The current in the forward bias is more than the current in the reverse bias for a $$p-n$$ junction diode.

In the light of the above statements, choose the correct answer from the options given below :

A. Both A and R are true and R is the correct explanation of A
B. A is false but R is true
C. A is true but R is false
D. Both A and R are true but R is NOT the correct explanation of A

**Answer:** D

<details><summary>Solution</summary>

Photodiodes are preferably operated in reverse
bias condition for light intensity measurement
because it increases the width of depletion layer,
therefore both are correct but not the correct
explanation.

</details>

---

### Q87. (JEE MAIN 2023 · medium)

From the given transfer characteristic of a transistor in $$\mathrm{CE}$$ configuration, the value of power gain of this configuration is $$10^{x}$$, for $$\mathrm{R}_{\mathrm{B}}=10 ~\mathrm{k} \Omega$$, and $$\mathrm{R}_{\mathrm{C}}=1 ~\mathrm{k} \Omega$$. The value of $$x$$ is __________.

![](https://app-content.cdn.examgoal.net/image/1lgqyt30b/c8dab9dd-0e61-4abf-a426-41205015367d/9415e4b0-e07d-11ed-baf9-87204e3a7c88/file-1lgqyt30c.png)


**Answer:** 3

<details><summary>Solution</summary>

Power gain

$$
\begin{aligned}
& \Rightarrow \mathrm{A}_{\mathrm{v}} \cdot \mathrm{A}_1=\mathrm{B} \frac{\mathrm{R}_{\mathrm{C}}}{\mathrm{R}_{\mathrm{B}}} \cdot \mathrm{B}=\mathrm{B}^2 \frac{\mathrm{R}_{\mathrm{C}}}{\mathrm{R}_{\mathrm{B}}} \\\\
& =\left(\frac{(20-10) \times 10^{-3}}{(200-100) \times 10^{-6}}\right) \times \frac{1 \times 10^3}{10 \times 10^3}=10^3
\end{aligned}
$$

Hence $\mathrm{x}=3$

</details>

---

### Q88. (JEE MAIN 2022 · medium)

An n.p.n transistor with current gain $$\beta=100$$ in common emitter configuration is shown in figure. The output voltage of the amplifier will be

![](https://app-content.cdn.examgoal.net/image/1l6s8pisc/2249c095-cfab-4d52-8cb5-36a3792ecfa5/eb3079c0-1b36-11ed-91de-637bbeffe542/file-1l6s8pisd.png)

A. 0.1 V
B. 1.0 V
C. 10 V
D. 100 V

**Answer:** B

<details><summary>Solution</summary>

$${{{V_0}} \over {{V_i}}} = \beta  \times \left( {{{{R_C}} \over {{R_B}}}} \right)$$

$$ \Rightarrow {V_0} = 100 \times \left( {{{10} \over 1}} \right) \times {10^{ - 3}}$$

$$ = 1.0$$ V

</details>

---

### Q89. (JEE MAIN 2022 · easy)

Identify the solar cell characteristics from the following options :

A. ![](https://app-content.cdn.examgoal.net/image/1l6qro8d2/65da6c3c-1d87-4bdc-b8d8-38d8f3e649ac/837b8f60-1a67-11ed-9fca-fdfa82878a71/file-1l6qro8d3.png)
B. ![](https://app-content.cdn.examgoal.net/image/1l6qroq32/3154c55f-3804-4f72-b2c1-82e2ba0eca7c/912c32e0-1a67-11ed-9fca-fdfa82878a71/file-1l6qroq33.png)
C. ![](https://app-content.cdn.examgoal.net/image/1l6qrp66p/9a2bae06-37d5-4474-9523-82f509bebd0d/9d9c4010-1a67-11ed-9fca-fdfa82878a71/file-1l6qrp66q.png)
D. ![](https://app-content.cdn.examgoal.net/image/1l6qrpmiu/a18d91c0-f616-4586-8438-31597e2e120d/aa3afe60-1a67-11ed-9fca-fdfa82878a71/file-1l6qrpmiv.png)

**Answer:** B

<details><summary>Solution</summary>

Solar cell characteristics

![](https://app-content.cdn.examgoal.net/image/1l6qroq32/3154c55f-3804-4f72-b2c1-82e2ba0eca7c/912c32e0-1a67-11ed-9fca-fdfa82878a71/file-1l6qroq33.png)

</details>

---

### Q90. (JEE MAIN 2022 · easy)

For a constant collector-emitter voltage of $$8 \mathrm{~V}$$, the collector current of a transistor reached to the value of $$6 \mathrm{~mA}$$ from $$4 \mathrm{~mA}$$, whereas base current changed from $$20 \,\mu \mathrm{A}$$ to $$25 \,\mu \mathrm{A}$$ value. If transistor is in active state, small signal current gain (current amplification factor) will be :

A. 240
B. 400
C. 0.0025
D. 200

**Answer:** B

<details><summary>Solution</summary>

$$\beta  = {{\Delta {I_C}} \over {\Delta {I_B}}}$$

$$ = {{(6 - 4) \times {{10}^{ - 3}}} \over {(25 - 20) \times {{10}^{ - 6}}}}$$

$$ = {2 \over 5} \times {10^3}$$

$$ = 400$$

</details>

---

### Q91. (JEE MAIN 2022 · easy)

A logic gate circuit has two inputs A and B and output Y. The voltage waveforms of A, B and Y are shown below.

![](https://app-content.cdn.examgoal.net/image/1l6kqod10/f09a6451-b575-4145-a5cf-adbfab76590b/ea0f8b40-1716-11ed-82db-9f73654e4206/file-1l6kqod11.png)

The logic gate circuit is :

A. AND gate
B. OR gate
C. NOR gate
D. NAND gate

**Answer:** A

<details><summary>Solution</summary>

From waveforms, it is an AND gate.

</details>

---

### Q92. (JEE MAIN 2022 · easy)

In the circuit, the logical value of $$A=1$$ or $$B=1$$ when potential at $$A$$ or $$B$$ is $$5 \mathrm{~V}$$ and the logical value of $$A=0$$ or $$B=0$$ when potential at $$A$$ or $$B$$ is $$0 \mathrm{~V}$$.

![](https://app-content.cdn.examgoal.net/image/1l6ep1ri2/a825257d-e431-4872-9096-db1182d87c55/d89afda0-13c3-11ed-aaaa-fbfc70dd81e0/file-1l6ep1ri3.png)

The truth table of the given circuit will be :

A. $$\matrix{
   A & B & Y  \cr 
   0 & 0 & 0  \cr 
   1 & 0 & 0  \cr 
   0 & 1 & 0  \cr 
   1 & 1 & 1  \cr 

 } $$
B. $$\matrix{
   A & B & Y  \cr 
   0 & 0 & 0  \cr 
   1 & 0 & 1  \cr 
   0 & 1 & 1  \cr 
   1 & 1 & 1  \cr 

 } $$
C. $$\matrix{
   A & B & Y  \cr 
   0 & 0 & 0  \cr 
   1 & 0 & 0  \cr 
   0 & 1 & 0  \cr 
   1 & 1 & 0  \cr 

 } $$
D. $$\matrix{
   A & B & Y  \cr 
   0 & 0 & 1  \cr 
   1 & 0 & 1  \cr 
   0 & 1 & 1  \cr 
   1 & 1 & 0  \cr 

 } $$

**Answer:** A

<details><summary>Solution</summary>

Given circuit is equivalent to an AND gate.

$$\therefore$$ $$\matrix{
   A & B & Y  \cr 
   0 & 0 & 0  \cr 
   0 & 1 & 0  \cr 
   1 & 0 & 0  \cr 
   1 & 1 & 1  \cr 

 } $$

</details>

---

### Q93. (JEE MAIN 2022 · medium)

In the given circuit the input voltage V_{in} is shown in figure. The cut-in voltage of p-n junction diode (D_{1} or D_{2}) is 0.6 V. Which of the following output voltage (V_{0}) waveform across the diode is correct?

 ![](https://app-content.cdn.examgoal.net/image/1l57a9hlh/cefaf051-8a51-4ef4-aaca-611f7ee9db9c/5290a850-fbe4-11ec-9cb0-2b7fdcfae982/file-1l57a9hli.png)

A. ![](https://app-content.cdn.examgoal.net/image/1l57abl4c/12328c5d-d580-4ecc-8e55-f064a2b31d17/8ce7cec0-fbe4-11ec-9cb0-2b7fdcfae982/file-1l57abl4d.png)
B. ![](https://app-content.cdn.examgoal.net/image/1l57agik8/a9c88ad4-8299-44e4-a55d-1d2e414af540/15f98780-fbe5-11ec-9cb0-2b7fdcfae982/file-1l57agik9.png)
C. ![](https://app-content.cdn.examgoal.net/image/1l57afwfo/1a7bb067-e256-4f41-a39d-e25f04143635/04e1eb40-fbe5-11ec-9cb0-2b7fdcfae982/file-1l57afwfp.png)
D. ![](https://app-content.cdn.examgoal.net/image/1l57afalq/ecaf226b-9de3-4bc3-8103-4dc91935adef/f40498e0-fbe4-11ec-9cb0-2b7fdcfae982/file-1l57afalr.png)

**Answer:** D

<details><summary>Solution</summary>

Till $$|V| \le 0.6V$$

$$|{V_0}| = |V|$$

So correct graph will be D.

</details>

---

### Q94. (JEE MAIN 2022 · easy)

In the following circuit, the correct relation between output (Y) and inputs A and B will be :

![](https://app-content.cdn.examgoal.net/image/1l576i61j/ca0b2312-4eaf-452b-a898-bf0ad781a777/9f67d270-fbd5-11ec-a656-a1c0c7b2ee13/file-1l576i61k.png)

A. Y = AB
B. Y = A + B
C. $$Y = \overline {AB} $$
D. $$Y = \overline {A+B} $$

**Answer:** C

<details><summary>Solution</summary>

The shown circuit is a combination of AND gate and a NOT gate

![](https://app-content.cdn.examgoal.net/image/1l5i3o9p3/41734356-4825-47d0-b4a0-8b127ef85841/2cd6e270-01d7-11ed-bfa5-ebad4ae46597/file-1l5i3o9p4.png)

$$\Rightarrow$$ $$Y = \overline {AB} $$

</details>

---

### Q95. (JEE MAIN 2022 · easy)

For using a multimeter to identify diode from electrical components, choose the correct statement out of the following about the diode :

A. It is two terminal device which conducts current in both directions.
B. It is two terminal device which conducts current in one direction only.
C. It does not conduct current gives an initial deflection which decays to zero.
D. It is three terminal device which conducts current in one direction only between central terminal and either of the remaining two terminals

**Answer:** B

<details><summary>Solution</summary>

A diode is a two terminal device which conducts current in forward bias only.

</details>

---

### Q96. (JEE MAIN 2022 · easy)

Given below are two statements : One is labelled as Assertion A and the other is labelled as Reason R.

Assertion A : n-p-n transistor permits more current than a p-n-p transistor.

Reason R : Electrons have greater mobility as a charge carrier.

Choose the correct answer from the options given below :

A. Both A and R are true, and R is correct explanation of A.
B. Both A and R are true but R is NOT the correct explanation of A.
C. A is true but R is false.
D. A is false but R is true.

**Answer:** A

<details><summary>Solution</summary>

(A) is true as n-p-n transistor permits more current than p-n-p transistor as electrons which are majority charge carriers in n-p-n have higher mobility than holes which are majority carriers in p-n-p transistor.

$$\Rightarrow$$ Statement R is correct explanation of statement A.

</details>

---

### Q97. (JEE MAIN 2022 · easy)

For a transistor to act as a switch, it must be operated in

A. Active region.
B. Saturation state only.
C. Cut-off state only.
D. Saturation and cut-off state.

**Answer:** D

<details><summary>Solution</summary>

A transistor acts as a switch when it is operated in saturation and cut-off state.

</details>

---

### Q98. (JEE MAIN 2022 · easy)

Identify the correct Logic Gate for the following output (Y) of two inputs A and B.

 ![](https://app-content.cdn.examgoal.net/image/1l58l0n86/f01318c0-99b2-4708-9953-36f62b40589d/29b3ea70-fc9b-11ec-af50-7b1dc1e93a30/file-1l58l0n87.png)

A. ![](https://app-content.cdn.examgoal.net/image/1l58kzzni/d9b32b2a-e565-41f1-a5cc-b514e3ead788/177de5e0-fc9b-11ec-af50-7b1dc1e93a30/file-1l58kzznj.png)
B. ![](https://app-content.cdn.examgoal.net/image/1l58kzfn9/87389ea3-9442-4514-9315-206ffbbc0b71/08099960-fc9b-11ec-af50-7b1dc1e93a30/file-1l58kzfna.png)
C. ![](https://app-content.cdn.examgoal.net/image/1l58kyuyt/de6ccb2c-adab-47c0-b4b4-8ef6ca438c4a/f8101750-fc9a-11ec-af50-7b1dc1e93a30/file-1l58kyuyu.png)
D. ![](https://app-content.cdn.examgoal.net/image/1l58ky6oq/c9d0c339-e6fa-488e-bc76-adfbac7c127b/e54e9ba0-fc9a-11ec-9d77-21bb74d9ea0a/file-1l58ky6or.png)

**Answer:** B

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l5jqcj4s/21e025d7-970c-472a-943a-79a41d2cbfac/a109e1c0-02bc-11ed-95db-c3fa9a0f41ba/file-1l5jqcj4t.png)

</details>

---

### Q99. (JEE MAIN 2022 · easy)

The positive feedback is required by an amplifier to act an oscillator. The feedback here means :

A. External input is necessary to sustain ac signal in output.
B. A portion of the output power is returned back to the input.
C. Feedback can be achieved by LR network.
D. The base-collector junction must be forward biased.

**Answer:** B

<details><summary>Solution</summary>

Feedback means a portion of the output power is fed to the inputs.

</details>

---

### Q100. (JEE MAIN 2022 · medium)

The I-V characteristics of a p-n junction diode in forward bias is shown in the figure. The ratio of dynamic resistance, corresponding to forward bias voltage of 2 V and  4 V respectively, is :

![](https://app-content.cdn.examgoal.net/image/1l5bpgzh0/aedb5fa8-7186-4830-a61f-e7aa2aa3eed0/ee929540-fe52-11ec-b169-b5046c590266/file-1l5bpgzh1.png)

A. 1 : 2
B. 5 : 1
C. 1 : 40
D. 20 : 1

**Answer:** B

<details><summary>Solution</summary>

$$\therefore$$ $$R = {{\Delta v} \over {\Delta i}}$$

Now, dynamic resistance at $$V = 2V$$ is

$${R_2} = {{0.1} \over {5 \times {{10}^{ - 3}}}}\,\Omega $$

= 20 $$\Omega$$

Similarly,

$${R_4} = {{0.2} \over {50 \times {{10}^{ - 3}}}} = 4\,\Omega $$

$${{{R_2}} \over {{R_4}}} = {5 \over 1}$$

</details>

---

### Q101. (JEE MAIN 2022 · easy)

Identify the logic operation performed by the given circuit:

![](https://app-content.cdn.examgoal.net/image/1l5bqkqg1/af5030c7-ae79-49b0-b91c-a6a3f8d3836e/3ff73c20-fe57-11ec-b169-b5046c590266/file-1l5bqkqg2.png)

A. AND gate
B. OR gate
C. NOR gate
D. NAND gate

**Answer:** A

<details><summary>Solution</summary>

According to the circuit,

Y = (A' + B')'

$$\Rightarrow$$ Y = AB

$$\Rightarrow$$ AND gate

</details>

---

### Q102. (JEE MAIN 2022 · medium)

The photodiode is used to detect the optical signals. These diodes are preferably operated in reverse biased mode because :

A. fractional change in majority carriers produce higher forward bias current
B. fractional change in majority carriers produce higher reverse bias current
C. fractional change in minority carriers produce higher forward bias current
D. fractional change in minority carriers produce higher reverse bias current

**Answer:** D

<details><summary>Solution</summary>

A photodiode is reverse biased. When light falling on it produces charge carriers, the fractional change, in minority carriers is high since the original current is very small.

</details>

---

### Q103. (JEE MAIN 2022 · easy)

A $$8 \mathrm{~V}$$ Zener diode along with a series resistance $$\mathrm{R}$$ is connected across a $$20 \mathrm{~V}$$ supply (as shown in the figure). If the maximum Zener current is $$25 \mathrm{~mA}$$, then the minimum value of R will be _______ $$\Omega$$.

![](https://app-content.cdn.examgoal.net/image/1l6tbj8yz/7ce95f5d-f033-44f1-b50f-4e905c9c217c/c0c9ffb0-1bce-11ed-bd9f-71db3a4811b2/file-1l6tbj8z0.png)


**Answer:** 480

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/6y3zli1ltxsjig4/e4cab977-5eb1-40f9-af55-d66f481d2b8c/5f9dfe40-e59d-11ee-af4c-59af6a5599d5/file-6y3zli1ltxsjig5.png)

Applying voltage rule in loop ABCD.

$$
\begin{aligned}
\mathrm{E}-\mathrm{IR}-\mathrm{V}_{\mathrm{Z}} & =0 \\\\
20-\mathrm{IR}-8 & =0 \\\\
2.5 \times 10^{-3} \times \mathrm{R} & =12
\end{aligned}
$$

$\mathrm{R}=\frac{12}{25 \times 10^{-3}}=480 \Omega$

</details>

---

### Q104. (JEE MAIN 2022 · easy)

If the potential barrier across a p-n junction is $$0.6 \mathrm{~V}$$. Then the electric field intensity, in the depletion region having the width of $$6 \times 10^{-6} \mathrm{~m}$$, will be __________ $$\times 10^{5} \mathrm{~N} / \mathrm{C}$$.


**Answer:** 1

<details><summary>Solution</summary>

$$E = {V \over d} = {{0.6} \over {6 \times {{10}^{ - 6}}}} = 1 \times {10^5}$$

</details>

---

### Q105. (JEE MAIN 2022 · easy)

The typical transfer characteristics of a transistor in CE configuration is shown in figure. A load resistor of $$2 \,k \Omega$$ is connected in the collector branch of the circuit used. The input resistance of the transistor is $$0.50 \,\mathrm{k} \Omega$$. The voltage gain of the transistor is ______________.

![](https://app-content.cdn.examgoal.net/image/1l6kpfnod/c2196c69-b46b-4a3f-b1dd-da234596d76b/0ee014d0-1712-11ed-8e2a-2927a6806d88/file-1l6kpfnoe.png)


**Answer:** 200

<details><summary>Solution</summary>

V_{gain} = Current gain $$\times$$ $${{{R_L}} \over {{R_i}}}$$

$$ = {{\Delta {I_C}} \over {\Delta {I_B}}} \times {{{R_L}} \over {{R_i}}}$$

$$ = {{5 \times {{10}^{ - 3}}} \over {100 \times {{10}^{ - 6}}}} \times {{2 \times {{10}^3}} \over {0.5 \times {{10}^3}}} = {{10} \over {0.5}} \times 10 = 200$$

</details>

---

### Q106. (JEE MAIN 2022 · easy)

In the circuit shown below, maximum zener diode current will be _________ $$\mathrm{mA}$$.

![](https://app-content.cdn.examgoal.net/image/1l6hyvlfs/41d51a08-3b6e-4f13-b13f-664c594b40e7/a24e7c80-1590-11ed-abd2-c5f8c222b719/file-1l6hyvlft.png)


**Answer:** 9

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l6v6ttix/8bea00c0-22e4-4d68-8a9f-37b9d0539cd0/ea693a90-1cd5-11ed-843d-81ad9f680592/file-1l6v6ttiy.png)

$${i_s} = {{60} \over {4 \times {{10}^3}}} = 15 \times {10^{ - 3}} = 15$$ mA

$${i_L} = {{60} \over {10 \times {{10}^3}}} = 6$$ mA

$${I_z} = {i_s} - {i_L} = 9$$ mA

</details>

---

### Q107. (JEE MAIN 2022 · easy)

Two ideal diodes are connected in the network as shown in figure. The equivalent resistance between A and B is __________ $$\Omega$$.

![](https://app-content.cdn.examgoal.net/image/1l6gjunu0/0f657468-a884-46ae-b943-dd6a56fdf427/16c2ca80-14c9-11ed-9a57-873b3ac09d5c/file-1l6gjunu1.png)


**Answer:** 25

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l6umqepi/fe39479c-d95b-43af-8227-7874e7b38bb7/54f46960-1c87-11ed-b633-f353ad3cb8e4/file-1l6umqepj.png)

$$R = {{20 \times 20} \over {40}} + 15 = 25\,\Omega $$

</details>

---

### Q108. (JEE MAIN 2022 · easy)

The energy band gap of semiconducting material to produce violet (wavelength = 4000$$\mathop A\limits^o $$ ) LED is ______________ $$\mathrm{eV}$$. (Round off to the nearest integer).


**Answer:** 3

<details><summary>Solution</summary>

Energy corresponding to wavelength 4000 $$\mathop A\limits^o $$

$$E = {{hc} \over \pi }$$

$$ = {{6.6 \times {{10}^{ - 34}} \times 3 \times {{10}^8}} \over {4000 \times {{10}^{ - 10}} \times 1.6 \times {{10}^{ - 19}}}}$$ eV

$$ = {{12400} \over {4000}}$$

$$=3.1$$ eV

$$\approx$$ 3 eV

</details>

---

### Q109. (JEE MAIN 2022 · medium)

The circuit diagram used to study the characteristic curve of a zener diode is connected to variable power supply (0 $$-$$ 15 V) as shown in figure. A zener diode with maximum potential V_{z} = 10 V and maximum power dissipation of 0.4 W is connected across a potential divider arrangement. The value of resistance R_{P} connected in series with the zener diode to protect it from the damage is ________________ $$\Omega$$.

![](https://app-content.cdn.examgoal.net/image/1l5wipvac/df31776f-b23f-492c-9680-55821e2fb550/fb5b0640-09c4-11ed-aacd-cd06ee4162a1/file-1l5wipvad.png)


**Answer:** 125

<details><summary>Solution</summary>

Power $\mathrm{P}_{\mathrm{zm}}=\mathrm{I}_{\mathrm{zm}} \mathrm{V}_{z}$

$$
\begin{aligned}
& \mathrm{I}_{\mathrm{ZM}}=\frac{P_{z M}}{V_{z}}=\frac{0.4}{10}=0.04 \mathrm{~A} \\\\
& \text { So, } R_{P}=\frac{E_{\max }-V_{z}}{I_{Z M}}=\frac{15-10}{0.04}=\frac{5}{0.04}=125 \Omega
\end{aligned}
$$

</details>

---

### Q110. (JEE MAIN 2022 · easy)

A potential barrier of 0.4 V exists across a p-n junction. An electron enters the junction from the n-side with a speed of 6.0 $$\times$$ 10^{5} ms^{$$-$$1}. The speed with which electron enters the p side will be $${x \over 3} \times {10^5}$$ ms^{$$-$$1} the value of x is _____________.

(Given mass of electron = 9 $$\times$$ 10^{$$-$$31} kg, charge on electron = 1.6 $$\times$$ 10^{$$-$$19} C.)


**Answer:** 14

<details><summary>Solution</summary>

Conserving energy,

$${1 \over 2}m{v^2} = {1 \over 2}m{(6 \times {10^5})^2} - 0.4\,eV$$

$$ \Rightarrow v = \sqrt {{{(6 \times {{10}^5})}^2} - {{2 \times 1.6 \times {{10}^{ - 19}} \times 0.4} \over {9 \times {{10}^{ - 31}}}}} $$

$$ = \sqrt {36 \times {{10}^{10}} - {{1.28} \over 9} \times {{10}^{12}}} $$

$$ \Rightarrow v = {{14} \over 3} \times {10^5}$$ m/s

$$ \Rightarrow x = 14$$

</details>

---

### Q111. (JEE MAIN 2022 · medium)

A transistor is used in an amplifier circuit in common emitter mode. If the base current changes by 100 $$\mu$$A, it brings a change of 10 mA in collector current. If the load resistance is 2 k$$\Omega$$ and input resistance is 1 k$$\Omega$$, the value of power gain is x $$\times$$ 10^{4}. The value of x is _____________.


**Answer:** 2

<details><summary>Solution</summary>

Power gain $$ = {\left[ {{{\Delta {i_C}} \over {\Delta {i_B}}}} \right]^2} \times {{{R_o}} \over {{R_i}}}$$

$$ = {\left[ {{{{{10}^{ - 2}}} \over {{{10}^{ - 4}}}}} \right]^2} \times {2 \over 1}$$

$$ = 2 \times {10^4}$$

$$ \Rightarrow x = 2$$

</details>

---

### Q112. (JEE MAIN 2022 · medium)

A zener of breakdown voltage V_{z} = 8 V and maximum zener current, I_{ZM} = 10 mA is subjectd to an input voltage V_{i} = 10 V with series resistance R = 100 $$\Omega$$. In the given circuit R_{L} represents the variable load resistance. The ratio of maximum and minimum value of R_{L} is _____________.

 ![](https://app-content.cdn.examgoal.net/image/1l57dan5o/fb23e2d1-3fd7-4ac9-95bd-81b61ecc109c/2e0e88b0-fbf0-11ec-a838-9d46935e6482/file-1l57dan5p.png)


**Answer:** 2

<details><summary>Solution</summary>

Minimum value of R_{L} for which the diode is shorted is $${{{R_L}} \over {{R_L} + 100}} \times 10 = 8 \Rightarrow {R_L} = 400\,\Omega $$

For maximum value of R_{L}, current through diode is 10 mA

So $${i_R} = {i_{{R_L}}} + {I_{ZM}}$$

$${2 \over {100}} = {8 \over {{R_L}}} + 10 \times {10^{ - 3}}$$

$$10 \times {10^{ - 3}} = {8 \over {{R_L}}}$$

$${R_L} = 800\,\Omega $$

So $${{{R_{L\,\max }}} \over {{R_{L\,\min }}}} = 2$$

</details>

---

### Q113. (JEE MAIN 2022 · easy)

The cut-off voltage of the diodes (shown in figure) in forward bias is 0.6 V. The current through the resister of 40 $$\Omega$$ is __________ mA.

 ![](https://app-content.cdn.examgoal.net/image/1l58mqrnt/c467c8ef-780d-4419-adbf-21cfe4bcdc8e/e94b6790-fca1-11ec-af50-7b1dc1e93a30/file-1l58mqrnu.png)


**Answer:** 4

<details><summary>Solution</summary>

D_{1} : conducting

D_{2} : open circuit

$$i = {{1 - 0.6} \over {60 + 40}}A$$

$$ = {{0.4} \over {100}}A$$

$$ \Rightarrow i = 4$$ mA

</details>

---

### Q114. (JEE MAIN 2022 · easy)

As per the given circuit, the value of current through the battery will be ____________ A.

![](https://app-content.cdn.examgoal.net/image/1l5l1epbm/23b050e1-6ca1-4c97-9a3c-5b9960870af5/aa822920-0374-11ed-9173-236a106d1868/file-1l5l1epbn.png)


**Answer:** 1

<details><summary>Solution</summary>

Effective circuit will be

 ![](https://app-content.cdn.examgoal.net/image/1l5jhyuf1/f1b57c1d-a2cd-413a-97d2-c415814b7f7b/db6502d0-029b-11ed-a9b8-43edceee002f/file-1l5jhyuf2.png)

R_{eq} = 16 || 16 + 2 = (8 + 2) $$\Omega$$

= 10 $$\Omega$$

I_{0} = 10 / 10

= 1 A

</details>

---

### Q115. (JEE MAIN 2022 · easy)

In an experiment of CE configuration of n-p-n transistor, the transfer characteristics are observed as given in figure.

![](https://app-content.cdn.examgoal.net/image/1l5bqovp4/4f2e1317-26e7-4bdd-beee-b034b4562b73/b3424f80-fe57-11ec-b169-b5046c590266/file-1l5bqovp5.png)

If the input resistance is 200 $$\Omega$$ and output resistance is 60 $$\Omega$$, the voltage gain in this experiment will be ____________.


**Answer:** 15

<details><summary>Solution</summary>

Voltage gain $$ = {{{I_C}{R_0}} \over {{I_B}{R_i}}}$$

$$ = {{(10\,mA)(60\,\Omega )} \over {(200\,\mu A)(200\,\Omega )}}$$

$$\Rightarrow$$ Voltage gain = 15

</details>

---

### Q116. (JEE MAIN 2022 · easy)

In the given circuit, the value of current I_{L} will be ____________ mA. (When R_{L} = 1k$$\Omega$$)

![](https://app-content.cdn.examgoal.net/image/1l5cm30dc/a821c324-87c2-4cdc-a19a-1d5e963f7f29/77334a00-fed2-11ec-8624-ff35f7fd77e0/file-1l5cm30dd.png)


**Answer:** 5

<details><summary>Solution</summary>

V_{L} = 5 V as V_{Z} = 5 V

$$\therefore$$ $${I_L} = {{{V_L}} \over {{R_L}}} = {5 \over {{{10}^3}}} = 5$$ mA

</details>

---

### Q117. (JEE MAIN 2022 · medium)

A transistor is used in common-emitter mode in an amplifier circuit. When a signal of 10 mV is added to the base-emitter voltage, the base current changes by 10 $$\mu$$A and the collector current changes by 1.5 mA. The load resistance is 5 k$$\Omega$$. The voltage gain of the transistor will be _________.


**Answer:** 750

<details><summary>Solution</summary>

$${R_B} = {{10 \times {{10}^{ - 3}}} \over {10 \times {{10}^{ - 6}}}}$$

$$ = {10^3}\,\Omega $$

$$\therefore$$ $${A_v} = \left( {{{\Delta {I_C}} \over {\Delta {I_B}}}} \right) \times \left( {{{{R_C}} \over {{R_B}}}} \right)$$

$$ = {{1.5 \times {{10}^{ - 3}}} \over {10 \times {{10}^{ - 6}}}} \times {{5 \times {{10}^3}} \over {1 \times {{10}^3}}}$$

$$ = {{1.5 \times 5} \over {10}} \times (1000)$$

$$ = 750$$

</details>

---

### Q118. (JEE MAIN 2021 · medium)

In the given figure, each diode has a forward bias resistance of 30$$\Omega$$ and infinite resistance in reverse bias. The current I_{1} will be :

![](https://app-content.cdn.examgoal.net/image/1kwoqyz1q/e2c0cac5-7acb-4be1-b723-ecbe65e92df7/09f880e0-5351-11ec-9cbb-695a838b20fb/file-1kwoqyz1r.png)

A. 3.75 A
B. 2.35 A
C. 2 A
D. 2.73 A

**Answer:** C

<details><summary>Solution</summary>

As per diagram,

Diode D_{1} & D_{2} are in forward bias i.e. R = 30$$\Omega$$ whereas diode D_{3} is in reverse bias i.e. R = infinite $$\Rightarrow$$ Equivalent circuit will be

Applying KVL starting from point A

![](https://app-content.cdn.examgoal.net/image/1kwor03km/b14fdb20-d893-4504-8980-c04b8ed8698d/29466b60-5351-11ec-9cbb-695a838b20fb/file-1kwor03kn.png)
$$ - \left( {{{{I_1}} \over 2}} \right) \times 30 - \left( {{{{I_1}} \over 2}} \right) \times 130 - {I_1} \times 20 + 200 = 0$$

$$\Rightarrow$$ $$-$$100 I_{1} + 200 = 0

I_{1} = 2

Option (c)

</details>

---

### Q119. (JEE MAIN 2021 · medium)

If V_{A} and V_{B} are the input voltages (either 5V or 0V) and V_{0} is the output voltage then the two gates represented in the following circuit (A) and (B) are :-

![](https://imagex.cdn.examgoal.net/1kujww9ff/056222c0-7f79-4eea-9d78-31f8a98aaaeb/db54f8b0-290f-11ec-b648-5143843e279d/file-1kujww9fg.jpg)

A. AND and OR Gate
B. OR and NOT Gate
C. NAND and NOR Gate
D. AND and NOT Gate

**Answer:** B

<details><summary>Solution</summary>

V_{A} = 5V $$\Rightarrow$$ A = 1

V_{A} = 0V $$\Rightarrow$$ A = 0

V_{B} = 5V $$\Rightarrow$$ B = 1

V_{B} = 0V $$\Rightarrow$$ B = 0

If A = B = 0, there is no potential anywhere here V_{0} = 0

If A = 1, B = 0, Diode D_{1} is forward biased, here V_{0} = 5V

If A = 0, B = 1, Diode D_{2} is forward biased hence V_{0} = 5V

If A = 1, B = 1, Both diodes are forward biased hence V_{0} = 5V

Truth table for I^{st}![](https://imagex.cdn.examgoal.net/1kujx16fg/2d2822ad-9632-49bd-b14c-0d778db964e0/640f69b0-2910-11ec-8ce1-838231141173/file-1kujx16fh.png)

$$\therefore$$ Given circuit is OR gate

For II^{nd} circuit

V_{B} = 5V, A = 1

V_{B} = 0V, A = 0

When A = 0, E - B junction is unbiased there is no current through it 

$$\therefore$$ V_{0} = 1

When A = 1, E-B junction is forward biased

V_{0} = 0

$$\therefore$$ Hence this circuit is NOT gate

</details>

---

### Q120. (JEE MAIN 2021 · easy)

Statement - I :

To get a steady dc output from the pulsating voltage received from a full wave rectifier we can connect a capacitor across the output parallel to the load R_{L}.

Statement - II :

To get a steady dc output from the pulsating voltage received from a full wave rectifier we can connect an inductor in series with R_{L}.

In the light of the above statements, choose the most appropriate answer from the options given below :

A. Statement I is true but Statement II is false
B. Statement I is false but Statement II is true
C. Both Statement I and Statement II are false
D. Both Statement I and Statement II are true

**Answer:** D

<details><summary>Solution</summary>

To convert pulsating dc into steady dc both of mentioned method are correct.

</details>

---

### Q121. (JEE MAIN 2021 · easy)

In the following logic circuit the sequence of the inputs A, B are (0, 0), (0, 1), (1, 0) and (1, 1). The output Y for this sequence will be :

![](https://imagex.cdn.examgoal.net/1ku4dfki7/05c4a65a-4fbc-4cb3-b530-29088d87d16d/fbf031f0-2083-11ec-b42c-25e6dbaf712c/file-1ku4dfki8.jpg)

A. 1, 0, 1, 0
B. 0, 1, 0, 1
C. 1, 1, 1, 0
D. 0, 0, 1, 1

**Answer:** C

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1ku8ej4x5/f7d73dd2-25c3-4cfc-b8f1-b636870c9fe5/6adcd990-22bb-11ec-92a0-35c33c2a328d/file-1ku8ej4x6.png)
$$Y = \overline {(A\,.\,B)\,.\,(A + B)} $$

$${\left. Y \right)_{(0,0)}} = 1$$

$${\left. Y \right)_{(0,1)}} = 1$$

$${\left. Y \right)_{(1,0)}} = 1$$

$${\left. Y \right)_{(1,1)}} = 0$$

Option (c) is correct.

</details>

---

### Q122. (JEE MAIN 2021 · easy)

Choose the correct waveform that can represent the voltage across R of the following circuit, assuming the diode is ideal one :

![](https://imagex.cdn.examgoal.net/1ku4dobtf/bf29f50a-0109-45f4-89d5-6ac80c0a66a9/ef825230-2084-11ec-b42c-25e6dbaf712c/file-1ku4dobtg.jpg)

A. ![](https://imagex.cdn.examgoal.net/1ku4dpptm/7f2613bf-d4cc-44f0-9c25-ac3f2ab0ca1c/1622ee90-2085-11ec-93e7-0be0a2bb5530/file-1ku4dpptn.jpg)
B. ![](https://imagex.cdn.examgoal.net/1ku4dpzs7/5fd02b5c-7aa5-4865-a644-f68a4f24b367/1dd4d770-2085-11ec-b42c-25e6dbaf712c/file-1ku4dpzs8.jpg)
C. ![](https://imagex.cdn.examgoal.net/1ku4dq8hy/46c9ce60-0c50-4176-b3da-4d36b64fd1a2/24905260-2085-11ec-b42c-25e6dbaf712c/file-1ku4dq8hz.jpg)
D. ![](https://imagex.cdn.examgoal.net/1ku4dqh40/2cc6d81e-f140-49f3-b58d-31965437dffc/2b378200-2085-11ec-b42c-25e6dbaf712c/file-1ku4dqh41.jpg)

**Answer:** D

<details><summary>Solution</summary>

When V_{i} > 3 volt, V_{R} > 0

Because diode will be in forward biased state

When V_{i} $$\le$$ 3 volt ; V_{R} = 0

Because diode will be in reverse biased state.

</details>

---

### Q123. (JEE MAIN 2021 · easy)

For a transistor $$\alpha$$ and $$\beta$$ are given as $$\alpha  = {{{I_C}} \over {{I_E}}}$$ and $$\beta  = {{{I_C}} \over {{I_B}}}$$. Then the correct relation between $$\alpha$$ and $$\beta$$ will be :

A. $$\alpha  = {{1 - \beta } \over \beta }$$
B. $$\beta  = {\alpha  \over {1 - \alpha }}$$
C. $$\alpha \beta  = 1$$
D. $$\alpha  = {\beta  \over {1 - \beta }}$$

**Answer:** B

<details><summary>Solution</summary>

$$\alpha  = {{{I_C}} \over {{I_E}}}$$, $$\beta  = {{{I_C}} \over {{I_B}}}$$; $${I_E} = {I_C} + {I_B}$$

$$\alpha  = {{{I_C}} \over {{I_C} + {I_B}}} = {{{I_C}/{I_B}} \over {{{{I_C}} \over {{I_B}}} + 1}} = {\beta  \over {\beta  + 1}}$$

$$1 + {1 \over \beta } = {1 \over \alpha }$$

$${1 \over \beta } = {{1 - \alpha } \over \alpha }$$

$$\beta  = {\alpha  \over {1 - \alpha }}$$

</details>

---

### Q124. (JEE MAIN 2021 · easy)

For a transistor in CE mode to be used as an amplifier, it must be operated in :

A. Both cut-off and Saturation
B. Saturation region only
C. Cut-off region only
D. The active region only

**Answer:** D

<details><summary>Solution</summary>

Active region of the CE transistor is linear region and is best suited for its use as an amplifier.

</details>

---

### Q125. (JEE MAIN 2021 · easy)

Four NOR gates are connected as shown in figure. The truth table for the given figure is :

![](https://imagex.cdn.examgoal.net/1ktemoh0y/26364101-7bb3-4af3-8b9b-904310312f51/c4cf8120-125b-11ec-a4fb-5347f21481c0/file-1ktemoh0z.jpeg)

A. ![](https://imagex.cdn.examgoal.net/1ktemucia/619fde69-28ce-44b1-9406-53b1f45378ba/682ccb20-125c-11ec-a4fb-5347f21481c0/file-1ktemucib.jpeg)
B. ![](https://imagex.cdn.examgoal.net/1ktemupg7/62c33c0d-df43-4a98-8ee7-b65c568e96af/722c2670-125c-11ec-a4fb-5347f21481c0/file-1ktemupg8.jpeg)
C. ![](https://imagex.cdn.examgoal.net/1ktemv9z2/9caefd86-2485-4cca-97ac-bda6f6882665/8206d5e0-125c-11ec-a4fb-5347f21481c0/file-1ktemv9z3.jpeg)
D. ![](https://imagex.cdn.examgoal.net/1ktemvl8x/f9ebae20-dfc2-4281-8151-0b6fd1b81349/8abc4c10-125c-11ec-a4fb-5347f21481c0/file-1ktemvl8y.jpeg)

**Answer:** D

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1ktjejl87/7baaa537-3d2f-4e39-9f86-6eb336be76e7/df396470-14fb-11ec-87b0-2f866bb7de71/file-1ktjejl88.jpeg) 

$$y = \overline {(\overline {A + \overline {A + B} } ) + (\overline {B + \overline {A + B} } )} $$

$$y = (A + \overline {A + B} ).(B + \overline {A + B} )$$

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-baqh{text-align:center;vertical-align:top}

  
    A
    B
    y
  

  
    0
    0
    1
  
  
    0
    1
    0
  
  
    1
    0
    0
  
  
    1
    1
    1

</details>

---

### Q126. (JEE MAIN 2021 · easy)

Identify the logic operation carried out by the given circuit :-

![](https://imagex.cdn.examgoal.net/1ktcewitz/59c81dc4-43b4-4a5f-bb92-411041ff6f5e/ca58d670-1123-11ec-9890-e1f55a1f69a0/file-1ktcewiu0.jpeg)

A. OR
B. AND
C. NOR
D. NAND

**Answer:** C

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1ktcexma8/54763c66-e500-4c9c-9eb1-e9402958adb4/e8d28100-1123-11ec-9890-e1f55a1f69a0/file-1ktcexma9.png)

</details>

---

### Q127. (JEE MAIN 2021 · easy)

Statement I : By doping silicon semiconductor with pentavalent material, the electrons density increases.

Statement II : The n-type semiconductor has net negative charge.

In the light of the above statements, choose the most appropriate answer from the options given below :

A. Statement - I is true but Statement - II is false.
B. Statement - I is false but Statement - II is true.
C. Both Statement I and Statement II are true.
D. Both Statement I and Statement II are false.

**Answer:** A

<details><summary>Solution</summary>

Pentavalent activities have excess free e^{$$-$$}, so e^{$$-$$} density increases but overall semiconductor is neutral.

</details>

---

### Q128. (JEE MAIN 2021 · easy)

Find the truth table for the function Y of A and B represented in the following figure.

![](https://imagex.cdn.examgoal.net/1ks44dti3/f9b87fee-6988-4b77-a80e-01f78621aa66/2a5986b0-f8c8-11eb-a1d4-495922108aa7/file-1ks44dti4.jpg)

A. ![](https://imagex.cdn.examgoal.net/1ks44g3dv/1fad2c74-9053-43bf-9b2c-c5bdd4b5434b/699a2730-f8c8-11eb-a1d4-495922108aa7/file-1ks44g3dw.jpg)
B. ![](https://imagex.cdn.examgoal.net/1ks44gufg/9c22bc16-49b2-4323-85ec-f837df283b74/7e7e34c0-f8c8-11eb-a1d4-495922108aa7/file-1ks44gufh.jpg)
C. ![](https://imagex.cdn.examgoal.net/1ks44gjnk/2f9754b5-2378-4feb-a19b-7650dff770fb/762b7800-f8c8-11eb-a1d4-495922108aa7/file-1ks44gjnl.jpg)
D. ![](https://imagex.cdn.examgoal.net/1ks44fr8o/49f4be5e-ff1b-420f-96a6-5e69c70e1cc7/60389280-f8c8-11eb-8274-7f1d731e697f/file-1ks44fr8p.jpg)

**Answer:** B

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1ks44jl0f/f20ba9b6-0f03-4d35-b26b-d58e25eff848/caa54af0-f8c8-11eb-8274-7f1d731e697f/file-1ks44jl0g.png)
Y = A . B + $$\overline B $$

![](https://imagex.cdn.examgoal.net/1ks44gufg/9c22bc16-49b2-4323-85ec-f837df283b74/7e7e34c0-f8c8-11eb-a1d4-495922108aa7/file-1ks44gufh.jpg)

</details>

---

### Q129. (JEE MAIN 2021 · easy)

Identify the logic operation carried out.

![](https://imagex.cdn.examgoal.net/1krw9wy1c/51ff7b4b-6ef3-43cc-819d-a03dd65bedd3/86ad4500-f477-11eb-b37c-fd45669cd0a9/file-1krw9wy1d.jpg)

A. OR
B. AND
C. NOR
D. NAND

**Answer:** B

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1krw9xyze/d7221403-ed6e-4236-91de-8e2299758607/a3377ba0-f477-11eb-b37c-fd45669cd0a9/file-1krw9xyzf.png)

</details>

---

### Q130. (JEE MAIN 2021 · medium)

Consider a situation in which reserve biased current of a particular P-N junction increases when it is exposed to a light of wavelength $$\le$$ 621 nm. During this process, enhancement in carrier concentration takes place due to generation of hole-electron pairs. The value of band gap is nearly.

A. 1 eV
B. 4 eV
C. 0.5 eV
D. 2 eV

**Answer:** D

<details><summary>Solution</summary>

Band gap = $${{hc} \over \lambda } = 2$$ eV

</details>

---

### Q131. (JEE MAIN 2021 · easy)

For the circuit shown below, calculate the value of I_{z} :

![](https://imagex.cdn.examgoal.net/1krq82d2v/fa7b3730-1ed6-492b-acb7-d02e79407c78/97300c70-f123-11eb-a221-f3b1f28d3393/file-1krq82d2w.jpg)

A. 25 mA
B. 0.1 A
C. 0.15 A
D. 0.05 A

**Answer:** A

<details><summary>Solution</summary>

Consider the given figure and draw the direction of current as follows

 ![](https://app-content.cdn.examgoal.net/image/1kypntrbg/7fdc2c1a-a0d8-4b92-8a96-ecbd85d86ac6/f4f93cc0-7b69-11ec-a48e-214c9e0044f4/file-1kypntrbh.png) 
Here, current I is flowing through resistance R_{s} and I_{1} is the current flowing through R = 2000 $$\Omega$$

$$\therefore$$ Current, $$I = {{{V_i} - {V_z}} \over {{R_s}}} \Rightarrow I = {{100 - 50} \over {1000}}$$

= 50 mA .... (i)

[$$\because$$ Resistance and Zener diode are in parallel, therefore voltages across them are same]

and current, $${I_1} = {{50} \over {2000}} = 25$$ mA .... (ii)

By using Kirchhoff's current law,

$$\because$$ I = I_{1} + I_{z}

$$\Rightarrow$$ I_{z} = I $$-$$ I_{1} ..... (iii)

From Eq. (i) and (ii) and, we get

$$\Rightarrow$$ I_{z} = (50 $$-$$ 25) mA

I_{z} = 25 mA

</details>

---

### Q132. (JEE MAIN 2021 · easy)

The correct relation between $$\alpha$$ (ratio of collector current to emitter current) and $$\beta$$ (ratio of collector current to base current) of a transistor is :

A. $$\beta  = {\alpha  \over {1 + \alpha }}$$
B. $$\alpha  = {\beta  \over {1 - \alpha }}$$
C. $$\alpha  = {\beta  \over {1 + \beta }}$$
D. $$\beta  = {1 \over {1 - \alpha }}$$

**Answer:** C

<details><summary>Solution</summary>

$$\alpha  = {{{I_C}} \over {{I_E}}}$$ & $$\beta  = {{{I_C}} \over {{I_B}}}$$ & $${I_E} = {I_B} + {I_C}$$

$$ \therefore $$ $${{{I_E}} \over {{I_C}}} = {{{I_B}} \over {{I_C}}} + {{{I_C}} \over {{I_C}}}$$

$$ \Rightarrow {1 \over \alpha } = {1 \over \beta } + 1 = {{1 + \beta } \over \beta }$$

$$ \Rightarrow \alpha  = {\beta  \over {1 + \beta }}$$

</details>

---

### Q133. (JEE MAIN 2021 · easy)

Which one of the following will be the output of the given circuit?

![](https://imagex.cdn.examgoal.net/1kmli6uan/77b0523e-5a83-460c-8db9-34c25d4c8f99/2edf5fe0-8b8e-11eb-8bc4-81bde7104d98/file-1kmli6uao.jpg)

A. XOR Gate
B. NOR Gate
C. NAND Gate
D. AND Gate

**Answer:** A

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1kpoku7wy/0ecef6a1-fb7a-44ee-a7b3-5ac62cb6c2f6/8b591e30-c8a3-11eb-9f04-35c9b3f3a871/file-1kpoku7wz.png)
$$y = \left( {\overline {A.B} } \right)\,.\,\left( {A + B} \right)$$

$$ = \left( {\overline A  + \overline B } \right)\,.\,\left( {A + B} \right)$$

$$ = \overline A \,A + \overline A \,B + A\,\overline B  + \overline B \,B$$

$$ = 0 + \overline A \,B + A\,\overline B  + 0$$

$$y = \overline A \,B + A\,\overline B $$

which is XOR gate

</details>

---

### Q134. (JEE MAIN 2021 · easy)

The output of the given combination gates represents :

![](https://imagex.cdn.examgoal.net/1kmk2tm6r/f7a5518c-7bc0-46a1-bca5-bd7a87d477c7/4d811e30-8ac5-11eb-a550-a93c57882a34/file-1kmk2tm6s.jpg)

A. AND Gate
B. NOR Gate
C. NAND Gate
D. XOR Gate

**Answer:** C

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1ko7gowv0/d79782f2-5221-4d6e-b1a4-fd68079081af/c8d3c9c0-ab6d-11eb-b998-914ca047e327/file-1ko7gowv1.jpg)

</details>

---

### Q135. (JEE MAIN 2021 · easy)

The following logic gate is equivalent to :

![](https://imagex.cdn.examgoal.net/1kmixzfgb/de828d27-9dd4-4777-ba79-a8818e0fbc76/98dc9cb0-8a25-11eb-91cf-1f26b16dd4dd/file-1kmixzfgc.jpg)

A. NOR Gate
B. NAND Gate
C. OR Gate
D. AND Gate

**Answer:** A

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1kqpx1jcn/8647ebaa-2d7f-4f15-971d-fcad62b27baf/446c4d60-dd2c-11eb-bda9-7338f45ef0d9/file-1kqpx1jco.jpg)

Output of first NAND gate with input A

$$\eqalign{
  &  = \overline {A.A}   \cr 
  &  = \overline A  + \overline A   \cr 
  &  = \overline A  \cr} $$

Similarly, Output of first NAND gate with input B

$$ = \overline B $$

 $$\eqalign{
  & {Y_1} = \overline {\overline A .\overline B }   \cr 
  &  = \overline {\overline A }  + \overline {\overline B }   \cr 
  &  = A + B \cr} $$

$$\eqalign{
  & Y = \overline {\left( {A + B} \right).\left( {A + B} \right)}   \cr 
  &  = \overline {\left( {A + B} \right)}  + \overline {\left( {A + B} \right)}   \cr 
  &  = \overline {\left( {A + B} \right)}  \cr} $$

So, given logic gates circuit is a NOR gate.

</details>

---

### Q136. (JEE MAIN 2021 · easy)

Draw the output signal Y in the given combination of gates.

![](https://imagex.cdn.examgoal.net/1kluwb2k0/11e8db0d-5a47-453c-8ebc-524dad11097e/3ac3ab00-7cec-11eb-8f7b-79760a5d8011/file-1kluwb2k1-320w.jpg)

A. ![](https://imagex.cdn.examgoal.net/1kluwdq0n/d978344b-5716-4768-8ca4-86d25743d890/8481d780-7cec-11eb-8f7b-79760a5d8011/file-1kluwdq0o-229w.jpg)
B. ![](https://imagex.cdn.examgoal.net/1kluwdyfk/8b766d7f-3d96-4b6d-b6d1-4095ce837937/8b01a900-7cec-11eb-8f7b-79760a5d8011/file-1kluwdyfl-228w.jpg)
C. ![](https://imagex.cdn.examgoal.net/1kluwe81o/14032535-95d5-4709-ac53-4272c553daa2/926ee7c0-7cec-11eb-8f7b-79760a5d8011/file-1kluwe81p-228w.jpg)
D. ![](https://imagex.cdn.examgoal.net/1kluwejca/6949f5ca-1ea7-461b-86f8-428027308e8c/9b287ca0-7cec-11eb-8f7b-79760a5d8011/file-1kluwejcb-227w.jpg)

**Answer:** A

<details><summary>Solution</summary>

Y = $$\overline {\overline A  + B} $$ = $$A.\overline B $$

A = 0 $$ \Rightarrow $$ Y = 0 for B = 0 or B = 1

A = 1 $$ \Rightarrow $$ Y = 0 for B = 1

A = 1 $$ \Rightarrow $$ Y = 1 for B = 0

Hence output is 1 only when input A = 1 and B = 0.

$$ \therefore $$ A is the correct output.

</details>

---

### Q137. (JEE MAIN 2021 · easy)

LED is constructed from Ga-As-P semiconducting material. The energy gap of this LED is 1.9 eV. Calculate the wavelength of light emitted and its colour.

[h = 6.63 $$\times$$ 10^{$$-$$34} Js and c = 3 $$\times$$ 10^{8} ms^{$$-$$1}]

A. 654 nm and orange colour
B. 654 nm and red colour
C. 1046 nm and red colour
D. 1046 nm and blue colour

**Answer:** B

<details><summary>Solution</summary>

We know that $$E = {{hc} \over \lambda }$$

$$\lambda  = {{hc} \over E} \Rightarrow {{1240(in\,eV)} \over {E(in\,eV)}}$$

$$\lambda  = {{1240} \over {1.9}}$$

= 652.63 nm $$ \approx $$ 654 nm

Wavelength of red light is 620 nm to 750 nm

</details>

---

### Q138. (JEE MAIN 2021 · easy)

For extrinsic semiconductors; when doping level is increased;

A. Fermi-level of both p-type and n-type semiconductors will go upward for T > T_{F}K and downward for T < T_{F}K, where T_{F} is Fermi temperature.
B. Fermi-level of p-type semiconductor will go upward and Fermi-level of n-type semiconductors will go downward
C. Fermi-level of p and n-type semiconductors will not be affected.
D. Fermi-level of p-type semiconductors will go downward and Fermi-level of n-type semiconductor will go upward.

**Answer:** D

<details><summary>Solution</summary>

In n-type semiconductor pentavalent impurity is added. Each pentavalent impurity donates a free electron. So the Fermi-level of n-type semiconductor will go upward.

And In p-type semiconductor trivalent impurity is added. Each trivalent impurity creates a hole in the valence band. So the Fermi-level of p-type semiconductor will go downward.

</details>

---

### Q139. (JEE MAIN 2021 · easy)

The truth table for the following logic circuit is :

![](https://imagex.cdn.examgoal.net/1klte16b4/06b97e16-7c9e-4062-ace1-c4d8d1bce600/fa991300-7c17-11eb-b0eb-7d97e0807144/file-1klte16b5-476w.jpg)

A. ![](https://imagex.cdn.examgoal.net/1klte2kz8/e6754dbc-179b-4383-8e03-9f43533c2fca/21bd3740-7c18-11eb-b0eb-7d97e0807144/file-1klte2kz9-178w.jpg)
B. ![](https://imagex.cdn.examgoal.net/1klte2d4l/352c578f-ae54-4a83-a54a-4a707f3738b3/1baca250-7c18-11eb-b0eb-7d97e0807144/file-1klte2d4m-171w.jpg)
C. ![](https://imagex.cdn.examgoal.net/1klte24gj/1c535d6b-4298-46d6-abd4-7b25c35f6de0/14fa7630-7c18-11eb-b0eb-7d97e0807144/file-1klte24gk-173w.jpg)
D. ![](https://imagex.cdn.examgoal.net/1klte1ufg/d5b16b60-7aa2-4b36-b170-df78d6672bcc/0d3af8c0-7c18-11eb-b0eb-7d97e0807144/file-1klte1ufh-173w.jpg)

**Answer:** D

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1kqymyuev/5e72b8bc-fd11-4fa2-9ac1-636324e507ab/ec182870-e1f7-11eb-ba03-c9e7f252a872/file-1kqymyuew.jpg)

If A = B = 0, then output y = 1

If A = B = 1, then output y = 1

</details>

---

### Q140. (JEE MAIN 2021 · easy)

A 5V battery is connected across the points X and Y. Assume D_{1} and D_{2} to be normal silicon diodes. Find the current supplied by the battery if the +ve terminal of the battery is connected to point X.

![](https://imagex.cdn.examgoal.net/1klse7fwy/dad4d452-ec97-4b05-9410-44208fcd9e07/e0396320-7b8b-11eb-a157-49f87e3afb79/file-1klse7fwz-266w.jpg)

A. $$ \sim $$ 0.5 A
B. $$ \sim $$ 1.5 A
C. $$ \sim $$ 0.43 A
D. $$ \sim $$ 0.86 A

**Answer:** C

<details><summary>Solution</summary>

Since silicon diode is used so 0.7 Volt is drop across it, only D_{1} will conduct. 

So current through cell,

I = $${{5 - 0.7} \over {10}}$$ = 0.43 A

</details>

---

### Q141. (JEE MAIN 2021 · easy)

![](https://app-content.cdn.examgoal.net/image/1la24z04z/8effccbe-e715-4931-85cc-a03971202dcd/cafd3c30-5c0c-11ed-ba42-e393118d4069/file-1la24z050.png)
The logic circuit shown above is equivalent to :

A. ![](https://app-content.cdn.examgoal.net/image/1la25206x/20ce4f4c-43d3-4b80-8a1b-e5bfbab9e607/1e755690-5c0d-11ed-b429-1bdcfc436fa3/file-1la25206y.png)
B. ![](https://app-content.cdn.examgoal.net/image/1la251niu/0cd7fa72-dfbf-49c2-8650-1e28af583dec/14abff60-5c0d-11ed-b429-1bdcfc436fa3/file-1la251niv.png)
C. ![](https://app-content.cdn.examgoal.net/image/1la252f1i/93a80580-f613-4da7-b5c8-eb1c87a057c4/29ede460-5c0d-11ed-b429-1bdcfc436fa3/file-1la252f1j.png)
D. ![](https://app-content.cdn.examgoal.net/image/1la2511af/0f251aa9-9628-4125-8f67-0bf6f4f4d7e0/037f2d70-5c0d-11ed-b429-1bdcfc436fa3/file-1la2511ag.png)

**Answer:** D

<details><summary>Solution</summary>

The logic circuit is given as
![](https://app-content.cdn.examgoal.net/image/1kxkjue3l/becc7ff2-e872-4c9f-ac41-c397d50ff5a2/3f6dbe00-64ce-11ec-abfa-758f9b3dbab0/file-1kxkjue3m.png)

By using De-morgan’s theorem,

$$C = \overline {A + \overline B }  = \overline A .\overline{\overline B}  = \overline A .B$$

This relation can be shown by the circuit drawn below

![](https://app-content.cdn.examgoal.net/image/1kxkjyvkn/d6c92868-3246-4a2d-8c26-cb61b4209643/bc29f670-64ce-11ec-abfa-758f9b3dbab0/file-1kxkjyvko.png)

</details>

---

### Q142. (JEE MAIN 2021 · medium)

Given below are two statements :

Statement I : PN junction diodes can be used to function as transistor, simply by connecting two diodes, back to back, which acts as the base terminal.

Statement II : In the study of transistor, the amplification factor $$\beta$$ indicates ratio of the collector current to the base current.

In the light of the above statements, choose the correct answer from the options given below.

A. Both Statement I and Statement II are false
B. Statement I is false but Statement II is true
C. Both Statement I and Statement II are true
D. Statement I is true but Statement II is false

**Answer:** B

<details><summary>Solution</summary>

**S-1 :**

Statement 1 is false because in case of two discrete back to back connected diodes, there are four doped regions instead of three and there is nothing that resembles a thin base region between an emitter and a collector.

**S-2 :**

Statement-2 is true, as we know that, amplification factor ($$\beta$$) is the ratio of collector current to base current.

$$\beta  = {{{I_C}} \over {{I_B}}}$$

</details>

---

### Q143. (JEE MAIN 2021 · easy)

Zener breakdown occurs in a p $$-$$ n junction having p and n both :

A. heavily doped and have wide depletion layer.
B. lightly doped and have narrow depletion layer.
C. heavily doped and have narrow depletion layer.
D. lightly doped and have wide depletion layer.

**Answer:** C

<details><summary>Solution</summary>

The zener breakdown occurs in the heavily doped p-n junction diode. Heavily doped p-n junction diodes have narrow depletion region.

</details>

---

### Q144. (JEE MAIN 2021 · easy)

If an emitter current is changed by 4 mA, the collector current changes by 3.5 mA. The value of $$\beta$$ will be :

A. 0.875
B. 0.5
C. 3.5
D. 7

**Answer:** D

<details><summary>Solution</summary>

Given, emitter current, I_{E} = 4 mA

Collector current, I_{C} = 3.5 mA

Current gain in common base amplifier,

$$\alpha  = {{{I_C}} \over {{I_E}}}$$

$$ \Rightarrow \alpha  = {{3.5} \over 4} = {7 \over 8}$$

Also, current gain in common emitter amplifier, 

$$\beta  = {\alpha  \over {1 - \alpha }}$$

$$ \Rightarrow \beta  = {{7/8} \over {1 - 7/8}}$$

$$\beta  = 7$$

</details>

---

### Q145. (JEE MAIN 2021 · easy)

A zener diode of power rating 2W is to be used as a voltage regulator. If the zener diode has a breakdown of 10 V and it has to regulate voltage fluctuated between 6 V and 14 V, the value of R_{s} for safe operation should be ___________ $$\Omega$$.

![](https://imagex.cdn.examgoal.net/1ktqsvjv2/1cb1665b-03f9-4386-b1a7-3f58d4a982d3/683bc6e0-190d-11ec-9e1c-4f8f7e7dad5b/file-1ktqsvjv3.jpeg)


**Answer:** 20

<details><summary>Solution</summary>

When unregulated voltage is 14 V voltage across zener diode must be 10 V. So potential difference across resistor $$\Delta$$V_{Rs} = 4V

and P_{zener} = 2W

VI = 2

I = $${2 \over {10}}$$ = 0.2 A

$$\Delta$$V_{Rs} = I R_{s}

4 $$\times$$ 0.2 R_{s} $$\Rightarrow$$ R_{s} = $${40 \over {2}}$$ = 20$$\Omega$$

</details>

---

### Q146. (JEE MAIN 2021 · medium)

A circuit is arranged as shown in figure. The output voltage V_{0} is equal to ................... V.

![](https://imagex.cdn.examgoal.net/1ktp29ldm/d3b979da-2a97-4672-a799-1680ede3d19a/8f987da0-1818-11ec-872b-bb20e4927270/file-1ktp29ldn.jpeg)


**Answer:** 5

<details><summary>Solution</summary>

As diodes D_{1} and D_{2} are in forward bias, so they acted as negligible resistances 

$$\Rightarrow$$ Input voltage become zero

![](https://imagex.cdn.examgoal.net/1ktp2arcy/b8172bb5-c9e3-4e5c-8951-fde550813fb7/b0067e20-1818-11ec-872b-bb20e4927270/file-1ktp2arcz.png)
$$\Rightarrow$$ Input current is zero

$$\Rightarrow$$ Output current is zero

$$\Rightarrow$$ V_{0} = 5 volt

</details>

---

### Q147. (JEE MAIN 2021 · medium)

For the given circuit, the power across Zener diode is .............. mW.

![](https://imagex.cdn.examgoal.net/1ktemyqjf/9dad1f2b-3589-482d-9a67-d699d909c743/e2402ab0-125c-11ec-a4fb-5347f21481c0/file-1ktemyqjg.jpeg)


**Answer:** 120

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1ktkzfbis/715e9be0-b51e-419f-8a3a-933af9420363/50d9fd40-15da-11ec-9f9f-77d6d4b83b50/file-1ktkzfbit.jpeg) 

$$i = {{10V} \over {5k\Omega }}$$ = 2mA

$$I = {{14V} \over {1k\Omega }}$$ = 14 mA

$$\therefore$$ I_{z} = 12 mA

$$\therefore$$ P = I_{z}V_{z} = 120 mW

</details>

---

### Q148. (JEE MAIN 2021 · easy)

A transistor is connected in common emitter circuit configuration, the collector supply voltage is 10 V and the voltage drop across a resistor of 1000 $$\Omega$$ in the collector circuit is 0.6 V. If the current gain factor ($$\beta$$) is 24, then the base current is _____________ $$\mu$$A. (Round off to the Nearest Integer)


**Answer:** 25

<details><summary>Solution</summary>

$$\beta  = {{{I_C}} \over {{I_B}}} = 24;$$

R_{C} = 1000

$$\Delta$$V = 0.6

$${I_C} = {{0.6} \over {1000}}$$

I_{C} = 6 $$\times$$ 10^{$$-$$4}

$${I_B} = {{{I_C}} \over \beta } = {{6 \times {{10}^{ - 4}}} \over {24}} = 25\mu A$$

</details>

---

### Q149. (JEE MAIN 2021 · easy)

In a semiconductor, the number density of intrinsic charge carries at 27$$^\circ$$C is 1.5 $$\times$$ 10^{16}/m^{3}. If the semiconductor is doped with impurity atom, the hole density increases to 4.5 $$\times$$ 10^{22}/m^{3}. The electron density in the doped semiconductor is ___________ $$\times$$ 10^{9}/m^{3}.


**Answer:** 5

<details><summary>Solution</summary>

$${n_e}{n_h} = {n_i}^2$$

$${n_e} = {{{n_i}^2} \over {{n_h}}} = {{{{(1.5 \times {{10}^{16}})}^2}} \over {4.5 \times {{10}^{22}}}}$$

$$ = {{1.5 \times 1.5 \times {{10}^{32}}} \over {4.5 \times {{10}^{22}}}}$$

$$ = 5 \times {10^9}$$/m^{3}

</details>

---

### Q150. (JEE MAIN 2021 · medium)

In a given circuit diagram, a 5 V zener diode along with a series resistance is connected across a 50 V power supply. The minimum value of the resistance required, if the maximum zener current is 90 mA will be __________ $$\Omega$$.

![](https://imagex.cdn.examgoal.net/1krtmrhgn/04dc0d0a-c7d8-431a-a513-b63a6a2097a6/6b8ee370-f303-11eb-ab21-edd50e6a6cff/file-1krtmrhgo.jpg)


**Answer:** 500

<details><summary>Solution</summary>

$$I = {{50 - {V_z}} \over R} = {5 \over {{R_L}}} + 90 \times {10^{ - 3}}$$

![](https://imagex.cdn.examgoal.net/1krtmy1mv/3213c7a9-5642-4ed5-bc0d-a1a90184b4eb/21fefd70-f304-11eb-ab21-edd50e6a6cff/file-1krtmy1mw.png)
For R_{L} $$\to$$ $$\infty$$

R = 500$$\Omega$$

</details>

---

### Q151. (JEE MAIN 2021 · easy)

A zener diode having zener voltage 8 V and power dissipation rating of 0.5 W is connected across a potential divider arranged with maximum potential drop across zener diode is as shown in the diagram. The value of protective resistance R_{p} is .................... $$\Omega$$.

![](https://imagex.cdn.examgoal.net/1krsa15j4/3fea92eb-32dc-41f5-bc7e-976860efdce5/d91aeb10-f244-11eb-b943-03b9b3fb9629/file-1krsa15j5.jpg)


**Answer:** 192

<details><summary>Solution</summary>

P = Vi

0.5 = 8i

i = $${1 \over {16}}$$A

E = 20 = 8 + i R_{p}

R_{p} = 12 $$\times$$ 16 = 192$$\Omega$$

</details>

---

### Q152. (JEE MAIN 2021 · medium)

For the forward biased diode characteristics shown in the figure, the dynamic resistance at I_{D} = 3 mA will be __________ $$\Omega$$.

![](https://imagex.cdn.examgoal.net/1krs9x8y2/fc6a778c-8db7-4c3a-b82e-3747c37b69b9/6c818ea0-f244-11eb-b943-03b9b3fb9629/file-1krs9x8y3.jpg)


**Answer:** 25

<details><summary>Solution</summary>

$${R_d} = {{dV} \over {di}} = {1 \over {{{di} \over {dv}}}} = {1 \over {{{5 - 1 \times {{10}^{ - 3}}} \over {0.75 - 0.65}}}}$$

$$ = {{100} \over 4} = 25\Omega $$

</details>

---

### Q153. (JEE MAIN 2021 · easy)

The typical output characteristics curve for a transistor working in the common-emitter configuration is shown in the figure.

![](https://imagex.cdn.examgoal.net/1kmnl3vnh/7dfe7201-fede-4015-8b74-ae0cba7eea1d/292e0ad0-8cb3-11eb-bb7d-75e16383db04/file-1kmnl3vni.jpg)
The estimated current gain from the figure is __________.


**Answer:** 200

<details><summary>Solution</summary>

For common emitter configuration

$$\beta $$ = $${{\Delta {I_C}} \over {\Delta {I_B}}} = {{\left( {4 - 2} \right)\,mA} \over {\left( {20 - 10} \right)\,\mu A}}$$

= $${2 \over {10}} \times {{{{10}^{ - 3}}} \over {{{10}^{ - 6}}}}$$ = 200

</details>

---

### Q154. (JEE MAIN 2021 · medium)

An npn transistor operates as a common emitter amplifier with a power gain of 10^{6}. The input circuit resistance is 100$$\Omega$$ and the output load resistance is 10 K$$\Omega$$. The common emitter current gain '$$\beta$$' will be ________. (Round off to the Nearest Integer).


**Answer:** 100

<details><summary>Solution</summary>

Power gain = 10^{6}

Input resistance = 100$$\Omega$$

Output load resistance = 10K$$\Omega$$

Power gain = $${\beta^2} \times {{{r_{out}}} \over {{R_{in}}}}$$

$$ \Rightarrow $$ $${10^6} = {\beta ^2} \times {{10 \times {{10}^3}} \over {100}}$$

$$ \Rightarrow $$ $$\beta$$^{2} = 10^{4}

$$ \Rightarrow $$ $$\beta$$ = 100

</details>

---

### Q155. (JEE MAIN 2021 · medium)

The value of power dissipated across the zener diode (V_{z} = 15V) connected in the circuit as shown in the figure is x $$\times$$ 10^{$$-$$1} watt.

![](https://imagex.cdn.examgoal.net/1kmilrn9f/076d1327-5861-46c2-a172-635d381d1178/d2deed30-89f5-11eb-9c26-d9a423ffb060/file-1kmilrn9g.jpg)
The value of x, to the nearest integer, is __________.


**Answer:** 5

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1kpcltuw4/0040f90e-36b4-426d-ad37-a1b6f278dd59/029fa640-c20e-11eb-afb1-cd99dd31b562/file-1kpcltuw5.jpg)

$$i = {7 \over {35}} = {1 \over 5}A$$

$${i_1} = {{15} \over {90}} = {1 \over 6}A$$

$${i_2} = i - {i_1}$$

$${i_2} = {1 \over 5} - {1 \over 6}$$

$${i_2} = {1 \over {30}}A$$

Power across diode; P = V_{2} i_{2}

$$P = 15 \times {1 \over {30}}$$

P = 0.5 W

$$ \therefore $$ P = 5 $$\times$$ 10^{$$-$$1} W

</details>

---

### Q156. (JEE MAIN 2021 · easy)

In the logic circuit shown in the figure, if input A and B are 0 to 1 respectively, the output at Y would be 'x'.

The value of x is ____________.

![](https://imagex.cdn.examgoal.net/1kmilvw8i/49020dfc-ff39-47ca-a290-d9acda0a742d/490a3d20-89f6-11eb-9c26-d9a423ffb060/file-1kmilvw8j.jpg)


**Answer:** 0

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1kpjw91ka/a5db3144-ad72-469c-9adb-23826b75b088/40c068a0-c610-11eb-9c2a-734d8c33a79d/file-1kpjw91kb.png)

</details>

---

### Q157. (JEE MAIN 2021 · medium)

The zener diode has a V_{z} = 30V. The current passing through the diode for the following circuit is ________ mA.

![](https://imagex.cdn.examgoal.net/1kluwkj3n/a4749439-aec3-44ce-b95c-9e81d6166b79/41d3e030-7ced-11eb-8f7b-79760a5d8011/file-1kluwkj3o-363w.jpg)


**Answer:** 9

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1klwimaqa/d4e98445-37ff-4ce6-9438-c7ed1ef64b35/44788230-7dd0-11eb-8899-2d60151feb7a/file-1klwimaqb-445w.png)

$$I = {{90 - 30} \over 4} = 15mA$$

$${I_1} = {{30} \over {5K\Omega }} = 6mA$$

$${I_2} = 15mA - 6mA = 9mA$$

</details>

---

### Q158. (JEE MAIN 2021 · medium)

The circuit contains two diodes each with a forward resistance of 50$$\Omega$$ and with infinite reverse resistance. If the battery voltage is 6V, the current through the 120$$\Omega$$ resistance is ____________ mA.

![](https://imagex.cdn.examgoal.net/1kltqrcez/1a25c6a6-2e36-4f87-9e2e-8e2527119bdd/bfe736b0-7c49-11eb-98b4-b931446ae6e4/file-1kltqrcf0-256w.jpg)


**Answer:** 20

<details><summary>Solution</summary>

Given, forward resistance, R_{1} = 50 $$\Omega$$

Reverse resistance, R_{2} = infinity

Battery voltage = 6V

According to circuit diagram,

 ![](https://app-content.cdn.examgoal.net/image/1ky4hdnx6/5c41556c-07f0-4836-af96-a96fb496fdd1/48fdaba0-6fc4-11ec-8887-d75613c1bf3a/file-1ky4hdnx7.png) 

In this case, diode D_{1} is forward biased, whereas diode D_{2} is reverse biased.

So, D_{2} will act as open circuit.

$$6 - 50I - 130I - 120I = 0$$

$$ \Rightarrow 6 = 300I$$

$$ \Rightarrow I = {6 \over {300}} = {1 \over {50}}$$

$$ = {2 \over {100}} = 0.02$$ A = 20 mA

Hence, current through 120 $$\Omega$$ = 20 mA

</details>

---

### Q159. (JEE MAIN 2021 · easy)

In connection with the circuit drawn below, the value of current flowing through 2 k$$\Omega$$ resistor is _________ $$\times$$ 10^{$$-$$4} A.

![](https://app-content.cdn.examgoal.net/image/1l9fo1qay/b3f69798-8cd4-435a-9b0e-39806920f681/5d565ca0-4fb1-11ed-88d9-abb495ae8a3e/file-1l9fo1qaz.png)


**Answer:** 25

<details><summary>Solution</summary>

Given, resistance, R = 2 k$$\Omega$$ = 2 $$\times$$ 10^{3} $$\Omega$$

In Zener breakdown,

$$i = {V \over R} = {5 \over {2 \times {{10}^3}}} = 2.5 \times {10^{ - 3}}$$

$$\because$$ $$x \times {10^{ - 4}} = 25 \times {10^{ - 4}}$$

$$\therefore$$ x = 25

</details>

---

### Q160. (JEE MAIN 2020 · easy)

Identify the correct output signal Y in the given combination of gates (as shown) for the given
inputs A and B.
![](https://imagex.cdn.examgoal.net/jgy2xukfro6530/6ed89347-a19e-46ad-9a8c-e4bfcc52ae6f/c26a97c0-045c-11eb-8293-3b6cc591631c/file-jgy2xukfro6531-420w.png)

A. ![](https://imagex.cdn.examgoal.net/jgy2xukfro6rcn/68295ea2-92c0-41b2-b355-d8c50be822ba/d39e2070-045c-11eb-8293-3b6cc591631c/file-jgy2xukfro6rco-423w.png)
B. ![](https://imagex.cdn.examgoal.net/jgy2xukfro7a3y/2d5aa577-de4f-402c-b030-a6c559402db6/e21bb0e0-045c-11eb-8293-3b6cc591631c/file-jgy2xukfro7a3z-421w.png)
C. ![](https://imagex.cdn.examgoal.net/jgy2xukfro7s3o/0bc45b29-b01f-41d0-8e10-909ffa763eab/f001bc40-045c-11eb-8293-3b6cc591631c/file-jgy2xukfro7s3p-422w.png)
D. ![](https://imagex.cdn.examgoal.net/jgy2xukfromojp/aa349774-3965-4ad4-a8e0-4d905817f060/8e65df50-045e-11eb-8293-3b6cc591631c/file-jgy2xukfromojq-320w.png)

**Answer:** D

<details><summary>Solution</summary>

y = $$\overline {\overline A .\overline B } $$ = $$\overline{\overline A} $$ + $$\overline{\overline B} $$ = A + B
![](https://imagex.cdn.examgoal.net/jgy2xukgsvt1td/d850b02c-ff0a-4aa9-97a3-00ef37bd380e/9f6f4e10-18d3-11eb-8293-3b6cc591631c/file-jgy2xukgsvt1te-320w.png)

</details>

---

### Q161. (JEE MAIN 2020 · medium)

Two Zener diodes (A and B) having breakdown
voltages of 6 V and 4 V respectively, are
connected as shown in the circuit below. The
output voltage V_{0} variation with input voltage
linearly increasing with time, is given by :

(V_{input} = 0 V at t = 0)

(figures are qualitative)
![](https://imagex.cdn.examgoal.net/jgy2xukfl2mfj8/2bf5cf97-de75-44b6-b236-404cb10532cc/cab29e40-00bb-11eb-8293-3b6cc591631c/file-jgy2xukfl2mfj9-320w.png)

A. ![](https://imagex.cdn.examgoal.net/jgy2xukfl2ofan/78daed5c-814b-466a-b6ee-f4ee60c4d89f/0221bff0-00bc-11eb-8293-3b6cc591631c/file-jgy2xukfl2ofao-391w.png)
B. ![](https://imagex.cdn.examgoal.net/jgy2xukfl2p4h3/8ddde527-ede1-4436-9467-332828d20b42/1594ff70-00bc-11eb-8293-3b6cc591631c/file-jgy2xukfl2p4h4-388w.png)
C. ![](https://imagex.cdn.examgoal.net/jgy2xukfl2pspi/b560cb4a-eb62-44ac-ab84-bd7643dd191f/284d5360-00bc-11eb-8293-3b6cc591631c/file-jgy2xukfl2pspj-383w.png)
D. ![](https://imagex.cdn.examgoal.net/jgy2xukfl2qkh7/daa6662d-ec2b-4636-b1c5-1c1ddad600d1/3dc0cfb0-00bc-11eb-8293-3b6cc591631c/file-jgy2xukfl2qkh8-385w.png)

**Answer:** D

<details><summary>Solution</summary>

Till input voltage reaches 4V, both diode will stay deactvated so output voltage will be same as input voltage.

When input voltage reach 4V, then 4V diode will get activated and it will transfer only 4V to the output but as a rasistance is present in series with the 4V diode so some voltage drop will happen across the resistor. So output 
voltage(V_{o}) will be = 4V + voltage drop.

When input voltage reach 6V, then 6V diode will get activated and it will transfer only 6V to the output no matter how much input voltage become.

</details>

---

### Q162. (JEE MAIN 2020 · easy)

With increasing biasing voltage of a photodiode,
the photocurrent magnitude :

A. Increases initially and after attaining
certain value, it decreases
B. Increases linearly
C. Increases initially and saturates finally
D. Remains constant

**Answer:** C

<details><summary>Solution</summary>

In photodiode, photocurrent increases with
increasing biasing voltage and then becomes
saturated.

</details>

---

### Q163. (JEE MAIN 2020 · easy)

Identify the operation performed by the circuit given below :
![](https://imagex.cdn.examgoal.net/jgy2xukfaw7eqk/b10c7ef1-bebd-4094-ab73-cce434dcee2d/dbad29c0-fb22-11ea-8293-3b6cc591631c/file-jgy2xukfaw7eql-320w.png)

A. AND
B. NAND
C. OR
D. NOT

**Answer:** A

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1kjprdroc/375113aa-e388-420f-aee5-8d8809bec83c/9e2309c0-5280-11eb-8377-4f42138ea396/file-1kjprdrod-320w.png)

Z = $$\overline {\overline A  + \overline B  + \overline C } $$ = $$\overline {\overline A } .\overline {\overline B } .\overline {\overline C } $$ = A.B.C = AND Gate

</details>

---

### Q164. (JEE MAIN 2020 · medium)

Take the breakdown voltage of the 
zener diode used in the given circuit as 6V. 
For the input voltage shown in figure below, 
the time variation of the output voltage is: 
(Graphs drawn are schematic and not to scale)
![](https://imagex.cdn.examgoal.net/jgy2xukety3k70/fbd50bf8-9989-4022-ad8e-05984749e22e/efdf93c0-f1d0-11ea-8293-3b6cc591631c/file-jgy2xukety3k71-360w.jpg)

A. ![](https://imagex.cdn.examgoal.net/jgy2xuketxxtv0/fc839b09-ba0d-4875-b42e-55508d512f6a/507c5ac0-f1d0-11ea-8293-3b6cc591631c/file-jgy2xuketxxtv1-219w.jpg)
B. ![](https://imagex.cdn.examgoal.net/jgy2xuketxyp03/a2e77977-572a-43a7-aa66-a08a51ee250e/688aa630-f1d0-11ea-8293-3b6cc591631c/file-jgy2xuketxyp04-219w.jpg)
C. ![](https://imagex.cdn.examgoal.net/jgy2xukety0qbo/890f2b0e-838e-4001-891e-b70b75974610/a12e7750-f1d0-11ea-8293-3b6cc591631c/file-jgy2xukety0qbp-217w.jpg)
D. ![](https://imagex.cdn.examgoal.net/jgy2xukety1dj8/2ffce270-5c9a-4ceb-99f2-1670ed621bdc/b31c4f50-f1d0-11ea-8293-3b6cc591631c/file-jgy2xukety1dj9-221w.jpg)

**Answer:** C

<details><summary>Solution</summary>

As there are two Zener diodes in reverse polarity so if one is in forward bias the other will be in reverse bias
and above 6V the reverse bias will too be in conduction mode. Therefore when voltage is more than 6V the
output will be constant. And when it is less than 6V it will follow the input voltage so correct answer is (C).

</details>

---

### Q165. (JEE MAIN 2020 · medium)

Which of the following will NOT be observed when a multimeter (operating in resistance measuring
mode) probes connected across a component, are just reversed?

A. Multimeter shows NO deflection in both cases i.e. before and after reversing the probes if the
chosen component is metal wire.
B. Multimeter shows a deflection, accompanied by a splash of light out of connected component in one direction and NO deflection on reversing the probes if the chosen component is LED.
C. Multimeter shows an equal deflection in both cases i.e. before and after reversing the probes if
the chosen component is resistor.
D. Multimeter shows NO deflection in both cases i.e. before and after reversing the probes if the
chosen component is capacitor.

**Answer:** D

<details><summary>Solution</summary>

(1) Multimeter shows deflection when it connects with capacitor.

(2) If we assume that LED has negligible resistance then multimeter shows no deflection for the forward bias but when it connects in reverse direction, it break down occurs so splash of light out.

(3) The resistance of metal wire may be taken zero, so no deflection in multimeter.

(4) No matter, how we connect the resistance across multimeter. It shows same deflection.

</details>

---

### Q166. (JEE MAIN 2020 · easy)

If a semiconductor photodiode can detect a photon with a maximum wavelength of 400 nm, then
its band gap energy is :

Planck’s constant h = 6.63 $$ \times $$ 10^{–34} J.s. Speed of light c = 3 $$ \times $$ 10^{8}
 m/s

A. 1.5 eV
B. 2.0 eV
C. 3.1 eV
D. 1.1 eV

**Answer:** C

<details><summary>Solution</summary>

$$E = {{hc} \over \lambda }$$

= $${{6.63 \times {{10}^{ - 34}} \times 3 \times {{10}^8}} \over {400 \times {{10}^{ - 9}}}}$$

= $${{1240} \over {400}}$$ eV

= 3.1 eV

</details>

---

### Q167. (JEE MAIN 2020 · easy)

When a diode is forward biased, it has a
voltage drop of 0.5 V. The safe limit of current
through the diode is 10 mA. If a battery of emf
1.5 V is used in the circuit, the value of
minimum resistance to be connected in series
with the diode so that the current does not
exceed the safe limit is

A. 50 $$\Omega $$
B. 200 $$\Omega $$
C. 300 $$\Omega $$
D. 100 $$\Omega $$

**Answer:** D

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1kir0tbud/66c833cc-f5e4-4718-9238-699f6e906fb0/12492650-3f66-11eb-9d37-c12600f3cc12/file-1kir0tbue-292w.png)

1.5 – 0.5 – R $$ \times $$ 10^{–2}
 = 0

$$ \Rightarrow $$ R = 100 $$\Omega $$

</details>

---

### Q168. (JEE MAIN 2020 · easy)

In the following digital circuit, what will be the
output at ‘Z’, when the 
input (A, B) are (1, 0),
(0, 0), (1, 1,), (0, 1)
![](https://imagex.cdn.examgoal.net/jgy2xukexxwh2b/ff3d1aed-d31f-4709-b7f6-d0f118ef9a4b/4d638b30-f403-11ea-8293-3b6cc591631c/file-jgy2xukexxwh2c-320w.png)

A. 1, 1, 0, 1
B. 0, 1, 0, 0
C. 1, 0, 1, 1
D. 0, 0, 1, 0

**Answer:** D

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1ki8zr08s/0d2df324-e458-4e97-b82e-f52779a06228/cce39ad0-357b-11eb-ac50-f785aa756d21/file-1ki8zr08t-320w.png)
![](https://imagex.cdn.examgoal.net/1ki8zrpjx/ffbe0b73-7d2a-4f0b-8f07-0a137448aeda/e0707cd0-357b-11eb-ac50-f785aa756d21/file-1ki8zrpjy-500w.png)

</details>

---

### Q169. (JEE MAIN 2020 · easy)

The current i in the network is :
![](https://imagex.cdn.examgoal.net/7k9k2k5l1v2ej/de685dc8-339a-40af-b790-76dbb0ec2abe/a7eb3bb0-3abe-11ea-92dd-4b9c3519996f/file-7k9k2k5l1v2ek-243w.jpg)

A. 0.6 A
B. 0.3 A
C. 0 A
D. 0.2 A

**Answer:** B

<details><summary>Solution</summary>

Both the diodes are reverse biased.
![](https://imagex.cdn.examgoal.net/7kd4dk5sg28cc/fbdb6d53-da4b-43d4-9ec6-e1ba120e4e84/ab864fc0-3ecf-11ea-b62d-51ccc5d4afb6/file-7kd4dk5sg28cd-357w.jpg)

i = $${9 \over {5 + 10 + 5 + 10}}$$ = $${9 \over {30}}$$ A

</details>

---

### Q170. (JEE MAIN 2020 · medium)

Two identical capacitors A and B, charged to
the same potential 5V are connected in two
different circuits as shown below at time t = 0.
If the charge on capacitors A and B at time
t = CR is Q_{A} and Q_{B} respectively, then (Here
e is the base of natural logarithm)
![](https://imagex.cdn.examgoal.net/7k9k2k5l9p7pi/59b6c688-a693-4734-bc16-4dcb71e3a68e/4e321570-3add-11ea-92dd-4b9c3519996f/file-7k9k2k5l9p7pj-470w.jpg)

A. Q_{A} = $${{CV} \over e}$$, Q_{B} = $${{VC} \over 2}$$
B. Q_{A} = $${{CV} \over 2}$$, Q_{B} = $${{VC} \over e}$$
C. Q_{A} = VC, Q_{B} = $${{VC} \over e}$$
D. Q_{A} = VC, Q_{B} = CV

**Answer:** C

<details><summary>Solution</summary>

In case I diode is reverse biased

Q_{A} = CV

In case II, current will flow as diode is forward
biased.

Q_{A} = $${{CV} \over e}$$

</details>

---

### Q171. (JEE MAIN 2020 · easy)

In the given circuit, value of Y is :
![](https://imagex.cdn.examgoal.net/7k9k2k5hhxu01/2b6f8d00-649c-4b3e-8810-e63f6843c05e/6452f910-38ca-11ea-92dd-4b9c3519996f/file-7k9k2k5hhxu02-375w.jpg)

A. toggles between 0 and 1
B. 1
C. will not execute
D. 0

**Answer:** D

<details><summary>Solution</summary>

Y = $$\overline {\overline {AB} .A} $$

= $$\overline {\overline {AB} }  + \overline A $$

= 0 + 0

= 0

</details>

---

### Q172. (JEE MAIN 2020 · easy)

Boolean relation at the output stage-Y for the
following circuit is :
![](https://imagex.cdn.examgoal.net/7k9k2k5gxuo4j/f3c34da8-68b8-41db-9451-3e5e6c6effdc/d5c67f30-387b-11ea-92dd-4b9c3519996f/file-7k9k2k5gxuo4k-320w.jpg)

A. A.B
B. $$\overline A  + \overline B $$
C. $$\overline A .\overline B $$
D. A + B

**Answer:** C

<details><summary>Solution</summary>

Truth table for the given circuit

![](https://imagex.cdn.examgoal.net/7kd4dk6pfisov/3d96d1dd-b6aa-4936-a9b1-2116b9f5ebd9/6c7da4f0-50f3-11ea-b62d-51ccc5d4afb6/file-7kd4dk6pfisow-160w.png)

It is truth table of $$\overline {A + B} $$

$$\overline {A + B} $$ = $$\overline A .\overline B $$

</details>

---

### Q173. (JEE MAIN 2020 · easy)

In the figure, potential difference between A and B is :
![](https://imagex.cdn.examgoal.net/7k9k2k5f5fk6t/c048a540-d238-4094-8c89-3a2241139901/e954e250-377f-11ea-92dd-4b9c3519996f/file-7k9k2k5f5fk6u-373w.jpg)

A. 10 V
B. 5 V
C. zero
D. 15 V

**Answer:** A

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/7kd4dk6kivdib/00a22838-fe48-4247-8b4a-b9707c0b0284/9a6c1730-4e40-11ea-b62d-51ccc5d4afb6/file-7kd4dk6kivdic-454w.jpg)

Here the diode is in forward bias. So we
replace it by a connecting wire.

V_{A} - V_{B} = $${I \over 2} \times 10$$

= $${{30} \over {15 \times 2}} \times 10$$ = 10 V

</details>

---

### Q174. (JEE MAIN 2020 · medium)

Which of the following gives a reversible operation?

A. ![](https://imagex.cdn.examgoal.net/7k9k2k5dmrlc6/34599ddb-ef93-43b5-a571-83c3413258a5/21d35660-36aa-11ea-92dd-4b9c3519996f/file-7k9k2k5dmrlc7-182w.jpg)
B. ![](https://imagex.cdn.examgoal.net/7k9k2k5dms7hv/ea6e1a3a-4d21-4a1f-b47c-2012f77e1717/32f15b40-36aa-11ea-92dd-4b9c3519996f/file-7k9k2k5dms7hw-179w.jpg)
C. ![](https://imagex.cdn.examgoal.net/7k9k2k5dmsz08/3c12f2c8-b123-4f06-963e-e4ac5d01b908/48316b80-36aa-11ea-92dd-4b9c3519996f/file-7k9k2k5dmsz09-165w.jpg)
D. ![](https://imagex.cdn.examgoal.net/7k9k2k5dmtdux/7072e020-3b79-4e06-92d5-1161d0eaa521/53aa9590-36aa-11ea-92dd-4b9c3519996f/file-7k9k2k5dmtduy-165w.jpg)

**Answer:** B

<details><summary>Solution</summary>

NOT gate is reversible gate because the input
signal can be recovered. Here It will behave as a NOT gate. Hence gives reversible operation.
![](https://imagex.cdn.examgoal.net/7kd4dk6ho1umu/49d6c8fa-78ef-402d-aba0-3ccc3b88b762/82342f60-4cae-11ea-b62d-51ccc5d4afb6/file-7kd4dk6ho1umv-322w.jpg)

</details>

---

### Q175. (JEE MAIN 2020 · easy)

The output characteristics of a transistor is shown in the figure. 
When V_{CE} is 10V and I_{C}
 = 4.0 mA,
then value of $$\beta $$_{ac}
 is __________.
![](https://imagex.cdn.examgoal.net/jgy2xukg0jxwwj/6decd6df-73fc-4531-9543-4fa53a64c899/46f3e230-093f-11eb-8293-3b6cc591631c/file-jgy2xukg0jxwwk-320w.png)


**Answer:** 150

<details><summary>Solution</summary>

We know, $$\beta $$_{ac} = $${{\Delta {I_C}} \over {\Delta {I_B}}}$$

$$\Delta $$I_{B} = (30 - 20) = 10 $$\mu $$A

$$\Delta $$I_{C} = (4.5 - 3) = 1.5 mA

$$ \therefore $$ $$\beta $$_{ac} = $${{1.5 \times {{10}^{ - 3}}} \over {10 \times {{10}^{ - 6}}}}$$ = 150

</details>

---

### Q176. (JEE MAIN 2020 · easy)

The circuit shown below is working as a 8 V
dc regulated voltage source. When 12 V is used
as input, the power dissipated (in mW) in each
diode is; (considering both zener diodes are
identical) _________.
![](https://imagex.cdn.examgoal.net/7k9k2k5ldvz3q/e99a92f1-9913-42e0-855a-6ef0893dc2f1/aeba8160-3aed-11ea-92dd-4b9c3519996f/file-7k9k2k5ldvz3r-313w.jpg)


**Answer:** 40

<details><summary>Solution</summary>

Current in circuit = $${{12 - 8} \over {200 + 200}}$$ = 10^{-2} A

So power dissipited in each diode = VI

= 4 $$ \times $$ 10^{-2}

= 40 mW

</details>

---

### Q177. (JEE MAIN 2020 · easy)

Both the diodes used in the circuit shown are
assumed to be ideal and have negligible
resistance when these are forward biased. Built
in potential in each diode is 0.7 V. For the input
voltages shown in the figure, the voltage
(in Volts) at point A is __________.
![](https://imagex.cdn.examgoal.net/7k9k2k5iofrxf/0d4b22fe-078f-4a48-a0b5-98eade604cdd/96b64730-3970-11ea-92dd-4b9c3519996f/file-7k9k2k5iofrxg-384w.jpg)


**Answer:** 12

<details><summary>Solution</summary>

V_{A} = 12.7 – 0.7 = 12 Volt

Diode left hand diode is forward biased and right hand diode is reverse
biased.

</details>

---

### Q178. (JEE MAIN 2019 · medium)

Figure shows a DC voltage regulator circuit, with a Zener diode of breakdown voltage = 6V. If the
unregulated input voltage varies between 10 V to 16 V, then what is maximum Zener current?
![](https://imagex.cdn.examgoal.net/jf762wkjy3s6t03/60078bcc-45e6-4dc7-9464-0a8521a728c8/fc61ea30-a6a9-11e9-902e-23ffedc9804e/file-jf762wkjy3s6t04.png)

A. 3.5 mA
B. 1.5 mA
C. 2.5 mA
D. 7.5 mA

**Answer:** A

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/jf762wkjy3scb97/0cef265b-57a9-4b4b-84af-c1a25234e538/95873cb0-a6aa-11e9-902e-23ffedc9804e/file-jf762wkjy3scb98.png)

$${I_L} = {{{V_Z}} \over {{R_L}}}$$

= $${{6\,V} \over {4\,k\Omega }}$$ = 1.5 mA

Let input voltage = V

$$ \therefore $$ $${{V - {V_Z}} \over {{R_S}}} = {I_s}$$

Here maximum input voltage = 16 V

$$ \therefore $$ $${{16 - 6} \over {2\,k\Omega }} = {I_s}$$

$$ \Rightarrow $$ I_{S} = 5 mA

$$ \therefore $$ I_{Z} = I_{S} - I_{L} = 5 - 1.5 = 3.5 mA

</details>

---

### Q179. (JEE MAIN 2019 · medium)

The transfer characteristic curve of a transistor, having input and output resistance 100 $$\Omega $$ and 100 k$$\Omega $$
respectively is shown in the figure. The voltage and power gain, are respectively:
![](https://imagex.cdn.examgoal.net/3rsa0w2w9jx3pi46k/56b7982b-68d2-478d-b238-62195aab2b50/44271ec0-92d3-11e9-86c1-73f7f991b766/file-3rsa0w2w9jx3pi46l.png)

A. 5 × 10^{4}, 5 × 10^{5}
B. 5 × 10^{4}, 5 × 10^{6}
C. 5 × 10^{4}, 2.5 × 10^{6}
D. 2.5 × 10^{4}, 2.5 × 10^{6}

**Answer:** C

<details><summary>Solution</summary>

$${V_{gain}} = \left( {{{\Delta {I_C}} \over {\Delta {I_B}}}} \right){{{R_{out}}} \over {{R_{in}}}} = \left( {{{5 \times {{10}^{ - 3}}} \over {100 \times {{10}^{ - 6}}}}} \right) \times {10^3}$$

$$ = {1 \over {20}} \times {10^8} = 5 \times {10^4}$$

$${P_{gain}} = \left( {{{\Delta {I_C}} \over {\Delta {I_B}}}} \right)\left( {{V_{gain}}} \right)$$

$$ = \left( {{{5 \times {{10}^{ - 3}}} \over {100 \times {{10}^{ - 6}}}}} \right) \times \left( {5 \times {{10}^4}} \right)$$

$$ = 2.5 \times {10^6}$$

</details>

---

### Q180. (JEE MAIN 2019 · easy)

The truth table for the circuit given in the fig. is:
![](https://imagex.cdn.examgoal.net/3rsa0w2w9jx3mxops/ae917c99-1797-4ffd-9006-0dff306f60c1/39c3b600-92c9-11e9-86c1-73f7f991b766/file-3rsa0w2w9jx3mxopt.png)

A. $$\left| {\matrix{
   A & B & Y  \cr 
   0 & 0 & 1  \cr 
   0 & 1 & 1  \cr 
   1 & 0 & 1  \cr 
   1 & 1 & 1  \cr 

 } } \right|$$
B. $$\left| {\matrix{
   A & B & Y  \cr 
   0 & 0 & 1  \cr 
   0 & 1 & 0  \cr 
   1 & 0 & 0  \cr 
   1 & 1 & 0  \cr 

 } } \right|$$
C. $$\left| {\matrix{
   A & B & Y  \cr 
   0 & 0 & 1  \cr 
   0 & 1 & 1  \cr 
   1 & 0 & 0  \cr 
   1 & 1 & 0  \cr 

 } } \right|$$
D. $$\left| {\matrix{
   A & B & Y  \cr 
   0 & 0 & 0  \cr 
   0 & 1 & 0  \cr 
   1 & 0 & 1  \cr 
   1 & 1 & 1  \cr 

 } } \right|$$

**Answer:** C

<details><summary>Solution</summary>

C = A + B

and y = $$\overline {A.C} $$

.tg  {border-collapse:collapse;border-spacing:0;width:100%}
.tg td{font-family:Arial, sans-serif;font-size:14px;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:black;}
.tg th{font-family:Arial, sans-serif;font-size:14px;font-weight:normal;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:black;}
.tg .tg-baqh{text-align:center;vertical-align:top}
.tg .tg-wa1i{font-weight:bold;text-align:center;vertical-align:middle}
.tg .tg-amwm{font-weight:bold;text-align:center;vertical-align:top}
.tg .tg-nrix{text-align:center;vertical-align:middle}

  
    A
    B
    C=(A+B)
    A.C.
    y=$$\overline {A.C} $$
  
  
    0
    0
    0
    0
    1
  
  
    0
    1
    1
    0
    1
  
  
    1
    0
    1
    1
    0
  
  
    1
    1
    1
    1
    0

</details>

---

### Q181. (JEE MAIN 2019 · medium)

The figure represents a voltage regulator circuit using a Zener diode. The breakdown voltage of the Zener
diode is 6 V and the load resistance is, R_{L} = 4k$$\Omega $$. The series resistance of the circuit is R_{i}
 = 1 k$$\Omega $$. If the
battery voltage V_{B} varies from 8 V to 16 V, what are the minimum and maximum values of the current
through Zener diode?
![](https://imagex.cdn.examgoal.net/3rsa0w2w9jwzguc6e/cb998e85-7959-4c89-a579-e97fd92255d4/43475c60-907e-11e9-86c1-73f7f991b766/file-3rsa0w2w9jwzguc6f.png)

A. 0.5 mA; 8.5 mA
B. 1.5 mA; 8.5 mA
C. 1 mA; 8.5 mA
D. 0.5 mA; 6 mA

**Answer:** A

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/7kejek19ozgxa/9b5bb61f-eaa5-4ba5-b5a4-9a14d08a2b8b/cf08c8e0-e54e-11e9-a7bc-b7b08ce8d541/file-7kejek19ozgxb-443w.jpg)
V_{breakdwon} = 6V, RL = 4k$$\Omega $$, R_{i} = 1 k$$\Omega $$

$${i_L} = {6 \over 4} \times {10^{ - 3}} = 1.5 \times {10^{ - 3}} = 1.5\,mA$$

i_{i} = 2 × 10^{–3}

i = i_{1} – i_{L} = 0.5 mA – minimum current

i_{i} = 10 × 10^{–3} = 10 mA

i_{max} = 8.5 mA

</details>

---

### Q182. (JEE MAIN 2019 · medium)

An n-p-n transistor operates as a common emitter
amplifier, with a power gain of 60 dB. The input
circuit resistance is 100$$\Omega $$ and the output load
resistance is 10 k$$\Omega $$. The common emitter
current gain $$\beta $$ is :

A. 10^{4}
B. 10^{2}
C. 6 × 10^{2}
D. 60

**Answer:** B

<details><summary>Solution</summary>

$${A_v} \times \beta  = {P_{gain}}$$

$$60 = 10{\log _{10}}\left( {{P \over {{P_0}}}} \right)$$

$$P = {10^6} = {\beta ^2} \times {{{R_{out}}} \over {{R_{in}}}}$$

$$ = {\beta ^2} \times {{{{10}^4}} \over {100}}$$

$${\beta ^2} = {10^4};\beta  = 100$$

</details>

---

### Q183. (JEE MAIN 2019 · easy)

The logic gate equivalent to the given logic
circuit is :-
![](https://imagex.cdn.examgoal.net/18hoxe66ijwni7ek8/9119e59f-71bc-43cc-bea6-2a5eff36f4f8/2ff9bf80-89ea-11e9-8081-1d558b7f1d26/file-18hoxe66ijwni7ek9.png)

A. NAND
B. AND
C. NOR
D. OR

**Answer:** D

<details><summary>Solution</summary>

Truth table can be formed as

.tg  {border-collapse:collapse;border-spacing:0;width:100%}
.tg td{font-family:Arial, sans-serif;font-size:14px;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:black;}
.tg th{font-family:Arial, sans-serif;font-size:14px;font-weight:normal;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:black;}
.tg .tg-baqh{text-align:center;vertical-align:top}
.tg .tg-nrix{text-align:center;vertical-align:middle}

  
    A
    B
    Equivalent
  
  
    0
    0
    0
  
  
    0
    1
    1
  
  
    1
    0
    1
  
  
    1
    1
    1
  

Hence the equivalent is “OR” gate

</details>

---

### Q184. (JEE MAIN 2019 · easy)

An NPN transistor is used in common emitter
configuration as an amplifier with 1 k$$\Omega $$ load
resistance. Signal voltage of 10 mV is applied
across the base-emitter. This produces a 3 mA
change in the collector current and 15μA
change in the base current of the amplifier. The
input resistance and voltage gain are :

A. 0.67 kW, 200
B. 0.33 kW, 1.5
C. 0.67 kW, 300
D. 0.33 kW, 300

**Answer:** C

<details><summary>Solution</summary>

Input current = 15 × 10^{–6}

Output current = 3 × 10^{–3}

Resistance out put = 1000

V_{input} = 10 × 10^{–3}

Now V_{input} = r_{input} × i_{input}

10 × 10^{–3} = r_{input} × 15 × 10^{–6}

r_{input} = $${{2000} \over 3} = 0.67\,K\Omega $$

Voltage gain = $${{{V_{output}}} \over {{V_{input}}}} = {{1000 \times 3 \times {{10}^{ - 3}}} \over {10 \times {{10}^{ - 3}}}} = 300$$

</details>

---

### Q185. (JEE MAIN 2019 · medium)

A common emitter amplifier circuit, built using
an npn transistor, is shown in the figure. Its dc
current gain is 250, R_{C} = 1k$$\Omega$$ and V_{CC} = 10 V.
What is the minimum base current for V_{CE} to
reach saturation ?
![](https://imagex.cdn.examgoal.net/18hoxe66ijw9693mq/0904f3e1-3bae-4420-aa7a-3dca70fd5609/78823820-8208-11e9-8081-1d558b7f1d26/file-18hoxe66ijw9693mr.png)

A. 100 $$\mu $$A
B. 7 $$\mu $$A
C. 10 $$\mu $$A
D. 40 $$\mu $$A

**Answer:** D

<details><summary>Solution</summary>

At saturation state, V_{CE} becomes zero

$$ \Rightarrow $$ i_{C} = $${{10V} \over {1000\Omega }} = 10\,mA$$

Now current gain factor $$\beta  = {{{i_C}} \over {{i_B}}}$$

$$ \Rightarrow $$ i_{B} = $${{10\, mA} \over {250 }} =  40\,\mu A$$

</details>

---

### Q186. (JEE MAIN 2019 · easy)

The reverse breakdown voltage of a Zener
diode is 5.6 V in the given circuit.

The current IZ through the Zener is :
![](https://imagex.cdn.examgoal.net/F2kDUVl1FpPyhcdEG/60czrBpMoGjiqC41khbxIyOkYG1Nv/TI0TvO5H83id0rpm7iuE1A/image.png)

A. 7 mA
B. 17 mA
C. 15mA
D. 10 mA

**Answer:** D

<details><summary>Solution</summary>

9 = Vz + V_{R1}

V_{Z} = 5.6 V

V_{R1} = 9 - 5.6

V_{R1} =  3.4 

$${I_{{R_1}}} = {{{V_{{R_1}}}} \over R} = {{3.4} \over {200}};\,{I_{{R_1}}} = 17\,mA$$

V_{z} = V_{R2} =  I_{R2} (R_{2} )

$${{5.6} \over {700}} = {I_{{R_2}}}$$;     $${I_{{R_2}}} = 7\,mA$$

I_{z} = (17 – 7) mA = 10 mA

</details>

---

### Q187. (JEE MAIN 2019 · medium)

In the figure, given that V_{BB} supply can vary from 0 to 5.0 V, V_{CC} = 5V, $$\beta $$_{dc} = 200, R_{B} = 100 k$$\Omega $$, R_{C} = 1 k$$\Omega $$ and V_{BE} = 1.0 V. The minimum base current and the input voltage at which the transistor will go to saturation, will be respectively :

![](https://imagex.cdn.examgoal.net/fyMEvmcRHXROgWndy/dU1yL3CcK3wKWK6ZjEOUMwLS6lS1b/WKpZvayRCA6jqhPJS4tZ0h/image.png)

A. 20 $$\mu $$A and 2.8 V
B. 25 $$\mu $$A and 2.8 V
C. 20 $$\mu $$A and 3.5 V
D. 25 $$\mu $$A and 3.5 V

**Answer:** D

<details><summary>Solution</summary>

At saturation, V_{CE} = 0

V_{CE} = V_{CC} $$-$$ I_{C}R_{C}

$$ \Rightarrow $$  I_{C} = $${{{V_{CC}}} \over {{R_C}}} = 5 \times {10^{ - 3}}\,A$$

Given

$$\beta $$_{dc} = $${{{{\rm I}_C}} \over {{{\rm I}_B}}}$$

I_{B} = $${{5 \times {{10}^{ - 3}}} \over {200}}$$

I_{B} = 25$$\mu $$A

At input side

V_{BB} = I_{B}R_{B} + V_{BE}

= (25mA) (100k$$\Omega $$) + 1V

V_{BB} = 3.5 V

</details>

---

### Q188. (JEE MAIN 2019 · easy)

The output of the given logic circuit is :

![](https://imagex.cdn.examgoal.net/VNsysZdsTQ6UzmUa0/77cw79viwjzjlrQlw1YxNP9feirGw/upm6tOBfrINGGnGx3JMiLp/image.png)

A. $$\overline A B$$
B. $$AB + \overline {AB} $$
C. $$A\overline B  + \overline A B$$
D. $$A\overline B $$

**Answer:** D

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/0bjEOCpRWAyGBIkbZ/8bLnM4aYtqzOmGCuqAM2l28n7cHwD/ZPGIUTuEtiowOE5hFb24DA/image.png)

Y $$ = \overline {\left( {\overline A  + \overline B } \right)\overline A } $$

$$ = \overline {\overline A  + \overline A B} $$

$$ = A\left( {\overline {\overline A B} } \right)$$

$$ = A\left( {A + \overline B } \right)$$

$$ = A + A\overline B  = A\overline B $$

</details>

---

### Q189. (JEE MAIN 2019 · easy)

The circuit shown below contains two ideal diodes, each with a forward resistance of 50 $$\Omega $$. If the battery voltage is 6 V, the current through the 100 $$\Omega $$ resistance (in Amperes) is :

![](https://imagex.cdn.examgoal.net/bHRUI8f7hYZwPPMJF/0FYbSSKzPr5aQKNmH6S8Bn84vRdxD/H4XJgrN1zfFaXg6SloGOpe/image.png)

A. 0.027
B. 0.030
C. 0.036
D. 0.020

**Answer:** D

<details><summary>Solution</summary>

I = $${6 \over {300}}$$ = 0.02 (D_{2} is in reverse bias)

</details>

---

### Q190. (JEE MAIN 2019 · medium)

In the given circuit the current through Zener Diode is close to: 

![](https://imagex.cdn.examgoal.net/EwJLNqKWU1XzY8UJ1/sLlwxa9g8tEnBFDDtHiLOe2mNQXap/xYCrOfGqpk2ldoSOnYa5Oe/image.png)

A. 0.0 mA
B. 6.7 mA
C. 4.0 mA
D. 6.0 mA

**Answer:** A

<details><summary>Solution</summary>

Since voltage across zener diode must be less than 10V therefore it will not work in breakdown region, & its resistance will be infinite & current through it = 0

</details>

---

### Q191. (JEE MAIN 2019 · medium)

For the circuit shown below, the current through the Zener diode is -

![](https://imagex.cdn.examgoal.net/yE2QZunHw8m3u4P3d/NsTinZCnREIUSOezwuQetkAJUcGIn/7gQhzodDO7SSZKUzzV5ArH/image.png)

A. 5 mA
B. zero
C. 14 mA
D. 9 mA

**Answer:** D

<details><summary>Solution</summary>

Assuming zener diode doesnot undergo breakdown, current in circuit 

= $${{120} \over {15000}}$$ = 8mA

$$ \therefore $$  Voltage drop across diode 

= 80 V > 50 V.

The diode undergo breakdown.

![](https://imagex.cdn.examgoal.net/TWQmKQ40X9xqtuGw5/wOweeh9rjFnQeSoNGEVL7ocoNyQ1P/qRZN50zpULwFcY0cXQDqO2/image.png)

Current is R_{1} = $${{70} \over {5000}}$$ = 14mA

Current is R_{2} = $${{50} \over {10000}}$$ = 5mA

$$ \therefore $$  Current through diode = 9mA

</details>

---

### Q192. (JEE MAIN 2019 · easy)

To get output 1 at R, for the given logic gate circuit the input values must be 

![](https://imagex.cdn.examgoal.net/ghLvGTnG8ndDDdkQj/xm1KVghtMXI6ttHYjMmtBoveI9ZYY/qQeMh76xwgePFZ37rxlaV7/image.png)

A. x = 0,  y = 0
B. x = 1,  y = 0
C. x = 0,  y = 1
D. x = 1,  y = 1

**Answer:** B

<details><summary>Solution</summary>

P = $$\overline x  + $$ y

Q = $$\overline {\overline y .x} $$ = y + $$\overline x $$

Output, R = $$\overline {P + Q} $$

To make R = 1

$$\overline {P + Q} $$ should be = 1

$$ \therefore $$ P + Q must be 0

$$ \therefore $$ ($$\overline x  + $$ y) + (y + $$\overline x $$) = 0

Now by checking each option you can see

When y = 0 and x = 1 then

$$\overline x  + $$ y = 0

$$ \therefore $$ ($$\overline x  + $$ y) + (y + $$\overline x $$) = 0

</details>

---

### Q193. (JEE MAIN 2019 · medium)

Ge and Si diodes start conducting at 0.3 V and 0.7 V respectively. In the following figure if Ge diode connection are reversed, the value of V_{0} changes by : (assume that the Ge diode has large breakdown voltage)

![](https://app-content.cdn.examgoal.net/image/1l8p73gma/327b3713-5d9d-439a-8a71-a6f2bd5479d2/b164cc20-4122-11ed-8a36-9f4a474c8481/file-1l8p73gmb.png)

A. 0.8 V
B. 0.6 V
C. 0.2 V
D. 0.4 V

**Answer:** D

<details><summary>Solution</summary>

**Case 1 : 
**
![](https://app-content.cdn.examgoal.net/image/1l8p73gma/327b3713-5d9d-439a-8a71-a6f2bd5479d2/b164cc20-4122-11ed-8a36-9f4a474c8481/file-1l8p73gmb.png)

Ge need 0.3 V for start conducting and Si need 0.7 V for start conducting. 

So, conduction will be start by Ge. 

Out of 12 V,  0.3V will be consumed by Ge. 

$$ \therefore $$  V_{01} = 12 $$-$$ 0.3  = 11.7 V

**Case 2 :**

![](https://app-content.cdn.examgoal.net/image/1l8p751q6/c59b4069-7abf-4c4c-98b0-94a538664e78/dd8221e0-4122-11ed-8a36-9f4a474c8481/file-1l8p751q7.png)

Here as Ge diode is in reverse bias so no conduction will happen through Ge diode 

As Si diode is in forward bias so conduction will happen through Si diode. 

Here Si diode consume 0.7 V.

So, V_{02} = 12 $$-$$ 0.7 = 11.3 V

$$ \therefore $$  Value of V_{0} changes by 

= 11.7 $$-$$ 11.3 = 0.4 V

</details>

---

### Q194. (JEE MAIN 2019 · easy)

Mobility of electrons in a semiconductor is defined as the ratio of their drift velocity to the applied electric field. If, for an n-type semiconductor, the density of electrons is 10^{19} m^{$$-$$3} and their mobility is 1.6 m^{2}/(V.s) then the resistivity of the semiconductor (since it is an n-type semiconductor contribution of holes is ignored) is close to :

A. $$2\,\Omega $$m
B. 4$$\,\Omega $$m
C. 0.4 $$\,\Omega $$m
D. 0.2 $$\,\Omega $$m

**Answer:** C

<details><summary>Solution</summary>

For semiconductor, 

Conductivity, $$\sigma $$ = n_{e} q $$\mu $$_{e} + n_{h} q $$\mu $$_{h}

given that semiconductor is n-type. So contribution of holes is ignored.

$$ \therefore $$   n_{h} q $$\mu $$_{h} = 0

$$ \therefore $$   $$\sigma $$ = n_{e} q $$\mu $$_{e}

Resistivity, $$\rho $$ = $${1 \over \sigma }$$

=  $${1 \over {{n_e}q{\mu _e}}}$$

=  $${1 \over {{{10}^{19}} \times 1.6 \times {{10}^{ - 19}} \times 1.6}}$$

=  $${1 \over {1.6 \times 1.6}}$$

=  0.4 $$\Omega $$ m

</details>

---

### Q195. (JEE MAIN 2018 · medium)

In the given circuit, the current through zener diode is : 

![](https://app-content.cdn.examgoal.net/image/1l8g3ie4m/b82cd7c2-45e6-40dc-82e8-826018e8619b/9e3eda60-3c21-11ed-8acd-3bfc6080b9d7/file-1l8g3ie4n.png)

A. 5.5 mA
B. 6.7 mA
C. 2.5 mA
D. 3.3 mA

**Answer:** D

<details><summary>Solution</summary>

Voltage across R_{1} is given by $${V_{{R_1}}} = V - {V_Z} = 15 - 10 = 5\,V$$.

Resistance $${R_1} = 500\,\Omega $$

![](https://app-content.cdn.examgoal.net/image/1l38tkmew/ffc354d0-c7cb-483a-a021-413ba9fc9e7e/2f883f80-d524-11ec-aeec-6fd1cdec7420/file-1l38tkmex.png)

Therefore, current through R_{1} is given by

$${I_{{R_1}}} = {{5V} \over {500\,\Omega }} = 0.01\,A$$

Now, current through R_{2} is given by

$${I_{{R_2}}} = {{10V} \over {1500\,\Omega }} = 0.067\,A$$

Therefore, the current through Zener diode will be

$$0.1 - 0.0067 = 0.0033\,A = 3.3mA$$

</details>

---

### Q196. (JEE MAIN 2018 · easy)

The reading of the ammeter for a silicon diode in the given circuit
is :
![](https://imagex.cdn.examgoal.net/Er596Klkd4uCCjF0U/tW7xLO54lkRztuORXz9NZyUMZpEwq/FKJLeUKTYR2Cgnq8itpKaN/uploadfile.jpg)

A. 13.5 mA
B. 0
C. 15 mA
D. 11.5 mA

**Answer:** D

<details><summary>Solution</summary>

**Note :**

From the circuit you can see the diode is in forward bias, and to start current flow through the circuit. Accross silicon diode the voltage drop should be 0.7  V and for Germenium diode the  voltage drop is 0.3 V.  Then diode will start working and current  will flow through the circuit. 

So, the net voltage  available accros the  registor is (V_{net}) = 3 $$-$$ 0.7 = 2.3 V

$$\therefore\,\,\,$$ Current flow through circuit = $${{2.3} \over {200}}$$ = 11.5 mA

</details>

---

### Q197. (JEE MAIN 2018 · easy)

Truth table for the following digital circuit will be :

![](https://app-content.cdn.examgoal.net/image/1l7wzr88o/b38a606a-38f1-4676-bbbf-7dd2929a9f03/0b200690-31a0-11ed-b3ea-45214d807530/file-1l7wzr88p.png)

A. ![](https://app-content.cdn.examgoal.net/image/1l7wzsbjr/10e068c8-954d-4871-8811-4ad3c08b2a67/297d4f80-31a0-11ed-b3ea-45214d807530/file-1l7wzsbjs.png)
B. ![](https://app-content.cdn.examgoal.net/image/1l7wzt3cp/6181f949-3b46-4adb-b539-890c831dfc06/3ef78290-31a0-11ed-b3ea-45214d807530/file-1l7wzt3cq.png)
C. ![](https://app-content.cdn.examgoal.net/image/1l7wzu4jj/1a720d79-6d3f-40c7-8ef4-c57401027a80/5bb21800-31a0-11ed-b3ea-45214d807530/file-1l7wzu4jk.png)
D. ![](https://app-content.cdn.examgoal.net/image/1l7wzuojw/df283a0a-4e32-4026-ac7b-5a149258343e/6b2700c0-31a0-11ed-b3ea-45214d807530/file-1l7wzuojx.png)

**Answer:** C

<details><summary>Solution</summary>

The given circuit is

![](https://app-content.cdn.examgoal.net/image/1l32mwyfb/8963c097-4517-4b46-9c68-a1e8fcfdb141/72b87c80-d1bd-11ec-9218-efb2cf12c71b/file-1l32mwyfc.png)

Therefore, truth table for given circuit is

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-baqh{text-align:center;vertical-align:top}

  
    x
    y
    $$\overline x $$
    $$x\,.\,y$$
    $$\overline x \,.\,y$$
    $$(x\,.\,y)(\overline x y)$$
    $$z = \overline {(x\,.\,y)\,.\,(\overline x y)} $$
  

  
    0
    0
    1
    0
    0
    0
    1
  
  
    0
    1
    1
    0
    1
    0
    1
  
  
    1
    0
    0
    0
    0
    0
    1
  
  
    1
    1
    0
    1
    0
    0
    1
  

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-c3ow{border-color:inherit;text-align:center;vertical-align:top}

  
    x
    y
    z
  

  
    0
    0
    1
  
  
    0
    1
    1
  
  
    1
    0
    1
  
  
    1
    1
    1

</details>

---

### Q198. (JEE MAIN 2018 · medium)

In a common emitter configuration with suitable bias, it is given that $${R_L}$$  is the load resistance and $${R_{BE}}$$ is small signal dynamic resistance (input side). Then, voltage gain, current gain and power gain are given, respectively, by : 

$$\beta $$ is curret gain, $${{\rm I}_B},{{\rm I}_C}$$  and $${{\rm I}_E}$$ are respectively base, collector and emitter currents.

A. $$\beta {{{R_L}} \over {{R_{BE}}}},{{\Delta {{\rm I}_C}} \over {\Delta {{\rm I}_B}}},{\beta ^2}{{{R_L}} \over {{R_{BE}}}}$$
B. $$\beta {{{R_L}} \over {{R_{BE}}}},{{\Delta {{\rm I}_E}} \over {\Delta {{\rm I}_B}}},{\beta ^2}{{{R_L}} \over {{R_{BE}}}}$$
C. $${\beta ^2}{{{R_L}} \over {{R_{BE}}}},{{\Delta {{\rm I}_C}} \over {\Delta {{\rm I}_E}}},{\beta ^2}{{{R_L}} \over {{R_{BE}}}}$$
D. $${\beta ^2}{{{R_L}} \over {{R_{BE}}}},{{\Delta {{\rm I}_C}} \over {\Delta {{\rm I}_B}}},\beta {{{R_L}} \over {{R_{BE}}}}$$

**Answer:** A

<details><summary>Solution</summary>

Current gain ($$\beta $$) = $${{\Delta \,{I_C}} \over {\Delta {I_B}}}$$ 

Voltage gain  = $${{{V_{CE}}} \over {{V_{BE}}}} = \beta {{{R_L}} \over {{R_{BE}}}}$$

Power gain = voltage  gain x current gain = $${\beta ^2}{{{R_L}} \over {{R_{BE}}}}$$

</details>

---

### Q199. (JEE MAIN 2017 · easy)

The current gain of a common emitter amplifier is 69. If the emitter current is 7.0 mA, collector current is :

A. 9.6 mA
B. 6.9 mA
C. 0.69 mA
D. 69 mA

**Answer:** B

<details><summary>Solution</summary>

Here, $$\beta $$ = 69, I_{e}
 = 7 mA, I_{c}
 = ?

$$\alpha $$ = $${\beta  \over {1 + \beta }}$$ = $${{69} \over {70}}$$

Also, $$\alpha $$ = $${{{I_c}} \over {{I_e}}}$$

$$ \Rightarrow $$ $${{69} \over {70}} = {{{I_c}} \over 7}$$

$$ \Rightarrow $$ I_{c} = $${{69} \over {70}} \times 7$$ = 6.9 mA

</details>

---

### Q200. (JEE MAIN 2017 · medium)

The V-I characteristic of a diode is shown in the figure. The ratio of forward to reverse bias 
 resistance is :

![](https://app-content.cdn.examgoal.net/image/1l83o5fbv/111bc4a6-8338-4740-b1ac-1ef79cf2f85d/24ecaab0-354c-11ed-8c5c-f3f0850e6b94/file-1l83o5fbw.png)

A. 10
B. 10^{$$-$$6}^{}
C. 10^{6}^{}
D. 100

**Answer:** B

<details><summary>Solution</summary>

Forward bias resistance

R_{1} = $${{\Delta V} \over {\Delta I}}$$ = $${{0.8 - 0.7} \over {\left( {20 - 10} \right) \times {{10}^{ - 3}}}}$$ = 10 $$\Omega $$

Reverse bias resistance,

R_{2} = $${{10} \over {1 \times {{10}^{ - 6}}}}$$ = 10^{7} $$\Omega $$

$$\therefore\,\,\,$$ Ratio of resistance 

=  $${{{R_1}} \over {{R_2}}}$$ = $${{10} \over {{{10}^7}}}$$ = 10^{$$-$$6}

</details>

---

### Q201. (JEE MAIN 2017 · easy)

What is the conductivity of a semiconductor sale having electron concentration of  $$5 \times {10^{18}}\,\,{m^{ - 3}},$$ hole concentration of $$5 \times {10^{19}}\,\,{m^{ - 3}},$$ electron mobility of 2.0 m^{2} V^{$$-$$1} s^{-1} and hole mobility of 0.01 m^{2}  V^{$$-$$1} s^{$$-$$1} ? 

(Take charge of electronas 1.6 $$ \times $$ 10^{ $$-$$19} c)

A. 1.68 ($$\Omega $$-m)^{$$-$$1}
B. 1.83 ($$\Omega $$-m)^{$$-$$1}
C. 0.59 ($$\Omega $$-m)^{$$-$$1}
D. 1.20 ($$\Omega $$-m)^{$$-$$1}

**Answer:** A

<details><summary>Solution</summary>

Conductivity of semiconductor, 

$$\sigma $$ = e$$\left( {{\eta _e}{\mu _e} + \eta '{\mu _h}} \right)$$

= 1.6 $$ \times $$ 10^{$$-$$19} (5 $$ \times $$ 10^{18} $$ \times $$ 2 + 5 $$ \times $$ 10^{19} $$ \times $$ 0.01)

= 1.6 $$ \times $$ 1.05

= 1.68

</details>

---

### Q202. (JEE MAIN 2017 · easy)

In a common emitter amplifier circuit using an n-p-n transistor, the phase difference between the input and
the output voltages will be:

A. 180°
B. 45°
C. 90°
D. 135°

**Answer:** A

<details><summary>Solution</summary>

In common emitter configuration for n-p-n transistor
input and output signals are 180° out of phase i.e., phase
difference between output and input voltage is 180°.

</details>

---

### Q203. (JEE MAIN 2016 · easy)

To get an output of 1 from the circuit shown in figure the input must be :

![](https://app-content.cdn.examgoal.net/image/1l82xl7r1/a3efb46a-e95d-4c84-9a30-09cfa4d28ab2/4587a9e0-34e4-11ed-b84c-a3c7c2456516/file-1l82xl7r2.png)

A. a = 0, b = 1, c = 0
B. a = 1, b = 0, c = 0
C. a = 1, b = 0, c = 1
D. a = 0, b = 0, c = 1

**Answer:** C

<details><summary>Solution</summary>

Here,

Y = c . (a + b)

Now  Y = 1   when,

c = 1  and  (a = 1,  b = 0  or  a = 0,  b = 1  or  a = 1,  b = 1)

</details>

---

### Q204. (JEE MAIN 2016 · easy)

The ratio (R) of output resistance r_{0}, and the input resistance ri in measurements of input and output characteristics of a transistor is typically in the range:

A. R ~ 10^{2} $$-$$ 10^{3}
B. R ~ 1 $$-$$ 10
C. R ~ 0.1  $$-$$  0.01
D. R ~ 0.1 $$-$$ 1.0

**Answer:** B

<details><summary>Solution</summary>

R $$=$$ $${{{r_0}} \over {{r_i}}} \equiv 1 - 10$$

</details>

---

### Q205. (JEE MAIN 2016 · medium)

A realistic graph depicting the variation of the reciprocal of input resistance in an input characteristics measurement in a commonemitter
transistor configuration is :

A. ![](https://app-content.cdn.examgoal.net/image/1l82xqh4r/243ca0e5-9adc-4a84-a811-7bb965b6e3b8/d7d287c0-34e4-11ed-b84c-a3c7c2456516/file-1l82xqh4s.png)
B. ![](https://app-content.cdn.examgoal.net/image/1l82xq2y0/994dd158-6b90-4a21-a494-137967cd3b6a/ccdcbe80-34e4-11ed-b84c-a3c7c2456516/file-1l82xq2y1.png)
C. ![](https://app-content.cdn.examgoal.net/image/1l82xppcs/2ee6ccb2-4652-4293-aea3-fc4b97169dba/c25d5dc0-34e4-11ed-b84c-a3c7c2456516/file-1l82xppct.png)
D. ![](https://app-content.cdn.examgoal.net/image/1l82xozo8/4e0dfe30-d2cd-470a-a413-548579eb2964/ae86a180-34e4-11ed-b84c-a3c7c2456516/file-1l82xozo9.png)

**Answer:** C

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l82xrwbw/4846edcf-5e3d-45f9-ac6d-07939459065f/ff5f0ac0-34e4-11ed-b84c-a3c7c2456516/file-1l82xrwbx.png)
For common emitter configuration, the input characteristic graph is shown above, 

r_{i} $$=$$  $${{\Delta {V_{BE}}} \over {\Delta {{\rm I}_B}}}$$

$$ \Rightarrow $$   $${1 \over {{r_i}}} = {{d{{\rm I}_B}} \over {d{V_{BE}}}}$$ $$=$$ shope of this curve.

Upto knee voltage 0.7 V the shope is almost constant. Then it increases sharply.

So, option (c) is the correct choice.

</details>

---

### Q206. (JEE MAIN 2016 · medium)

An experiment is performed to determine the I - V characteristics of a Zener diode, which has a protective resistance of R = 100 $$\Omega $$, and a maximum power of dissipation rating of 1 W. The minimum voltage range of the DC source in the circuit is :

A. 0 $$-$$ 5 V
B. 0 $$-$$ 8 V
C. 0 $$-$$ 12 V
D. 0 $$-$$ 24 V

**Answer:** D

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/qgZuMJaNURH4ycLBT/EOedKuNhnXWg1rYrOJrCEx6ICplIE/odSjx4efU6orW1GtlkvRKi/image.png)

Potential drop accross zener diode.

V_{z} = V $$-$$ 100 I

$$ \therefore $$   Power dissiption = V_{z} I

= (V $$-$$ 100 I) I

Given that, 

(V $$-$$ 100 I) I = 1

$$ \Rightarrow $$   VI $$-$$ 100 I^{2} = 1

$$ \Rightarrow $$   100 I^{2} $$-$$ VI + 1 = 0

As   As I is real, 

So, b^{2} $$-$$ 4ac $$ \ge $$ far this quadratic equation. 

$$ \therefore $$   V^{2} $$-$$ 4(100)1  $$ \ge $$ 0

$$ \Rightarrow $$   V $$ \ge $$ 20 V

$$ \therefore $$   Voltage range should be 0 $$-$$ 24 V

</details>

---

### Q207. (JEE MAIN 2016 · easy)

An unknown transistor needs to be identified as a npn or pnp type. A multimeter, with + ve and − ve terminals, is used to measure resistance between different terminals of transistor. If terminal 2 is the base of the transistor then which of the following is correct for a pnp transistor ?

A. + ve termial 1,  $$-$$ve terminal 2, resistance high
B. + ve termial 2,  $$-$$ve terminal 1, resistance high
C. + ve termial 3,  $$-$$ve terminal 2, resistance high
D. + ve termial 2,  $$-$$ve terminal 3, resistance low

**Answer:** A

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/AmJPXRlrIVcFvCbWd/vlgMdTOYYGWhljQY8sFb6TuRTosGU/5TWZ3sgBVZyudcg639WCoF/image.png)

+ ve terminal at 1, $$-$$ ve terminal at 2 and resistance high for pnp transistor.

</details>

---

### Q208. (JEE MAIN 2016 · easy)

The truth table given in fig. represents :

.tg  {border-collapse:collapse;border-spacing:0;width:100%}
.tg td{font-family:Arial, sans-serif;font-size:14px;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:black;}
.tg th{font-family:Arial, sans-serif;font-size:14px;font-weight:normal;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:black;}
.tg .tg-13k7{font-size:20px;text-align:left}

  
    A
    B
    Y
  
  
    0
    0
    0
  
  
    0
    1
    1
  
  
    1
    0
    1
  
  
    1
    1
    1

A. AND - Gate
B. OR - Gate
C. NAND - Gate
D. NOR - Gate

**Answer:** B

<details><summary>Solution</summary>

Here   Y = 1   when, 

(1)   A = 0  and   B = 1   $$\left( {\overline A B} \right)$$

(2)   A = 1  and  B = 0   $$\left( {A\,\overline B } \right)$$

(3)   A = 1  and  B = 1  $$\left( {A\,B} \right)$$

$$ \therefore $$   Y = $${\overline A }$$ B + A $${\overline B }$$ + AB

= $${\overline A }$$ B + A ($${\overline B }$$ + B)

= $${\overline A }$$ B + A    [as  $${\overline B }$$ + B = 1]

= (A + $${\overline A }$$) (A + B)

= A + B

So, this represented OR gate.

**Note :**

X + $${\overline X }$$ Y  =  (X + $${\overline X }$$)  (X + Y)

</details>

---

### Q209. (JEE MAIN 2016 · easy)

The temperature dependence of resistance of $$Cu$$ and undoped $$Si$$ in the temperature range $$300-400$$ $$K,$$ is best described by :

A. Linear increases for $$Cu,$$ exponential decrease of $$Si.$$
B. Linear decrease for $$Cu,$$ linear decrease for $$Si$$
C. Linear increase for $$Cu,$$ linear increase for $$Si.$$
D. Linear increase for $$Cu,$$ exponential increase for $$Si$$

**Answer:** A

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l86i49st/88fabaf6-1f84-46c9-ae16-6c0f212e152e/e80474d0-36da-11ed-b5bb-c51481bdd3e4/file-1l86i49su.png)

</details>

---

### Q210. (JEE MAIN 2016 · easy)

If $$a, b, c, d$$ are inputs to a gate and $$x$$ is its output, then, as per the following time graph, the gate is : 

![](https://app-content.cdn.examgoal.net/image/1l7zdr7ev/cee2bbb0-27fa-476e-8624-190bb6237174/5b978570-32f0-11ed-8cf6-c1445513adbd/file-1l7zdr7ew.png)

A. $$OR$$
B. $$NAND$$
C. $$NOT$$
D. $$AND$$

**Answer:** A

<details><summary>Solution</summary>

In case of an $$'OR'$$  gate the input is zero when all inputs are zero. If any one input is $$'1',$$ then the output is $$'1'.$$

</details>

---

### Q211. (JEE MAIN 2016 · easy)

Identify the semiconductor devices  whose characteristics are given below, in the order $$(a), (b), (c), (d)$$ : 

![](https://app-content.cdn.examgoal.net/image/1l7zdsyik/73795b12-339d-4097-a956-113eadc0760e/8c564fc0-32f0-11ed-8cf6-c1445513adbd/file-1l7zdsyil.png)

A. Simple diode, Zener diode, Solar cell, Light dependent resistance
B. Zener diode, Simple diode, Light dependent resistance, Solar cell
C. Solar cell, Light dependent resistance, Zener diode, simple diode
D. Zener diode, Solar cell, simple diode, Light dependent resistance

**Answer:** A

<details><summary>Solution</summary>

Graph $$(a)$$ is for a simple diode.

Graph $$(b)$$ is showing the $$V$$ Break down used for zener diode.

Graph $$(c)$$ is for solar cell which shows cut-off voltage and open circuit current.

Graph $$(d)$$ shows the variation of resistance $$h$$ and hence current with intensity of light.

</details>

---

### Q212. (JEE MAIN 2016 · easy)

For a common emitter configuration, if $$\alpha $$ and $$\beta $$ have their usual meanings, the incorrect relationship between $$\alpha $$ and $$\beta $$ is :

A. $$\alpha  = {\beta  \over {1 + \beta }}$$
B. $$\alpha  = {{{\beta ^2}} \over {1 + {\beta ^2}}}$$
C. $${1 \over \alpha } = {1 \over \beta } + 1$$
D. $$\alpha  = {\beta  \over {1 - {\beta ^2}}}$$

**Answer:** B

<details><summary>Solution</summary>

We know, collector current is given as $${I_C} = \beta {I_B}$$

Also, $${I_C} = \alpha {I_E}$$

​Using, $${I_E} = {I_B} + {I_C}$$

$${{{I_C}} \over \alpha } = {{{I_C}} \over \beta } + {I_C}$$

Solving above equations,

$${1 \over \alpha } = {1 \over \beta } + 1$$ 

$$\alpha  = {\beta  \over {1 + \beta }}$$

</details>

---

### Q213. (JEE MAIN 2015 · medium)

A red $$LED$$ emits light at $$0.1$$ watt uniformly around it. The amplitude of the electric field of the light at a distance of $$1$$ $$m$$ from the diode is :

A. $$5.48$$ $$V/m$$
B. $$7.75$$ $$V/m$$
C. $$1.73$$ $$V/m$$
D. $$2.45$$ $$V/m$$

**Answer:** D

<details><summary>Solution</summary>

Intensity of light at a distance r, $$I = {P \over {4\pi {r^2}}}$$ [P = power]

Again, if the amplitude of the electric field is E_{0}

then $$I = {1 \over 2}c{ \in _0}E_0^2$$

$$\therefore$$ $${P \over {4\pi {r^2}}} = {1 \over 2}c{ \in _0}E_0^2$$

or, $${E_0} = \sqrt {{P \over {2\pi c{ \in _0}{r^2}}}} $$

$$ = \sqrt {{{0.1} \over {2 \times 3.14 \times (3 \times {{10}^8}) \times (8.85 \times {{10}^{ - 12}}) \times {1^2}}}} $$

= 2.45 V/m

</details>

---

### Q214. (JEE MAIN 2014 · easy)

The forward biased diode connection is:

A. ![](https://imagex.cdn.examgoal.net/7qNXcqGuOSCfo8z8y/y954QKivlJ9knqiGnKLXBWDInJfhC/ZSskOY20rjVPzCDDvtH6RZ/image.png)
B. ![](https://imagex.cdn.examgoal.net/p0ou9Ep4kemFQbJXh/TreB7GhhGVL37Gdeb5NiLAvQNJ9mQ/3EF0gj6kLNK07nerTI7Y8m/image.png)
C. ![](https://imagex.cdn.examgoal.net/8CrCzpN6T9z8CLUKv/b4MOr4gMOZFCP4JGHAadV21ekGOu1/Dk4HOjrz9yUuNqvWzjsgIG/image.png)
D. ![](https://imagex.cdn.examgoal.net/ztNE6qeK74R2nfpG7/hnDKmMlJ652ROsAqYz5xmg7E9HPYa/XmOi6ghsG5Mwv9MWECt4Am/image.png)

**Answer:** A

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/NRRHclnjz0oAxZKzK/XQb8y3RJ3Mq9nelJtDZlSSthcRwyN/jrfv2tYqytnpZixjWxRGKb/image.png)

For forward bias, $$p$$-side must be at higher potential than $$n$$-side. $$\Delta V = \left(  +  \right)Ve$$

</details>

---

### Q215. (JEE MAIN 2014 · medium)

The current voltage relation of diode is given by $${\rm I} = \left( {{e^{100V/T}} - 1} \right)mA,$$ where the applied voltage $$V$$ is in volts and the temperature $$T$$ is in degree kelvin. If a student makes an error measuring $$ \pm 0.01\,V$$ while measuring the current of $$5$$ $$mA$$ at $$300$$ $$K,$$ what will be the error in the value of current on $$mA$$?

A. $$0.2$$ $$mA$$
B. $$0.02$$ $$mA$$
C. $$0.5$$ $$mA$$
D. $$0.05$$ $$mA$$

**Answer:** A

<details><summary>Solution</summary>

The current voltage relation of diode is 

$$I = \left( {{e^{1000\,V/T}} - 1} \right)\,\,mA$$ (given)

When, $$I = 5mA,{e^{1000\,\,V/T}}\, = 6mA$$

Also, $$dl = \left( {{e^{1000\,\,V/T}}} \right) \times {{1000} \over T}$$

(By exponential function)

$$ = \left( {6\,mA} \right) \times {{1000} \over {300}} \times \left( {0.01} \right)$$

$$=0.2$$ $$mA$$

</details>

---

### Q216. (JEE MAIN 2013 · easy)

The $${\rm I}$$-$$V$$ characteristic of an $$LED$$ is

A. ![](https://imagex.cdn.examgoal.net/MLEsv0QtR9O55072P/D6UY7N02JfxquqlsiW1CEmSGAg7av/jXVUjzqxfAfCGNat7TMhAS/image.png)
B. ![](https://imagex.cdn.examgoal.net/7C68MOi3RxZpekIwD/opHAryUgYRIfQWblEIge4ieSIi7jV/ESIfzeXLYtKNEpfkMaiJ81/image.png)
C. ![](https://imagex.cdn.examgoal.net/wlDluS0jrqRWW1fPs/8ws0LVvcNHZh4dqCBmMgComaBOqxI/q5lqgDBi4GKqEu1iB5vu30/image.png)
D. ![](https://imagex.cdn.examgoal.net/TB84SQXvLogeRjx5n/saOVAKYYTwhVK73p4yQsTNOSP1Psb/HuHutVJFgobNzFzY4XMIOJ/image.png)

**Answer:** A

<details><summary>Solution</summary>

For same value of current higher value of voltage is required for higher frequency hence $$(1)$$ is correct answer.

</details>

---

### Q217. (JEE MAIN 2013 · medium)

A diode detector is used to detect an amplitude modulated wave of $$60\% $$ modulation by using a condenser of capacity $$250$$ picofarad in parallel with a load resistance $$100$$ kilo $$ohm.$$ Find the maximum modulated frequency which could be detected by it.
![](https://imagex.cdn.examgoal.net/JPAvr5rr3g3n8L6Nf/Q2GmSOfD6WukFi9XucQ0qtTOW19Ry/q12JJYOnLJhFLRXgdQIeVn/image.png)

A. $$10.62$$ $$MHz$$
B. $$10.62$$ $$kHz$$
C. $$5.31$$ $$MHz$$
D. $$5.31$$ $$kHz$$

**Answer:** B

<details><summary>Solution</summary>

Given : Resistance $$R=100$$ kilo $$ohm=100$$ $$ \times {10^3}\Omega $$

$$\therefore$$ Capacitance $$C=250$$ picofarad $$ = 250 \times {10^{ - 12}}F$$

$$\tau  = RC = 100 \times {10^3} \times 250 \times {10^{ - 12}}\,\sec $$

$$ = 2.5 \times {10^7} \times {10^{ - 12}}\sec $$

$$ = 2.5 \times {10^{ - 5}}\sec $$

The higher frequency which can be detected with tolerable distortion is 

$$f = {1 \over {2\pi {m_a}RC}}$$

$$ = {1 \over {2\pi  \times 0.6 \times 2.5 \times {{10}^{ - 5}}}}Hz$$

$$ = {{100 \times {{10}^4}} \over {2.5 \times 1.2\pi }}Hz$$

$$ = 10.61KHz$$

This condition is obtained by applying the condition that rate of decay of capacitor voltage must be equal or less than the rate of decay modulated signal voltage for proper detection of modulated signal.

</details>

---

### Q218. (JEE MAIN 2012 · medium)

Truth table for system of four $$NAND$$ gates as shown in figure is:
![](https://imagex.cdn.examgoal.net/cic19AloOq7HuzwTs/Zx7J7EUKCj2tuyP3UuLK3Tj97cSC5/ofWzSpUnpPQE63jYpv1NA8/image.png)

A. ![](https://imagex.cdn.examgoal.net/Yunu4nkPBF0c5MUxF/9G4i80ypOKwQr6dxS7nZLcxkb4N4D/HwY3erZiaIxXUyUqUUas84/image.png)
B. ![](https://imagex.cdn.examgoal.net/w48Q8ba0G0cPoPWT3/UvIRuCAkNgkQ1d6SKboMtVaC59Wrc/83NjUFdSRvMRm6IZya17cX/image.png)
C. ![](https://imagex.cdn.examgoal.net/KVdC7DfXVlQfdKXTC/Rd4uFaTcP8TEqG14L27K61DXbi5sY/XVqpMKMEh39y7ORHTZCxjn/image.png)
D. ![](https://imagex.cdn.examgoal.net/cPTS0lBfLRuIEm1Rm/EHARouoUILXBlxhQSKR9Rm6vjaiHg/Z96CiKA9ViQxBELOM1TMIG/image.png)

**Answer:** A

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/fbBOaw5Wvj7trGV1u/puRcWzHDB3XQuV496uEqeL9a9eYmU/kkiZRP3V11t3TCz4lxc9tj/image.png)

By expanding this Boolean expression

$$Y = A.\overline B  + B.\overline A $$

Thus the truth table for this expression should be $$(1).$$

</details>

---

### Q219. (JEE MAIN 2010 · easy)

The combination of gates shown below yields 
![](https://imagex.cdn.examgoal.net/8MBH5XQOdK1Ph7Edh/8DQsdPuNotitl1gRd0bk8QW6vA9O2/ELy1TRRg0ZkWDEekFpUpIE/image.png)

A. OR gate
B. NOT gate
C. XOR gate
D. NAND gate

**Answer:** A

<details><summary>Solution</summary>

The final boolean expression is, 

$$X = \overline {\left( {\overline A .\overline B } \right)}  = \overline {\overline A }  + \overline {\overline B }  = A + B \Rightarrow \,\,OR\,gate$$

</details>

---

### Q220. (JEE MAIN 2009 · medium)

The logic circuit shown below has the input waveforms $$'A'$$ and $$'B'$$ as shown. Pick out the correct output waveform. 
![](https://imagex.cdn.examgoal.net/fNiPMUFxmHSPL1m66/3kLYCEr1i9E7nZOe53IbXzoWf5uB7/DuJHETVWeQY1qccDBnCnvV/image.png) 
![](https://imagex.cdn.examgoal.net/G8z6KNHDC1Ogt2DvQ/UUHwIYWP1gfgcXiHxifUdtIXS59o5/zP6fbicVEZEGyOA9bYbngD/image.png)
**Output is **

A. ![](https://imagex.cdn.examgoal.net/QYLHIx2AmxB6wfFmt/A2cafoBf87JeEq8LUaodjR0ehTZy2/7XZb88VbzyWMn7uWoBPrJY/image.png)
B. ![](https://imagex.cdn.examgoal.net/2SVQS4iMNPRGuFh6H/aZUg6qNLwrqP8EHPxmP7ywqcfR3sd/12PjqCkQhglhDc3Yn3URiN/image.png)
C. ![](https://imagex.cdn.examgoal.net/w6q86zVOBXkTA171i/GMnKsrg9uF3W9O4LH4TPCPGlZyeKP/6P81hninCL9C9Fh0jJVQFm/image.png)
D. ![](https://imagex.cdn.examgoal.net/wNJmW6d4K9NYJ9Uqj/ISoetU9WUB6FHgRSeLvsOzBLwZfFf/CK3Qbud4vb0WZGPFf2oMEZ/image.png)

**Answer:** D

<details><summary>Solution</summary>

Here $$y = \overline {\left( {\overline A  + \overline B } \right)}  = \overline {\overline A } .\overline {\overline B }  = A.B.$$ 

Thus it is an $$AND$$ gate for which truth table is 

.tg  {border-collapse:collapse;border-spacing:0;border-color:#999;}
.tg td{font-family:Arial, sans-serif;font-size:14px;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:#999;color:#444;background-color:#F7FDFA;}
.tg th{font-family:Arial, sans-serif;font-size:14px;font-weight:normal;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:#999;color:#fff;background-color:#26ADE4;}
.tg .tg-pjk9{font-size:22px;text-align:left}

  
    A
    B
    Y
  
  
    0
    0
    0
  
  
    0
    1
    0
  
  
    1
    0
    0
  
  
    1
    1
    1

</details>

---

### Q221. (JEE MAIN 2009 · easy)

A $$p$$-$$n$$ junction $$(D)$$ shown in the figure can act as a rectifier. An alternating current source $$(V)$$ is connected in the circuit.
![](https://imagex.cdn.examgoal.net/mox7jptyXfwiL2UaR/pHpxpIaBmr0UyOw3aXGpjsqy7OwNm/CakhEamAmslQpna24ey77W/image.png)
The current $$(I)$$ in the resistor $$(R)$$ can be shown by :

A. ![](https://imagex.cdn.examgoal.net/r2oLjAyvECarCzjJ0/wfpKQumsS3btvi21nYwC2HsbZ4A75/Lvvff8iWHidltEoSgtyzo1/image.png)
B. ![](https://imagex.cdn.examgoal.net/VJVCHOwfNJ7CctQjy/Y4yHTPIYKHSInXuViMr78eaphEJd9/vsZdtcTzYEKp0HaWpJ8bf2/image.png)
C. ![](https://imagex.cdn.examgoal.net/gpTfSmJVL1aCRZ7Iq/aMvIr7axvcjaGMRrzFZNdkCKuSlSV/8cCbLDFsAG54FjWQgW1mVr/image.png)
D. ![](https://imagex.cdn.examgoal.net/JQzYmIy1kxbRBUlhD/KI4RKxcrk9XQQNOS14QQl1AVcwN1a/5GVt7OFNgl7mDDarPf8RJd/image.png)

**Answer:** B

<details><summary>Solution</summary>

We know that a single $$p$$-$$n$$ junction diode connected to an $$a$$-$$c$$ source acts as a half wave rectifier [ Forward biased in one half cycle and reverse biased in the other half cycle ].

</details>

---

### Q222. (JEE MAIN 2008 · easy)

In the circuit below, $$A$$ and $$B$$ represent two inputs and $$C$$ represents the output. 
![](https://imagex.cdn.examgoal.net/AuUk2rVdCTOs6N0ZE/Htu6faadxMwhaWivdgVVu1Hw3dtvi/vXeQxYSpkble7brgAzAbhC/image.png) 
The circuit represents

A. NOR gate
B. AND gate
C. NAND gate
D. OR gate

**Answer:** D

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/cbFj7x8DsrI8mFrxV/3TxmW5e5LS7ccXqXFO0HdhkqkyqqK/EAUSMtjm65VAHb0Nw53GYe/image.png) 

.tg  {border-collapse:collapse;border-spacing:0;border-color:#999;}
.tg td{font-family:Arial, sans-serif;font-size:14px;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:#999;color:#444;background-color:#F7FDFA;}
.tg th{font-family:Arial, sans-serif;font-size:14px;font-weight:normal;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:#999;color:#fff;background-color:#26ADE4;}
.tg .tg-2fkd{font-size:26px;text-align:left}

  
    A
    B
    C
  
  
    1
    1
    1
  
  
    1
    0
    1
  
  
    0
    1
    1
  
  
    0
    0
    0
  

The truth table for the above logic gate is :

This truth table follows the boolean algebra $$C=A+B$$ 

which is for $$OR$$ gate

</details>

---

### Q223. (JEE MAIN 2008 · medium)

A working transistor with its three legs marked $$P,Q$$ and $$R$$ is tested using a multi-meter. No conduction is found between $$P$$ and $$Q$$. By connecting the common (negative) terminal of the multi-meter to $$R$$ and the other (positive) terminal to $$P$$ or $$Q,$$ some resistance is seen on the multi-meter. Which of the following is true for the transistor?

A. It is an $$npn$$ transistor with $$R$$ as base
B. It is an $$pnp$$ transistor with $$R$$ as collector
C. It is an $$pnp$$ transistor with $$R$$ as emitter
D. It is an $$npn$$ transistor with $$R$$ as collector

**Answer:** A

<details><summary>Solution</summary>

It is a $$n$$-$$p$$-$$n$$ transistor with $$R$$ as base.

</details>

---

### Q224. (JEE MAIN 2007 · easy)

If in a $$p$$-$$n$$ junction diode, a square input signal of $$10$$ $$V$$ is applied as shown
![](https://imagex.cdn.examgoal.net/ePEcIRyQIDY9eujQT/3BZ3CCRgmoR8kh9wq7L26HhD5dda0/7nfUcsI8TaZnTzd0EcIrvT/image.png) 
Then the output signal across $${R_L}$$ will be

A. ![](https://imagex.cdn.examgoal.net/C9AiJaJOxPyQrC1PH/doUo7O6XU3gAv365CL8cuZdLGaB5c/phmRS0mh8sgGaEAw5xxgzb/image.png)
B. ![](https://imagex.cdn.examgoal.net/XAREp04OTzkQgrZZw/wQLYaCSJ6QOF9bNJTWLNHhfEMaupO/E8nyaY48genOna2njHvy0L/image.png)
C. ![](https://imagex.cdn.examgoal.net/Sg9PR5D0DBcBRBCAA/ZnNlIHxrnWAAVFCH3P5HkDa222DWc/DxAdTmMhgcs0eQoKk7zKQ6/image.png)
D. ![](https://imagex.cdn.examgoal.net/GCnyo2VHGtY07w3rm/Si61wKLDWjwiqDedSTx86E6bx6MBP/ImjbPIemc9Phu8qoCbeapU/image.png)

**Answer:** A

<details><summary>Solution</summary>

The current will flow through $${R_L}$$ when the diode is forward biased.

</details>

---

### Q225. (JEE MAIN 2007 · easy)

Carbon, silicon and germanium have four valence electrons each. At room temperature which one of the following statements is most appropriate ?

A. The number of free electrons for conduction is significant only in $$Si$$ and $$Ge$$ but small in $$C.$$
B. The number of free conduction electrons is significant in $$C$$ but small in $$Si$$ and $$Ge.$$
C. The number of free conduction electrons is negligibly small in all the three.
D. The number of free electrons for conduction is significant in all the three

**Answer:** A

<details><summary>Solution</summary>

$$Si$$ and $$Ge$$ are semiconductors but $$C$$ is an insulator. Also, the conductivity of $$Si$$ and $$Ge$$ is more than $$C$$ because the valence electrons of $$Si, Ge$$ and $$C$$ lie in third, fourth and second orbit respectively.

</details>

---

### Q226. (JEE MAIN 2006 · medium)

If the lattice constant of this semiconductor is decreased, then which of the following is correct? 
![](https://imagex.cdn.examgoal.net/P2lnhRV0ZlseWdZmn/njlEqm5WI3SG2DIKpC5Ir0NZxPDwz/nW8dHOX6sSGrc5VHIhAknm/image.png)

A. All $${E_c},{E_g},{E_v}$$ increase
B. $${E_c}$$ and $${E_v}$$ increase, but $${E_g}$$ decreases
C. $${E_c}$$ and $${E_v}$$ decrease, but $${E_g}$$ increases
D. All $${E_c},{E_g},{E_v}$$ decrease

**Answer:** C

<details><summary>Solution</summary>

A crystal structure is composed of a unit cell, a set of atoms arranged in a particular way; which is periodically repeated in three dimensions on a lattice. The spacing between unit cells in various directions is called its lattice parameters or constants. Increasing these lattice constants will increase or widen the band-gap $$\left( {Eg} \right)$$, which means more energy would be required by electrons to reach the conduction band from the valence band. automatically $${E_c}$$ and $${E_v}$$ decreases.

</details>

---

### Q227. (JEE MAIN 2006 · easy)

In the following, which one of the diodes is reverse biased?

A. ![](https://imagex.cdn.examgoal.net/eDyB3lXGfpmy4lELL/JPj4pjLUbSLZxyjyXN3BVGf86i9tN/lfT2GLq5JFyGHShKXC3n4v/image.png)
B. ![](https://imagex.cdn.examgoal.net/o7tgdyKN82ivrisiU/DjnZmP6HikPuJ5iNi9VHLiBIbeilZ/9vtHAXJTIq9d89hwwV12lD/image.png)
C. ![](https://imagex.cdn.examgoal.net/PBvNt5rPyHJHcwctC/scQREM0cF3KVwrF4GV5JOnwjTzpRC/1wojG5GogBAamBE5NYyUNE/image.png)
D. ![](https://imagex.cdn.examgoal.net/gg2XPPMLVIOz6QsCr/Q4oTe1YWdwkTZOq4mxiOAOveKNAkW/iKHJcepd1OZDrkKYEuauGb/image.png)

**Answer:** D

<details><summary>Solution</summary>

$$p$$-side connected to low potential and $$n-$$ side is connected to high potential.

</details>

---

### Q228. (JEE MAIN 2006 · easy)

The circuit has two oppositively connected ideal diodes in parallel. What is the current following in the circuit? 

![](https://imagex.cdn.examgoal.net/EH8m3UTq7pjOMIxHe/yIt3QQPagXqHYv6kF5R1EZ50nWwRH/m6LyxooLjNTN0bBkgAWaD2/image.png)

A. $$1.71$$ $$A$$
B. $$2.00$$ $$A$$
C. $$2.31$$ $$A$$
D. $$1.33$$ $$A$$

**Answer:** B

<details><summary>Solution</summary>

$${D_2}$$ is forward biased whereas $${D_1}$$ is reversed biased. 

So effective resistance of the circuit

$$R = 4 + 2 = 6\Omega $$

$$\therefore$$ $$i = {{12} \over 6} = 2\,A$$

</details>

---

### Q229. (JEE MAIN 2006 · easy)

In a common base mode of a transistor, the collector current is $$5.488$$ $$mA$$ for an emitter current of $$5.60mA.$$ The value of the base current amplification factor $$\left( \beta  \right)$$ will be

A. $$49$$
B. $$50$$
C. $$51$$
D. $$48$$

**Answer:** A

<details><summary>Solution</summary>

$${I_C} = 5.488\,mA,\,\,{I_e} = 5.6\,mA,\,{I_B} = {I_E} - {I_C}$$

$$\beta  = {{{I_c}} \over {{I_B}}} = {{5.488} \over {5.6 - 5.485}} = 49$$

</details>

---

### Q230. (JEE MAIN 2006 · medium)

If the ratio of the concentration of electrons to that of holes in a semiconductor is $${7 \over 5}$$ and the ratio of currents is $${7 \over 4},$$ then what is the ratio of their drift velocities?

A. $${5 \over 8}$$
B. $${4 \over 5}$$
C. $${5 \over 4}$$
D. $${4 \over 7}$$

**Answer:** C

<details><summary>Solution</summary>

$${{{I_e}} \over {{I_h}}} = {{n{}_eeA{v_e}} \over {n{}_heA{v_h}}}$$

$$ \Rightarrow {7 \over 4} = {7 \over 5} \times {{{v_e}} \over {{v_h}}}$$

$$ \Rightarrow {{{v_e}} \over {{v_h}}} = {5 \over 4}$$

</details>

---

### Q231. (JEE MAIN 2006 · easy)

A solid which is not transparent to visible light and whose conductivity increases with temperature is formed by

A. Ionic bonding
B. Covalent bonding
C. Vander Waals bonding
D. Metallic bonding

**Answer:** B

<details><summary>Solution</summary>

Van der Waal's bonding is attributed to the attractive forces between molecules of a liquid. The conductivity of semiconductors (covalent bonding) and insulators (ionic bonding) increases with increase in temperature while that of metals (metallic bonding) decreases.

</details>

---

### Q232. (JEE MAIN 2005 · easy)

In a full wave rectifier circuit operating from $$50$$ $$Hz$$ mains frequency, the fundamental frequency in the ripple would be

A. $$25$$ $$Hz$$
B. $$50$$ $$Hz$$
C. $$70.7$$ $$Hz$$
D. $$100$$ $$Hz$$

**Answer:** D

<details><summary>Solution</summary>

Input frequency, $$f = 50\,Hz \Rightarrow T = {1 \over {50}}$$

For full wave rectifier, $${T_1} = {T \over 2} = {1 \over {100}} \Rightarrow {f_1} = 100\,Hz.$$

</details>

---

### Q233. (JEE MAIN 2005 · easy)

In a common base amplifier, the phase difference between the input signal voltage and output voltage is

A. $$\pi $$
B. $${\pi  \over 4}$$
C. $${\pi  \over 2}$$
D. $$0$$

**Answer:** D

<details><summary>Solution</summary>

Zero; In common base amplifier circuit, input and output voltage are in the same phase.

</details>

---

### Q234. (JEE MAIN 2005 · easy)

The electrical conductivity of a semiconductor increases when electromagnetic radiation of wavelength shorter than $$2480$$ $$nm$$ is incident on it. The band gap in $$(eV)$$ for the semiconductor is

A. $$2.5$$ $$eV$$
B. $$1.1$$ $$eV$$
C. $$0.7$$ $$eV$$
D. $$0.5$$ $$eV$$

**Answer:** D

<details><summary>Solution</summary>

Band gap $$=$$ energy of photon of wavelength $$2480$$ $$nm.$$ So,

$$\Delta E = {{hc} \over \lambda }$$

$$ = \left( {{{6.63 \times {{10}^{ - 34}} \times 3 \times {{10}^8}} \over {2480 \times {{10}^{ - 9}}}}} \right) \times {1 \over {1.6 \times {{10}^{ - 19}}}}eV$$

$$ = 0.5\,eV$$

</details>

---

### Q235. (JEE MAIN 2004 · easy)

A piece of copper and another of germanium are cooled  from room temperature to $$77K,$$ the resistance of

A. copper increases and germanium decreases
B. each of them decreases
C. each of them increases
D. copper decreases and germanium increases

**Answer:** D

<details><summary>Solution</summary>

Copper is a conductor,  so its resistance decreases on decreasing temperature as thermal agitation decreases; whereas germanium is semiconductor therefore on decreasing temperature resistance increases.

</details>

---

### Q236. (JEE MAIN 2004 · easy)

The manifestation of band structure in solids is due to

A. Bohr's correspondence principle
B. Pauli's exclusion principle
C. Heisenberg's uncertainty principle
D. Boltzmann's law

**Answer:** B

<details><summary>Solution</summary>

Pauli's exclusion principle.

</details>

---

### Q237. (JEE MAIN 2004 · easy)

When $$p$$-$$n$$ junction diode is forward biased then

A. both the depletion region and barrier height are reduced
B. the depletion region is widened and barrier height is reduced
C. the depletion region is reduced and barrier height is increased
D. both the depletion region and barrier height are increased

**Answer:** A

<details><summary>Solution</summary>

Both the depletion region and barrier height is reduced.

</details>

---

### Q238. (JEE MAIN 2004 · easy)

When $$npn$$ transistor is used as an amplifer

A. electrons move from collector to base
B. holes move from emitter to base
C. electrons move from base to collector
D. holes move from base to emitter

**Answer:** C

<details><summary>Solution</summary>

Electrons move from base to emmitter.

</details>

---

### Q239. (JEE MAIN 2004 · medium)

For a transistor amplifier in common emitter configuration for load impedance of $$1k\,\Omega $$ $$\left( {{h_{fe}} = 50} \right.$$ and $$\left. {{h_{oe}} = 25} \right)$$ the current gain is

A. $$-24.8$$
B. $$-15.7$$
C. $$-5.2$$
D. $$-48.78$$

**Answer:** D

<details><summary>Solution</summary>

In common emitter configuration current gain 

$${A_i} = {{ - h{f_e}} \over {1 + {b_{0c}}{R_L}}}$$

$$ = {{ - 50} \over {1 + 25 \times {{10}^{ - 6}} \times 1 \times {{10}^3}}}$$

$$ =  - 48.78$$

</details>

---

### Q240. (JEE MAIN 2003 · medium)

The difference in the variation of resistance with temperature in a metal and a semiconductor arises essentially due to the difference in the

A. crystal structure
B. variation of the number of charge carries with temperature
C. type of bonding
D. variation of scattering mechanism with temperature

**Answer:** B

<details><summary>Solution</summary>

When the temperature increases, certain bounded electrons become free which tend to promote conductivity. Simultaneously number of collisions between electrons and positive kernels increases

</details>

---

### Q241. (JEE MAIN 2003 · medium)

In the middle of the depletion layer of a reverse- biased $$p$$-$$n$$ junction, the

A. electric field is zero
B. potential is maximum
C. electric field is maximum
D. potential is zero

**Answer:** A

<details><summary>Solution</summary>

As in reverse bias, the current through the $$0000$$ is zero through the electric field is also zero.

</details>

---

### Q242. (JEE MAIN 2003 · easy)

A strip of copper and another of germanium are cooled from room temperature to $$80K.$$ The resistance of

A. each of these decreases
B. copper strip increases and that of germanium decreases
C. copper strip decreases and that of germanium increases
D. each of these increases

**Answer:** C

<details><summary>Solution</summary>

The resistance of metal (like $$Cu$$) decreases with decrease in temperature whereas the resistance of a semi-conductor (like $$Ge$$) increases with decrease in temperature.

</details>

---

### Q243. (JEE MAIN 2002 · easy)

By increasing the temperature, the specific resistance of a conductor and a semiconductor

A. increases for both
B. decreases for both
C. increases, decreases
D. decreases, increases

**Answer:** C

<details><summary>Solution</summary>

Specific resistance is resistivity which is given by 

$$\rho  = {m \over {m{e^2}\,\tau }}$$

where $$n=no.$$ of free electrons per unit volume and $$\tau $$ $$=$$ average relaxation time

**For a conductor** with rise in temperature $$n$$ increases and $$\tau $$ decreases. But decrease in $$\tau $$ is more dominant than increase in $$n$$ resulting an increase in the value of $$\rho $$

**For a semiconductor** with rise in temperature, $$n$$ increases and $$\tau $$ decreases.  But the increase in  $$n$$ is more dominant than decrease in $$\tau $$ resulting in decrease in the value of $$\rho .$$

</details>

---

### Q244. (JEE MAIN 2002 · easy)

At absolute zero, Si acts as

A. non-metal
B. metal
C. insulator
D. none of these

**Answer:** C

<details><summary>Solution</summary>

Pure silicon, at absolute zero, will contain all the electrons in bounded state. The conduction band will be empty. So there will be no free electrons (in conduction band) and holes (in valence band) due to thermal agitation. Pure silicon will act as insulator.

</details>

---

### Q245. (JEE MAIN 2002 · easy)

The energy band gap is maximum in

A. metals
B. superconductors
C. insulator
D. semiconductor

**Answer:** C

<details><summary>Solution</summary>

The energy band gap is maximum in insulators.

</details>

---

### Q246. (JEE MAIN 2002 · easy)

The part of a transistor which is most heavily doped to produce large number of majority carriers is

A. emmiter
B. base
C. collector
D. can be any of the above three

**Answer:** A

<details><summary>Solution</summary>

Emitter sends the majority charge carries towards the collector. Therefore emitter is most heavily doped.

</details>

---

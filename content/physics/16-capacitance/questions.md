# Capacitance — Previous-Year Questions

_191 questions · scraped from ExamSide_

### Q1. (JEE MAIN 2026 · medium)

A parallel plate capacitor is having separation between plates 0.885 mm . It has a capacitance of $1 \mu \mathrm{~F}$ when the space between the plates is filled with an insulating material of resistivity $1 \times 10^{13} \Omega \mathrm{~m}$ and resistance $17.7 \times 10^{14} \Omega$. Relative permittivity of the insulating material is $\alpha \times 10^7$. The value of $\alpha$ is $\_\_\_\_$ .

(Take permittivity of free space $=8.85 \times 10^{-12} \mathrm{~F} / \mathrm{m}$ )


**Answer:** 2

<details><summary>Solution</summary>

The resistance of a conductor of length d and cross-sectional area A is :

$$ \mathrm{R}=\frac{\rho \mathrm{d}}{\mathrm{~A}} $$

Where, $\rho$ is the resistivity of the material.

The capacitance of a parallel plate capacitor with plate separation d and area A is :

$$ C=\frac{\epsilon A}{d}=\frac{\epsilon_{\mathrm{r}} \epsilon_0 A}{d} $$

$$\Rightarrow $$ $\mathrm{R} \times \mathrm{C}=\left(\frac{\rho \mathrm{d}}{\mathrm{A}}\right) \times\left(\frac{\epsilon_{\mathrm{r}} \epsilon_0 \mathrm{~A}}{\mathrm{~d}}\right)$

$$\Rightarrow $$ $\mathrm{RC}=\rho \epsilon_{\mathrm{r}} \epsilon_0$

$$\Rightarrow $$ $$ \epsilon_{\mathrm{r}}=\frac{\mathrm{RC}}{\rho \epsilon_0} $$

The resistance of material is $\mathrm{R}=17.7 \times 10^{14} \Omega$.

The capacitance is $\mathrm{C}=1 \mu \mathrm{~F}=1 \times 10^{-6} \mathrm{~F}$

The resistivity is $\rho=1 \times 10^{13} \Omega \mathrm{~m}$

And the permittivity of free space is $\epsilon_0=8.85 \times 10^{-12} \mathrm{~F} / \mathrm{m}$

Putting the values for relative permittivity,

$$ \epsilon_{\mathrm{r}}=\frac{\left(17.7 \times 10^{14}\right) \times\left(1 \times 10^{-6}\right)}{\left(1 \times 10^{13}\right) \times\left(8.85 \times 10^{-12}\right)} $$

$$\Rightarrow $$ $\epsilon_{\mathrm{r}}=\frac{17.7 \times 10^8}{8.85 \times 10^1}$

$$\Rightarrow $$ $$ \epsilon_{\mathrm{r}}=2 \times 10^7=\alpha \times 10^7 \Rightarrow \alpha=2 $$

Therefore, the value of $\alpha$ is 2 .

</details>

---

### Q2. (JEE MAIN 2026 · medium)

The stored charge in the capacitor in steady state of the following circuit is $\_\_\_\_$ $\mu \mathrm{C}$.

![](https://app-content.cdn.examgoal.net/image/6y3zli1mnsj0jdx/9aaeefb0-35ae-4bb6-ae7d-a1c762a45897/afed3550-34a6-11f1-8461-75c223c4ecce/file-6y3zli1mnsj0jdy.png)


**Answer:** 200

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/6y3zli1mo308ffq/df9f07b6-7473-48bb-9343-8a977687c8f5/dd09cc60-3a69-11f1-a0ae-9da33830bb19/file-6y3zli1mo308ffr.webp)

When a capacitor is connected to a DC source, it begins to charge. In steady state the capacitor is fully charged, so it acts as an open circuit, i.e., no current flows through the branch containing the capacitor. Current only flows through the closed resistive loops of the circuit.

To find the voltage across the capacitor, we first need the total current from the 12 V battery.

Since no current flows through the capacitor, the $\mathrm{R}_7=10 \Omega$ resistor in that branch also carries no current.

![](https://app-content.cdn.examgoal.net/image/6y3zli1mo30a9sb/c95f6aaf-8012-454a-8d57-dd57ef58f10f/104ad4c0-3a6a-11f1-a0ae-9da33830bb19/file-6y3zli1mo30a9sc.png)

The resistors $\mathrm{R}_8=4 \Omega, \mathrm{R}_4=4 \Omega$ and $\mathrm{R}_6=2 \Omega$ are in series

$$ \mathrm{R}_{4,6,8}=\mathrm{R}_4+\mathrm{R}_6+\mathrm{R}_8=(4+4+2) \Omega=10 \Omega $$

The resistor $\mathrm{R}_5=10 \Omega$ is in parallel with the combination $\mathrm{R}_{4,6,8}$.

$$ \begin{aligned} \frac{1}{\mathrm{R}_{5,(4,6,8)}}= & \frac{1}{\mathrm{R}_5}+\frac{1}{\mathrm{R}_{4,6,8}}=\frac{1}{10}+\frac{1}{10}=\frac{2}{10} \\ & \Rightarrow \mathrm{R}_{5,(4,6,8)}=5 \Omega \end{aligned} $$

Now, $\mathrm{R}_2=5 \Omega, \mathrm{R}_{5,(4,6,8)}=5 \Omega$, and $\mathrm{R}_3=2 \Omega$ are in series.

$$ \mathrm{R}_{2,(5,(4,6,8)), 3}=\mathrm{R}_2+\mathrm{R}_{5,(4,6,8)}+\mathrm{R}_3=5 \Omega+5 \Omega+2 \Omega=12 \Omega $$

This $\mathrm{R}_{2,(5,(4,6,8)), 3}=12 \Omega$ is in parallel with $\mathrm{R}_1=12 \Omega$.

$$ \mathrm{R}_{\mathrm{eq}}=\frac{\mathrm{R}_{2,(5,(4,6,8)), 3} \times \mathrm{R}_1}{\mathrm{R}_{2,(5,(4,6,8)), 3}+\mathrm{R}_1}=\frac{12 \times 12}{12+12}=6 \Omega $$

The total resistance across 12 V battery is $\mathrm{R}_{\mathrm{eq}}=6 \Omega$.

So, using Ohm's law the total current from source is,

$$ I_{\text {total }}=\frac{V}{R_{\mathrm{eq}}}=\frac{12}{6}=2 \mathrm{~A} $$

This current divides equally between $\mathrm{R}_1$ and the rest of the circuit (since both branches are $12 \Omega$ ).

Current entering the $\mathrm{R}_2$ branch $\mathrm{I}_2=1 \mathrm{~A}$.

This 1 A current reaches the node at $\mathrm{R}_5$ and divides between $\mathrm{R}_5=10 \Omega$ and the $\mathrm{R}_4-\mathrm{R}_8-\mathrm{R}_6$ branch $(10 \Omega)$.

So, current through $\mathrm{R}_8$ is $\mathrm{I}_8=0.5 \mathrm{~A}$.

The potential difference across the capacitor is equal to the potential difference across the branch it is connected to in parallel.

$$ \begin{gathered} \mathrm{V}_{\mathrm{C}}=\mathrm{I}_8 \times \mathrm{R}_8 \\ \mathrm{~V}_{\mathrm{C}}=0.5 \times 4=2 \mathrm{~V} \end{gathered} $$

The formula for charge stored in a capacitor is :

$$ \mathrm{Q}=\mathrm{CV}_{\mathrm{C}} $$

The capacitance is $\mathrm{C}=100 \mu \mathrm{~F}=100 \times 10^{-6} \mathrm{~F}=10^{-4} \mathrm{~F}$ and the voltage across it is $\mathrm{V}_{\mathrm{C}}=2 \mathrm{~V}$ Putting the values,

$$ Q=\left(10^{-4}\right) \times 2 $$

$$\Rightarrow $$ $$ Q=2 \times 10^{-4} C=200 \times 10^{-6} C $$

Therefore, the energy stored in the capacitor at steady state is $200 \mu \mathrm{C}$.

</details>

---

### Q3. (JEE MAIN 2026 · medium)

The space between the plates of a parallel plate capacitor of capacitance C (without any dielectric) is now filled with three dielectric slabs of dielectric constants $K_1=2, K_2=3$ and $K_3=5$ (as shown in figure). If new capacitance is $\frac{n}{3} C$ then the value of $n$ is $\_\_\_\_$ .

![](https://app-content.cdn.examgoal.net/image/6y3zli1ml8vz9k7/dfe2845f-eee2-4d0d-bff9-bf6509fe6d6a/4775d370-0241-11f1-88dd-c7214e4b90e3/file-6y3zli1ml8vz9k8.png)


**Answer:** 8

<details><summary>Solution</summary>

The capacitance of a parallel plate capacitor without any dielectric is given by:

$$ C=\frac{\epsilon_0 A}{d} $$

where A is the area of the plates and d is the separation between them.

![](https://app-content.cdn.examgoal.net/image/6y3zli1mlv06o3k/545a811a-f20a-4dbe-82c8-cc16f92f6b95/f8287800-0e6a-11f1-abf7-f1968606dbe1/file-6y3zli1mlv06o3l.png)

Capacitor $\mathrm{C}_1$

Dielectric constant $\mathrm{K}_1=2$.

Thickness $\mathrm{d}_1=\frac{\mathrm{d}}{2}$.

Area $\mathrm{A}_1=\mathrm{A}$

So, the capacitance is;

$$ C_1=\frac{K_1 \epsilon_0 A_1}{d_1}=\frac{2 \epsilon_0 A}{d / 2}=4\left(\frac{\epsilon_0 A}{d}\right)=4 C $$

Capacitor $\mathrm{C}_2$

Dielectric constant $\mathrm{K}_2=3$.

Thickness $\mathrm{d}_2=\frac{\mathrm{d}}{2}$.

Area $\mathrm{A}_1=\mathrm{A} / 2$

So, the capacitance is;

$\mathrm{C}_2=\frac{\mathrm{K}_2 \epsilon_0 \mathrm{~A}_2}{\mathrm{~d}_2}=\frac{3 \epsilon_0(\mathrm{~A} / 2)}{\mathrm{d} / 2}=3\left(\frac{\epsilon_0 \mathrm{~A}}{\mathrm{~d}}\right)=3 \mathrm{C}$

Capacitor $\mathrm{C}_3$

Dielectric constant $\mathrm{K}_3=5$.

Thickness $\mathrm{d}_3=\frac{\mathrm{d}}{2}$.

Area $\mathrm{A}_2=\mathrm{A} / 2$

So, the capacitance is;

$$ \mathrm{C}_3=\frac{\mathrm{K}_3 \epsilon_0 \mathrm{~A}_3}{\mathrm{~d}_3}=\frac{5 \epsilon_0(\mathrm{~A} / 2)}{\mathrm{d} / 2}=5\left(\frac{\epsilon_0 \mathrm{~A}}{\mathrm{~d}}\right)=5 \mathrm{C} $$

Capacitors $C_2$ and $C_3$ are in parallel.

$$ C_{23}=C_2+C_3 $$

$$\Rightarrow $$ $$ C_{23}=3 C+5 C=8 C $$

This combined section $\left(\mathrm{C}_{23}\right)$ is in series with the first capacitor $\left(\mathrm{C}_1\right)$.

$\frac{1}{\mathrm{C}_{\mathrm{eq}}}=\frac{1}{\mathrm{C}_1}+\frac{1}{\mathrm{C}_{23}}$

$$\Rightarrow $$ $\frac{1}{\mathrm{C}_{\mathrm{eq}}}=\frac{1}{4 \mathrm{C}}+\frac{1}{8 \mathrm{C}}$

$$\Rightarrow $$ $\frac{1}{C_{\mathrm{eq}}}=\frac{2+1}{8 C}=\frac{3}{8 C}$

$$\Rightarrow $$ $$ C_{\mathrm{eq}}=\frac{8 C}{3}=\frac{n}{3} C \Rightarrow n=8 $$

Therefore, the value of n is 8 . Hence, the correct answer is 8 .

</details>

---

### Q4. (JEE MAIN 2026 · easy)

A capacitor $P$ with capacitance $10 \times 10^{-6} \mathrm{~F}$ is fully charged with a potential difference of 6.0 V and disconnected from the battery. The charged capacitor $P$ is connected across another capacitor $Q$ with capacitance $20 \times 10^{-6} \mathrm{~F}$. The charge on capacitor $Q$ when equilibrium is established will be $\alpha \times 10^{-5} C$ (assume capacitor $Q$ does not have any charge initially), the value of $\alpha$ is $\_\_\_\_$ .


**Answer:** 4

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/6y3zli1mlxkb4r3/e6a12551-ce87-4434-bc7b-98f1cbd3670f/3c2415f0-0fd3-11f1-bab8-fd52fb127467/file-6y3zli1mlxkb4r4.png)

When capacitor P is fully charged by the 6.0 V battery, it stores an initial amount of charge ( $\mathrm{Q}_{\text {initial }}$ ).

$$ Q=C \cdot V $$

Given the values for capacitor $P$ the capacitance is $C_P=10 \times 10^{-6} \mathrm{~F}$

$$ Q_{\text {initial }}=\left(10 \times 10^{-6}\right) \times 6.0 \mathrm{C} $$

$$\Rightarrow $$ $$ Q_{\text {initial }}=60 \times 10^{-6} \mathrm{C} $$

After being disconnected from the battery, capacitor $P$ is connected across an initially uncharged capacitor $Q$.

![](https://app-content.cdn.examgoal.net/image/6y3zli1mlxkd23j/ba148d56-38bd-4161-ac68-8a7d38ac25a6/71b576f0-0fd3-11f1-bab8-fd52fb127467/file-6y3zli1mlxkd23k.png)

The charges flow from P to Q until both capacitors reach the same electrical potential.

According to the law of conservation of charge, the total charge in the system remains constant :

$$ Q_{\text {total }}=Q_{\text {initial }}=60 \times 10^{-6} \mathrm{C} $$

In a parallel connection, the equivalent capacitance ( $\mathrm{C}_{\mathrm{eq}}$ ) is the sum of the individual capacitances :

$$ C_{\mathrm{eq}}=C_{\mathrm{P}}+C_{\mathrm{Q}} $$

$$\Rightarrow $$ $C_{\mathrm{eq}}=\left(10 \times 10^{-6}\right)+\left(20 \times 10^{-6}\right)$

$$\Rightarrow $$ $C_{\mathrm{eq}}=30 \times 10^{-6} \mathrm{~F}$

$$\Rightarrow $$ $\mathrm{V}_{\text {common }}=\frac{\mathrm{Q}_{\text {total }}}{\mathrm{C}_{\mathrm{eq}}}$

$$\Rightarrow $$ $$ \mathrm{V}_{\text {common }}=\frac{60 \times 10^{-6}}{30 \times 10^{-6}} \mathrm{~V}=2.0 \mathrm{~V} $$

The final charge $\left(\mathrm{Q}_{\mathrm{Q}}\right)$ using the standard capacitor formula :

$$ \mathrm{Q}_{\mathrm{Q}}=\mathrm{C}_{\mathrm{Q}} \cdot \mathrm{~V}_{\text {common }} $$

$$\Rightarrow $$ $\mathrm{Q}_{\mathrm{Q}}=\left(20 \times 10^{-6}\right) \times 2.0 \mathrm{C}$

$$\Rightarrow $$ $$ \mathrm{Q}_{\mathrm{Q}}=40 \times 10^{-6} \mathrm{C} $$

So, the charge on capacitor Q will be $4 \times 10^{-5} \mathrm{C}$.

$$ \alpha \times 10^{-5} \mathrm{C}=4.0 \times 10^{-5} \mathrm{C} \Rightarrow \alpha=4 $$

</details>

---

### Q5. (JEE MAIN 2026 · easy)

A sphere of capacitance 100 pF is charged to a potential of 100 V . Another identical uncharged metal sphere is brought in contact with the charged sphere, then the change in the total energy stored on these spheres, when they touch is $\alpha \times 10^{-7} \mathrm{~J}$. The value of $\alpha$ is $\_\_\_\_$ .

(combined capacitance of spheres is 200 pF )

A. 5
B. $\frac{5}{2}$
C. $\frac{7}{2}$
D. $\frac{9}{2}$

**Answer:** B

<details><summary>Solution</summary>

The work done in charging a capacitor is stored as electrostatic potential energy. If a charge dq is moved to a capacitor of capacitance C at potential $\mathrm{V}=\mathrm{q} / \mathrm{C}$, the work dW is:

$$ \mathrm{dW}=\mathrm{Vdq}=\frac{\mathrm{q}}{\mathrm{C}} \mathrm{dq} $$

Integrating from $\mathrm{q}=0$ to total charge $\mathrm{q}=\mathrm{Q}$ :

$$ \mathrm{U}=\int_0^{\mathrm{Q}} \frac{\mathrm{q}}{\mathrm{C}} \mathrm{dq}=\frac{1}{\mathrm{c}} \int_0^{\mathrm{Q}} \mathrm{qdq}=\frac{\mathrm{Q}^2}{2 \mathrm{C}} $$

Using $\mathrm{Q}=\mathrm{CV}$,

$$ \mathrm{U}=\frac{1}{2} \mathrm{CV}^2 $$

Initially, only the first sphere ( $\mathrm{C}_1=100 \mathrm{pF}$ ) is charged to $\mathrm{V}_1=100 \mathrm{~V}$.

$$ U_i=\frac{1}{2} C_1 V_1^2 $$

$$\Rightarrow $$ $U_i=\frac{1}{2} \times\left(100 \times 10^{-12}\right) \times(100)^2$

$$\Rightarrow $$ $$ \mathrm{U}_{\mathrm{i}}=\frac{1}{2} \times 10^{-10} \times 10^4=0.5 \times 10^{-6} \mathrm{~J}=5 \times 10^{-7} \mathrm{~J} $$

Finally, when the spheres touch, they share charge until they reach a common potential $\mathrm{V}_{\mathrm{c}}$.

Since the spheres are identical ( $\mathrm{C}_1=\mathrm{C}_2=100 \mathrm{pF}$ ), the charge Q is shared equally, and

$$ \mathrm{V}_{\mathrm{c}}=\frac{\text { Total Charge }}{\text { Total Capacitance }}=\frac{\mathrm{C}_1 \mathrm{~V}_1+0}{\mathrm{C}_1+\mathrm{C}_2}=\frac{\mathrm{V}_1}{2}=50 \mathrm{~V} . $$

So, the final energy is,

$$ U_f=\frac{1}{2}\left(C_1+C_2\right) V_c^2 $$

$$\Rightarrow $$ $U_f=\frac{1}{2} \times\left(200 \times 10^{-12}\right) \times(50)^2$

$$\Rightarrow $$ $$ U_f=100 \times 10^{-12} \times 2500=2.5 \times 10^{-7} J $$

So, the change in energy is,

$$ \Delta U=U_i-U_f $$

$$\Rightarrow $$ $\Delta \mathrm{U}=5 \times 10^{-7} \mathrm{~J}-2.5 \times 10^{-7} \mathrm{~J}=2.5 \times 10^{-7} \mathrm{~J}=\alpha \times 10^{-7} \mathrm{~J}$

$\Rightarrow \alpha=2.5=\frac{5}{2}$

</details>

---

### Q6. (JEE MAIN 2026 · easy)

Under steady state condition the potential difference across the capacitor in the circuit is $\_\_\_\_$ V.

![](https://app-content.cdn.examgoal.net/image/6y3zli1mntzn1wz/3d16be45-484a-49c3-b1a9-eb6c9fd51182/7cc1cc30-3574-11f1-885a-a9439bac298a/file-6y3zli1mntzn1x0.png)

A. 0.5
B. 1.5
C. 0
D. 2

**Answer:** A

<details><summary>Solution</summary>

In a DC circuit, at steady state a capacitor is fully charged and it acts as an open circuit i.e., no current flows through the branch containing the capacitor.

The circuit simplifies to a single loop consisting of the 2 V battery, the $6 \Omega$ resistor, and the $2 \Omega$ resistor.

![](https://app-content.cdn.examgoal.net/image/6y3zli1mo8qp1es/326a2d2b-eea9-416d-b0f0-dddb594a3797/43905240-3d91-11f1-a2f5-3791f5a1f877/file-6y3zli1mo8qp1et.png)

As both the resistors are in series,

$$ \mathrm{R}_{\text {total }}=6 \Omega+2 \Omega=8 \Omega $$

The steady-state current i flowing through this main loop is:

$$ \mathrm{I}=\frac{\mathrm{V}}{\mathrm{R}_{\text {total }}}=\frac{2}{8}=0.25 \mathrm{~A} $$

The capacitor branch is connected in parallel with the $2 \Omega$ resistor. Therefore, the potential difference across it is equal to the potential difference across the $2 \Omega$ resistor.

$$ \mathrm{V}_{\mathrm{BE}}=\mathrm{i} \times 2 \Omega=0.25 \times 2 \Omega=0.5 \mathrm{~V} $$

The total potential difference $\mathrm{V}_{\mathrm{BE}}$ is equal to that between the capacitor and the $4 \Omega$ resistor. Since there is no current flowing through BE in steady state, the potential drop across the $4 \Omega$ resistor is:

$$ \mathrm{V}_4=\mathrm{i}_{\mathrm{BE}} \times 4 \Omega=0 \times 4=0 \mathrm{~V} $$

Therefore, the entire potential difference of BE is equal to that across the capacitor:

$$ V_C=V_{B E}=0.5 \mathrm{~V} $$

Therefore, the potential difference across the capacitor is 0.5 V . 

Thus, the correct option is (A).

</details>

---

### Q7. (JEE MAIN 2026 · medium)

From the circuit given below, the capacitance between terminals $A$ and $B$ shown in the circuit is $\_\_\_\_$ $\mu \mathrm{F}$.

(take $C_1=C_2=C_3=1 \mu \mathrm{~F}$ and $C_4=2 \mu \mathrm{~F}$.)

![](https://app-content.cdn.examgoal.net/image/6y3zli1mnuipkeh/2cde0bbd-ccde-453f-a11d-45ba8bcbdf94/101bf790-35bf-11f1-bedb-8be0f67d0034/file-6y3zli1mnuipkei.png)

A. 2
B. 7/2
C. 7/3
D. 5/2

**Answer:** A

<details><summary>Solution</summary>

Let the node between $\mathrm{C}_1$ and $\mathrm{C}_2$ be X ,

![](https://app-content.cdn.examgoal.net/image/6y3zli1modav4b7/98ec051d-5f44-49e2-b0e7-07c0892d8e14/45d6fe30-4013-11f1-8065-97806623b8c7/file-6y3zli1modav4b8.png)

The wire (short circuit) connecting terminal A to node between $\mathrm{C}_2$ and $\mathrm{C}_3$. Thus, this node is at the same potential as A.

So, capacitor $\mathrm{C}_1$ is connected between A and X .

The capacitor $\mathrm{C}_2$ is connected between A and X .

The capacitor $C_3$ is connected between $A$ and $B$.

The capacitor $\mathrm{C}_4$ is connected between X and B .

So, the simplified circuit is,

![](https://app-content.cdn.examgoal.net/image/6y3zli1modaxhor/e55fe74b-b3c7-4f91-908f-184267a1dd36/87ca89b0-4013-11f1-8065-97806623b8c7/file-6y3zli1modaxhos.png)

Given values of capacitances are, $\mathrm{C}_1=1 \mu \mathrm{~F}, \mathrm{C}_2=1 \mu \mathrm{~F}, \mathrm{C}_3=1 \mu \mathrm{~F}$ and $\mathrm{C}_4=2 \mu \mathrm{~F}$

Both $\mathrm{C}_1$ and $\mathrm{C}_2$ are connected between point A and point X in parallel.

The equivalent capacitance $\mathrm{C}_{\mathrm{AX}}$ is :

$$ C_{A X}=C_1+C_2 $$

$$\Rightarrow $$ $$ C_{A X}=1 \mu F+1 \mu F=2 \mu F $$

Now, the combination $\mathrm{C}_{\mathrm{AX}}$ is in series with $\mathrm{C}_4$ because the charge must flow through $\mathrm{C}_{\mathrm{AX}}$ to reach $\mathrm{C}_4$. So, the equivalent capacitance ( $\mathrm{C}^{\prime}$ ) is

$$ \frac{1}{\mathrm{C}^{\prime}}=\frac{1}{\mathrm{C}_{\mathrm{AX}}}+\frac{1}{\mathrm{C}_4} $$

$$\Rightarrow $$ $\frac{1}{\mathrm{C}^{\prime}}=\frac{1}{2}+\frac{1}{2}=1$

$$\Rightarrow $$ $$ \mathrm{C}^{\prime}=1 \mu \mathrm{~F} $$

The entire top branch ( $C^{\prime}$ ) is now in parallel with $C_3$, as both are connected across the main terminals $A$ and $B$.

The total equivalent capacitance $\mathrm{C}_{\mathrm{eq}}$ is :

$$ C_{\mathrm{eq}}=C^{\prime}+C_3 $$

$$\Rightarrow $$ $\mathrm{C}_{\mathrm{eq}}=1 \mu \mathrm{~F}+1 \mu \mathrm{~F}$

$$\Rightarrow $$ $$ \mathrm{C}_{\mathrm{eq}}=2 \mu \mathrm{~F} $$

Therefore, the equivalent capacitance between A and B is $2 \mu \mathrm{~F}$. 

Thus, the correct option is (A).

</details>

---

### Q8. (JEE MAIN 2026 · medium)

A parallel plate air capacitor is connected to a battery. The plates are pulled apart at uniform speed $v$. If $x$ is the separation between the plates at any instant, then the time rate of change of electrostatic energy of the capacitor is proportional to $x^\alpha$, where $\alpha$ is $\_\_\_\_$ .

A. -2
B. 1
C. -1
D. 2

**Answer:** A

<details><summary>Solution</summary>

The electrostatic energy $(U)$ stored in a capacitor connected to a battery of constant voltage $V$ is given by :

$$ \mathrm{U}=\frac{1}{2} \mathrm{CV}^2 $$

The capacitance $(\mathrm{C})$ of a parallel plate capacitor with plate area A and separation x is :

$$ \mathrm{C}=\frac{\epsilon_0 \mathrm{~A}}{\mathrm{x}} $$

Substituting into the energy formula :

$$ U=\frac{1}{2}\left(\frac{\epsilon_0 A}{x}\right) V^2=\frac{\epsilon_0 A V^2}{2 x} $$

We need to find the time rate of change of energy, which is the derivative of $U$ with respect to time ( $t$ ) :

$$ \frac{\mathrm{dU}}{\mathrm{dt}}=\frac{\mathrm{d}}{\mathrm{dt}}\left(\frac{\epsilon_0 \mathrm{AV}^2}{2 \mathrm{x}}\right) $$

Since $\epsilon_0, \mathrm{~A}$, and $V$ are constants :

$$ \frac{d U}{d t}=\frac{\epsilon_0 A V^2}{2} \frac{d}{d t}\left(\frac{1}{x}\right) $$

$$\Rightarrow $$ $$ \frac{d U}{d t}=\frac{\epsilon_0 A V^2}{2}\left(-\frac{1}{x^2}\right) \frac{d x}{d t} $$

The plates are pulled apart at a uniform speed v , which means $\frac{\mathrm{dx}}{\mathrm{dt}}=\mathrm{v}$ (a constant).

$$ \frac{d U}{d t}=-\left(\frac{\epsilon_0 A V^2 v}{2}\right) \frac{1}{x^2} $$

So, the rate of change of energy is proportional to $\frac{1}{x^2}$ :

$$ \frac{d U}{d t} \propto x^{-2} \Rightarrow x^{-2}=x^a \Rightarrow a=-2 $$

Therefore, the value of a is -2 . 

Thus, the correct option is (A).

</details>

---

### Q9. (JEE MAIN 2026 · medium)

A parallel plate air capacitor has a capacitance $C$. When it is half filled as shown in figure with a dielectric constant $K = 5$, the percentage increase in the capacitance is ________.

![](https://app-content.cdn.examgoal.net/image/6y3zli1mnrk33os/1ac7fca7-1170-4de3-a0ed-b94ba8a1cd4d/17b50ac0-341e-11f1-b6b2-bf17a61cc83e/file-6y3zli1mnrk33ot.png)

A. 33.34
B. 66.67
C. 200
D. 400

**Answer:** B

<details><summary>Solution</summary>

For a parallel plate capacitor with plate area $A$, separation $d$, and air (or vacuum) between the plates, the capacitance is given by :

$$ \mathrm{C}=\frac{\epsilon_0 \mathrm{~A}}{\mathrm{~d}} $$

![](https://app-content.cdn.examgoal.net/image/6y3zli1mon05fjr/7f86a020-4d9c-4be0-896b-78fbd2ed73f9/36af8070-4569-11f1-a090-2f49797ebef7/file-6y3zli1mon05fjs.png)

For a parallel plate capacitor with plate area A , separation d , and dielectric material with dielectric constant K between the plates, the capacitance is given by :

$$ C^{\prime}=\frac{K \epsilon_0 A}{d} $$

When a dielectric slab of thickness $t=\frac{d}{2}$ and dielectric constant $K=5$ is inserted, the system is with two capacitors connected in series :

![](https://app-content.cdn.examgoal.net/image/6y3zli1mon073r2/73745cca-8331-46a4-8218-6ebd16f05180/6530dde0-4569-11f1-a090-2f49797ebef7/file-6y3zli1mon073r3.png)

Capacitor 1 ($C_1$) is filled with dielectric, thickness $d_1 = \frac{d}{2}$, and dielectric constant $K_1 = 5$.

So, the capacitance of capacitor 1 is

$$C_1 = \frac{K_1\,\epsilon_0\,A}{d/2} = \frac{2K\,\epsilon_0\,A}{d} = 2KC = 2 \times 5C = 10C$$

Capacitor 2 ($C_2$) is filled with air, thickness $d_2 = \frac{d}{2}$, and dielectric constant $K_2 = 1$.

So, the capacitance of capacitor 2 is

$$C_2 = \frac{K_2\,\epsilon_0\,A}{d/2} = \frac{2K_2\,\epsilon_0\,A}{d} = 2K_2C = 2 \times 1C = 2C$$

For capacitors in series, the equivalent capacitance $C_{\text{new}}$ is:

$$\frac{1}{C_{\text{new}}} = \frac{1}{C_1} + \frac{1}{C_2}$$

$$\frac{1}{C_{\text{new}}} = \frac{1}{10C} + \frac{1}{2C} = \frac{1+5}{10C} = \frac{6}{10C}$$

$$C_{\text{new}} = \frac{10}{6}C = \frac{5}{3}C \approx 1.6667C$$

So, the percentage increase in capacitance is,

$$\Delta\% = \left(\frac{C_{\text{new}} - C}{C}\right) \times 100$$

$$\Delta\% = \left(\frac{\frac{5}{3}C - C}{C}\right) \times 100 = \frac{2}{3} \times 100 \approx 66.67\%$$

Therefore, the percentage increase in capacitance is $66.67\%$. Thus, the correct option is (B).

</details>

---

### Q10. (JEE MAIN 2026 · medium)

**Identify the correct statements :**

A. Effective capacitance of a series combination of capacitors is always smaller than the smallest capacitance of the capacitor in the combination.

B. When a dielectric medium is placed between the charged plates of a capacitor, displacement of charges cannot occur due to insulation property of dielectric.

C. Increasing of area of capacitor plate or decreasing of thickness of dielectric is an alternate method to increase the capacitance.

D. For a point charge, concentric spherical shells centered at the location of the charge are equipotential surfaces.

Choose the **correct** answer from the options given below :

A. A, C and D Only
B. A, B and C Only
C. B and D Only
D. C and D Only

**Answer:** A

<details><summary>Solution</summary>

In a series combination, the effective capacitance ( $\mathrm{C}_{\mathrm{eff}}$ ) is given by :

$$ \frac{1}{\mathrm{C}_{\mathrm{eff}}}=\frac{1}{\mathrm{C}_1}+\frac{1}{\mathrm{C}_2}+\cdots+\frac{1}{\mathrm{C}_{\mathrm{n}}} $$

Mathematically, the sum of reciprocals always results in a total value that is less than any individual component. Hence, statement (A) is correct.

While dielectrics are insulators and do not allow the flow of current (conduction), they absolutely allow the displacement of charges. Under an external electric field, the molecules in a dielectric polarize, i.e., their positive and negative charges shift slightly in opposite directions. This is known as dielectric polarization.

![](https://app-content.cdn.examgoal.net/image/6y3zli1mlby7sl3/c5f73b3a-a64f-4374-a68d-23a6577c92aa/60d60870-03f0-11f1-a285-8fe590341dac/file-6y3zli1mlby7sl4.webp)

Hence, the statement (B) is incorrect.

The capacitance $(C)$ of a parallel plate capacitor is given by:

$$ C=\frac{\kappa \epsilon_0 A}{d} $$

Where A is the area and d is the distance (thickness of dielectric).

If A increases, C increases $(\mathrm{C} \propto \mathrm{A})$.

If d decreases, C increases $\left(\mathrm{C} \propto \frac{1}{\mathrm{~d}}\right)$.

Hence, the statement (C) is correct.

The potential ( $V$ ) due to a point charge is $V=\frac{\mathrm{kq}}{\mathrm{r}}$. This means the potential depends only on the distance ( $r$ ) from the charge. For a fixed r , the potential is constant. All points at a constant distance r from a center form a spherical shell. Therefore, these concentric shells are equipotential surfaces.

Hence, the statement (D) is correct.

Statements A, C, and D are true, while statement B is false. Hence, the correct option is (A).

</details>

---

### Q11. (JEE MAIN 2026 · medium)

Three parallel plate capacitors each with area $A$ and separation $d$ are filled with two dielectric ( $k_1$ and $k_2$ ) in the following fashion. Which of the following is true?

$$ \left(k_1>k_2\right) $$

![](https://app-content.cdn.examgoal.net/image/6y3zli1ml99ugbq/15fcd1a2-8eac-43df-9580-d556f5413d18/8172bc60-0277-11f1-bf92-8d689bc79bfa/file-6y3zli1ml99ugbr.png)

A. $C_C>C_B>C_A$
B. $C_B>C_C>C_A$
C. $C_A>C_C>C_B$
D. $C_C>C_A>C_B$

**Answer:** C

<details><summary>Solution</summary>

The capacitance of a parallel plate capacitor is $C=\frac{k \epsilon_0 A}{d}$, where $k$ is the dielectric constant of the material, $A$ is the area of the plate and d is the separation between the plates.

When capacitors are in parallel then the equivalent capacitance is given as

$$ C_{e q}=C_1+C_2+\cdots+C_n $$

When capacitors are in series then the equivalent capacitance is given as

$$ \frac{1}{\mathrm{C}_{\mathrm{eq}}}=\frac{1}{\mathrm{C}_1}+\frac{1}{\mathrm{C}_2}+\cdots+\frac{1}{\mathrm{C}_n} $$

Let $\mathrm{C}_0=\frac{\epsilon_0 \mathrm{~A}}{\mathrm{~d}}$.

For Capacitor (A)

![](https://app-content.cdn.examgoal.net/image/6y3zli1mljaqh4v/f83cf6c6-2096-448d-962b-f17b3e845670/d275ccf0-07fa-11f1-a513-671ec3d625a9/file-6y3zli1mljaqh4w.png)

The capacitance, $C_{A 1}=\frac{\mathrm{k}_1 \epsilon_0 \mathrm{~A}}{\mathrm{~d} / 2}=\frac{2 \mathrm{k}_1 \epsilon_0 \mathrm{~A}}{\mathrm{~d}}=2 \mathrm{k}_1 \mathrm{C}_0$

The capacitance, $C_{A 2}=\frac{k_1 \epsilon_0\left(\frac{A}{2}\right)}{d / 2}=\frac{k_1 \epsilon_0 A}{d}=k_1 C_0$

The capacitance, $\mathrm{C}_{\mathrm{A} 3}=\frac{\mathrm{k}_2 \epsilon_0 \mathrm{~A} / 2}{\mathrm{~d} / 2}=\frac{\mathrm{k}_2 \epsilon_0 \mathrm{~A}}{\mathrm{~d}}=\mathrm{k}_2 \mathrm{C}_0$

$\mathrm{C}_{\mathrm{A} 2}$ and $\mathrm{C}_{\mathrm{A} 3}$ are in parallel,

$$ \mathrm{C}_{\mathrm{A}(2,3)}=\mathrm{k}_1 \mathrm{C}_0+\mathrm{k}_2 \mathrm{C}_0=\left(\mathrm{k}_1+\mathrm{k}_2\right) \mathrm{C}_0 $$

Now, $C_{A 1}$ and $C_{A(2,3)}$ are in series, so the equivalent capacitance of capacitor $A$ is

$$ \frac{1}{C_A}=\frac{1}{C_{A 1}}+\frac{1}{C_{A(2,3)}}=\frac{1}{2 k_1 C_0}+\frac{1}{\left(k_1+k_2\right) C_0} $$

$$\Rightarrow $$ $$ \frac{1}{\mathrm{C}_{\mathrm{A}}}=\frac{\mathrm{k}_1+\mathrm{k}_2+2 \mathrm{k}_1}{2 \mathrm{k}_1\left(\mathrm{k}_1+\mathrm{k}_2\right) \mathrm{C}_0}=\frac{3 \mathrm{k}_1+\mathrm{k}_2}{2 \mathrm{k}_1\left(\mathrm{k}_1+\mathrm{k}_2\right) \mathrm{C}_0} $$

So, $C_A=\frac{2 \mathrm{k}_1\left(\mathrm{k}_1+\mathrm{k}_2\right) \mathrm{C}_0}{3 \mathrm{k}_1+\mathrm{k}_2}$.

For Capacitor (B)

![](https://app-content.cdn.examgoal.net/image/6y3zli1mljaujnp/d9fdcd45-59fd-4592-98e6-edcf34c57bc8/43a55350-07fb-11f1-a513-671ec3d625a9/file-6y3zli1mljaujnq.png)

The capacitance, $C_{B 1}=\frac{\mathrm{k}_2 \epsilon_0 \mathrm{~A}}{\mathrm{~d} / 2}=\frac{2 \mathrm{k}_2 \epsilon_0 \mathrm{~A}}{\mathrm{~d}}=2 \mathrm{k}_2 \mathrm{C}_0$

The capacitance, $C_{B 2}=\frac{\mathrm{k}_1 \epsilon_0\left(\frac{\mathrm{~A}}{2}\right)}{\mathrm{d} / 2}=\frac{\mathrm{k}_1 \epsilon_0 \mathrm{~A}}{\mathrm{~d}}=\mathrm{k}_1 \mathrm{C}_0$

The capacitance, $C_{B 3}=\frac{\mathrm{k}_2 \epsilon_0 \mathrm{~A} / 2}{\mathrm{~d} / 2}=\frac{\mathrm{k}_2 \epsilon_0 \mathrm{~A}}{\mathrm{~d}}=\mathrm{k}_2 \mathrm{C}_0$

$\mathrm{C}_{\mathrm{B} 2}$ and $\mathrm{C}_{\mathrm{B} 3}$ are in parallel,

$$ \mathrm{C}_{\mathrm{B}(2,3)}=\mathrm{k}_1 \mathrm{C}_0+\mathrm{k}_2 \mathrm{C}_0=\left(\mathrm{k}_1+\mathrm{k}_2\right) \mathrm{C}_0 $$

Now, $C_{B 1}$ and $C_{B(2,3)}$ are in series, so the equivalent capacitance of capacitor $B$ is

$$ \frac{1}{C_B}=\frac{1}{C_{B 1}}+\frac{1}{C_{B(2,3)}}=\frac{1}{2 \mathrm{k}_2 \mathrm{C}_0}+\frac{1}{\left(\mathrm{k}_1+\mathrm{k}_2\right) \mathrm{C}_0} $$

$$\Rightarrow $$ $$ \frac{1}{\mathrm{C}_{\mathrm{A}}}=\frac{\mathrm{k}_1+\mathrm{k}_2+2 \mathrm{k}_2}{2 \mathrm{k}_2\left(\mathrm{k}_1+\mathrm{k}_2\right) \mathrm{C}_0}=\frac{\mathrm{k}_1+3 \mathrm{k}_2}{2 \mathrm{k}_2\left(\mathrm{k}_1+\mathrm{k}_2\right) \mathrm{C}_0} $$

So, $C_B=\frac{2 \mathrm{k}_2\left(\mathrm{k}_1+\mathrm{k}_2\right) \mathrm{C}_0}{\mathrm{k}_1+3 \mathrm{k}_2}$.

For Capacitor (C)

![](https://app-content.cdn.examgoal.net/image/6y3zli1mljawzoo/bf480da4-3d3f-4250-a594-4ca8c07e4c1a/87a50280-07fb-11f1-a513-671ec3d625a9/file-6y3zli1mljawzop.png)

The capacitance, $C_{C 1}=\frac{\mathrm{k}_1 \epsilon_0 \mathrm{~A} / 2}{\mathrm{~d} / 2}=\frac{\mathrm{k}_1 \epsilon_0 \mathrm{~A}}{\mathrm{~d}}=\mathrm{k}_1 \mathrm{C}_0$

The capacitance, $C_{C 2}=\frac{\mathrm{k}_2 \epsilon_0 \mathrm{~A} / 2}{\mathrm{~d} / 2}=\frac{\mathrm{k}_2 \epsilon_0 \mathrm{~A}}{\mathrm{~d}}=\mathrm{k}_2 \mathrm{C}_0$

The capacitance, $C_{C 3}=\frac{\mathrm{k}_2 \epsilon_0 \mathrm{~A} / 2}{\mathrm{~d} / 2}=\frac{\mathrm{k}_2 \epsilon_0 \mathrm{~A}}{\mathrm{~d}}=\mathrm{k}_2 \mathrm{C}_0$

The capacitance, $\mathrm{C}_{\mathrm{C} 4}=\frac{\mathrm{k}_1 \epsilon_0 \mathrm{~A} / 2}{\mathrm{~d} / 2}=\frac{\mathrm{k}_1 \epsilon_0 \mathrm{~A}}{\mathrm{~d}}=\mathrm{k}_1 \mathrm{C}_0$

$\mathrm{C}_{\mathrm{C} 1}$ and $\mathrm{C}_{\mathrm{C} 2}$ are in parallel,

$$ \mathrm{C}_{\mathrm{C}(1,2)}=\mathrm{k}_1 \mathrm{C}_0+\mathrm{k}_2 \mathrm{C}_0=\left(\mathrm{k}_1+\mathrm{k}_2\right) \mathrm{C}_0 $$

Now, $\mathrm{C}_{\mathrm{C} 3}$ and $\mathrm{C}_{\mathrm{C} 4}$ are in parallel,

$$ \mathrm{C}_{\mathrm{C}(3,4)}=\mathrm{k}_2 \mathrm{C}_0+\mathrm{k}_1 \mathrm{C}_0=\left(\mathrm{k}_1+\mathrm{k}_2\right) \mathrm{C}_0 $$

Now, $\mathrm{C}_{\mathrm{C}(1,2)}$ and $\mathrm{C}_{\mathrm{C}(3,4)}$ are in series, so the equivalent capacitance of capacitor C is

$$ \frac{1}{\mathrm{C}_{\mathrm{C}}}=\frac{1}{\mathrm{C}_{\mathrm{C}(1,2)}}+\frac{1}{\mathrm{C}_{\mathrm{C}(3,4)}}=\frac{1}{\left(\mathrm{k}_1+\mathrm{k}_2\right) \mathrm{C}_0}+\frac{1}{\left(\mathrm{k}_1+\mathrm{k}_2\right) \mathrm{C}_0} $$

$$\Rightarrow $$ $\frac{1}{\mathrm{C}_{\mathrm{C}}}=\frac{2}{\left(\mathrm{k}_1+\mathrm{k}_2\right) \mathrm{C}_0}$

So, $\mathrm{C}_{\mathrm{C}}=\frac{\left(\mathrm{k}_1+\mathrm{k}_2\right) \mathrm{C}_0}{2}$.

It is given that $\mathrm{k}_1>\mathrm{k}_2$, let $\mathrm{k}_1=2$ and $\mathrm{k}_2=1$

$$ C_A=\frac{2 \times 2 \times 3}{7} C_0=\frac{12}{7} C_0 \approx 1.71 C_0 $$

$C_B=\frac{2 \times 1 \times 3}{5} C_0=\frac{6}{5} C_0=1.2 C_0$

$\mathrm{C}_{\mathrm{C}}=2 \times 2 \times \frac{1}{3} \mathrm{C}_0=\frac{4}{3} \mathrm{C}_0 \approx 1.33 \mathrm{C}_0$

$$ \Rightarrow \mathrm{C}_{\mathrm{A}}>\mathrm{C}_{\mathrm{C}}>\mathrm{C}_{\mathrm{B}} $$

Hence, the correct option is (C).

</details>

---

### Q12. (JEE MAIN 2026 · medium)

A parallel plate capacitor with plate separation 5 mm is charged by a battery. On introducing a mica sheet of 2 mm and maintaining the connections of the plates with the terminals of the battery, it is found that it draws $25 \%$ more charge from the battery. The dielectric constant of mica is $\_\_\_\_$

A. 1.0
B. 2.5
C. 1.5
D. 2.0

**Answer:** D

<details><summary>Solution</summary>

Initially, the capacitor has air between the plates with separation $\mathrm{d}=5 \mathrm{~mm}=5 \times 10^{-3} \mathrm{~m}$.

The initial capacitance ( $\mathrm{C}_0$ ) is:

$$ C_0=\frac{\epsilon_0 A}{d}=\frac{\epsilon_0 A}{5} $$

Where A is the area of the plates and d is in mm ).

A mica sheet of thickness $\mathrm{t}=2 \mathrm{~mm}$ and dielectric constant K is introduced. The new capacitance $\left(\mathrm{C}^{\prime}\right)$ of a capacitor partially filled with a dielectric is given by:

$$ C^{\prime}=\frac{\epsilon_0 A}{d-t+\frac{t}{K}} $$

Substituting the values $\mathrm{d}=5$ and $\mathrm{t}=2$ :

$$ C^{\prime}=\frac{\epsilon_0 A}{5-2+\frac{2}{K}}=\frac{\epsilon_0 A}{3+\frac{2}{K}} $$

The battery remains connected, meaning the potential difference (V) stays constant.

Initial charge: $\mathrm{Q}_0=\mathrm{C}_0 \mathrm{~V}$

Final charge: $Q^{\prime}=C^{\prime} V$

The capacitor draws $25 \%$ more charge :

$$ \mathrm{Q}^{\prime}=\mathrm{Q}_0+0.25 \mathrm{Q}_0=1.25 \mathrm{Q}_0 $$

$$\Rightarrow $$ $\mathrm{C}^{\prime} \mathrm{V}=1.25 \mathrm{C}_0 \mathrm{~V}$

$\Rightarrow C^{\prime}=\frac{5}{4} C_0$

$$\Rightarrow $$ $\frac{\epsilon_0 \mathrm{~A}}{3+\frac{2}{\mathrm{~K}}}=\frac{5}{4}\left(\frac{\epsilon_0 \mathrm{~A}}{5}\right)$

$$\Rightarrow $$ $\frac{1}{3+\frac{2}{K}}=\frac{1}{4}$

$$\Rightarrow $$ $3+\frac{2}{K}=4$

$$\Rightarrow $$ $\frac{2}{\mathrm{~K}}=1$

$$\Rightarrow $$ $$ K=2 $$

The dielectric constant K is 2.0 . 

Hence, the correct option is (D).

</details>

---

### Q13. (JEE MAIN 2026 · medium)

A parallel plate capacitor has capacitance $C$, when there is vacuum within the parallel plates. A sheet having thickness $\left(\frac{1}{3}\right)^{\mathrm{rd}}$ of the separation between the plates and relative permittivity $K$ is introduced between the plates. The new capacitance of the system is :

A. $\frac{3 C K^2}{(2 K+1)^2}$
B. $\frac{4 K C}{3 K-1}$
C. $\frac{C K}{2+K}$
D. $\frac{3 K C}{2 K+1}$

**Answer:** D

<details><summary>Solution</summary>

For a parallel plate capacitor with plate area $A$, separation $d$, and vacuum between the plates, the capacitance $C$ is given by:

$$ C=\frac{\epsilon_0 A}{d} $$

A dielectric sheet of thickness $t=\frac{d}{3}$ and relative permittivity (dielectric constant) $K$ is inserted.

![](https://app-content.cdn.examgoal.net/image/6y3zli1mm4l0hgk/7c99b2a0-2737-44a6-9ffc-8a17004c150a/79bb5240-13af-11f1-865a-8bf6aebc55a0/file-6y3zli1mm4l0hgl.png)

So, the system is made of two capacitors connected in series:

- Capacitor $1\left(\mathrm{C}_1\right)$ : A capacitor filled with the dielectric material of thickness $\mathrm{t}=\frac{\mathrm{d}}{3}$.

- Capacitor $2\left(\mathrm{C}_2\right)$ : A capacitor with vacuum filling the remaining space of thickness $(\mathrm{d}-\mathrm{t})=\mathrm{d}- \frac{\mathrm{d}}{3}=\frac{2 \mathrm{~d}}{3}$.

For the capacitor $\left(\mathrm{C}_1\right)$ :

$$ C_1=\frac{K \epsilon_0 A}{t}=\frac{K \epsilon_0 A}{d / 3}=\frac{3 K \epsilon_0 A}{d}=3 K C $$

For the capacitor $\left(\mathrm{C}_2\right)$ :

$$ C_2=\frac{\epsilon_0 A}{d-t}=\frac{\epsilon_0 A}{2 d / 3}=\frac{3 \epsilon_0 A}{2 d}=\frac{3}{2} C $$

Since they are in series, the equivalent capacitance is :

$$ \frac{1}{\mathrm{C}_{\mathrm{eq}}}=\frac{1}{\mathrm{C}_1}+\frac{1}{\mathrm{C}_2} $$

Substituting the values :

$$ \frac{1}{\mathrm{C}_{\mathrm{eq}}}=\frac{1}{3 \mathrm{KC}}+\frac{1}{3 / 2 \mathrm{C}} $$

$$\Rightarrow $$ $\frac{1}{C_{e q}}=\frac{1}{3 K C}+\frac{2}{3 C}$

$$\Rightarrow $$ $\frac{1}{\mathrm{C}_{\mathrm{eq}}}=\frac{1+2 \mathrm{~K}}{3 \mathrm{KC}}$

$$\Rightarrow $$ $$ C_{\mathrm{eq}}=\frac{3 K C}{2 K+1} $$

Therefore, the new capacitance of the system is $\frac{3 \mathrm{KC}}{2 \mathrm{~K}+1}$. 

Hence, the correct option is (D).

</details>

---

### Q14. (JEE ADVANCED 2026 · hard)

A container of height 2 m , length 2 m and breadth 1 m is made of insulating vertical walls and two large area horizontal metal plates ( $\mathrm{M}_1$ and $\mathrm{M}_2$ ) which extend far beyond the vertical walls in all directions. The container is partitioned into two equal chambers with a thin insulating vertical wall. The partition wall contains a small hole of cross-sectional area $\sqrt{10} \mathrm{~cm}^2$ near its bottom edge. Initially the hole is closed and the left chamber of the container is completely filled with a liquid of dielectric constant $\epsilon_r=15$ and the right chamber is empty ( $\epsilon_r=1$ ). At time $t=0$, the hole is opened and the liquid flows from the left chamber to the right chamber. In both the chambers, the space above the liquid has $\epsilon_r=1$ and is maintained at atmospheric pressure. The schematic of the container at a time $t>0$ is shown in the figure.

[Given : acceleration due to gravity is $10 \mathrm{~ms}^{-2}$.]

![](https://app-content.cdn.examgoal.net/image/6y3zli1mp9xiove/33485919-5812-49c3-b498-8cf0df24d7ae/f2f49ca0-5204-11f1-af7d-734b282814df/file-6y3zli1mp9xiovf.png)

The difference in the capacitance (in F) between the metal plates at $t=0$ and that at $t=500 \mathrm{~s}$ is $(8-n) \epsilon_0$, where $\epsilon_0$ is the permittivity of free space. The value of $n$ is :


**Answer:** 1.90TO2.10

<details><summary>Solution</summary>

The two large parallel horizontal metal plates ( $\mathrm{M}_1$ and $\mathrm{M}_2$ ) form a parallel-plate capacitor system.

The total height of the container is $\mathrm{H}=2 \mathrm{~m}$, the total length is $\mathrm{L}_{\text {total }}=2 \mathrm{~m}$, and the breadth is $\mathrm{b}=1 \mathrm{~m}$.

The thin vertical insulating partition divides the container into two equal chambers, so each chamber has a length of $\mathrm{L}_0=1 \mathrm{~m}$ and a breadth of $\mathrm{b}=1 \mathrm{~m}$.

Each chamber contains two stacked layers of media, liquid at the bottom and air/vacuum at the top, which act as two capacitors connected in series.

The capacitance of a general two-layer vertical chamber of floor area $\mathrm{A}_{\text {floor }}=\mathrm{L}_0 \times \mathrm{b}=1 \mathrm{~m}^2$.

If the liquid of dielectric constant $\varepsilon_r$ fills the chamber up to a height $h$, the remaining height $(H-h)$ is occupied by air $(\varepsilon_r=1)$.

The capacitance of the liquid layer is:

$$C_l=\frac{\varepsilon_r\,\varepsilon_0\,A_{\mathrm{floor}}}{h}$$

The capacitance of the air layer above it is:

$$C_a=\frac{1\cdot\varepsilon_0\,A_{\mathrm{floor}}}{H-h}$$

Since these two layers are stacked on top of each other between the main plates, they are in series.

The equivalent capacitance $C_C$

$$\frac{1}{C_C}=\frac{1}{C_l}+\frac{1}{C_a}=\frac{h}{\varepsilon_r\,\varepsilon_0\,A_{\mathrm{floor}}}+\frac{H-h}{\varepsilon_0\,A_{\mathrm{floor}}}$$

$$=\frac{1}{\varepsilon_0\,A_{\mathrm{floor}}}\left(\frac{h}{\varepsilon_r}+H-h\right)$$

$$C_C=\frac{\varepsilon_0A_{\mathrm{floor}}}{H-h\left(1-\frac{1}{\varepsilon_r}\right)}$$

Given that $A_{\mathrm{floor}}=1\ \mathrm{m}^2$ and $H=2\ \mathrm{m}$, the capacitance of chamber filled to a height $h$ is,

$$C(h)=\frac{\varepsilon_0}{2-h\left(1-\frac{1}{\varepsilon_r}\right)}$$

At $t=0$, the left chamber is completely filled with liquid $(h_1=2\ \mathrm{m},\ \varepsilon_r=15)$ and the right chamber is completely empty $(h_2=0\ \mathrm{m},\ \varepsilon_r=1)$.

The capacitance of left chamber at $t=0$ is

![](https://app-content.cdn.examgoal.net/image/6y3zli1mppozq9y/5cbd1dc7-b9df-4a9e-9a06-d6edbe7b7537/25062660-5ab0-11f1-8102-9513e6272beb/file-6y3zli1mppozq9z.webp)

$C_{\text {left }, 0}=C(2)$ with $\varepsilon_{\mathrm{r}}=15$

$$ \mathrm{C}_{\mathrm{left}, 0}=\frac{\varepsilon_0}{2-2\left(1-\frac{1}{15}\right)}=\frac{\varepsilon_0}{2-2\left(\frac{14}{15}\right)}=\frac{\varepsilon_0}{2-28 / 15}=\frac{\varepsilon_0}{2 / 15}=7.5 \varepsilon_0 $$

The capacitance of right chamber at $\mathrm{t}=0 \mathrm{~s}$ is (since it contains only air $\mathrm{h}_2=0$ ):

$$ \mathrm{C}_{\text {right }, 0}=\frac{\varepsilon_0}{2-0}=0.5 \varepsilon_0 $$

So, the total initial capacitance is the parallel sum of both chambers:

$$ \mathrm{C}_{\mathrm{t}=0}=\mathrm{C}_{\text {left }, 0}+\mathrm{C}_{\text {right }, 0}=7.5 \varepsilon_0+0.5 \varepsilon_0=8 \varepsilon_0 $$

The height of the liquid in the left chamber at $\mathrm{t}=500 \mathrm{~s}$ is $\mathrm{h}_1=1.25 \mathrm{~m}$.

Since the total liquid mass is conserved, the height of the liquid in the right chamber is:

$$ \mathrm{h}_2=2-\mathrm{h}_1=2-1.25=0.75 \mathrm{~m} $$

The capacitance of left chamber at $\mathrm{t}=500 \mathrm{~s}$ is

$$ \mathrm{C}_{\text {left }, 500}=\frac{\varepsilon_0}{2-1.25\left(1-\frac{1}{15}\right)}=\frac{\varepsilon_0}{2-\frac{5}{4}\left(\frac{14}{15}\right)}=\frac{\varepsilon_0}{2-\frac{7}{6}}=\frac{\varepsilon_0}{5 / 6}=1.2 \varepsilon_0 $$

The capacitance of right chamber at $\mathrm{t}=500 \mathrm{~s}$ where $\mathrm{h}_2=0.75 \mathrm{~m}$ with dielectric constant $\varepsilon_{\mathrm{r}}=15$ :

![](https://app-content.cdn.examgoal.net/image/6y3zli1mppp3cnt/7cc563ab-94b8-4d26-a6ee-80d79175947c/89be4c90-5ab0-11f1-8102-9513e6272beb/file-6y3zli1mppp3cnu.webp)

$$C_{\text{right},500}=\frac{\varepsilon_0}{2-0.75\left(1-\frac{1}{15}\right)}=\frac{\varepsilon_0}{2-34\left(\frac{14}{15}\right)}=\frac{\varepsilon_0}{2-\frac{7}{10}}=\frac{\varepsilon_0}{13/10}=\frac{10}{13}\varepsilon_0\approx0.7692\varepsilon_0$$

So, the total capacitance at $t=500\ \mathrm{s}$ is:

$$C_{t=500}=C_{\text{left},500}+C_{\text{right},500}=1.2\varepsilon_0+\frac{10}{13}\varepsilon_0=$$

$$C_{t=500}=\frac{6}{5}\varepsilon_0+\frac{10}{13}\varepsilon_0=\frac{78+50}{65}\varepsilon_0=\frac{128}{65}\varepsilon_0\approx1.9692\varepsilon_0$$

The difference in capacitance between $t=0$ and $t=500\ \mathrm{s}$ is given by the expression $(8-n)\varepsilon_0$:

$$\Delta\ C=C_{t=0}-C_{t=500}=(8-n)\varepsilon_0$$

$$8\varepsilon_0-\frac{128}{65}\varepsilon_0=8\varepsilon_0-n\varepsilon_0$$

$$n=\frac{128}{65}\approx2$$

Therefore, the correct answer is 2.

</details>

---

### Q15. (JEE MAIN 2025 · medium)

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m9dogo77/9d00e353-476b-4e45-a9d1-717c030c635d/3530dd30-1751-11f0-b3ee-394826e52c33/file-jaoe38c1m9dogo78.png)

Space between the plates of a parallel plate capacitor of plate area 4 cm^{2} and separation of 1.77 mm, is filled with uniform dielectric materials with dielectric constants (3 and 5) as shown in figure. Another capacitor of capacitance 7.5 pF is connected in parallel with it. The effective capacitance of this combination is **_** pF.

(Given $ \epsilon_0 = 8.85 \times 10^{-12} $ F/m)


**Answer:** 15

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m9npns5v/9b160e4d-9478-4827-a863-8fcad3c07ec3/ba8a1a30-1cd5-11f0-9f5f-0b480a650056/file-jaoe38c1m9npns5w.png)

$$\begin{aligned}
& \mathrm{C}_1=\frac{5 \times 4 \times 10^{-4} \times 8.85 \times 10^{-12}}{\frac{1.77}{2} \times 10^{-3}}=20 \mathrm{pF} \\
& \mathrm{C}_2=\frac{3 \times 4 \times 10^{-4} \times 8.85 \times 10^{-12}}{\frac{1.77}{2} \times 10^{-3}}=12 \mathrm{pF} \\
& \mathrm{C}_{\mathrm{eq}}=\frac{\mathrm{C}_1 \mathrm{C}_2}{\mathrm{C}_1+\mathrm{C}_2}=\frac{12 \times 20}{12+20}=7.5 \mathrm{pF}
\end{aligned}$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m9npoiya/ab3d12b0-537f-4708-94d5-9ab914d66ad5/cf3bcd20-1cd5-11f0-9f5f-0b480a650056/file-jaoe38c1m9npoiyb.png)

Finally equivalent capacitance

$\left(\mathrm{C}_{\text {eq }}\right)_{\text {final }}=7.5+7.5=15 \mathrm{pF}$

</details>

---

### Q16. (JEE MAIN 2025 · easy)

A parallel plate capacitor has charge $5 \times 10^{-6} \mathrm{C}$. A dielectric slab is inserted between the plates and almost fills the space between the plates. If the induced charge on one face of the slab is $4 \times 10^{-6} \mathrm{C}$ then the dielectric constant of the slab is _______________.


**Answer:** 5

<details><summary>Solution</summary>

To find the dielectric constant $ K $ of the slab, we use the formula for the induced charge $ Q_{\text{in}} $ in a parallel plate capacitor:

$ Q_{\text{in}} = Q \left(1 - \frac{1}{K}\right) $

Given:

Total charge $ Q = 5 \times 10^{-6} \, \text{C} $

Induced charge $ Q_{\text{in}} = 4 \times 10^{-6} \, \text{C} $

We substitute the values into the formula:

$ 4 \times 10^{-6} = 5 \times 10^{-6} \left(1 - \frac{1}{K}\right) $

To solve for the dielectric constant $ K $, simplify the equation:

Divide both sides by $ 5 \times 10^{-6} $:

$ \frac{4}{5} = 1 - \frac{1}{K} $

Rearrange to solve for $ \frac{1}{K} $:

$ 1 - \frac{4}{5} = \frac{1}{K} $

$ \frac{1}{5} = \frac{1}{K} $

Invert both sides to find $ K $:

$ K = 5 $

Therefore, the dielectric constant of the slab is $ K = 5 $.

</details>

---

### Q17. (JEE MAIN 2025 · medium)

Four capacitors each of capacitance $16 \mu F$ are connected as shown in the figure. The capacitance between points $A$ and $B$ is : _________ (in $\mu F$).

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m9hxlfr9/31611dbb-5dcc-439e-802c-142646949ef7/0e798350-19a8-11f0-ae75-a7596cbc7562/file-jaoe38c1m9hxlfra.png)


**Answer:** 64

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m9uw53sb/2acf333f-0cc7-41da-b01a-3476ff56ad7b/8f9833b0-20c8-11f0-8e41-d1a13c0c5e77/file-jaoe38c1m9uw53sc.png)

</details>

---

### Q18. (JEE MAIN 2025 · medium)

A parallel plate capacitor consisting of two circular plates of radius 10 cm is being charged by a constant current of 0.15 A . If the rate of change of potential difference between the plates is $7 \times 10^8 \mathrm{~V} / \mathrm{s}$ then the integer value of the distance between the parallel plates is 

$\left(\right.$ Take, $\left.\epsilon_0=9 \times 10^{-12} \frac{\mathrm{~F}}{\mathrm{~m}}, \pi=\frac{22}{7}\right)$ ____________ $\mu \mathrm{m}$.


**Answer:** 1320

<details><summary>Solution</summary>

Given, $$r = 10\,cm = {1 \over {10}}\,m$$

$$I = 0.15\,A$$, and $${{dv} \over {dt}} = 7 \times {10^8}v/s$$

We know, for a parallel plate capacitor,

$$c = {{{\varepsilon _0}A} \over d} \Rightarrow c = {{{\varepsilon _0}\pi {r^2}} \over d}$$ .... (1)

In a capacitor,

$$Q = CV$$

$$ \Rightarrow V = {Q \over C}$$

by differentiating w.r.t. t

$$ \Rightarrow {{dv} \over {dt}} = {1 \over C}{{dQ} \over {dt}}$$

$$ \Rightarrow {{dv} \over {dt}} = {d \over {{\varepsilon _0}\pi {r^2}}}I$$ (As $$I = {{dQ} \over {dt}}$$)

$$ \Rightarrow d = {{{\varepsilon _0}\pi {r^2}} \over I}{{dv} \over {dt}}$$ .... (From (1))

$$ \Rightarrow d = {{9 \times {{10}^{ - 12}}} \over {0.15}} \times {{22} \over 7} \times {1 \over {100}} \times 7 \times 10$$

$$ = {{198} \over {0.15}} \times {10^{ - 6}}$$

$$ = 1320 \times {10^{ - 6}}$$ m

$$ \Rightarrow d = 1320\,\mu m$$

</details>

---

### Q19. (JEE MAIN 2025 · easy)

At steady state the charge on the capacitor, as shown in the circuit below, is _________ $\mu$C.

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m6swt2g9/552acade-f253-47bf-a5ed-dd68ae45d857/f28c1990-e44c-11ef-81ae-4b2aa671f64e/file-jaoe38c1m6swt2ga.png)


**Answer:** 16

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m6swt2g9/552acade-f253-47bf-a5ed-dd68ae45d857/f28c1990-e44c-11ef-81ae-4b2aa671f64e/file-jaoe38c1m6swt2ga.png)

$\begin{aligned} & \mathrm{i}=\left(\frac{5}{25}\right) \\\\ & \mathrm{Q}=\mathrm{CV} \\\\ & \mathrm{Q}=\left(8 \times 10^{-6}\right)\left(\frac{5}{25} \times 10\right) \\\\ & \mathrm{Q}=\left(\frac{8 \times 5 \times 10^{-2}}{25}\right)=16 \mu \mathrm{C}\end{aligned}$

</details>

---

### Q20. (JEE MAIN 2025 · easy)

Three parallel plate capacitors $C_1, C_2$ and $C_3$ each of capacitance $5 \mu \mathrm{~F}$ are connected as shown in figure. The effective capacitance between points $A$ and $B$, when the space between the parallel plates of $C_1$ capacitor is filled with a dielectric medium having dielectric constant of 4, is :

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m9gju2vs/7ff5dc4e-0fbf-4b59-bd63-0c7eb1f25baf/765ab980-18e5-11f0-a103-9bd1ffe79f48/file-jaoe38c1m9gju2vt.png)

A. $9 \mu \mathrm{~F}$
B. $30 \mu \mathrm{~F}$
C. $7.5 \mu \mathrm{~F}$
D. $22.5 \mu \mathrm{~F}$

**Answer:** A

<details><summary>Solution</summary>

**Update Capacitance of $ C_1 $:**

The initial capacitance of $ C_1 $ is $ 5 \, \mu \text{F} $. Adding a dielectric with a dielectric constant of 4 increases $ C_1 $ to:

$    C_1 = 4 \times 5 = 20 \, \mu \text{F}    $

**Identify Capacitances of $ C_2 $ and $ C_3 $:**

Both $ C_2 $ and $ C_3 $ remain at $ 5 \, \mu \text{F} $ since no dielectric is added to them.

$    C_2 = 5 \, \mu \text{F}, \quad C_3 = 5 \, \mu \text{F}    $

**Calculate Effective Capacitance:**

Capacitors $ C_1 $ and $ C_2 $ are in series, and this series combination is parallel to $ C_3 $.

**Series Combination of $ C_1 $ and $ C_2 $:**

The formula for capacitors in series is:

$      C_{\text{series}} = \frac{C_1 \times C_2}{C_1 + C_2} = \frac{20 \times 5}{20 + 5} = \frac{100}{25} = 4 \, \mu \text{F}      $

**Parallel Combination with $ C_3 $:**

The formula for capacitors in parallel is:

$      C_{\text{eq}} = C_{\text{series}} + C_3 = 4 + 5 = 9 \, \mu \text{F}      $

Thus, the effective capacitance between points $ A $ and $ B $ is $ 9 \, \mu \text{F} $.

</details>

---

### Q21. (JEE MAIN 2025 · easy)

Using a battery, a 100 pF capacitor is charged to 60 V and then the battery is removed. After that, a second uncharged capacitor is connected to the first capacitor in parallel. If the final voltage across the second capacitor is 20 V , its capacitance is: (in pF )

A. 600
B. 100
C. 400
D. 200

**Answer:** D

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m9z4tix0/1397a486-c001-4663-858a-f20520289c48/a2552c40-231d-11f0-bcb1-dbfef96cfccf/file-jaoe38c1m9z4tix1.png)

At first, a capacitor with capacitance $ C_0 = 100 $ pF is charged to a voltage $ V_0 = 60 $ V. This means it stores a charge $ Q = C_0 V_0 $.

Then, the battery is removed, so the total charge stays the same. Now, a second uncharged capacitor, $ C $, is connected in parallel. The two capacitors will now share the charge.

The final voltage across both capacitors is given in the question as 20 V. The charge is now shared between both capacitors: 
 Total charge = $ (C_0 + C) \times 20 $

But total charge stays the same as before, so: 
 $ (C_0 + C) \times 20 = C_0 \times 60 $

Divide both sides by 20: 
 $ C_0 + C = 3 C_0 $ 
 So, $ C = 2 C_0 $

Since $ C_0 = 100 $ pF, the second capacitor $ C $ is $ 2 \times 100 = 200 $ pF.

</details>

---

### Q22. (JEE MAIN 2025 · medium)

A parallel plate capacitor is filled equally(half) with two dielectrics of dielectric constants $\varepsilon_1$ and $\varepsilon_2$, as shown in figures. The distance between the plates is $d$ and area of each plate is $A$. If capacitance in first configuration and second configuration are $\mathrm{C}_1$ and $\mathrm{C}_2$ respectively, then $\frac{C_1}{C_2}$ is:

First Configuration

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m9gibs63/ce4fae89-aa3b-45ff-a7f5-c470eaa3d061/906272b0-18df-11f0-a103-9bd1ffe79f48/file-jaoe38c1m9gibs64.png)

Second Configuration

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m9giblba/25fc882b-41c0-436f-8978-fc0913f4b9b4/8b16b460-18df-11f0-a103-9bd1ffe79f48/file-jaoe38c1m9giblbb.png)

A. $\frac{\varepsilon_0\left(\varepsilon_1+\varepsilon_2\right)}{2}$
B. $\frac{\varepsilon_1 \varepsilon_2^2}{\left(\varepsilon_1+\varepsilon_2\right)^2}$
C. $\frac{4 \varepsilon_1 \varepsilon_2}{\left(\varepsilon_1+\varepsilon_2\right)^2}$
D. $\frac{\varepsilon_1 \varepsilon_2}{\varepsilon_1+\varepsilon_2}$

**Answer:** C

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1ma0jbf4k/355fbf12-9837-4d84-a3d7-59c6bb3c4381/1c6d5140-23e3-11f0-a048-651b25b521d4/file-jaoe38c1ma0jbf4l.png)

Area of plate is A. then

$$\begin{aligned}
& \mathrm{C}=\frac{\varepsilon_2 \varepsilon_0 \mathrm{~A}}{\mathrm{~d} / 2}=\frac{2 \varepsilon_2 \varepsilon_0 \mathrm{~A}}{\mathrm{~d}} \\
& \mathrm{C}^{\prime}=\frac{\varepsilon_1 \varepsilon_0 \mathrm{~A}}{\mathrm{~d} / 2}=\frac{2 \varepsilon_1 \varepsilon_0 \mathrm{~A}}{\mathrm{~d}}
\end{aligned}$$

$$\begin{aligned}
&\text { Let } \mathrm{C}_0=\frac{\varepsilon_0 \mathrm{~A}}{\mathrm{~d}}\\
&\mathrm{C}=2 \varepsilon_2 \mathrm{C}_0\\
&\mathrm{C}^{\prime}=2 \varepsilon_1 \mathrm{C}_0
\end{aligned}$$

C & C' are in series

$$\begin{aligned}
& \mathrm{C}_1=\frac{\mathrm{CC}^{\prime}}{\mathrm{C}+\mathrm{C}^{\prime}}=\frac{4 \varepsilon_2 \varepsilon_1 \mathrm{C}_0^2}{2 \mathrm{C}_0\left(\varepsilon_2+\varepsilon_1\right)} \\
& =\frac{2 \varepsilon_2 \varepsilon_1 \mathrm{C}_0}{\left(\varepsilon_2+\varepsilon_1\right)}
\end{aligned}$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1ma0jdwsn/2cf3fa9b-f1c9-4228-8c89-b39f79340007/61b1b570-23e3-11f0-a048-651b25b521d4/file-jaoe38c1ma0jdwso.png)

Here $C=\frac{\varepsilon_1 \varepsilon_0 A}{2 d}=\frac{\varepsilon_1 C_0}{2}$

$$C^{\prime}=\frac{\varepsilon_2 C_0}{2}$$

$\mathrm{C} \& \mathrm{C}^{\prime}$ are inparallel

$$\mathrm{C}_2=\mathrm{C}^{\prime}+\mathrm{C}=\left(\varepsilon_1+\varepsilon_2\right) \frac{\mathrm{C}_0}{2}$$

Thus $\frac{\mathrm{C}_1}{\mathrm{C}_2}=\frac{2 \varepsilon_2 \varepsilon_1 \mathrm{C}_0}{\left(\varepsilon_2+\varepsilon_1\right)} \times \frac{2}{\left(\varepsilon_1+\varepsilon_2\right) \mathrm{C}_0}$

$$=\frac{4 \varepsilon_2 \varepsilon_1}{\left(\varepsilon_2+\varepsilon_1\right)^2}$$

</details>

---

### Q23. (JEE MAIN 2025 · easy)

A capacitor, $C_1 = 6 \mu F$ is charged to a potential difference of $V_0 = 5V$ using a 5V battery. The battery is removed and another capacitor, $C_2 = 12 \mu F$ is inserted in place of the battery. When the switch 'S' is closed, the charge flows between the capacitors for some time until equilibrium condition is reached. What are the charges ($q_1$ and $q_2$) on the capacitors $C_1$ and $C_2$ when equilibrium condition is reached.

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m6qjk1hu/6109f4b3-9218-4cd8-b9a2-9272e717f20c/8f8c7720-e2ff-11ef-9d65-2b094293796d/file-jaoe38c1m6qjk1hv.png)

A. $q_1 = 10 \mu C, \ q_2 = 20 \mu C$
B. $q_1 = 15 \mu C, \ q_2 = 30 \mu C$
C. $q_1 = 20 \mu C, \ q_2 = 10 \mu C$
D. $q_1 = 30 \mu C, \ q_2 = 15 \mu C$

**Answer:** A

<details><summary>Solution</summary>

Given, $${c_1} = 6\mu F,{c_2} = 12\mu F,v = 5v$$

We know, for a capacitor $$Q = CV$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m6xyi7z8/9e3e442f-5402-4ada-8655-08ee053537ca/826bea40-e713-11ef-a68e-2ff357ceaa02/file-jaoe38c1m6xyi7z9.png)

Initial charge on $${c_1}\,.\,Q = {c_1}v$$

$$ \Rightarrow Q = 6 \times 5$$

$$ \Rightarrow Q = 30\mu C$$ .... (1)

when switch 'S' is closed, let q charge flows from C$_1$ to C$_2$

So final charges are $Q-q$ and q on C$_1$ and C$_2$ respectively.

Now, when equilibrium condition is reached potential on C$_1$ and C$_2$ becomes equal.

Hence, $${{Q - q} \over {{c_1}}} = {q \over {{c_2}}}$$ (As $$v = {Q \over c}$$)

$$ \Rightarrow {Q \over {{c_1}}} = q\left( {{{{c_1} + {c_2}} \over {{c_1}{c_2}}}} \right)$$

$$ \Rightarrow q = \left( {{{{c_2}} \over {{c_1} + {c_2}}}} \right)Q$$

$$ \Rightarrow q = \left( {{{12} \over {6 + 12}}} \right) \times 30\mu C$$ (From (1))

$$ \Rightarrow q = \left( {{{12} \over {18}}} \right) \times 30 = 20\mu c$$

and $$Q - q = 30 - 20 = 10\mu c$$

Hence, $$q = 10\mu c$$ and $${q_2} = 20\mu c$$

</details>

---

### Q24. (JEE MAIN 2025 · easy)

A parallel plate capacitor of capacitance 1 µF is charged to a potential difference of 20 V. The distance between plates is 1 µm. The energy density between plates of capacitor is :

A. $1.8 \times 10^3$ J/m^{3}
B. $2 \times 10^2$ J/m^{3}
C. $2 \times 10^{-4}$ J/m^{3}
D. $1.8 \times 10^5$ J/m^{3}

**Answer:** A

<details><summary>Solution</summary>

The energy density ($u$) between the plates of a capacitor is given by the formula:

$$ u = \frac{1}{2} \varepsilon_0 E^2 $$

where $\varepsilon_0$ is the permittivity of free space ($8.85 \times 10^{-12} \, \text{F/m}$) and $E$ is the electric field between the plates. The electric field $E$ is related to the potential difference $V$ and the separation $d$ between the plates by:

$$ E = \frac{V}{d} $$

Given:

Capacitance ($C$) = 1 µF = $1 \times 10^{-6} \, \text{F}$

Potential Difference ($V$) = 20 V

Distance ($d$) = 1 µm = $1 \times 10^{-6} \, \text{m}$

First, calculate the electric field $E$:

$$ E = \frac{V}{d} = \frac{20 \, \text{V}}{1 \times 10^{-6} \, \text{m}} = 2 \times 10^7 \, \text{V/m} $$

Now plug this into the formula for energy density:

$$ u = \frac{1}{2} \times 8.85 \times 10^{-12} \, \text{F/m} \times (2 \times 10^7 \, \text{V/m})^2 $$

Calculate $u$:

$$ u = \frac{1}{2} \times 8.85 \times 10^{-12} \times 4 \times 10^{14} $$

$$ u = 2 \times 8.85 \times 10^2 $$

$$ u = 1770 \, \text{J/m}^3 $$

This value is approximately $1.8 \times 10^3 \, \text{J/m}^3$. Therefore, the correct option is:

**Option A**: $1.8 \times 10^3 \, \text{J/m}^3$

</details>

---

### Q25. (JEE MAIN 2025 · medium)

Two capacitors $\mathrm{C}_1$ and $\mathrm{C}_2$ are connected in parallel to a battery. Charge-time graph is shown below for the two capacitors. The energy stored with them are $\mathrm{U}_1$ and $\mathrm{U}_2$, respectively. Which of the given statements is true?

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m6vws77i/24be3e84-0bac-4c12-babd-27e693a119f6/345c69e0-e5f3-11ef-ac74-491aa7357b34/file-jaoe38c1m6vws77j.png)

A. $\mathrm{C}_2>\mathrm{C}_1, \mathrm{U}_2>\mathrm{U}_1$
B. $\mathrm{C}_1>\mathrm{C}_2, \mathrm{U}_1>\mathrm{U}_2$
C. $\mathrm{C}_2>\mathrm{C}_1, \mathrm{U}_2<\mathrm{U}_1$
D. $\mathrm{C}_1>\mathrm{C}_2, \mathrm{U}_1<\mathrm{U}_2$

**Answer:** A

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m7ij3x77/4b6f747d-43bd-4c94-9c6b-d6ef98728be1/c177c230-f263-11ef-a32d-fb024e0b0102/file-jaoe38c1m7ij3x78.png)

Since parallel combination, so v is same for both

we know, $q=cv$

$\Rightarrow q \propto C$ (for constant v)

we can see in the graph,

at final state, $q_2 > q_1$,

so $c_2 > c_1$

Now, as $$u = {1 \over 2}c{v^2} \Rightarrow u \propto c$$ (for constant v)

$$ \Rightarrow {u_2} > {u_1}$$

Hence, option 1 is correct.

</details>

---

### Q26. (JEE MAIN 2025 · easy)

A parallel plate capacitor was made with two rectangular plates, each with a length of $l=3 \mathrm{~cm}$ and breath of $\mathrm{b}=1 \mathrm{~cm}$. The distance between the plates is $3 \mu \mathrm{~m}$. Out of the following, which are the ways to increase the capacitance by a factor of 10 ?

A. $l=30 \mathrm{~cm}, \mathrm{~b}=1 \mathrm{~cm}, \mathrm{~d}=1 \mu \mathrm{~m}$

B. $l=3 \mathrm{~cm}, \mathrm{~b}=1 \mathrm{~cm}, \mathrm{~d}=30 \mu \mathrm{~m}$

C. $l=6 \mathrm{~cm}, \mathrm{~b}=5 \mathrm{~cm}, \mathrm{~d}=3 \mu \mathrm{~m}$

D. $l=1 \mathrm{~cm}, \mathrm{~b}=1 \mathrm{~cm}, \mathrm{~d}=10 \mu \mathrm{~m}$

E. $l=5 \mathrm{~cm}, \mathrm{~b}=2 \mathrm{~cm}, \mathrm{~d}=1 \mu \mathrm{~m}$

Choose the correct answer from the options given below:

A. C only
B. A only
C. B and D only
D. C and E only

**Answer:** D

<details><summary>Solution</summary>

**The capacitance of a parallel plate capacitor is given by**

$$ C = \frac{\epsilon_0 A}{d}, $$

**where:**  

$$\epsilon_0$$ is the permittivity of free space,  

$$A$$ is the area of a plate, and  

$$d$$ is the separation between the plates.

A change in the capacitor’s dimensions will change its capacitance by a factor of

$$ \frac{C_{\text{new}}}{C_{\text{initial}}} = \frac{A_{\text{new}}}{A_{\text{initial}}} \cdot \frac{d_{\text{initial}}}{d_{\text{new}}}. $$

The initial dimensions are:  

Length: $$l = 3\,\text{cm} = 0.03\,\text{m},$$  

Breadth: $$b = 1\,\text{cm} = 0.01\,\text{m},$$  

Hence, the original area is 

$$ A_{\text{initial}} = 0.03 \times 0.01 = 3 \times 10^{-4}\,\text{m}^2, $$  

Plate separation: $$d_{\text{initial}} = 3\,\mu\text{m} = 3 \times 10^{-6}\,\text{m}.$$

**For each modification, we compare the new factor:**

**Case C:**  

New dimensions:  

$$l = 6\,\text{cm} = 0.06\,\text{m}, \quad b = 5\,\text{cm} = 0.05\,\text{m}.$$  

New area:  

$$      A_{\text{new}} = 0.06 \times 0.05 = 3 \times 10^{-3}\,\text{m}^2.      $$

Ratio of areas:  

$$      \frac{A_{\text{new}}}{A_{\text{initial}}} = \frac{3 \times 10^{-3}}{3 \times 10^{-4}} = 10.      $$

The plate separation is unchanged:  

$$      \frac{d_{\text{initial}}}{d_{\text{new}}} = \frac{3 \times 10^{-6}}{3 \times 10^{-6}} = 1.      $$

Overall factor:  

$$      10 \times 1 = 10.      $$

**Case E:**  

New dimensions:  

$$l = 5\,\text{cm} = 0.05\,\text{m}, \quad b = 2\,\text{cm} = 0.02\,\text{m}.$$  

New area:  

$$      A_{\text{new}} = 0.05 \times 0.02 = 1 \times 10^{-3}\,\text{m}^2.      $$

Ratio of areas:  

$$      \frac{A_{\text{new}}}{A_{\text{initial}}} = \frac{1 \times 10^{-3}}{3 \times 10^{-4}} \approx 3.33.      $$

New plate separation:  

$$d_{\text{new}} = 1\,\mu\text{m} = 1 \times 10^{-6}\,\text{m},$$  

so the ratio of separations is  

$$      \frac{d_{\text{initial}}}{d_{\text{new}}} = \frac{3 \times 10^{-6}}{1 \times 10^{-6}} = 3.      $$

Overall factor:  

$$      3.33 \times 3 \approx 10.      $$

**Both Case C and Case E yield a capacitance that is 10 times the original value.**

**Thus, the correct modifications are those in Case C and Case E.**

</details>

---

### Q27. (JEE MAIN 2025 · easy)

Identify the valid statements relevant to the given circuit at the instant when the key is closed.

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m6s6r3e9/6abf6caf-c16f-4123-b378-a1e91d7022e3/0e4cf610-e3e7-11ef-88dd-b362bfa8d3ce/file-jaoe38c1m6s6r3ea.png)

A. There will be no current through resistor $R$.

B. There will be maximum current in the connecting wires.

C. Potential difference between the capacitor plates A and B is minimum.

D. Charge on the capacitor plates is minimum.

Choose the correct answer from the options given below:

A. A, C Only
B. C, D Only
C. A, B, D Only
D. B, C, D Only

**Answer:** D

<details><summary>Solution</summary>

Initially, when the key in the circuit is closed, the capacitor behaves like a short circuit. This means:

**Maximum Current:** The current flowing through the circuit will be at its maximum since there is effectively no resistance offered by the capacitor, as it behaves like a wire.

**Current Through R:** Since the current is flowing through the circuit, including any resistors in series, the statement that there is no current through resistor $ R $ is incorrect.

**Charge on the Capacitor:** The charge stored on the capacitor plates is initially zero because it behaves as a short circuit.

**Potential Difference:** The potential difference across the capacitor is also zero at this instant because it is fully discharged.

Therefore, the valid statements at this instant are that the current in the circuit is at a maximum, the charge on the capacitor is zero, and the potential difference across the capacitor is zero.

</details>

---

### Q28. (JEE MAIN 2025 · easy)

Which one of the following is the correct dimensional formula for the capacitance in F ? $\mathrm{M}, \mathrm{L}, \mathrm{T}$ and $C$ stand for unit of mass, length, time and charge,

A. $[\mathrm{F}]=\left[\mathrm{CM}^{-1} \mathrm{~L}^{-2} \mathrm{~T}^2\right]$
B. $[\mathrm{F}]=\left[\mathrm{C}^2 \mathrm{M}^{-2} \mathrm{~L}^2 \mathrm{~T}^2\right]$
C. $[\mathrm{F}]=\left[\mathrm{C}^2 \mathrm{M}^{-1} \mathrm{~L}^{-2} \mathrm{~T}^2\right]$
D. $[\mathrm{F}]=\left[\mathrm{CM}^{-2} \mathrm{~L}^{-2} \mathrm{~T}^{-2}\right]$

**Answer:** C

<details><summary>Solution</summary>

The capacitance (in farads) is defined as the ratio of charge to potential difference. Let's go through the steps:

Capacitance is given by:  

$$C = \frac{Q}{V}$$  

where:

$ Q $ is the charge with dimensional symbol $ C $.

$ V $ is the potential difference.

Voltage (potential difference) is defined as energy per unit charge:  

$$V = \frac{W}{Q}$$  

where:

$ W $ is energy with dimensions:  

$$[W] = [M L^2 T^{-2}]$$

Therefore, the dimensions of voltage are:  

$$[V] = \frac{[ML^2T^{-2}]}{[C]}$$

Now, substitute this back into the expression for capacitance:  

$$[C] = \frac{[Q]}{[ML^2T^{-2}]/[C]} = \frac{[C]^2}{ML^2T^{-2}}$$

Simplifying gives:  

$$[C] = [C^2 M^{-1}L^{-2}T^2]$$

Comparing with the given options, we see that Option C is:  

$$[F] = [C^2 M^{-1}L^{-2}T^2]$$

Thus, the correct dimensional formula for the capacitance in farads is given by Option C.

</details>

---

### Q29. (JEE MAIN 2025 · easy)

An electron is made to enter symmetrically between two parallel and equally but oppositely charged metal plates, each of 10 cm length. The electron emerges out of the electric field region with a horizontal component of velocity $10^6 \mathrm{~m} / \mathrm{s}$. If the magnitude of the electric field between the plates is $9.1 \mathrm{~V} / \mathrm{cm}$, then the vertical component of velocity of electron is
(mass of electron $=9.1 \times 10^{-31} \mathrm{~kg}$ and charge of electron $=1.6 \times 10^{-19} \mathrm{C}$ )

A. $1 \times 10^6 \mathrm{~m} / \mathrm{s}$
B. $16 \times 10^6 \mathrm{~m} / \mathrm{s}$
C. $16 \times 10^4 \mathrm{~m} / \mathrm{s}$
D. 0

**Answer:** B

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m7smt176/98a48ccd-db2f-4f2b-856c-23c511bcd952/0daad320-f7f2-11ef-b129-4bab5261e889/file-jaoe38c1m7smt177.png)

No force in horizontal direction, i.e., $F_x=0$

$\Rightarrow a_x=0$

So, $v_x$ = constant

hence, $t=\frac{l}{v_x}$ ..... (1)

Now, for y-direction, using Ist equation of motion,

$${v_y} = {u_y} + {a_y}t$$

$$ \Rightarrow {v_y} = 0 + {{eE} \over m}\left( {{l \over {{v_x}}}} \right)$$ (from (1) and usiung $F=ma$ and $a=\frac{F}{m}$)

$$ \Rightarrow {v_y} = {{1.6 \times {{10}^{ - 19}} \times 9.1 \times {{10}^2} \times 0.1} \over {9.1 \times {{10}^{ - 31}} \times {{10}^6}}}$$

$$ = 1.6 \times {10^7}$$ m/s

$$ \Rightarrow {v_y} = 16 \times {10^6}$$ m/s.

</details>

---

### Q30. (JEE MAIN 2025 · medium)

A parallel-plate capacitor of capacitance $40 \mu \mathrm{~F}$ is connected to a 100 V power supply. Now the intermediate space between the plates is filled with a dielectric material of dielectric constant $\mathrm{K}=2$. Due to the introduction of dielectric material, the extra charge and the change in the electrostatic energy in the capacitor, respectively, are

A. 8 mC and 2.0 J
B. 4 mC and 0.2 J
C. 2 mC and 0.2 J
D. 2 mC and 0.4 J

**Answer:** B

<details><summary>Solution</summary>

Given, $$K = 2,\,C = 40\mu F,\,V = 100\,V$$

$$\Delta q = (KC)V - CV$$ (As $$q = CV$$)

$$ = (K - 1)CV$$

$$ = (2 - 1) \times 40 \times {10^{ - 6}} \times 100 = 4 \times {10^{ - 3}}C$$

$$\Delta q = 4\,mC$$

$$\Delta u = {1 \over 2}C'{V^2} - {1 \over 2}C{V^2}$$

$$ = {1 \over 2}{V^2}(C' - C) = {1 \over 2}{V^2}(KC - C)$$

$$ = {1 \over 2}{V^2}C(K - 1) = {1 \over 2} \times {10^4} \times 40 \times {10^{ - 6}}(2 - 1)$$

$$ = \Delta u = 2 \times {10^{ - 1}} = 0.2\,J$$

$$ \Rightarrow \Delta u = 0.2\,J$$

</details>

---

### Q31. (JEE MAIN 2024 · medium)

A capacitor of $$10 \mu \mathrm{F}$$ capacitance whose plates are separated by $$10 \mathrm{~mm}$$ through air and each plate has area $$4 \mathrm{~cm}^2$$ is now filled equally with two dielectric media of $$K_1=2, K_2=3$$ respectively as shown in figure. If new force between the plates is $$8 \mathrm{~N}$$. The supply voltage is ________ V.

![](https://app-content.cdn.examgoal.net/image/1lvayw6yv/5e6ca136-fcb0-4d84-8dc3-b89a330c4e0d/9edd6570-00a8-11ef-be3f-17279d79e67d/file-1lvayw6yw.png)


**Answer:** 80

<details><summary>Solution</summary>

$$\begin{array}{ll}
C_1=10 \mu \mathrm{F} & C_2=15 \mu \mathrm{F} \\
F=F_1+F_2 &
\end{array}$$

$$\begin{aligned}
& F=\frac{\left(10 \times 10^{-6} V\right)^2}{2 \cdot \frac{A}{2} \cdot \epsilon_0}+\frac{(15~~10)}{2 \cdot \frac{A}{2} \cdot \epsilon_0}=8 \\
& V^2=0.9 \times 10^{-4} \\
& V=0.95 \times 10^{-2} \mathrm{~V} \\
\end{aligned}$$

Data in consistent. Answer not matching.

</details>

---

### Q32. (JEE MAIN 2024 · medium)

The electric field between the two parallel plates of a capacitor of $$1.5 \mu \mathrm{F}$$ capacitance drops to one third of its initial value in $$6.6 \mu \mathrm{s}$$ when the plates are connected by a thin wire. The resistance of this wire is ________ $$\Omega$$. (Given, $$\log 3=1.1$$)


**Answer:** 4

<details><summary>Solution</summary>

To find the resistance of the wire connecting the two plates of the capacitor, we need to apply the formula that relates the time constant $$\tau$$ (in seconds) of a capacitor-resistor (CR) circuit to the capacitance C (in Farads) and resistance R (in Ohms). The time constant $$\tau$$ is given by:

$$\tau = R \times C$$

The time constant also defines the time it takes for the voltage across the capacitor (and therefore the electric field between the plates, since they are directly related) to drop to approximately $$\frac{1}{e}$$ (where $$e$$ is the base of natural logarithms, approximately equal to 2.718) of its initial value. However, the question states that the electric field drops to one-third of its initial value. Using the natural logarithm properties, we can relate this decay process to the concept of the time constant.

The formula for the voltage (or electric field) across a discharging capacitor as a function of time $$t$$ is:

$$V(t) = V_0 \times e^{-\frac{t}{RC}}$$

where:

- $$V(t)$$ is the voltage across the capacitor at time $$t$$,

- $$V_0$$ is the initial voltage,

- $$R$$ is the resistance,

- $$C$$ is the capacitance, and

- $$t$$ is the time.

Given that the electric field drops to one-third of its initial value in $$6.6 \mu \mathrm{s}$$, we can set $$V(t)$$ to $$\frac{1}{3}V_0$$ and solve for $$R$$:

$$\frac{1}{3}V_0 = V_0 \times e^{-\frac{6.6 \mu s}{R \times 1.5 \mu F}}$$

By dividing both sides by $$V_0$$, we simplify to:

$$\frac{1}{3} = e^{-\frac{6.6}{R \times 1.5}}$$

Taking the natural logarithm of both sides to solve for $$R$$:

$$\ln\left(\frac{1}{3}\right) = -\frac{6.6}{R \times 1.5}$$

Given that $$\ln\left(\frac{1}{3}\right) = \ln(3^{-1}) = -\ln(3) = -1.1$$ (since $$\log 3 = 1.1$$ and using the natural log instead of common log), we have:

$$-1.1 = -\frac{6.6}{R \times 1.5}$$

Solving for $$R$$:

$$R = \frac{6.6}{1.5 \times 1.1}$$

Now, calculate the value of $$R$$:

$$R = \frac{6.6}{1.65} = 4\, \Omega$$

Therefore, the resistance of the wire connecting the two plates of the capacitor is $$4 \, \Omega$$.

</details>

---

### Q33. (JEE MAIN 2024 · medium)

Three capacitors of capacitances $$25 \mu \mathrm{F}, 30 \mu \mathrm{F}$$ and $$45 \mu \mathrm{F}$$ are connected in parallel to a supply of $$100 \mathrm{~V}$$. Energy stored in the above combination is E. When these capacitors are connected in series to the same supply, the stored energy is $$\frac{9}{x} \mathrm{E}$$. The value of $$x$$ is _________.


**Answer:** 86

<details><summary>Solution</summary>

$$E=\frac{1}{2}(25+30+45)(100)^2 \quad \text{.... (i)}$$

$$\text { Also, } \frac{9}{x} E=\frac{1}{2} \frac{1}{\left(\frac{1}{25}+\frac{1}{30}+\frac{1}{45}\right)}(100)^2 \quad \text{.... (ii)}$$

From (i) and (ii)

$$x=86$$

</details>

---

### Q34. (JEE MAIN 2024 · medium)

A parallel plate capacitor of capacitance $$12.5 \mathrm{~pF}$$ is charged by a battery connected between its plates to potential difference of $$12.0 \mathrm{~V}$$. The battery is now disconnected and a dielectric slab $$(\epsilon_{\mathrm{r}}=6)$$ is inserted between the plates. The change in its potential energy after inserting the dielectric slab is ________ $$\times10^{-12} \mathrm{~J}$$.


**Answer:** 750

<details><summary>Solution</summary>

$$\begin{aligned}
E_1 & =\frac{1}{2}\left(\frac{25}{2}\right) \times 10^{-12} \times 144 \\
& =900 \times 10^{-12} \mathrm{~J} \\
E_2 & =\frac{1}{2}\left(6 \times \frac{25}{2} \times 10^{-12}\right)\left(\frac{12}{6}\right)^2=150 \times 10^{-12} \mathrm{~J} \\
\Delta E & =750 \times 10^{-12} \mathrm{~J}
\end{aligned}$$

</details>

---

### Q35. (JEE MAIN 2024 · medium)

In an electrical circuit drawn below the amount of charge stored in the capacitor is _______ $\mu$ C.

![](https://app-content.cdn.examgoal.net/image/6y3zli1lsaqtume/d6f7b4cf-6e8f-4a15-91fb-22c39f29f6d8/6e8a0e60-c524-11ee-94a9-d124b3795c4c/file-6y3zli1lsaqtumf.png)


**Answer:** 60

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/6y3zli1lsc14w9u/67a33826-53b1-48ab-9be9-ddb8be9d75df/85a80420-c5d9-11ee-baf2-61ef5327b65c/file-6y3zli1lsc14w9v.png)

In steady state there will be no current in branch of capacitor, so no voltage drop across $\mathrm{R}_2=5 \Omega$

$$
\begin{aligned}
& \mathrm{I}_2=0 \\\\
& I_1=I_3=\frac{10}{4+6}=1 \mathrm{~A} \\\\
& \mathrm{~V}_{\mathrm{R}_3}=\mathrm{V}_{\mathrm{c}}+\mathrm{V}_{\mathrm{R}_2}, \quad \mathrm{~V}_{\mathrm{R}_2}=0
\end{aligned}
$$

$\begin{aligned} & \mathrm{I}_3 \mathrm{R}_3=\mathrm{V}_{\mathrm{c}} \\\\ & \mathrm{V}_{\mathrm{c}}=1 \times 6=6 \text { volt } \\\\ & \mathrm{q}_{\mathrm{c}}=\mathrm{CV}_{\mathrm{c}}=10 \times 6=60 \mu \mathrm{C}\end{aligned}$

</details>

---

### Q36. (JEE MAIN 2024 · medium)

A parallel plate capacitor with plate separation $$5 \mathrm{~mm}$$ is charged up by a battery. It is found that on introducing a dielectric sheet of thickness $$2 \mathrm{~mm}$$, while keeping the battery connections intact, the capacitor draws $$25 \%$$ more charge from the battery than before. The dielectric constant of the sheet is _________.


**Answer:** 2

<details><summary>Solution</summary>

Without dielectric

$$\mathrm{Q}=\frac{\mathrm{A} \in_0}{\mathrm{~d}} \mathrm{~V}$$

with dielectric

$$Q=\frac{A \in_0 V}{d-t+\frac{t}{K}}$$

given

$$\begin{aligned}
& \frac{\mathrm{A} \in_0 \mathrm{~V}}{\mathrm{~d}-\mathrm{t}+\frac{\mathrm{t}}{\mathrm{K}}}=(1.25) \frac{\mathrm{A} \in_0 \mathrm{~V}}{\mathrm{~d}} \\
& \Rightarrow 1.25\left(3+\frac{2}{\mathrm{~K}}\right)=5 \\
& \Rightarrow \mathrm{K}=2
\end{aligned}$$

</details>

---

### Q37. (JEE MAIN 2024 · easy)

A capacitor of capacitance $$\mathrm{C}$$ and potential $$\mathrm{V}$$ has energy $$\mathrm{E}$$. It is connected to another capacitor of capacitance $$2 \mathrm{C}$$ and potential $$2 \mathrm{~V}$$. Then the loss of energy is $$\frac{x}{3} \mathrm{E}$$, where $$x$$ is _______.


**Answer:** 2

<details><summary>Solution</summary>

$$\begin{aligned}
& \text { Energy loss }=\frac{1}{2} \frac{C_1 C_2}{C_1+C_2}\left(V_1-V_2\right)^2 \\
& =\frac{2}{3} \cdot E \\
& \therefore x=2
\end{aligned}$$

</details>

---

### Q38. (JEE MAIN 2024 · medium)

In the given figure, the charge stored in $$6 \mu F$$ capacitor, when points $$A$$ and $$B$$ are joined by a connecting wire is __________ $$\mu C$$.

![](https://app-content.cdn.examgoal.net/image/6y3zli1lsg9tnou/02320d88-fb62-4438-b487-13d74fe76264/a1e2a4e0-c82e-11ee-8c6b-bfa4f1fff66a/file-6y3zli1lsg9tnov.png)


**Answer:** 36

<details><summary>Solution</summary>

At steady state, capacitor behaves as an open circuit and current flows in circuit as shown in the diagram.

![](https://app-content.cdn.examgoal.net/image/6y3zli1lsr7n3ip/11a2b1a8-833e-4741-bb7a-c2bdd9147314/b855c720-ce32-11ee-9412-cd4f9c6f2c40/file-6y3zli1lsr7n3iq.png)

$$\begin{aligned}
& \mathrm{R}_{\mathrm{eq}}=9 \Omega \\
& \mathrm{i}=\frac{9 \mathrm{~V}}{9 \Omega}=1 \mathrm{~A} \\
& \Delta \mathrm{V}_{6 \Omega}=1 \times 6=6 \mathrm{~V} \\
& \mathrm{~V}_{\mathrm{A}}=3 \mathrm{~V}
\end{aligned}$$

So, potential difference across 6$$\mu$$F is 6 V.

$$\begin{aligned}
\text { Hence } \mathrm{Q} & =\mathrm{C} \Delta \mathrm{V} \\
& =6 \times 6 \times 10^{-6} \mathrm{C} \\
& =36 \mu \mathrm{C}
\end{aligned}$$

</details>

---

### Q39. (JEE MAIN 2024 · medium)

A $$16 \Omega$$ wire is bend to form a square loop. A $$9 \mathrm{~V}$$ battery with internal resistance $$1 \Omega$$ is connected across one of its sides. If a $$4 \mu F$$ capacitor is connected across one of its diagonals, the energy stored by the capacitor will be $$\frac{x}{2} \mu J$$, where $$x=$$ _________


**Answer:** 81

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1lt2xedjy/60f44ef6-b510-41ec-ab7a-933525632e2d/124e23e0-d4a4-11ee-bdd1-01c80c3e2d9a/file-1lt2xedjz.png)

$$\begin{aligned}
& I=\frac{V}{R_{\text {eq }}} I=\frac{V}{R_{\text {eq }}}=\frac{9}{1+\frac{12 \times 4}{12+4}}=\frac{9}{4} \\
& I_1=\frac{9}{4} \times \frac{4}{16}=\frac{9}{16} \\
& V_A-V_B=I_1 \times 8=\frac{9}{16} \times 8=\frac{9}{2} V \\
& \therefore U=\frac{1}{2} \times 4 \times \frac{81}{4} \mu J \\
& \therefore U=\frac{81}{2} \mu J \\
& \therefore x=81
\end{aligned}$$

</details>

---

### Q40. (JEE MAIN 2024 · medium)

The charge accumulated on the capacitor connected in the following circuit is _______ $$\mu \mathrm{C}$$ (Given $$\mathrm{C}=150 \mu \mathrm{F})$$

![](https://app-content.cdn.examgoal.net/image/6y3zli1lscu2dvx/b198667f-83ea-42ed-b2da-30b99ce56a4b/a894aee0-c64a-11ee-9d8b-f1be86a1b2f3/file-6y3zli1lscu2dvy.png)


**Answer:** 400

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/6y3zli1lscu3le1/3221a380-d3b9-4f64-9a81-f85f78708d33/ca2f96a0-c64a-11ee-9d8b-f1be86a1b2f3/file-6y3zli1lscu3le2.png)

$$\begin{aligned}
& \mathrm{V}_{\mathrm{A}}+\frac{10}{3}(1)-6(1)=\mathrm{V}_{\mathrm{B}} \\
& \mathrm{V}_{\mathrm{A}}-\mathrm{V}_{\mathrm{B}}=6-\frac{10}{3}=\frac{8}{3} \mathrm{volt} \\
& \mathrm{Q}=\mathrm{C}\left(\mathrm{V}_{\mathrm{A}}-\mathrm{V}_{\mathrm{B}}\right) \\
& =150 \times \frac{8}{3}=400 \mu \mathrm{C}
\end{aligned}$$

</details>

---

### Q41. (JEE MAIN 2024 · medium)

A capacitor is made of a flat plate of area A and a second plate having a stair-like structure as shown in figure. If the area of each stair is $$\frac{A}{3}$$ and the height is $$d$$, the capacitance of the arrangement is :

![](https://app-content.cdn.examgoal.net/image/1luyazttb/35fc6e12-caeb-4d48-a143-c1a1afb040cf/c10c4b00-f9b1-11ee-b1bd-c1c37847b813/file-1luyazttc.png)

A. $$\frac{11 \epsilon_{\mathrm{o}} \mathrm{A}}{20 \mathrm{~d}}$$
B. $$\frac{13 \epsilon_{\mathrm{o}} \mathrm{A}}{17 \mathrm{~d}}$$
C. $$\frac{18 \epsilon_{\mathrm{o}} \mathrm{A}}{11 \mathrm{~d}}$$
D. $$\frac{11 \epsilon_{\mathrm{o}} \mathrm{A}}{18 \mathrm{~d}}$$

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& C=C_1+C_2+C_3 \\
& =\frac{A \epsilon_0}{3 d}+\frac{A}{6} \frac{\epsilon_0}{d}+\frac{A \epsilon_0}{g D} \\
& =\frac{A \epsilon_0}{d}\left(\frac{1}{3}+\frac{1}{6}+\frac{1}{9}\right) \\
& =\frac{11}{18} \frac{A \epsilon_0}{d}
\end{aligned}$$

</details>

---

### Q42. (JEE MAIN 2024 · medium)

A capacitor has air as dielectric medium and two conducting plates of area $$12 \mathrm{~cm}^2$$ and they are $$0.6 \mathrm{~cm}$$ apart. When a slab of dielectric having area $$12 \mathrm{~cm}^2$$ and $$0.6 \mathrm{~cm}$$ thickness is inserted between the plates, one of the conducting plates has to be moved by $$0.2 \mathrm{~cm}$$ to keep the capacitance same as in previous case. The dielectric constant of the slab is : (Given $$\epsilon_0=8.834 \times 10^{-12} \mathrm{~F} / \mathrm{m}$$)

A. 1.50
B. 0.66
C. 1.33
D. 1

**Answer:** A

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1lw4xr87f/2bfc35fc-cdad-4ec5-bc19-fb1602f5ce82/af20e1b0-1123-11ef-a3e8-ff0446908720/file-1lw4xr87g.png)

$$\begin{aligned}
& \frac{\in_0 A}{d}=\frac{\epsilon_0 A}{\frac{d}{k}+\frac{0.2}{1}} \\
& \Rightarrow \quad 0.6-0.2=\frac{0.6}{k} \\
& \quad k=\frac{0.6}{0.4}=1.5
\end{aligned}$$

</details>

---

### Q43. (JEE MAIN 2024 · medium)

A galvanometer $(G)$ of $2 \Omega$ resistance is connected in the given circuit. The ratio of charge stored in $C_1$ and $C_2$ is :
![](https://app-content.cdn.examgoal.net/image/6y3zli1lsaqm45d/a41bd58d-4ed8-46ee-9f77-3eda73a69a5a/976d1620-c523-11ee-94a9-d124b3795c4c/file-6y3zli1lsaqm45e.png)

A. 1
B. $\frac{2}{3}$
C. $\frac{3}{2}$
D. $\frac{1}{2}$

**Answer:** D

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/6y3zli1lsc4gqim/e6fad96e-f70e-4ec2-8529-57b14590ac2d/8a4e95e0-c5e6-11ee-9fee-3bdb52bb2fc8/file-6y3zli1lsc4gqin.png)

In steady state

$$
\begin{aligned}
& { R_{eq} }=12 \Omega \\\\
& I=\frac{6}{12}=0.5 \mathrm{~A}
\end{aligned}
$$

P.D across $C_1=3 \mathrm{~V}$ 

P.D acoross $\mathrm{C}_2=4 \mathrm{~V}$

$$
\begin{aligned}
& \mathrm{q}_1=\mathrm{C}_1 \mathrm{~V}_1=12 \mu \mathrm{C} \\\\
& \mathrm{q}_2=\mathrm{C}_2 \mathrm{~V}_2=24 \mu \mathrm{C}
\end{aligned}
$$

$$
\frac{\mathrm{q}_1}{\mathrm{q}_2}=\frac{1}{2}
$$

</details>

---

### Q44. (JEE MAIN 2024 · medium)

Two identical capacitors have same capacitance $C$. One of them is charged to the potential $V$ and other to the potential $2 \mathrm{~V}$. The negative ends of both are connected together. When the positive ends are also joined together, the decrease in energy of the combined system is :

A. $\frac{1}{4} \mathrm{CV}^2$
B. $\frac{3}{4} \mathrm{CV}^2$
C. $\frac{1}{2} \mathrm{CV}^2$
D. $2 \mathrm{CV}^2$

**Answer:** A

<details><summary>Solution</summary>

To solve the problem, let's start by considering the energy stored in each capacitor before they are connected together.

The energy stored in a capacitor is given by the formula:

$$E = \frac{1}{2} C V^2$$

Where $E$ is the energy, $C$ is the capacitance, and $V$ is the potential.

For the first capacitor charged to the potential $V$, the energy stored is:

$$E_1 = \frac{1}{2} C V^2$$

For the second capacitor charged to the potential $2V$, the energy stored is:

$$E_2 = \frac{1}{2} C (2V)^2 = \frac{1}{2} C \cdot 4V^2 = 2 CV^2$$

The total initial energy stored in the system is the sum of $E_1$ and $E_2$:

$$E_{\text{initial}} = E_1 + E_2 = \frac{1}{2} CV^2 + 2 CV^2 = \frac{5}{2} CV^2$$

When the two capacitors are connected together, their potentials will become equal because they are identical capacitors. Let's denote this final potential as $V_f$. The total charge before and after the connection remains constant because charge is conserved. Therefore, we can write:

$$C \cdot V + C \cdot 2V = 2C \cdot V_f$$

Simplifying this equation gives us the final potential:

$$V + 2V = 2 V_f$$

$$3V = 2 V_f$$

$$V_f = \frac{3}{2} V$$

The final energy stored in the system when the capacitors are connected is now the total energy stored across both capacitors at the final potential $V_f$:

$$E_{\text{final}} = 2 \cdot \frac{1}{2} C V_f^2 = 2 \cdot \frac{1}{2} C \left(\frac{3}{2} V\right)^2 = C \cdot \frac{9}{4} V^2$$

The decrease in energy $ \Delta E $ of the combined system is the initial energy minus the final energy:

$$\Delta E = E_{\text{initial}} - E_{\text{final}}$$

$$\Delta E = \frac{5}{2} CV^2 - \frac{9}{4} CV^2$$

$$\Delta E = \frac{10}{4} CV^2 - \frac{9}{4} CV^2$$

$$\Delta E = \frac{1}{4} CV^2$$

The correct answer is:

Option A: $\frac{1}{4} CV^2$

</details>

---

### Q45. (JEE ADVANCED 2024 · hard)

Four identical thin, square metal sheets, $S_1, S_2, S_3$ and $S_4$, each of side $a$ are kept parallel to each other with equal distance $d(\ll a)$ between them, as shown in the figure. Let $${C_0} = {{{\varepsilon _0}{a^2}} \over d}$$, where $\varepsilon_0$ is the permittivity of free space.

![](https://app-content.cdn.examgoal.net/image/6y3zli1lwpwv2ta/bea0af9c-661a-474b-ba44-3b31aa43153f/a6b531e0-1cac-11ef-a7f1-8b6b33c30c4d/file-6y3zli1lwpwv2tb.webp)

Match the quantities mentioned in **List-I** with their values in **List-II** and choose the correct option.

        table {
            width: 100%;
            border-collapse: collapse;
        }
        th {
            background-color: #1E90FF;
            color: white;
        }
        th, td {
            border: 1px solid lightgrey;
            padding: 8px;
            text-align: left;
        }
        body[data-theme='dark'] th, body[data-theme='dark'] td {
            border: 1px solid white;
        }
    
    
        
            List-I
            List-II
        
    
    
        
            (P) The capacitance between $S_1$ and $S_4$, with $S_2$ and $S_3$ not connected, is
            (1) $3C_0$
        
        
            (Q) The capacitance between $S_1$ and $S_4$, with $S_2$ shorted to $S_3$, is
            (2) $\frac{C_0}{2}$
        
        
            (R) The capacitance between $S_1$ and $S_3$, with $S_2$ shorted to $S_4$, is
            (3) $\frac{C_0}{3}$
        
        
            (S) The capacitance between $S_1$ and $S_2$, with $S_3$ shorted to $S_1$, and $S_2$ shorted to $S_4$, is
            (4) $\frac{2C_0}{3}$
        
        
            
            (5) $2C_0$

A. $\mathrm{P} \rightarrow 3 ; \mathrm{Q} \rightarrow 2 ; \mathrm{R} \rightarrow 4 ; \mathrm{S} \rightarrow 5$
B. $\mathrm{P} \rightarrow 2 ; \mathrm{Q} \rightarrow 3 ; \mathrm{R} \rightarrow 2 ; \mathrm{S} \rightarrow 1$
C. $\mathrm{P} \rightarrow 3 ; \mathrm{Q} \rightarrow 2 ; \mathrm{R} \rightarrow 4 ; \mathrm{S} \rightarrow 1$
D. $\mathrm{P} \rightarrow 3 ; \mathrm{Q} \rightarrow 2 ; \mathrm{R} \rightarrow 2 ; \mathrm{S} \rightarrow 5$

**Answer:** C

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1lziqjl7w/0b4d8d2a-1465-4821-9816-605ec4e6ad26/1a0836c0-541f-11ef-bbf7-3b0ed6883d86/file-jaoe38c1lziqjl7x.png)

![](https://app-content.cdn.examgoal.net/image/jaoe38c1lziqji7b/930c4de5-398c-49cc-9744-0dd804470e6a/17b3bf70-541f-11ef-bbf7-3b0ed6883d86/file-jaoe38c1lziqji7c.png)

![](https://app-content.cdn.examgoal.net/image/jaoe38c1lziqjez4/a1bd995c-5449-4224-b4f6-5a033b2d279b/15357900-541f-11ef-bbf7-3b0ed6883d86/file-jaoe38c1lziqjez5.png)

![](https://app-content.cdn.examgoal.net/image/jaoe38c1lziqjbck/f9c42419-7d40-471a-83f6-296b52af5f39/12684f40-541f-11ef-bbf7-3b0ed6883d86/file-jaoe38c1lziqjbcl.png)

![](https://app-content.cdn.examgoal.net/image/jaoe38c1lziqj89c/cb351665-7bf6-474f-b438-0094a40d502f/10055900-541f-11ef-bbf7-3b0ed6883d86/file-jaoe38c1lziqj89d.png)

</details>

---

### Q46. (JEE MAIN 2023 · easy)

In the given figure the total charge stored in the combination of capacitors is $100~ \mu \mathrm{C}$. The value of ' $x$ ' is _________.

![](https://app-content.cdn.examgoal.net/image/1lgo1owx5/66443787-2c88-4d6f-a724-ca09d894203b/8195d990-dee2-11ed-af59-7d40b6147d53/file-1lgo1owx6.png)


**Answer:** 5

<details><summary>Solution</summary>

Charge on $\mathrm{C}_1$ is $\mathrm{Q}_1=2 \times 10=20 \mu \mathrm{C}$ .....(i)

Charge on $\mathrm{C}_2$ is $\mathrm{Q}_2=\mathrm{x} \times 10=10 \mathrm{x} \mu \mathrm{C}$ .....(ii)

Charge on $\mathrm{C}_3$ is $\mathrm{Q}_3=3 \times 10=30 \mu \mathrm{C}$ .....(iii)

Total charge $20+10 \mathrm{x}+30=100$ $\Rightarrow x=5$

</details>

---

### Q47. (JEE MAIN 2023 · medium)

In the circuit shown, the energy stored in the capacitor is $$n ~\mu \mathrm{J}$$. The value of $$n$$ is __________

![](https://app-content.cdn.examgoal.net/image/1lgpkw8f4/447594ee-dc30-4975-8540-5fb522a14e59/633c4a00-dfba-11ed-ae63-1b5c56cec3c4/file-1lgpkw8f5.png)


**Answer:** 75

<details><summary>Solution</summary>

$$
\begin{aligned}
& \mathrm{I}_1=\frac{12}{3+9}=1 \mathrm{~A} \\\\
& \mathrm{I}_2=\frac{12}{4+2}=2 \mathrm{~A}
\end{aligned}
$$

![](https://app-content.cdn.examgoal.net/image/1lgsno4xb/175e8e59-bf33-4635-8e37-5b57673ff282/97662f00-e16b-11ed-b529-e972ab4de0e3/file-1lgsno4xc.png)

$$
\begin{aligned}
& \mathrm{V}_{\mathrm{A}}-\mathrm{V}_{\mathrm{C}}=3 \mathrm{I}_1=3 \mathrm{~V} \\\\
& \mathrm{~V}_{\mathrm{A}}-\mathrm{V}_{\mathrm{D}}=2 \times 4=8 \mathrm{~V}
\end{aligned}
$$

Subtracting eq. (1) from eq. (2)

$$
\begin{aligned}
& \mathrm{V}_{\mathrm{C}}-\mathrm{V}_{\mathrm{D}}=5 \mathrm{~V} \Rightarrow \mathrm{V}=5 \mathrm{~V} \\\\
& \mathrm{U}=\frac{1}{2} \mathrm{CV}^2=\frac{1}{2} \times 6 \times 5^2=75 \mu \mathrm{J}
\end{aligned}
$$

</details>

---

### Q48. (JEE MAIN 2023 · medium)

In the given circuit, $$\mathrm{C}_{1}=2 \mu \mathrm{F}, \mathrm{C}_{2}=0.2 \mu \mathrm{F}, \mathrm{C}_{3}=2 \mu \mathrm{F}, \mathrm{C}_{4}=4 \mu \mathrm{F}, \mathrm{C}_{5}=2 \mu \mathrm{F}, \mathrm{C}_{6}=2 \mu \mathrm{F}$$, The charge stored on capacitor $$\mathrm{C}_{4}$$ is ____________ $$\mu \mathrm{C}$$.

![](https://app-content.cdn.examgoal.net/image/1lgtuf2hm/a5127c1c-df98-4a47-97ce-169550b1ad18/c3c9bba0-e212-11ed-a71b-5bec0e8df462/file-1lgtuf2hn.png)


**Answer:** 4

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1libki1h3/0730c3f0-f336-45fd-9237-3def8f9ee9b7/4e356070-ff9e-11ed-bd74-05e0eb917e20/file-1libki1h4.png)

$$
\begin{aligned}
& \mathrm{C}_{\mathrm{eq}}=0.5 \mu \mathrm{F} \\\\
& \mathrm{Q}=0.5 \times 10=5 \mu \mathrm{C} \\\\
& \mathrm{Q}^{\prime}=\frac{5 \mu \mathrm{C} \times 0.8}{0.8+0.2}=4 \mu \mathrm{C}
\end{aligned}
$$

</details>

---

### Q49. (JEE MAIN 2023 · easy)

A $$600 ~\mathrm{pF}$$ capacitor is charged by $$200 \mathrm{~V}$$ supply. It is then disconnected from the supply and is connected to another uncharged $$600 ~\mathrm{pF}$$ capacitor. Electrostatic energy lost in the process is ____________ $$\mu \mathrm{J}$$


**Answer:** 6

<details><summary>Solution</summary>

The energy stored in a capacitor can be calculated using the formula:

$ U = \frac{1}{2} C V^2 $

where:

- (U) is the energy,

- (C) is the capacitance,

- (V) is the voltage.

Initially, the energy stored in the first capacitor is:

$ U_{\text{initial}} = \frac{1}{2} C V^2 = \frac{1}{2} \times 600 \times 10^{-12} \, \text{F} \times (200 \, \text{V})^2 = 0.012 \, \text{J} = 12 \, \mu\text{J}. $

When the charged capacitor is connected to the uncharged capacitor, the charge will distribute equally between them because they have the same capacitance. Therefore, the final voltage across each capacitor is half of the initial voltage, i.e., 100 V.

The energy in each capacitor after the redistribution is:

$ U_{\text{final each}} = \frac{1}{2} C \left(\frac{V}{2}\right)^2 = \frac{1}{2} \times 600 \times 10^{-12} \, \text{F} \times (100 \, \text{V})^2 = 0.003 \, \text{J} = 3 \, \mu\text{J}. $

As there are two capacitors, the total final energy is:

$ U_{\text{final total}} = 2 \times U_{\text{final each}} = 2 \times 3 \, \mu\text{J} = 6 \, \mu\text{J}. $

The energy loss is the difference between the initial energy and the final energy:

$ \Delta U = U_{\text{initial}} - U_{\text{final total}} = 12 \, \mu\text{J} - 6 \, \mu\text{J} = 6 \, \mu\text{J}. $

</details>

---

### Q50. (JEE MAIN 2023 · medium)

As shown in the figure, two parallel plate capacitors having equal plate area of $$200 \mathrm{~cm}^{2}$$ are joined in such a way that $$a \neq b$$. The equivalent capacitance of the combination is $$x \in_{0} \mathrm{~F}$$. The value of $$x$$ is ____________.

![](https://app-content.cdn.examgoal.net/image/1lh5okddj/66ee0808-cce7-46e0-b7ce-543960fbdc6b/4842ec70-e895-11ed-8179-292e62481b94/file-1lh5okddk.png)


**Answer:** 5

<details><summary>Solution</summary>

$$
\begin{aligned}
& c=\frac{\varepsilon_0 A}{(d-c)} \\\\
& =\frac{\varepsilon_0 \times 200 \times 10^{-4}}{4 \times 10^{-3}} \\\\
& \therefore x=5
\end{aligned}
$$

The situation is equivalent to a conducting slab placed between the plates

</details>

---

### Q51. (JEE MAIN 2023 · medium)

A parallel plate capacitor with plate area $$\mathrm{A}$$ and plate separation $$\mathrm{d}$$ is filled with a dielectric material of dielectric constant $$K=4$$. The thickness of the dielectric material is $$x$$, where $$x < d$$.

![](https://app-content.cdn.examgoal.net/image/1lh30l0a5/f8f17a76-ba0c-46c8-a54f-3c8f26244a0a/ed8ea5d0-e71d-11ed-ab3e-bf3b57063390/file-1lh30l0a6.png)

Let $$\mathrm{C}_{1}$$ and $$\mathrm{C}_{2}$$ be the capacitance of the system for $$\chi=\frac{1}{3} d$$ and $$\mathcal{X}=\frac{2 d}{3}$$, respectively. If $$\mathrm{C}_{1}=2 \mu \mathrm{F}$$ the value of $$\mathrm{C}_{2}$$ is __________ $$\mu \mathrm{F}$$


**Answer:** 3

<details><summary>Solution</summary>

Given,
$$
C_1=2 \mu \mathrm{F} \text { and } K=4
$$

$\Rightarrow C_1=\frac{\varepsilon_0 A}{\left(\frac{\frac{d}{3}}{K}+\frac{2 d}{3}\right)}=\frac{\varepsilon_0 A}{\left(\frac{d}{3 \times 4}+\frac{2 d}{3}\right)}$

$$
\Rightarrow 2 \mu F=\frac{\varepsilon_0 A \times 12}{9 d}=\frac{4}{3} \frac{\varepsilon_0 A}{d}
$$

$\Rightarrow 2 \mu F=\frac{4}{3} \frac{\varepsilon_0 A}{d} \quad\left(\right.$ for $\left.x=\frac{1}{3} d\right)$

$\Rightarrow \frac{\varepsilon_0 A}{d}=\frac{3}{2} \mu \mathrm{F}$

Now,

$$
\begin{aligned}
& C_2=\frac{\varepsilon_0 A}{\left(\frac{\frac{2 d}{3}}{K}+\frac{d}{3}\right)} \quad\left(\text { for } x=\frac{2 d}{3}\right) \\\\
& \Rightarrow C_2=\frac{\varepsilon_0 A}{\left(\frac{2 d}{12}+\frac{d}{3}\right)} \\\\
& \Rightarrow C_2=\frac{\varepsilon_0 A}{\left(\frac{2 d}{12}+\frac{d}{3}\right)} \\\\
& \Rightarrow C_2=\frac{12 \varepsilon_0 A}{2 d+4 d}=\frac{2 \varepsilon_0 A}{d}=\frac{3}{2} \times 2 \\\\
& =3 \mu \mathrm{F}
\end{aligned}
$$

</details>

---

### Q52. (JEE MAIN 2023 · medium)

For the given circuit, in the steady state, $\left|\mathrm{V}_{\mathrm{B}}-\mathrm{V}_{\mathrm{D}}\right|=$
________ V.

![](https://app-content.cdn.examgoal.net/image/1ldpjnams/fbdf8583-87bc-4532-a993-a3983dd28a8a/db659540-a450-11ed-95cd-1581a77aef12/file-1ldpjnamt.png)


**Answer:** 1

<details><summary>Solution</summary>

In steady state, capacitor behaves as an open circuit. Circuit is :

![](https://app-content.cdn.examgoal.net/image/1lebxj12a/27a5fba1-a796-4204-b0d5-f8af05b80519/62dd0020-b0a0-11ed-a0da-1fff956b892c/file-1lebxj12b.png)

$\Rightarrow i_{A B}=\frac{6}{3}=2 \mathrm{~A} $

$ i_{A D}=\frac{6}{12}=0.5 \mathrm{~A}$

$\Rightarrow V_{B}+2 \times 2-10 \times 0.5=V_{D}$

$\Rightarrow V_{B}-V_{D}=1$ volt

</details>

---

### Q53. (JEE MAIN 2023 · medium)

Two parallel plate capacitors $C_{1}$ and $C_{2}$ each having capacitance of $10 \mu \mathrm{F}$ are individually charged by a 100 V D.C. source. Capacitor $C_{1}$ is kept connected to the source and a dielectric slab is inserted between it plates. Capacitor $\mathrm{C}_{2}$ is disconnected from the source and then a dielectric slab is inserted in it. Afterwards the capacitor $C_{1}$ is also disconnected from the source and the two capacitors are finally connected in parallel combination. The common potential of the combination will be ________ V.

(Assuming Dielectric constant $=10$ )


**Answer:** 55

<details><summary>Solution</summary>

Charge on $\mathrm{C}_{1}=\mathrm{KCV}$

And charge on $\mathrm{C}_{2}=\mathrm{CV}$

When they are connected in parallel charge will be equally divided so charge on one capacitor is

$q=\frac{K+1}{2} \mathrm{CV}$

So, $V=\frac{q}{K C}=\frac{K+1}{2 K}=55 \mathrm{~V}$

</details>

---

### Q54. (JEE MAIN 2023 · medium)

A capacitor of capacitance $$900 \mu \mathrm{F}$$ is charged by a $$100 \mathrm{~V}$$ battery. The capacitor is disconnected from the battery and connected to another uncharged identical capacitor such that one plate of uncharged capacitor connected to positive plate and another plate of uncharged capacitor connected to negative plate of the charged capacitor. The loss of energy in this process is measured as $$x \times 10^{-} { }^{2} \mathrm{~J}$$. The value of $$x$$ is _____________.


**Answer:** 225

<details><summary>Solution</summary>

$${U_i} = {1 \over 2}C{V^2} = {1 \over 2} \times 900 \times {10^{ - 6}} \times {100^2} = 4.5$$ J

As the other capacitor is identical therefore charge is equally divided and potential difference across the capacitors becomes half. So

$${U_f} = {1 \over 2}2C{\left( {{V \over 2}} \right)^2} = {1 \over 2} \times 2 \times 900 \times {10^{ - 6}}{\left( {{{100} \over 2}} \right)^2}$$

$$ = {9 \over 4}$$ J = 2.25 J

So, loss in energy $$\Delta {U_{loss}} = {U_i} - {U_f}$$

= 2.25 J

= 225 $$\times$$ 10$$^{-2}$$ J

</details>

---

### Q55. (JEE MAIN 2023 · medium)

A capacitor has capacitance 5$$\mu$$F when it's parallel plates are separated by air medium of thickness d. A slab of material of dielectric constant 1.5 having area equal to that of plates but thickness $$\frac{d}{2}$$ is inserted between the plates. Capacitance of the capacitor in the presence of slab will be __________ $$\mu$$F.


**Answer:** 6

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1ledm9s54/971e9f03-de7f-4bb1-892a-71705e3b5fb2/ee915380-b18d-11ed-a682-13f364283dca/file-1ledm9s55.png)

$C=\frac{\varepsilon_{0} A}{d} K$

When completely air filled

$C=5 \mu \mathrm{F}=\frac{\varepsilon_{0} A}{d} \quad...(1)$

When half filled with $K=1.5$

$$
\begin{gathered}
\frac{1}{C_{\mathrm{eq}}}=\frac{\frac{d}{2}}{\varepsilon_{0} A}+\frac{\frac{d}{2}}{\varepsilon_{0} A K} \\\\
C_{\text {eq }}=\left(\frac{2 K}{K+1}\right) \frac{\varepsilon_{0} A}{d} \quad...(2)
\end{gathered}
$$

From (1) & (2)

$C_{\mathrm{eq}}=\left(\frac{2 \times 1.5}{1.5+1}\right) 5 \mu \mathrm{F}=6 \mu \mathrm{F}$

</details>

---

### Q56. (JEE MAIN 2023 · easy)

A parallel plate capacitor with air between the plate has a capacitance of 15pF. The separation between the plate becomes twice and the space between them is filled with a medium of dielectric constant 3.5. Then the capacitance becomes $$\frac{x}{4}$$ pF. The value of $$x$$ is ____________.


**Answer:** 105

<details><summary>Solution</summary>

Initially

$$
\frac{\varepsilon_{0} A}{d}=15 \times 10^{-12} \mathrm{~F}
$$

Finally

$$
\begin{aligned}
& \frac{3.5 \varepsilon_{0} A}{2 d}=\frac{x}{4} \times 10^{-12} \mathrm{~F} \\\\
& \therefore \frac{3.5}{2} \times 15=\frac{x}{4} \\\\
& \Rightarrow x=\frac{3.5 \times 15 \times 4}{2}=105
\end{aligned}
$$

</details>

---

### Q57. (JEE MAIN 2023 · medium)

In the network shown below, the charge accumulated in the capacitor in steady state will be:

![](https://app-content.cdn.examgoal.net/image/1lgpkkwpa/3fbc7c3b-0090-40a9-b92c-8aa19454d509/28488ae0-dfb9-11ed-8d2b-2db728c1480e/file-1lgpkkwpb.png)

A. 10.3 $$\mu$$C
B. 7.2 $$\mu$$C
C. 4.8 $$\mu$$C
D. 12 $$\mu$$C

**Answer:** B

<details><summary>Solution</summary>

In steady state, capacitor behaves as open circuit.

$$
\begin{aligned}
\Rightarrow \Delta V_C & =i \times 6 \Omega \\\\
& =\frac{3}{10} \times 6 \mathrm{~V} \\\\
& =1.8 \mathrm{~V} \\\\
\Rightarrow Q= & C V=7.2 \mu \mathrm{C}
\end{aligned}
$$

</details>

---

### Q58. (JEE MAIN 2023 · medium)

A capacitor of capacitance $$\mathrm{C}$$ is charged to a potential V. The flux of the electric field through a closed surface enclosing the positive plate of the capacitor is :

A. Zero
B. $$\frac{C V}{\varepsilon_{0}}$$
C. $$\frac{C V}{2 \varepsilon_{0}}$$
D. $$\frac{2 C V}{\varepsilon_{0}}$$

**Answer:** B

<details><summary>Solution</summary>

The electric field inside a parallel plate capacitor is uniform and given by $\mathbf{E}=\frac{V}{d} \hat{\mathbf{j}}$ where $d$ is the separation between the plates. 

The electric flux through a closed surface enclosing only the positive plate of the capacitor is given by $\Phi_E = \oint_S \mathbf{E}\cdot d\mathbf{A}$. 

Since the electric field is perpendicular to the surface of the plate, the flux through the surface will be constant and given by $\Phi_E = E A$, where $A$ is the area of the plate.

The area of the positive plate is $A = \frac{Q}{\varepsilon_0 V}$, where $Q = C V$ is the charge on the positive plate. Therefore, the electric flux through the surface is given by:

$$\Phi_E = \frac{Q}{\varepsilon_0 V} \frac{V}{d} = \frac{Q}{\varepsilon_0 d} = \frac{C V}{\varepsilon_0 d}$$

Thus, the answer is $\frac{C V}{\varepsilon_0}$.

</details>

---

### Q59. (JEE MAIN 2023 · easy)

A parallel plate capacitor of capacitance $$2 \mathrm{~F}$$ is charged to a potential $$\mathrm{V}$$, The energy stored in the capacitor is $$E_{1}$$. The capacitor is now connected to another uncharged identical capacitor in parallel combination. The energy stored in the combination is $$\mathrm{E}_{2}$$. The ratio $$\mathrm{E}_{2} / \mathrm{E}_{1}$$ is :

A. 1 : 2
B. 2 : 3
C. 2 : 1
D. 1 : 4

**Answer:** A

<details><summary>Solution</summary>

To determine the ratio $$\mathrm{E}_{2} / \mathrm{E}_{1}$$, we will follow these steps:

1. Calculate the initial energy stored in the original capacitor $$\mathrm{E}_{1}$$.

2. Determine the energy stored in the system when two capacitors are connected in parallel, which is $$\mathrm{E}_{2}$$.

3. Find the ratio $$\mathrm{E}_{2} / \mathrm{E}_{1}$$.

**Step 1: Calculate the initial energy stored in the original capacitor $$\mathrm{E}_{1}$$.**

The energy stored in a capacitor is given by the formula:

$$E = \frac{1}{2} CV^2$$

Given that the capacitance $$C$$ is $$2 \mathrm{~F}$$, and the potential difference is $$\mathrm{V}$$, the initial energy $$\mathrm{E}_{1}$$ is:

$$E_{1} = \frac{1}{2} \cdot 2 \mathrm{~F} \cdot V^2$$

$$E_{1} = V^2 \mathrm{~J}$$

**Step 2: Determine the energy stored when two capacitors are connected in parallel**

When the charged capacitor (capacitor 1) is connected to an identical uncharged capacitor (capacitor 2), the charge will redistribute between the two capacitors. The total capacitance of the parallel combination is:

$$C_{\text{total}} = 2 \mathrm{~F} + 2 \mathrm{~F} = 4 \mathrm{~F}$$

The initial charge on capacitor 1 is:

$$Q_1 = CV = 2 \mathrm{~F} \cdot V = 2V \mathrm{~C}$$

After connection, this charge will be shared equally by the two capacitors because they are identical. Therefore, the voltage across each capacitor in the parallel combination will be:

$$V_{\text{across each capacitor}} = \frac{\text{Total charge}}{\text{Total capacitance}} = \frac{2V}{4 \mathrm{~F}} = \frac{V}{2}$$

The energy stored in the parallel combination is:

$$E_{2} = \frac{1}{2} \cdot 4 \mathrm{~F} \cdot \left(\frac{V}{2}\right)^2$$

$$E_{2} = \frac{1}{2} \cdot 4 \mathrm{~F} \cdot \frac{V^2}{4}$$

$$E_{2} = V^2 \cdot \frac{1}{2} \mathrm{~J}$$

**Step 3: Find the ratio $$\mathrm{E}_{2} / \mathrm{E}_{1}$$**

We know that:

$$E_{1} = V^2 \mathrm{~J}$$

$$E_{2} = \frac{1}{2} V^2 \mathrm{~J}$$

The ratio is then:

$$\frac{E_{2}}{E_{1}} = \frac{\frac{1}{2} V^2}{V^2} = \frac{1}{2} = 1 : 2$$

Therefore, the correct answer is:

**Option A: 1 : 2**

</details>

---

### Q60. (JEE MAIN 2023 · medium)

The distance between two plates of a capacitor is $$\mathrm{d}$$ and its capacitance is $$\mathrm{C}_{1}$$, when air is the medium between the plates. If a metal sheet of thickness $$\frac{2 d}{3}$$ and of the same area as plate is introduced between the plates, the capacitance of the capacitor becomes $$\mathrm{C}_{2}$$. The ratio $$\frac{\mathrm{C}_{2}}{\mathrm{C}_{1}}$$ is

A. 1 : 1
B. 3 : 1
C. 2 : 1
D. 4 : 1

**Answer:** B

<details><summary>Solution</summary>

When a metal sheet of thickness ($\frac{2d}{3}$) is introduced between the plates of a capacitor, it divides the capacitor into two separate capacitors. The metal sheet acts as a new plate in each capacitor, and because the metal is a conductor, it is at the same potential as the plates on either side. 

The capacitance of the original capacitor with air between the plates is given by:

$\mathrm{C}_1 = \frac{\epsilon_0 \mathrm{A}}{\mathrm{d}}$

where ($\epsilon_0$) is the permittivity of free space, ($\mathrm{A}$) is the area of one of the plates, and ($\mathrm{d}$) is the distance between the plates.

When the metal sheet of thickness ($\frac{2d}{3}$) is introduced, the distance between the plates is reduced by ($\frac{2d}{3}$), so the capacitance of each of the new capacitors is:

$\mathrm{C}' = \frac{\epsilon_0 \mathrm{A}}{\mathrm{d}-\frac{2d}{3}}$

Simplifying, we get:

$\mathrm{C}' = \frac{3\epsilon_0 \mathrm{A}}{\mathrm{d}}$

Since the two capacitors are in parallel with each other, the total capacitance is:

$\mathrm{C}_2 = 2\mathrm{C}' = 2 \times \frac{3\epsilon_0 \mathrm{A}}{\mathrm{d}} = 3\mathrm{C}_1$

So the ratio of the capacitances is:

$\frac{\mathrm{C}_2}{\mathrm{C}_1} = 3:1$

</details>

---

### Q61. (JEE MAIN 2023 · easy)

The equivalent capacitance of the combination shown is :

![](https://app-content.cdn.examgoal.net/image/1lgzmwqeg/381f2610-6c54-403d-bb4d-f9bbf0b03afd/19e9ac20-e542-11ed-b869-1f8f1d054db2/file-1lgzmwqg2.png)

A. $$\frac{C}{2}$$
B. 4C
C. $$\frac{5}{3}$$C
D. 2C

**Answer:** D

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/6y3zli1loi546u3/49da847f-7623-4cd3-aeab-4cb507354411/ece766b0-7a04-11ee-bbdd-cfc3c972af88/file-6y3zli1loi546u4.png)

Capacitors numbered (3) and (4) are short circuit as their both plates are connected to terminal B which makes the potential difference across both to be zero. The equivalent circuit is as shown :

![](https://app-content.cdn.examgoal.net/image/6y3zli1loi5679l/4ac81119-a0c7-4315-be6c-78bfea247b1b/24dad390-7a05-11ee-bbdd-cfc3c972af88/file-6y3zli1loi5679m.png)

Hence $C_{A B}=2 C$ as capacitors numbered (1) and (2) are connected in parallel.

</details>

---

### Q62. (JEE MAIN 2023 · medium)

In this figure the resistance of the coil of galvanometer G is $$2 ~\Omega$$. The emf of the cell is $$4 \mathrm{~V}$$. The ratio of potential difference across $$\mathrm{C}_{1}$$ and $$\mathrm{C}_{2}$$ is:

![](https://app-content.cdn.examgoal.net/image/1lh1hls50/d1ed1ccb-5ede-480e-a6a4-cb05a9d40db6/ecf93e50-e646-11ed-9b1f-cf98cc51cb3d/file-1lh1hls51.png)

A. $$\frac{5}{4}$$
B. $$\frac{3}{4}$$
C. 1
D. $$\frac{4}{5}$$

**Answer:** D

<details><summary>Solution</summary>

At a steady state, no current would be flowing in capacitor circuit.

Required $=6+2+8=16 \Omega$

From Ohm's law

$$
i=\frac{\mathrm{V}}{\mathrm{R}}=\frac{4}{16}=\frac{1}{4} \mathrm{~A}
$$

Voltage across AC

$$
\mathrm{V}_{\mathrm{AC}}=i(6+2)=\frac{1}{4} \times 8=2 \mathrm{~V}
$$

Voltage across BD

$$
\mathrm{V}_{\mathrm{BD}}=i(2+8)=\frac{1}{4} \times 10=2.5 \mathrm{~V}
$$

Now $\frac{\mathrm{V}_{\mathrm{AC}}}{\mathrm{V}_{\mathrm{BD}}}=\frac{2}{2.5}=\frac{4}{5}$

</details>

---

### Q63. (JEE MAIN 2023 · easy)

Given below are two statements: One is labeled as Assertion A and the other is labeled as Reason R.

**Assertion A :** Two metallic spheres are charged to the same potential. One of them is hollow and another is solid, and both have the same radii. Solid sphere will have lower charge than the hollow one.

**Reason R :** Capacitance of metallic spheres depend on the radii of spheres

In light of the above statements, choose the correct answer from the options given below.

A. Both $$\mathbf{A}$$ and $$\mathbf{R}$$ are true but $$\mathbf{R}$$ is not the correct explanation of $$\mathbf{A}$$
B. Both $$\mathbf{A}$$ and $$\mathbf{R}$$ are true and $$\mathbf{R}$$ is the correct explanation of $$\mathbf{A}$$
C. $$\mathbf{A}$$ is false but $$\mathbf{R}$$ is true
D. $$\mathbf{A}$$ is true but $$\mathbf{R}$$ is false

**Answer:** C

<details><summary>Solution</summary>

The amount of charge on each sphere will be the same if they are charged to the same potential. Whether the sphere is solid or hollow doesn't affect the amount of charge stored on the sphere as long as they have the same radii and are charged to the same potential.

Therefore, assertion A is false

As we know, capacitance of spherical conductor

$$
\mathrm{C}=4 \pi \varepsilon_0 \mathrm{R}
$$

So, capacitance does not depend on its charge, it depends only on the radius of the conductor (R).

Therefore, Reason $\mathrm{R}$ is true.

</details>

---

### Q64. (JEE MAIN 2023 · easy)

A parallel plate capacitor has plate area 40 cm$$^2$$ and plates separation 2 mm. The space between the plates is filled with a dielectric medium of a thickness 1 mm and dielectric constant 5. The capacitance of the system is :

A. $$\mathrm{10\varepsilon_0~F}$$
B. $$\mathrm{24\varepsilon_0~F}$$
C. $$\mathrm{\frac{3}{10}\varepsilon_0~F}$$
D. $$\mathrm{\frac{10}{3}\varepsilon_0~F}$$

**Answer:** D

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1le5k7nwf/9d447182-d3e9-4a54-a3bf-bb97dcd4e0ce/9c3824f0-ad1f-11ed-8bc1-d3bd0941e5b5/file-1le5k7nwg.png)

This can be seen as two capacitors in series combination so

$$
\begin{aligned}
& \frac{1}{\mathrm{C}_{\mathrm{eq}}}=\frac{1}{\mathrm{C}_1}+\frac{1}{\mathrm{C}_2} \\\\
& =\frac{1}{\frac{\mathrm{K} \in_0 \mathrm{~A}}{\mathrm{t}}}+\frac{1}{\frac{\in_0 \mathrm{~A}}{\mathrm{~d}-\mathrm{t}}}
\end{aligned}
$$

$$
\begin{aligned}
& =\frac{\mathrm{t}}{\mathrm{K} \in_0 \mathrm{~A}}+\frac{\mathrm{d}-\mathrm{t}}{\epsilon_0 \mathrm{~A}} \\\\
& =\frac{1 \times 10^{-3}}{5 \in_0 \times 40 \times 10^{-4}}+\frac{1 \times 10^{-3}}{\in_0 40 \times 10^{-4}} \\\\
& \frac{1}{\mathrm{C}_{\mathrm{eq}}}=\frac{1}{20 \in_0}+\frac{1}{4 \in_0} \\\\
& \mathrm{C}_{\mathrm{eq}}=\frac{20 \times 4 \in_0}{24}=\frac{10 \in_0}{3} \mathrm{~F}
\end{aligned}
$$

</details>

---

### Q65. (JEE ADVANCED 2023 · medium)

A container has a base of $50 \mathrm{~cm} \times 5 \mathrm{~cm}$ and height $50 \mathrm{~cm}$, as shown in the figure. It has two parallel electrically conducting walls each of area $50 \mathrm{~cm} \times 50 \mathrm{~cm}$. The remaining walls of the container are thin and non-conducting. The container is being filled with a liquid of dielectric constant 3 at a uniform rate of $250 \mathrm{~cm}^3 \mathrm{~s}^{-1}$. What is the value of the capacitance of the container after 10 seconds?

[Given: Permittivity of free space $\epsilon_0=9 \times 10^{-12} \mathrm{C}^2 \mathrm{~N}^{-1} \mathrm{~m}^{-2}$, the effects of the non-conducting walls on the capacitance are negligible]

![](https://app-content.cdn.examgoal.net/image/1liiph78l/b5c36518-959a-47b9-861f-1941ffb23299/410b2150-038b-11ee-add3-0f52d4fe427d/file-1liiph78m.png)

A. $27 ~\mathrm{pF}$
B. $63 ~\mathrm{pF}$
C. $81 ~\mathrm{pF}$
D. $135 ~\mathrm{pF}$

**Answer:** B

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/6y3zli1lrnqctoj/1c3c6a06-888c-48d9-833f-e9933f01e195/8e1ee930-b87c-11ee-a3f2-bbef0b8d82be/file-6y3zli1lrnqctok.png)

Volume of dielectric filled in $10 \mathrm{sec}$

$$
\begin{aligned}
& =250 \times 10=2500 \mathrm{~cm}^3 \\\\
h \times 50 \times 5 & =2500 \\\\
\Rightarrow h & =10 \mathrm{~cm}
\end{aligned}
$$

![](https://app-content.cdn.examgoal.net/image/6y3zli1lrnqgjpz/a935293a-985f-46c0-84ce-9b1ab3f76bf1/f5a9de70-b87c-11ee-a3f2-bbef0b8d82be/file-6y3zli1lrnqgjq0.png)

$C_1=\frac{\varepsilon_0 A_1}{d}, C_2=\frac{\varepsilon_0 A_2}{d} K$

$\begin{aligned} A_1 & =50 \times(50-h) \\\\ A_2 & =50 \times h \\\\ C_{\text {eq }} & =C_1+C_2 \\\\ & =\frac{\varepsilon_0 50(50-h) \mathrm{cm}^2}{5 \mathrm{~cm}}+\frac{3 \times \varepsilon_0 \times 50 \times h}{5 \mathrm{~cm}} \\\\ & =\varepsilon_0\left[\frac{50 \times 40}{5}+\frac{3 \times 50 \times 10}{5}\right] \times 10^{-2} \\\\ & =7 \varepsilon_0=63 \times 10^{-12} \\\\ & =63 \mathrm{pF}\end{aligned}$

</details>

---

### Q66. (JEE ADVANCED 2023 · hard)

In a circuit shown in the figure, the capacitor $C$ is initially uncharged and the key $K$ is open. In this condition, a current of $1 \mathrm{~A}$ flows through the $1 \Omega$ resistor. The key is closed at time $t=t_0$. Which of the following statement(s) is(are) correct?

[Given: $e^{-1}=0.36$ ]

![](https://app-content.cdn.examgoal.net/image/1liipba4r/de8ff26a-d4d6-4d98-a870-c88e8f463783/9c6c7db0-038a-11ee-add3-0f52d4fe427d/file-1liipba4s.png)

A. The value of the resistance $R$ is $3 \Omega$.
B. For $t < t_0 $, the value of current $I_1$ is $2 \mathrm{~A}$.
C. At $t=t_0+7.2 \mu \mathrm{s}$, the current in the capacitor is $0.6 \mathrm{~A}$.
D. For $t \rightarrow \infty$, the charge on the capacitor is $12 \mu \mathrm{C}$.

**Answer:** A

<details><summary>Solution</summary>

At $\mathbf{t}<\mathbf{t}_0$,

![](https://app-content.cdn.examgoal.net/image/6y3zli1lrnptmz6/f8af71be-57ff-41f5-9aa8-45a7f33f0061/78916720-b87a-11ee-a3f2-bbef0b8d82be/file-6y3zli1lrnptmz7.png)

![](https://app-content.cdn.examgoal.net/image/6y3zli1lrnpthbx/a2bd5e99-cdb1-48c7-8e5c-b8616c891804/7434ead0-b87a-11ee-a3f2-bbef0b8d82be/file-6y3zli1lrnpthby.png)

![](https://app-content.cdn.examgoal.net/image/6y3zli1lrnptcoe/7f9911e6-7c28-4e58-b85b-730f784cfc0c/709ca8e0-b87a-11ee-a3f2-bbef0b8d82be/file-6y3zli1lrnptcof.png)

At $\mathbf{t} < \mathbf{t}_0$

$$
\begin{aligned}
i & =\frac{\left(\frac{45}{3+R}\right)-5}{1=\frac{3 R}{3+R}} \\\\
1 & =\frac{45-15-5 R}{3+4 R} \\\\
\Rightarrow R & =3 \Omega
\end{aligned}
$$

(A) is correct.

$$
I_1=\frac{\frac{15}{2}}{3+\frac{3}{4}} \Rightarrow I_1=2 \mathrm{~A}
$$

(B) is correct.

At $\mathbf{t} > \mathbf{t}_0$

![](https://app-content.cdn.examgoal.net/image/6y3zli1lrnq4j81/e5f9d568-3b6f-4f13-a2bc-38f44d571bbd/a7919c10-b87b-11ee-a3f2-bbef0b8d82be/file-6y3zli1lrnq4j82.png)

$\begin{aligned} \frac{\varepsilon}{r} & =\frac{15}{3}+\frac{5}{1}+\frac{0}{3} \\\\ \frac{1}{r} & =\frac{1}{3}+\frac{1}{1}+\frac{1}{3}=\frac{5}{3} \\\\ \varepsilon & =10 \times \frac{3}{5} \Rightarrow 6 \mathrm{~V} \\\\ \text { At } t \rightarrow \infty & \\\\ q & =\mathrm{C} \varepsilon \\\\ & =2 \times 10^{-6} \times 6=12 \mu \mathrm{C}\end{aligned}$

$\begin{aligned} & \text { Time constant } \tau=R C \\\\ & =(r+3) 2 \mu \mathrm{C} \\\\ & =\left(\frac{3}{5}+3\right) \times 12=7.2 \mu \mathrm{s} \\\\ & i=i . e^{-t / \tau} \\\\ & i_0=\frac{\varepsilon}{r+3}=\frac{6}{\left(3+\frac{3}{5}\right)}\end{aligned}$

$$
\begin{aligned}
\Rightarrow \quad i & =\frac{6}{\frac{18}{5}} \times e^{-7.2 / 1.2} \\\\
& =\frac{5}{3} \times 0.36=0.6 \mathrm{~A}
\end{aligned}
$$

All options are correct.

</details>

---

### Q67. (JEE MAIN 2022 · easy)

As show in the figure, in steady state, the charge stored in the capacitor is ____________ $$\times\, 10^{-6}$$ C.

![](https://app-content.cdn.examgoal.net/image/1l6qqf9a1/aaebcd5a-fb7b-4994-a59d-b46554026c2c/a0c75a90-1a62-11ed-9fca-fdfa82878a71/file-1l6qqf9a2.png)


**Answer:** 10

<details><summary>Solution</summary>

At steady state potential difference across capacitor

$${V_c} = {{10 \times 100} \over {110}}\,V$$

$$Q = C{V_c}$$

$$ = {{1.1 \times {{10}^{ - 6}} \times 10 \times 100} \over {110}}\,C = 10\,\mu C$$

</details>

---

### Q68. (JEE MAIN 2022 · medium)

A parallel plate capacitor with width $$4 \mathrm{~cm}$$, length $$8 \mathrm{~cm}$$ and separation between the plates of $$4 \mathrm{~mm}$$ is connected to a battery of $$20 \mathrm{~V}$$. A dielectric slab of dielectric constant 5 having length $$1 \mathrm{~cm}$$, width $$4 \mathrm{~cm}$$ and thickness $$4 \mathrm{~mm}$$ is inserted between the plates of parallel plate capacitor. The electrostatic energy of this system will be ____________ $$\epsilon_{0}$$ J. (Where $$\epsilon_{0}$$ is the permittivity of free space)


**Answer:** 240

<details><summary>Solution</summary>

$${d_1} = 4 \times {10^{ - 3}}$$

$${A_1} = 8 \times 4 \times {10^{ - 4}}\,{m^2}$$

$$V = 20\,V$$

$${d_2} = 4 \times {10^{ - 3}},$$

$${A_2} = 4 \times 1 \times {10^{ - 4}}\,{m^2}$$

$${C_{eq}} = {{({A_1} + 5{A_2} - {A_2}){\varepsilon _0}} \over d} = {{3(16) \times {{10}^{ - 4}}} \over {4 \times {{10}^{ - 3}}}}{\varepsilon _0}$$

$$\varepsilon  = {1 \over 2}{C_{eq}}{V^2} = {3 \over 2}\left( {{4 \over {10}}} \right)(400){\varepsilon _0} = 240{\varepsilon _0}$$

</details>

---

### Q69. (JEE MAIN 2022 · medium)

A composite parallel plate capacitor is made up of two different dielectric materials with different thickness $$\left(t_{1}\right.$$ and $$\left.t_{2}\right)$$ as shown in figure. The two different dielectric materials are separated by a conducting foil $$\mathrm{F}$$. The voltage of the conducting foil is V.

![](https://app-content.cdn.examgoal.net/image/1l6hylnf6/e0f4e027-85e2-4fd9-ad44-a3398e3a5e3d/8dbf3b20-158f-11ed-abd2-c5f8c222b719/file-1l6hylnf7.png)


**Answer:** 60

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l6v6m9cv/d8fd9171-c17a-44aa-acbf-e6e58ce89dde/182ae6f0-1cd5-11ed-843d-81ad9f680592/file-1l6v6m9cw.png)

$${{{C_1}} \over {{C_2}}} = {{3 \times {t_2}} \over {{t_1} \times 4}} = {3 \over 2}$$

$${q \over {{C_1}}} = {v_1},\,{q \over {{C_2}}} = {v_2}$$

$${{{v_1}} \over {{v_2}}} = {{{C_2}} \over {{C_1}}} = {2 \over 3}$$

</details>

---

### Q70. (JEE MAIN 2022 · medium)

Two parallel plate capacitors of capacity C and 3C are connected in parallel combination and charged to a potential difference 18 V. The battery is then disconnected and the space between the plates of the capacitor of capacity C is completely filled with a material of dielectric constant 9. The final potential difference across the combination of capacitors will be ___________ V.


**Answer:** 6

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l6umubk6/bb6034f0-8796-4414-a5a4-1fb6bd4e7762/c1c29170-1c87-11ed-b633-f353ad3cb8e4/file-1l6umubk7.png)

$${V_{common}} = {{18CV + 54CV} \over {3C + 9C}} = 6\,V$$

</details>

---

### Q71. (JEE MAIN 2022 · easy)

A capacitor C_{1} of capacitance 5 $$\mu$$F is charged to a potential of 30 V using a battery. The battery is then removed and the charged capacitor is connected to an uncharged capacitor C_{2} of capacitance 10 $$\mu$$F as shown in figure. When the switch is closed charge flows between the capacitors. At equilibrium, the charge on the capacitor C_{2} is __________ $$\mu$$C.

 ![](https://app-content.cdn.examgoal.net/image/1l57djzle/353dc268-ba07-4f1e-833f-c9db978fb732/31f25d20-fbf1-11ec-be1c-273f2a364c3f/file-1l57djzlf.png)


**Answer:** 100

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l5hwjyl0/9287d77b-973d-49bd-9b23-03d842fcc6b8/551d2940-01bb-11ed-85a8-43d162d2b7e8/file-1l5hwjyl1.png)

Let the charge q is flown in the circuit.

So using Kirchhoff's law,

$${q \over {10}} = {{150 - q} \over 5}$$

$$q = 100\,\mu C$$

</details>

---

### Q72. (JEE MAIN 2022 · medium)

A parallel plate capacitor is made up of stair like structure with a plate area A of each stair and that is connected with a wire of length b, as shown in the figure. The capacitance of the arrangement is $${x \over {15}}{{{ \in _0}A} \over b}$$. The value of x is ____________.

 ![](https://app-content.cdn.examgoal.net/image/1l58mn1m0/c8242bb8-a818-40c8-99ff-6013cb4aa6ca/81be7680-fca1-11ec-af50-7b1dc1e93a30/file-1l58mn1m1.png)


**Answer:** 23

<details><summary>Solution</summary>

The circuit is equivalent to 3 capacitors in parallel as shown

![](https://app-content.cdn.examgoal.net/image/1l5ifp0jv/ee20bc3a-b2ec-4046-ba72-532a22c1378c/2f224db0-0206-11ed-aa88-69f11483e075/file-1l5ifp0jw.png)

$${C_{eq}} = {{{\varepsilon _0}A} \over b}\left( {1 + {1 \over 3} + {1 \over 5}} \right) = {{23} \over {15}}{{{\varepsilon _0}A} \over b}$$

$$ \Rightarrow x = 23$$

</details>

---

### Q73. (JEE MAIN 2022 · easy)

A capacitor of capacitance 50 pF is charged by 100 V source. It is then connected to another uncharged identical capacitor. Electrostatic energy loss in the process is ___________ nJ.


**Answer:** 125

<details><summary>Solution</summary>

Electrical energy lost $$ = {1 \over 2}\left( {{1 \over 2}C{V^2}} \right)$$

$$ = {1 \over 2} \times {1 \over 2} \times 50 \times {10^{ - 12}} \times {(100)^2}$$

$$ = {{500} \over 4}$$ nJ

$$ = 125$$ nJ

</details>

---

### Q74. (JEE MAIN 2022 · easy)

The equivalent capacitance between points A and B in below shown figure will be __________ $$\mu$$F.

![](https://app-content.cdn.examgoal.net/image/1l5brne5v/8f03d612-8261-4fca-957c-811640fb9478/7308ac30-fe5b-11ec-b169-b5046c590266/file-1l5brne5w.png)


**Answer:** 6

<details><summary>Solution</summary>

$${C_{eq}} = {{(3 \times 8) \times 8} \over {(3 \times 8) + 8}}$$

$$ = {{24 \times 8} \over {32}}$$

$$ = 6\,\mu F$$

</details>

---

### Q75. (JEE MAIN 2022 · medium)

Two identical thin metal plates has charge $$q_{1}$$ and $$q_{2}$$ respectively such that $$q_{1}>q_{2}$$. The plates were brought close to each other to form a parallel plate capacitor of capacitance C. The potential difference between them is :

A. $$\frac{\left(q_{1}+q_{2}\right)}{C}$$
B. $$\frac{\left(q_{1}-q_{2}\right)}{C}$$
C. $$\frac{\left(q_{1}-q_{2}\right)}{2 C}$$
D. $$\frac{2\left(q_{1}-q_{2}\right)}{C}$$

**Answer:** C

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l79fmjbf/beef1ae2-10b1-4672-9c56-1efa220d1b8b/4b1d91b0-24ab-11ed-8d2e-5f0df5271c2d/file-1l79fmjbg.png)

Charge on the left surface of plate $$\mathrm{A} = {{\mathrm{Total\,charge}} \over 2}$$

$$ = {{{q_1} + {q_2}} \over 2}$$

Let right surface of plate A has charge $$= x$$

And total charge on plate $$A = {q_1}$$

$$\therefore$$ $$q_1$$ = Charge on left surface of plate A + Charge on right surface of plate A

$$ = {{{q_1} + {q_2}} \over 2} + x$$

$$ \Rightarrow x = {q_1} - {{{q_1} + {q_2}} \over 2}$$

$$ = {{2{q_1} - {q_1} - {q_2}} \over 2}$$

$$ = {{{q_1} - {q_2}} \over 2}$$

Let potential difference between two plates $$= V$$

For capacitor we know,

$$q = CV$$

$$\therefore$$ $${{{q_1} - {q_2}} \over 2} = CV$$

$$ \Rightarrow V = {{{q_1} - {q_2}} \over {2C}}$$

</details>

---

### Q76. (JEE MAIN 2022 · medium)

A slab of dielectric constant $$\mathrm{K}$$ has the same cross-sectional area as the plates of a parallel plate capacitor and thickness $$\frac{3}{4} \mathrm{~d}$$, where $$\mathrm{d}$$ is the separation of the plates. The capacitance of the capacitor when the slab is inserted between the plates will be :

(Given $$\mathrm{C}_{0}$$ = capacitance of capacitor with air as medium between plates.)

A. $$\frac{4 K C_{0}}{3+K}$$
B. $$\frac{3 K C_{0}}{3+K}$$
C. $$\frac{3+K}{4 K C_{0}}$$
D. $$\frac{K}{4+K}$$

**Answer:** A

<details><summary>Solution</summary>

$${C_0} = {{{\varepsilon _0}A} \over d}$$

$$C = {{{\varepsilon _0}A} \over {d - {{3d} \over 4} + {{3d} \over {4K}}}} = {{4{\varepsilon _0}AK} \over {3d + Kd}}$$

$$ = {{4K{C_0}} \over {3 + K}}$$

</details>

---

### Q77. (JEE MAIN 2022 · easy)

Two capacitors, each having capacitance $$40 \,\mu \mathrm{F}$$ are connected in series. The space between one of the capacitors is filled with dielectric material of dielectric constant $$\mathrm{K}$$ such that the equivalence capacitance of the system became $$24 \,\mu \mathrm{F}$$. The value of $$\mathrm{K}$$ will be :

A. 1.5
B. 2.5
C. 1.2
D. 3

**Answer:** A

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l6z6ite4/3a105f96-a760-4f30-8d6f-d7a5e79bc293/db0148c0-1f07-11ed-8ba4-19601952a51f/file-1l6z6ite5.png)

$${{40K \times 40} \over {40K + 40}} = 24$$

$$40K = 24(K + 1)$$

$$40K = 24K + 24$$

$$16K = 24$$

$$K = {{24} \over {16}} = {3 \over 2} = 1.5$$

</details>

---

### Q78. (JEE MAIN 2022 · medium)

A source of potential difference $$V$$ is connected to the combination of two identical capacitors as shown in the figure. When key '$$K$$' is closed, the total energy stored across the combination is $$E_{1}$$. Now key '$$K$$' is opened and dielectric of dielectric constant 5 is introduced between the plates of the capacitors. The total energy stored across the combination is now $$E_{2}$$. The ratio $$E_{1} / E_{2}$$ will be :

![](https://app-content.cdn.examgoal.net/image/1l6kp8itj/501cdc6f-f517-46ae-9ea6-08fb28ff234f/4875b570-1711-11ed-82db-9f73654e4206/file-1l6kp8itk.png)

A. $$\frac{1}{10}$$
B. $$\frac{2}{5}$$
C. $$\frac{5}{13}$$
D. $$\frac{5}{26}$$

**Answer:** C

<details><summary>Solution</summary>

$${E_1} = {1 \over 2}(2C){V^2}$$

$$ \Rightarrow {E_1} = C{V^2}$$ ...... (i)

$${E_2} = {1 \over 2}(5C){V^2} + {1 \over 2}{{{{(CV)}^2}} \over {5C}}$$

$$ = {{13} \over 5}C{V^2}$$

$$ \Rightarrow {{{E_1}} \over {{E_2}}} = {5 \over {13}}$$

</details>

---

### Q79. (JEE MAIN 2022 · easy)

The total charge on the system of capacitors $$C_{1}=1 \mu \mathrm{F}, C_{2}=2 \mu \mathrm{F}, \mathrm{C}_{3}=4 \mu \mathrm{F}$$ and $$\mathrm{C}_{4}=3 \mu \mathrm{F}$$ connected in parallel is :

(Assume a battery of $$20 \mathrm{~V}$$ is connected to the combination)

A. $$200 \,\mu \mathrm{C}$$
B. 200 C
C. $$10 \,\mu \mathrm{C}$$
D. 10 C

**Answer:** A

<details><summary>Solution</summary>

Equivalent $$C = \sum {{C_i}} $$

$$ = 10\,\mu F$$

$$\Rightarrow$$ Charge $$Q = CV$$

$$ = 200\,\mu C$$

</details>

---

### Q80. (JEE MAIN 2022 · medium)

Capacitance of an isolated conducting sphere of radius R_{1} becomes n times when it is enclosed by a concentric conducting sphere of radius R_{2} connected to earth. The ratio of their radii $$\left( {{{{R_2}} \over {{R_1}}}} \right)$$ is :

A. $${n \over {n - 1}}$$
B. $${{2n} \over {2n + 1}}$$
C. $${{n + 1} \over n}$$
D. $${{2n + 1} \over n}$$

**Answer:** A

<details><summary>Solution</summary>

Initially $$ = {C_0} = 4\pi {\varepsilon _0}{R_1}$$

Finally $${{4\pi {\varepsilon _0}{R_1}{R_2}} \over {{R_2} - {R_1}}} = n{C_0} = 4\pi {\varepsilon _0}n{R_1}$$

$$ \Rightarrow $$ $${{{R_2}} \over {{R_2} - {R_1}}} = n$$

$$ \Rightarrow $$$$1 - {{{R_1}} \over {{R_2}}} = {1 \over n}$$

$$ \Rightarrow $$ $${{{R_1}} \over {{R_2}}} = {{n - 1} \over n}$$

$$ \Rightarrow $$ $${{{R_2}} \over {{R_1}}} = {n \over {n - 1}}$$

</details>

---

### Q81. (JEE MAIN 2022 · easy)

A condenser of $$2 \,\mu \mathrm{F}$$ capacitance is charged steadily from 0 to $$5 \,\mathrm{C}$$. Which of the following graph represents correctly the variation of potential difference $$(\mathrm{V})$$ across it's plates with respect to the charge $$(Q)$$ on the condenser?

A. ![](https://app-content.cdn.examgoal.net/image/1l6eovk3c/f92ecf63-0812-47b5-88d1-5fbbe689e7ec/2c072690-13c3-11ed-aaaa-fbfc70dd81e0/file-1l6eovk3d.png)
B. ![](https://app-content.cdn.examgoal.net/image/1l6eow9zd/3e1127b2-2ac7-448c-8354-e589d9b6d1e4/4006eea0-13c3-11ed-aaaa-fbfc70dd81e0/file-1l6eow9ze.png)
C. ![](https://app-content.cdn.examgoal.net/image/1l6eowsic/70fcdcfb-7f33-4d4e-a99e-3fe8e810fe47/4e569140-13c3-11ed-aaaa-fbfc70dd81e0/file-1l6eowsid.png)
D. ![](https://app-content.cdn.examgoal.net/image/1l6eoxaa6/a388514a-ab8f-4683-9f9f-41aea0e56a1e/5c1146e0-13c3-11ed-aaaa-fbfc70dd81e0/file-1l6eoxaa7.png)

**Answer:** A

<details><summary>Solution</summary>

Q = CV

As capacitance is constant so, Q $$\propto$$ V

So graph between V and Q will be a straight line.

Initially voltage, $${V_i} = {{{Q_i}} \over C} = {0 \over {2 \times {{10}^{ - 6}}}} = 0 V$$

 

and $${V_f} = {{{Q_f}} \over C} = {5 \over {2 \times {{10}^{ - 6}}}} = 2.5 \times {10^6}\,V$$

So correct graph will be A.

</details>

---

### Q82. (JEE MAIN 2022 · medium)

C_{o} is the capacitance of a parallel plate capacitor with air as a medium between the plates (as shown in Fig. 1). If half space between the plates is filled with a dielectric of relative permittivity $$\varepsilon $$_{r} (as shown in Fig. 2), the new capacitance of the capacitor will be :

![](https://app-content.cdn.examgoal.net/image/1l5wij2nr/87b8cdbb-24fb-4a15-ba7b-fc3e8667c1b8/3e630470-09c4-11ed-aacd-cd06ee4162a1/file-1l5wij2ns.png)

A. $${{{C_o}} \over 2}(1 + {\varepsilon _r})$$
B. $${C_o} + {\varepsilon _r}$$
C. $${{{C_o}{\varepsilon _r}} \over 2}$$
D. $${C_o}(1 + {\varepsilon _r})$$

**Answer:** A

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l6dmlb0e/b9f26b4c-8992-4723-9800-9f382628dc94/740368f0-132d-11ed-941a-4dd6502f33e3/file-1l6dmlb0f.png)

Capacitance of Fig. 1, $${C_0} = {{{\varepsilon _0}A} \over d}$$

In Fig. 2, C_{1} and C_{2} are parallel with each other,

$$\therefore$$ Equivalent capacitance,

$${C_{eq}} = {C_1} + {C_2}$$

$$ = {{{\varepsilon _0}A/2} \over d} + {{{\varepsilon _0}{\varepsilon _r}A/2} \over d}$$

$$ = {{{\varepsilon _0}A} \over {2d}} + {{{\varepsilon _0}{\varepsilon _r}A} \over {2d}}$$

$$ = {{A{\varepsilon _0}} \over {2d}}\left( {1 + {\varepsilon _r}} \right) = {{{C_0}} \over 2}\left( {1 + {\varepsilon _r}} \right)$$

</details>

---

### Q83. (JEE MAIN 2022 · medium)

A capacitor is discharging through a resistor R. Consider in time t_{1}, the energy stored in the capacitor reduces to half of its initial value and in time t_{2}, the charge stored reduces to one eighth of its initial value. The ratio t_{1}/t_{2} will be

A. 1/2
B. 1/3
C. 1/4
D. 1/6

**Answer:** D

<details><summary>Solution</summary>

For a discharging capacitor when energy reduces to half the charge would become $${1 \over {\sqrt 2 }}$$ times the initial value.

$$ \Rightarrow {\left( {{1 \over 2}} \right)^{1/2}} = {e^{ - {t_1}/\tau }}$$

Similarly, $${\left( {{1 \over 2}} \right)^3} = {e^{ - {t_2}/\tau }}$$

$$ \Rightarrow {{{t_1}} \over {{t_2}}} = {1 \over 6}$$

</details>

---

### Q84. (JEE MAIN 2022 · easy)

A parallel plate capacitor filled with a medium of dielectric constant 10, is connected across a battery and is charged. The dielectric slab is replaced by another slab of dielectric constant 15. Then the energy of capacitor will :

A. increase by 50%
B. decrease by 15%
C. increase by 25%
D. increase by 33%

**Answer:** A

<details><summary>Solution</summary>

$$U = {1 \over 2}(k{C_0}){V^2}$$

$$ \Rightarrow {{U'} \over U} = 1.5$$

$$\Rightarrow$$ Energy increases by 50%

</details>

---

### Q85. (JEE MAIN 2022 · medium)

A force of 10 N acts on a charged particle placed between two plates of a charged capacitor. If one plate of capacitor is removed, then the force acting on that particle will be.

A. 5 N
B. 10 N
C. 20 N
D. Zero

**Answer:** A

<details><summary>Solution</summary>

E between two plates is $${\sigma  \over {{\varepsilon _0}}}$$ and due to one plate is $${\sigma  \over {2{\varepsilon _0}}}$$ so the force will be halved

So new force F = 5 N

</details>

---

### Q86. (JEE MAIN 2022 · medium)

The charge on capacitor of capacitance 15$$\mu$$F in the figure given below is :

 ![](https://app-content.cdn.examgoal.net/image/1l5b02bqw/227bd093-27a1-4e32-afeb-0609ba689b21/92b04780-fdef-11ec-a1de-bbc3e4db005b/file-1l5b02bqx.png)

A. 60$$\mu$$c
B. 130$$\mu$$c
C. 260$$\mu$$c
D. 585$$\mu$$c

**Answer:** A

<details><summary>Solution</summary>

$${C_{eq}} = {{120} \over {26}}\mu F$$

$$ \Rightarrow {Q_{flown}}$$ or $$Q = {{13 \times 120} \over {26}}\mu C = 60\mu C$$

$$\Rightarrow$$ Charge on 15 $$\mu$$F capacitor = 60 $$\mu$$C

As all the capacitors are in series.

</details>

---

### Q87. (JEE MAIN 2022 · medium)

A parallel plate capacitor with plate area A and plate separation d = 2 m has a capacitance of 4 $$\mu$$F. The new capacitance of the system if half of the space between them is filled with a dielectric material of dielectric constant K = 3 (as shown in figure) will be :

![](https://app-content.cdn.examgoal.net/image/1l5ahfccs/a6d5ba54-b8dc-41b8-87e6-52b597f3f7cf/af3928c0-fda6-11ec-9895-953d7c4166fb/file-1l5ahfcct.png)

A. 2$$\mu$$F
B. 32$$\mu$$F
C. 6$$\mu$$F
D. 8$$\mu$$F

**Answer:** C

<details><summary>Solution</summary>

Equivalent circuit is

![](https://app-content.cdn.examgoal.net/image/1l6s9x0na/535d80a1-e0af-4305-9424-ecd0df17bea2/a4c75260-1b3b-11ed-91de-637bbeffe542/file-1l6s9x0nb.png)

Now, $${{{\varepsilon _0}A} \over d} = 4\,\mu F$$

$$ \Rightarrow {{12} \over 8}{{{\varepsilon _0}A} \over d} = 6\,\mu F$$

</details>

---

### Q88. (JEE MAIN 2022 · easy)

Two capacitors having capacitance C_{1} and C_{2} respectively are connected as shown in figure. Initially, capacitor C_{1} is charged to a potential difference V volt by a battery. The battery is then removed and the charged capacitor C_{1} is now connected to uncharged capacitor C_{2} by closing the switch S. The amount of charge on the capacitor C_{2}, after equilibrium, is :

![](https://app-content.cdn.examgoal.net/image/1l5bpfbsc/582c329c-0436-45b7-a96d-f41af4a9ecf3/c0779ac0-fe52-11ec-b169-b5046c590266/file-1l5bpfbsd.png)

A. $${{{C_1}{C_2}} \over {({C_1} + {C_2})}}V$$
B. $${{({C_1} + {C_2})} \over {{C_1}{C_2}}}V$$
C. $$({C_1} + {C_2})V$$
D. $$({C_1} - {C_2})V$$

**Answer:** A

<details><summary>Solution</summary>

$$
V_{\text {common }}=\frac{C_1 V}{C_1+C_2}
$$

$\Rightarrow$ Charge on capacitor $C_2$

</details>

---

### Q89. (JEE MAIN 2022 · easy)

Two metallic plates form a parallel plate capacitor. The distance between the plates is 'd'. A metal sheet of thickness $${d \over 2}$$ and of area equal to area of each plate is introduced between the plates. What will be the ratio of the new capacitance to the original capacitance of the capacitor?

A. 2 : 1
B. 1 : 2
C. 1 : 4
D. 4 : 1

**Answer:** A

<details><summary>Solution</summary>

$${C_{eq}} = {{{\varepsilon _0}A} \over {d - {d \over 2} + {d \over {2k}}}} = {{{\varepsilon _0}A} \over {{d \over 2}}} = {{2{\varepsilon _0}A} \over d}$$

If $$C = {{{\varepsilon _0}A} \over d}$$

$$ \Rightarrow {C_{eq}} = 2C$$ or $${{{C_{new}}} \over {{C_{old}}}} = {2 \over 1}$$

</details>

---

### Q90. (JEE MAIN 2022 · medium)

If the charge on a capacitor is increased by 2 C, the energy stored in it increases by 44%. The original charge on the capacitor is (in C)

A. 10
B. 20
C. 30
D. 40

**Answer:** A

<details><summary>Solution</summary>

Let initially the charge is q so

$${1 \over 2}{{{q^2}} \over C} = {U_i}$$

And $${1 \over 2}{{{{(q + 2)}^2}} \over C} = {U_f}$$

Given $${{{U_f} - {U_i}} \over {{U_i}}} \times 100 = 44$$

$${{{{(q + 2)}^2} - {q^2}} \over q} = .44$$

$$ \Rightarrow q = 10C$$

</details>

---

### Q91. (JEE MAIN 2022 · medium)

A parallel plate capacitor is formed by two plates each of area 30$$\pi$$ cm^{2} separated by 1 mm. A material of dielectric strength 3.6 $$\times$$ 10^{7} Vm^{$$-$$1} is filled between the plates. If the maximum charge that can be stored on the capacitor without causing any dielectric breakdown is 7 $$\times$$ 10^{$$-$$6}C, the value of dielectric constant of the material is :

[Use $${1 \over {4\pi {\varepsilon _0}}} = 9 \times {10^9}$$ Nm^{2} C^{$$-$$2}]

A. 1.66
B. 1.75
C. 2.25
D. 2.33

**Answer:** D

<details><summary>Solution</summary>

Field inside the dielectric $$ = {\sigma  \over {k{\varepsilon _0}}}$$

According to the given information,

$${\sigma  \over {k{\varepsilon _0}}} = 3.6 \times {10^7}$$

$$ \Rightarrow {{{Q \over A}} \over {k{\varepsilon _0}}} = 3.6 \times {10^7}$$

$$ \Rightarrow k = 2.33$$

</details>

---

### Q92. (JEE ADVANCED 2022 · hard)

A medium having dielectric constant $K>1$ fills the space between the plates of a parallel plate capacitor. The plates have large area, and the distance between them is $d$. The capacitor is connected to a battery of voltage $V$, as shown in Figure (a). Now, both the plates are moved by a distance of $\frac{d}{2}$ from their original positions, as shown in Figure (b).

![](https://app-content.cdn.examgoal.net/image/1l7ekltmo/e271cbc3-bd97-499a-8321-38269ea07711/b02a5400-277e-11ed-a329-f332b70f4e47/file-1l7ekltmp.png)

In the process of going from the configuration depicted in Figure (a) to that in Figure (b), which of the following statement(s) is(are) correct?

A. The electric field inside the dielectric material is reduced by a factor of $2 K$.
B. The capacitance is decreased by a factor of $\frac{1}{K+1}$.
C. The voltage between the capacitor plates is increased by a factor of $(K+1)$.
D. The work done in the process **DOES NOT** depend on the presence of the dielectric material.

**Answer:** B

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1ld3emmrd/f7e141f7-d63e-4f37-8a33-fbacb3334ce6/fd06c4f0-9823-11ed-81bc-b1d481621c9e/file-1ld3emmrk.png)

$C_a=\frac{K \varepsilon_0 A}{d}$

$$ \therefore $$ $q_a=\frac{K \varepsilon_0 A}{d} V$

$ E_a  =\frac{q_a}{K A \varepsilon_0}$

$=\frac{K \varepsilon_0 A V}{d K \varepsilon_0 A} $

$ =\frac{V}{d}$

![](https://app-content.cdn.examgoal.net/image/1ld3euome/999a392d-9d03-4d58-b7b1-b2cfc6d0196f/dcef2c60-9824-11ed-81bc-b1d481621c9e/file-1ld3euomf.png)

$\begin{aligned} C_b & =\frac{\varepsilon_0 A}{d+\left(\frac{d}{K}\right)} \\\\ & =\frac{\varepsilon_0 A K}{d(K+1)}\end{aligned}$

$q_b=\frac{\varepsilon_0 A K V}{d(K+1)}$

$\left(E_b\right)_{\text {dielectric }}  $

$=\frac{E_{\text {air }}}{K}  $

$=\frac{q_b}{K A \varepsilon_0}  $

$=\frac{\varepsilon_0 A K V}{d(K+1)\left(K A \varepsilon_0\right)}$

$ =\frac{V}{d(K+1)}$

$\begin{aligned} &\therefore\text {  Capacitance decrease by a factor of } \frac{1}{K+1} \\\\ & \text { Work done in the process }=U_f-U_i \\\\ &=\frac{1}{2}\left(C_f-C_i\right) V^2 \\\\ &=\frac{1}{2}\left(\frac{\varepsilon_0 A K}{d(K+1)}-\frac{K \varepsilon_0 A}{d}\right) V^2 \\\\ &=\frac{1}{2} V^2 \frac{\varepsilon_0 A K}{d}\left(\frac{1}{K+1}-1\right) \\\\ &=\frac{1}{2} \frac{\varepsilon_0 A K V^2}{d} \frac{1-K-1}{K+1} \\\\ &=\frac{1}{2} \frac{\varepsilon_0 A V^2}{d}\left(\frac{-K^2}{K+1}\right)\end{aligned}$

</details>

---

### Q93. (JEE MAIN 2021 · easy)

A parallel plate capacitor of capacitance 200 $$\mu$$F is connected to a battery of 200 V. A dielectric slab of dielectric constant 2 is now inserted into the space between plates of capacitor while the battery remain connected. The change in the electrostatic energy in the capacitor will be ____________J.


**Answer:** 4

<details><summary>Solution</summary>

$$\Delta U = {1 \over 2}(\Delta C){V^2}$$

$$\Delta U = {1 \over 2}(KC - C){V^2}$$

$$\Delta U = {1 \over 2}(2 - 1)C{V^2}$$

$$\Delta U = {1 \over 2} \times 200 \times {10^{ - 6}} \times 200 \times 200$$

$$\Delta U = 4$$ J

</details>

---

### Q94. (JEE MAIN 2021 · easy)

A capacitor of 50 $$\mu$$F is connected in a circuit as shown in figure. The charge on the upper plate of the capacitor is ______________$$\mu$$C.

![](https://imagex.cdn.examgoal.net/1ku4ec41u/848c0bbe-0c6e-481d-bf02-14e4ccfe013f/84ede620-2087-11ec-b42c-25e6dbaf712c/file-1ku4ec41v.jpg)


**Answer:** 100

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1ku4ednqr/da4074cc-5c9f-4bf6-aee6-8e209c5fcbcb/aff33c30-2087-11ec-93e7-0be0a2bb5530/file-1ku4ednqs.png)

Potential Difference across each resistor = 2V

q = CV

= 50 $$\times$$ 10^{$$-$$6} $$\times$$ 2 = 100 $$\times$$ 10^{$$-$$6} = 100 $$\mu$$C

</details>

---

### Q95. (JEE MAIN 2021 · easy)

The circuit shown in the figure consists of a charged capacitor of capacity 3 $$\mu$$F and a charge of $$\mu$$C. At time t = 0, when the key is closed, the value of current flowing through the 5 M$$\Omega$$ resistor is 'x' $$\mu$$-A. The value of 'x to the nearest integer is ___________.

![](https://imagex.cdn.examgoal.net/1kmnkn8kl/57ffdf37-d9f1-4b60-88d2-f1308fe8fe4f/5a679550-8cb1-11eb-bb7d-75e16383db04/file-1kmnkn8km.jpg)


**Answer:** 2

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1kqbfiarg/05466504-1ce4-4be4-bd56-47b7c2095084/b920ead0-d534-11eb-9dd8-1b2c1167abad/file-1kqbfiarh.png)

At time t

$$q = Q{e^{ - t/RC}}$$

$$I =$$ $${{dq} \over {dt}}$$ = $${Q \over {RC}}{e^{ - t/RC}}$$

at $$t = 0,I = {Q \over {RC}}{e^{ - 0/RC}}$$

$$I = {Q \over {RC}} = {{30} \over {5 \times {{10}^6} \times 3}} = 2 \times {10^{ - 6}}$$ A

$$ \Rightarrow $$ I = 2$$\mu$$A

</details>

---

### Q96. (JEE MAIN 2021 · medium)

A parallel plate capacitor has plate area 100 m^{2} and plate separation of 10 m. The space between the plates is filled up to a thickness 5 m with a material of dielectric constant of 10. The resultant capacitance of the system is 'x' pF.

The value of $$\varepsilon $$_{0} = 8.85 $$\times$$ 10^{$$-$$12} F.m^{$$-$$1}.

The value of 'x' to the nearest integer is _____________.


**Answer:** 161

<details><summary>Solution</summary>

Area = 100 m^{2}

Separation (d) = 10 m

Thickness = 5 m

Dielectric constant (K) = 10

![](https://imagex.cdn.examgoal.net/1kmwab266/67a4f194-98cd-426e-b38f-4d8bfd171074/fa4dcde0-917b-11eb-a51c-5d4fefdaa00b/file-1kmwab267.png)

$${c_1} = {{KA{\varepsilon _0}} \over d},{c_2} = {{A{\varepsilon _0}} \over d}$$

$$ \Rightarrow $$ $${c_{eq}} = {{{c_1}{c_2}} \over {{c_1} + {c_2}}} = {{{{KA{\varepsilon _0}} \over d} \times {{A{\varepsilon _0}} \over d}} \over {{{KA{\varepsilon _0}} \over d} + {{A{\varepsilon _0}} \over d}}}$$

$$ \Rightarrow $$ $${c_{eq}} = {{K{A^2}{\varepsilon _0}^2} \over {{d^2}}} \times {d \over {A{\varepsilon _0}(1 + K)}}$$

$$ \Rightarrow $$ $${c_{eq}} = {{KA{\varepsilon _0}} \over {d(1 + K)}} = {{10 \times 100 \times 8.85 \times {{10}^{ - 12}}} \over {5(1 + 10)}}$$

$$ \Rightarrow $$ $${c_{eq}} = {{8.85 \times {{10}^{ - 9}}} \over {55}} = 0.1609090 \times {10^{ - 9}}$$

$$ \Rightarrow $$ $${C_{eq}} = 160.90 \times {10^{ - 12}}$$

$$ \Rightarrow $$ $${C_{eq}} = 161$$ PF

</details>

---

### Q97. (JEE MAIN 2021 · easy)

A 2$$\mu$$F capacitor C_{1} is first charged to a potential difference of 10V using a battery. Then the battery is removed and the capacitor is connected to an uncharged capacitor C_{2} of 8 $$\mu$$F. The charge in C_{2} on equilibrium condition is ____________ $$\mu$$C. (Round off to the Nearest Integer)

![](https://imagex.cdn.examgoal.net/1kmliq833/71683123-cb42-4b49-822c-14fbb6cd3b28/49e63ff0-8b90-11eb-8bc4-81bde7104d98/file-1kmliq834.jpg)


**Answer:** 16

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1kpvmwo78/88a9d1af-460d-4473-a74d-4728ce7b008c/1e59a440-cc85-11eb-a5f4-0327554ada25/file-1kpvmwo79.jpg)

When battery is removed & the capacitor is connected

2V + 8v = 20

10V = 20

V = 2 volt

$$ \because $$ Q = CV

Q = 8 $$\times$$ 2 = 16$$\mu$$c

</details>

---

### Q98. (JEE MAIN 2021 · medium)

A parallel plate capacitor whose capacitance C is 14 pF is charged by a battery to a potential difference V = 12 V between its plates. The charging battery is now disconnected and a porcelin plate with k = 7 is inserted between the plates, then the plate would oscillate back and forth between the plates with a constant mechanical energy of _____________ pJ. (Assume no friction)


**Answer:** 864

<details><summary>Solution</summary>

$${U_i} = {1 \over 2}c{v^2}$$

$$ = {1 \over 2} \times 14 \times {(12)^2}$$ pJ

= 1008 pJ

$${U_f} = {{{Q^2}} \over {2kC}}$$

$$ = {{{{(14 \times 12)}^2}} \over {2 \times 7 \times 14}}$$

= 144 pJ

oscillating energy = U_{i} $$-$$ U_{f}

= 1008 $$-$$ 144

= 864 pJ

</details>

---

### Q99. (JEE MAIN 2021 · medium)

Four identical rectangular plates with length, l = 2 cm and breadth, b = $${3 \over 2}$$ cm are arranged as shown in figure. The equivalent capacitance between A and C is $${{x{\varepsilon _0}} \over d}$$. The value of x is ______________. (Round off to the Nearest Integer)

![](https://imagex.cdn.examgoal.net/1kmk2vij2/ab385d7f-e80a-4ff4-ae69-2ed67bb0e357/824bfae0-8ac5-11eb-a550-a93c57882a34/file-1kmk2vij3.jpg)


**Answer:** 2

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1ko4211mz/fbf8cc64-0973-4c75-8550-6f3e98d699b3/175775b0-a98e-11eb-94bd-9fd99bb67e90/file-1ko4211n0.jpg)

$${C_{eq}} = {{2C \times C} \over {2C + C}} = {{2C} \over 3} $$

$$= {2 \over 3}{{{ \in _0}A} \over d} = {2 \over 3} \times {{{ \in _0}} \over d} \times \left( {2 \times {3 \over 2}} \right) = {{2{\varepsilon _0}} \over d}$$

</details>

---

### Q100. (JEE MAIN 2021 · medium)

In a parallel plate capacitor set up, the plate area of capacitor is 2 m^{2} and the plates are separated by 1 m. If the space between the plates are filled with a dielectric material of thickness 0.5 m and area 2 m^{2} (see fig.) the capacitance of the set-up will be __________$$\varepsilon $$_{o}. (Dielectric constant of the material = 3.2) (Round off to the Nearest Integer)

![](https://imagex.cdn.examgoal.net/1kmiydut7/b59e596d-0582-43f6-82b3-02522289215f/2a0db0b0-8a27-11eb-91cf-1f26b16dd4dd/file-1kmiydut8.jpg)


**Answer:** 3

<details><summary>Solution</summary>

$${C_1} = {{K{\varepsilon _0}A} \over {d/2}};{C_2} = {{{\varepsilon _0}A} \over {d/2}}$$

$${1 \over C} = {1 \over {{C_1}}} + {1 \over {{C_2}}} = {d \over {2K{\varepsilon _0}A}} + {d \over {2{\varepsilon _0}A}}$$

$${1 \over C} = {d \over {2{\varepsilon _0}A}}\left( {{{K + 1} \over K}} \right)$$

$$C = {{2{\varepsilon _0}AK} \over {d(K + 1)}} = {{2 \times 2 \times 3.2} \over {1 \times 4.2}}{\varepsilon _0} = 3.04{\varepsilon _0}$$

</details>

---

### Q101. (JEE MAIN 2021 · medium)

A capacitor is connected to a 20 V battery through a resistance of 10$$\Omega$$. It is found that the potential difference across the capacitor rises to 2 V in 1 $$\mu$$s. The capacitance of the capacitor is __________ $$\mu$$F. Given : $$\ln \left( {{{10} \over 9}} \right) = 0.105$$

A. 9.52
B. 0.95
C. 0.105
D. 1.85

**Answer:** B

<details><summary>Solution</summary>

Given, the peak voltage of the battery, V_{0} = 20V

The voltage of the battery, V = 2V

Time, t = 1 $$\mu$$s = 1 $$\times$$ 10^{$$-$$6}s

Resistance of the capacitor, R = 10 $$\Omega$$

As we know that, 

V = V_{0}(1 $$-$$ e^{$$-$$t/RC})

Substituting the values in the above equation, we get

2 = 20(1 $$-$$ e^{$$-$$t/RC})

$$ \Rightarrow {t \over {RC}} = \ln \left( {{{10} \over 9}} \right)$$

$$ \Rightarrow C = {t \over {R\ln (10/9)}} = {{{{10}^{ - 6}}} \over {10 \times \ln (10/9)}} = 0.95$$ $$\mu$$F

$$\therefore$$ The capacitance of the capacitor is 0.95 $$\mu$$F.

</details>

---

### Q102. (JEE MAIN 2021 · medium)

Three capacitors C_{1} = 2$$\mu$$F, C_{2} = 6$$\mu$$F and C_{3} = 12$$\mu$$F are connected as shown in figure. Find the ratio of the charges on capacitors C_{1}, C_{2} and C_{3} respectively :

![](https://imagex.cdn.examgoal.net/1ktqsdhxg/69ebad96-adfe-4613-ae82-fe45ab452ef8/722cdc40-190b-11ec-9e1c-4f8f7e7dad5b/file-1ktqsdhxh.jpeg)

A. 2 : 1 : 1
B. 2 : 3 : 3
C. 1 : 2 : 2
D. 3 : 4 : 4

**Answer:** C

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1ktqse5v9/55e17add-0fe5-4e34-8eb5-c7aa7a41dd66/84aae650-190b-11ec-9e1c-4f8f7e7dad5b/file-1ktqse5va.png)
(V_{D} $$-$$ V) C_{2} + (V_{D} $$-$$ 0) C_{3} = 0

(V_{D} $$-$$ V) 6 + (V_{D} $$-$$ 0) 12 = 0

V_{D} $$-$$ V + 2V_{D} = 0

V_{D} = $${V \over 3}$$

q_{2} = (V $$-$$ V_{D}) C_{2} = $$\left( {V - {V \over 3}} \right)$$ (6 $$\mu$$F)

q_{2} = (4V) $$\mu$$F

q_{3} = (V_{D} $$-$$ 0) C_{3} = $${{V \over 3}}$$ $$\times$$ 12$$\mu$$F = 4V$$\mu$$F

q_{1} = (V $$-$$ 0) C_{1}  = V(2$$\mu$$F)

q_{1} : q_{2} : q_{3} = 2 : 4 : 4

q_{1} : q_{2} : q_{3} = 1 : 2 : 2

</details>

---

### Q103. (JEE MAIN 2021 · easy)

Calculate the amount of charge on capacitor of 4$$\mu$$F. The internal resistance of battery is 1$$\Omega$$ :

![](https://imagex.cdn.examgoal.net/1ktp1dj8r/dfa437cb-b166-4f89-a888-c6dfccb88a6d/140dc7b0-1815-11ec-872b-bb20e4927270/file-1ktp1dj8s.jpeg)

A. 8 $$\mu$$C
B. zero
C. 16 $$\mu$$C
D. 4 $$\mu$$C

**Answer:** A

<details><summary>Solution</summary>

On simplifying circuit we get

![](https://imagex.cdn.examgoal.net/1ktp1ez4z/d99df131-3732-4aea-ad56-70ed32971b0d/3c243b30-1815-11ec-872b-bb20e4927270/file-1ktp1ez50.png)
No current in upper wire.

$$\therefore$$ $${V_{AB}} = {5 \over {4 + 1}} \times 4 = 4$$ v

$$\therefore$$ $$\theta$$ = (C_{eq})v

$$\Rightarrow$$ 2 $$\times$$ 4 = 8 $$\mu$$C

</details>

---

### Q104. (JEE MAIN 2021 · medium)

A parallel plate capacitor with plate area A has separation d between the plates. Two dielectric slabs of dielectric constant K_{1} and K_{2} of same area A/2 and thickness d/2 are inserted in the space between the plates. The capacitance of the capacitor will be given by:

![](https://imagex.cdn.examgoal.net/1ktemfy4f/0a1f195f-5629-4861-b422-960998efe88a/d7bc20f0-125a-11ec-a4fb-5347f21481c0/file-1ktemfy4g.jpeg)

A. $${{{\varepsilon _0}A} \over d}\left( {{1 \over 2} + {{{K_1}{K_2}} \over {{K_1} + {K_2}}}} \right)$$
B. $${{{\varepsilon _0}A} \over d}\left( {{1 \over 2} + {{{K_1}{K_2}} \over {2({K_1} + {K_2})}}} \right)$$
C. $${{{\varepsilon _0}A} \over d}\left( {{1 \over 2} + {{{K_1} + {K_2}} \over {{K_1}{K_2}}}} \right)$$
D. $${{{\varepsilon _0}A} \over d}\left( {{1 \over 2} + {{2({K_1} + {K_2})} \over {{K_1}{K_2}}}} \right)$$

**Answer:** A

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1ktgvm78r/c111a083-2a46-429c-b2e4-5bd97de6737f/49189fb0-1398-11ec-bdf4-43280b6a7334/file-1ktgvm78s.jpeg)

$${C_{eq}} = {{{A \over 2}{\varepsilon _0}} \over d} + {{A{\varepsilon _0}} \over d}{{{K_1}{K_2}} \over {{K_1} + {K_2}}}$$

$$ = {{A{\varepsilon _0}} \over d}\left( {{1 \over 2} + {{{K_1}{K_2}} \over {{K_1} + {K_2}}}} \right)$$

</details>

---

### Q105. (JEE MAIN 2021 · medium)

The material filled between the plates of a parallel plate capacitor has resistivity 200 $$\Omega$$m. The value of capacitance of the capacitor is 2 pF. If a potential difference of 40 V is applied across the plates of the capacitor, then the value of leakage current flowing out of the capacitor is : (given the value of relative permittivity of material is 50)

A. 9.0 $$\mu$$A
B. 9.0 mA
C. 0.9 mA
D. 0.9 $$\mu$$A

**Answer:** C

<details><summary>Solution</summary>

$$\rho$$ = 200 $$\Omega$$m

C = 2 $$\times$$ 10^{$$-$$12} F

V = 40 V

K = 56

$$i = {q \over {\rho k{\varepsilon _0}}} = {{{q_0}} \over {\rho k{\varepsilon _0}}}{e^{ - {t \over {\rho k{\varepsilon _0}}}}}$$

$${i_{\max }} = {{2 \times {{10}^{ - 12}} \times 40} \over {200 \times 50 \times 8.85 \times {{10}^{ - 12}}}}$$

$$ = {{80} \over {{{10}^4} \times 8.85}}$$ = 903 $$\mu$$A = 0.9 mA

</details>

---

### Q106. (JEE MAIN 2021 · easy)

Match List I with List II.

  
    
    List - I
    
    List - II
  

  
    (a)
    Capacitance, C
    (i)
    $${M^1}{L^1}{T^{ - 3}}{A^{ - 1}}$$
  
  
    (b)
    Permittivity of free space, $${\varepsilon _0}$$
    (ii)
    $${M^{ - 1}}{L^{ - 3}}{T^4}{A^2}$$
  
  
    (c)
    Permeability of free space, $${\mu _0}$$
    (iii)
    $${M^{ - 1}}{L^{ - 2}}{T^4}{A^2}$$
  
  
    (d)
    Electric field, E
    (iv)
    $${M^1}{L^1}{T^{ - 2}}{A^{ - 2}}$$
  

Choose the correct answer from the options given below

A. (a) $$\to$$ (iii), (b) $$\to$$ (ii), (c) $$\to$$ (iv), (d) $$\to$$ (i)
B. (a) $$\to$$ (iii), (b) $$\to$$ (iv), (c) $$\to$$ (ii), (d) $$\to$$ (i)
C. (a) $$\to$$ (iv), (b) $$\to$$ (ii), (c) $$\to$$ (iii), (d) $$\to$$ (i)
D. (a) $$\to$$ (iv), (b) $$\to$$ (iii), (c) $$\to$$ (ii), (d) $$\to$$ (i)

**Answer:** A

<details><summary>Solution</summary>

q = CV

$$[C] = \left[ {{q \over V}} \right] = {{(A \times T)} \over {M{L^2}{T^{ - 2}}}}$$

$$ = {M^{ - 1}}{L^{ - 2}}{T^4}{A^2}$$

$$[E] = \left[ {{F \over q}} \right] = {{ML{T^{ - 2}}} \over {AT}}$$

$$ = ML{T^{ - 3}}{A^{ - 1}}$$

$$F = {{{q_1}{q_2}} \over {4\pi { \in _0}{r^2}}}$$

$$[{ \in _0}] = {M^{ - 1}}{L^{ - 3}}{T^4}{A^2}$$

Speed of light $$c = {1 \over {\sqrt {{\mu _0}{ \in _0}} }}$$

$${\mu _0} = {1 \over {{ \in _0}{c^2}}}$$

$$[{\mu _0}] = {1 \over {{M^{ - 1}}{L^{ - 3}}{T^4}{A^2}]{{[L{T^{ - 1}}]}^2}}}$$

$$ = [{M^1}{L^1}{T^{ - 2}}{A^{ - 2}}]$$

</details>

---

### Q107. (JEE MAIN 2021 · medium)

A simple pendulum of mass 'm', length 'l' and charge '+ q' suspended in the electric field produced by two conducting parallel plates as shown. The value of deflection of pendulum in equilibrium position will be 

![](https://imagex.cdn.examgoal.net/1ks43wg7s/79f05498-c49c-4d42-9ccc-fe804cfa90b0/47549270-f8c6-11eb-8274-7f1d731e697f/file-1ks43wg7t.jpg)

A. $${\tan ^{ - 1}}\left[ {{q \over {mg}} \times {{{C_1}({V_2} - {V_1})} \over {({C_1} + {C_2})(d - t)}}} \right]$$
B. $${\tan ^{ - 1}}\left[ {{q \over {mg}} \times {{{C_2}({V_2} - {V_1})} \over {({C_1} + {C_2})(d - t)}}} \right]$$
C. $${\tan ^{ - 1}}\left[ {{q \over {mg}} \times {{{C_2}({V_1} + {V_2})} \over {({C_1} + {C_2})(d - t)}}} \right]$$
D. $${\tan ^{ - 1}}\left[ {{q \over {mg}} \times {{{C_1}({V_1} + {V_2})} \over {({C_1} + {C_2})(d - t)}}} \right]$$

**Answer:** C

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1ks445egf/ac7b3cc3-e308-405c-a04b-58edbf5a6383/4040eff0-f8c7-11eb-8274-7f1d731e697f/file-1ks445egg.png)
Let E be electric field in air

T sin$$\theta$$ = qE

T cos$$\theta$$ = mg

tan$$\theta$$ = $${{qE} \over {mg}}$$

![](https://imagex.cdn.examgoal.net/1ks445ojk/39d48907-5755-4a27-a92c-fcae846b02a8/480bb800-f8c7-11eb-a1d4-495922108aa7/file-1ks445ojl.png)
$$Q = \left[ {{{{C_1}{C_2}} \over {{C_1} + {C_2}}}} \right][{V_1} + {V_2}]$$

$$E = {Q \over {A{ \in _0}}} = \left[ {{{{C_1}{C_2}} \over {{C_1} + {C_2}}}} \right]{{[{V_1} + {V_2}]} \over {A{ \in _0}}}$$

$${C_1} = {{{ \in _0}A} \over {d - t}} \Rightarrow E = {{{C_2}[{V_1} + {V_2}]} \over {({C_1} + {C_2})(d - t)}}$$

Now, $$\theta  = {\tan ^{ - 1}}\left[ {{{q.E} \over {mg}}} \right]$$

$$\theta  = {\tan ^{ - 1}}\left[ {{q \over {mg}} \times {{{C_2}({V_1} + {V_2})} \over {({C_1} + {C_2})(d - t)}}} \right]$$

</details>

---

### Q108. (JEE MAIN 2021 · easy)

![](https://imagex.cdn.examgoal.net/1ks0kvhuv/ecad0a90-7010-411c-9da2-697ac73b0c5d/85630c60-f6d5-11eb-b70a-fb95473082c0/file-1ks0kvhuw.jpg)
A capacitor of capacitance C = 1 $$\mu$$F is suddenly connected to a battery of 100 volt through a resistance R = 100 $$\Omega$$. The time taken for the capacitor to be charged to get 50 V is :

[Take ln 2 = 0.69]

A. 1.44 $$\times$$ 10^{$$-$$4} s
B. 3.33 $$\times$$ 10^{$$-$$4} s
C. 0.69 $$\times$$ 10^{$$-$$4} s
D. 0.30 $$\times$$ 10^{$$-$$4} s

**Answer:** C

<details><summary>Solution</summary>

$$V = {V_0}\left( {1 - {e^{ - {t \over {RC}}}}} \right)$$

$$50 = 100\left( {1 - {e^{ - {t \over {RC}}}}} \right)$$

$$ = t = 0.69 \times {10^{ - 4}}$$ sec.

</details>

---

### Q109. (JEE MAIN 2021 · medium)

In the reported figure, a capacitor is formed by placing a compound dielectric between the plates of parallel plate capacitor. The expression for the capacity of the said capacitor will be :

(Given area of plate = A)

![](https://imagex.cdn.examgoal.net/1ks0l3wmv/784363ed-c749-400c-8334-c36033caa014/6f46b070-f6d6-11eb-b326-31a7780220e7/file-1ks0l3wmw.jpg)

A. $${{15} \over {34}}{{K{\varepsilon _0}A} \over d}$$
B. $${{15} \over 6}{{K{\varepsilon _0}A} \over d}$$
C. $${{25} \over 6}{{K{\varepsilon _0}A} \over d}$$
D. $${9 \over 6}{{K{\varepsilon _0}A} \over d}$$

**Answer:** A

<details><summary>Solution</summary>

$${1 \over {{C_{eff}}}} = {d \over {K{ \in _0}A}} + {{2d} \over {3K{ \in _0}A}} + {{3d} \over {5K{ \in _0}A}}$$

$${C_{eff}} = {{15K{\varepsilon _0}A} \over {34d}}$$

</details>

---

### Q110. (JEE MAIN 2021 · medium)

Two capacitors of capacities 2C and C are joined in parallel and charged up to potential V. The battery is removed and the capacitor of capacity C is filled completely with a medium of dielectric constant K. The potential difference across the capacitors will now be :

A. $${V \over {K + 2}}$$
B. $${V \over K}$$
C. $${{3V} \over {K + 2}}$$
D. $${{3V} \over K}$$

**Answer:** C

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1ks0qfobe/267f8e1c-51b9-4dba-b6d2-fd4c11eb8a95/4434cab0-f6eb-11eb-b37c-73d3e85d2ff9/file-1ks0qfobf.jpeg) 

$${V_C} = {{2CV + CV} \over {KC + 2C}}$$

$$ = {{3V} \over {K + 2}}$$

</details>

---

### Q111. (JEE MAIN 2021 · medium)

If q_{f} is the free charge on the capacitor plates and q_{b} is the bound charge on the dielectric slab of dielectric constant k placed between the capacitor plates, then bound charge q_{b} an be expressed as :

A. $${q_b} = {q_f}\left( {1 - {1 \over {\sqrt k }}} \right)$$
B. $${q_b} = {q_f}\left( {1 - {1 \over k}} \right)$$
C. $${q_b} = {q_f}\left( {1 + {1 \over {\sqrt k }}} \right)$$
D. $${q_b} = {q_f}\left( {1 + {1 \over k}} \right)$$

**Answer:** B

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1krx7r2bd/70610502-6595-41a4-ab1c-975c114836e1/d984a690-f4fb-11eb-a36d-b31a012b9cb8/file-1krx7r2be.jpeg) 

When a dielectric is inserted in a capacitor

Due to free charge $$\overrightarrow E  = {\overrightarrow E _0}$$ only

After dielectric $$E' = {{{E_0}} \over k}$$

$${q_B} = {q_f}\left( {1 - {1 \over k}} \right)$$

</details>

---

### Q112. (JEE MAIN 2021 · medium)

A parallel plate capacitor with plate area 'A' and distance of separation 'd' is filled with a dielectric. What is the capacity of the capacitor when permittivity of the dielectric varies as :

$$\varepsilon (x) = {\varepsilon _0} + kx$$, for $$\left( {0 < x \le {d \over 2}} \right)$$

$$\varepsilon (x) = {\varepsilon _0} + k(d - x)$$, for $$\left( {{d \over 2} \le x \le d} \right)$$

A. $${\left( {{\varepsilon _0} + {{kd} \over 2}} \right)^{2/kA}}$$
B. $${{kA} \over {2\ln \left( {{{2{\varepsilon _0} + kd} \over {2{\varepsilon _0}}}} \right)}}$$
C. 0
D. $${{kA} \over 2}\ln \left( {{{2{\varepsilon _0}} \over {2{\varepsilon _0} - kd}}} \right)$$

**Answer:** B

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1krw9cp32/208e2e24-ddc4-4902-acde-9460476db463/539421e0-f475-11eb-a35b-11ae0fe1e7e5/file-1krw9cp33.jpeg) 

Taking an element of width dx at a distance x(x < d/2) from left plate

$$dc = {{({\varepsilon _0} + kx)A} \over {dx}}$$

Capacitance of half of the capacitor

$${1 \over C} = \int\limits_0^{d/2} {{1 \over {dc}} = {1 \over A}\int\limits_0^{d/2} {{{dx} \over {{\varepsilon _0} + kx}}} } $$

$${1 \over C} = {1 \over {kA}}\ln \left( {{{{\varepsilon _0} + kd/2} \over {{\varepsilon _0}}}} \right)$$

Capacitance of second half will be same

$${C_{eq}} = {C \over 2} = {{kA} \over {2\ln \left( {{{2{\varepsilon _0} + kd} \over {2{\varepsilon _0}}}} \right)}}$$

</details>

---

### Q113. (JEE MAIN 2021 · medium)

For changing the capacitance of a given parallel plate capacitor, a dielectric material of dielectric constant K is used, which has the same area as the plates of the capacitor. The thickness of the dielectric slab is $${3 \over 4}$$d, where 'd' is the separation between the plates of parallel plate capacitor. The new capacitance (C') in terms of original capacitance (C_{0}) is given by the following relation :

A. $$C' = {{3 + K} \over {4K}}{C_0}$$
B. $$C' = {{4 + K} \over {3}}{C_0}$$
C. $$C' = {{4K} \over {K + 3}}{C_0}$$
D. $$C' = {{4} \over {3 + K}}{C_0}$$

**Answer:** C

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1kp5jc8m9/996e7422-ab1a-4ad3-9376-2e488454d67d/c9dba110-be2a-11eb-81f3-c51a1255b226/file-1kp5jc8ma.jpg)

$${C_0} = {{{ \in _0}A} \over d}$$

$$ \therefore $$ $${1 \over {C'}} = {1 \over {{C_1}}} + {1 \over {{C_2}}}$$

$${1 \over {C'}} = {{(3d/4)} \over {{ \in _0}KA}} + {{(d/4)} \over {{ \in _0}A}}$$

$${1 \over {C'}} = {d \over {4{ \in _0}A}}\left( {{{3 + K} \over K}} \right)$$

$$ \therefore $$ $$C' = {{4K} \over {(K + 3)}}{C_0}$$

</details>

---

### Q114. (JEE MAIN 2021 · medium)

Consider the combination of 2 capacitors C_{1} and C_{2} with C_{2} > C_{1}, when connected in parallel, the equivalent capacitance is $${{15} \over 4}$$ times the equivalent capacitance of the same connected in series. Calculate the ratio of capacitors, $${{{C_2}} \over {{C_1}}}$$.

A. $${{15} \over {11}}$$
B. No Solutions
C. $${{29} \over {15}}$$
D. $${{15} \over {4}}$$

**Answer:** B

<details><summary>Solution</summary>

When connected in parallel

C_{eq} = C_{1} + C_{2}

When in series

$$C{'_{eq}} = {{{C_1}{C_2}} \over {{C_1} + {C_2}}}$$

$${C_1} + {C_2} = {{15} \over 4}\left( {{{{C_1}{C_2}} \over {{C_1} + {C_2}}}} \right)$$

$$4{({C_1} + {C_2})^2} = 15{C_1}{C_2}$$

$$4{C_1}^2 + 4{C_2}^2 - 7{C_1}{C_2} = 0$$

dividing by $${C_1}^2$$

$$4{\left( {{{{C_2}} \over {{C_1}}}} \right)^2} - {{7{C_2}} \over {{C_1}}} + 4 = 0$$

Let $${{{C_2}} \over {{C_1}}} = x$$

$$4{x^2} - 7x + 4 = 0$$

$${b^2} - 4ac = 49 - 64 < 0$$

$$ \therefore $$ No solution exixts.

</details>

---

### Q115. (JEE MAIN 2021 · easy)

An electron with kinetic energy K_{1} enters between parallel plates of a capacitor at an angle '$$\alpha$$' with the plates. It leaves the plates at angle '$$\beta$$' with kinetic energy K_{2}. Then the ratio of kinetic energies K_{1} : K_{2} will be :

A. $${{{{\cos }^2}\beta } \over {{{\cos }^2}\alpha }}$$
B. $${{\cos \beta } \over {\cos \alpha }}$$
C. $${{{{\sin }^2}\beta } \over {{{\cos }^2}\alpha }}$$
D. $${{\cos \beta } \over {\sin \alpha }}$$

**Answer:** A

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1kqze98do/36d2cd8d-1980-4be4-af63-70d917e0a296/a3763ec0-e262-11eb-bfe6-a5f7baa62679/file-1kqze98dp.png)

$$ \because $$ $${v_1}\cos \alpha  = {v_2}\cos \beta $$

$${{{v_1}} \over {{v_2}}} = {{\cos \beta } \over {\cos \alpha }}$$

Then the ratio of kinetic energies

$${{{k_1}} \over {{k_2}}} = {{{1 \over 2}m{v_1}^2} \over {{1 \over 2}m{v_2}^2}} = {\left( {{{{v_1}} \over {{v_2}}}} \right)^2} = {\left( {{{\cos \beta } \over {\cos \alpha }}} \right)^2}$$

$$ \Rightarrow $$ $${{{k_1}} \over {{k_2}}} = {{{{\cos }^2}\beta } \over {{{\cos }^2}\alpha }}$$

</details>

---

### Q116. (JEE MAIN 2021 · easy)

Two equal capacitors are first connected in series and then in parallel. The ratio of the equivalent capacities in the two cases will be :

A. 4 : 1
B. 1 : 2
C. 2 : 1
D. 1 : 4

**Answer:** D

<details><summary>Solution</summary>

Given, C_{1} = C_{2} = C

When both capacitors are connected in series, their equivalent capacitance will be

$${1 \over {{C_s}}} = {1 \over C} + {1 \over C} = {2 \over C}$$

$$ \Rightarrow {C_s} = {C \over 2}$$

When both capacitors are connected in parallel, their equivalent capacitance will be

C_{p} = C + C = 2C

$$\therefore$$ The ratio of equivalent capacitance in series and parallel combination is

$${{{C_s}} \over {{C_p}}} = {{C/2} \over {2C}} = {1 \over 4}$$

$$\therefore$$ C_{s} : C_{p} = 1 : 4

</details>

---

### Q117. (JEE ADVANCED 2021 · easy)

In the circuit shown below, the switch S is connected to position P for a long time so that the charge on the capacitor becomes q_{1} $$\mu$$C. Then S is switched to position Q. After a long time, the charge on the capacitor is q_{2} $$\mu$$C.

![](https://imagex.cdn.examgoal.net/1kuckpn5r/34aecc1b-0843-4569-9a8e-f445abb5a5ed/b92e1800-2506-11ec-b291-1df06cb45b25/file-1kuckpn5s.png)

The magnitude of q_{1} is ________________.


**Answer:** 1.33

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l30xz9r4/5b17bc2c-6528-4339-825a-aa0e7bd70813/2635f200-d0cf-11ec-9372-d31f6f396ecf/file-1l30xz9r5.png)
Switch connected to position P

$${V_A} - 1\,.\,{i_1} - 1 + 2 - 2{i_1} = {V_A}$$

$$3{i_1} = 1$$

$${i_1} = {1 \over 3}A$$

Now, $${V_A} - 1\,.\,{i_1} - 1 = {V_B}$$

$${V_A} - {V_B} = 1 + {i_1} = {4 \over 3}V$$

Potential drop across capacitor, $$\Delta V = {4 \over 3}V$$

$$\therefore$$ Charge on capacitor, $${q_1} = C\Delta V = 1 \times {4 \over 3}\mu C$$

$${q_1} = 1.33\mu C$$

</details>

---

### Q118. (JEE ADVANCED 2021 · medium)

In the circuit shown below, the switch S is connected to position P for a long time so that the charge on the capacitor becomes q_{1} $$\mu$$C. Then S is switched to position Q. After a long time, the charge on the capacitor is q_{2} $$\mu$$C.

![](https://imagex.cdn.examgoal.net/1kuckpn5r/34aecc1b-0843-4569-9a8e-f445abb5a5ed/b92e1800-2506-11ec-b291-1df06cb45b25/file-1kuckpn5s.png)

The magnitude of q_{2} is ________________.


**Answer:** 0.67

<details><summary>Solution</summary>

Switch at position Q

![](https://app-content.cdn.examgoal.net/image/1l30xuxnr/01eb16b2-4234-4562-926e-5b9db9906faa/ada1df70-d0ce-11ec-bc84-cf2f4c1919d3/file-1l30xuxns.png)
$${V_A} - 1\,.\,{i_2} + 2 - 2{i_2} = {V_A}$$

$$3{i_2} = 2$$

$$ \Rightarrow {i_2} = {2 \over 3}A$$

Now, $${V_A} - \,{i_2} \times 1 = {V_B}$$

$${V_A} - {V_B} = {i_2} \times 1 = {2 \over 3}V$$

Potential difference across capacitor, $$\Delta V = {2 \over 3}V$$

$$\therefore$$ Charge on capacitor, $${q_2} = C\Delta V = 1 \times {2 \over 3} = 0.67\mu C$$

</details>

---

### Q119. (JEE MAIN 2020 · medium)

An ideal cell of emf 10 V is connected in circuit
shown in figure. Each resistance is 2 $$\Omega $$. The
potential difference (in V) across the capacitor
when it is fully charged is ______.
![](https://imagex.cdn.examgoal.net/jgy2xukexz0xhd/344954c2-7135-4e5f-bfcb-d7dd9817d10b/b26fef10-f407-11ea-8293-3b6cc591631c/file-jgy2xukexz0xhe-430w.png)


**Answer:** 8

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1ki9tdhwl/5ead2fad-ae5c-41cb-8ae6-424ba758ccbd/a713f150-35ef-11eb-952a-0b7dd2481a83/file-1ki9tdhwm-335w.png)

Capacitor is fully charged

 So no current is there in branch ADB

$$ \therefore $$ Effective circuit of current flow :

![](https://imagex.cdn.examgoal.net/1ki9tejk9/93dae5b9-a810-4796-8f8a-057b30cc5770/c42ad790-35ef-11eb-952a-0b7dd2481a83/file-1ki9tejka-454w.png)

R_{eq} = $$\left( {{{4 \times 2} \over {4 + 2}}} \right) + 2$$

R_{eq} = $${4 \over 3} + 2$$ = $${{10} \over 3}\Omega $$

i = $${{10} \over {{{10} \over 3}}}$$ = 3A

So potential different across AEB

= 2 × 1 + 2 × 3 = 8V

Hence potential difference across Capacitor = 8V

</details>

---

### Q120. (JEE MAIN 2020 · medium)

A 5 $$\mu $$F capacitor is charged fully by a 220 V
supply. It is then disconnected from the supply
and is connected in series to another
uncharged 2.5 $$\mu $$F capacitor. If the energy
change during the charge redistribution is
$${X \over {100}}J$$ then value of X to the nearest integer is
_____.


**Answer:** 4

<details><summary>Solution</summary>

u_{i} = $$\frac{1}{2} $$ $$ \times $$ 5 $$ \times $$ 10^{-6}$$ \times $$220

Final common potential

= $$\frac{220\times 5+0\times 2.5}{5+2.5} $$ = 220 $$ \times $$ $$\frac{2}{3} $$

u_{f} = $$\frac{1}{2} $$ $$ \times $$ (5 + 2.5)$$ \times $$10^{-6} $$ \times $$ $$\left( 220\times \frac{2}{3} \right)^{2} $$

$$\Delta $$u = u_{i} - u_{f}

$$ \Rightarrow $$ $$\Delta $$u = –403.33 × 10^{–4}

$$ \Rightarrow $$ –403.33 × 10^{–4} = $${X \over {100}}J$$

$$ \Rightarrow $$ X = -4.03

Value of X is approximate 4

</details>

---

### Q121. (JEE MAIN 2020 · medium)

A 60 pF capacitor is fully charged by a 20 V supply. It is then disconnected from the supply and
is conneced to another uncharged 60 pF capacitor in parallel. The electrostatic energy that is lost
in this process by the time the charge is redistributed between them is (in nJ) _____


**Answer:** 6

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/7kd4dk6m8qf8l/f79b1758-1bf4-41a1-adac-1132d430a2c0/86b85d50-4f32-11ea-b62d-51ccc5d4afb6/file-7kd4dk6m8qf8m-311w.jpg)

U_{i} = $${1 \over 2}CV_0^2$$

U_{f} = $${1 \over 2} \times 2C \times {\left( {{{{V_0}} \over 2}} \right)^2}$$

$$\Delta $$E = $${1 \over 2}CV_0^2$$ - $${1 \over 2} \times 2C \times {\left( {{{{V_0}} \over 2}} \right)^2}$$

= $${{{CV_0^2} \over 4}}$$

= $${1 \over 4} \times 60 \times {10^{ - 12}} \times 4 \times {10^2}$$

= 6 $$ \times $$ 10^{-9} = 6 nJ

</details>

---

### Q122. (JEE MAIN 2020 · medium)

For the given input voltage waveform V_{in}(t), the output voltage waveform V_{0}(t), across the
capacitor is correctly depicted by :
![](https://imagex.cdn.examgoal.net/jgy2xukfrmybzv/b971bae5-2267-4bc4-829f-bc3b794a2424/002770b0-0458-11eb-8293-3b6cc591631c/file-jgy2xukfrmybzw-500w.png)

A. ![](https://imagex.cdn.examgoal.net/jgy2xukfrmz3ya/4f04579c-142a-426e-977f-583512f0f675/15bfda20-0458-11eb-8293-3b6cc591631c/file-jgy2xukfrmz3yb-464w.png)
B. ![](https://imagex.cdn.examgoal.net/jgy2xukfrmzzbr/d5a4dadf-aca1-427c-aaf1-c3d800420e43/2dfc3a70-0458-11eb-8293-3b6cc591631c/file-jgy2xukfrmzzbs-443w.png)
C. ![](https://imagex.cdn.examgoal.net/jgy2xukfrn0tb0/ee514909-ae2e-49aa-b0e5-ac04b557565f/4524b9c0-0458-11eb-8293-3b6cc591631c/file-jgy2xukfrn0tb2-442w.png)
D. ![](https://imagex.cdn.examgoal.net/jgy2xukfrn1x4s/574b2949-4ffd-463e-83ff-1640cd45d215/63e8b3c0-0458-11eb-8293-3b6cc591631c/file-jgy2xukfrn1x4t-451w.png)

**Answer:** B

<details><summary>Solution</summary>

$$\tau $$ = RC = 10$$\mu $$s

For 0 < t < 5 $$\mu $$s, capacitor is charging. 

For
5 < t < 10 $$\mu $$s potential is constant so capacitor is discharging but during discharging not possible to discharge 100%.

After that capacitor again
gets charged.

</details>

---

### Q123. (JEE MAIN 2020 · medium)

In the circuit shown, charge on the 5 $$\mu $$F
capacitor is :

![](https://app-content.cdn.examgoal.net/image/6y3zli1ljhjiamk/a05b7d43-6723-4e3d-9254-e53fc44a5f7a/576ca8c0-16b3-11ee-96ce-0fba22c1f34b/file-6y3zli1ljhjiaml.png)

A. 5.45 $$\mu $$C
B. 18.00 $$\mu $$C
C. 10.90 $$\mu $$C
D. 16.36 $$\mu $$C

**Answer:** D

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/jgy2xukgx94sw9/dc9f2be5-ce0a-4e7b-9901-a3451ce100b5/df87e390-1b3a-11eb-8293-3b6cc591631c/file-jgy2xukgx94swa-451w.png)

Let potential of
point O v_{0} = 0.

Now, using junction analysis

We can say, q_{1} + q_{2} + q_{3} = 0

$$ \Rightarrow $$ 2(x – 6) + 4(x – 6) + 5(x) = 0

$$ \Rightarrow $$ x = $${{36} \over {11}}$$

q_{3} = CV = $${{36} \over {11}} \times 5$$ = 16.36 $$\mu $$C

</details>

---

### Q124. (JEE MAIN 2020 · medium)

A parallel plate capacitor has plate of length
'l', width ‘w’ and separation of plates is ‘d’. It
is connected to a battery of emf V. A dielectric
slab of the same thickness ‘d’ and of dielectric
constant k = 4 is being inserted between the
plates of the capacitor. At what length of the
slab inside plates, will the energy stored in the
capacitor be two times the initial energy
stored?

A. $${l \over 4}$$
B. $${l \over 2}$$
C. $${{2l} \over 3}$$
D. $${l \over 3}$$

**Answer:** D

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1kktrn91n/ff70bf5d-e985-4558-9fe8-30d9e8d91ad7/ffd035b0-6880-11eb-a51a-232dcf5fb86f/file-1kktrn91o-445w.png)

C_{i} = $${{{\varepsilon _0}A} \over d} = {{{\varepsilon _0}lw} \over d}$$

U_{i} = $${1 \over 2}{C_i}{V^2}$$ = $${1 \over 2}{{{\varepsilon _0}lw} \over d}{V^2}$$
![](https://imagex.cdn.examgoal.net/1kktrqd9n/054f3f48-1cdb-4a13-b420-86262aa91468/568097b0-6881-11eb-a51a-232dcf5fb86f/file-1kktrqd9o-476w.png)

C_{f}
 = C_{1} + C_{2}

= $${{K{\varepsilon _0}{A_1}} \over d} + {{{\varepsilon _0}{A_2}} \over d}$$

= $${{K{\varepsilon _0}wx} \over d} + {{{\varepsilon _0}w\left( {l - x} \right)} \over d}$$

= $${{{\varepsilon _0}w} \over d}\left[ {Kx + l - x} \right]$$

$$ \therefore $$ U_{f} = $${1 \over 2}{C_f}{V^2}$$

= $${1 \over 2}{{{\varepsilon _0}w} \over d}\left[ {Kx + l - x} \right]{V^2}$$

Given U_{f}
 = 2U_{i}

$$ \Rightarrow $$ $${1 \over 2}{{{\varepsilon _0}w} \over d}\left[ {Kx + l - x} \right]{V^2}$$ = 2 $$ \times $$ $${1 \over 2}{{{\varepsilon _0}lw} \over d}{V^2}$$

$$ \Rightarrow $$ kx + l – x = 2l

$$ \Rightarrow $$ 4x – x = l

$$ \Rightarrow $$ 3x = l

$$ \Rightarrow $$ x = $${l \over 3}$$

</details>

---

### Q125. (JEE MAIN 2020 · medium)

Two capacitors of capacitances C and 2C are
charged to potential differences V and 2V,
respectively. These are then connected in
parallel in such a manner that the positive
terminal of one is connected to the negative
terminal of the other. The final energy of this
configuration is :

A. Zero
B. $${3 \over 2}C{V^2}$$
C. $${9 \over 2}C{V^2}$$
D. $${{25} \over 6}C{V^2}$$

**Answer:** B

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1kjto3w7z/d2c20022-c734-4af9-b612-38d82e067e1c/f2c456f0-54a6-11eb-bc03-4b67b2efa0ee/file-1kjto3w80-356w.png)

By conservation of charge,

$${q_1} + {q_2} = {q_1}' + {q_2}'$$

$$ \Rightarrow $$ $$ - CV + (2C)(2V) = (C + 2C)V'$$

$$V' = {{3CV} \over {3C}} = V$$

$${U_f} = {1 \over 2}C{v^2} + {1 \over 2}(2C){V^2}$$

$${U_f} = {3 \over 2}C{V^2}$$

</details>

---

### Q126. (JEE MAIN 2020 · medium)

A capacitor C is fully charged with voltage V_{0}. After disconnecting the voltage source, it is connected
in parallel with another uncharged capacitor of capacitance $${C \over 2}$$. The energy loss in the process
after the charge is distributed between the two capacitors is :

A. $${1 \over 2}CV_0^2$$
B. $${1 \over 4}CV_0^2$$
C. $${1 \over 3}CV_0^2$$
D. $${1 \over 6}CV_0^2$$

**Answer:** D

<details><summary>Solution</summary>

Heat loss = $${1 \over 2}\left( {{{{C_1}{C_2}} \over {{C_1} + {C_2}}}} \right)V_0^2$$

= $${1 \over 2}\left( {{{C \times {C \over 2}} \over {C + {C \over 2}}}} \right)V_0^2$$

= $${1 \over 6}CV_0^2$$

</details>

---

### Q127. (JEE MAIN 2020 · medium)

In the circuit shown in the figure, the total charge is 750 $$\mu $$C and the voltage across capacitor C_{2}
 is
20 V. Then the charge on capacitor C_{2}
 is :
![](https://imagex.cdn.examgoal.net/jgy2xukf16hgs5/895fab5a-e8c9-4058-88e2-31f7a976e34e/3824e650-f5cb-11ea-8293-3b6cc591631c/file-jgy2xukf16hgs6-385w.png)

A. 160 $$\mu $$C
B. 450 $$\mu $$C
C. 590 $$\mu $$C
D. 650 $$\mu $$C

**Answer:** C

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1kk111sdu/b621303e-f564-47d9-91fd-19b4881d2c6c/0b68f430-58b3-11eb-806e-cd48c05f9416/file-1kk111sdv-1220w.jpeg)

 Q_{2} = CV = 8 $$ \times $$ 20 = 160 $$\mu $$C 

Q_{1} = 750 - 160 = 590 $$\mu $$C

</details>

---

### Q128. (JEE MAIN 2020 · easy)

A 10 $$\mu $$F capacitor is fully charged to a potential
difference of 50 V. After removing the source
voltage it is connected to an uncharged
capacitor in parallel. Now the potential
difference across them becomes 20 V. The
capacitance of the second capacitor is :

A. 20 $$\mu $$F
B. 15 $$\mu $$F
C. 10 $$\mu $$F
D. 30 $$\mu $$F

**Answer:** B

<details><summary>Solution</summary>

Initially,

Charge on capacitor 10 μF

Q = CV = (10 μF) (50V)

Q = 500 μC

Final Charge on 10 μF capacitor

Q = CV = (10 μF) (20V)

Q = 200 μC

From charge conservation,

Charge on unknown capacitor

Q = 500 μC – 200 μC = 300 μC

$$ \Rightarrow $$ Capacitance (C) = $${Q \over V}$$ = $${{300} \over {20}}$$ = 15 $$\mu $$F

</details>

---

### Q129. (JEE MAIN 2020 · hard)

A capacitor is made of two square plates each
of side 'a' making a very small angle $$\alpha $$ between
them, as shown in figure. The capacitance will
be close to :
![](https://imagex.cdn.examgoal.net/7k9k2k5hh3y6k/633a7668-68e0-4ee9-949f-53e48a54fae9/2547a0c0-38c7-11ea-92dd-4b9c3519996f/file-7k9k2k5hh3y6l-341w.jpg)

A. $${{{\varepsilon _0}{a^2}} \over d}\left( {1 + {{\alpha a} \over {d}}} \right)$$
B. $${{{\varepsilon _0}{a^2}} \over d}\left( {1 - {{\alpha a} \over {4d}}} \right)$$
C. $${{{\varepsilon _0}{a^2}} \over d}\left( {1 - {{\alpha a} \over {2d}}} \right)$$
D. $${{{\varepsilon _0}{a^2}} \over d}\left( {1 - {{3\alpha a} \over {2d}}} \right)$$

**Answer:** C

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/7kd4dk6a323cm/b98f902c-de3f-4c07-89e2-308649601e23/ecadc160-4882-11ea-b62d-51ccc5d4afb6/file-7kd4dk6a323cn-406w.jpg)

dC = $${{{\varepsilon _0}adx} \over {d + \alpha x}}$$

$$ \therefore $$ C = $$\int\limits_0^a {{{{\varepsilon _0}adx} \over {d + \alpha x}}} $$

= $${{{\varepsilon _0}a} \over \alpha }\left[ {\ln \left( {d + \alpha } \right)} \right]_0^a$$

= $${{{\varepsilon _0}a} \over \alpha }\ln \left[ {{{d + \alpha a} \over d}} \right]$$

= $${{{\varepsilon _0}a} \over \alpha }\ln \left[ {1 + {{\alpha a} \over d}} \right]$$

= $${{{\varepsilon _0}a} \over \alpha }\left( {{{\alpha a} \over d} - {{{\alpha ^2}{a^2}} \over {{d^2}}}} \right)$$

= $${{{\varepsilon _0}{a^2}} \over d}\left( {1 - {{\alpha a} \over {2d}}} \right)$$

**Note :** ln(1 + x) = $$x - {{{x^2}} \over 2} + {{{x^3}} \over 3} - ...$$

</details>

---

### Q130. (JEE MAIN 2020 · easy)

Effective capacitance of parallel combination
of two capacitors C_{1} and C_{2} is 10 μF. When
these capacitors are individually connected to
a voltage source of 1V, the energy stored in the
capacitor C_{2} is 4 times that of C_{1}. If these
capacitors are connected in series, their
effective capacitance will be :

A. 4.2 μF
B. 8.4 μF
C. 1.6 μF
D. 3.2 μF

**Answer:** C

<details><summary>Solution</summary>

C_{1}
 + C_{2}
 = 10 ......(1)

$${1 \over 2}{C_2}{V^2} = 4 \times {1 \over 2}{C_1}{V^2}$$

$$ \Rightarrow $$ C_{2}
 = 4C_{1}  .....(2)

From (1) ans (2),

C_{1}
 = 2 and C_{2}
 = 8

For series combination

C_{eq} = $${{{C_1}{C_2}} \over {{C_1} + {C_2}}}$$ = $${{8 \times 2} \over {8 + 2}}$$ = 1.6 $$\mu $$F

</details>

---

### Q131. (JEE MAIN 2020 · hard)

![](https://imagex.cdn.examgoal.net/7k9k2k5dsy4jv/33a14fef-8869-4709-9125-eb25ad6cc665/4e4c25b0-36c2-11ea-92dd-4b9c3519996f/file-7k9k2k5dsy4jw-165w.jpg)
A parallel plate capacitor has plates of area A separated by distance 'd' between them. It is filled with a dielectric which has a dielectric constant that varies as k(x) = K(1 + $$\alpha $$x) where 'x' is the distance measured from one of the plates. If (ad) << 1, the total capacitance of the system is best given by the expression :

A. $${{A{ \in _0}K} \over d}\left( {1 + {{\left( {{{\alpha d} \over 2}} \right)}^2}} \right)$$
B. $${{A{ \in _0}K} \over d}\left( {1 + {{\alpha d} \over 2}} \right)$$
C. $${{A{ \in _0}K} \over d}\left( {1 + {{{\alpha ^2}{d^2}} \over 2}} \right)$$
D. $${{A{ \in _0}K} \over d}\left( {1 + \alpha d} \right)$$

**Answer:** B

<details><summary>Solution</summary>

k(x) = K(1 + $$\alpha $$x)
![](https://imagex.cdn.examgoal.net/7kd4dk6hq5jpf/4359f8b0-18fd-464d-bc53-1499efc89a4f/bb41c530-4cb6-11ea-b62d-51ccc5d4afb6/file-7kd4dk6hq5jpg-405w.jpg)

Capacitance of element dC_{1} = $${{K{\varepsilon _0}A} \over {dx}}$$ = $${{K\left( {1 + \alpha x} \right){\varepsilon _0}A} \over {dx}}$$

$${1 \over {{C_{eq}}}}$$ = $$\int {{1 \over {d{C_1}}}} $$

= $$\int\limits_0^d {{{dx} \over {KA\left( {1 + \alpha x} \right){\varepsilon _0}}}} $$

= $${{1 \over {KA\alpha {\varepsilon _0}}}\ln \left( {1 + \alpha x} \right)}$$

Using expansion of ln (1 + x) keeping x $$ \ll $$ 1

$$ \Rightarrow $$ $${1 \over {{C_{eq}}}}$$ = $${{1 \over {KA\alpha {\varepsilon _0}}}\left( {\alpha d - {{{\alpha ^2}{d^2}} \over 2}} \right)}$$

$$ \Rightarrow $$ C_{eq} = $${{{{\varepsilon _0}KA} \over d}{{\left( {1 - {{\alpha d} \over 2}} \right)}^{ - 1}}}$$

$$ \Rightarrow $$ C_{eq} = $${{{{\varepsilon _0}KA} \over d}\left( {1 + {{\alpha d} \over 2}} \right)}$$

</details>

---

### Q132. (JEE ADVANCED 2020 · medium)

Two capacitors with capacitance values C_{1} = 2000 $$ \pm $$ 10 pF and C_{2} = 3000 $$ \pm $$ 15 pF are connected in series. The voltage applied across this combination is V = 5.00 $$ \pm $$ 0.02 V. The percentage error in the calculation of the energy stored in this combination of capacitors is ________.


**Answer:** 1.3

<details><summary>Solution</summary>

Given that, $C_1=(2000 \pm 10) \mathrm{pF} ; \quad C_2=(3000 \pm 15) \mathrm{pF}$ and $V=(5.00 \pm 8.02) \mathrm{V}$.

Combine capacitance of series combination

$$
\begin{aligned}
\frac{1}{C} & =\frac{1}{C_1}+\frac{1}{C_2} ~~~~....(1)\\\\
\Rightarrow & \frac{1}{C}=\frac{1}{2000}+\frac{1}{3000}=\frac{(6+4)}{12000} \\\\
\frac{1}{C} & =\frac{10}{12000} \Rightarrow C=1200 \mathrm{pF}
\end{aligned}
$$

Differentiating Eq. (1), we get

$$
\begin{aligned}
-\frac{1}{C^2} \cdot d C & =-\frac{1}{C_1^2} d C_1+\left(-\frac{1}{C_2^2}\right) \cdot d C_2 \\\\
\Rightarrow \frac{d C}{C^2} & =\left(\frac{d C_1}{C_1^2}+\frac{d C_2}{C_2^2}\right) \\\\
\Rightarrow \frac{d C}{C} & =\left[\frac{d C_1}{C_1^2}+\frac{d C_2}{C_2^2}\right] \cdot C \\\\
\Rightarrow \frac{d C}{C} & =\left[\frac{10}{(2000)^2}+\frac{15}{(3000)^2}\right] \times 1200 \\\\
\Rightarrow \frac{d C}{C} & =\left[\frac{10}{4} \times 10^{-6}+\frac{15}{9} \times 10^{-6}\right] \times 1200 \\\\
& =\left[\frac{10}{4}+\frac{15}{9}\right] \times 12 \times 10^{-4}
\end{aligned}
$$

$$
\Rightarrow \frac{d C}{C}=[2.5+1.66] \times 12 \times 10^{-4}=[4.17 \times 12] \times 10^{-4}
$$

And
$$
\frac{d V}{V}=\frac{0.02}{5}
$$

Energy stored in the capacitor is given by

$$
U=\frac{1}{2} C V^2
$$    .....(2)

Differentiating Eq. (2), we get

$$
\begin{aligned}
\frac{d U}{U} \times 100 & =\frac{d C}{C} \times 100+2 \frac{d V}{V} \times 100 \\\\
& =\left[50.04 \times 10^{-4} \times 100+\frac{2 \times 0.02}{5} \times 100\right] \\\\
\left(\frac{d U}{U}\right)^{100} & =[0.5004+0.8] \% \Rightarrow 1.30 \%
\end{aligned}
$$

</details>

---

### Q133. (JEE MAIN 2019 · easy)

In the given circuit, the charge on 4 $$\mu $$F capacitor will be :
![](https://imagex.cdn.examgoal.net/jf762wkjy3qovp5/e3e74d59-33bc-4980-8f97-77341f65fcb8/20c57690-a6a4-11e9-902e-23ffedc9804e/file-jf762wkjy3qovp6.png)

A. 5.4 $$\mu $$C
B. 9.6 $$\mu $$C
C. 13.4 $$\mu $$C
D. 24 $$\mu $$C

**Answer:** D

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/jf762wkjy3r1rcf/8a57f1da-c65e-4668-99a6-c3a2859474c4/86ed8b00-a6a5-11e9-902e-23ffedc9804e/file-jf762wkjy3r1rcg.png)

As V = $${q \over C}$$

$$ \therefore $$ V $$ \propto $$ $${1 \over C}$$

So $${{{V_1}} \over {{V_2}}} = {{{C_2}} \over {{C_1}}}$$

$$ \Rightarrow $$ $${{{V_1}} \over {{V_2}}} = {6 \over 4} = {3 \over 2}$$

Also V_{1} + V_{2} = 10

$$ \therefore $$ V_{1} + $${2 \over 3}$$V_{1} = 10

$$ \Rightarrow $$ $${{5{V_1}} \over 3}$$ = 10

$$ \Rightarrow $$ V_{1} = 6 V

The charge on 4 $$\mu $$F capacitor is = C_{1}V_{1} = 4 $$ \times $$ 6 = 24 $$\mu $$C

</details>

---

### Q134. (JEE MAIN 2019 · medium)

Two identical parallel plate capacitors, of capacitance C each, have plates of area A, separated by a distance
d. The space between the plates of the two capacitors, is filled with three dielectrics, of equal thickness and
dielectric constants K_{1}, K_{2} and K_{3}. The first capacitor is filled as shown in fig.I, and the second one is filled
as shown in fig II.
If these two modified capacitors are charged by the same potential V, the ratio of the energy stored in the
two, would be (E_{1} refers to capacitor (I) and E_{2} to capacitor (II)):
![](https://imagex.cdn.examgoal.net/3rsa0w2w9jx3f3c54/13d20d9d-d6fa-46e6-b7f3-69d3832452f7/8ddf7b80-92aa-11e9-86c1-73f7f991b766/file-3rsa0w2w9jx3f3c55.png)

A. $${{{E_1}} \over {{E_2}}} = {{\left( {{K_1} + {K_2} + {K_3}} \right)\left( {{K_2}{K_3} + {K_3}{K_1} + {K_1}{K_2}} \right)} \over {{K_1}{K_2}{K_3}}}$$
B. $${{{E_1}} \over {{E_2}}} = {{{K_1}{K_2}{K_3}} \over {\left( {{K_1} + {K_2} + {K_3}} \right)\left( {{K_2}{K_3} + {K_3}{K_1} + {K_1}{K_2}} \right)}}$$
C. $${{{E_1}} \over {{E_2}}} = {{\left( {{K_1} + {K_2} + {K_3}} \right)\left( {{K_2}{K_3} + {K_3}{K_1} + {K_1}{K_2}} \right)} \over {9{K_1}{K_2}{K_3}}}$$
D. $${{{E_1}} \over {{E_2}}} = {{9{K_1}{K_2}{K_3}} \over {\left( {{K_1} + {K_2} + {K_3}} \right)\left( {{K_2}{K_3} + {K_3}{K_1} + {K_1}{K_2}} \right)}}$$

**Answer:** D

<details><summary>Solution</summary>

$${1 \over {{C_1}}} = {d \over {3A{\varepsilon _0}}}\left( {{1 \over {{K_1}}} + {1 \over {{K_2}}} + {1 \over {{K_3}}}} \right)$$

$${C_1} = {{3A{\varepsilon _0}\left( {{K_1}{K_2}{K_3}} \right)} \over {d\left( {{K_1}{K_2} + {K_2}{K_3} + {K_3}{K_1}} \right)}}$$

$${C_2} = {{A{\varepsilon _0}} \over {3d}}\left( {{K_1} + {K_2} + {K_3}} \right)$$

$${{{E_1}} \over {{E_2}}} = {{{C_1}} \over {{C_2}}} = {{3{K_1}{K_2}{K_3}} \over {\left( {{K_1}{K_2} + {K_2}{K_3} + {K_3}{K_1}} \right)}} \times {3 \over {\left( {{K_1} + {K_2} + {K_3}} \right)}}$$

$$ \Rightarrow {{{E_1}} \over {{E_2}}} = {{9{K_1}{K_2}{K_3}} \over {\left( {{K_1} + {K_2} + {K_3}} \right)\left( {{K_1}{K_2} + {K_2}{K_3} + {K_3}{K_1}} \right)}}$$

</details>

---

### Q135. (JEE MAIN 2019 · medium)

A simple pendulum of length L is placed between the plates of a parallel plate capacitor having electric field
E, as shown in figure. Its bob has mass m and charge q. The time period of the pendulum is given by : 
![](https://imagex.cdn.examgoal.net/3rsa0w2w9jwzlf4d4/90c70e9d-6701-43ce-9f65-b40216539568/29c07580-9090-11e9-86c1-73f7f991b766/file-3rsa0w2w9jwzlf4d5.png)

A. $$2\pi \sqrt {{L \over {\sqrt {{g^2} - {{{q^2}{E^2}} \over {{m^2}}}} }}} $$
B. $$2\pi \sqrt {{L \over {\left( {g + {{qE} \over m}} \right)}}} $$
C. $$2\pi \sqrt {{L \over {\sqrt {{g^2} + {{{q^2}{E^2}} \over {{m^2}}}} }}} $$
D. $$2\pi \sqrt {{L \over {\left( {g - {{qE} \over m}} \right)}}} $$

**Answer:** C

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/7kejek19v5avr/887efb11-2696-4fa1-b9a2-74b1ecf07748/e7ff1670-e566-11e9-a7bc-b7b08ce8d541/file-7kejek19v5avs-308w.jpg)
$$t = 2\pi \sqrt {{L \over {{g_{eff}}}}} $$

$$ \Rightarrow {g_{eff}} = \sqrt {{g^2} + {{\left( {{{gE} \over m}} \right)}^2}} $$

$$ \Rightarrow t = 2\pi \sqrt {{L \over {\sqrt {{g^2} + {{\left( {{{qE} \over m}} \right)}^2}} }}} $$

</details>

---

### Q136. (JEE MAIN 2019 · medium)

Figure shows charge (q) versus voltage (V)
graph for series and parallel combination of two
given capacitors. The capacitances are :
![](https://imagex.cdn.examgoal.net/7kejek18ko40y/9333f5d5-17a6-4412-aff6-9a3d26ab897f/26011420-e4b1-11e9-a7bc-b7b08ce8d541/file-7kejek18ko40z-365w.jpg)

A. 40 $$\mu $$F and 10 $$\mu $$F
B. 60 $$\mu $$F and 40 $$\mu $$F
C. 20 $$\mu $$F and 30 $$\mu $$F
D. 50 $$\mu $$F and 30 $$\mu $$F

**Answer:** A

<details><summary>Solution</summary>

As q = CV

Hence slope of graph will give capacitance. Slope will be more in parallel combination.
Hence capacitance in parallel should be 50 $$\mu $$F and in series combination must be 8 $$\mu $$F.
Only in option 40 $$\mu $$f and 10 $$\mu $$F.

C_{parallel} = 40 + 10 = 50 $$\mu $$F

C_{series} = $${{40 \times 10} \over {40 + 10}} = 8\mu F$$

</details>

---

### Q137. (JEE MAIN 2019 · medium)

The parallel combination of two air filled
parallel plate capacitors of capacitance C and
nC is connected to a battery of voltage, V. When
the capacitors are fully charged, the battery is
removed and after that a dielectric material of
dielectric constant K is placed between the two
plates of the first capacitor. The new potential
difference of the combined system is :-

A. V
B. $${V \over {K + n}}$$
C. $${{(n+1)V} \over {K + n}}$$
D. $${{nV} \over {K + n}}$$

**Answer:** C

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/7kejek18comym/43d1984d-ec63-4b0f-a241-c6e6bce7d0ab/eb9915e0-e491-11e9-a7bc-b7b08ce8d541/file-7kejek18comyn-301w.jpg)
Initially Q = CV(1 + n)

$$ \therefore $$ C_{eq} = (K + n)C

$$ \therefore $$ $$V = {{CV\left( {1 + n} \right)} \over {\left( {K + n} \right)C}} = {{V\left( {1 + n} \right)} \over {\left( {K + n} \right)}}$$

</details>

---

### Q138. (JEE MAIN 2019 · medium)

A capacitor with capacitance 5μF is charged to
5μC. If the plates are pulled apart to reduce the
capacitance to 2μF, how much work is done ?

A. 2.16 × 10^{–6} J
B. 2.55 × 10^{–6} J
C. 3.75 × 10^{–6} J
D. 6.25 × 10^{–6} J

**Answer:** C

<details><summary>Solution</summary>

Work done = $$\Delta $$U

= U_{f} – U_{i}

$$ = {{{q^2}} \over {2{C_r}}} - {{{q^2}} \over {2{C_i}}}$$

$$ = {{{{\left( {5 \times {{10}^{ - 6}}} \right)}^2}} \over 2}.\left( {{1 \over {2 \times {{10}^{ - 6}}}} - {1 \over {5 \times {{10}^{ - 6}}}}} \right)$$

$$ = {{15} \over 4} \times {10^{ - 6}} = 3.75{\rm{ }} \times {\rm{ }}{10^{-6}}{\rm{ }}J$$

</details>

---

### Q139. (JEE MAIN 2019 · medium)

Determine the charge on the capacitor in the
following circuit :
![](https://imagex.cdn.examgoal.net/1da9i2ynkdpi2824/8d2d2f98-5661-48e3-9899-f6c9d72dacfa/dea5afd0-db92-11ea-b796-4745b429ed6f/file-1da9i2ynkdpi2825-1400w.jpg)

A. 200μC
B. 2μC
C. 10μC
D. 60μC

**Answer:** A

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1da9i2ynkdpl17sp/e1feeb99-d190-42ec-a035-487ffe68d5de/7e05da90-db9e-11ea-b796-4745b429ed6f/file-1da9i2ynkdpl17sq-1400w.jpg)

 Assuming
potential x and y at the top junctions A and B respectively and zero potential
at lower junctions.

At the junction A applying KCL,

i_{1}
+ i_{2}
 + i_{3}
 = 0

$${{x - 72} \over 6} + {x \over 4} + {{x - y} \over 2} = 0$$

$$ \Rightarrow $$ $${{2x - 144 + 6x - 6y + 3x} \over {12}} = 0$$

$$ \Rightarrow $$ 11x - 6y = 144  ......(1)

At the junction B applying KCL,

i_{4} + i_{5} = 0

$${{y - x} \over 2} + {y \over {10}} = 0$$

$$ \Rightarrow $$ $${{5y - 5x + y} \over {10}}$$ = 0

$$ \Rightarrow $$ 6y = 5x ......(2)

Solving (1) and (2)

11x - 5x = 144

$$ \Rightarrow $$ x = 24 V

$$ \therefore $$ y = 20 V

The charge on the capacitor, q = CV

$$ \Rightarrow $$ q = 10$$\mu $$F × 20 = 200 $$\mu $$C

</details>

---

### Q140. (JEE MAIN 2019 · easy)

A parallel plate capacitor has 1μF capacitance.
One of its two plates is given +2μC charge and
the other plate, +4μC charge. The potential
difference developed across the capacitor is:-

A. 1V
B. 5V
C. 2V
D. 3V

**Answer:** A

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/7kejek109p6r1/e7fedf75-69da-4109-b27f-6484d49efe81/fa4d51d0-e01f-11e9-a7bc-b7b08ce8d541/file-7kejek109p6r2-314w.jpg)
Charges at inner plates are 1 $$\mu $$C and –1 $$\mu $$C.

$$ \therefore $$ Potential difference across capacitor

= $${q \over c} = {{1\mu C} \over {1\mu F}} = {{1 \times {{10}^{ - 6}}C} \over {1 \times {{10}^{ - 6}}Farad}} = 1V$$

</details>

---

### Q141. (JEE MAIN 2019 · medium)

Voltage rating of a parallel plate capacitor is
500V. Its dielectric can withstand a maximum
electric field of 10^{6} V/m. The plate area is
10^{–4} m^{2}. What is the dielectric constant is the
capacitance is 15 pF?
(given $$\varepsilon $$_{0} = 8.86 × 10^{–12} C^{2}/Nm^{2})

A. 8.5
B. 4.5
C. 3.8
D. 6.2

**Answer:** A

<details><summary>Solution</summary>

A = 10^{–4} m^{2}

E_{max} = 10^{6} V/m

C = 15 $$\mu $$F

$$C = {{k{\varepsilon _0}A} \over d};{{Cd} \over {{\varepsilon _0}A}} = k$$

$$k = {{15 \times {{10}^{ - 12}} \times 500 \times {{10}^{ - 6}}} \over {8.86 \times {{10}^{ - 12}} \times {{10}^4}}}$$

= $${{15 \times 5} \over {8.86}} = 8.465$$

k $$ \approx $$ 8.5

</details>

---

### Q142. (JEE MAIN 2019 · easy)

The charge on a capacitor plate in a circuit, as a function of time, is shown in the figure :

![](https://imagex.cdn.examgoal.net/v8ckbzsYYH5eBmpPm/wSP2tcEk3njSzyRB8SKnyXvZ0ECH1/kVFG6h4Qk5fj5JA6f3mPBr/image.png)

When is the value of current at t = 4 s ?

A. zero
B. 1.5  $$\mu $$A
C. 2 $$\mu $$A
D. 3 $$\mu $$A

**Answer:** A

<details><summary>Solution</summary>

As we know, Current, $$I = {{dq} \over {dt}}$$

= Slope of q versus t graph

= Zero at t = 4s; (as graph is a line parallel to time axis at t = 4s)

</details>

---

### Q143. (JEE MAIN 2019 · medium)

In the circuit shown, find C if the effective capacitance of the whole circuit is to be 0.5 $$\mu $$F. All values in the circuit are in $$\mu $$F.

![](https://imagex.cdn.examgoal.net/6rdAyhSsUY4nqh4Hr/aG2x7DAoDpRvv46qxJ64skV4p0HOG/V5iIYDqGw6gqqmO3ePGQi4/image.png)

A. $${6 \over 5}\mu F$$
B. $${7 \over 11}\mu F$$
C. 4$$\mu $$F
D. $${7 \over 10}\mu F$$

**Answer:** B

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/trCO5n1eMEvQRGf1u/YRD1txXfsGZV7vhLQs3JoWcS6gVgM/BIRIKGDtMJMyqUyc2HiYrj/image.png)

From equs.

$${{{{7C} \over 3}} \over {{7 \over 3} + C}} = {1 \over 2}$$

$$ \Rightarrow $$  14 C $$=$$ 7 + 3 C

$$ \Rightarrow $$  C $$=$$ $${7 \over {11}}$$

</details>

---

### Q144. (JEE MAIN 2019 · easy)

A parallel plate capacitor with plates of area 1 m^{2} each, are at a separation of 0.1 m. If the electric field between the plates is 100 N/C, the magnitude of charge on each plate is : 

(Take $$\varepsilon $$_{0} = 8.85 $$ \times $$ 10^{$$-$$12} $${{{C^2}} \over {N - {m^2}}}$$)

A. 9.85 $$ \times $$ 10^{–10} C
B. 8.85 $$ \times $$ 10^{–10} C
C. 6.85 $$ \times $$ 10^{–10} C
D. 7.85 × 10^{–10} C

**Answer:** B

<details><summary>Solution</summary>

$$E = {\sigma  \over {{ \in _0}}} = {Q \over {A\,{ \in _0}}}$$

Q = AE$$ \in $$_{0}

Q = (1) (100) (8.85 $$ \times $$ 10^{$$-$$12})

Q = 8.85 $$ \times $$ 10^{$$-$$10}C

</details>

---

### Q145. (JEE MAIN 2019 · medium)

In the figure shown, after the switch 'S' is turned from position 'A' to position 'B', the energy dissipated in the circuit in terms of capacitance 'C' and total charge 'Q' is : 

![](https://imagex.cdn.examgoal.net/vnww7VDht40I7wh5x/fkAjNc8NXJwAcIqLgoufLEhOdM1SQ/huB2wqxLgSNbpJbzhtGrsc/image.png)

A. $${1 \over 8}{{{Q^2}} \over C}$$
B. $${5 \over 8}{{{Q^2}} \over C}$$
C. $${3 \over 4}{{{Q^2}} \over C}$$
D. $${3 \over 8}{{{Q^2}} \over C}$$

**Answer:** D

<details><summary>Solution</summary>

V_{i} = $${1 \over 2}$$CE^{2}

V_{f} = $${{{{\left( {CE} \right)}^2}} \over {2 \times 4c}}$$ = $${1 \over 2}{{C{E^2}} \over 4}$$

$$\Delta $$E = $${1 \over 2}$$CE^{2} $$ \times $$ $${3 \over 4}$$ = $${3 \over 8}$$ CE^{2}

</details>

---

### Q146. (JEE MAIN 2019 · medium)

Seven capacitors, each of capacitance 2 $$\mu $$F, are to be connected in a configuration to obtain an effective capacitance of $$\left( {{6 \over {13}}} \right)\mu F.$$ Which of the combinations, shown in figures below, will achieve the desired value

A. ![](https://imagex.cdn.examgoal.net/GD0Onu1Al8XP0JM9U/uN3yLux6C7VEgse3vXLNuujzKShrV/yWG4Bd1Gl1Zar594GGyt4w/image.png)
B. ![](https://imagex.cdn.examgoal.net/npBojEZ3f01DFcOdq/b09MMrZOheuLZ1pcjXwRfpD1QSX5Z/jyvyH46jeZaKMtCc1pM7NT/image.png)
C. ![](https://imagex.cdn.examgoal.net/JKaPYoEm0ImBc0rQk/DALYIXhafD3Km5JDwXkaf0gTvoJ7G/T7FBvlCwsHBlrH7Yizyw89/image.png)
D. ![](https://imagex.cdn.examgoal.net/EZYhf5NfZ1OSNqEfQ/S5vHQXBiEH8V1qrZ5snf7FBHftBWW/atcYlfnDjUwkUpErnF8Wce/image.png)

**Answer:** A

<details><summary>Solution</summary>

C_{eq} = $${6 \over {13}}$$$$\mu $$F

Therefore three capacitors most be in parallel to get 6 in 

$${1 \over {{C_{eq}}}} = {1 \over {3C}} + {1 \over C} + {1 \over C} + {1 \over C} + {1 \over C}$$

C_{eq} = $${{3C} \over {13}}$$ = $${6 \over {13}}$$$$\mu $$F

![](https://imagex.cdn.examgoal.net/wHEeIRRKgoijWaAaE/raSpwljDjogxoCEWX0Ti0XG4ERk8q/YA6q3cHcR20xg1La1Yewu9/image.png)

</details>

---

### Q147. (JEE MAIN 2019 · medium)

In the figure shown below, the charge on the left plate of the 10$$\mu $$F capacitor is –30$$\mu $$C. The charge on the right plate of the 6 $$\mu $$F capacitor is :

![](https://imagex.cdn.examgoal.net/5o6oX6p3y4FrQFPpt/m8miKTvr0mPC9zFSIaqlLuWrwrupl/sTJGsLIQ5yg8BPSKbNTCpV/image.png)

A. + 12 $$\mu $$C
B. + 18 $$\mu $$C
C. $$-$$ 18 $$\mu $$C
D. $$-$$ 12 $$\mu $$C

**Answer:** B

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/QCpdjROfprKrX56Xd/vGd3Jk2MWhNkPszjIESZJ7TXkg6nV/Y0phD0DDrI8PCeHIzNeo7L/image.png)

6$$\mu $$F & 4$$\mu $$F are in parallel & total charge on this combination is 30 $$\mu $$C

$$ \therefore $$  Charge on 6$$\mu $$F capacitor = $${6 \over {6 + 4}} \times 30$$

= 18 $$\mu $$C

Since charge is asked on right plate therefore is +18$$\mu $$C

</details>

---

### Q148. (JEE MAIN 2019 · medium)

A parallel plate capacitor having capacitance 12 pF is charged by a battery to a potential difference of 10 V between its plates. The charging battery is now disconnected and a porcelain slab of dielectric constant 6.5 is slipped between the plates. The work done by the capacitor on the slab is :

A. 508 pJ
B. 692 pJ
C. 560 pJ
D. 600 pJ

**Answer:** A

<details><summary>Solution</summary>

Initial energy of capacitor

U_{i} = $${1 \over 2}$$ $${{{v^2}} \over c}$$

=  $${1 \over 2}$$ $$ \times $$ $${{120 \times 120} \over {12}}$$ = 600 J

Since battery is disconnected so charge remain same. 

Final energy of capacitor

U_{f} = $${1 \over 2}{{{v^2}} \over c}$$

=  $${1 \over 2} \times {{120 \times 120} \over {12 \times 6.5}}$$ = 92

W + U_{f} = U_{i}

W = 508 J

</details>

---

### Q149. (JEE MAIN 2019 · medium)

A parallel plate capacitor is of area 6 cm^{2}
 and a separation 3 mm. The gap is filled with three dielectric
materials of equal thickness (see figure) with dielectric constants K_{1} = 10, K_{2} = 12 and K_{3} = 14. The dielectric constant of a material which when fully inserted in above capacitor, gives same capacitance would be -

![](https://imagex.cdn.examgoal.net/UE2YVP3sAFASWtvUr/SinJadD9jfybAoMHq89eJZWlzJ7hf/uojGYzfxO5tdmK1r5lAj70/image.png)

A. 12
B. 36
C. 14
D. 4

**Answer:** A

<details><summary>Solution</summary>

Let dielectric constant of material used be K. 

$$ \therefore $$  $${{10{ \in _0}\,A/3} \over d} + {{12{ \in _0}\,A/3} \over d} + {{14{ \in _0}\,A/3} \over d} = {{K{ \in _0}A} \over d}$$

$$ \Rightarrow $$    K $$=$$ 12

</details>

---

### Q150. (JEE MAIN 2019 · medium)

A parallel plate capacitor with square plates is filled with four dielecytrics of dielectrics constants K_{1}, K_{2}, K_{3}, K_{4} arranged as shown in the figure. The effective dielectric constant K will be : 

![](https://app-content.cdn.examgoal.net/image/1l8p77ao2/4c06eef8-b9d0-4709-8f90-8eca5e513047/1c089a20-4123-11ed-8a36-9f4a474c8481/file-1l8p77ao3.png)

A. $$K = {{{K_1}{K_2}} \over {{K_1} + {K_2}}} + {{{K_3}{K_4}} \over {{K_3} + {K_4}}}$$
B. $$K = {{\left( {{K_1} + {K_2}} \right)\left( {{K_3} + {K_4}} \right)} \over {2\left( {{K_1} + {K_2} + {K_3} + {K_4}} \right)}}$$
C. $$K = {{\left( {{K_1} + {K_2}} \right)\left( {{K_3} + {K_4}} \right)} \over {{K_1} + {K_2} + {K_3} + {K_4}}}$$
D. $$K = {{\left( {{K_1} + {K_4}} \right)\left( {{K_2} + {K_3}} \right)} \over {2\left( {{K_1} + {K_2} + {K_3} + {K_4}} \right)}}$$

**Answer:** A

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l8p783x6/9aaa2160-762b-467b-9b6f-77cb2867b5bd/32a183a0-4123-11ed-8a36-9f4a474c8481/file-1l8p783x7.png)

Here,  $${C_1} = {{{K_1}{\varepsilon _0}.L.{L \over 2}} \over {{d \over 2}}} = {{{K_1}{\varepsilon _0}{L^2}} \over d}$$

$${C_2}{{{K_2}{\varepsilon _0}.L.{L \over 2}} \over {{d \over 2}}} = {{{K_2}{\varepsilon _0}{L^2}} \over d}$$

$${C_3} = {{{K_3}{\varepsilon _0}{L^2}} \over d}$$

$${C_4} = {{{K_4}{\varepsilon _0}{L^2}} \over d}$$

Here  C_{1}  C_{2}  are in series and C_{3}, C_{4} are in series.

Equivalent capacitance point A and B is, 

C_{eq} $$=$$ $${{{C_1}{C_2}} \over {{C_1} + {C_2}}} + {{{C_3}{C_4}} \over {{C_3} + {C_4}}}$$

$$ = {C_{12}} + {C_{34}}$$

$${C_{12}}\,\, = \,\,{{{{{K_1}{\varepsilon _0}{L^2}} \over d} \times {{{K_2}{\varepsilon _0}{L^2}} \over d}} \over {{{{K_1}{\varepsilon _0}{L^2}} \over d} + {{{K_2}{\varepsilon _0}{L^2}} \over d}}}$$

$$ = \,\,{{{K_1}{K_2}} \over {{K_1} + {K_2}}} \times {{{\varepsilon _0}{L^2}} \over d}$$

Similarly,

$${C_{34}} = \,\,{{{K_3}{K_4}} \over {{K_3} + {K_4}}} \times {{{\varepsilon _0}{L^2}} \over d}$$

$$ \therefore $$  C_{eq}  $$=$$  $$\left[ {{{{K_1}{K_2}} \over {{K_1} + {K_2}}} + {{{K_3}{K_4}} \over {{K_3} + {K_4}}}} \right]{{{\varepsilon _0}{L^2}} \over d}$$

$$ \Rightarrow $$  $${{K{\varepsilon _0}{L^2}} \over d}$$  $$ = \left[ {{{{K_1}{K_2}} \over {{K_1} + {K_2}}} + {{{K_3}{K_4}} \over {{K_3} + {K_4}}}} \right]{{{\varepsilon _0}{L^2}} \over d}$$

$$ \Rightarrow $$  $$K = {{{K_1}{K_2}} \over {{K_1} + {K_2}}} + {{{K_3}{K_4}} \over {{K_3} + {K_4}}}$$

</details>

---

### Q151. (JEE MAIN 2019 · hard)

A parallel plate capacitor is made of two square plates of side 'a', separated by a distance d (d < < a). The lower triangular portion is filled with a dielectric of dielectric constant K, as shown in the figure. Capacitance of this capacitor is : 

![](https://app-content.cdn.examgoal.net/image/1l8mgk61e/4f271d73-0ccd-4308-b785-dcff7a32f2eb/5a30b720-3fa1-11ed-835d-8b6c97a43374/file-1l8mgk61f.png)

A. $${{K{ \in _0}{a^2}} \over {2d(K + 1)}}$$
B. $${{K{ \in _0}{a^2}} \over {d(K - 1)}}\ln K$$
C. $${{K{ \in _0}{a^2}} \over d}\ln K$$
D. $${1 \over 2}{{K{ \in _0}{a^2}} \over d}$$

**Answer:** B

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/HdwciqA6Di2yk12pQ/yXMMCwdSxmOnt2Gnn1fj7gqrFXRlt/d7EtLhsTAkQsyICuJ18lVU/image.png)

![](https://imagex.cdn.examgoal.net/1Ghw5gUeOI6uLIUjL/JSmsbFiAKS29dxxe5ahNhU604yqrf/Qx22vvWkTmXnywj8ed91t2/image.png)

Let  the capacitance of the  upper  part of the strip of length dx is dC_{1} and lower part of the strip is dC_{2}

$$ \therefore $$   dC_{1} = $${{{\varepsilon _0}\,adx} \over {d - y}}$$

and dC_{2} = $${{K{\varepsilon _0}\,adx} \over y}$$

Here dC_{1} and dC_{2} are in series.

So, equivalent capacitance, 

$${1 \over {dC}}$$  =  $${1 \over {d{C_1}}} + {1 \over {d{C_2}}}$$

$$ \Rightarrow $$    $${1 \over {dC}}$$  =  $${{d - y} \over {{\varepsilon _0}a\,dx}} + {y \over {{\varepsilon _0}K\,adx}}$$

$$ \Rightarrow $$   $${1 \over {dC}}$$  =  $${1 \over {{\varepsilon _0}\,adx}}$$ ( d $$-$$ y + $${y \over K}$$)

$$ \Rightarrow $$   dC = $${{{\varepsilon _0}\,adx} \over {\left( {d - y} \right) + {y \over K}}}$$

We can divide entire parallel plate capacitor into similar  part like the strip of length dx and all the strips will have common end  A  and B. So they are in parallel. 

So equivalent capacitance is the sum of all the strips capacitance.

$$ \therefore $$   $$\int {dC} $$ =  $$\int\limits_0^a {{{{\varepsilon _0}\,adx} \over {\left( {d - y} \right) + {y \over K}}}} $$

$$ \Rightarrow $$   C = $$\int\limits_0^a {{{{\varepsilon _0}\,a\,dx} \over {\left( {d - y} \right) + {y \over K}}}} $$

From above diagram you can find this $$ \to $$

![](https://imagex.cdn.examgoal.net/8u6pZlPpXvSLNTPtN/luxCAZbcuQlM9lkQ9by6l5r9HB2Mq/u3J2o5bjNBaPTpq1nVdi7Q/image.png)

tan$$\theta $$  =  $${y \over x}$$

Also tan$$\theta $$  =  $${d \over a}$$

$$ \therefore $$   $${y \over x}$$  =  $${d \over a}$$

$$ \Rightarrow $$   y  =  $${d \over a}$$ x

By putting this value of y in the integration we get, 

C  =  $$\int\limits_0^a {{{{\varepsilon _0}\,a\,dx} \over {d - {d \over a}x + {d \over {Ka}}x}}} $$

=  $$\int\limits_0^a {{{{\varepsilon _0}\,a\,dx} \over {d + \left( {{1 \over K} - 1} \right){d \over a}x}}} $$

=  $$\int\limits_0^a {{{{\varepsilon _0}\,{a^2}\,dx} \over {da + \left( {{{1 - K} \over K}} \right)xd}}} $$

=  $$\int\limits_0^a {{{K{\varepsilon _0}\,{a^2}\,dx} \over {Kda + \left( {1 - K} \right)xd}}} $$

=  $${{K{\varepsilon _0}{a^2}} \over {d\left( {1 - k} \right)}}\left[ {\ln \left( {\left( {1 - K} \right)x + Ka} \right)} \right]_0^a$$

=  $${{K{\varepsilon _0}{a^2}} \over {d\left( {1 - k} \right)}}\left[ {\ln \left( a \right) - \ln \left( {Ka} \right)} \right]$$

=  $${{K{\varepsilon _0}\,{a^2}} \over {d\left( {1 - k} \right)}}\ln \left( {{a \over {Ka}}} \right)$$

=  $${{K{\varepsilon _0}\,{a^2}} \over {d\left( {1 - k} \right)}}\ln \left( {{1 \over K}} \right)$$

=  $${{K{\varepsilon _0}\,{a^2}} \over {d\left( {1 - k} \right)}}\ln \left( K \right)$$

</details>

---

### Q152. (JEE ADVANCED 2019 · medium)

A parallel plate capacitor of capacitance C has spacing d between two plates having area A. The region between the plates is filled with N dielectric layers, parallel to its plates, each with thickness, $$\delta  = {d \over N}$$. The dielectric constant of the m^{th} layer is $${K_m} = K\left( {1 + {m \over N}} \right)$$. For a very large N(>10^{3}), the capacitance C is $$\alpha \left( {{{K{\varepsilon _0}A} \over {d\ln 2}}} \right)$$

The value of $$\alpha $$ will be ..................

[$$ \in $$_{0} is the permittivity of free space.]


**Answer:** 1

<details><summary>Solution</summary>

Parallel plate capacitor,

$${x \over m} = {d \over N}$$

$$d\left( {{1 \over C}} \right) = {{dx} \over {{K_m}{\varepsilon _0}A}} = {{dx} \over {K{\varepsilon _0}A\left( {1 + {m \over N}} \right)}} = {{dx} \over {K{\varepsilon _0}A\left( {1 + {x \over d}} \right)}}$$

Integration on both sides, we get

$${1 \over {{C_{eq}}}} = \int {d\left( {{1 \over C}} \right) = \int_0^D {{{d\,dx} \over {K{\varepsilon _0}A(d + x)}}} } $$

$${1 \over {{C_{eq}}}} = \int {{d \over {K{\varepsilon _0}A}}\ln 2}  \Rightarrow {C_{eq}} = {{K{\varepsilon _0}A} \over {d\,\ln 2}}$$

Therefore, $$\alpha $$ = 1.

</details>

---

### Q153. (JEE MAIN 2018 · medium)

In the following circuit,  the switch S is closed at t = 0. The charge on the capacitor C_{1} as a function of time will be given by $$\left( {{C_{eq}} = {{{C_1}{C_2}} \over {{C_1} + {C_2}}}} \right)$$ 

![](https://app-content.cdn.examgoal.net/image/1l8g3fvur/5cac09d0-17a2-49f4-9e34-1b454eb23291/5882fc40-3c21-11ed-8acd-3bfc6080b9d7/file-1l8g3fvus.png)

A. $${C_1}E\left[ {1 - \exp \left( { - tR/{C_1}} \right)} \right]$$
B. $${C_2}E\left[ {1 - \exp \left( { - t/R{C_2}} \right)} \right]$$
C. $${C_{eq}}E\left[ {1 - \exp \left( { - t/R{C_{eq}}} \right)} \right]$$
D. $${C_{eq}}E\,\,\exp \left( { - t/R{C_{eq}}} \right)$$

**Answer:** C

<details><summary>Solution</summary>

Charge on capacitor at time t, 

q = q_{0} [ 1 $$-$$ e^{$$-$$t/RC_{eq}}]

= C_{eq} E [ 1 $$-$$ e^{$$-$$t/RC_{eq}}]

[ as $$\,\,\,\,\,\,$$ q_{0} = C_{eq} E]

this charge q will be on both capacitor C_{1} and C_{2}, as both are in series.

</details>

---

### Q154. (JEE MAIN 2018 · easy)

A parallel plate capacitor of capacitance 90 pF is connected to a battery of emf 20 V. If a dielectric material
of dielectric constant K = 5/3 is inserted between the plates, the magnitude of the induced charge will be :

A. 0.9 n C
B. 1.2 n C
C. 0.3 n C
D. 2.4 n C

**Answer:** B

<details><summary>Solution</summary>

Charge on Capacitor initially, 

Q_{i} = CV

After inserting dielectric of dielectric constant = K,

new capacitance, Q_{f} = (KC) $$ \vee $$

$$\therefore\,\,\,$$ Induced charges on dielectric 

= Q_{f} $$-$$ Q_{i}

= KCV $$-$$ CV

= (K $$-$$ ) CV

= $$\left( {{5 \over 3} - 1} \right)$$ $$ \times $$ 90 $$ \times $$ 10^{$$-$$12} $$ \times $$ 20

= 1.2 $$ \times $$ 10^{$$-$$9} C

= 1.2 nC

</details>

---

### Q155. (JEE MAIN 2018 · medium)

A parallel plate capacitor with area 200 cm^{2} and separation between the plates 1.5 cm,  is connected across a battery of emf V. If the force of attraction between the plates is $$25 \times {10^{ - 6}}N,$$ the value of V is approximately : $$\left( {{ \in _o} = 8.85 \times {{10}^{ - 12}}{{{C^2}} \over {N.{m^2}}}} \right)$$

A. 250 V
B. 100 V
C. 300 V
D. 150 V

**Answer:** A

<details><summary>Solution</summary>

Given area of Parallel plate capacitor, A = 200 cm^{2}

Separation between the plates, d = 1.5 cm

Force of attraction between the plates, F = 25 × 10^{–6} N

F = QE

$$ \Rightarrow $$ F = $${{{Q^2}} \over {2A{ \in _0}}}$$

[ As E due to parallel plate = $${\sigma  \over {2{ \in _0}}} = {Q \over {2A{ \in _0}}}$$]

Also we know, Q = CV = $${{{ \in _0}AV} \over d}$$

$$ \therefore $$ F = $${{{{\left( {{ \in _0}AV} \right)}^2}} \over {{d^2} \times 2A{ \in _0}}}$$

$$ \Rightarrow $$ V = d$$\sqrt {{{2F} \over {{ \in _0}A}}} $$

$$ \Rightarrow $$ V = $$1.5 \times {10^{ - 2}}\sqrt {{{2 \times 25 \times {{10}^{ - 6}}} \over {8.85 \times {{10}^{ - 12}} \times 2 \times {{10}^{ - 2}}}}} $$

= $$1.5 \times {10^{ - 2}}\sqrt {{{25} \over {8.85}}} $$ = 250 V

</details>

---

### Q156. (JEE MAIN 2018 · medium)

A capacitor C_{1} = 1.0 $$\mu $$F is charged up to a voltage V = 60 V by connecting it to battery B through switch (1). Now C_{1} is disconnected from battery and connected to a circuit consisting of two uncharged capacitors $${C_2} = 3.0\mu F$$ and C_{3} = 6.0 $$\mu $$F through switch (2), as shown in the figure. The sum of final charges on C_{2} and C_{3} is : 

![](https://app-content.cdn.examgoal.net/image/1l7wzkitg/81b9dba5-f89f-43e1-aba4-24b868f75d11/50a19040-319f-11ed-b3ea-45214d807530/file-1l7wzkith.png)

A. 40 $$\mu $$C
B. 36 $$\mu $$C
C. 20 $$\mu $$C
D. 54 $$\mu $$C

**Answer:** A

<details><summary>Solution</summary>

Given : C_{1} = 1.0 $$\mu$$F; C_{2} = 3.0 $$\mu$$F; C_{3} = 6.0 $$\mu$$F

![](https://app-content.cdn.examgoal.net/image/1l32mogyk/82aecc69-5618-41fb-adb1-736104bc25e8/86c161c0-d1bc-11ec-9218-efb2cf12c71b/file-1l32mogyl.png)

Capacitance C_{2} and C_{3} are in series, their equivalent capacitance is

$${1 \over C} = {1 \over {{C_2}}} + {1 \over {{C_3}}} \Rightarrow {1 \over C} = {{{C_2} + {C_3}} \over {{C_2}{C_3}}}$$

$$ \Rightarrow C = {{{C_2}{C_3}} \over {{C_2} + {C_3}}} = {{3.0\mu F \times 6.0\mu F} \over {3.0\mu F + 6.0\mu F}} = 2\mu F$$

Charge on C_{1} when battery is connected to switch (1) is

$$ = {C_1} \times 60$$ ..... (1)

Charge when battery is connected to switch (2) is

$$ = ({C_1} + C)V'$$ ...... (2)

Equating Eq. (1) and (2), we get

$$({C_1} + C)V' = 60{C_1} \Rightarrow V' = {{60{C_1}} \over {{C_1} + C}}$$

$$ \Rightarrow V' = {{60 \times 1\mu F} \over {1\mu F + 2\mu F}} = {{60 \times 1\mu F} \over {3\mu F}} = 20\,V$$

Final charge on C_{2} and C_{3} is $$Q = CV' = 2\mu F \times 20 = 40\mu C$$

Therefore, $$Q = 40\mu C$$

</details>

---

### Q157. (JEE MAIN 2018 · medium)

The equivalent capacitance between $$A$$ and $$B$$ in the circuit given below, is :

![](https://app-content.cdn.examgoal.net/image/1l7u746uy/449138c6-feab-4f9e-aa46-8197f7c4ca3d/798868b0-3016-11ed-ab58-4f43f7f8c851/file-1l7u746uz.png)

A. $$2.4\,\mu F$$
B. $$4.9\,\mu F$$
C. $$3.6\,\mu F$$
D. $$5.4\,\mu F$$

**Answer:** A

<details><summary>Solution</summary>

Given circuit : 

![](https://app-content.cdn.examgoal.net/image/1l7u75irn/aeaa95d6-f29d-43c2-a485-43ad48018010/9e8a4930-3016-11ed-ab58-4f43f7f8c851/file-1l7u75iro.png)

Simplified circuit. 

![](https://app-content.cdn.examgoal.net/image/1l7u763fl/1f7bc175-781f-4bbb-a7e8-3ded0715dcb5/ae80e510-3016-11ed-ab58-4f43f7f8c851/file-1l7u763fm.png)
The equivalent capacitance between C and D = 2 + 5 + 5 = 12 $$\mu $$F

Equivalent capacitance between E and B  = 4 + 2 = 6 $$\mu $$F

Now equivalent capacitance between A and B

$${1 \over {{C_{eq}}}}$$ = $${1 \over 6}$$ + $${1 \over 12}$$ + $${1 \over 6}$$ = $${5 \over 12}$$

$$ \Rightarrow $$$$\,\,\,\,$$ C_{eq} = $${12 \over 5}$$ = 2.4 $$\mu $$F

**Note :**

(1) When capacitors C_{1}, C_{2}, . . . .C_{n} are in parallel then equivalent capacitance 

 C_{eq} = C_{1} + C_{2} + . . . . + C_{n}

(2) When capacitor C_{1},  C_{2} . . . . . . C_{n} are in series the equivalent capacitance 

$${1 \over {{C_{eq}}}}$$ = $${1 \over {{C_1}}}$$ + $${1 \over {{C_2}}}$$ + . . . . . + $${1 \over {{C_n}}}$$

</details>

---

### Q158. (JEE ADVANCED 2018 · medium)

Three identical capacitors $${C_1},{C_2}$$ and $${C_3}$$ have a capacitance of $$1.0\,\mu F$$ each and they are unchanged initially. They are connected in a circuit as shown in the figure and $${C_1}$$ is then filled completely with a dielectric  material of relative permittivity $${\varepsilon _r}.$$ The cell electromotive force $$\left( {emf} \right)\,\,{V_0} = 8V.$$ First the switch $${S_1}$$ is closed while the switch $${S_2}$$ is kept open. When the capacitor $${C_3}$$ is fully charged, $${S_1}$$ is opened and $${S_2}$$ is closed simultaneously. When all the capacitors reach equilibrium, the charge on $${C_3}$$ is found to be $$5\,\mu C.$$ The value of $${\varepsilon _r} = $$ _________________. 

![](https://imagex.cdn.examgoal.net/RCMHD6v2sBQ4MmOGj/AjFHl0IFT161RpIcGXickMlCYwEnh/UDU9JEpk9yAbn7wygeAL2u/image.png)


**Answer:** 1.50

<details><summary>Solution</summary>

Given C_{1} = C_{2} = C_{3} = 1.0 $$\mu$$F and V_{0} = 8 V

When S_{1} is close and S_{2} is open. Charge on C_{3} is 8 $$\mu$$C.

The circuit is

 ![](https://app-content.cdn.examgoal.net/image/1kyg1c3z9/add13602-66c6-49b5-aa63-50690880af54/f380e550-761e-11ec-a1f6-57d2ed8f39f2/file-1kyg1c3za.png) 

When S_{1} is open and S_{2} is close. Charge on C_{3} is 5 $$\mu$$C. Therefore, charge on C_{1} and C_{2} will be 3 $$\mu$$C.

 ![](https://app-content.cdn.examgoal.net/image/1kyg1e05h/ece29ad0-b1a1-4e64-a2cd-e06c04b4254d/282a5750-761f-11ec-860d-b35b50d4eea2/file-1kyg1e05i.png) 

The potential difference across C_{3} is equal to the potential difference across C_{1} and C_{2} together i.e.,

$${{{q_1}} \over {C{'_1}}} + {{{q_2}} \over {{C_2}}} = {{{q_3}} \over {{C_3}}}$$,

$${{3\mu C} \over {{ \in _r}(1\mu F)}} + {{3\mu C} \over {1\mu F}} = {{5\mu C} \over {1\mu F}}$$.

Solve to get $${ \in _r} = 1.5$$.

</details>

---

### Q159. (JEE MAIN 2017 · medium)

A combination of parallel plate capacitors is maintained at a certain potential difference.

![](https://imagex.cdn.examgoal.net/pdlEHfyEq9sumSkMu/cUji8qdjVAjWf9m4yp0NSd3p9WCx3/KnfSVe0XOCjjcmjheDt3LC/image.png) 

When a 3 mm thick slab is introduced between all the plates, in order to maintain the same potential difference, the distance between the plates is increased by 2.4 mm. Find the dielectric constant of the slab.

A. 3
B. 4
C. 5
D. 6

**Answer:** C

<details><summary>Solution</summary>

Before introducing the slab between the plates of all three capacitors, we have

$${C_1} = {{{\varepsilon _0}A} \over 3}$$

After introducing the slab between the plates of all three capacitors, we have

$${C_1} = K{{{\varepsilon _0}A} \over 3} + {{{\varepsilon _0}A} \over {2.4}}$$

As the capacitors are in series, we get

$${{{\varepsilon _0}A} \over 3} = {{\left( {{{K{\varepsilon _0}A} \over 3}} \right)\,.\,\left( {{{{\varepsilon _0}A} \over {2.4}}} \right)} \over {\left( {{{K{\varepsilon _0}A} \over 3}} \right) + \left( {{{{\varepsilon _0}A} \over {2.4}}} \right)}}$$

Therefore, the dielectric constant of the slab is

$$ \Rightarrow 3K = 2.4K + 3$$

$$ \Rightarrow 0.6K = 3$$

$$ \Rightarrow K = {3 \over {0.6}} = {{30} \over 6} = 5$$

</details>

---

### Q160. (JEE MAIN 2017 · easy)

The energy stored in the electric field produced by a metal sphere is 4.5 J. If the sphere contains 4 $$\mu $$C charge, its radius will be :

[ Take : $${1 \over {4\,\pi { \in _0}}} = $$ 9 $$ \times $$ 10^{9}  N $$-$$ m^{2}/C^{2} ]

A. 20 mm
B. 32 mm
C. 28 mm
D. 16 mm

**Answer:** D

<details><summary>Solution</summary>

Energy of sphere = $${{{Q^2}} \over {2C}}$$

$$\therefore\,\,\,$$ $${{16 \times {{10}^{ - 12}}} \over {2C}}$$ = 4.5

$$ \Rightarrow $$$$\,\,\,$$ C = $${{16 \times {{10}^{ - 12}}} \over 9}$$

We know capacity of spherical conductor,  

C = 4$$\pi $$$$\varepsilon $$_{0}R

$$\therefore\,\,\,$$ 4$$\pi $$$$\varepsilon $$_{0}R = $${{16 \times {{10}^{ - 12}}} \over 9}$$

$$ \Rightarrow $$$$\,\,\,$$ R = $${1 \over {4\pi {\varepsilon _0}}} \times {{16 \times {{10}^{ - 12}}} \over 9}$$

= 9 $$ \times $$ 10^{9} $$ \times $$ $${{16 \times {{10}^{ - 12}}} \over 9}$$

= 16 mm

</details>

---

### Q161. (JEE MAIN 2017 · medium)

A capacitance of 2 $$\mu $$F is required in an electrical circuit across a potential difference of 1.0 kV. A large
number of 1 $$\mu $$F capacitors are available which can withstand a potential difference of not more than 300 V.
The minimum number of capacitors required to achieve this is:

A. 2
B. 16
C. 32
D. 24

**Answer:** C

<details><summary>Solution</summary>

To get a capacitance of 2 μF arrangement of capacitors of capacitance 1μF as shown in figure
8 capacitors of 1μF in parallel with four such branches in series i.e., 32 such capacitors are
required.
![](https://imagex.cdn.examgoal.net/7kejek2una04w/f9e9edc9-bead-4b70-80b0-8c0a4d3f80a1/ceb97300-04a0-11ea-a7bc-b7b08ce8d541/file-7kejek2una04x-500w.jpg)

$${1 \over {{C_{eq}}}} = {1 \over 8} + {1 \over 8} + {1 \over 8} + {1 \over 8}$$

$$ \Rightarrow $$ $${1 \over {{C_{eq}}}} = {1 \over 2}$$

$$ \Rightarrow $$ $${{C_{eq}} = 2}$$

</details>

---

### Q162. (JEE MAIN 2017 · medium)

In the given circuit diagram when the current reaches steady state in the
circuit, the charge on the capacitor of capacitance C will be: 

![](https://app-content.cdn.examgoal.net/image/1l7ymjnoq/4f607655-bc39-4101-bef3-3ee7e5275b9a/f33417b0-3285-11ed-8893-19b23ee4c66d/file-1l7ymjnor.png)

A. $$CE{{{r_1}} \over {({r_1} + r)}}$$
B. CE
C. $$CE{{{r_1}} \over {({r_2} + r)}}$$
D. $$CE{{{r_2}} \over {(r + {r_2})}}$$

**Answer:** D

<details><summary>Solution</summary>

In steady state, flow of current through capacitor will
be zero.

Current through the circuit,

i = $${E \over {r + {r_2}}}$$

Potential difference through capacitor

V_{c} = $${Q \over C}$$ = E - ir = E - $$\left( {{E \over {r + {r_2}}}} \right)r$$

$$ \therefore $$ Q = $$CE{{{r_2}} \over {(r + {r_2})}}$$

</details>

---

### Q163. (JEE ADVANCED 2017 · easy)

In Process 1, the energy stored in the capacitor E_{C} and heat dissipated across resistance E_{D} are related by

A. E_{C} = E_{D} ln2
B. E_{C} = E_{D}
C. E_{C} = 2E_{D}
D. E_{C} = $${1 \over 2}$$E_{D}

**Answer:** B

<details><summary>Solution</summary>

Energy supplied to the circuit is CV$$_0^2$$

Energy stored in capacitor, E_{C} = $${1\over 2}$$CV$$_0^2$$

Therefore, 

Energy dissipated E_{0} = Energy supplied $$-$$ Energy stored

= CV$$_0^2$$ $$-$$ $${1\over 2}$$CV$$_0^2$$ = $${1\over 2}$$CV$$_0^2$$

$$\Rightarrow$$ E_{C} = E_{D}

</details>

---

### Q164. (JEE ADVANCED 2017 · medium)

In Process 2, total energy dissipated across the resistance E_{D} is

A. $${E_D} = {1 \over 3}\left( {{1 \over 2}CV_0^2} \right)$$
B. $${E_D} = 3\left( {{1 \over 2}CV_0^2} \right)$$
C. $${E_D} = 3CV_0^2$$
D. $${E_D} = {1 \over 2}CV_0^2$$

**Answer:** A

<details><summary>Solution</summary>

Process 1 :

Voltage is set to V_{0}/3

Charge supplied = $${{C{V_0}} \over 3}$$

Energy supplied = $${{{V_0}} \over 3} \times {{C{V_0}} \over 3} = {{CV_0^2} \over 9}$$

Process 2 :

Voltage is raised to 2V_{0}/3

additional charge supplied = $${{2{V_0}C} \over 3} - {{{V_0}C} \over 3} = {{C{V_0}} \over 3}$$

Energy supplied = $${{2{V_0}} \over 3} \times {{C{V_0}} \over 3} = {{2CV_0^2} \over 9}$$

Process 3 :

Voltage is raised to V_{0}

additional charge supplied = $${V_0}C - {{2{V_0}C} \over 3} = {{C{V_0}} \over 3}$$

Energy supplied = $${V_0} \times {{C{V_0}} \over 3} = {{CV_0^2} \over 3}$$

Total energy supplied to circuit = $${{CV_0^2} \over 9} + {{2CV_0^2} \over 9} + {{CV_0^2} \over 3}$$

$$ = {6 \over 9}CV_0^2 = {2 \over 3}CV_0^2$$

Final energy stored in capacitor = $${1 \over 2}CV_0^2$$

Therefore,

Energy dissipated E_{D} = Energy supplied $$-$$ Energy stored

$$ = {2 \over 3}CV_0^2 - {1 \over 2}CV_0^2$$

$$ = {{4CV_0^2 - 3CV_0^2} \over 6} = {1 \over 6}CV_0^2$$

$$ = {1 \over 3}\left( {{1 \over 2}CV_0^2} \right)$$

</details>

---

### Q165. (JEE MAIN 2016 · medium)

Figure shows a network of capacitors where the numbers indicates capacitances in  micro Farad. The value of capacitance C if the equivalent capacitance between point A and B is to be 1 $$\mu $$F is :

![](https://app-content.cdn.examgoal.net/image/1l82xdngr/80f2d598-c1ab-47ad-a008-b8c0d38b9747/733224c0-34e3-11ed-b84c-a3c7c2456516/file-1l82xdngs.png)

A. $${{31} \over {23}}\,\mu F$$
B. $${{32} \over {23}}\,\mu F$$
C. $${{33} \over {23}}\,\mu F$$
D. $${{34} \over {23}}\,\mu F$$

**Answer:** B

<details><summary>Solution</summary>

Equivalent capacitance of 6 $$\mu $$F and 12 $$\mu $$F is = $${{6 \times 12} \over {12 + 6}}$$ = 4 $$\mu $$F

Equivalent capacitance of 4$$\mu $$F and 4$$\mu $$F

is = 4 + 4 = 8 $$\mu $$F

New circuit is $$ \to $$

![](https://app-content.cdn.examgoal.net/image/1l82xfh4a/b1661c63-7c2b-41ba-8f11-95bda776ecbf/a5e93ca0-34e3-11ed-b84c-a3c7c2456516/file-1l82xfh4b.png)

equivalent  capacitance of 1 $$\mu $$F and 8 $$\mu $$F is 

   = $${{1 \times 8} \over {8 + 1}}$$ = $${8 \over 9}$$ $$\mu $$F

Equivalent capacitance of 8 $$\mu $$F and 4 $$\mu $$F is 

   = $${{8 \times 4} \over {12}}$$ = $${8 \over 3}$$ $$\mu $$F

New circuit is $$ \to $$

![](https://app-content.cdn.examgoal.net/image/1l82xey26/db7af261-c6b5-42c6-8781-e362ceece3db/973050e0-34e3-11ed-b84c-a3c7c2456516/file-1l82xey27.png)

Equation capacitance of $${8 \over 9}$$ $$\mu $$F and $${8 \over 3}$$ $$\mu $$F is 

   = $${8 \over 9}$$ + $${8 \over 3}$$ = $${32 \over 9}$$ $$\mu $$F

$$ \therefore $$   Equivalent capacitance of AB is 

C_{AB} = $${{C \times {{32} \over 9}} \over {C + {{32} \over 9}}}$$

Given that,

C_{AB} = 1 $$\mu $$F

$$ \therefore $$   1 = $${{C \times {{32} \over 9}} \over {C + {{32} \over 9}}}$$

$$ \Rightarrow $$   C + $${{{32} \over 9}}$$ = $${{32C} \over 9}$$

$$ \Rightarrow $$   $${{23C} \over 9} = {{32} \over 9}$$

$$ \Rightarrow $$   C = $${{32} \over {23}}$$ $$\mu $$F

</details>

---

### Q166. (JEE MAIN 2016 · easy)

Three capacitors each of 4 $$\mu $$F are to be connected in such a way that the effective capacitance is 6 $$\mu $$F. This can be done by connecting them :

A. all in series
B. two in series and one in parallel
C. all in parallel
D. two in parallel and one in series

**Answer:** B

<details><summary>Solution</summary>

(a)   $${1 \over {{C_{eq}}}} = {1 \over 4} + {1 \over 4} + {1 \over 4} = {3 \over 4}$$

$$ \Rightarrow $$   $${C_{eq}} = {4 \over 3}\,\mu F$$

(b)   $${C_{eq}} = {{4 \times 4} \over {4 + 4}} + 4 = 6\mu F$$

(c)   $${C_{eq}} = 4 + 4 + 4 = 12\,\mu F$$

(d)   $${C_{eq}} = {{\left( {4 + 4} \right) \times 4} \over {\left( {4 + 4} \right) + 4}} = {8 \over 3}\mu F$$

</details>

---

### Q167. (JEE MAIN 2016 · medium)

A combination of capacitors is set up as shown in the figure. The magnitude of the electric field, due to a point charge $$Q$$ (having a charge equal to the sum of the charges on the $$4$$ $$\mu \,F$$ and $$9$$ $$\mu \,F$$ capacitors), at a point distance $$30$$ $$m$$  from it, would equal : 

![](https://app-content.cdn.examgoal.net/image/1l7zdmy4i/ad4b1838-cffe-4aba-8c7b-c4ad2ab2f5b8/e52e4220-32ef-11ed-8cf6-c1445513adbd/file-1l7zdmy4j.png)

A. $$420N/C$$
B. $$480N/C$$
C. $$240N/C$$
D. $$360N/C$$

**Answer:** A

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l7zdo6ze/5c1beedc-bce8-48f1-bbac-1d8834adb6e2/07d51ba0-32f0-11ed-8cf6-c1445513adbd/file-1l7zdo6zf.png)

Charge on $${C_1}$$ is $${q_1} = \left[ {\left( {{{12} \over {4 + 12}}} \right) \times 8} \right] \times 4 = 24\mu c$$

The voltage across $${C_P}$$ is $${V_P} = {4 \over {4 + 12}} \times 8 = 2v$$

$$\therefore$$ Voltage across $$9\mu F$$ is also $$2V$$

$$\therefore$$ Charge on $$9\mu F$$ capacitor $$ = 9 \times 2 = 18\mu C$$

$$\therefore$$ Total charge on $$4\mu F$$ and $$9\mu F$$ $$ = 42\mu c$$

$$\therefore$$ $$E = {{KQ} \over {{r^2}}} = 9 \times {10^9} \times {{42 \times {{10}^{ - 6}}} \over {30 \times 30}} = 420N{c^{ - 1}}$$

</details>

---

### Q168. (JEE MAIN 2015 · medium)

In the given circuit, charges $${Q_2}$$ on the $$2\mu F$$ capacitor changes as $$C$$ is varied from $$1\,\mu F$$ to $$3\mu F.$$ $${Q_2}$$ as a function of $$'C'$$ is given properly by: 

$$\left( {figures\,\,are\,\,drawn\,\,schematically\,\,and\,\,are\,\,not\,\,to\,\,scale} \right)$$ 

![](https://app-content.cdn.examgoal.net/image/1l91ephkp/a1280b2a-b9cf-49f4-b4cf-d8fa58744add/dda16290-47d9-11ed-8284-6d7e98c66709/file-1l91ephkq.png)

A. ![](https://app-content.cdn.examgoal.net/image/1l91evknq/38effe94-7dda-42e7-8fb4-71a42d405dcf/86de1f60-47da-11ed-8284-6d7e98c66709/file-1l91evknr.png)
B. ![](https://app-content.cdn.examgoal.net/image/1l91ev2m0/d87a5a5c-90b3-4734-aef4-f8c218cd4ccf/78ed1780-47da-11ed-8284-6d7e98c66709/file-1l91ev2m1.png)
C. ![](https://app-content.cdn.examgoal.net/image/1l91eubg4/2be7a1a5-a855-45f5-ac15-6ee8efb3d15a/63f16340-47da-11ed-8284-6d7e98c66709/file-1l91eubg5.png)
D. ![](https://app-content.cdn.examgoal.net/image/1l91etttt/3a7baedb-2809-44b6-8108-5a7d76b1b796/56550b10-47da-11ed-8284-6d7e98c66709/file-1l91etttu.png)

**Answer:** D

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l91eyqe7/e672db6e-ef4b-411f-9575-03dfdb825efb/deb9baf0-47da-11ed-8284-6d7e98c66709/file-1l91eyqe8.png)

From figure, $${Q_2} = {2 \over {2 + 1}}Q = {2 \over 3}Q$$

$$Q = E\left( {{{C \times 3} \over {C + 3}}} \right)$$

$$\therefore$$ $${Q_2} = {2 \over 3}\left( {{{3CE} \over {C + 3}}} \right) = {{2CE} \over {C + 3}}$$ 

Therefore graph $$d$$ correctly dipicts.

![](https://app-content.cdn.examgoal.net/image/1l91f0167/67fc44de-71e3-4189-aa3b-24aa5a9ad1b5/02dc37f0-47db-11ed-8284-6d7e98c66709/file-1l91f0168.png)

</details>

---

### Q169. (JEE ADVANCED 2015 · medium)

A parallel plate capacitor having plates of area S and plate separation d, has capacitance C_{1} in air. When two dielectrics of different relative permittivities ($$\varepsilon $$_{1} = 2 and $$\varepsilon $$_{2} = 4) are introduced between the two plates as shown in the figure, the capacitance becomes C_{2}. The ratio $${{{C_2}} \over {{C_1}}}$$ is

 ![](https://app-content.cdn.examgoal.net/image/1l0wn7s3z/a2616b50-b1b4-4fe0-a2fa-f1eb091b0abb/7d16c100-a6d9-11ec-bd73-d1f19edd5c44/file-1l0wn7s40.png)

A. $${6 \over 5}$$
B. $${5 \over 3}$$
C. $${7 \over 5}$$
D. $${7 \over 3}$$

**Answer:** D

<details><summary>Solution</summary>

We can think of this configuration to be made up of three parts:

(a) Capacitor of plate area s/2, plate separation d, and filled with a dielectric of relative permittivity $$\in$$_{1} = 2 (lower half). The capacitance of this part is $${C_a} = { \in _1}{ \in _0}{{s/2} \over d} = { \in _0}{s \over d} = {C_1}$$.

(b) Capacitor of plate area s/2, plate separation d/2, and filled with a dielectric of relative permittivity $$\in$$_{1} = 2 (left upper half). The capacitance of this part is $${C_b} = { \in _1}{ \in _0}{{s/2} \over {d/2}} = 2{ \in _0}{s \over d} = 2{C_1}$$.

(c) Capacitor of plate area s/2, plate separation d/2, and filled with a dielectric of relative permittivity $$\in$$_{2} = 4 (right upper half). The capacitance of this part is $${C_c} = { \in _2}{ \in _0}{{s/2} \over {d/2}} = 4{ \in _0}{s \over d} = 4{C_1}$$.

The capacitors C_{b} and C_{c} are connected in series with equivalent capacitance

$${C_{bc}} = {{{C_b}{C_c}} \over {{C_b} + {C_c}}} = {{(2{C_1})(4{C_1})} \over {(2{C_1}) + (4{C_1})}} = {4 \over 3}{C_1}$$.

The capacitor C_{bc} is connected in parallel with C_{a}. The equivalent capacitance is

$$\left. {{C_2} = {C_{abc}} = {C_a}} \right\|{C_{bc}} = {C_1} + {4 \over 3}{C_1} = {7 \over 3}{C_1}$$.

</details>

---

### Q170. (JEE MAIN 2014 · easy)

A parallel plate capacitor is made of two circular plates separated by a distance $$5$$ $$mm$$ and with a dielectric of dielectric constant $$2.2$$ between them. When the electric field in the dielectric is $$3 \times {10^4}\,V/m$$ the charge density of the positive plate will be close to:

A. $$6 \times {10^{ - 7}}\,\,C/{m^2}$$
B. $$3 \times {10^{ - 7}}\,\,C/{m^2}$$
C. $$3 \times {10^4}\,\,C/{m^2}$$
D. $$6 \times {10^4}\,\,C/{m^2}$$

**Answer:** A

<details><summary>Solution</summary>

Electric field in presence of dielectric between the two plates of a parallel plate capacitor is given by,

$$E = {\sigma  \over {K{\varepsilon _0}}}$$

Then, charge density

$$\sigma  = K{\varepsilon _0}E$$

$$ = 2.2 \times 8.85 \times {10^{ - 12}} \times 3 \times {10^4} \approx 6 \times {10^{ - 7}}\,\,C/{m^2}$$

</details>

---

### Q171. (JEE ADVANCED 2014 · medium)

A parallel plate capacitor has a dielectric slab of dielectric constant $$K$$ between its plates that covers $$1/3$$ of the area of its plates, as shown in the figure. The total capacitance of the capacitor is $$C$$ while that of the portion with dielectric in between is $${C_1}.$$ When the capacitor is charged, the plate area covered by the dielectric gets charge $${Q_1}$$ and the rest of the area gets charge $${Q_2}.$$ The electric field in the dielectric is $${E_1}$$ and that in the other portion is $${E_2}.$$ Choose the correct option/ options, ignoring edge effects. 

 ![](https://app-content.cdn.examgoal.net/image/1ky3k3ln0/0b675fef-96dd-4874-8de8-5afc8b5a66c9/23dfffd0-6f42-11ec-98a0-659ff4e22274/file-1ky3k3ln1.png)

A. $${{{E_1}} \over {{E_2}}} = 1$$
B. $${{{E_1}} \over {{E_2}}} = {1 \over K}$$
C. $${{{Q_1}} \over {{Q_2}}} = {3 \over K}$$
D. $${C \over {{C_1}}} = {{2 + K} \over K}$$

**Answer:** A

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l1chtmjz/674fc0ac-895d-41e7-a042-4e03795bc04c/f036aff0-af90-11ec-b0b3-439ca85bb50d/file-1l1chtmk0.png)

Let A be area of each plate and d is the distance between the plates.

The given capacitor is equivalent to two capacitors in parallel with capacitances

$${C_1} = {{K{\varepsilon _0}(A/3)} \over d} = {{K{\varepsilon _0}A} \over {3d}}$$

$${C_2} = {{{\varepsilon _0}(2A/3)} \over d} = {{2{\varepsilon _0}A} \over {3d}}$$

$$\therefore$$ $$C = {C_1} + {C_2}$$

$$ = {{K{\varepsilon _0}A} \over {3d}} + {{2{\varepsilon _0}A} \over {3d}} = {{{\varepsilon _0}A} \over {3d}}(K + 2)$$

$$\therefore$$ $${C \over {{C_1}}} = {{K + 2} \over K}$$

Hence, option (d) is correct.

Let V be potential difference between the plates. Then

$${E_1} = {V \over d}$$ and $${E_2} = {V \over d}$$

$$\therefore$$ $${{{E_1}} \over {{E_2}}} = 1$$

Hence, option (a) is correct and option (b) is incorrect.

$${Q_1} = {C_1}V = {{K{\varepsilon _0}A} \over {3d}}V$$ and $${Q_2} = {C_2}V = {{2{\varepsilon _0}A} \over {3d}}V$$

$$\therefore$$ $${{{Q_1}} \over {{Q_2}}} = {K \over 2}$$

Hence, option (c) is incorrect.

</details>

---

### Q172. (JEE MAIN 2013 · medium)

Two capacitors $${C_1}$$ and $${C_2}$$ are charged to $$120$$ $$V$$ and $$200$$ $$V$$ respectively. It is found that connecting them together the potential on each one can be made zero. Then

A. $$5{C_1} = 3{C_2}$$
B. $$3{C_1} = 5{C_2}$$
C. $$3{C_1} + 5{C_2} = 0$$
D. $$9{C_1} = 4{C_2}$$

**Answer:** B

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/3hjN6VPUKrhF8wmJe/9nSSVr34CsR1q8aQVzIsZy6bxcbnx/gCgSrRrj2yv32OSaUAlwzw/image.svg)

For potential to be made zero, after connection

$$120{C_1} = 200{C_2}$$ 

$$\left[ {\,\,} \right.$$ as $$\left. {C = {q \over v}\,\,} \right]$$

$$ \Rightarrow 3{C_1} = 5{C_2}$$

</details>

---

### Q173. (JEE ADVANCED 2013 · medium)

In the circuit shown in the figure, there are two parallel plate capacitors each of capacitance $$C.$$ The switch $${S_1}$$ is pressed first to fully charge the capacitor $${C_1}$$ and then released. The switch $${S_2}$$ is then pressed to charge the capacitor $${C_2}.$$ After some time, $${S_2}$$ is released and then $${S_3}$$ is pressed. After some time 

![](https://app-content.cdn.examgoal.net/image/1lgyjk5qf/ad168ef7-9d5f-40e4-98f8-345f608fa58c/382aa170-e4a8-11ed-bc86-2728269408cd/file-1lgyjk5qg.png)

A. The charge on the upper plate of $${C_1}$$ is $$2C{V_0}$$
B. The charge on the upper plate of $${C_1}$$ is $$C{V_0}$$
C. The charge on the upper plate of $${C_2}$$ is $$0$$
D. The charge on the upper plate of $${C_2}$$ is $$ - C{V_0}$$

**Answer:** B

<details><summary>Solution</summary>

$$
\mathrm{C}_1=\mathrm{C}_2=\mathrm{C}
$$

* When $\mathrm{S}_1$ is closed.
charge on $\mathrm{C}_1=+2 \mathrm{VC}$ on upper plate and $-2 \mathrm{Vc}$ on lower plate.

* When $S_1$ is released and $S_2$ is closed. charge on $C_1$ and $C_2=\mathrm{VC}$

* When $\mathrm{S}_2$ is released and $\mathrm{C}_3$ is closed. charge on $\mathrm{C}_2=\mathrm{CV}$

* When $\mathrm{S}_2$ is closed ( $\mathrm{S}_1$ open)

As $\mathrm{C}_1=\mathrm{C}_2$ the charge gets distributed equal. The upper plates of $C_1$ and $C_2$ now take charge to $\mathrm{CV}_0$ each and lower plate $-\mathrm{CV}_0$ each.

</details>

---

### Q174. (JEE MAIN 2012 · medium)

The figure shows an experimental plot for discharging of a capacitor in an R-C circuit. The time constant $$\tau $$ of this circuit lies between
![](https://imagex.cdn.examgoal.net/1qpqahkk8fhfebj/297ff631-178c-4b79-bfa7-9a6a829671e0/787c0cf0-7313-11ea-aedc-f1c8d8e0194b/file-1qpqahkk8fhfebk-320w.png)

A. 100 sec and 150 sec
B. 0 and 50 sec
C. 50 sec and 100 sec
D. 150 sec and 200 sec

**Answer:** A

<details><summary>Solution</summary>

During discharging of a capacitor, V = V_{0}$${e^{ - {t \over \tau }}}$$

At t = $$\tau $$,

V = $${{{V_0}} \over e}$$ = 0.37V_{0}

From the graph, t = 0, V_{0} = 25 V

$$ \therefore $$ V = 0.37 $$ \times $$ 25 = 9.25 V

This voltage will occur at time between 100 sec and 150 sec. Hence, time constant $$\tau $$ of this circuit lies between 100 sec and 150 sec.

</details>

---

### Q175. (JEE ADVANCED 2012 · hard)

In the given circuit, a charge of $$+80$$ $$\mu C$$ is given to the upper plate of the $$4$$ $$\mu F$$ capacitor. Then in the steady state, the charge on the upper plate of the $$3$$ $$\mu F$$ capacitor is 

![](https://app-content.cdn.examgoal.net/image/jaoe38c1lzw0nsdw/27d0e388-36c0-43f3-ab56-5df7336a68d5/da89bc30-5b6c-11ef-9f07-f55db10181c4/file-jaoe38c1lzw0nsdx.png)

A. $$ + \,32\,\mu C$$
B. $$ + \,40\,\mu C$$
C. $$ + \,48\,\mu C$$
D. $$ + \,80\,\mu C$$

**Answer:** C

<details><summary>Solution</summary>

Let the charges on the $ 3 \mu \mathrm{F} $ and $ 2 \mu \mathrm{F} $ capacitors be $ q $ and $ q' $ respectively. The charge on the lower plate of the $ 4 \mu \mathrm{F} $ capacitor is $ -80 \mu \mathrm{C} $. The lower plate of the $ 4 \mu \mathrm{F} $ capacitor and the upper plates of the $ 2 \mu \mathrm{F} $ and $ 3 \mu \mathrm{F} $ capacitors form an isolated system. Therefore, the net charge on this system must be zero, which can be represented as :

$ q + q' - 80 \mu \mathrm{C} = 0 \quad \text{..........(i)} $

The potentials ($ V = q / C $) across these two capacitors are equal, which gives :

$ \frac{q}{3} = \frac{q'}{2} \quad \text{..........(ii)} $

By substituting $ q' $ from equation (ii) into equation (i), we can solve for $ q $ and find :

$ q = 48 \mu \mathrm{C} $

</details>

---

### Q176. (JEE ADVANCED 2011 · medium)

A $$2$$  $$\mu F$$ capacitor is charged as shown in the figure. The percentage of its stored energy dissipated after the switch $$S$$ is turned to position $$2$$ is 

![](https://imagex.cdn.examgoal.net/Cs8ha5wRWdNm3uCUh/SVD4qABrer6Hy21U16aBtDpH0AfN8/BOV3o1FXL9AniF19PNNlg2/image.png)

A. $$0\% $$
B. $$20\% $$
C. $$75\% $$
D. $$80\% $$

**Answer:** D

<details><summary>Solution</summary>

When switch S is connected to terminal 1, the potential difference across the 2 $$\mu$$F capacitor is V volt. Therefore, energy stored in the system is

$${U_1} = {1 \over 2}{C_1}{V^2} = {1 \over 2} \times 2 \times {V^2}$$

$$ = {V^2}\,\mu J$$

When switch S is turned to terminal 2, the charge will flow from 2 $$\mu$$F capacitor to 8 $$\mu$$F capacitor until their potentials are equalized. The common potential is

$${V^2} = {q \over {{C_1} + {C_2}}} = {{{C_1}V} \over {{C_1} + {C_2}}}$$

$$ = {{2V} \over {(2 + 8)}} = {V \over 5}$$ volt

$$\therefore$$ Energy stored in the system now will be

$${U_2} = {1 \over 2}({C_1} + {C_2})V_2^2$$

$$ = {1 \over 2}(2 + 8) \times {\left( {{V \over 5}} \right)^2} = {{{V^2}} \over 5}\mu J$$

$$\therefore$$ Percentage loss of energy is

$${{{U_1} - {U_2}} \over {{U_1}}} \times 100 = {{\left( {{V^2} - {{{V^2}} \over 5}} \right)} \over {{V^2}}} \times 100 = 80\% $$

</details>

---

### Q177. (JEE MAIN 2010 · medium)

Let $$C$$ be the capacitance of a capacitor discharging through a resistor $$R.$$ Suppose $${t_1}$$ is the time taken for the energy stored in the capacitor to reduce  to half its initial value and $${t_2}$$ is the time taken for the charge to reduce to one-fourth its initial value. Then the ratio $${t_1}/{t_2}$$ will be

A. $$1$$
B. $${1 \over 2}$$
C. $${1 \over 4}$$
D. $$2$$

**Answer:** C

<details><summary>Solution</summary>

Initial energy of capacitor, $${E_1} = {{q_1^2} \over {2C}}$$

Final energy of capacitor, $${E_2} = {1 \over 2}{E_1} = {{q_1^2} \over {4C}} = {\left( {{{{{{q_1}} \over {\sqrt 2 }}} \over {2C}}} \right)^2}$$

$$\therefore$$ $${t_1}=$$  time for the charge to reduce to $${1 \over {\sqrt 2 }}$$ of its initial value 

and $${t_2} = $$ time for the charge to reduce to $${1 \over 4}$$ of its initial value

We have, $${q_2} = {q_1}{e^{ - t/CR}}$$

$$ \Rightarrow \ln \left( {{{{q_2}} \over {{q_1}}}} \right) =  - {t \over {CR}}$$ 

$$\therefore$$$$\ln \left( {{1 \over {\sqrt 2 }}} \right) = {{ - {t_1}} \over {CR}}...\left( 1 \right)$$

and $$\ln \left( {{1 \over 4}} \right) = {{ - {t_2}} \over {CR}}\,\,...\left( 2 \right)$$

By $$(1)$$ and $$(2),$$ $${{{t_1}} \over {{t_2}}} = {{\ln \left( {{1 \over {\sqrt 2 }}} \right)} \over {\ln \left( {{1 \over 4}} \right)}}$$

$$ = {1 \over 2}{{\ln \left( {{1 \over 2}} \right)} \over {2\ln \left( {{1 \over 2}} \right)}} = {1 \over 4}$$

</details>

---

### Q178. (JEE ADVANCED 2010 · medium)

At time t = 0, a battery of 10 V is connected across points A and B in the given circuit. If the capacitors have no charge initially, at what time (in seconds) does the voltage across them becomes 4 V? (Take ln5 = 1.6, ln3 = 1.1)

![](https://app-content.cdn.examgoal.net/image/1l4bkk5sc/a2007d7f-8210-4f9f-8582-3edd86627584/81db3c10-ea73-11ec-8508-b5ef8b5f99e9/file-1l4bkk5sh.png)


**Answer:** 2

<details><summary>Solution</summary>

The equivalent resistance of the two parallel resistors is

$$R = {{(2\,M\Omega )(2\,M\Omega )} \over {(2\,M\Omega ) + (2\,M\Omega )}} = 1M\Omega $$

The equivalent capacitance of the two parallel capacitors is

$$C = 2\mu F + 2\mu F = 4\mu F$$

This corresponding equivalent diagram is as shown in the figure.

![](https://app-content.cdn.examgoal.net/image/1l4bkm823/263995f2-7f20-4d0e-8297-1bb7cab72dfc/bb39f8c0-ea73-11ec-8508-b5ef8b5f99e9/file-1l4bkm824.png)

The voltage across the equivalent capacitor is same as the voltage across the individual capacitors (parallel combination). Thus, we need to find time t at which the voltage across C become 4 V in the equivalent circuit (charging of a capacitor). The voltage across C at time t is

$$V = {V_0}\left[ {1 - {e^{ - t/(RC)}}} \right]$$,

which simplifies to

$$t = RC\ln \left( {{{{V_0}} \over {{V_0} - V}}} \right)$$.

Substitute $${V_0} = 10$$ V, $$V = 4$$ V, $$R = 1 \times {10^6}\Omega $$ and $$C = 4 \times {10^{ - 6}}F$$ to get

$$t = 4\ln (5/3) = 4(\ln 5 - \ln 3) = 2\,s$$.

</details>

---

### Q179. (JEE MAIN 2008 · medium)

A parallel plate capacitor with air between the plates has capacitance of $$9$$ $$pF.$$ The separation between its plates is $$'d'.$$ The space between the plates has dielectric constant $${k_1}$$ $$=3$$ and thickness $${d \over 3}$$ while the other one has dielectric constant $${k_2} = 6$$ and thickness $${{2d} \over 3}$$. Capacitance of the capacitor is now

A. $$1.8$$ $$pF$$
B. $$45$$ $$pF$$
C. $$40.5$$ $$pF$$
D. $$20.25$$ $$pF$$

**Answer:** C

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/dCrxyqN2t9qic3vxL/3sLhZsfK0H88LZCPg6LGhLCmdtHkX/NsSodhvhgkZE8gIkM7A6dJ/image.svg)

The given capacitance is equal to two capacitances connected in series where

$${C_1} = {{{k_1}{ \in _0}A} \over {d/3}} = {{3{k_1}{ \in _0}A} \over d}$$

$$ = {{3 \times 3{ \in _0}A} \over d} = {{9{ \in _0}A} \over d}$$

and

$${C_2} = {{{k_2}{ \in _0}A} \over {2d/3}} = {{3{k_2}{ \in _0}A} \over {2d}}$$

$$ = {{3 \times 6{ \in _0}A} \over {2d}} = {{9{ \in _0}A} \over d}$$

The equivalent capacitance $${C_{eq}}$$ is 

$${1 \over {C{}_{eq}}} = {1 \over {{C_1}}} + {1 \over {{C_2}}}$$

$$ = {d \over {9{ \in _0}A}} + {d \over {9{ \in _0}A}}$$

$$ = {{2d} \over {9{ \in _0}A}}$$

$$\therefore$$ $${C_{eq}} = {9 \over 2}{{{\varepsilon _0}A} \over d} = {9 \over 2} \times 9pF = 40.5pF$$

</details>

---

### Q180. (JEE MAIN 2007 · easy)

A battery is used to charge a parallel plate capacitor till the potential difference between the plates becomes equal to the electromotive force of the battery. The ratio of the energy stored in the capacitor and the work done by the battery will be

A. $$1/2$$
B. $$1$$
C. $$2$$
D. $$1/4$$

**Answer:** A

<details><summary>Solution</summary>

Required ratio

$$ = {{Energy\,\,\,stored\,\,in\,\,capacitor} \over {Workdone\,\,by\,\,the\,\,battery}} = {{{1 \over 2}C{V^2}} \over {C{e^2}}}$$

where $$C=$$ Capacitance of capacitor

$$V=$$ Potential difference, 

$$e=$$ $$emf$$ of battery

$$ = {{{1 \over 2}C{e^2}} \over {C{e^2}}} = {1 \over 2}$$ 

$$\left( \, \right.$$ as  $$V=e$$ $$\left. \, \right)$$

</details>

---

### Q181. (JEE MAIN 2007 · medium)

A parallel plate condenser with a dielectric of dielectric constant $$K$$ between the plates has a capacity $$C$$ and is charged to a potential $$V$$ volt. The dielectric slab is slowly removed from between the plates and then reinserted. The net work done by the system in this process is

A. zero
B. $${1 \over 2}\,\left( {K - 1} \right)\,C{V^2}$$
C. $${{C{V^2}\left( {K - 1} \right)} \over K}$$
D. $$\left( {K - 1} \right)\,C{V^2}$$

**Answer:** A

<details><summary>Solution</summary>

First, let's consider the capacitor with the dielectric between its plates. The charge on the capacitor is Q, its capacitance is C (which includes the effect of the dielectric), and the potential difference (voltage) across its plates is V. According to the formula for the energy stored in a capacitor :

$$U = \frac{1}{2} CV^2$$

we find that the energy is equal to half of the product of the capacitance and the square of the voltage.

Now, consider the process where the dielectric slab is removed from the capacitor. When the dielectric is removed, the capacitance of the capacitor decreases. However, because the capacitor is not connected to anything that can supply or absorb charge, the charge Q on the capacitor stays the same. Since the charge stays the same but the capacitance decreases, the voltage V across the capacitor must increase to keep Q = CV true.

The energy of the capacitor without the dielectric is still given by :

$$U = \frac{1}{2} CV^2$$

but now C is smaller and V is larger. However, because both C and V^{2} change in such a way that their product remains constant, the energy of the capacitor doesn't change when the dielectric is removed.

Therefore, the energy of the capacitor before the dielectric is removed is the same as the energy of the capacitor after the dielectric is removed. When the dielectric is reinserted, the process is just reversed, so again no net work is done.

So the total work done by the system in the process of removing the dielectric and then reinserting it is zero. This is because work is the transfer of energy, and in this case, the energy of the system (the charged capacitor) does not change. Therefore, no energy is transferred, so no work is done.

</details>

---

### Q182. (JEE ADVANCED 2007 · )

A circuit is connected as shown in the figure with the switch S open. When the switch is closed, the total amount of charge that flows from Y to X is

![](https://app-content.cdn.examgoal.net/image/jaoe38c1mggbnbnn/21321546-251d-4cc4-a41f-4a7c8cfc1c2a/f5165130-a35a-11f0-b814-0f72f73fa4cf/file-jaoe38c1mggbnbno.png)

A. 0
B. 54 $$\mu$$C
C. 27 $$\mu$$C
D. 81 $$\mu$$C

**Answer:** C

<details><summary>Solution</summary>

**Step 1: Initial State (Switch Open)**

Let $q_1$ and $V_1$ be the charge and voltage on capacitor $C_1 = 3\,\mu\mathrm{F}$. Let $q_2$ and $V_2$ be the charge and voltage on capacitor $C_2 = 6\,\mu\mathrm{F}$.

When the switch $S$ is open, the two capacitors are connected in series. This means that the charge stored on each capacitor is the same. So, $q_1 = q_2$.

The voltages on the capacitors add up to the battery voltage:

$$V_1 + V_2 = 9\,\mathrm{V}$$

The charges and voltages on capacitors in series also follow this equation:

$$C_1 V_1 = C_2 V_2$$

This means the charge on each capacitor is the same since $q_1 = C_1 V_1$ and $q_2 = C_2 V_2$.

Solving these two equations gives:

- $V_1 = 6\,\mathrm{V}$, $q_1 = 3\,\mu\mathrm{F} \times 6\,\mathrm{V} = 18\,\mu\mathrm{C}$

- $V_2 = 3\,\mathrm{V}$, $q_2 = 6\,\mu\mathrm{F} \times 3\,\mathrm{V} = 18\,\mu\mathrm{C}$

Total charge on the side connected to $X$ is $-q_1 + q_2 = 0$. No net charge has moved yet.

**Step 2: After Closing the Switch**

When the switch is closed, the resistors $R_1 = 3\,\Omega$ and $R_2 = 6\,\Omega$ are connected in series with the capacitors and battery.

Total resistance is $R_1 + R_2 = 9\,\Omega$.

The current from the battery is:

$$I = \\frac{9\,\mathrm{V}}{9\,\Omega} = 1\,\mathrm{A}$$

The voltage drop across each resistor is:

- $V_1' = I \times R_1 = 1\,\mathrm{A} \times 3\,\Omega = 3\,\mathrm{V}$

- $V_2' = I \times R_2 = 1\,\mathrm{A} \times 6\,\Omega = 6\,\mathrm{V}$

The new charges on the capacitors are:

- $q_1' = C_1 \times V_1' = 3\,\mu\mathrm{F} \times 3\,\mathrm{V} = 9\,\mu\mathrm{C}$

- $q_2' = C_2 \times V_2' = 6\,\mu\mathrm{F} \times 6\,\mathrm{V} = 36\,\mu\mathrm{C}$

**Final Calculation**

The total charge on the plates connected to $X$ is now $-q_1' + q_2' = -9 + 36 = 27\,\mu\mathrm{C}$.

This means that $27\,\mu\mathrm{C}$ of charge flows from $Y$ to $X$ when the switch is closed.

</details>

---

### Q183. (JEE ADVANCED 2007 · )

Column I gives certain situations in which a straight metallic wire of resistance R is used and Column II gives some resulting effects. Match the statements in Column I with the statements in Column II and indicate your answer by darkening appropriate bubbles in the 4 $$\times$$ 4 matrix given in the ORS.

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-c3ow{border-color:inherit;text-align:center;vertical-align:top}
.tg .tg-7btt{border-color:inherit;font-weight:bold;text-align:center;vertical-align:top}
.tg .tg-0pky{border-color:inherit;text-align:left;vertical-align:top}

  
    
    Column I
    
    Column II
  

  
    (A)
    A charged capacitor is connected to the ends of the wire
    (P)
    A constant current flows through the wire
  
  
    (B)
    The wire is moved perpendicular to its length with a constant velocity in a uniform magnetic field perpendicular to the plane of motion
    (Q)
    Thermal energy is generated in the wire
  
  
    (C)
    The wire is placed in a constant electric field that has a direction along the length of the wire.
    (R)
    A constant potential difference develops between the ends of the wire
  
  
    (D)
    A battery of constant emf is connected to the ends of the wire
    (S)
    Charges of constant magnitude appear at the ends of the wire

A. A $$\to$$ (Q); B $$\to$$ (R); C $$\to$$ (R, S); D $$\to$$ (P, Q)
B. A $$\to$$ (Q); B $$\to$$ (R, S); C $$\to$$ (R, S); D $$\to$$ (P, Q, R)
C. A $$\to$$ (Q); B $$\to$$ (R, S); C $$\to$$ (R); D $$\to$$ (Q, R)
D. A $$\to$$ (Q, R); B $$\to$$ (R, S); C $$\to$$ (R); D $$\to$$ (P, Q, R)

**Answer:** B

<details><summary>Solution</summary>

(A) When capacitor is shorted, current will begin to flow and capacitor will start discharging. Because of discharging, magnitude of current in circuit and potential across the two ends will reduce continually until becomes zero. Thermal energy will be generated due to flow of charges.

(B) When wire is moved perpendicularly in magnetic field, due to change in flux associated with wire, a potential difference will be developed across its ends, but not current will flow as circuit is not complete and no heat will be generated.

(C) Since wire is placed in electric field, electrons inside the wire will align in such a way that net electric field inside the metal is zero. Net charges will be developed across the two ends of wire, creating a potential difference. Here, circuit is incomplete, so no current will flow and no heat will be generated.

(D) When a battery is connected, across two ends of wire, there will be constant potential difference. In this case circuit is complete, so current will start flowing and heat will be generated.

</details>

---

### Q184. (JEE ADVANCED 2006 · )

In the following circuits, it is given that $\mathrm{R}_1=1 \Omega, \mathrm{R}_2=2 \Omega, \mathrm{C}_1=2 \mu \mathrm{~F}$ and $\mathrm{C}_2=4 \mu \mathrm{~F}$.

![](https://app-content.cdn.examgoal.net/image/jaoe38c1mgt0q1hc/3423eba3-4933-403a-a0df-c6735ab67a65/6cacf8f0-aa56-11f0-b4b0-a3aba211cddc/file-jaoe38c1mgt0q1hd.png)The time constants (in $\mu \mathrm{s}$ ) for the circuits I, II, III are, rcspectively.

A. $18,8 / 9,4$
B. $18,4,8 / 9$
C. $4,8 / 9,18$
D. $8 / 9,18,4$

**Answer:** D

<details><summary>Solution</summary>

For (i) : The net capacitance

$$ \begin{aligned} \mathrm{C} & =\frac{C_1 C_2}{C_1+C_2} \\ & =\frac{2 \times 4}{2+4}=\frac{8}{6}=\frac{4}{3} \mu \mathrm{~F} \end{aligned} $$

And net resistance, $R=\frac{R_1 R_2}{R_1+R_2}$

$$ =\frac{1 \times 2}{1+2}=\frac{2}{3} \Omega $$

Thus, time constant, $\mathrm{T}=\mathrm{C} . \mathrm{R}=\frac{4}{3} \times \frac{2}{3}=\frac{8}{9} \mu \mathrm{~s}$

For (ii) :

$$ \begin{aligned} \mathrm{C} & =\mathrm{C}_1+\mathrm{C}_2 \\ & =2+4=6 \mu \mathrm{~F} \text { and } \\ \mathrm{R} & =\mathrm{R}_1+\mathrm{R}_2 \\ & =1+2=3 \Omega \end{aligned} $$

Time constant T = C.R

$$ =6 \times 3=18 \mu \mathrm{~s} $$

$$ \begin{aligned} &\text { For (iii) : }\\ &\begin{aligned} \mathrm{C} & =\mathrm{C}_1+\mathrm{C}_2 \\ & =2+4=6 \mu \mathrm{~F} \text { and } \\ \mathrm{R} & =\frac{\mathrm{R}_1 \mathrm{R}_2}{\mathrm{R}_1+\mathrm{R}_2} \\ & =\frac{1 \times 2}{1+2}=\frac{2}{3} \Omega \\ \mathrm{~T} & =\mathrm{C} . \mathrm{R}=6 \times \frac{2}{3} \\ & =4 \mu \mathrm{~s} \end{aligned} \end{aligned} $$

</details>

---

### Q185. (JEE MAIN 2005 · medium)

A parallel plate capacitor is made by stacking $$n$$ equally spaced plates connected alternatively. If the capacitance between any two adjacent plates is $$'C'$$ then the resultant capacitance is

A. $$\left( {n + 1} \right)C$$
B. $$\left( {n - 1} \right)C$$
C. $$nC$$
D. $$C$$

**Answer:** B

<details><summary>Solution</summary>

As $$n$$ plates are joined,  it means $$(n-1)$$ capacitor joined in parallel.

$$\therefore$$ resultant capacitance $$=(n-1)C$$

</details>

---

### Q186. (JEE MAIN 2005 · medium)

A fully charged capacitor has a capacitance $$'C'$$. It is discharged through a small coil of resistance wire embedded in a thermally insulated block of specific heat capacity $$'s'$$ and mass $$'m'.$$ If the temperature of the block is raised by $$'\Delta T',$$ the potential difference $$'v'$$ across the capacitance is

A. $${{mCAT} \over s}$$
B. $$\sqrt {{{2mCAT} \over s}} $$
C. $$\sqrt {{{2msAT} \over C}} $$
D. $${{ms\Delta T} \over C}$$

**Answer:** C

<details><summary>Solution</summary>

Applying conservation of energy,

$${1 \over 2}C{V^2} = m.s\Delta T;\,\,\,$$

$$V = \sqrt {{{2m.s.\Delta T} \over C}} $$

</details>

---

### Q187. (JEE ADVANCED 2005 · )

In the given circuit, the switch S is closed at time $$t=0$$. The charge Q on the capacitor at any instant t is given by $$Q(t)=Q_0(1-e^{-\alpha t})$$. Find the value of Q$$_0$$ and $$\alpha$$ in terms of given parameters shown in the circuit.

![](https://app-content.cdn.examgoal.net/image/jaoe38c1mh7g4svn/f5448789-3bd9-43a1-b885-82c45f9b5c1e/a9327830-b245-11f0-99cb-7b77b0f41524/file-jaoe38c1mh7g4svo.png)

A. $$\mathrm{Q_0=\frac{2CVR_2}{R_1+R_2};\alpha=\frac{(R_1+R_2)}{CR_1R_2}}$$
B. $$\mathrm{Q_0=\frac{CVR_2}{R_1+R_2};\alpha=\frac{(R_1+R_2)}{3CR_1R_2}}$$
C. $$\mathrm{Q_0=\frac{CVR_2}{R_1+R_2};\alpha=\frac{(R_1+R_2)}{CR_1R_2}}$$
D. $$\mathrm{Q_0=\frac{2CVR_2}{R_1+R_2};\alpha=\frac{(R_1+R_2)}{3CR_1R_2}}$$

**Answer:** C

<details><summary>Solution</summary>

Given, $$Q=Q_{0}\left(1-e^{-\alpha t}\right)$$

Where, Q$$_0$$ is the steady state charge stored in 
the capacitor.

![](https://app-content.cdn.examgoal.net/image/jaoe38c1mh7g7ezs/dd3238e5-64e1-42be-8cfa-54c184fca8ff/f1e61280-b245-11f0-99cb-7b77b0f41524/file-jaoe38c1mh7g7ezt.png)

Q$$_0$$ = C[PD across capacitor in steady state]

$$\mathrm{Q}_{0}=C\left(\frac{\mathrm{V}}{\mathrm{R}_{1}+\mathrm{R}_{2}}\right) \mathrm{R}_{2}$$

$$\therefore \quad \mathrm{Q}_{0}=\frac{\mathrm{CVR}_{2}}{\mathrm{R}_{1}+\mathrm{R}_{2}}$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1mh7g7ufh/4212c59e-5122-4695-9cfb-606a7ec1e684/fdd297d0-b245-11f0-99cb-7b77b0f41524/file-jaoe38c1mh7g7ufi.png)

From, $$Q = {Q_0}(1 - {e^{ - \alpha t}})$$

$$\alpha$$ is $$\frac{1}{\tau}$$ or $$\frac{1}{\mathrm{CR}_{e q}}$$

Here, $$\mathrm{R}_{e q}$$ is equivalent resistance across capacitor after short circuiting the battery.

$$\begin{aligned}
\therefore \quad R_{e q} & =\frac{\mathrm{R}_{1} R_{2}}{\mathrm{R}_{1}+\mathrm{R}_{2}} \\
\alpha & =\frac{1}{C\left(\frac{R_{1} R_{2}}{R_{1}+R_{2}}\right)}=\frac{R_{1}+R_{2}}{C_{1} R_{2}}
\end{aligned}$$

</details>

---

### Q188. (JEE MAIN 2003 · easy)

The work done in placing a charge of $$8 \times {10^{ - 18}}$$ coulomb on a condenser of capacity $$100$$ micro-farad is

A. $$16 \times {10^{ - 32}}\,\,joule$$
B. $$3.1 \times {10^{ - 26}}\,\,joule$$
C. $$4 \times {10^{ - 10}}\,\,joule$$
D. $$32 \times {10^{ - 32}}\,\,joule$$

**Answer:** D

<details><summary>Solution</summary>

The work done is stored as the potential energy. The potential energy stored in a capacitor is given by 

$$U = {1 \over 2}{{{Q^2}} \over C}$$

$$ = {1 \over 2} \times {{{{\left( {8 \times {{10}^{ - 18}}} \right)}^2}} \over {100 \times {{10}^{ - 6}}}}$$

$$ = 32 \times {10^{ - 32}}J$$

</details>

---

### Q189. (JEE MAIN 2003 · easy)

A sheet of aluminium foil of negligible thickness is introduced between the plates of a capacitor. The capacitance of the capacitor

A. decreases
B. remains unchanged
C. becomes infinite
D. increases

**Answer:** B

<details><summary>Solution</summary>

The capacitancce of parallel plate capacitor in which a metal plate of thickness $$t$$ is inserted is given by

$$C = {{{\varepsilon _0}A} \over {d - t}}.\,\,\,\,\,$$

Here $$t \to 0\,\,\,\,\,\,$$ $$\therefore$$ $$C = {{{\varepsilon _0}A} \over d}$$

</details>

---

### Q190. (JEE MAIN 2002 · easy)

Capacitance (in $$F$$) of a spherical conductor with radius $$1$$ $$m$$ is

A. $$1.1 \times {10^{ - 10}}$$
B. $${10^{ - 6}}$$
C. $$9 \times {10^{ - 9}}$$
D. $${10^{ - 3}}$$

**Answer:** A

<details><summary>Solution</summary>

For an isolated sphere, the capacitance is given by 

$$C = 4\pi \,{ \in _0}\,r$$

$$ = {1 \over {9 \times {{10}^9}}} \times 1$$

$$ = 1.1 \times {10^{ - 10}}F$$

</details>

---

### Q191. (JEE MAIN 2002 · easy)

If there are $$n$$ capacitors in parallel connected to $$V$$ volt source, then the energy stored is equal to

A. $$CV$$
B. $${1 \over 2}nC{V^2}$$
C. $$C{V^2}$$
D. $${1 \over {2n}}C{V^2}$$

**Answer:** B

<details><summary>Solution</summary>

The equivalent capacitance of $$n$$ identical capacitors of capacitance $$C$$ is equal to $$nC.$$ Energy stored in this capacitor

$$E = {1 \over 2}\left( {nC} \right){V^2} = {1 \over 2}nC{V^2}$$

</details>

---

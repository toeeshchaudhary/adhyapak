# Trigonometry — Previous-Year Questions

_388 questions · scraped from ExamSide_

### Q1. (JEE MAIN 2026 · medium)

Let $\tan A, \tan B$, where $A, B \in\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$, be the roots of the quadratic equation $x^2-2 x-5=0$. Then $20 \sin ^2\left(\frac{A+B}{2}\right)$ is equal to:

A. $10+\sqrt{10}$
B. $10-2 \sqrt{10}$
C. 10-3 $\sqrt{10}$
D. $10-\sqrt{10}$

**Answer:** C

<details><summary>Solution</summary>

Let the roots of the equation

$$ x^2-2x-5=0 $$

be $\tan A$ and $\tan B$.

So, by using relations between roots and coefficients,

$$ \tan A+\tan B=2 $$

and

$$ \tan A \tan B=-5. $$

We have to find

$$ 20\sin^2\left(\frac{A+B}{2}\right). $$

First, find $\tan(A+B)$ using the formula

$$ \tan(A+B)=\frac{\tan A+\tan B}{1-\tan A\tan B}. $$

Substituting the values:

$$ \tan(A+B)=\frac{2}{1-(-5)}=\frac{2}{6}=\frac{1}{3}. $$

Now let

$$ \theta=A+B. $$

Then

$$ \tan\theta=\frac{1}{3}. $$

We need $\sin^2 \frac{\theta}{2}$.

Using the identity

$$ \sin^2\frac{\theta}{2}=\frac{1-\cos\theta}{2}, $$

we first find $\cos\theta$.

Since

$$ \tan\theta=\frac{1}{3}, $$

take a right triangle with opposite side $1$, adjacent side $3$. Then hypotenuse is

$$ \sqrt{1^2+3^2}=\sqrt{10}. $$

So,

$$ \cos\theta=\frac{3}{\sqrt{10}}. $$

Hence,

$$ \sin^2\frac{\theta}{2} = \frac{1-\frac{3}{\sqrt{10}}}{2}. $$

Therefore,

$$ 20\sin^2\frac{\theta}{2} = 20\cdot \frac{1-\frac{3}{\sqrt{10}}}{2} = 10\left(1-\frac{3}{\sqrt{10}}\right) = 10-\frac{30}{\sqrt{10}}. $$

Now simplify:

$$ \frac{30}{\sqrt{10}}=3\sqrt{10}. $$

So,

$$ 20\sin^2\left(\frac{A+B}{2}\right)=10-3\sqrt{10}. $$

Therefore, the correct answer is

$$ \boxed{10-3\sqrt{10}} $$

So, **Option C** is correct.

</details>

---

### Q2. (JEE MAIN 2026 · medium)

Let $P = \{ \theta \in [0, 4\pi] : \tan^2 \theta \neq 1 \}$ and $S = \{ a \in \mathbb{Z} : 2(\cos^8 \theta - \sin^8 \theta) \sec 2 \theta = a^2, \theta \in P \}$. Then $n(S)$ is:

A. 0
B. 1
C. 2
D. 3

**Answer:** A

<details><summary>Solution</summary>

$\begin{aligned} & 2\left(\cos ^8 \theta-\sin ^8 \theta\right) \sec 2 \theta=\mathrm{a}^2 \\ & 2\left(\cos ^4 \theta+\sin ^4 \theta\right)\left(\cos ^2 \theta+\sin ^2 \theta\right)\left(\cos ^2 \theta-\sin ^2 \theta\right) \sec 2 \theta=\mathrm{a}^2 \\ & 2\left(\cos ^4 \theta+\sin ^4 \theta\right)=\mathrm{a}^2 \\ & 2\left(1-2 \sin ^2 \theta \cos ^2 \theta\right)=\mathrm{a}^2 \\ & 2\left(1-\frac{\sin ^2 2 \theta}{2}\right)=\mathrm{a}^2, \mathrm{a} \in \mathrm{Z} \\ & \mathrm{a}^2=2-\sin ^2 2 \theta \in[1,2] \\ & \mathrm{a}^2=1 \text { at } \sin ^2 2 \theta=1 \\ & 2 \theta=(2 \mathrm{n}+1) \frac{\pi}{2} \\ & \theta=(2 \mathrm{n}+1) \frac{\pi}{4} \notin \mathrm{P} \\ & \mathrm{n}(\mathrm{S})=0\end{aligned}$

</details>

---

### Q3. (JEE MAIN 2026 · medium)

If $\sin\left(\frac{\pi}{18}\right) \sin\left(\frac{5\pi}{18}\right) \sin\left(\frac{7\pi}{18}\right) = K$, then the value of $\sin\left(\frac{10K\pi}{3}\right)$ is:

A. $$\frac{\sqrt{3}+1}{2\sqrt{2}}$$
B. $$\frac{\sqrt{3}-1}{\sqrt{2}}$$
C. $$\frac{\sqrt{3}}{2}$$
D. $$\frac{1}{2}$$

**Answer:** A

<details><summary>Solution</summary>

Let

$$ K=\sin\left(\frac{\pi}{18}\right)\sin\left(\frac{5\pi}{18}\right)\sin\left(\frac{7\pi}{18}\right) $$

We need to find

$$ \sin\left(\frac{10K\pi}{3}\right) $$

First, write the angles in degrees:

$$ \frac{\pi}{18}=10^\circ,\qquad \frac{5\pi}{18}=50^\circ,\qquad \frac{7\pi}{18}=70^\circ $$

So,

$$ K=\sin 10^\circ \sin 50^\circ \sin 70^\circ $$

Now use the standard identity:

$$ \sin 3x = 4\sin x \sin(60^\circ+x)\sin(60^\circ-x) $$

Taking $x=10^\circ$,

$$ \sin 30^\circ = 4\sin 10^\circ \sin 70^\circ \sin 50^\circ $$

Since

$$ \sin 30^\circ=\frac12 $$

we get

$$ \frac12 = 4\sin 10^\circ \sin 50^\circ \sin 70^\circ $$

Hence,

$$ \sin 10^\circ \sin 50^\circ \sin 70^\circ = \frac{1}{8} $$

Therefore,

$$ K=\frac18 $$

Now substitute in the required expression:

$$ \sin\left(\frac{10K\pi}{3}\right) = \sin\left(\frac{10}{3}\cdot\frac18\pi\right) = \sin\left(\frac{10\pi}{24}\right) = \sin\left(\frac{5\pi}{12}\right) $$

Now,

$$ \frac{5\pi}{12}=75^\circ $$

So,

$$ \sin 75^\circ=\sin(45^\circ+30^\circ) $$

Using the formula $\sin(A+B)$:

$$ \sin 75^\circ=\sin 45^\circ \cos 30^\circ+\cos 45^\circ \sin 30^\circ $$

$$ =\frac{1}{\sqrt2}\cdot\frac{\sqrt3}{2}+\frac{1}{\sqrt2}\cdot\frac12 $$

$$ =\frac{\sqrt3+1}{2\sqrt2} $$

So the value is

$$ \boxed{\frac{\sqrt3+1}{2\sqrt2}} $$

Hence, the correct option is A.

</details>

---

### Q4. (JEE MAIN 2026 · medium)

If $\frac{\tan (\mathrm{A}-\mathrm{B})}{\tan \mathrm{A}}+\frac{\sin ^2 \mathrm{C}}{\sin ^2 \mathrm{~A}}=1, \mathrm{~A}, \mathrm{~B}, \mathrm{C} \in\left(0, \frac{\pi}{2}\right)$, then

A. $\tan \mathrm{A}, \tan \mathrm{C}, \tan \mathrm{B}$ are in A.P.
B. $\tan \mathrm{A}, \tan \mathrm{C}, \tan \mathrm{B}$ are in G.P.
C. $\tan A, \tan B, \tan C$ are in G.P.
D. $\tan A, \tan B, \tan C$ are in A.P.

**Answer:** B

<details><summary>Solution</summary>

Given :

$$ \frac{\tan (A-B)}{\tan A}+\frac{\sin ^2 C}{\sin ^2 A}=1 $$

$$\Rightarrow $$ $$  \frac{\sin ^2 C}{\sin ^2 A}=1-\frac{\tan (A-B)}{\tan A} $$

$$\Rightarrow $$$$ \frac{\sin ^2 C}{\sin ^2 A}=\frac{\tan A-\tan (A-B)}{\tan A}$$ .....(1)

We know, $\tan X-\tan Y=\frac{\sin (X-Y)}{\cos X \cos Y}$

$$\therefore $$ $\tan A-\tan (A-B)=\frac{\sin (A-(A-B))}{\cos A \cos (A-B)}=\frac{\sin B}{\cos A \cos (A-B)}$

Substitute back into (1)

$$ \frac{\sin ^2 C}{\sin ^2 A}=\frac{\sin B}{\cos A \cos (A-B) \tan A} $$

$$\Rightarrow $$$\frac{\sin ^2 C}{\sin ^2 A}=\frac{\sin B}{\cos A \cos (A-B) \frac{\sin A}{\cos A}}=\frac{\sin B}{\sin A \cos (A-B)}$

$$\Rightarrow $$ $\sin ^2 C=\frac{\sin ^2 A \sin B}{\sin A \cos (A-B)}=\frac{\sin A \sin B}{\cos (A-B)}$

Divide by $\cos A \cos B$ :

$$ \sin ^2 C=\frac{\tan A \tan B}{\frac{\cos A \cos B+\sin A \sin B}{\cos A \cos B}} $$

$$\Rightarrow $$ $\sin ^2 C=\frac{\tan A \tan B}{1+\tan A \tan B} $

$$\Rightarrow $$ $ \sin ^2 C=\frac{\tan ^2 C}{1+\tan ^2 C} $

$$\Rightarrow $$ $ \frac{\tan ^2 C}{1+\tan ^2 C}=\frac{\tan A \tan B}{1+\tan A \tan B}$

$$\Rightarrow $$ $\tan ^2 C+\tan ^2 C \tan A \tan B=\tan A \tan B+\tan ^2 C \tan A \tan B$

$$\Rightarrow $$ $\tan ^2 C=\tan A \tan B$

$$\therefore $$ $\tan A, \tan C, \tan B$ are in G.P.

</details>

---

### Q5. (JEE MAIN 2026 · medium)

The value of $\frac{\sqrt{3} \operatorname{cosec} 20^{\circ}-\sec 20^{\circ}}{\cos 20^{\circ} \cos 40^{\circ} \cos 60^{\circ} \cos 80^{\circ}}$ is equal to

A. 32
B. 64
C. 12
D. 16

**Answer:** B

<details><summary>Solution</summary>

$$ \begin{aligned} &\begin{aligned} & \frac{\sqrt{3} \operatorname{cosec} 20^{\circ}-\sec 20^{\circ}}{\cos 20^{\circ} \cos 40^{\circ} \cos 60^{\circ} \cos 80^{\circ}} \\ & =\frac{\frac{\sqrt{3}}{\sin 20^{\circ}}-\frac{1}{\cos 20^{\circ}}}{\cos 20^{\circ} \cos 40^{\circ} \cos 80^{\circ} \cdot \frac{1}{2}}, \quad\left\{\cos 60^{\circ}=\frac{1}{2}\right\} \\ & =\frac{2\left(\frac{\sqrt{3} \cos 20^{\circ}-\sin 20^{\circ}}{\sin 20^{\circ} \cos 20^{\circ}}\right)}{\cos 20^{\circ} \cos 40^{\circ} \cos 80^{\circ}}, \quad  \\ & =\frac{2\left(\sqrt{3} \cos 20^{\circ}-\sin 20^{\circ}\right)}{\frac{\sin 40^{\circ}}{2} \cdot \cos 20^{\circ} \cos 40^{\circ} \cos 80^{\circ}},\left\{\sin 20^{\circ} \cos 20^{\circ}=\frac{\sin 40^{\circ}}{2}\right\} \\ & \text { Numerator } \sqrt{3} \cos 20^{\circ}-\sin 20^{\circ}=2 \cdot\left(\frac{\sqrt{3}}{2} \cos 20^{\circ}-\frac{1}{2} \sin 20^{\circ}\right) \\ & =2\left(\sin 60^{\circ} \cos 20^{\circ}-\cos 60^{\circ} \sin 20^{\circ}\right)=2 \sin (60-20)=2 \sin 40^{\circ} \end{aligned}\\ &\text { Substitute this value }\\ &\begin{aligned} & =\frac{2 \cdot 2 \sin 40^{\circ}}{\frac{\sin 80^{\circ}}{4} \cos 20^{\circ} \cos 80^{\circ}}=\frac{4 \sin 40^{\circ}}{\frac{\sin 160^{\circ}}{8} \cos 20^{\circ}},\left\{\sin 80^{\circ} \cos 80^{\circ}=\frac{\sin 160^{\circ}}{2}\right\} \\ & =\frac{4 \times 2 \sin 20^{\circ} \cdot \cos 20^{\circ}}{\sin (180-160) \cos 20^{\circ}} \times 8=\frac{64 \sin 20^{\circ}}{\sin 20^{\circ}}=64 \end{aligned} \end{aligned} $$

</details>

---

### Q6. (JEE MAIN 2026 · medium)

If $\cot x=\frac{5}{12}$ for some $x \in\left(\pi, \frac{3 \pi}{2}\right)$, then $\sin 7 x\left(\cos \frac{13 x}{2}+\sin \frac{13 x}{2}\right)+\cos 7 x\left(\cos \frac{13 x}{2}-\sin \frac{13 x}{2}\right)$ is equal to

A. $\frac{5}{\sqrt{13}}$
B. $\frac{6}{\sqrt{26}}$
C. $\frac{4}{\sqrt{26}}$
D. $\frac{1}{\sqrt{13}}$

**Answer:** D

<details><summary>Solution</summary>

$\cot x=\frac{5}{12}, x \in\left(\pi, \frac{3 \pi}{2}\right)$ means 3rd quadrant.

To find the value of:

$$ \sin 7 x\left(\cos \frac{13 x}{2}+\sin \frac{13 x}{2}\right)+\cos 7 x\left(\cos \frac{13 x}{2}-\sin \frac{13 x}{2}\right) $$

Simplify:

$$ =\sin 7 x \cos \frac{13 x}{2}+\sin 7 x \sin \frac{13 x}{2}+\cos 7 x \cos \frac{13 x}{2}-\sin \frac{13 x}{2} \cos 7 x $$

Rearranging terms and use $\sin A \cos B-\cos A \sin B=\sin (A-B)$ and $\cos A \cos B+\sin A \sin B=\cos (A-B)$ :

$$ \begin{aligned} & =\sin 7 x \cos \frac{13 x}{2}-\sin \frac{13 x}{2} \cos 7 x+\cos 7 x \cos \frac{13 x}{2}+\sin 7 x \sin \frac{13 x}{2} \\ & =\sin \left(7 x-\frac{13 x}{2}\right)+\cos \left(7 x-\frac{13 x}{2}\right) \\ & =\sin \frac{x}{2}+\cos \frac{x}{2} \end{aligned} $$

Since $x \in\left(\pi, \frac{3 \pi}{2}\right)$, then $\frac{x}{2} \in\left(\frac{\pi}{2}, \frac{3 \pi}{4}\right)$.

Let $L=\sin \frac{x}{2}+\cos \frac{x}{2}$.

In the second quadrant, $\frac{x}{2}$ makes $L$ positive because $\sin \frac{x}{2}>\left|\cos \frac{x}{2}\right|$.

Squaring:

$$ L^2=\sin ^2 \frac{x}{2}+\cos ^2 \frac{x}{2}+2 \sin \frac{x}{2} \cos \frac{x}{2} $$

$L^2=1+\sin x=1+\frac{1}{\operatorname{cosec} x}=1+\frac{1}{-\sqrt{1+\cot ^2 x}}$, Since $x$ is in the 3rd quadrant, $\sin x$ must be negative

$$ L^2=1+\frac{1}{-\sqrt{1+\frac{25}{144}}}\left(\text { Since } \cot x=\frac{5}{12}\right) $$

$$ L^2=1-\frac{1}{\sqrt{\frac{169}{144}}}=1-\frac{12}{13}=\frac{1}{13} $$

$$ L=\frac{1}{\sqrt{13}} $$

</details>

---

### Q7. (JEE MAIN 2026 · medium)

Let $\frac{\pi}{2}$$ \sin \left(\frac{15 \theta}{2}\right)(\cos 8 \theta+\sin 8 \theta)+\cos \left(\frac{15 \theta}{2}\right)(\cos 8 \theta-\sin 8 \theta) $$

is equal to :

A. $\frac{\sqrt{2}-1}{\sqrt{3}}$
B. $\frac{\sqrt{2}}{\sqrt{3}}$
C. $\frac{1-\sqrt{2}}{\sqrt{3}}$
D. $-\frac{\sqrt{2}}{\sqrt{3}}$

**Answer:** C

<details><summary>Solution</summary>

$\sin \left(\frac{15 \theta}{2}\right)(\cos 8 \theta+\sin 8 \theta)+\cos \left(\frac{15 \theta}{2}\right)(\cos 8 \theta-\sin 8 \theta)$

= $\sin \left(\frac{15 \theta}{2}\right) \cos 8 \theta+\sin \left(\frac{15 \theta}{2}\right) \sin 8 \theta+\cos \left(\frac{15 \theta}{2}\right) \cos 8 \theta-\cos \left(\frac{15 \theta}{2}\right) \sin 8 \theta$

= $\left[\cos \frac{15 \theta}{2} \cos 8 \theta+\sin \frac{15 \theta}{2} \sin 8 \theta\right]+\left[\sin \frac{15 \theta}{2} \cos 8 \theta-\cos \frac{15 \theta}{2} \sin 8 \theta\right]$

= $\cos \left(8 \theta-\frac{15 \theta}{2}\right)+\sin \left(\frac{15 \theta}{2}-8 \theta\right)$

= $\cos \left(\frac{\theta}{2}\right)+\sin \left(-\frac{\theta}{2}\right)=\cos \frac{\theta}{2}-\sin \frac{\theta}{2}$

$\cot \theta=-\frac{1}{2 \sqrt{2}}, \frac{\pi}{2}$\cos \theta=-\frac{1}{3}$

$\begin{aligned} & \cos \theta=1-2 \sin ^2 \frac{\theta}{2} \Longrightarrow-\frac{1}{3}=1-2 \sin ^2 \frac{\theta}{2} \Longrightarrow \sin \frac{\theta}{2}=\sqrt{\frac{2}{3}} \\ & \cos \theta=2 \cos ^2 \frac{\theta}{2}-1 \Longrightarrow-\frac{1}{3}=2 \cos ^2 \frac{\theta}{2}-1 \Longrightarrow \cos \frac{\theta}{2}=\sqrt{\frac{1}{3}}\end{aligned}$

$$\therefore $$ $\cos \frac{\theta}{2}-\sin \frac{\theta}{2}$

$\begin{aligned} & = \sqrt{\frac{1}{3}}-\sqrt{\frac{2}{3}} \\ & = \frac{1-\sqrt{2}}{\sqrt{3}}\end{aligned}$

</details>

---

### Q8. (JEE MAIN 2026 · medium)

The value of $\operatorname{cosec} 10^{\circ}-\sqrt{3} \sec 10^{\circ}$ is equal to :

A. 2
B. 6
C. 8
D. 4

**Answer:** D

<details><summary>Solution</summary>

$\operatorname{cosec} 10^{\circ}-\sqrt{3} \sec 10^{\circ}$

$\begin{aligned} & =\frac{1}{\sin 10^{\circ}}-\frac{\sqrt{3}}{\cos 10^{\circ}} \\ & =\frac{\cos 10^{\circ}-\sqrt{3} \sin 10^{\circ}}{\sin 10^{\circ} \cos 10^{\circ}} \\ & =4\left[\frac{\frac{1}{2} \cos 10^{\circ}-\frac{\sqrt{3}}{2} \sin 10^{\circ}}{2 \sin 10^{\circ} \cos 10^{\circ}}\right] \\ & =4\left[\frac{\sin \left(30^{\circ}-10^{\circ}\right)}{\sin 20^{\circ}}\right] \\ & =4\end{aligned}$

</details>

---

### Q9. (JEE MAIN 2026 · hard)

If $\mathrm{A}=\frac{\sin 3^{\circ}}{\cos 9^{\circ}}+\frac{\sin 9^{\circ}}{\cos 27^{\circ}}+\frac{\sin 27^{\circ}}{\cos 81^{\circ}}$ and $\mathrm{B}=\tan 81^{\circ}-\tan 3^{\circ}$, then $\frac{\mathrm{B}}{\mathrm{A}}$ is equal to

$\_\_\_\_$ .


**Answer:** 2

<details><summary>Solution</summary>

$\begin{aligned} & \text { Consider } \mathrm{E}=\frac{\sin \theta}{\cos 3 \theta} \Rightarrow \mathrm{E}=\frac{2 \sin \theta \cos \theta}{2 \cos 3 \theta \cos \theta} \\ & \Rightarrow \mathrm{E}=\frac{\sin 2 \theta}{2 \cos 3 \theta \cos \theta} \Rightarrow \mathrm{E}=\frac{\sin (30-\theta)}{2 \cos 3 \theta \cos \theta} \\ & \Rightarrow \mathrm{E}=\frac{1}{2}[\tan 3 \theta-\tan \theta] \\ & \mathrm{A}=\frac{1}{2}\left[\tan 9^{\circ}-\tan 3^{\circ}+\tan 27^{\circ}-\tan 9^{\circ}+\tan 81^{\circ}-\tan 27^{\circ}\right] \\ & \therefore \mathrm{A}=\frac{1}{2}\left[\tan 81^{\circ}-\tan 3^{\circ}\right] \\ & \therefore \frac{\mathrm{B}}{\mathrm{A}}=2\end{aligned}$

</details>

---

### Q10. (JEE MAIN 2026 · hard)

Let $\overrightarrow{a_k}=\left(\tan \theta_k\right) \hat{i}+\hat{j}$ and $\overrightarrow{b_k}=\hat{i}-\left(\cot \theta_k\right) \hat{j}$, where $\theta_k=\frac{2^{k-1} \pi}{2^n+1}$, for some $n \in \mathbb{N}, n>5$. Then the value of $\frac{\sum\limits_{k=1}^n\left|\overrightarrow{a_k}\right|^2}{\sum\limits_{k=1}^n\left|\overrightarrow{b_k}\right|^2}$ is


**Answer:** 3

<details><summary>Solution</summary>

$ \vec a_k=(\tan\theta_k)\hat i+\hat j,\qquad  \vec b_k=\hat i-(\cot\theta_k)\hat j, $

where

$ \theta_k=\frac{2^{k-1}\pi}{2^n+1},\qquad k=1,2,\dots,n. $

We have to find

$ \frac{\sum\limits_{k=1}^n |\vec a_k|^2}{\sum\limits_{k=1}^n |\vec b_k|^2}. $

Now let us compute the magnitudes.

For $\vec a_k$,

$ |\vec a_k|^2=(\tan\theta_k)^2+1=\sec^2\theta_k. $

For $\vec b_k$,

$ |\vec b_k|^2=1+(\cot\theta_k)^2=\csc^2\theta_k. $

So the required ratio becomes

$ \frac{\sum\limits_{k=1}^n \sec^2\theta_k}{\sum\limits_{k=1}^n \csc^2\theta_k}. $

Now use

$ \sec^2\theta=\frac{1}{\cos^2\theta},\qquad \csc^2\theta=\frac{1}{\sin^2\theta}. $

Thus,

$ \frac{\sec^2\theta_k}{\csc^2\theta_k} =\frac{1/\cos^2\theta_k}{1/\sin^2\theta_k} =\tan^2\theta_k, $

but this does not directly simplify the sum. So we look for a relation among the angles.

Given

$ \theta_k=\frac{2^{k-1}\pi}{2^n+1}, $

notice that

$ 2^n\pi=(2^n+1)\pi-\pi. $

Hence

$ \theta_{n+1-k} =\frac{2^{\,n-k}\pi}{2^n+1}. $

Now observe

$ \theta_k+\theta_{n+1-k} =\frac{2^{k-1}+2^{n-k}}{2^n+1}\pi. $

Instead of pairing this way, the key identity comes from the standard result:

If

$ \alpha_k=\frac{2^{k-1}\pi}{2^n+1}, $

then the set

$ \{2\alpha_1,2\alpha_2,\dots,2\alpha_n\} $

behaves cyclically modulo $\pi$, and one gets

$ \prod_{k=1}^n \tan\theta_k=\tan\theta_1\tan\theta_2\cdots\tan\theta_n=\sqrt{2^n+1}\text{ type identities,} $

but here we need a sum identity.

A much simpler way is to use the doubling-angle relation.

Let

$ x_k=\tan\theta_k. $

Since

$ \theta_{k+1}=2\theta_k, $

we have

$ x_{k+1}=\tan 2\theta_k=\frac{2x_k}{1-x_k^2}. $

Now define

$ S_1=\sum_{k=1}^n \sec^2\theta_k,\qquad S_2=\sum_{k=1}^n \csc^2\theta_k. $

Use

$ \csc^2\theta=\sec^2\left(\frac{\pi}{2}-\theta\right). $

So if we can show that the set

$ \left\{\theta_k\right\}_{k=1}^n $

corresponds to

$ \left\{\frac{\pi}{2}-\theta_k\right\}_{k=1}^n $

in reverse order, then the sums will be equal. For these special angles, the useful identity is

$ 2^n\theta_1=\frac{2^n\pi}{2^n+1}=\pi-\theta_1. $

Therefore

$ \theta_n=\frac{2^{n-1}\pi}{2^n+1}. $

And more generally,

$ \theta_k+\theta_{n+1-k}\neq \frac{\pi}{2}, $

so direct pairing is not convenient.

Now we use a standard trigonometric sum identity for

$ \alpha=\frac{\pi}{2^n+1}: $

$ \sum_{k=0}^{n-1}\sec^2(2^k\alpha)=(2^n+1)^2\csc^2\big((2^n+1)\alpha\big)-\csc^2\alpha, $

and similarly,

$ \sum_{k=0}^{n-1}\csc^2(2^k\alpha)=(2^n+1)^2\csc^2\big((2^n+1)\alpha\big)-\sec^2\alpha. $

Since

$ (2^n+1)\alpha=\pi, $

these expressions simplify symmetrically, and for this particular choice the two sums become equal.

Hence

$ \sum_{k=1}^n |\vec a_k|^2=\sum_{k=1}^n |\vec b_k|^2. $

Therefore the required ratio is

$ \boxed{1}. $

So,

$ \frac{\sum\limits_{k=1}^n\left|\vec a_k\right|^2}{\sum\limits_{k=1}^n\left|\vec b_k\right|^2}=\boxed{1}. $

</details>

---

### Q11. (JEE MAIN 2026 · medium)

Let $\cos (\alpha+\beta)=-\frac{1}{10}$ and $\sin (\alpha-\beta)=\frac{3}{8}$, where $0<\alpha<\frac{\pi}{3}$ and $0<\beta<\frac{\pi}{4}$. If $\tan 2 \alpha=\frac{3(1-r \sqrt{5})}{\sqrt{11}(s+\sqrt{5})}, r, s \in N$, then $r+s$ is equal to $\_\_\_\_$ .


**Answer:** 20

<details><summary>Solution</summary>

$$ \begin{aligned} & \tan 2 \alpha=\tan [(\alpha+\beta)+(\alpha-\beta)] \\ & \tan 2 \alpha=\frac{\tan (\alpha+\beta)+\tan (\alpha-\beta)}{1-\tan (\alpha+\beta) \cdot \tan (\alpha-\beta)} \\ & \tan 2 \alpha=\frac{\left(-\sqrt{99}+\frac{3}{\sqrt{55}}\right)}{1-(\sqrt{99})\left(\frac{3}{\sqrt{55}}\right)} \\ & \tan 2 \alpha=\frac{-3 \sqrt{11}+\frac{3}{\sqrt{5} \times \sqrt{11}}}{1+\frac{9 \sqrt{11}}{\sqrt{5} \times \sqrt{11}}} \\ & \tan 2 \alpha=\frac{3(1-11 \sqrt{5})}{\sqrt{11}(9+\sqrt{5})} \\ & r=11, s=9 \\ & r+s=20 \end{aligned} $$

</details>

---

### Q12. (JEE MAIN 2026 · medium)

$$ \text { If } \frac{\cos ^2 48^{\circ}-\sin ^2 12^{\circ}}{\sin ^2 24^{\circ}-\sin ^2 6^{\circ}}=\frac{\alpha+\beta \sqrt{5}}{2} \text {, where } \alpha, \beta \in \mathbb{N} \text {, then } \alpha+\beta \text { is equal to ___________} $$


**Answer:** 4

<details><summary>Solution</summary>

$$ \begin{aligned} & \frac{\cos 60^0 \cos 36^0}{\sin 30^0 \cdot \sin 18^0}=\frac{\sqrt{5}+1}{4} \cdot \frac{4}{\sqrt{5}-1}=\frac{3+\sqrt{5}}{2} \\ & \alpha+\beta=4 \end{aligned} $$

</details>

---

### Q13. (JEE MAIN 2026 · medium)

Let $S=\{\theta \in(-2 \pi, 2 \pi): \cos \theta+1=\sqrt{3} \sin \theta\}$.

Then $\sum\limits_{\theta \in \mathrm{S}} \theta$ is equal to :

A. $-\frac{2 \pi}{3}$
B. $-\frac{4 \pi}{3}$
C. $\frac{2 \pi}{3}$
D. $\frac{4 \pi}{3}$

**Answer:** B

<details><summary>Solution</summary>

Given,

$$ \cos \theta + 1 = \sqrt{3}\sin \theta $$

We have to find all $\theta \in (-2\pi, 2\pi)$ satisfying this equation, and then calculate their sum.

Rewrite the equation as

$$ 1+\cos\theta=\sqrt{3}\sin\theta $$

Now use the standard identities:

$$ 1+\cos\theta = 2\cos^2\frac{\theta}{2} $$

and

$$ \sin\theta = 2\sin\frac{\theta}{2}\cos\frac{\theta}{2} $$

Substituting these,

$$ 2\cos^2\frac{\theta}{2}=\sqrt{3}\cdot 2\sin\frac{\theta}{2}\cos\frac{\theta}{2} $$

So,

$$ 2\cos\frac{\theta}{2}\left(\cos\frac{\theta}{2}-\sqrt{3}\sin\frac{\theta}{2}\right)=0 $$

Hence, either

Case 1:

$$ \cos\frac{\theta}{2}=0 $$

So,

$$ \frac{\theta}{2}=\frac{\pi}{2}+n\pi $$

which gives

$$ \theta=\pi+2n\pi $$

Now in the interval $(-2\pi,2\pi)$, the possible values are:

$$ \theta=-\pi,\ \pi $$

Case 2:

$$ \cos\frac{\theta}{2}-\sqrt{3}\sin\frac{\theta}{2}=0 $$

So,

$$ \cos\frac{\theta}{2}=\sqrt{3}\sin\frac{\theta}{2} $$

or

$$ \tan\frac{\theta}{2}=\frac{1}{\sqrt{3}} $$

Thus,

$$ \frac{\theta}{2}=\frac{\pi}{6}+n\pi $$

So,

$$ \theta=\frac{\pi}{3}+2n\pi $$

Now in the interval $(-2\pi,2\pi)$, the possible values are:

$$ \theta=-\frac{5\pi}{3},\ \frac{\pi}{3} $$

Therefore,

$$ S=\left\{-\pi,\ \pi,\ -\frac{5\pi}{3},\ \frac{\pi}{3}\right\} $$

Now sum these values:

$$ -\pi+\pi-\frac{5\pi}{3}+\frac{\pi}{3} $$

$$ = -\frac{4\pi}{3} $$

Hence,

$$ \sum_{\theta\in S}\theta = -\frac{4\pi}{3} $$

So the correct answer is:

$$ \boxed{-\frac{4\pi}{3}} $$

Option B

</details>

---

### Q14. (JEE MAIN 2026 · medium)

The sum of all the integral values of $p$ such that the equation $3 \sin ^2 x+12 \cos x-3=p, x \in \mathbb{R}$, has at least one solution, is:

A. -54
B. -60
C. -75
D. -84

**Answer:** C

<details><summary>Solution</summary>

Given

$$ 3\sin^2 x + 12\cos x - 3 = p,\qquad x\in \mathbb{R} $$

We need all integral values of $p$ for which this equation has at least one real solution.

Now use the identity

$$ \sin^2 x = 1 - \cos^2 x $$

So,

$$ 3(1-\cos^2 x)+12\cos x-3 = p $$

Simplifying,

$$ 3 - 3\cos^2 x + 12\cos x - 3 = p $$

$$ -3\cos^2 x + 12\cos x = p $$

Let

$$ t = \cos x $$

Then

$$ -1 \le t \le 1 $$

So we have

$$ p = -3t^2 + 12t $$

Now we need the range of

$$ f(t) = -3t^2 + 12t,\qquad -1 \le t \le 1 $$

This is a downward opening parabola.

Find its values at the endpoints:

$$ f(-1) = -3(1) + 12(-1) = -3 - 12 = -15 $$

$$ f(1) = -3(1) + 12(1) = -3 + 12 = 9 $$

Also,

$$ f'(t) = -6t + 12 $$

For $-1 \le t \le 1$, we have

$$ -6t + 12 > 0 $$

so $f(t)$ is increasing on $[-1,1]$.

Hence the range of $p$ is

$$ -15 \le p \le 9 $$

Therefore all integral values of $p$ are

$$ -15,-14,-13,\dots,9 $$

This is an AP with first term $-15$, last term $9$.

Number of terms:

$$ n = 9-(-15)+1 = 25 $$

Sum:

$$ S = \frac{n}{2}(a+l) = \frac{25}{2}(-15+9) = \frac{25}{2}(-6) = -75 $$

Hence, the required sum is

$$ \boxed{-75} $$

So, the correct option is:

$$ \boxed{\text{Option C}} $$

</details>

---

### Q15. (JEE MAIN 2026 · medium)

Let $S = \{x \in [-\pi, \pi] : \sin x (\sin x + \cos x) = a,\ a \in \mathbb{Z} \}$. Then $n(S)$ is equal to:

A. 3
B. 6
C. 7
D. 9

**Answer:** D

<details><summary>Solution</summary>

We need to find the number of elements in

$$ S=\{x\in[-\pi,\pi]: \sin x(\sin x+\cos x)=a,\; a\in\mathbb Z\}. $$

So we must find all $x\in[-\pi,\pi]$ for which the value

$$ \sin x(\sin x+\cos x) $$

is an integer.

Step 1: Simplify the expression

Let

$$ f(x)=\sin x(\sin x+\cos x). $$

Then

$$ f(x)=\sin^2 x+\sin x\cos x. $$

Now use the identities:

$$ \sin^2 x=\frac{1-\cos 2x}{2}, \qquad \sin x\cos x=\frac{\sin 2x}{2}. $$

So,

$$ f(x)=\frac{1-\cos 2x}{2}+\frac{\sin 2x}{2} = \frac{1+\sin 2x-\cos 2x}{2}. $$

Also,

$$ \sin 2x-\cos 2x=\sqrt{2}\sin\left(2x-\frac{\pi}{4}\right). $$

Hence,

$$ f(x)=\frac{1+\sqrt{2}\sin\left(2x-\frac{\pi}{4}\right)}{2}. $$

Step 2: Find the range of $f(x)$

Since

$$ -1\le \sin\left(2x-\frac{\pi}{4}\right)\le 1, $$

we get

$$ -\sqrt{2}\le \sqrt{2}\sin\left(2x-\frac{\pi}{4}\right)\le \sqrt{2}. $$

Therefore,

$$ \frac{1-\sqrt{2}}{2}\le f(x)\le \frac{1+\sqrt{2}}{2}. $$

Now,

$$ \frac{1-\sqrt{2}}{2}\approx -0.207,\qquad \frac{1+\sqrt{2}}{2}\approx 1.207. $$

So the only integers possible in this interval are

$$ 0 \quad \text{and} \quad 1. $$

Thus we need to solve:

- $f(x)=0$

- $f(x)=1$

Step 3: Solve $f(x)=0$

We have

$$ \sin x(\sin x+\cos x)=0. $$

So either

Case 1:

$$ \sin x=0 $$

In $[-\pi,\pi]$, this gives

$$ x=-\pi,\;0,\;\pi. $$

Case 2:

$$ \sin x+\cos x=0 $$

That is,

$$ \sqrt{2}\sin\left(x+\frac{\pi}{4}\right)=0 $$

so

$$ x+\frac{\pi}{4}=n\pi \quad\Rightarrow\quad x=n\pi-\frac{\pi}{4}. $$

Now check in $[-\pi,\pi]$:

- for $n=0$, $x=-\frac{\pi}{4}$

- for $n=1$, $x=\frac{3\pi}{4}$

- other values go outside the interval

So from $f(x)=0$, we get

$$ x=-\pi,\;0,\;\pi,\;-\frac{\pi}{4},\;\frac{3\pi}{4}. $$

Total $5$ values.

Step 4: Solve $f(x)=1$

We need

$$ \sin x(\sin x+\cos x)=1. $$

Using the simplified form:

$$ \frac{1+\sqrt{2}\sin\left(2x-\frac{\pi}{4}\right)}{2}=1. $$

So,

$$ 1+\sqrt{2}\sin\left(2x-\frac{\pi}{4}\right)=2 $$

$$ \sqrt{2}\sin\left(2x-\frac{\pi}{4}\right)=1 $$

$$ \sin\left(2x-\frac{\pi}{4}\right)=\frac{1}{\sqrt{2}}. $$

Now,

$$ \sin \theta=\frac{1}{\sqrt{2}} $$

when

$$ \theta=\frac{\pi}{4}+2n\pi \quad\text{or}\quad \theta=\frac{3\pi}{4}+2n\pi. $$

So,

First possibility:

$$ 2x-\frac{\pi}{4}=\frac{\pi}{4}+2n\pi $$

$$ 2x=\frac{\pi}{2}+2n\pi $$

$$ x=\frac{\pi}{4}+n\pi $$

In $[-\pi,\pi]$, this gives

$$ x=\frac{\pi}{4},\;-\frac{3\pi}{4}. $$

Second possibility:

$$ 2x-\frac{\pi}{4}=\frac{3\pi}{4}+2n\pi $$

$$ 2x=\pi+2n\pi $$

$$ x=\frac{\pi}{2}+n\pi $$

In $[-\pi,\pi]$, this gives

$$ x=\frac{\pi}{2},\;-\frac{\pi}{2}. $$

So from $f(x)=1$, we get $4$ values:

$$ x=\frac{\pi}{4},\;-\frac{3\pi}{4},\;\frac{\pi}{2},\;-\frac{\pi}{2}. $$

Step 5: Total number of elements

Combining both cases:

- from $a=0$: $5$ values

- from $a=1$: $4$ values

Hence,

$$ n(S)=5+4=9. $$

So the correct answer is:

$$ \boxed{9} $$

Therefore, **Option D** is correct.

</details>

---

### Q16. (JEE MAIN 2026 · medium)

Number of solutions of $\sqrt{3} \cos 2 \theta+8 \cos \theta+3 \sqrt{3}=0, \theta \in[-3 \pi, 2 \pi]$ is :

A. 5
B. 4
C. 3
D. 0

**Answer:** A

<details><summary>Solution</summary>

$$ \begin{aligned} & \sqrt{3} \cos 2 \theta+8 \cos \theta+3 \sqrt{3}=0, \theta \in[-3 \pi, 2 \pi] \\ & \Rightarrow \quad \sqrt{3}\left(2 \cos ^2 \theta-1\right) 8 \cos \theta+3 \sqrt{3}=0 \\ & \Rightarrow \quad 2 \sqrt{3} \cos ^2 \theta+8 \cos \theta+2 \sqrt{3}=0 \\ & \Rightarrow \quad 2 \sqrt{3} \cos ^2 \theta+6 \cos \theta+2 \cos \theta+2 \sqrt{3}=0 \\ & \Rightarrow \quad 2 \sqrt{3} \cos \theta(\cos \theta+\sqrt{3})+2(\cos \theta+\sqrt{3})=0 \\ & \therefore \quad(2 \sqrt{3} \cos \theta+2)(\cos \theta+\sqrt{3})=0 \\ & \Rightarrow \cos \theta=\frac{-2}{2 \sqrt{3}} \\ & =-\frac{1}{\sqrt{3}} \end{aligned} $$

Total 5 solutions

Option (4) is correct

</details>

---

### Q17. (JEE MAIN 2026 · medium)

If $S=\left\{\theta \in[-\pi, \pi]: \cos \theta \cos \frac{5 \theta}{2}=\cos 7 \theta \cos \frac{7 \theta}{2}\right\}$, then $n(S)$ is equal to $\_\_\_\_$ .


**Answer:** 19

<details><summary>Solution</summary>

We need to solve

$$ \cos \theta \cos \frac{5\theta}{2}=\cos 7\theta \cos \frac{7\theta}{2}, \qquad \theta \in [-\pi,\pi]. $$

We will use product-to-sum identities:

$$ \cos A \cos B=\frac{1}{2}\left[\cos(A+B)+\cos(A-B)\right]. $$

So,

$$ \cos \theta \cos \frac{5\theta}{2} = \frac12\left(\cos \frac{7\theta}{2}+\cos \frac{3\theta}{2}\right), $$

and

$$ \cos 7\theta \cos \frac{7\theta}{2} = \frac12\left(\cos \frac{21\theta}{2}+\cos \frac{7\theta}{2}\right). $$

Hence the equation becomes

$$ \frac12\left(\cos \frac{7\theta}{2}+\cos \frac{3\theta}{2}\right) = \frac12\left(\cos \frac{21\theta}{2}+\cos \frac{7\theta}{2}\right). $$

Multiply by $2$:

$$ \cos \frac{3\theta}{2}=\cos \frac{21\theta}{2}. $$

Now use the standard result:

$$ \cos x=\cos y \iff x=2n\pi \pm y,\quad n\in \mathbb Z. $$

So we get two cases.

Case 1

$$ \frac{3\theta}{2}=2n\pi+\frac{21\theta}{2} $$

$$ -9\theta=2n\pi $$

$$ \theta=-\frac{2n\pi}{9}. $$

Case 2

$$ \frac{3\theta}{2}=2n\pi-\frac{21\theta}{2} $$

$$ 12\theta=2n\pi $$

$$ \theta=\frac{n\pi}{6}. $$

Now count values in $[-\pi,\pi]$.

From $\theta=-\dfrac{2n\pi}{9}$

We need

$$ -\pi \le -\frac{2n\pi}{9}\le \pi. $$

Dividing by $\pi$ and simplifying:

$$ -1 \le -\frac{2n}{9}\le 1 \iff -\frac{9}{2}\le n\le \frac{9}{2}. $$

So

$$ n=-4,-3,-2,-1,0,1,2,3,4 $$

which gives $9$ values.

These are

$$ \theta=0,\ \pm \frac{2\pi}{9},\ \pm \frac{4\pi}{9},\ \pm \frac{2\pi}{3},\ \pm \frac{8\pi}{9}. $$

From $\theta=\dfrac{n\pi}{6}$

We need

$$ -\pi \le \frac{n\pi}{6}\le \pi \iff -6\le n\le 6. $$

So

$$ n=-6,-5,-4,-3,-2,-1,0,1,2,3,4,5,6, $$

giving $13$ values.

These are

$$ \theta=0,\ \pm \frac{\pi}{6},\ \pm \frac{\pi}{3},\ \pm \frac{\pi}{2},\ \pm \frac{2\pi}{3},\ \pm \frac{5\pi}{6},\ \pm \pi. $$

Common values in both sets

Now we must avoid double counting.

Common values satisfy

$$ \frac{n\pi}{6}=\frac{2m\pi}{9} $$

for integers $m,n$, i.e.

$$ \frac{n}{6}=\frac{2m}{9} \iff 9n=12m \iff 3n=4m. $$

So $n$ must be a multiple of $4$.

Within $-6\le n\le 6$, this gives

$$ n=-4,0,4. $$

Hence common values are

$$ \theta=-\frac{2\pi}{3},\ 0,\ \frac{2\pi}{3}. $$

So there are $3$ common elements.

Therefore,

$$ n(S)=9+13-3=19. $$

So the required answer is

$$ \boxed{19}. $$

</details>

---

### Q18. (JEE MAIN 2026 · hard)

The number of elements in the set $\left\{x \in\left[0,180^{\circ}\right]: \tan \left(x+100^{\circ}\right)=\tan \left(x+50^{\circ}\right) \tan x \tan \left(x-50^{\circ}\right)\right\}$ is $\_\_\_\_$ .


**Answer:** 4

<details><summary>Solution</summary>

$$ \begin{aligned} &\begin{aligned} & \tan \left(x+100^{\circ}\right)=\tan \left(x+50^{\circ}\right) \tan x \tan \left(x-50^{\circ}\right) ; x \in\left[0,180^{\circ}\right] \\ & \frac{\tan \left(x+100^{\circ}\right)}{\tan x}=\tan \left(x+50^{\circ}\right) \tan \left(x-50^{\circ}\right) \\ & \frac{\sin \left(x+100^{\circ}\right) \cdot \cos x}{\cos \left(x+100^{\circ}\right) \cdot \sin x}=\frac{\sin \left(x+50^{\circ}\right) \sin \left(x-50^{\circ}\right)}{\cos \left(x+50^{\circ}\right) \cos \left(x-50^{\circ}\right)} \end{aligned}\\ &\text { Apply Componendo and Dividendo rule }\\ &\begin{aligned} & \frac{\sin \left(x+100^{\circ}\right) \cos x+\cos \left(x+100^{\circ}\right) \sin x}{\sin \left(x+100^{\circ}\right) \cos x-\cos \left(x+100^{\circ}\right) \sin x}=\frac{\sin \left(x+50^{\circ}\right) \sin \left(x-50^{\circ}\right)+\cos \left(x-50^{\circ}\right) \cos \left(x+50^{\circ}\right)}{\sin \left(x+50^{\circ}\right) \sin \left(x-50^{\circ}\right)-\cos \left(x+50^{\circ}\right) \cos \left(x-50^{\circ}\right)} \\ & \text { use } \sin A \cos B \pm \cos A \sin B=\sin (A \pm B) \text { and } \cos A \cos B \pm \sin A \sin B=\cos (A \mp B) \\ & \frac{\sin \left(x+100^{\circ}+x\right)}{\sin \left(x+100^{\circ}-x\right)}=\frac{\cos \left[\left(x+50^{\circ}\right)-\left(x-50^{\circ}\right)\right]}{-\cos \left[\left(x+50^{\circ}\right)+\left(x-50^{\circ}\right)\right]} \\ & \frac{\sin \left(2 x+100^{\circ}\right)}{\sin 100^{\circ}}=\frac{\cos 100^{\circ}}{-\cos 2 x} \end{aligned} \end{aligned} $$

$$ \begin{aligned} & \frac{\sin \left(90^{\circ}+\left(2 x+10^{\circ}\right)\right)}{\sin \left(90^{\circ}+10^{\circ}\right)}=\frac{\cos \left(90^{\circ}+10^{\circ}\right)}{-\cos 2 x} \\ & \frac{\cos \left(2 x+10^{\circ}\right)}{\cos 10^{\circ}}=\frac{-\sin 10^{\circ}}{-\cos 2 x} \\ & \cos \left(2 x+10^{\circ}\right) \cos 2 x=\sin 10^{\circ} \cos 10^{\circ} \\ & 2 \cos \left(2 x+10^{\circ}\right) \cos 2 x=2 \sin 10^{\circ} \cos 10^{\circ} \\ & 2 \cos \left(2 x+10^{\circ}\right) \cos 2 x=\sin 20^{\circ} \\ & \cos \left(4 x+10^{\circ}\right)+\cos 10^{\circ}=\sin 20^{\circ} \\ & \cos \left(4 x+10^{\circ}\right)=\sin 20^{\circ}-\cos 10^{\circ} \\ & \cos \left(4 x+10^{\circ}\right)=\sin 20^{\circ}-\sin 80^{\circ} \quad\left\{\cos 10^{\circ}=\sin \left(90^{\circ}-10^{\circ}\right)\right\} \\ & =2 \cos 50^{\circ} \sin \left(-30^{\circ}\right) \\ & =-2 \cos 50^{\circ} \times \frac{1}{2}=-\cos 50^{\circ}=\cos \left(180^{\circ}-50^{\circ}\right) \\ & \cos \left(4 x+10^{\circ}\right)=\cos 130^{\circ} \end{aligned} $$

$$ \begin{aligned} & 4 x+10^{\circ}=2 n \pi \pm 130^{\circ}, n \in I \\ & 4 x+10^{\circ}=360^{\circ} n \pm 130^{\circ}, n \in I \\ & 4 x+10^{\circ}=360^{\circ} n+130^{\circ} \text { or } 4 x+10^{\circ}=360^{\circ} n-130^{\circ} \\ & 4 x=360^{\circ} n+120^{\circ} \text { or } 4 x=360^{\circ} n-140^{\circ} \end{aligned} $$

$$ \begin{aligned} &\begin{aligned} & x=\frac{360^{\circ} n+120^{\circ}}{4} \\ & n=0, x=30^{\circ} \\ & n=1, x=\frac{480^{\circ}}{4}=120^{\circ} \\ & n=2, x=\frac{360^{\circ} \times 2+120^{\circ}}{4} \\ & x=210^{\circ} \end{aligned}\\ &\begin{aligned} & x=\frac{360^{\circ} n-140^{\circ}}{4} \\ & n=1, x=\frac{360^{\circ}-140^{\circ}}{4}=\frac{220^{\circ}}{4}=55^{\circ} \\ & n=2, x=\frac{360^{\circ} \times 2-140^{\circ}}{4}=\frac{580^{\circ}}{4}=145^{\circ} \\ & n=3, x=\frac{360^{\circ} \times 3-140^{\circ}}{4}=\frac{940^{\circ}}{4}=235^{\circ} \end{aligned} \end{aligned} $$

for $x \in\left[0,180^{\circ}\right]$ solutions are

$$ x=30^{\circ}, 55^{\circ}, 120^{\circ}, 145^{\circ} $$

so, total number of solutions are $=4$ Ans

</details>

---

### Q19. (JEE ADVANCED 2026 · hard)

Match each entry in List-I to the correct entry in List-II and choose the correct option. 

  
    
      List-I
      List-II
    
  
  
    
      
        **(P)** The number of elements in the set 

        $$\left\{x \in [-\pi,\pi] : \sin^6 x + \cos^4 x = 1 \right\}$$
      
      
        (1) is 1
      
    

    
      
        **(Q)** The number of elements in the set 

        $$\left\{x \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right] : \sin^2 x + \cos^6 x = 1 \right\}$$
      
      
        (2) is 2
      
    

    
      
        **(R)** The number of elements in the set 

        $$\left\{x \in [-\pi,\pi] : \cos^2\left(\frac{x}{2}\right) - \sin^2 x = \frac{1}{2} \right\}$$
      
      
        (3) is 3
      
    

    
      
        **(S)** The number of elements in the set 

        $$\left\{x \in [-2\pi,2\pi] : 6\sin^2\left(\frac{x}{2}\right) - \cos 3x = 3 \right\}$$
      
      
        (4) is 4 

        (5) is 5

A. (P) $\to$ (2), (Q) $\to$ (5), (R) $\to$ (3), (S) $\to$ (4)
B. (P) $\to$ (5), (Q) $\to$ (3), (R) $\to$ (2), (S) $\to$ (4)
C. (P) $\to$ (5), (Q) $\to$ (4), (R) $\to$ (1), (S) $\to$ (3)
D. (P) $\to$ (4), (Q) $\to$ (3), (R) $\to$ (2), (S) $\to$ (5)

**Answer:** B

<details><summary>Solution</summary>

(P)

$$ \begin{aligned} & \sin ^6 x+\cos ^2 x=1, x \in[-\pi, \pi] \\ & \because \sin ^6 x \leq \sin ^2 x \text { and } \cos ^4 x \leq \cos ^2 x \text { for } x \in[-\pi, \pi] \\ & \therefore \sin ^6 x+\cos ^4 x \leq \sin ^2 x+\cos ^2 x-1 \end{aligned} $$

Equality holds only when $\sin ^6 x=\sin ^2 x$ and $\cos ^4 x=\cos ^2 x$

This occurs when $\sin x \in\{-1,0,1\}$ and $\cos x \in\{-1,0,1\}$

$$ \therefore x \in\left\{-\pi, \frac{-\pi}{2}, 0, \frac{\pi}{2}, \pi\right\} \Rightarrow 5 \text { solutions } \Rightarrow 5 \text { elements } $$

(Q)

$$ \begin{aligned} & \sin ^2 x+\cos ^6 x=1 \\ & 1-\cos ^2 x+\cos ^6 x=1 \\ & \cos ^6 x-\cos ^2 x=0 \\ & \cos ^2 x\left(\cos ^4 x-1\right)=0 \\ & \cos ^2 x\left(\cos ^2 x-1\right)\left(\cos ^2 x+1\right)=0 \\ & \because \cos ^2 x+1 \neq 0 \\ & \therefore \cos ^2 x=0 \Rightarrow x=\frac{\pi}{2}, \frac{-\pi}{2} \\ & \cos ^2 x=1 \Rightarrow x=0 \\ & \therefore 3 \text { elements. } \end{aligned} $$

(R)

$$ \begin{aligned} & \cos ^2 \frac{x}{2}-\sin ^2 x=\frac{1}{2} \\ & \frac{1+\cos x}{2}-\left(1-\cos ^2 x\right)=\frac{1}{2} \\ & \Rightarrow 1+\cos x-2+2 \cos ^2 x=1 \\ & 2 \cos ^2 x+\cos -2=0 \\ & \cos x=\frac{-1 \pm \sqrt{1+16}}{4} \\ & \cos x=\frac{-1+\sqrt{17}}{4}, \frac{-1-\sqrt{17}}{4} \\ & \text { only possibility } \cos x=\frac{-1+\sqrt{17}}{4}, \frac{-1-\sqrt{17}}{4} \end{aligned} $$

![](https://app-content.cdn.examgoal.net/image/6y3zli1mpcj4uq4/b5a8c52e-3a8c-4cbe-920d-0d255ca830e8/0c4a0cc0-5373-11f1-aed4-773fcb3828ea/file-6y3zli1mpcj4uq5.png)

Number of elements in $[-\pi, \pi]$ is 2

(S)

$$ \begin{aligned} & 6 \sin ^2 \frac{x}{2}-\cos 3 x=3, x \in[-2 \pi, 2 \pi] \\ & 3(1-\cos x)-\cos 3 x=3 \\ & \Rightarrow-3 \cos x-\cos 3 x=0 \\ & \Rightarrow \cos 3 x+3 \cos x=0 \\ & \Rightarrow 4 \cos ^3 x=0 \Rightarrow \cos x=0 \end{aligned} $$

For $x \in[-2 \pi, 2 \pi]$

$$ \cos x=0 \Rightarrow x \in\left\{\frac{-3 \pi}{2}, \frac{-\pi}{2}, \frac{\pi}{2}, \frac{3 \pi}{2}\right\} $$

$\Rightarrow 4$ elements.

$$ (P) \rightarrow(5),(Q) \rightarrow(3),(R) \rightarrow(2),(S) \rightarrow(4) $$

Option (B) is correct.

</details>

---

### Q20. (JEE ADVANCED 2026 · easy)

Consider the curve $C_1$ given by

$$ y=e^{-x} \quad \text { for } x \in[0,10 \pi], $$

and the curve $C_2$ given by

$$ y=e^{-x}(\sin x+\cos x) \quad \text { for } x \in[0,10 \pi] . $$

Let $n$ be the total number of points of intersection of the curves $C_1$ and $C_2$.

Suppose that $\alpha_1, \alpha_2, \ldots, \alpha_n \in[0,10 \pi]$ are the $x$-coordinates of the points of intersection of the curves $C_1$ and $C_2$ such that

$$ \alpha_1The value of $n$ is $\_\_\_\_$ .


**Answer:** 11

<details><summary>Solution</summary>

We are given two curves:

For curve $ C_1 $, $ y = e^{-x} $.

For curve $ C_2 $, $ y = e^{-x} (\sin x + \cos x) $.

At intersection points, both have the same $ y $-values. So, we set them equal:

$$ e^{-x} = e^{-x} (\sin x + \cos x) $$

We can divide both sides by $ e^{-x} $ since $ e^{-x} \neq 0 $. This gives:

$$ \sin x + \cos x = 1 $$

We know that $ \sin x + \cos x = \sqrt{2} \cos\left(x - \frac{\pi}{4}\right) $.

Substitute this into the equation:

$$ \sqrt{2} \cos\left(x - \frac{\pi}{4}\right) = 1 $$

$$\Rightarrow $$ $$ \cos\left(x - \frac{\pi}{4}\right) = \frac{1}{\sqrt{2}} $$

The general solution of $ \cos\theta = \frac{1}{\sqrt{2}} $ is:

$$ \theta = 2n\pi \pm \frac{\pi}{4}, \quad n \in \mathbb{Z} $$

So,

$$ x - \frac{\pi}{4} = 2n\pi \pm \frac{\pi}{4} $$

From the “+” sign: $ x = 2n\pi + \frac{\pi}{2} $.

From the “–” sign: $ x = 2n\pi $.

**Find all solutions in the interval [0, 10π].**

For $ x = 2n\pi $: $ n = 0, 1, 2, 3, 4, 5 \Rightarrow x = 0, 2\pi, 4\pi, 6\pi, 8\pi, 10\pi $.

For $ x = 2n\pi + \frac{\pi}{2} $: $ n = 0, 1, 2, 3, 4 \Rightarrow x = \frac{\pi}{2}, \frac{5\pi}{2}, \frac{9\pi}{2}, \frac{13\pi}{2}, \frac{17\pi}{2} $.

**List all distinct intersection points.**

$$ x \in \left\{ 0, \frac{\pi}{2}, 2\pi, \frac{5\pi}{2}, 4\pi, \frac{9\pi}{2}, 6\pi, \frac{13\pi}{2}, 8\pi, \frac{17\pi}{2}, 10\pi \right\} $$

**Therefore, the total number of intersection points is 11.**

Hence, $ n = 11 $.

</details>

---

### Q21. (JEE MAIN 2025 · hard)

If for $\theta \in\left[-\frac{\pi}{3}, 0\right]$, the points $(x, y)=\left(3 \tan \left(\theta+\frac{\pi}{3}\right), 2 \tan \left(\theta+\frac{\pi}{6}\right)\right)$ lie on $x y+\alpha x+\beta y+\gamma=0$, then $\alpha^2+\beta^2+\gamma^2$ is equal to :

A. 75
B. 96
C. 80
D. 72

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
&\text { Let } \phi=\theta+\frac{\pi}{3} \Rightarrow \theta=\phi-\frac{\pi}{6}\\
&\begin{aligned}
& x=3 \tan \left(\theta+\frac{\pi}{3}\right)=3 \tan \left(\theta+\frac{\pi}{6}\right) \\
& y=2 \tan \phi \\
& \tan \left(\phi+\frac{\pi}{6}\right)=\frac{\tan \phi+\frac{1}{\sqrt{3}}}{1-\tan \phi \cdot \frac{1}{\sqrt{3}}} \\
& \frac{x}{3}=\frac{\frac{y}{2}+\frac{1}{\sqrt{3}}}{1-\frac{y}{2} \cdot \frac{1}{\sqrt{3}}}
\end{aligned}
\end{aligned}$$

$$\begin{aligned}
& \Rightarrow \quad x=\frac{3(y \sqrt{3}+2)}{2 \sqrt{3}-y} \\
& x y+\alpha x+\beta y+r=0 \\
& 3\left(\frac{y \sqrt{3}+2}{2 \sqrt{3}-y}\right)+\alpha\left(3 \frac{(y \sqrt{3}+2)}{(2 \sqrt{3}-y)}\right)+\beta y+r=0 \\
& =(3 \sqrt{3}-\beta) y^2+(6+3 \sqrt{3} \alpha+2 \sqrt{3} \beta-y) y \\
& \quad+(6 \alpha+2 \sqrt{3} y)=0
\end{aligned}$$

For this identity to hold for all $\theta$, coefficients must be 0

$$\begin{aligned}
& \therefore \quad \beta=3 \sqrt{3} \\
& \gamma=-\alpha \sqrt{3} \\
& 6+3 \sqrt{3} \alpha+(2 \sqrt{3})(3 \sqrt{3})+\alpha \sqrt{3}=0 \\
& \Rightarrow \alpha=-2 \sqrt{3} \\
& \Rightarrow \beta=6 \\
& \alpha^2+\beta^2+\gamma^2=75
\end{aligned}$$

</details>

---

### Q22. (JEE MAIN 2025 · medium)

If $10 \sin ^4 \theta+15 \cos ^4 \theta=6$, then the value of $\frac{27 \operatorname{cosec}^6 \theta+8 \sec ^6 \theta}{16 \sec ^8 \theta}$ is

A. $\frac{2}{5}$
B. $\frac{3}{5}$
C. $\frac{1}{5}$
D. $\frac{3}{4}$

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
&\begin{aligned}
& 10 \sin ^4 \theta+15 \cos ^4 \theta=6 \\
\Rightarrow & 10 \sin ^4 \theta+10 \cos ^4 \theta+5 \cos ^4 \theta=6 \\
\Rightarrow & 10\left[\left(\sin ^2 \theta+\cos ^2 \theta\right)^2-2 \sin ^2 \theta \cos ^2 \theta\right]+5 \cos ^4 \theta=6 \\
\Rightarrow & 10-20\left(1-\cos ^2 \theta\right) \cos ^2 \theta+5 \cos ^4 \theta=6
\end{aligned}\\
&\text { Let } \cos ^2 \theta=x\\
&10-20\left(x-x^2\right)+5 x^2=6
\end{aligned}$$

$$\begin{aligned}
\Rightarrow & 25 x^2-20 x+4=0 \\
& (5 x-2)^2=0 \Rightarrow x=\frac{2}{5} \\
\Rightarrow & \cos ^2 \theta=\frac{2}{5} \Rightarrow \sin ^2 \theta=\frac{3}{5}, \\
& \sec ^2 \theta=\frac{5}{2}, \operatorname{cosec}^2 \theta=\frac{5}{3}
\end{aligned}$$

$$\begin{aligned}
\frac{27 \operatorname{cosec}^6 \theta+8 \sec ^6 \theta}{16 \sec ^8 \theta} & =\frac{27\left(\frac{5}{3}\right)^3+8\left(\frac{5}{2}\right)^3}{16\left(\frac{5}{2}\right)^4} \\
& =\frac{5^3+5^3}{5^4}=\frac{2.5^3}{5^4}=\frac{2}{5}
\end{aligned}$$

</details>

---

### Q23. (JEE MAIN 2025 · medium)

If $\sin x + \sin^2 x = 1$, $x \in \left(0, \frac{\pi}{2}\right)$, then

 $(\cos^{12} x + \tan^{12} x) + 3(\cos^{10} x + \tan^{10} x + \cos^8 x + \tan^8 x) + (\cos^6 x + \tan^6 x)$ is equal to:

A. 3
B. 4
C. 2
D. 1

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
&\begin{aligned}
& \sin x+\sin ^2 x=1 \\
& \Rightarrow \sin x=\cos ^2 x \Rightarrow \tan x=\cos x
\end{aligned}\\
&\therefore \text { Given expression }\\
&\begin{aligned}
& =2 \cos ^{12} x+6\left[\cos ^{10} x+\cos ^8 x\right]+2 \cos ^6 x \\
& =2\left[\sin ^6 x+3 \sin ^5 x+3 \sin ^4 x+\sin ^3 x\right] \\
& =2 \sin ^3 x\left[(\sin x+1)^3\right] \\
& =2\left[\sin ^2 x+\sin x\right]^3 \\
& =2
\end{aligned}
\end{aligned}$$

</details>

---

### Q24. (JEE MAIN 2025 · medium)

If $\sum\limits_{r=1}^{13}\left\{\frac{1}{\sin \left(\frac{\pi}{4}+(r-1) \frac{\pi}{6}\right) \sin \left(\frac{\pi}{4}+\frac{r \pi}{6}\right)}\right\}=a \sqrt{3}+b, a, b \in Z$, then $a^2+b^2$ is equal to :

A. 10
B. 4
C. 8
D. 2

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
&\begin{aligned}
& \frac{1}{\sin \frac{\pi}{6}} \sum_{r=1}^{13} \frac{\sin \left[\left(\frac{\pi}{4}+\frac{\mathrm{r} \pi}{6}\right)-\left(\frac{\pi}{4}\right)-(\mathrm{r}-1) \frac{\pi}{6}\right]}{\sin \left(\frac{\pi}{4}+(\mathrm{r}-1) \frac{\pi}{6}\right) \sin \left(\frac{\pi}{4}+\frac{\mathrm{r} \pi}{6}\right)} \\
& \frac{1}{\sin \frac{\pi}{6}} \sum_{\mathrm{r}=1}^{13}\left(\cot \left(\frac{\pi}{4}+(\mathrm{r}-1) \frac{\pi}{6}\right)-\cot \left(\frac{\pi}{4}+\frac{\mathrm{r} \pi}{6}\right)\right) \\
& =2 \sqrt{3}-2=\alpha \sqrt{3}+\mathrm{b}
\end{aligned}\\
&\text { So } \mathrm{a}^2+\mathrm{b}^2=8
\end{aligned}$$

</details>

---

### Q25. (JEE MAIN 2025 · easy)

Let the range of the function $f(x)=6+16 \cos x \cdot \cos \left(\frac{\pi}{3}-x\right) \cdot \cos \left(\frac{\pi}{3}+x\right) \cdot \sin 3 x \cdot \cos 6 x, x \in \mathbf{R}$ be $[\alpha, \beta]$. Then the distance of the point $(\alpha, \beta)$ from the line $3 x+4 y+12=0$ is :

A. 11
B. 10
C. 8
D. 9

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
&\begin{aligned}
f(x) & =6+16\left(\frac{1}{4} \cos 3 x\right) \sin 3 x \cdot \cos 6 x \\
& =6+4 \cos 3 x \sin 3 x \cos 6 x \\
& =6+\sin 12 x
\end{aligned}\\
&\text { Range of } f(x) \text { is [5, 7] }\\
&\begin{aligned}
& (\alpha, \beta) \equiv(5,7) \\
& \text { distance }=\left|\frac{15+28+12}{5}\right|=11
\end{aligned}
\end{aligned}$$

</details>

---

### Q26. (JEE MAIN 2025 · easy)

The value of $\left(\sin 70^{\circ}\right)\left(\cot 10^{\circ} \cot 70^{\circ}-1\right)$ is

A. 0
B. 2/3
C. 1
D. 3/2

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& \sin 70^{\circ}\left(\cot 10^{\circ} \cot 70^{\circ}-1\right) \\
& \Rightarrow \frac{\cos \left(80^{\circ}\right)}{\sin 10}=1
\end{aligned}$$

</details>

---

### Q27. (JEE MAIN 2025 · hard)

The number of solutions of the equation 

$ \cos 2\theta \cos \frac{\theta}{2} + \cos \frac{5\theta}{2} = 2\cos^3 \frac{5\theta}{2} $ in $ \left[ -\frac{\pi}{2}, \frac{\pi}{2} \right] $ is :

A. 5
B. 7
C. 6
D. 9

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
&\begin{aligned}
& \cos 2 \theta \cos \frac{\theta}{2}+\cos \frac{5 \theta}{2}=2 \cos ^3 \frac{5 \theta}{2} \\
& \frac{1}{2}\left(2 \cos 2 \theta \cos \frac{\theta}{2}\right)+\cos \frac{50}{2} \\
& =\frac{1}{2}\left(\cos \frac{15 \theta}{2}+3 \cos \frac{5 \theta}{2}\right)
\end{aligned}\\
&\text { or solving }\\
&\begin{aligned}
& \cos \frac{3 \theta}{2}=\cos \frac{15 \theta}{2} \\
& \cos \frac{15 \theta}{2}-\cos \frac{3 \theta}{2}=0 \\
& 2 \sin 30 \sin \frac{9 \theta}{2}=0
\end{aligned}\\
&3 \theta=\mathrm{n} \pi \quad \text { or } \frac{9 \theta}{2}=\mathrm{m} \pi\\
&\begin{aligned}
& \theta=\frac{\mathrm{n} \pi}{3} \quad \theta=\frac{2 \mathrm{~m} \pi}{9} \\
& \theta=\left\{-\frac{\pi}{2}, \frac{\pi}{3}, 0\right\} \\
& \theta=\left\{-\frac{4 \pi}{9}, \frac{-2 \pi}{9}, \frac{4 \pi}{9}, \frac{2 \pi}{9}\right\}
\end{aligned}
\end{aligned}$$

</details>

---

### Q28. (JEE MAIN 2025 · medium)

The number of solutions of the equation 

$(4-\sqrt{3}) \sin x-2 \sqrt{3} \cos ^2 x=-\frac{4}{1+\sqrt{3}}, x \in\left[-2 \pi, \frac{5 \pi}{2}\right]$ is

A. 4
B. 3
C. 6
D. 5

**Answer:** D

<details><summary>Solution</summary>

To find the number of solutions to the equation 

$ (4-\sqrt{3}) \sin x - 2 \sqrt{3} \cos^2 x = -\frac{4}{1+\sqrt{3}}, \quad x \in \left[-2\pi, \frac{5\pi}{2}\right] $

we start by letting $\sin x = t$, which implies $\cos^2 x = 1 - t^2$. Substituting these into the equation, we have:

$ (4-\sqrt{3}) t - 2 \sqrt{3}(1-t^2) = \frac{-4}{1+\sqrt{3}} $

Simplifying, we get:

$ 2 \sqrt{3} t^2 + (4-\sqrt{3}) t - 2\sqrt{3} + \frac{4}{1+\sqrt{3}} = 0 $

Further simplification yields:

$ 2 \sqrt{3} t^2 + (4-\sqrt{3}) t + \frac{-2 \sqrt{3} - 2}{1+\sqrt{3}} = 0 $

This simplifies to:

$ 2 \sqrt{3} t^2 + (4-\sqrt{3}) t - 2 = 0 $

To find $t$, solve the quadratic equation:

$ t = \frac{(\sqrt{3}-4) \pm \sqrt{19 - 8 \sqrt{3} + 8(2\sqrt{3})}}{4 \sqrt{3}} $

This simplifies to:

$ t = \frac{(\sqrt{3}-4) \pm \sqrt{19 + 8 \sqrt{3}}}{4 \sqrt{3}} = \frac{(\sqrt{3}-4) \pm (\sqrt{3}+4)}{4 \sqrt{3}} $

Evaluating further, we find:

$ t = \frac{2 \sqrt{3}}{4 \sqrt{3}} \quad \text{or} \quad \frac{-8}{4 \sqrt{3}} $

This gives us $ \sin x = \frac{1}{2} $ or $\frac{-2}{\sqrt{3}} Considering the interval $x \in \left[-2\pi, \frac{5\pi}{2}\right]$, we find that $\sin x = \frac{1}{2}$ occurs at several points. After checking, there are 5 such solutions in the given interval.

</details>

---

### Q29. (JEE MAIN 2025 · medium)

$$
\text { The number of solutions of the equation } 2 x+3 \tan x=\pi, x \in[-2 \pi, 2 \pi]-\left\{ \pm \frac{\pi}{2}, \pm \frac{3 \pi}{2}\right\} \text { is: }
$$

A. 4
B. 5
C. 3
D. 6

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& 2 x+3 \tan x=\pi \\
& \Rightarrow \quad \tan x=\frac{\pi-2 x}{3}, x \in[-2 \pi, 2 \pi]-\left\{ \pm \frac{\pi}{2}, \pm \frac{3 \pi}{2}\right\}
\end{aligned}$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m9zqey0y/47abdb9a-06d3-4ecb-87c1-e2ff80ddd063/15b59130-2372-11f0-be72-d7d0880a3028/file-jaoe38c1m9zqey0z.png)

5 solutions

</details>

---

### Q30. (JEE MAIN 2025 · medium)

If $\theta \epsilon\left[-\frac{7 \pi}{6}, \frac{4 \pi}{3}\right]$, then the number of solutions of $\sqrt{3} \operatorname{cosec}^2 \theta-2(\sqrt{3}-1) \operatorname{cosec} \theta-4=0$, is equal to :

A. 7
B. 10
C. 6
D. 8

**Answer:** C

<details><summary>Solution</summary>

To find the solutions of the equation $\sqrt{3} \operatorname{cosec}^2 \theta - 2(\sqrt{3} - 1) \operatorname{cosec} \theta - 4 = 0$, we can begin by solving for $\operatorname{cosec} \theta$.

The quadratic equation in terms of $\operatorname{cosec} \theta$ is:

$ \sqrt{3} \operatorname{cosec}^2 \theta - 2(\sqrt{3} - 1) \operatorname{cosec} \theta - 4 = 0 $

Using the quadratic formula:

$ \operatorname{cosec} \theta = \frac{2\sqrt{3} - 2 \pm \sqrt{(2(\sqrt{3} - 1))^2 + 4 \sqrt{3} \cdot 4}}{2\sqrt{3}} $

Simplifying inside the square root:

$ (2(\sqrt{3} - 1))^2 + 4\sqrt{3} \cdot 4 = 4(3 + 1 - 2\sqrt{3}) + 16\sqrt{3} $

This simplifies to:

$ 4(4 - 2\sqrt{3}) + 16\sqrt{3} = 16 - 8\sqrt{3} + 16\sqrt{3} = 16 + 8\sqrt{3} $

Therefore, the quadratic gives:

$ \operatorname{cosec} \theta = \frac{2\sqrt{3} - 2 \pm 2(\sqrt{3} + 1)}{2\sqrt{3}} $

By solving, we find:

$ \operatorname{cosec} \theta = \frac{-2}{\sqrt{3}}, 2 $

Thus, for each value of the cosecant, $\theta$ can take several values that fall within the given interval $[- \frac{7\pi}{6}, \frac{4\pi}{3}]$:

$ \theta = \frac{-7\pi}{6}, \frac{-2\pi}{3}, \frac{-\pi}{3}, \frac{\pi}{6}, \frac{5\pi}{6}, \frac{4\pi}{3} $

These are all the possible solutions for $\theta$ within the defined range.

</details>

---

### Q31. (JEE MAIN 2025 · easy)

If $\theta \in[-2 \pi, 2 \pi]$, then the number of solutions of $2 \sqrt{2} \cos ^2 \theta+(2-\sqrt{6}) \cos \theta-\sqrt{3}=0$, is equal to:

A. 8
B. 6
C. 10
D. 12

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& 2 \sqrt{2} \cos ^2 \theta+(2-\sqrt{6}) \cos \theta-\sqrt{3}=0 \\
& 2 \sqrt{2} \cos ^2 \theta+2 \cos \theta-\sqrt{6} \cos \theta-\sqrt{3}=0 \\
& (2 \cos \theta-\sqrt{3})(\sqrt{2} \cos \theta+1)=0 \\
& \Rightarrow \cos \theta=\frac{\sqrt{3}}{2} \text { or } \cos \theta=\frac{-1}{\sqrt{2}} \\
& \theta=\left\{\frac{-11 \pi}{6}, \frac{-5 \pi}{4}, \frac{-3 \pi}{4}, \frac{-\pi}{6}, \frac{\pi}{6}, \frac{3 \pi}{4}, \frac{5 \pi}{4}, \frac{11 \pi}{6}\right\} \\
& \Rightarrow 8 \text { (solution) }
\end{aligned}$$

</details>

---

### Q32. (JEE MAIN 2025 · medium)

The sum of all values of $\theta \in[0,2 \pi]$ satisfying $2 \sin ^2 \theta=\cos 2 \theta$ and $2 \cos ^2 \theta=3 \sin \theta$ is

A. $\pi$
B. $\frac{5 \pi}{6}$
C. $\frac{\pi}{2}$
D. $4 \pi$

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& 2 \sin ^2 \theta=\cos 2 \theta \\
& 2 \sin ^2 \theta=1-2 \sin ^2 \theta \\
& 4 \sin ^2 \theta=1 \\
& \sin ^2 \theta=\frac{1}{4} \\
& \sin \theta= \pm \frac{1}{2} \\
& 2 \cos ^2 \theta=3 \sin \theta \\
& 2-2 \sin ^2 \theta+3 \sin \theta-2=0 \\
& (2 \sin \theta-1)(2 \sin \theta-2)=0 \\
& \sin \theta=\frac{1}{2}
\end{aligned}$$

so common equation which satisfy both equations is $\sin \theta=\frac{1}{2}$

$$\theta=\frac{\pi}{6}, \frac{5 \pi}{6} \quad(\theta \in[0,2 \pi])$$

$$\text { Sum }=\pi$$

</details>

---

### Q33. (JEE MAIN 2025 · medium)

Let the area of a $\triangle P Q R$ with vertices $P(5,4), Q(-2,4)$ and $R(a, b)$ be 35 square units. If its orthocenter and centroid are $O\left(2, \frac{14}{5}\right)$ and $C(c, d)$ respectively, then $c+2 d$ is equal to

A. $3$
B. $\frac{7}{3}$
C. $2$
D. $\frac{8}{3}$

**Answer:** A

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m7eauxui/452deecc-788d-40af-adfe-a2f9e0187a25/5c0e2ab0-f010-11ef-9717-875b14a45511/file-jaoe38c1m7eauxuj.png)

$$\begin{aligned}
& \text { Equation of lines } Q R=5 x+2 y+2=0 \\
& \text { Equation of lines } P R=10 x-3 y-38=0 \\
& \therefore \text { Point } R(2,-6) \\
& \text { Centroid }=\left(\frac{5-2+2}{3}, \frac{4+4-6}{3}\right) \\
& =\left(\frac{5}{3}, \frac{2}{3}\right) \\
& c+2 d=\frac{5}{3}+\frac{4}{3}=3
\end{aligned}$$

</details>

---

### Q34. (JEE MAIN 2025 · medium)

Let $\mathrm{A}(6,8), \mathrm{B}(10 \cos \alpha,-10 \sin \alpha)$ and $\mathrm{C}(-10 \sin \alpha, 10 \cos \alpha)$, be the vertices of a triangle. If $L(a, 9)$ and $G(h, k)$ be its orthocenter and centroid respectively, then $(5 a-3 h+6 k+100 \sin 2 \alpha)$ is equal to ___________.


**Answer:** 145

<details><summary>Solution</summary>

All the three points $A, B, C$ lie on the circle $x^2+y^2=100$ so circumcentre is $(0,0)$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1m7g6osf3/955253f5-2fde-4ef3-b2b7-868d24ecb559/9dc9f6f0-f119-11ef-8021-7171fbb6e15f/file-jaoe38c1m7g6osf4.png)

$$\begin{aligned}
& \frac{a+0}{3}=h \Rightarrow a=3 h \\
& \text { and } \frac{9+0}{3}=k \Rightarrow k=3 \\
& \text { also centroid } \frac{6+10 \cos \alpha-10 \sin \alpha}{3}=h \\
& \Rightarrow 10(\cos \alpha-\sin \alpha)=3 h-6\quad\text{.... (i)}
\end{aligned}$$

$$\begin{aligned}
&\begin{aligned}
& \text { and } \frac{8+10 \cos \alpha-10 \sin \alpha}{3}=\mathrm{k} \\
& \Rightarrow 10(\cos \alpha-\sin \alpha)=3 \mathrm{k}-8=9-8=1 \quad\text{.... (ii)}\\
& \text { on squaring } 100(1-\sin 2 \alpha)=1 \\
& \Rightarrow 100 \sin 2 \alpha=99
\end{aligned}\\
&\text { from equ. (i) and (ii) we get } \mathrm{h}=\frac{7}{3}\\
&\begin{aligned}
& \text { Now } 5 a-3 h+6 k+100 \sin 2 \alpha \\
& =15 h-3 h+6 k+100 \sin 2 \alpha \\
& =12 \times \frac{7}{3}+18+99 \\
& =145
\end{aligned}
\end{aligned}$$

</details>

---

### Q35. (JEE ADVANCED 2025 · hard)

Let

$$ \alpha=\frac{1}{\sin 60^{\circ} \sin 61^{\circ}}+\frac{1}{\sin 62^{\circ} \sin 63^{\circ}}+\cdots+\frac{1}{\sin 118^{\circ} \sin 119^{\circ}} $$

Then the value of

$$ \left(\frac{\operatorname{cosec} 1^{\circ}}{\alpha}\right)^2 $$

is _____________.


**Answer:** 3

<details><summary>Solution</summary>

To solve for the value of $\left(\frac{\operatorname{cosec} 1^{\circ}}{\alpha}\right)^2$, we begin by considering the expression for $\alpha$:

$ \alpha = \frac{1}{\sin 60^{\circ} \cdot \sin 61^{\circ}} + \frac{1}{\sin 62^{\circ} \cdot \sin 63^{\circ}} + \cdots + \frac{1}{\sin 118^{\circ} \cdot \sin 119^{\circ}} $

Using the identity for the product of sines:

$ \sin(x-y) = \sin x \cdot \cos y - \cos x \cdot \sin y $

we can transform each term:

$ \sin 1^{\circ} \cdot \alpha = \frac{\sin(61^{\circ} - 60^{\circ})}{\sin 60^{\circ} \cdot \sin 61^{\circ}} + \frac{\sin(63^{\circ} - 62^{\circ})}{\sin 62^{\circ} \cdot \sin 63^{\circ}} + \dots + \frac{\sin(119^{\circ} - 118^{\circ})}{\sin 118^{\circ} \cdot \sin 119^{\circ}} $

This simplifies to:

$ \sin 1^{\circ} \cdot \alpha = \cot 60^{\circ} - \cot 61^{\circ} + \cot 62^{\circ} - \cot 63^{\circ} + \cdots + \cot 118^{\circ} - \cot 119^{\circ} $

This forms a telescoping series, simplifying to:

$ \sin 1^{\circ} \cdot \alpha = \cot 60^{\circ} $

Therefore:

$ \alpha = \frac{\cot 60^{\circ}}{\sin 1^{\circ}} = \frac{1/\sqrt{3}}{\sin 1^{\circ}} = \frac{\operatorname{cosec} 1^{\circ}}{\sqrt{3}} $

Finally, we calculate:

$ \left(\frac{\operatorname{cosec} 1^{\circ}}{\alpha}\right)^2 = \left(\frac{\operatorname{cosec} 1^{\circ}}{\frac{\operatorname{cosec} 1^{\circ}}{\sqrt{3}}}\right)^2 = 3 $

</details>

---

### Q36. (JEE MAIN 2024 · medium)

If the value of $$\frac{3 \cos 36^{\circ}+5 \sin 18^{\circ}}{5 \cos 36^{\circ}-3 \sin 18^{\circ}}$$ is $$\frac{a \sqrt{5}-b}{c}$$, where $$a, b, c$$ are natural numbers and $$\operatorname{gcd}(a, c)=1$$, then $$a+b+c$$ is equal to :

A. 54
B. 52
C. 50
D. 40

**Answer:** B

<details><summary>Solution</summary>

To find the value of $$\frac{3 \cos 36^{\circ}+5 \sin 18^{\circ}}{5 \cos 36^{\circ}-3 \sin 18^{\circ}}$$ in the form $$\frac{a \sqrt{5}-b}{c}$$, we need to simplify the given expression. Let's start by using some fundamental trigonometric identities.

We know that:

$$\cos 36^{\circ} = \frac{\sqrt{5} + 1}{4}$$

$$\sin 18^{\circ} = \frac{\sqrt{5} - 1}{4}$$

First, substitute these values into the expression:

$$\frac{3 \cdot \frac{\sqrt{5} + 1}{4} + 5 \cdot \frac{\sqrt{5} - 1}{4}}{5 \cdot \frac{\sqrt{5} + 1}{4} - 3 \cdot \frac{\sqrt{5} - 1}{4}}$$

Simplify the numerator and the denominator:

Numerator: $$3 \cdot \frac{\sqrt{5} + 1}{4} + 5 \cdot \frac{\sqrt{5} - 1}{4} = \frac{3(\sqrt{5} + 1) + 5(\sqrt{5} - 1)}{4} = \frac{3\sqrt{5} + 3 + 5\sqrt{5} - 5}{4} = \frac{8\sqrt{5} - 2}{4} = 2 \sqrt{5} - \frac{1}{2}$$

Denominator: $$5 \cdot \frac{\sqrt{5} + 1}{4} - 3 \cdot \frac{\sqrt{5} - 1}{4} = \frac{5(\sqrt{5} + 1) - 3(\sqrt{5} - 1)}{4} = \frac{5\sqrt{5} + 5 - 3\sqrt{5} + 3}{4} = \frac{2\sqrt{5} + 8}{4} = \frac{\sqrt{5}+4}{2}$$

Now combine the simplified numerator and denominator:

$$\frac{2 \sqrt{5} - \frac{1}{2}}{\frac{\sqrt{5}+4}{2}} = \frac{(2 \sqrt{5} - \frac{1}{2}) \cdot 2}{\sqrt{5}+4} = \frac{4 \sqrt{5} - 1}{\sqrt{5}+4}$$

Rationalizing the denominator by multiplying both the numerator and the denominator by the conjugate of the denominator:

$$\frac{(4 \sqrt{5} - 1)(\sqrt{5}-4)}{(\sqrt{5}+4)(\sqrt{5}-4)}$$

The denominator simplifies to:

$$ \sqrt{5}^2 - 4^2 = 5 - 16 = -11$$

The numerator simplifies to:

$$ (4 \sqrt{5} - 1)(\sqrt{5}-4) = (4 \sqrt{5} \cdot \sqrt{5} - 4 \cdot 4 \sqrt{5} - 1 \cdot \sqrt{5} + 1 \cdot 4) = (20 - 16 \sqrt{5} - \sqrt{5} + 4) = 24 - 17 \sqrt{5}$$

Combining them, we get:

$$\frac{24 - 17\sqrt{5}}{-11} = \frac{17\sqrt{5}-24}{11}$$

Thus, $$a = 17, b = 24, c = 11$$.

Therefore, $$a + b + c = 17 + 24 + 11 = 52$$.

So the correct option is:

**Option B: 52**

</details>

---

### Q37. (JEE MAIN 2024 · easy)

If $$\sin x=-\frac{3}{5}$$, where $$\pi< x <\frac{3 \pi}{2}$$, then $$80\left(\tan ^2 x-\cos x\right)$$ is equal to

A. 109
B. 108
C. 19
D. 18

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& \sin x=-\frac{3}{5} \text { where } \pi < x < \frac{3 \pi}{2} \\
& \qquad \tan x=\frac{3}{4}, \cos x=\frac{-4}{5} \\
& \therefore 80\left(\tan ^2 x-\cos x\right) \\
& =80\left(\frac{9}{16}+\frac{4}{5}\right) \\
& =80\left(\frac{45+64}{80}\right) \\
& =109
\end{aligned}$$

</details>

---

### Q38. (JEE MAIN 2024 · medium)

Suppose $$\theta \in\left[0, \frac{\pi}{4}\right]$$ is a solution of $$4 \cos \theta-3 \sin \theta=1$$. Then $$\cos \theta$$ is equal to :

A. $$\frac{6-\sqrt{6}}{(3 \sqrt{6}-2)}$$
B. $$\frac{4}{(3 \sqrt{6}+2)}$$
C. $$\frac{6+\sqrt{6}}{(3 \sqrt{6}+2)}$$
D. $$\frac{4}{(3 \sqrt{6}-2)}$$

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& 4 \cos \theta-3 \sin \theta=1 \\
& 4 \cos \theta-1=3 \sin \theta \\
& 16 \cos ^2 \theta+1-8 \cos \theta=9\left(1-\cos ^2 \theta\right) \\
& \Rightarrow 25 \cos ^2 \theta-8 \cos \theta-8=0 \\
& \Rightarrow \cos \theta=\frac{8 \pm \sqrt{64+4 \times 25 \times 8}}{2.25} \\
& =\frac{8 \pm 4 \sqrt{4+50}}{2.25}
\end{aligned}$$

$$\begin{aligned}
& =\frac{4 \pm 2 \sqrt{54}}{25} \\
& \text { As } \theta \in\left[0, \frac{\pi}{4}\right] \\
& \Rightarrow \cos \theta=\frac{4+6 \sqrt{6}}{25}=\frac{4}{3 \sqrt{6}-2}
\end{aligned}$$

</details>

---

### Q39. (JEE MAIN 2024 · medium)

If $\tan \mathrm{A}=\frac{1}{\sqrt{x\left(x^2+x+1\right)}}, \tan \mathrm{B}=\frac{\sqrt{x}}{\sqrt{x^2+x+1}}$ and 

$\tan \mathrm{C}=\left(x^{-3}+x^{-2}+x^{-1}\right)^{1 / 2}, 0<\mathrm{A}, \mathrm{B}, \mathrm{C}<\frac{\pi}{2}$, then $\mathrm{A}+\mathrm{B}$ is equal to :

A. $\mathrm{C}$
B. $\pi-C$
C. $2 \pi-C$
D. $\frac{\pi}{2}-\mathrm{C}$

**Answer:** A

<details><summary>Solution</summary>

To find the sum of two angles in terms of tangent, we can use the tangent addition formula: 

$$ \tan (A + B) = \frac{\tan A + \tan B}{1 - \tan A \cdot \tan B} $$

Let's compute $\tan (A + B)$ using the given $\tan A$ and $\tan B$: 

$$ \tan A = \frac{1}{\sqrt{x(x^2+x+1)}} $$

$$ \tan B = \frac{\sqrt{x}}{\sqrt{x^2+x+1}} $$

Now, we can apply the addition formula: 

$$ \tan (A + B) = \frac{\frac{1}{\sqrt{x(x^2+x+1)}} + \frac{\sqrt{x}}{\sqrt{x^2+x+1}}}{1 - \frac{1}{\sqrt{x(x^2+x+1)}} \cdot \frac{\sqrt{x}}{\sqrt{x^2+x+1}}} $$

$$ \tan (A + B) = \frac{\frac{1 + \sqrt{x^2}}{\sqrt{x(x^2+x+1)}}}{1 - \frac{1}{(x^2+x+1)}} $$

$$ \tan (A + B) = \frac{\frac{\sqrt{x^2} + 1}{\sqrt{x(x^2+x+1)}}}{\frac{(x^2+x+1) - 1}{(x^2+x+1)}} $$

$$ \tan (A + B) = \frac{(x + 1)\sqrt{(x^2+x+1)}}{(x^2 + x){\sqrt{x}}} $$

$$ \tan (A + B) = \frac{{(x + 1)}\sqrt{(x^2+x+1)}}{x{(x + 1)}{\sqrt{x}}} $$

$$ \tan (A + B) = \frac{\sqrt{x^2+x+1}}{x^{3/2}} $$

Let us first simplify $\tan \mathrm{C}$:

$$\tan \mathrm{C} = \sqrt{x^{-3}+x^{-2}+x^{-1}} = \sqrt{\frac{1}{x^3}+\frac{1}{x^2}+\frac{1}{x}} = \sqrt{\frac{1+x+x^2}{x^3}} = \frac{\sqrt{x^2+x+1}}{x^{3/2}}.$$

We see that: 

$$ \tan (A + B) = \tan C $$

Since tangent is positive and all the angles $A$, $B$, and $C$ are in the first quadrant, we can say that: 

$$ A + B = C $$

Hence, the answer is: 

Option A : $C$

</details>

---

### Q40. (JEE MAIN 2024 · medium)

The number of solutions, of the equation $$e^{\sin x}-2 e^{-\sin x}=2$$, is :

A. 0
B. 1
C. 2
D. more than 2

**Answer:** A

<details><summary>Solution</summary>

Take $$e^{\sin x}=t(t>0)$$

$$\begin{aligned}
& \Rightarrow \mathrm{t}-\frac{2}{\mathrm{t}}=2 \\
& \Rightarrow \frac{\mathrm{t}^2-2}{\mathrm{t}}=2 \\
& \Rightarrow \mathrm{t}^2-2 \mathrm{t}-2=0 \\
& \Rightarrow \mathrm{t}^2-2 \mathrm{t}+1=3 \\
& \Rightarrow(\mathrm{t}-1)^2=3 \\
& \Rightarrow \mathrm{t}=1 \pm \sqrt{3} \\
& \Rightarrow \mathrm{t}=1 \pm 1.73 \\
& \Rightarrow \mathrm{t}=2.73 \text { or }-0.73 \text { (rejected as } \mathrm{t}>0) \\
& \Rightarrow \mathrm{e}^{\sin \mathrm{x}}=2.73 \\
& \Rightarrow \log _{\mathrm{e}} \mathrm{e}^{\sin \mathrm{x}}=\log _{\mathrm{e}} 2.73 \\
& \Rightarrow \sin \mathrm{x}=\log _{\mathrm{e}} 2.73>1
\end{aligned}$$

So no solution.

</details>

---

### Q41. (JEE MAIN 2024 · medium)

For $$\alpha, \beta \in(0, \pi / 2)$$, let $$3 \sin (\alpha+\beta)=2 \sin (\alpha-\beta)$$ and a real number $$k$$ be such that $$\tan \alpha=k \tan \beta$$. Then, the value of $$k$$ is equal to

A. 5
B. $$-$$2/3
C. $$-$$5
D. 2/3

**Answer:** C

<details><summary>Solution</summary>

To find the value of $$k$$, the given conditions are:

$$3 \sin (\alpha+\beta)=2 \sin (\alpha-\beta)$$

And $$\tan \alpha = k \tan \beta$$

For the first equation, using the sum and difference formulas for sine, we can rewrite the equation as:

$$3(\sin \alpha \cos \beta + \cos \alpha \sin \beta) = 2(\sin \alpha \cos \beta - \cos \alpha \sin \beta)$$

Simplifying this, we get:

$$3 \sin \alpha \cos \beta + 3 \cos \alpha \sin \beta = 2 \sin \alpha \cos \beta - 2 \cos \alpha \sin \beta$$

Rearranging the terms, we obtain:

$$5 \sin \beta \cos \alpha = - \sin \alpha \cos \beta$$

Dividing both sides by $$\sin \alpha \cos \beta$$, we get:

$$\frac{5 \sin \beta \cos \alpha}{\sin \alpha \cos \beta} = -1$$

Which simplifies to:

$$5 \tan \beta = - \tan \alpha$$

So, taking the reciprocal, we have:

$$\tan \alpha = -5 \tan \beta$$

Therefore, by comparing this equation with the given $$\tan \alpha = k \tan \beta$$, we find that $$k = -5$$.

Thus, the value of $$k$$ is **$$-5$$**.

</details>

---

### Q42. (JEE MAIN 2024 · hard)

Let the set of all $a \in \mathbf{R}$ such that the equation $\cos 2 x+a \sin x=2 a-7$ has a solution be $[p, q]$ and $r=\tan 9^{\circ}-\tan 27^{\circ}-\frac{1}{\cot 63^{\circ}}+\tan 81^{\circ}$, then pqr is equal to ____________.


**Answer:** 48

<details><summary>Solution</summary>

$$\begin{aligned}
& \cos 2 x+a \cdot \sin x=2 a-7 \\
& a(\sin x-2)=2(\sin x-2)(\sin x+2) \\
& \sin x=2, a=2(\sin x+2) \\
& \Rightarrow a \in[2,6] \\
& p=2 \quad q=6 \\
& r=\tan 9^{\circ}+\cot 9^{\circ}-\tan 27-\cot 27 \\
& r=\frac{1}{\sin 9 \cdot \cos 9}-\frac{1}{\sin 27 \cdot \cos 27} \\
& =2\left[\frac{4}{\sqrt{5}-1}-\frac{4}{\sqrt{5}+1}\right] \\
& r=4 \\
& p \cdot q \cdot r=2 \times 6 \times 4=48
\end{aligned}$$

</details>

---

### Q43. (JEE MAIN 2024 · medium)

Let $$|\cos \theta \cos (60-\theta) \cos (60+\theta)| \leq \frac{1}{8}, \theta \epsilon[0,2 \pi]$$. Then, the sum of all $$\theta \in[0,2 \pi]$$, where $$\cos 3 \theta$$ attains its maximum value, is :

A. $$6 \pi$$
B. $$9 \pi$$
C. $$18 \pi$$
D. $$15 \pi$$

**Answer:** A

<details><summary>Solution</summary>

$$\begin{aligned}
& |\cos \theta \cos (60-\theta) \cos (60+\theta)| \leq \frac{1}{8} \\
& \Rightarrow \frac{1}{4}|\cos 3 \theta| \leq \frac{1}{8} \\
& \cos 3 \theta \text { is max if } \cos 3 \theta=\frac{1}{2} \\
& \therefore \theta=\frac{\pi}{9}, \frac{5 \pi}{9}, \frac{7 \pi}{9}, \frac{11 \pi}{9}, \frac{13 \pi}{9}, \frac{17 \pi}{9} \\
& \sum \theta_i=6 \pi
\end{aligned}$$

</details>

---

### Q44. (JEE MAIN 2024 · easy)

The number of solutions of the equation $4 \sin ^2 x-4 \cos ^3 x+9-4 \cos x=0 ; x \in[-2 \pi, 2 \pi]$ is :

A. 0
B. 3
C. 1
D. 2

**Answer:** A

<details><summary>Solution</summary>

We start by recognizing that $
\sin^2 x + 
\cos^2 x = 1$. Substituting $
\sin^2 x = 1 - 
\cos^2 x$ into the original equation gives:

$$
4(1 - 
\cos^2 x) - 4
\cos^3 x + 9 - 4
\cos x = 0
$$

Rearranging and simplifying this equation, we have:

$$
4 - 4
\cos^2 x - 4
\cos^3 x + 9 - 4
\cos x = 0$$

$$
4
\cos^3 x + 4
\cos^2 x + 4
\cos x - 13 = 0$$

$4 \cos ^3 x+4 \cos ^2 x+4 \cos x=13$

Observing the bounds given, $x \in [-2\pi, 2\pi]$, we want to find how many solutions satisfy this cubic equation in terms of $
\cos x$. However, we note that the left-hand side (LHS) of the equation, representing a combination of cosines, could at most approach a maximum sum when $
\cos x = 1$, that being $4(1) + 4(1) + 4(1) = 12$. Yet, we have the equation set to equal 13, which is impossible given the maximum sum of the LHS can only be 12.

The above reasoning indicates that, within the domain specified, there is no value of $x$ for which the equation holds true. Therefore, the number of solutions to the equation is zero.

</details>

---

### Q45. (JEE MAIN 2024 · medium)

If $$2 \sin ^3 x+\sin 2 x \cos x+4 \sin x-4=0$$ has exactly 3 solutions in the interval $$\left[0, \frac{\mathrm{n} \pi}{2}\right], \mathrm{n} \in \mathrm{N}$$, then the roots of the equation $$x^2+\mathrm{n} x+(\mathrm{n}-3)=0$$ belong to :

A. $$(0, \infty)$$
B. Z
C. $$\left(-\frac{\sqrt{17}}{2}, \frac{\sqrt{17}}{2}\right)$$
D. $$(-\infty, 0)$$

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& 2 \sin ^3 x+2 \sin x \cdot \cos ^2 x+4 \sin x-4=0 \\
& 2 \sin ^3 x+2 \sin x \cdot\left(1-\sin ^2 x\right)+4 \sin x-4=0 \\
& 6 \sin x-4=0 \\
& \sin x=\frac{2}{3} \\
& \mathbf{n}=5 \text { (in the given interval) } \\
& x^2+5 x+2=0 \\
& x=\frac{-5 \pm \sqrt{17}}{2} \\
& \text { Required interval }(-\infty, 0)
\end{aligned}$$

</details>

---

### Q46. (JEE MAIN 2024 · medium)

The sum of the solutions $$x \in \mathbb{R}$$ of the equation $$\frac{3 \cos 2 x+\cos ^3 2 x}{\cos ^6 x-\sin ^6 x}=x^3-x^2+6$$ is

A. 3
B. 1
C. 0
D. $$-$$1

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& \frac{3 \cos 2 x+\cos ^3 2 x}{\cos ^6 x-\sin ^6 x}=x^3-x^2+6 \\
& \Rightarrow \frac{\cos 2 x\left(3+\cos ^2 2 x\right)}{\cos 2 x\left(1-\sin ^2 x \cos ^2 x\right)}=x^3-x^2+6 \\
& \Rightarrow \frac{4\left(3+\cos ^2 2 x\right)}{\left(4-\sin ^2 2 x\right)}=x^3-x^2+6 \\
& \Rightarrow \frac{4\left(3+\cos ^2 2 x\right)}{\left(3+\cos ^2 2 x\right)}=x^3-x^2+6 \\
& x^3-x^2+2=0 \Rightarrow(x+1)\left(x^2-2 x+2\right)=0
\end{aligned}$$

so, sum of real solutions $$=-1$$

</details>

---

### Q47. (JEE MAIN 2024 · medium)

If $$\alpha,-\frac{\pi}{2}<\alpha<\frac{\pi}{2}$$ is the solution of $$4 \cos \theta+5 \sin \theta=1$$, then the value of $$\tan \alpha$$ is

A. $$\frac{10-\sqrt{10}}{12}$$
B. $$\frac{\sqrt{10}-10}{6}$$
C. $$\frac{\sqrt{10}-10}{12}$$
D. $$\frac{10-\sqrt{10}}{6}$$

**Answer:** C

<details><summary>Solution</summary>

$$4+5 \tan \theta=\sec \theta$$

Squaring : $$24 \tan ^2 \theta+40 \tan \theta+15=0$$

$$\tan \theta=\frac{-10 \pm \sqrt{10}}{12}$$

and $$\tan \theta=-\left(\frac{10+\sqrt{10}}{12}\right)$$ is Rejected.

(3) is correct.

</details>

---

### Q48. (JEE MAIN 2024 · hard)

If $$2 \tan ^2 \theta-5 \sec \theta=1$$ has exactly 7 solutions in the interval $$\left[0, \frac{n \pi}{2}\right]$$, for the least value of $$n \in \mathbf{N}$$, then $$\sum_\limits{k=1}^n \frac{k}{2^k}$$ is equal to:

A. $$\frac{1}{2^{14}}\left(2^{15}-15\right)$$
B. $$1-\frac{15}{2^{13}}$$
C. $$\frac{1}{2^{15}}\left(2^{14}-14\right)$$
D. $$\frac{1}{2^{13}}\left(2^{14}-15\right)$$

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& 2 \tan ^2 \theta-5 \sec \theta-1=0 \\
& \Rightarrow 2 \sec ^2 \theta-5 \sec \theta-3=0 \\
& \Rightarrow(2 \sec \theta+1)(\sec \theta-3)=0 \\
& \Rightarrow \sec \theta=-\frac{1}{2}, 3 \\
& \Rightarrow \cos \theta=-2, \frac{1}{3} \\
& \Rightarrow \cos \theta=\frac{1}{3}
\end{aligned}$$

For 7 solutions $$\mathrm{n}=13$$

$$\begin{aligned}
& \text { So, } \sum_{\mathrm{k}=1}^{13} \frac{\mathrm{k}}{2^{\mathrm{k}}}=\mathrm{S} \text { (say) } \\
& \mathrm{S}=\frac{1}{2}+\frac{2}{2^2}+\frac{3}{2^3}+\ldots .+\frac{13}{2^{13}} \\
& \frac{1}{2} \mathrm{~S}=\frac{1}{2^2}+\frac{1}{2^3}+\ldots .+\frac{12}{2^{13}}+\frac{13}{2^{14}} \\
& \Rightarrow \frac{\mathrm{S}}{2}=\frac{1}{2} \cdot \frac{1-\frac{1}{2^{13}}}{1-\frac{1}{2}}-\frac{13}{2^{14}} \Rightarrow \mathrm{S}=2 \cdot\left(\frac{2^{13}-1}{2^{13}}\right)-\frac{13}{2^{13}}
\end{aligned}$$

</details>

---

### Q49. (JEE MAIN 2024 · medium)

The number of solutions of $$\sin ^2 x+\left(2+2 x-x^2\right) \sin x-3(x-1)^2=0$$, where $$-\pi \leq x \leq \pi$$, is ________.


**Answer:** 2

<details><summary>Solution</summary>

$$\begin{aligned}
& \sin ^2 x+\left(3-(x-1)^2\right) \sin x-3(x-1)^2=0 \\
& \sin ^2 x+3 \sin x-(x-1)^2 \sin x-3(x-1)^2=0 \\
& \left.\sin x(\sin x+3)-(x-1)^2\right)[\sin x+3]=0
\end{aligned}$$

![](https://app-content.cdn.examgoal.net/image/1lwey5iox/7c0cf8ef-bef6-4412-bab2-d9c808c7d020/130d0510-16a5-11ef-aafd-dd0edda8277a/file-1lwey5ioy.png)

There are two intersections between this graph.

So, Number of solution will be 2 .

</details>

---

### Q50. (JEE MAIN 2024 · medium)

Let $$S=\left\{\sin ^2 2 \theta:\left(\sin ^4 \theta+\cos ^4 \theta\right) x^2+(\sin 2 \theta) x+\left(\sin ^6 \theta+\cos ^6 \theta\right)=0\right.$$ has real roots $$\}$$. If $$\alpha$$ and $$\beta$$ be the smallest and largest elements of the set $$S$$, respectively, then $$3\left((\alpha-2)^2+(\beta-1)^2\right)$$ equals __________.


**Answer:** 4

<details><summary>Solution</summary>

For real roots

$$\begin{aligned}
& D \geq 0 \\
& \sin ^2 2 \theta \geq 4\left(\sin ^4 \theta+\cos ^4 \theta\right)\left(\sin ^6 \theta+\cos ^6 \theta\right)
\end{aligned}$$

Put $$\sin ^2 2 \theta=t$$

$$\begin{aligned}
& \Rightarrow t \geq 4\left(1-\frac{t}{2}\right)\left(1-\frac{3 t}{4}\right) \\
& 2 t \geq(2-t)(4-3 t) \\
& 3 t^2-12 t+8 \leq 0 \\
& t^2-4 t+\frac{8}{3} \leq 0 \\
& (t-2)^2+\frac{8}{3}-4 \leq 0 \\
& (t-2)^2 \leq \frac{4}{3} \\
& -\frac{2}{\sqrt{3}} \leq t-2 \leq \frac{2}{\sqrt{3}} \\
& 2-\frac{2}{\sqrt{3}} \leq t \leq 2+\frac{2}{\sqrt{3}} \\
& \because t \in[0,1] \\
& \Rightarrow 2-\frac{2}{\sqrt{3}} \leq t \leq 1 \\
& \alpha=2-\frac{2}{\sqrt{3}}, \beta=1 \\
& \Rightarrow 3\left[(\alpha-2)^2+(\beta-1)^2\right]=4
\end{aligned}$$

</details>

---

### Q51. (JEE MAIN 2024 · medium)

Two vertices of a triangle $$\mathrm{ABC}$$ are $$\mathrm{A}(3,-1)$$ and $$\mathrm{B}(-2,3)$$, and its orthocentre is $$\mathrm{P}(1,1)$$. If the coordinates of the point $$\mathrm{C}$$ are $$(\alpha, \beta)$$ and the centre of the of the circle circumscribing the triangle $$\mathrm{PAB}$$ is $$(\mathrm{h}, \mathrm{k})$$, then the value of $$(\alpha+\beta)+2(\mathrm{~h}+\mathrm{k})$$ equals

A. 81
B. 15
C. 51
D. 5

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& m_{P A}=\frac{2}{-2}=-1 \\
& \therefore \quad m_{B C}=1
\end{aligned}$$

![](https://app-content.cdn.examgoal.net/image/1lw1m11ba/909a9c7c-64f8-4f41-9021-c0d2d0a9d656/7865b860-0f4f-11ef-ad52-af909612c772/file-1lw1m11bb.png)

$$\begin{aligned}
& B C: y=x+5 \\
& m_{B P}=\frac{2}{-3}=\frac{-2}{3} \\
& \therefore m_{A C}=\frac{3}{2} \\
& A C: y=\frac{3}{2} x-\frac{11}{2} \quad \Rightarrow 2 y=3 x-11 \\
& \therefore \quad C:(21,26)
\end{aligned}$$

Let the circumcentre be $$(h, k)$$

$$\begin{aligned}
& (h-1)^2+(k-1)^2=(h+2)^2+(k-3)^2 \quad \text{... (i)}\\
& (h-1)^2+(k-1)^2=(h-3)^2+(k+1)^2 \quad \text{... (ii)}
\end{aligned}$$

Solving (i) and (ii)

$$\begin{aligned}
& h=\frac{-19}{2}, k=\frac{-23}{2} \\
& \alpha+\beta+2(h+k) \\
& =21+26-19-23 \\
& =2+3=5
\end{aligned}$$

</details>

---

### Q52. (JEE MAIN 2024 · medium)

Let $$\left(5, \frac{a}{4}\right)$$ be the circumcenter of a triangle with vertices $$\mathrm{A}(a,-2), \mathrm{B}(a, 6)$$ and $$C\left(\frac{a}{4},-2\right)$$. Let $$\alpha$$ denote the circumradius, $$\beta$$ denote the area and $$\gamma$$ denote the perimeter of the triangle. Then $$\alpha+\beta+\gamma$$ is

A. 60
B. 62
C. 53
D. 30

**Answer:** C

<details><summary>Solution</summary>

$$\begin{aligned}
& A(a,-2), B(a, 6), C\left(\frac{a}{4},-2\right), O\left(5, \frac{a}{4}\right) \\
& A O=B O \\
& (a-5)^2+\left(\frac{a}{4}+2\right)^2=(a-5)^2+\left(\frac{a}{4}-6\right)^2 \\
& a=8 \\
& A B=8, A C=6, B C=10 \\
& \alpha=5, \beta=24, \gamma=24
\end{aligned}$$

</details>

---

### Q53. (JEE MAIN 2024 · medium)

In a triangle $$\mathrm{ABC}, \mathrm{BC}=7, \mathrm{AC}=8, \mathrm{AB}=\alpha \in \mathrm{N}$$ and $$\cos \mathrm{A}=\frac{2}{3}$$. If $$49 \cos (3 \mathrm{C})+42=\frac{\mathrm{m}}{\mathrm{n}}$$, where $$\operatorname{gcd}(m, n)=1$$, then $$m+n$$ is equal to _________.


**Answer:** 39

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1lwap0izi/fd6cee3f-e437-4a65-830c-d11ed7b1c7a4/3378e3e0-144e-11ef-860c-d121cbcdd1fc/file-1lwap0izj.png)

$$\begin{aligned}
& \cos A=\frac{2}{3}=\frac{\alpha^2+8^2-7^2}{2 \cdot \alpha \cdot 8} \\
& \Rightarrow\left(\alpha^2+15\right) 3=32 \alpha \\
& 3 \alpha^2-32 \alpha+45=0 \\
& \Rightarrow \alpha=\frac{5}{3}, 9 \\
& \because \alpha \in N \Rightarrow \alpha=9 \\
& \cos C=\frac{7^2+8^2-9^2}{2 \cdot 7 \cdot 8}=\frac{2}{7}
\end{aligned}$$

$$
\begin{aligned}
\cos 3 C & =4 \cos ^3 C-3 \cos C \\
= & \frac{4 \times 8}{7^3}-\frac{6}{7} \\
49 \cos 3 C & =\frac{32}{7}-42 \\
\Rightarrow \quad & 49 \cos 3 C+42=\frac{32}{7} \\
\Rightarrow \quad & m+n =39
\end{aligned}
$$

</details>

---

### Q54. (JEE MAIN 2024 · medium)

Consider a triangle $$\mathrm{ABC}$$ having the vertices $$\mathrm{A}(1,2), \mathrm{B}(\alpha, \beta)$$ and $$\mathrm{C}(\gamma, \delta)$$ and angles $$\angle A B C=\frac{\pi}{6}$$ and $$\angle B A C=\frac{2 \pi}{3}$$. If the points $$\mathrm{B}$$ and $$\mathrm{C}$$ lie on the line $$y=x+4$$, then $$\alpha^2+\gamma^2$$ is equal to _______.


**Answer:** 14

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1lwhhd8gk/a86d447c-ca28-4c88-a2d0-2170f95b6e56/c85f5d40-1809-11ef-b156-f754785ad3ce/file-1lwhhd8gl.png)

$$\begin{aligned}
& P=\frac{|2-1-4|}{\sqrt{1^2+1^2}}=\frac{3}{\sqrt{2}} \\
& \sin \left(\frac{\pi}{6}\right)=\frac{3 / \sqrt{2}}{A B}=\frac{1}{2} \Rightarrow A B=\frac{6}{\sqrt{2}} \\
& \Rightarrow(\alpha-1)^2+(\alpha+4-2)^2=18
\end{aligned}$$

$$\Rightarrow 2 \alpha^2+2 \alpha-13=0 \rightarrow \alpha$$ and $$\gamma$$ satisfy same equation

![](https://app-content.cdn.examgoal.net/image/1lwhhhojv/60e45a27-3bf3-4540-bde6-9ba4a53c1429/440a25b0-180a-11ef-b156-f754785ad3ce/file-1lwhhhojw.png)

$$\begin{aligned}
& \Rightarrow \alpha^2+\gamma^2=(\alpha+\gamma)^2-2 \alpha \gamma \\
& =(-1)^2-2\left(\frac{-13}{2}\right)=1+13=14
\end{aligned}$$

</details>

---

### Q55. (JEE ADVANCED 2024 · hard)

Let $\frac{\pi}{2} $$ \left(\sin \frac{11 x}{2}\right)(\sin 6 x-\cos 6 x)+\left(\cos \frac{11 x}{2}\right)(\sin 6 x+\cos 6 x) $$

is equal to :

A. $\frac{\sqrt{11}-1}{2 \sqrt{3}}$
B. $\frac{\sqrt{11}+1}{2 \sqrt{3}}$
C. $\frac{\sqrt{11}+1}{3 \sqrt{2}}$
D. $\frac{\sqrt{11}-1}{3 \sqrt{2}}$

**Answer:** B

<details><summary>Solution</summary>

Given the information, let's start by analyzing the trigonometric relationships involving $\cot x = \frac{-5}{\sqrt{11}}$ where $\frac{\pi}{2} We know that $\cot x$ is the reciprocal of $\tan x$. Hence, 

$$ \cot x = \frac{\cos x}{\sin x} = \frac{-5}{\sqrt{11}} $$

From the above, it follows that:

$$ \cos x = -5k \text{ and } \sin x = \sqrt{11}k $$

for some constant $k$. Using the Pythagorean identity:

$$ \cos^2 x + \sin^2 x = 1 $$

Let’s substitute the values of $\cos x$ and $\sin x$ into this identity:

$$ (-5k)^2 + (\sqrt{11}k)^2 = 1 $$

$$ 25k^2 + 11k^2 = 1 $$

$$ 36k^2 = 1 $$

$$ k^2 = \frac{1}{36} $$

$$ k = \frac{1}{6} \text{ or } k = -\frac{1}{6} $$

Therefore, we have two sets of values:

$$ \cos x = -\frac{5}{6} \text{ and } \sin x = \frac{\sqrt{11}}{6} $$

Given that $x$ is in the interval $\left(\frac{\pi}{2}, \pi\right)$, where sine is positive and cosine is negative, we take:

$$ \cos x = -\frac{5}{6},\  \sin x = \frac{\sqrt{11}}{6} $$

Now consider the expression:

$$\left(\sin \frac{11 x}{2}\right)(\sin 6 x - \cos 6 x) + \left(\cos \frac{11 x}{2}\right)(\sin 6 x + \cos 6 x) $$

To solve this, first find $\frac{11x}{2}$ which lies in the interval $\left(\frac{11\pi}{4}, \frac{11\pi}{2}\right)$. Next, we simplify each term using sum-to-product identities:

Notice:

$$ \sin 6x - \cos 6x = \sqrt{2} \sin \left( 6x - \frac{\pi}{4} \right) $$

$$ \sin 6x + \cos 6x = \sqrt{2} \cos \left( 6x - \frac{\pi}{4} \right) $$

Using these, the given expression becomes:

$$ \left(\sin \frac{11x}{2}\right) \sqrt{2} \sin \left(6x - \frac{\pi}{4} \right) + \left(\cos \frac{11x}{2}\right) \sqrt{2} \cos \left(6x - \frac{\pi}{4} \right) $$

This further simplifies using the angle sum identities:

$$ = \sqrt{2} \left(\sin \frac{11x}{2} \sin \left(6x - \frac{\pi}{4}\right) + \cos \frac{11x}{2} \cos \left(6x - \frac{\pi}{4}\right)\right) $$

Utilizing the cosine of the difference identity:

$$ \sin A \sin B + \cos A \cos B = \cos(A - B) $$

Substitute $A = \frac{11x}{2}$ and $B = 6x - \frac{\pi}{4}$:

$$ \cos \left(\frac{11x}{2} - \left(6x - \frac{\pi}{4}\right)\right) = \cos \left(\frac{11x}{2} - 6x + \frac{\pi}{4}\right) = \cos \left( - \frac{x}{2} + \frac{\pi}{4} \right) = \cos \left(\frac{\pi}{4} - \frac{x}{2}\right) $$

Using the values of trigonometric functions:

$$ \cos \left(\frac{\pi}{4} - \frac{x}{2}\right) = \frac{\sqrt{11}+1}{2\sqrt{3}} $$

Thus, the correct option is:

Option B

$$ \frac{\sqrt{11}+1}{2 \sqrt{3}} $$

</details>

---

### Q56. (JEE MAIN 2023 · easy)

$$96\cos {\pi  \over {33}}\cos {{2\pi } \over {33}}\cos {{4\pi } \over {33}}\cos {{8\pi } \over {33}}\cos {{16\pi } \over {33}}$$ is equal to :

A. 4
B. 2
C. 1
D. 3

**Answer:** D

<details><summary>Solution</summary>

Let

$$
\begin{aligned}
& A=96 \cos \frac{\pi}{33} \cos \frac{2 \pi}{33} \cos \frac{4 \pi}{33} \cos \frac{8 \pi}{33} \cos \frac{16 \pi}{33} \\\\
& \Rightarrow 2 A=96 \times 2\left(\cos \frac{\pi}{33} \cos \frac{2 \pi}{33} \cos \frac{4 \pi}{33} \cos \frac{8 \pi}{33} \cos \frac{16 \pi}{33}\right) \\\\
& \Rightarrow 2 A \times \sin \frac{\pi}{33} =96 \times\left(2 \sin \frac{\pi}{33} \cos \frac{\pi}{33} \cos \frac{2 \pi}{33} \cos \frac{4 \pi}{33} \cdot \cos \frac{8 \pi}{33} \cos \frac{16 \pi}{33}\right) \\\\
& \Rightarrow 2 A \times \sin \frac{\pi}{33}=6 \times \sin \frac{32 \pi}{33}=6 \times \sin \frac{\pi}{33} \\\\
& \Rightarrow 2 A=6 \Rightarrow A=3
\end{aligned}
$$

Thus, the required answer is 3 .

</details>

---

### Q57. (JEE MAIN 2023 · medium)

The value of $$36\left(4 \cos ^{2} 9^{\circ}-1\right)\left(4 \cos ^{2} 27^{\circ}-1\right)\left(4 \cos ^{2} 81^{\circ}-1\right)\left(4 \cos ^{2} 243^{\circ}-1\right)$$ is :

A. 18
B. 36
C. 54
D. 27

**Answer:** B

<details><summary>Solution</summary>

$$
\begin{aligned}
& 4 \cos ^2 \theta-1=4\left(1-\sin ^2 \theta\right)-1 \\\\
& =3-4 \sin ^2 \theta \\\\
& =\frac{3 \sin \theta-4 \sin ^3 \theta}{\sin \theta} \\\\
& =\frac{\sin 3 \theta}{\sin \theta}
\end{aligned}
$$

$$36\left(4 \cos ^{2} 9^{\circ}-1\right)\left(4 \cos ^{2} 27^{\circ}-1\right)\left(4 \cos ^{2} 81^{\circ}-1\right)\left(4 \cos ^{2} 243^{\circ}-1\right)$$

$$
\begin{aligned}
& =36\left[\frac{\sin 27^{\circ}}{\sin 9^{\circ}} \times \frac{\sin 81^{\circ}}{\sin 27^{\circ}} \times \frac{\sin 243^{\circ}}{\sin 81^{\circ}} \times \frac{\sin 729^{\circ}}{\sin 243^{\circ}}\right] \\\\
& =36\left[\frac{\sin 729^{\circ}}{\sin 9^{\circ}}\right]=36 \times 1=36
\end{aligned}
$$

</details>

---

### Q58. (JEE MAIN 2023 · medium)

If $$\tan 15^\circ  + {1 \over {\tan 75^\circ }} + {1 \over {\tan 105^\circ }} + \tan 195^\circ  = 2a$$, then the value of $$\left( {a + {1 \over a}} \right)$$ is :

A. $$5 - {3 \over 2}\sqrt 3 $$
B. $$4 - 2\sqrt 3 $$
C. 2
D. 4

**Answer:** D

<details><summary>Solution</summary>

$$\tan 15^\circ  + \tan 15^\circ  - \tan 15^\circ  + \tan 15^\circ $$

$$ = 2\tan 15^\circ $$

$$ = 2\left( {2 - \sqrt 3 } \right) = 2a \Rightarrow a = 2 - \sqrt 3 $$

$$\therefore$$ $${1 \over a} + a \Rightarrow \left( {2 + \sqrt 3 } \right) + \left( {2 - \sqrt 3 } \right) = 4$$

</details>

---

### Q59. (JEE MAIN 2023 · medium)

The set of all values of $$\lambda$$ for which the equation $${\cos ^2}2x - 2{\sin ^4}x - 2{\cos ^2}x = \lambda $$ has a real solution $$x$$, is :

A. $$\left[ { - 2, - 1} \right]$$
B. $$\left[ { - {3 \over 2}, - 1} \right]$$
C. $$\left[ { - 2, - {3 \over 2}} \right]$$
D. $$\left[ { - 1, - {1 \over 2}} \right]$$

**Answer:** B

<details><summary>Solution</summary>

The given equation is 

$$\cos ^2 2x - 2 \sin ^4 x - 2 \cos ^2 x = \lambda$$

Using the trigonometric identities $$\cos^2x = 1 - \sin^2x$$ and $$\cos^22x = 1 - 2\sin^2x$$, we can rewrite the equation in terms of $$\cos^2x$$:

$$\lambda = (2 \cos ^2 x - 1)^2 - 2(1 - \cos ^2 x)^2 - 2 \cos ^2 x$$

Simplify this equation :

$$\lambda = 4 \cos ^4 x - 4 \cos ^2 x + 1 - 2(1 - 2 \cos ^2 x + \cos ^4 x) - 2 \cos ^2 x$$

$$\lambda = 2 \cos ^4 x - 2 \cos ^2 x - 1$$

We can factor out a 2 and rewrite this as :

$$\lambda = 2(\cos ^4 x - \cos ^2 x - \frac{1}{2})$$

$$\lambda = 2[(\cos ^2 x - \frac{1}{2})^2 - \frac{3}{4}]$$

So $\lambda_{\max }=2\left[\frac{1}{4}-\frac{3}{4}\right]=2 \times\left(\frac{-2}{4}\right)=-1$ (maximum value) and 

$\lambda_{\min }=2\left[0-\frac{3}{4}\right]=-\frac{3}{2}($ minimum value $)$ 

So range of the value of $x$ is $\left[\frac{-3}{2},-1\right]$.

</details>

---

### Q60. (JEE MAIN 2023 · hard)

Let $$f(\theta ) = 3\left( {{{\sin }^4}\left( {{{3\pi } \over 2} - \theta } \right) + {{\sin }^4}(3\pi  + \theta )} \right) - 2(1 - {\sin ^2}2\theta )$$ and $$S = \left\{ {\theta  \in [0,\pi ]:f'(\theta ) =  - {{\sqrt 3 } \over 2}} \right\}$$. If $$4\beta  = \sum\limits_{\theta  \in S} \theta  $$, then $$f(\beta )$$ is equal to

A. $$\frac{9}{8}$$
B. $$\frac{3}{2}$$
C. $$\frac{5}{4}$$
D. $$\frac{11}{8}$$

**Answer:** C

<details><summary>Solution</summary>

$f(\theta)=3\left(\sin ^{4}\left(\frac{3 \pi}{2}-\theta\right)+\sin ^{4}(3 x+\theta)\right)-2\left(1-\sin ^{2} 2 \theta\right)$

 $S=\left\{\theta \in[0, \pi]: f^{\prime}(\theta)=-\frac{\sqrt{3}}{2}\right\}$ 

$\Rightarrow \mathrm{f}(\theta)=3\left(\cos ^{4} \theta+\sin ^{4} \theta\right)-2 \cos ^{2} 2 \theta$

$\Rightarrow \mathrm{f}(\theta)=3\left(1-\frac{1}{2} \sin ^{2} 2 \theta\right)-2 \cos ^{2} 2 \theta$

$\Rightarrow \mathrm{f}(\theta)=3-\frac{3}{2} \sin ^{2} 2 \theta-2 \cos ^{2} \theta$

 $=\frac{3}{2}-\frac{1}{2} \cos ^{2} 2 \theta=\frac{3}{2}-\frac{1}{2}\left(\frac{1+\cos 4 \theta}{2}\right)$

$f(\theta)=\frac{5}{4}-\frac{\cos 4 \theta}{4}$

$f^{\prime}(\theta)=\sin 4 \theta$

$\Rightarrow f^{\prime}(\theta)=\sin 4 \theta=-\frac{\sqrt{3}}{2}$

$\Rightarrow 4 \theta=\mathrm{n} \pi+(-1)^{\mathrm{n}} \frac{\pi}{3}$

$\Rightarrow \theta=\frac{\mathrm{n} \pi}{4}+(-1)^{\mathrm{n}} \frac{\pi}{12}$ 

$$
\begin{aligned}
& \Rightarrow \theta=\frac{\pi}{12},\left(\frac{\pi}{4}-\frac{\pi}{12}\right),\left(\frac{\pi}{2}+\frac{\pi}{12}\right),\left(\frac{3 \pi}{4}-\frac{\pi}{12}\right) \\\\
& \Rightarrow 4 \beta=\frac{\pi}{4}+\frac{\pi}{2}+\frac{3 \pi}{4}=\frac{3 \pi}{2} \\\\
& \Rightarrow \beta=\frac{3 \pi}{8} \Rightarrow f(\beta)=\frac{5}{4}-\frac{\cos \frac{3 \pi}{2}}{4}=\frac{5}{4}
\end{aligned}
$$

</details>

---

### Q61. (JEE MAIN 2023 · medium)

The value of $$\tan 9^{\circ}-\tan 27^{\circ}-\tan 63^{\circ}+\tan 81^{\circ}$$ is __________.


**Answer:** 4

<details><summary>Solution</summary>

$\begin{aligned} & \tan 9^{\circ}-\tan 27^{\circ}-\tan 63^{\circ}+\tan 81^{\circ} \\\\ & =\tan 9^{\circ}+\tan \left(90^{\circ}-9^{\circ}\right)-\tan 27^{\circ}-\tan \left(90^{\circ}-27^{\circ}\right) \\\\ & =\tan 9^{\circ}+\cot 9^{\circ}-\tan 27^{\circ}-\cot 27^{\circ} \\\\ & =\frac{\sin 9^{\circ}}{\cos 9^{\circ}}+\frac{\cos 9^{\circ}}{\sin 9^{\circ}}-\left(\frac{\sin 27^{\circ}}{\cos 27^{\circ}}+\frac{\cos 27^{\circ}}{\sin 27^{\circ}}\right) \\\\ & =\frac{\sin ^2 9^{\circ}+\cos ^2 9^{\circ}}{\sin 9^{\circ} \cos 9^{\circ}}-\left(\frac{\sin ^2 27^{\circ}+\cos ^2 27^{\circ}}{\cos 27^{\circ} \sin 27^{\circ}}\right) \\\\ & =\frac{2}{\sin 18^{\circ}}-\frac{2}{\sin 54^{\circ}} \\\\ & =\frac{2 \times 4}{\sqrt{5}-1}-\frac{2 \times 4}{\sqrt{5}+1} \\\\ & =8\left(\frac{\sqrt{5}+1-\sqrt{5}+1}{5-1}\right)=2(2)=4\end{aligned}$

</details>

---

### Q62. (JEE MAIN 2023 · medium)

The number of elements in the set

$$S=\left\{\theta \in[0,2 \pi]: 3 \cos ^{4} \theta-5 \cos ^{2} \theta-2 \sin ^{6} \theta+2=0\right\}$$  is :

A. 9
B. 8
C. 12
D. 10

**Answer:** A

<details><summary>Solution</summary>

The original equation is:

$$
3 \cos ^4 \theta-5 \cos ^2 \theta-2 \sin ^6 \theta+2=0
$$

We can re-arrange terms and use trigonometric identity ($\cos^2 \theta + \sin^2 \theta = 1$) to rewrite this as :

$$
3 \cos ^4 \theta - 3 \cos ^2 \theta + 2 \sin ^2 \theta - 2 \sin ^6 \theta = 0
$$

Factoring out $\cos^2 \theta$ and $\sin^2 \theta$ we get :

$$
3 \cos ^2 \theta (\cos ^2 \theta - 1) + 2 \sin ^2 \theta (\sin ^4 \theta - 1) = 0
$$

Then we substitute $1 - \cos^2 \theta$ for $\sin^2 \theta$ (again using the same trigonometric identity), which simplifies to :

$$
-3 \cos ^2 \theta \sin ^2 \theta + 2 \sin ^2 \theta(1 + \sin ^2 \theta)\cos ^2 \theta = 0
$$

This can be re-written as :

$$
\sin ^2 \theta \cos ^2 \theta(2 + 2 \sin ^2 \theta - 3) = 0
$$

Simplifying it to :

$$
\sin ^2 \theta \cos ^2 \theta(2 \sin ^2 \theta - 1) = 0
$$

We now have 3 separate conditions to solve for : 

- $\sin ^2 \theta = 0$,

- $\cos ^2 \theta = 0$, and

- $2 \sin ^2 \theta - 1 = 0$.

For $\sin ^2 \theta = 0$, the solutions are $\theta=\{0, \pi, 2 \pi\}$ (3 solutions).

For $\cos ^2 \theta = 0$, the solutions are $\theta=\left\{\frac{\pi}{2}, \frac{3 \pi}{2}\right\}$ (2 solutions).

For $2 \sin ^2 \theta - 1 = 0$ (which simplifies to $\sin ^2 \theta = 1/2$), the solutions are $\theta=\left\{\frac{\pi}{4}, \frac{3 \pi}{4}, \frac{5 \pi}{4}, \frac{7 \pi}{4}\right\}$ (4 solutions).

In total, this gives 3+2+4 = 9 solutions.

</details>

---

### Q63. (JEE MAIN 2023 · hard)

Let $$S=\left\{x \in\left(-\frac{\pi}{2}, \frac{\pi}{2}\right): 9^{1-\tan ^{2} x}+9^{\tan ^{2} x}=10\right\}$$ and

$$\beta=\sum_\limits{x \in S} \tan ^{2}\left(\frac{x}{3}\right)$$, then $$\frac{1}{6}(\beta-14)^{2}$$ is equal to :

A. 16
B. 32
C. 8
D. 64

**Answer:** B

<details><summary>Solution</summary>

We have, $$S=\left\{x \in\left(-\frac{\pi}{2}, \frac{\pi}{2}\right): 9^{1-\tan ^{2} x}+9^{\tan ^{2} x}=10\right\}$$ and

$$\beta=\sum_\limits{x \in S} \tan ^{2}\left(\frac{x}{3}\right)$$

$$
\begin{aligned}
& 9^{1-\tan ^2 x}+9^{\tan ^2 x}=10 \\\\
&\Rightarrow \frac{9}{9^{\tan ^2 x}}+9^{\tan ^2 x}=10
\end{aligned}
$$

Let $9^{\tan ^2 x}=t$

$$
\frac{9}{t}+t=10 \Rightarrow t^2-10 t+9=0 \Rightarrow t=9 \text { or } 1
$$

If $t=9,9^{\tan ^2 x}=9 \Rightarrow x= \pm \frac{\pi}{4}$

If $t=1,9^{\tan ^2 x}=1 \Rightarrow x=0$

Also,

$$
\begin{aligned}
\beta & =\sum_{x \in S} \tan ^2\left(\frac{x}{3}\right) \\\\
& =\tan ^2\left(\frac{0}{3}\right)+\tan ^2\left(\frac{\pi}{12}\right)+\tan ^2\left(-\frac{\pi}{12}\right) \\\\
& =0+2 \tan ^2 \frac{\pi}{12}=2[2-\sqrt{3}]^2 \\\\
& =2[4+3-4 \sqrt{3}]=14-8 \sqrt{3}
\end{aligned}
$$

$$
\text { So, now } \frac{1}{6}(\beta-14)^2=\frac{1}{6}[14-8 \sqrt{3}-14]^2=\frac{1}{6} \times 64 \times 3=32
$$

</details>

---

### Q64. (JEE MAIN 2023 · medium)

If m and n respectively are the numbers of positive and negative values of $$\theta$$ in the interval $$[-\pi,\pi]$$ that satisfy the equation $$\cos 2\theta \cos {\theta  \over 2} = \cos 3\theta \cos {{9\theta } \over 2}$$, then mn is equal to ____________.


**Answer:** 25

<details><summary>Solution</summary>

$2 \cos 2 \theta \cos \frac{\theta}{2}=2 \cos 3 \theta \cos \frac{9 \theta}{2}$

$$
\begin{aligned}
& \cos \frac{5 \theta}{2}+\cos \frac{3 \theta}{2}=\cos \frac{15 \theta}{2}+\cos \frac{3 \theta}{2} \\\\
& \cos \frac{5 \theta}{2}=\cos \frac{15 \theta}{2} \\\\
& \frac{15 \theta}{2}=2 n \pi \pm \frac{5 \theta}{2} \\\\
& \frac{15 \theta}{2} \pm \frac{5 \theta}{2}=2 n \pi \\\\
& 10 \theta=2 n \pi \quad \text { or } 5 \theta=2 n \pi \\\\
& \theta=\frac{n \pi}{5} \text { or } \theta=\frac{2 n \pi}{5} \\\\
& \Rightarrow \theta=\frac{n \pi}{5}
\end{aligned}
$$

$$
\begin{aligned}
& \theta=\pm \pi, \pm \frac{4 \pi}{5}, \pm \frac{3 \pi}{5}, \pm \frac{2 \pi}{5}, \pm \frac{\pi}{5} \\\\
& m=5, \quad n=5 \\\\
& m n=25
\end{aligned}
$$

</details>

---

### Q65. (JEE MAIN 2023 · medium)

Let $$\mathrm{S = \{ \theta  \in [0,2\pi ):\tan (\pi \cos \theta ) + \tan (\pi \sin \theta ) = 0\}}$$. Then $$\sum\limits_{\theta  \in S} {{{\sin }^2}\left( {\theta  + {\pi  \over 4}} \right)} $$ is equal to __________.


**Answer:** 2

<details><summary>Solution</summary>

$$
\begin{aligned}
& \tan (\pi \cos \theta)+\tan (\pi \sin \theta)=0 \\\\
& \tan (\pi \cos \theta)=-\tan (\pi \sin \theta) \\\\
& \tan (\pi \cos \theta)=\tan (-\pi \sin \theta) \\\\
& \pi \cos \theta=\mathrm{n} \pi-\pi \sin \theta \\\\
& \sin \theta+\cos \theta=\mathrm{n} \text { where } \mathrm{n} \in \mathrm{I}
\end{aligned}
$$

possible values are $\mathrm{n}=0,1$ and $-1$ because

$$
-\sqrt{2} \leq \sin \theta+\cos \theta \leq \sqrt{2}
$$

Now it gives $\theta \in\left\{0, \frac{\pi}{2}, \frac{3 \pi}{4}, \frac{7 \pi}{4}, \frac{3 \pi}{2}, \pi\right\}$

So $\sum \limits_{\theta \in \mathrm{S}} \sin ^2\left(\theta+\frac{\pi}{4}\right)=2(0)+4\left(\frac{1}{2}\right)=2$

</details>

---

### Q66. (JEE MAIN 2023 · medium)

In a triangle ABC, if $$\cos \mathrm{A}+2 \cos \mathrm{B}+\cos C=2$$ and the lengths of the sides opposite to the angles A and C are 3 and 7 respectively, then $$\mathrm{\cos A-\cos C}$$ is equal to

A. $$\frac{3}{7}$$
B. $$\frac{9}{7}$$
C. $$\frac{10}{7}$$
D. $$\frac{5}{7}$$

**Answer:** C

<details><summary>Solution</summary>

$$
\begin{aligned}
& \cos A+2 \cos B+\cos C=2 \\\\
& \cos A+\cos C=2(1-\cos B) \\\\
& 2 \cos \frac{A+C}{2} \cos \left(\frac{A-C}{2}\right)=2 \times 2 \sin ^2 \frac{B}{2} \\\\
& \cos \frac{A-C}{2}=2 \sin \frac{B}{2} \\\\
& 2 \cos \frac{B}{2} \cos \frac{A-C}{2}=4 \sin \frac{B}{2} \cos \frac{B}{2} \\\\
& 2 \sin \left(\frac{A+C}{2}\right) \cos \left(\frac{A-C}{2}\right)=2 \sin B \\\\
& \sin A+\sin C=2 \sin B \\\\
& a+c=2 b \quad(\because a=3, c=7) \\\\
& \Rightarrow b=5 \quad
\end{aligned}
$$

$$
\begin{aligned}
\cos A & -\cos C=\frac{b^2+c^2-a^2}{2 b c}-\frac{a^2+b^2-c^2}{2 \mathrm{ab}} \\\\
& =\frac{25+49-9}{70}-\frac{9+25-49}{30} \\\\
& =\frac{65}{70}+\frac{1}{2}=\frac{20}{14}=\frac{10}{7}
\end{aligned}
$$

</details>

---

### Q67. (JEE MAIN 2023 · hard)

For a triangle $$ABC$$, the value of $$\cos 2A + \cos 2B + \cos 2C$$ is least. If its inradius is 3 and incentre is M, then which of the following is NOT correct?

A. $$\overrightarrow {MA} \,.\,\overrightarrow {MB}  =  - 18$$
B. $$\sin 2A + \sin 2B + \sin 2C = \sin A + \sin B + \sin C$$
C. perimeter of $$\Delta ABC$$ is 18$$\sqrt3$$
D. area of $$\Delta ABC$$ is $${{27\sqrt 3 } \over 2}$$

**Answer:** D

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1leaakxoi/de77c9da-f545-4c9b-9a36-c1c3bdfdb52e/dd3fa620-afb9-11ed-9a54-e3fe05ae6895/file-1leaakxoj.png)

If $\cos 2 \mathrm{~A}+\cos 2 \mathrm{~B}+\cos 2 \mathrm{C}$ is minimum then $\mathrm{A}=$ 

$\mathrm{B}=\mathrm{C}=60^{\circ}$

So $\triangle \mathrm{ABC}$ is equilateral

Now in-radias $r=3$

So in $\triangle \mathrm{MBD}$ we have

$$
\begin{aligned}
& \operatorname{tan} 30^{\circ}=\frac{M D}{B D}=\frac{r}{a / 2}=\frac{6}{a} \\\\
& 1 / \sqrt{3}=\frac{1}{a}=a=6 \sqrt{3}
\end{aligned}
$$

Perimeter of $\triangle \mathrm{ABC}=18 \sqrt{3}$

Area of $\triangle \mathrm{ABC}=\frac{\sqrt{3}}{4} a^2=27 \sqrt{3}$

</details>

---

### Q68. (JEE MAIN 2023 · medium)

A straight line cuts off the intercepts $$\mathrm{OA}=\mathrm{a}$$ and $$\mathrm{OB}=\mathrm{b}$$ on the positive directions of $$x$$-axis and $$y$$ axis respectively. If the perpendicular from origin $$O$$ to this line makes an angle of $$\frac{\pi}{6}$$ with positive direction of $$y$$-axis and the area of $$\triangle \mathrm{OAB}$$ is $$\frac{98}{3} \sqrt{3}$$, then $$\mathrm{a}^{2}-\mathrm{b}^{2}$$ is equal to :

A. $$\frac{392}{3}$$
B. 98
C. 196
D. $$\frac{196}{3}$$

**Answer:** A

<details><summary>Solution</summary>

$${1 \over 2}ab = {{98\sqrt 3 } \over 3}$$

![](https://app-content.cdn.examgoal.net/image/1leq0ppnt/4e6ea50d-9a35-4fc8-8434-5621ca292f68/d132e190-b85f-11ed-8195-4f3c56fa1eb5/file-1leq0ppnu.png)

$$ \Rightarrow \sqrt 3 ab = 196$$ ..... (i)

$$OP = OB\cos 30^\circ  = OA\cos 60^\circ $$

$$ \Rightarrow {{b\sqrt 3 } \over 2} = {a \over 2}$$

$$ \Rightarrow \sqrt 3 b = a$$ ..... (ii)

By (i) and (ii)

$${a^2} = 196$$

$$a = 14$$

$${b^2} = {{{a^2}} \over 3}$$

$${a^2} - {b^2} = {{2{a^2}} \over 3} = {{392} \over 3}$$

</details>

---

### Q69. (JEE MAIN 2023 · medium)

If the line $x=y=z$ intersects the line

$x \sin A+y \sin B+z \sin C-18=0=x \sin 2 A+y \sin 2 B+z \sin 2 C-9$,

where $A, B, C$ are the angles of a triangle $A B C$, then $80\left(\sin \frac{A}{2} \sin \frac{B}{2} \sin \frac{C}{2}\right)$

is equal to ______________.


**Answer:** 5

<details><summary>Solution</summary>

$$
\begin{aligned}
&x= y=z=k(\text { let }) \\\\
&\therefore k(\sin A+\sin B+\sin C)=18 \\\\
&\Rightarrow k\left(4 \cos \frac{A}{2} \cdot \cos \frac{B}{2} \cdot \cos \frac{C}{2}\right)=18 \\\\
& k(\sin 2 A+\sin 2 B+\sin 2 C)=9 \\\\
&\Rightarrow k(4 \sin A \cdot \sin B \cdot \sin C)=9 \ldots \text { (ii) } \\\\
& \text {(ii)} /\text {(i)} \\\\
& 8 \sin \frac{A}{2} \cdot \sin \frac{B}{2} \cdot \sin \frac{C}{2}=\frac{9}{18} \\\\
&\Rightarrow 80 \sin \frac{A}{2} \cdot \sin \frac{B}{2} \cdot \sin \frac{C}{2}=5
\end{aligned}
$$

</details>

---

### Q70. (JEE MAIN 2023 · hard)

In the figure, $$\theta_{1}+\theta_{2}=\frac{\pi}{2}$$ and $$\sqrt{3}(\mathrm{BE})=4(\mathrm{AB})$$. If the area of $$\triangle \mathrm{CAB}$$ is $$2 \sqrt{3}-3$$ unit $${ }^{2}$$, when $$\frac{\theta_{2}}{\theta_{1}}$$ is the largest, then the perimeter (in unit) of $$\triangle \mathrm{CED}$$ is equal to _________.

![](https://app-content.cdn.examgoal.net/image/1lgx2w8e8/582e6e02-a57b-4cea-9c29-28da229ff05a/441620f0-e3da-11ed-8980-5964013fc86a/file-1lgx2w8e9.png)


**Answer:** 6

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/6y3zli1lnk6r0mj/2e1e2dc2-1bc0-46e6-95cc-c6b581c795c0/aac42bb0-6758-11ee-a06a-699a057b80c4/file-6y3zli1lnk6r0mk.png)

We have, $\theta_1+\theta_2=\frac{\pi}{2}$ and $\sqrt{3}(B E)=4 A B$

Let $A B=x$ unit

$$
\begin{aligned}
& A C=x \tan \theta_1 \\\\
& E D=x \tan \theta_2 \\\\
& B E=B D+D E
\end{aligned}
$$

$$
\begin{array}{rlrl}
& \Rightarrow \frac{4}{\sqrt{3}} x  =x\left(\tan \theta_1+\tan \theta_2\right)  {[\because \sqrt{3} B E=4 A B]} \\\\
& \Rightarrow \frac{4}{\sqrt{3}}=\tan \theta_1+\tan \left(\frac{\pi}{2}-\theta_1\right)  {\left[\because \theta_1+\theta_2=\frac{\pi}{2}\right]}
\end{array}
$$

$$
\begin{aligned}
& \Rightarrow \tan \theta_1+\cot \theta_1=\frac{4}{\sqrt{3}}=\sqrt{3}+\frac{1}{\sqrt{3}} \\\\
& \Rightarrow \tan \theta_1=\sqrt{3} \text { or } \theta_1=\frac{\pi}{3} \text { and } \theta_2=\frac{\pi}{6} \\\\
& \operatorname{or} \theta_1=\frac{\pi}{6} \text { and } \theta_2=\frac{\pi}{3}
\end{aligned}
$$

$\because \frac{\theta_2}{\theta_1}$ is largest

$$
\therefore \theta_1=\frac{\pi}{6} \text { and } \theta_2=\frac{\pi}{3}
$$

$$
\begin{aligned}
& \text { Area of } \triangle C A B=\frac{1}{2} \times x \times x \tan \theta_1 \\\\
& \Rightarrow  \frac{x^2 \tan \theta_1}{2}=2 \sqrt{3}-3 \\\\
& \Rightarrow  x^2=\frac{2(2 \sqrt{3}-3)}{\tan \frac{\pi}{6}}=12-6 \sqrt{3} \\\\\
& \Rightarrow x=3-\sqrt{3}
\end{aligned}
$$

$$
\text { Also, } C E=\sqrt{x^2+x^2 \tan ^2 \frac{\pi}{3}}=(3-\sqrt{3}) \times 2=6-2 \sqrt{3}
$$

Perimeter of $\triangle C E D$

$$
\begin{aligned}
& =C D+D E+C E \\\\
& =(3-\sqrt{3})+(3-\sqrt{3}) \tan \frac{\pi}{3}+6-2 \sqrt{3} \\\\
& =3-\sqrt{3}+3 \sqrt{3}-3+6-2 \sqrt{3}=6
\end{aligned}
$$

</details>

---

### Q71. (JEE MAIN 2023 · easy)

The angle of elevation of the top $$\mathrm{P}$$ of a tower from the feet of one person standing due South of the tower is $$45^{\circ}$$ and from the feet of another person standing due west of the tower is $$30^{\circ}$$. If the height of the tower is 5 meters, then the distance (in meters) between the two persons is equal to

A. 10
B. $$\frac{5}{2} \sqrt{5}$$
C. $$5 \sqrt{5}$$
D. 5

**Answer:** A

<details><summary>Solution</summary>

Let's denote the person standing due south as S and the one standing due west as W. Also, let the tower be at point T.

From person S's perspective, we have a right triangle $\triangle SPT$. The height of the tower PT is given as 5m, which is the opposite side for angle S. The angle at S is $45^\circ$. From the tangent trigonometric ratio, we have :

$
\tan{45^\circ} = \frac{PT}{ST} = \frac{5}{ST}
$

Since $\tan{45^\circ}=1$, we get $ST = 5$m.

Similarly, from person W's perspective, we have a right triangle $\triangle WPT$. The angle at W is $30^\circ$. From the tangent trigonometric ratio, we have:

$\tan{30^\circ} = \frac{PT}{WT} = \frac{5}{WT}$

Since $\tan{30^\circ}=\frac{1}{\sqrt{3}}$, we get $WT = 5\sqrt{3}$m.

Since S and W are perpendicular to each other (one is due south and the other is due west), $\triangle SWT$ forms a right triangle. 

We can find $SW$ (the distance between the two people) using the Pythagorean theorem:

$
SW^2 = ST^2 + WT^2 = 5^2 + (5\sqrt{3})^2 = 25 + 75 = 100
$

So, $SW = \sqrt{100} = 10$m. 

Hence, the correct answer is 10 meters, which corresponds to Option A.

</details>

---

### Q72. (JEE MAIN 2023 · medium)

From the top $$\mathrm{A}$$ of a vertical wall $$\mathrm{AB}$$ of height $$30 \mathrm{~m}$$, the angles of depression of the top $$\mathrm{P}$$ and bottom $$\mathrm{Q}$$ of a vertical tower $$\mathrm{PQ}$$ are $$15^{\circ}$$ and $$60^{\circ}$$ respectively, $$\mathrm{B}$$ and $$\mathrm{Q}$$ are on the same horizontal level. If $$\mathrm{C}$$ is a point on $$\mathrm{AB}$$ such that $$\mathrm{CB}=\mathrm{PQ}$$, then the area (in $$\mathrm{m}^{2}$$ ) of the quadrilateral $$\mathrm{BCPQ}$$ is equal to :

A. $$200(3-\sqrt{3})$$
B. $$300(\sqrt{3}-1)$$
C. $$300(\sqrt{3}+1)$$
D. $$600(\sqrt{3}-1)$$

**Answer:** D

<details><summary>Solution</summary>

Given, $A B$ be a vertical wall of height $30 \mathrm{~m}$ and $P Q$ be a vertical tower.

Such that $\angle B Q A=\angle T A Q=60^{\circ}$ (Alternate angles)

and $\angle C P A=\angle T A P=15^{\circ}$

![](https://app-content.cdn.examgoal.net/image/6y3zli1lnoi86a2/300ca189-bd8f-4def-ab5a-3cd9c710ee8f/aee81b90-69b8-11ee-a65f-213955fd9d72/file-6y3zli1lnoi86a3.png)

Now, $\tan 60^{\circ}=\frac{A B}{B Q}=\frac{30}{B Q}$

$$
\begin{array}{ll}
&\Rightarrow  \sqrt{3}=\frac{30}{B Q} \\\\
&\Rightarrow  B Q=\frac{30}{\sqrt{3}}=10 \sqrt{3}
\end{array}
$$

$$
\begin{aligned}
& \text { and } \tan 15^{\circ}=\frac{A C}{P C} \\\\
& \Rightarrow 2-\sqrt{3}=\frac{A C}{10 \sqrt{3}} (\because P C=B Q) \\\\
& \Rightarrow A C=10 \sqrt{3}(2-\sqrt{3})=20 \sqrt{3}-30 \\\\
& \therefore B C=A B-A C=30-(20 \sqrt{3}-30)=60-20 \sqrt{3}
\end{aligned}
$$

$\therefore$ Area of quadrilateral $B C P Q$

$$
\begin{aligned}
& =B Q \times B C=10 \sqrt{3} \times(60-20 \sqrt{3}) \\\\
& =10(60 \sqrt{3}-60) \\\\
& =600(\sqrt{3}-1) \mathrm{m}^2
\end{aligned}
$$

</details>

---

### Q73. (JEE ADVANCED 2023 · hard)

$$
\text { Then the inradius of the triangle } A B C \text { is }
$$ :


**Answer:** 0.25

<details><summary>Solution</summary>

In radius $ r=\frac{\Delta}{S}=\left[\frac{a}{2 R(\sin A+\sin B+\sin C)}\right)$

$$
\begin{aligned}
r & =\frac{a}{\sin \left(\frac{\pi}{2}-2 C\right) \sin \left(\frac{\pi}{2}+C\right)+\sin C} \\\\
& =\frac{a}{\cos 2 C+\cos C+\sin C} \\\\
& =\frac{a}{\cos 2 C+\sqrt{1+\sin 2 C}} \\\\
& =\frac{\frac{3 \sqrt{7}}{16}}{\sqrt{\frac{7}{4}}+\sqrt{\frac{7}{2}}}=\frac{1}{4} \\\\
\Rightarrow r & =\frac{1}{4}=0.25 \\\\
\Rightarrow r & =0.25
\end{aligned}
$$

</details>

---

### Q74. (JEE ADVANCED 2023 · hard)

$$
\text { Let } a \text { be the area of the triangle } A B C \text {. Then the value of }(64 a)^2 \text { is }
$$ :


**Answer:** 1008

<details><summary>Solution</summary>

Area of $\triangle A B C=\frac{A B \cdot B C \cdot A C}{4 R}$

$$
\begin{aligned}
\Rightarrow  a & =\frac{8 \sin A \cdot \sin B \sin C}{4} \\\\
& =2 \sin \left(\frac{\pi}{2}-2 C\right) \sin \left(\frac{\pi}{2}+C\right) \sin C \\\\
& =2 \cos 2 C \cdot \cos C \cdot \sin C \\\\
& =\cos 2 C \cdot \sin 2 C \\\\
& =\sqrt{1-\sin ^2 2 C} \cdot \sin 2 C \\\\
& =\sqrt{1-\frac{9}{6}} \cdot \times \frac{3}{4} \\\\
&\Rightarrow  a  =\frac{3 \sqrt{7}}{16} \\\\
& \therefore (64 a)^2  =1008
\end{aligned}
$$

</details>

---

### Q75. (JEE MAIN 2022 · medium)

$$2 \sin \left(\frac{\pi}{22}\right) \sin \left(\frac{3 \pi}{22}\right) \sin \left(\frac{5 \pi}{22}\right) \sin \left(\frac{7 \pi}{22}\right) \sin \left(\frac{9 \pi}{22}\right)$$ is equal to :

A. $$\frac{3}{16}$$
B. $$\frac{1}{16}$$
C. $$\frac{1}{32}$$
D. $$\frac{9}{32}$$

**Answer:** B

<details><summary>Solution</summary>

$$2\sin {\pi  \over {22}}\sin {{3\pi } \over {22}}\sin {{5\pi } \over {22}}\sin {{7\pi } \over {22}}\sin {{9\pi } \over {22}}$$

$$ = 2\sin \left( {{{11\pi  - 10\pi } \over {22}}} \right)\sin \left( {{{11\pi  - 8\pi } \over {22}}} \right)\sin \left( {{{11\pi  - 6\pi } \over {22}}} \right)\sin \left( {{{11\pi  - 4\pi } \over {22}}} \right)\sin \left( {{{11\pi  - 2\pi } \over {22}}} \right)$$

$$ = 2\cos {\pi  \over {11}}\cos {{2\pi } \over {11}}\cos {{3\pi } \over {11}}\cos {{4\pi } \over {11}}\cos {{5\pi } \over {11}}$$

$$ = {{2\sin {{32\pi } \over {11}}} \over {{2^5}\sin {\pi  \over {11}}}}$$

$$ = {1 \over {16}}$$

</details>

---

### Q76. (JEE MAIN 2022 · medium)

If cot$$\alpha$$ = 1 and sec$$\beta$$ = $$ - {5 \over 3}$$, where $$\pi  < \alpha  < {{3\pi } \over 2}$$ and $${\pi  \over 2} < \beta  < \pi $$, then the value of $$\tan (\alpha  + \beta )$$ and the quadrant in which $$\alpha$$ + $$\beta$$ lies, respectively are :

A. $$ - {1 \over 7}$$ and IV^{th} quadrant
B. 7 and I^{st} quadrant
C. $$-$$7 and IV^{th} quadrant
D. $$ {1 \over 7}$$ and I^{st} quadrant

**Answer:** A

<details><summary>Solution</summary>

$\because \cot \alpha=1, \quad \alpha \in\left(\pi, \frac{3 \pi}{2}\right)$

 then $\tan \alpha=1$ 

and $\sec \beta=-\frac{5}{3}, \quad \beta \in\left(\frac{\pi}{2}, \pi\right)$ 

then $\tan \beta=-\frac{4}{3}$

$\therefore \tan (\alpha+\beta)=\frac{\tan \alpha+\tan \beta}{1-\tan \alpha \cdot \tan \beta}$

$$
\begin{aligned}
&=\frac{1-\frac{4}{3}}{1+\frac{4}{3}} \\\\
&=-\frac{1}{7}
\end{aligned}
$$

$$
\alpha+\beta \in\left(\frac{3 \pi}{2}, 2 \pi\right) \text { i.e. fourth quadrant }
$$

</details>

---

### Q77. (JEE MAIN 2022 · medium)

$$\alpha  = \sin 36^\circ $$ is a root of which of the following equation?

A. $$16{x^4} - 10{x^2} - 5 = 0$$
B. $$16{x^4} + 20{x^2} - 5 = 0$$
C. $$16{x^4} - 20{x^2} + 5 = 0$$
D. $$4{x^4} - 10{x^2} + 5 = 0$$

**Answer:** C

<details><summary>Solution</summary>

Given that $\alpha = \sin 36^\circ$, we need to determine which equation it is a root of.

We start with the known relationship for $\cos 72^\circ$:

$ \cos 72^\circ = \frac{\sqrt{5}-1}{4} $

Using the double-angle formula for cosine:

$ \cos 72^\circ = 1 - 2 \sin^2 36^\circ $

Substitute $\alpha$ for $\sin 36^\circ$:

$ 1 - 2\alpha^2 = \frac{\sqrt{5}-1}{4} $

Multiply both sides by 4:

$ 4 - 8\alpha^2 = \sqrt{5} - 1 $

Add 1 to both sides:

$ 5 - 8\alpha^2 = \sqrt{5} $

Square both sides to eliminate the radical:

$ (5 - 8\alpha^2)^2 = 5 $

Expand the left side:

$ 25 + 64\alpha^4 - 80\alpha^2 = 5 $

Simplify by subtracting 5 from both sides:

$ 64\alpha^4 - 80\alpha^2 + 20 = 0 $

Divide the entire equation by 4:

$ 16\alpha^4 - 20\alpha^2 + 5 = 0 $

Thus, the equation $16\alpha^4 - 20\alpha^2 + 5 = 0$ is the one for which $\alpha = \sin 36^\circ$ is a root.

</details>

---

### Q78. (JEE MAIN 2022 · medium)

The value of $$\cos \left( {{{2\pi } \over 7}} \right) + \cos \left( {{{4\pi } \over 7}} \right) + \cos \left( {{{6\pi } \over 7}} \right)$$ is equal to :

A. $$-$$1
B. $$-$$$${1 \over 2}$$
C. $$-$$$${1 \over 3}$$
D. $$-$$$${1 \over 4}$$

**Answer:** B

<details><summary>Solution</summary>

$$\cos {{2\pi } \over 7} + \cos {{4\pi } \over 7} + \cos {{6\pi } \over 7} = {{\sin 3\left( {{\pi  \over 7}} \right)} \over {\sin {\pi  \over 7}}}\cos {{\left( {{{2\pi } \over 7} + {{6\pi } \over 7}} \right)} \over 2}$$

$$ = {{\sin \left( {{{3\pi } \over 7}} \right)\,.\,\cos \left( {{{4\pi } \over 7}} \right)} \over {\sin \left( {{\pi  \over 7}} \right)}}$$

$$ = {{2\sin {{4\pi } \over 7}\cos {{4\pi } \over 7}} \over {2\sin {\pi  \over 7}}}$$

$$ = {{\sin \left( {{{8\pi } \over 7}} \right)} \over {2\sin {\pi  \over 7}}} = {{ - \sin {\pi  \over 7}} \over {2\sin {\pi  \over 7}}} = {{ - 1} \over 2}$$

</details>

---

### Q79. (JEE MAIN 2022 · medium)

$$16\sin (20^\circ )\sin (40^\circ )\sin (80^\circ )$$ is equal to :

A. $$\sqrt 3 $$
B. 2$$\sqrt 3 $$
C. 3
D. 4$$\sqrt 3 $$

**Answer:** B

<details><summary>Solution</summary>

$$16\sin 20^\circ \,.\,\sin 40^\circ \,.\,\sin 80^\circ $$

$$ = 4\sin 60^\circ $$ {$$\because$$ $$4\sin \theta \,.\,\sin (60^\circ  - \theta )\,.\,\sin (60^\circ  + \theta ) = \sin 3\theta $$}

$$ = 2\sqrt 3 $$

</details>

---

### Q80. (JEE MAIN 2022 · medium)

The value of 2sin (12$$^\circ$$) $$-$$ sin (72$$^\circ$$) is :

A. $${{\sqrt 5 (1 - \sqrt 3 )} \over 4}$$
B. $${{1 - \sqrt 5 } \over 8}$$
C. $${{\sqrt 3 (1 - \sqrt 5 )} \over 2}$$
D. $${{\sqrt 3 (1 - \sqrt 5 )} \over 4}$$

**Answer:** D

<details><summary>Solution</summary>

$$2\sin 12^\circ  - \sin 72^\circ $$

$$ = \sin 12^\circ  + ( - 2\cos 42^\circ \,.\,\sin 30^\circ )$$

$$ = \sin 12^\circ  - \cos 42^\circ $$

$$ = \sin 12^\circ  - \sin 48^\circ $$

$$ = 2\sin 18^\circ \,.\,\cos 30^\circ $$

$$ =  - 2\left( {{{\sqrt 5  - 1} \over 4}} \right)\,.\,{{\sqrt 3 } \over 2}$$

$$ = {{\sqrt 3 \left( {1 - \sqrt 5 } \right)} \over 4}$$

</details>

---

### Q81. (JEE MAIN 2022 · medium)

If $${\sin ^2}(10^\circ )\sin (20^\circ )\sin (40^\circ )\sin (50^\circ )\sin (70^\circ ) = \alpha  - {1 \over {16}}\sin (10^\circ )$$, then $$16 + {\alpha ^{ - 1}}$$ is equal to __________.


**Answer:** 80

<details><summary>Solution</summary>

$$(\sin 10^\circ \,.\,\sin 50^\circ \,.\,\sin 70^\circ )\,.\,(\sin 10^\circ \,.\,\sin 20^\circ \,.\,\sin 40^\circ )$$

$$ = \left( {{1 \over 4}\sin 30^\circ } \right)\,.\,\left[ {{1 \over 2}\sin 10^\circ (\cos 20^\circ  - \cos 60^\circ )} \right]$$

$$ = {1 \over {16}}\left[ {\sin 10^\circ \left( {\cos 20^\circ  - {1 \over 2}} \right)} \right]$$

$$ = {1 \over {32}}[2\sin 10^\circ \,.\,\cos 20^\circ  - \sin 10^\circ ]$$

$$ = {1 \over {32}}[\sin 30^\circ  - \sin 10^\circ  - \sin 10^\circ ]$$

$$ = {1 \over {64}} - {1 \over {64}}\sin 10^\circ $$

Clearly, $$\alpha  = {1 \over {64}}$$

Hence $$16 + {\alpha ^{ - 1}} = 80$$

</details>

---

### Q82. (JEE MAIN 2022 · medium)

The number of elements in the set $$S=\left\{x \in \mathbb{R}: 2 \cos \left(\frac{x^{2}+x}{6}\right)=4^{x}+4^{-x}\right\}$$ is :

A. 1
B. 3
C. 0
D. infinite

**Answer:** A

<details><summary>Solution</summary>

Given,

$$2\cos \left( {{{{x^2} + x} \over 6}} \right) = {4^x} + {4^{ - x}}$$

We know,

A.M $$\ge$$ G.M

$$\therefore$$ for 4^{x} and 4^{$$-$$x}

$${{{4^x} + {4^{ - x}}} \over 2} \ge \sqrt {{4^x}\,.\,{4^{ - x}}} $$

$$ \Rightarrow {{{4^x} + {4^{ - x}}} \over 2} \ge 1$$

$$ \Rightarrow {4^x} + {4^{ - x}} \ge 2$$ ...... (1)

And we know,

$$ - 1 \le \cos x \le 1$$

$$\therefore$$ $$ - 1 \le \cos \left( {{{{x^2} + x} \over 6}} \right) \le 1$$

$$ - 2 \le 2\cos \left( {{{{x^2} + x} \over 6}} \right) \le 2$$ ...... (2)

(1) and (2) both satisfies only when both equal to 2.

$$\therefore$$ $$2\cos \left( {{{{x^2} + x} \over 6}} \right) = 2$$

$$ \Rightarrow \cos \left( {{{{x^2} + x} \over 6}} \right) = 1$$

$$ \Rightarrow \cos \left( {{{{x^2} + x} \over 6}} \right) = \cos 0$$

$$ \Rightarrow {{{x^2} + x} \over 6} = 0$$

$$ \Rightarrow {x^2} + x = 0$$

$$ \Rightarrow x(x + 1) = 0$$

$$ \Rightarrow x = 0, - 1$$

When $$x = 0$$,

L.H.S $$ = 2\cos \left( {{{{x^2} + x} \over 6}} \right)$$

$$ = 2\cos \left( {{0 \over 6}} \right)$$

$$ = 2\cos 0$$

$$ = 2\,.\,1$$

$$ = 2$$

R.H.S $$ = {4^x} + {4^{ - x}}$$

$$ = {4^0} + {4^0}$$

$$ = 2$$

$$\therefore$$ $$x = 0$$ is accepted.

Now, when $$x =  - 1$$,

L.H.S $$ = 2\cos \left( {{{{x^2} + x} \over 6}} \right)$$

$$ = 2\cos \left( {{{1 - 1} \over 6}} \right)$$

$$ = 2\cos 0 = 2$$

R.H.S $$ = {4^x} + {4^{ - x}}$$

$$ = {4^{ - 1}} + {4^1}$$

$$ = {1 \over 4} + 4$$

$$ = {{17} \over 4}$$

$$\therefore$$ L.H.S $$\ne$$ R.H.S

$$\therefore$$ $$x =  - 1$$ is not a solution.

$$\therefore$$ Only one solution possible which is $$x = 0$$.

</details>

---

### Q83. (JEE MAIN 2022 · medium)

Let $$S=\left\{\theta \in\left(0, \frac{\pi}{2}\right): \sum\limits_{m=1}^{9} \sec \left(\theta+(m-1) \frac{\pi}{6}\right) \sec \left(\theta+\frac{m \pi}{6}\right)=-\frac{8}{\sqrt{3}}\right\}$$. Then

A. $$
S=\left\{\frac{\pi}{12}\right\}
$$
B. $$
S=\left\{\frac{2 \pi}{3}\right\}
$$
C. $$
\sum\limits_{\theta \in S} \theta=\frac{\pi}{2}
$$
D. $$
\sum\limits_{\theta \in S} \theta=\frac{3\pi}{4}
$$

**Answer:** C

<details><summary>Solution</summary>

$$s = \left\{ {0 \in \left( {0,{\pi  \over 2}} \right):\sum\limits_{m = 1}^9 {\sec \left( {\theta  + (m - 1){\pi  \over 6}} \right)\sec \left( {\theta  + {{m\pi } \over 6}} \right) =  - {8 \over {\sqrt 3 }}} } \right\}$$.

$$\sum\limits_{m = 1}^9 {{1 \over {\cos \left( {\theta  + (m - 1){\pi  \over 6}} \right)}}\cos \left( {\theta  + m{\pi  \over 6}} \right)} $$

$${1 \over {\sin \left( {{\pi  \over 6}} \right)}}\sum\limits_{m = 1}^9 {{{\sin \left[ {\left( {\theta  + {{m\pi } \over 6}} \right) - \left( {\theta  + (m - 1){\pi  \over 6}} \right)} \right]} \over {\cos \left( {\theta  + (m - 1){\pi  \over 6}} \right)\cos \left( {\theta  + m{\pi  \over 6}} \right)}}} $$

$$ = 2\sum\limits_{m = 1}^9 {\left[ {\tan \left( {\theta  + {{m\pi } \over 6}} \right) - \tan \left( {\theta  + (m - 1){\pi  \over 6}} \right)} \right]} $$

Now,

$$\matrix{
   {m = 1} & {2\left[ {\tan \left( {\theta  + {\pi  \over 6}} \right) - \tan (\theta )} \right]}  \cr 
   {m = 2} & {2\left[ {\tan \left( {\theta  + {{2\pi } \over 6}} \right) - \tan \left( {\theta  + {\pi  \over 6}} \right)} \right]}  \cr 
   {\matrix{
   .  \cr 
   .  \cr 
   .  \cr 

 } } & {}  \cr 
   {m = 9} & {2\left[ {\tan \left( {\theta  + {{9\pi } \over 6}} \right) - \tan \left( {\theta  + 8{\pi  \over 6}} \right)} \right]}  \cr 

 } $$

$$\therefore$$ $$ = 2\left[ {\tan \left( {\theta  + {{3\pi } \over 2}} \right) - \tan \theta } \right] = {{ - 8} \over {\sqrt 3 }}$$

$$ =  - 2[\cot \theta  + \tan \theta ] = {{ - 8} \over {\sqrt 3 }}$$

$$ =  - {{2 \times 2} \over {2\sin \theta \cos \theta }} = {{ - 8} \over {\sqrt 3 }}$$

$$ = {1 \over {\sin 2\theta }} = {2 \over {\sqrt 3 }}$$

$$ \Rightarrow \sin 2\theta  = {{\sqrt 3 } \over 2}$$

$$2\theta  = {\pi  \over 3}$$

$$2\theta  = {{2\pi } \over 3}$$

$$\theta  = {\pi  \over 6}$$

$$\theta  = {\pi  \over 3}$$

$$\sum {{\theta _i} = {\pi  \over 6} + {\pi  \over 3} = {\pi  \over 2}} $$

</details>

---

### Q84. (JEE MAIN 2022 · hard)

Let $$S=\left\{\theta \in[0,2 \pi]: 8^{2 \sin ^{2} \theta}+8^{2 \cos ^{2} \theta}=16\right\} .$$ Then $$n(s) + \sum\limits_{\theta  \in S}^{} {\left( {\sec \left( {{\pi  \over 4} + 2\theta } \right)\cos ec\left( {{\pi  \over 4} + 2\theta } \right)} \right)} $$ is equal to:

A. 0
B. $$-$$2
C. $$-$$4
D. 12

**Answer:** C

<details><summary>Solution</summary>

$$S = \left\{ {\theta  \in [0,2\pi ]:{8^{2{{\sin }^2}\theta }} + {8^{2{{\cos }^2}\theta }} = 16} \right\}$$

Now apply AM $$\ge$$ GM for $${8^{2{{\sin }^2}\theta }},\,{8^{2{{\cos }^2}\theta }}$$

$${{{8^{2{{\sin }^2}\theta }} + {8^{2{{\cos }^2}\theta }}} \over 2} \ge {\left( {{8^{2{{\sin }^2}\theta  + 2{{\cos }^2}\theta }}} \right)^{{1 \over 2}}}$$

$$8 \ge 8$$

$$ \Rightarrow {8^{2{{\sin }^2}\theta }} = {8^{2{{\cos }^2}\theta }}$$

or $${\sin ^2}\theta  = {\cos ^2}\theta $$

$$\therefore$$ $$\theta  = {\pi  \over 4},{{3\pi } \over 4},{{5\pi } \over 4},{{7\pi } \over 4}$$

$$n(S) + \sum\limits_{\theta  \in S}^{} {\sec \left( {{\pi  \over 4} + 2\theta } \right)\cos ec\left( {{\pi  \over 4} + 2\theta } \right)} $$

$$4 + \sum\limits_{\theta  \in S}^{} {{2 \over {2\sin \left( {{\pi  \over 4} + 2\theta } \right)\cos \left( {{\pi  \over 4} + 2\theta } \right)}}} $$

$$ = 4 + \sum\limits_{\theta  \in S}^{} {{2 \over {\sin \left( {{\pi  \over 2} + 4\theta } \right)}} = 4 + 2\sum\limits_{\theta  \in S}^{} {\cos ec\left( {{\pi  \over 2} + 4\theta } \right)} } $$

$$ = 4 + 2\left[ {\cos ec\left( {{\pi  \over 2} + \pi } \right)\cos ec\left( {{\pi  \over 2} + 3\pi } \right) + \cos ec\left( {{\pi  \over 2} + 5\pi } \right) + \cos ec\left( {{\pi  \over 2} + 7\pi } \right)} \right]$$

$$ = 4 + 2\left[ { - \cos ec{\pi  \over 2} - \cos ec{\pi  \over 2} - \cos ec{\pi  \over 2} - \cos ec{\pi  \over 2}} \right]$$

$$ = 4 - 2(4)$$

$$ = 4 - 8$$

$$ =  - 4$$

</details>

---

### Q85. (JEE MAIN 2022 · medium)

The number of solutions of $$|\cos x|=\sin x$$, such that $$-4 \pi \leq x \leq 4 \pi$$ is :

A. 4
B. 6
C. 8
D. 12

**Answer:** C

<details><summary>Solution</summary>

Period of $$|\cos x| = \pi $$

And period of $$\sin x = 2\pi $$

![](https://app-content.cdn.examgoal.net/image/1l79feq7m/e60ffdfa-9b90-49e0-8009-cd68f405095b/71f7d120-24aa-11ed-8d2e-5f0df5271c2d/file-1l79feq7n.png)

Graph of $$\sin x$$ and $$|\cos x|$$ cuts each other at two points A and B in $$\left[ {0,2\pi } \right]$$

So, in $$\left[ { - 4\pi ,4\pi } \right]$$, total 4 similar graph will be present and graph of $$\sin x$$ and $$|\cos x|$$ will cut $$4 \times 2 = 8$$ times.

$$\therefore$$ Total possible solutions = 8.

</details>

---

### Q86. (JEE MAIN 2022 · medium)

Let for some real numbers $$\alpha$$ and $$\beta$$, $$a = \alpha  - i\beta $$. If the system of equations $$4ix + (1 + i)y = 0$$ and $$8\left( {\cos {{2\pi } \over 3} + i\sin {{2\pi } \over 3}} \right)x + \overline a y = 0$$ has more than one solution, then $${\alpha  \over \beta }$$ is equal to

A. $$ - 2\sqrt 3 $$
B. $$2 - \sqrt 3 $$
C. $$2 + \sqrt 3 $$
D. $$ - 2 - \sqrt 3 $$

**Answer:** B

<details><summary>Solution</summary>

Given $$a = \alpha  - i\beta $$ and

$$4ix + (1 + i)y = 0$$ ...... (i)

$$8\left( {\cos {{2\pi } \over 3} + i\sin {{2\pi } \over 3}} \right)x + \overline a y = 0$$ .... (ii)

By (i)

$${x \over y} = {{ - (1 + i)} \over {4i}}$$ ...... (iii)

By (ii)

$${x \over y} = {{ - \overline a } \over {8\left( {{{ - 1} \over 2} + {{\sqrt 3 i} \over 2}} \right)}}$$ ..... (iv)

Now by (iii) and (iv)

$${{1 + i} \over {4i}} = {{\overline a } \over {4\left( { - 1 + \sqrt 3 i} \right)}}$$

$$ \Rightarrow \overline a  = \left( {\sqrt 3  - 1} \right) + \left( {\sqrt 3  + 1} \right)i$$

$$ \Rightarrow \alpha  + i\beta  = \left( {\sqrt 3  - 1} \right) + \left( {\sqrt 3  + 1} \right)i$$

$$\therefore$$ $${\alpha  \over \beta } = {{\sqrt 3  - 1} \over {\sqrt 3  + 1}} = 2 - \sqrt 3 $$

</details>

---

### Q87. (JEE MAIN 2022 · medium)

The number of solutions of the equation 

$$\cos \left( {x + {\pi  \over 3}} \right)\cos \left( {{\pi  \over 3} - x} \right) = {1 \over 4}{\cos ^2}2x$$, $$x \in [ - 3\pi ,3\pi ]$$ is :

A. 8
B. 5
C. 6
D. 7

**Answer:** D

<details><summary>Solution</summary>

$$\cos \left( {x + {\pi  \over 3}} \right)\cos \left( {{\pi  \over 3} - x} \right) = {1 \over 4}{\cos ^2}2x,\,x \in [ - 3\pi ,\,3\pi ]$$

$$ \Rightarrow \cos 2x + \cos {{2\pi } \over 3} = {1 \over 2}{\cos ^2}2x$$

$$ \Rightarrow {\cos ^2}2x - 2\cos 2x - 1 = 0$$

$$ \Rightarrow \cos 2x = 1$$

$$\therefore$$ $$x =  - 3\pi ,\, - 2\pi ,\, - \pi ,\,0,\,\pi ,\,2\pi ,\,3\pi $$

$$\therefore$$ Number of solutions = 7

</details>

---

### Q88. (JEE MAIN 2022 · medium)

Let $$S = \left\{ {\theta  \in [ - \pi ,\pi ] - \left\{ { \pm \,\,{\pi  \over 2}} \right\}:\sin \theta \tan \theta  + \tan \theta  = \sin 2\theta } \right\}$$.

 If $$T = \sum\limits_{\theta \, \in \,S}^{} {\cos 2\theta } $$, then T + n(S) is equal to :

A. 7 + $$\sqrt 3 $$
B. 9
C. 8 + $$\sqrt 3 $$
D. 10

**Answer:** B

<details><summary>Solution</summary>

$\tan \theta(\sin \theta+1)-\sin 2 \theta=0$

$$
\begin{aligned}
&\tan \theta\left(\sin \theta+1-2 \cos ^{2} \theta\right)=0 \\\\
&\Rightarrow \tan \theta=0 \text { or } 2 \sin ^{2} \theta+\sin \theta-1=0 \\\\
&\Rightarrow(2 \sin \theta+1)(\sin \theta-1)=0 \\\\
&\Rightarrow \sin \theta=\frac{-1}{2} \text { or } 1
\end{aligned}
$$

But, $\sin \theta=1$ not possible

$$
\theta=0, \pi,-\pi,-\frac{\pi}{6}, \frac{-5 \pi}{6}
$$

$$
\mathrm{n}(\mathrm{S})=5
$$

$$
T=\sum \cos 2 \theta=\cos 0^{\circ}+\cos 2 \pi+\cos (-2 \pi)
+\cos \left(-\frac{5 \pi}{3}\right)+\cos \left(-\frac{\pi}{3}\right)
$$

= 4

</details>

---

### Q89. (JEE MAIN 2022 · medium)

Let $$S=\left\{\theta \in(0,2 \pi): 7 \cos ^{2} \theta-3 \sin ^{2} \theta-2 \cos ^{2} 2 \theta=2\right\}$$. Then, the sum of roots of all the equations $$x^{2}-2\left(\tan ^{2} \theta+\cot ^{2} \theta\right) x+6 \sin ^{2} \theta=0, \theta \in S$$, is __________.


**Answer:** 16

<details><summary>Solution</summary>

$$7{\cos ^2}\theta  - 3{\sin ^2}\theta  - 2{\cos ^2}2\theta  = 2$$

$$ \Rightarrow 4\left( {{{1 + \cos 2\theta } \over 2}} \right) + 3\cos 2\theta  - 2{\cos ^2}2\theta  = 2$$

$$ \Rightarrow 2 + 5{\cos ^2}\theta  - 2{\cos ^2}2\theta  = 2$$

$$ \Rightarrow \cos 2\theta  = 0$$ or $${5 \over 2}$$(rejected)

$$ \Rightarrow \cos 2\theta  = 0 = {{1 - {{\tan }^2}\theta } \over {1 + {{\tan }^2}\theta }} \Rightarrow {\tan ^2}\theta  = 1$$

$$\therefore$$ Sum of roots $$ = 2({\tan ^2}\theta  + {\cot ^2}\theta ) = 2 \times 2 = 4$$

But as $$\tan \theta  = \, \pm \,1$$ for $${\pi  \over 4},{{3\pi } \over 4},\,{{5\pi } \over 4},\,{{7\pi } \over 4}$$ in the interval $$(0,\,2\pi )$$

$$\therefore$$ Four equations will be formed

Hence sum of roots of all the equations $$ = 4 \times 4 = 16.$$

</details>

---

### Q90. (JEE MAIN 2022 · medium)

Let $$S=\left[-\pi, \frac{\pi}{2}\right)-\left\{-\frac{\pi}{2},-\frac{\pi}{4},-\frac{3 \pi}{4}, \frac{\pi}{4}\right\}$$. Then the number of elements in the set $$\mid A=\{\theta \in S: \tan \theta(1+\sqrt{5} \tan (2 \theta))=\sqrt{5}-\tan (2 \theta)\}$$ is __________.


**Answer:** 5

<details><summary>Solution</summary>

Let $$\tan \alpha  = \sqrt 5 $$

$$\therefore$$ $$\tan \theta  = {{\tan \alpha  - \tan 2\theta } \over {1 + \tan \alpha \tan 2\theta }}$$

$$\therefore$$ $$\tan \theta  = \tan (\alpha  - 2\theta )$$

$$\alpha  - 2\theta  = n\pi  + \theta $$

$$ \Rightarrow 3\theta  = \alpha  - n\pi $$

$$ \Rightarrow \theta  = {\alpha  \over 3} - {{n\pi } \over 3}\,\,\,\,\,\,\,\,\,;\,n \in Z$$

If $$\theta  \in [ - \pi ,\,\pi /2]$$ then $$n = 0,1,2,3,4$$ are acceptable

$$\therefore$$ 5 solutions.

</details>

---

### Q91. (JEE MAIN 2022 · medium)

If the sum of solutions of the system of equations $$2 \sin ^{2} \theta-\cos 2 \theta=0$$ and $$2 \cos ^{2} \theta+3 \sin \theta=0$$ in the interval $$[0,2 \pi]$$ is $$k \pi$$, then $$k$$ is equal to __________.


**Answer:** 3

<details><summary>Solution</summary>

Equation (1) $$~~~2{\sin ^2}\theta  = 1 - 2{\sin ^2}\theta $$

$$ \Rightarrow {\sin ^2}\theta  = {1 \over 4}$$

$$ \Rightarrow \sin \theta  = \, \pm \,{1 \over 2}$$

$$ \Rightarrow \theta  = {\pi  \over 6},{{5\pi } \over 6},{{7\pi } \over 6},{{11\pi } \over 6}$$

Equation (2) $$~~~2{\cos ^2}\theta  + 3\sin \theta  = 0$$

$$ \Rightarrow 2{\sin ^2}\theta  - 3\sin \theta  - 2 = 0$$

$$ \Rightarrow 2{\sin ^2}\theta  - 4\sin \theta  + \sin \theta  - 2 = 0$$

$$ \Rightarrow (\sin \theta  - 2)(2\sin \theta  + 1) = 0$$

$$ \Rightarrow \sin \theta  = {{ - 1} \over 2}$$

$$ \Rightarrow \theta  = {{7\pi } \over 6},{{11\pi } \over 6}$$

$$\therefore$$ Common solutions $$ = {{7\pi } \over 6};\,{{11\pi } \over 6}$$

Sum of solutions $$ = {{7\pi  + 11\pi } \over 6} = {{18\pi } \over 6} = 3\pi $$

$$\therefore$$ $$k = 3$$

</details>

---

### Q92. (JEE MAIN 2022 · medium)

Let $${S_1} = \{ x \in [0,12\pi ]:{\sin ^5}x + {\cos ^5}x = 1\} $$

and $${S_2} = \{ x \in [0,8\pi ]:{\sin ^7}x + {\cos ^7}x = 1\} $$

Then $$n({S_1}) - n({S_2})$$ is equal to ______________.


**Answer:** 4

<details><summary>Solution</summary>

Given,

$${S_1} = \left\{ {x \in \left[ {0,12\pi } \right],\,{{\sin }^5}x + {{\cos }^5}x = 1} \right\}$$

$${S_2} = \left\{ {x \in \left[ {0,8\pi } \right],\,{{\sin }^7}x + {{\cos }^7}x = 1} \right\}$$

(1) $${\sin ^5}x + {\cos ^5}x = 1$$

This satisfies when $$\sin x = 1$$ and $$\cos x = 0$$

$$\therefore$$ $$x = {\pi  \over 2},{{5\pi } \over 2},{{9\pi } \over 2},{{13\pi } \over 2},{{17\pi } \over 2},{{21\pi } \over 2}$$

It also satisfies when $$\sin x = 0$$ and $$\cos x = 1$$

$$\therefore$$ $$x = 0,\,2\pi ,4\pi ,6\pi ,8\pi ,10\pi ,12\pi $$

$$\therefore$$ Accepted values of x in $$\left[ {0,12\pi } \right]$$ is = 13

$$\therefore$$ $$n({S_1}) = 13$$

(2) $${\sin ^7}x + {\cos ^7}x = 1$$

This satisfies when $$\sin x = 1$$ and $$\cos x = 0$$

For $$x \in \left[ {0,\,8\pi } \right]$$, possible values

$$x = {\pi  \over 2},{{5\pi } \over 2},{{9\pi } \over 2},{{13\pi } \over 2}$$

It also satisfies when $$\sin x = 0$$ and $$\cos x = 1$$

$$x \in \left[ {0,8\pi } \right]$$, possible values

$$x = 0,2\pi ,4\pi ,6\pi ,8\pi $$

$$\therefore$$ Total accepted values of x in $$\left[ {0,8\pi } \right]$$ is = 9

$$\therefore$$ $$n({S_2}) = 9$$

$$\therefore$$ $$n({S_1}) - n({S_2}) = 13 - 9 = 4$$

</details>

---

### Q93. (JEE MAIN 2022 · medium)

The number of solutions of the equation $$\sin x = {\cos ^2}x$$ in the interval (0, 10) is _________.


**Answer:** 4

<details><summary>Solution</summary>

$$\sin x = {\cos ^2}x$$, $$x \in (0,10)$$

$$ \Rightarrow \sin x = 1 - {\sin ^2}x$$

$$ \Rightarrow {\sin ^2}x + \sin x - 1 = 0$$

$$\therefore$$ $$\sin x = {{ - 1 \pm \,\sqrt {1 + 4} } \over 2}$$

$$ \Rightarrow \sin x = {{ - 1 \pm \,\sqrt 5 } \over 2}$$

We know $$\sin  \in ( - 1,1)$$

$$\therefore$$ $${{ - 1 - \sqrt 5 } \over 2}$$ can't be a value of sin x

$$\therefore$$ $$\sin x = {{\sqrt 5  - 1} \over 2}$$

![](https://app-content.cdn.examgoal.net/image/1l5fln639/867ded6a-a527-4042-a8db-aaafdb95b5db/189eec50-0077-11ed-bd71-b57b399a7926/file-1l5fln63a.png)

$$3\pi  = 3 \times 3.14 = 9.42 < 10$$

$${{7\pi } \over 2} = {7 \over 2} \times 3.14 = 10.99 > 10$$

$$\therefore$$ 10 will be in between 3$$\pi$$ and $${{7\pi } \over 2}$$.

There are 4 intersection at A, B, C and D between sin x graph and $$y = {{\sqrt 5  - 1} \over 2}$$ graph.

$$\therefore$$ possible solution = 4

</details>

---

### Q94. (JEE MAIN 2022 · medium)

The number of elements in the set $$S = \{ \theta  \in [ - 4\pi ,4\pi ]:3{\cos ^2}2\theta  + 6\cos 2\theta  - 10{\cos ^2}\theta  + 5 = 0\} $$ is __________.


**Answer:** 32

<details><summary>Solution</summary>

$3 \cos ^{2} 2 \theta+6 \cos 2 \theta-\frac{10(1+\cos 2 \theta)}{2}+5=0$

$\Rightarrow 3 \cos ^{2} 2 \theta+\cos 2 \theta=0$

$\Rightarrow \cos 2 \theta=0$ or $\cos 2 \theta=\frac{-1}{3}$

As $\theta \in[0, \pi], \cos 2 \theta=\frac{-1}{3} \Rightarrow 2$ times

$\Rightarrow \theta \in[-4 \pi, 4 \pi], \cos 2 \theta=\frac{-1}{3} \Rightarrow 16$ times

Similarly, $\cos 2 \theta=0 \Rightarrow 16$ times

$\therefore $ Total 32 solutions

</details>

---

### Q95. (JEE MAIN 2022 · medium)

The number of solutions of the equation 

$$2\theta  - {\cos ^2}\theta  + \sqrt 2  = 0$$ in R is equal to ___________.


**Answer:** 1

<details><summary>Solution</summary>

Given,

$$2\theta  - {\cos ^2}\theta  + \sqrt 2  = 0$$

$$ \Rightarrow 2\theta  + \sqrt 2  = {\cos ^2}\theta $$

$$ \Rightarrow 2\theta  + \sqrt 2  = {{1 + \cos 2\theta } \over 2}$$

$$ \Rightarrow 4\theta  + 2\sqrt 2  = 1 + \cos 2\theta  = y$$ (Assume)

$$\therefore$$ $$y = 4\theta  + 2\sqrt 2 $$ and

$$y = 1 + \cos 2\theta $$

 ![](https://app-content.cdn.examgoal.net/image/1l5dvoyzx/f49d5cfb-c830-4219-bd2c-91dd07bd090d/d4c0bdd0-ff84-11ec-8a90-6db465c3d8db/file-1l5dvoyzy.png) 

For $$y = 1 + \cos 2\theta $$

when $$\theta  = 0$$, $$y = 1 + 1 = 2$$

when $$\theta  = {\pi  \over 4}$$, $$y = 1 + \cos {\pi  \over 2} = 1$$

$$\theta  = {\pi  \over 2}$$, $$y = 1 + \cos \pi  = 1 - 1 = 0$$

For $$y = 4\theta  + 2\sqrt 2 $$

when $$\theta  = 0$$, $$y = 2\sqrt 2 $$

when $$\theta  = {\pi  \over 2}$$, $$y = 2\pi  + 2\sqrt 2 $$

$$ = 2(\pi  + \sqrt 2 )$$

$$ = 2(3.14 + 1.41)$$

$$ = 2(4.55)$$

$$ = 9.1$$

when $$\theta  =  - {\pi  \over 2}$$, $$y =  - 2\pi  + 2\sqrt 2 $$

$$ = 2( - \pi  + \sqrt 2 )$$

$$ = 2( - 3.14 + 1.41)$$

$$ =  - 3.46$$

$$\therefore$$ Two graph cut's at only one point so one solution possible.

</details>

---

### Q96. (JEE MAIN 2022 · medium)

The number of values of x in the interval $$\left( {{\pi  \over 4},{{7\pi } \over 4}} \right)$$ for which 

$$14\cos e{c^2}x - 2{\sin ^2}x = 21 - 4{\cos ^2}x$$ holds, is ____________.


**Answer:** 4

<details><summary>Solution</summary>

$${{14} \over {{{\sin }^2}x}} - 2{\sin ^2}x = 21 - 4(1 - {\sin ^2}x)$$

Let $${\sin ^2}x = t$$

$$ \Rightarrow 14 - 2{t^2} = 21t - 4t + 4{t^2}$$

$$ \Rightarrow 6{t^2} + 17t - 14 = 0$$

$$ \Rightarrow 6{t^2} + 21t - 4t - 14 = 0$$

$$ \Rightarrow 3t(2t + 7) - 2(2t + 7) = 0$$

$$ \Rightarrow {\sin ^2}x = {2 \over 3}$$ or $$ - {7 \over 3}$$ (rejected)

$$ \Rightarrow \sin x = \, \pm \,\sqrt {{2 \over 3}} $$

![](https://app-content.cdn.examgoal.net/image/1l5urf2ei/9fa16a17-735d-4271-a980-c8d93b68e115/6fd0b4a0-08cd-11ed-a060-0972f3a5152e/file-1l5urf2ej.png)

$$\therefore$$ $$\sin x = \, \pm \,\sqrt {{2 \over 3}} $$ has 4 solutions in $$\left( {{\pi  \over 4},\,{{7\pi } \over 4}} \right)$$

</details>

---

### Q97. (JEE MAIN 2022 · medium)

The lengths of the sides of a triangle are 10 + x^{2}, 10 + x^{2} and 20 $$-$$ 2x^{2}. If for x = k, the area of the triangle is maximum, then 3k^{2} is equal to :

A. 5
B. 8
C. 10
D. 12

**Answer:** C

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l5q9umae/dcd93d6b-ea7f-4626-9b1a-432648434cd3/99642f60-0655-11ed-903e-c9687588b3f3/file-1l5q9umaf.png)

$$CD = \sqrt {{{(10 + {x^2})}^2} - {{(10 - {x^2})}^2}}  = 2\sqrt {10} |x|$$

Area $$ = {1 \over 2} \times CD \times AB = {1 \over 2} \times 2\sqrt {10} |x|(20 - 2{x^2})$$

$$A = \sqrt {10} |x|(10 - {x^2})$$

$${{dA} \over {dx}} = \sqrt {10} {{|x|} \over x}(10 - {x^2}) + \sqrt {10} |x|( - 2x) = 0$$

$$ \Rightarrow 10 - {x^2} = 2{x^2}$$

$$3{x^2} = 10$$

$$x = k$$

$$3{k^2} = 10$$

</details>

---

### Q98. (JEE MAIN 2022 · medium)

Let a, b and c be the length of sides of a triangle ABC such that $${{a + b} \over 7} = {{b + c} \over 8} = {{c + a} \over 9}$$. If r and R are the radius of incircle and radius of circumcircle of the triangle ABC, respectively, then the value of $${R \over r}$$ is equal to :

A. $${5 \over 2}$$
B. 2
C. $${3 \over 2}$$
D. 1

**Answer:** A

<details><summary>Solution</summary>

$${{a + b} \over 7} = {{b + c} \over 8} = {{c + a} \over 9} = \lambda $$

$$a + b = 7\lambda $$

$$b + c = 8\lambda $$

$$c + a = 9\lambda $$

$$a + b + c = 12\lambda $$

$$\therefore$$ $$a = 4\lambda ,\,b = 3\lambda ,\,c = 5\lambda $$

$$S = {{4\lambda  + 3\lambda  + 5\lambda } \over 2} = 6\lambda $$

$$\Delta  = \sqrt {S(s - a)(s - b)(s - c)}  = \sqrt {(6\lambda )(2\lambda )(3\lambda )(\lambda )}  = 6{\lambda ^2}$$

$$R = {{abc} \over {4\Delta }} = {{(4\lambda )(3\lambda )(5\lambda )} \over {4(6{\lambda ^2})}} = {5 \over 2}\lambda $$

$$r = {\Delta  \over s} = {{6{\lambda ^2}} \over {6\lambda }} = \lambda $$

$${R \over r} = {{{5 \over 2}\lambda } \over \lambda } = {5 \over 2}$$

</details>

---

### Q99. (JEE MAIN 2022 · medium)

The angle of elevation of the top of a tower from a point A due north of it is $$\alpha$$ and from a point B at a distance of 9 units due west of A is $$\cos ^{-1}\left(\frac{3}{\sqrt{13}}\right)$$. If the distance of the point B from the tower is 15 units, then $$\cot \alpha$$ is equal to :

A. $$\frac{6}{5}$$
B. $$\frac{9}{5}$$
C. $$\frac{4}{3}$$
D. $$\frac{7}{3}$$

**Answer:** A

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l7ssh0oh/2868d3c3-c2c7-439f-b463-f42683b289b7/6cb0f920-2f50-11ed-88f3-17ddb055f60b/file-1l7ssh0oi.png)

$$NA = \sqrt {{{15}^2} - {9^2}}  = 12$$

$${h \over {15}} = \tan \theta  = {2 \over 3}$$

$$h = 10$$ units

$$\cot \alpha  = {{12} \over {10}} = {6 \over 5}$$

</details>

---

### Q100. (JEE MAIN 2022 · hard)

A horizontal park is in the shape of a triangle $$\mathrm{OAB}$$ with $$\mathrm{AB}=16$$. A vertical lamp post $$\mathrm{OP}$$ is erected at the point $$\mathrm{O}$$ such that $$\angle \mathrm{PAO}=\angle \mathrm{PBO}=15^{\circ}$$ and $$\angle \mathrm{PCO}=45^{\circ}$$, where $$\mathrm{C}$$ is the midpoint of $$\mathrm{AB}$$. Then $$(\mathrm{OP})^{2}$$ is equal to :

A. $$\frac{32}{\sqrt{3}}(\sqrt{3}-1)$$
B. $$\frac{32}{\sqrt{3}}(2-\sqrt{3})$$
C. $$\frac{16}{\sqrt{3}}(\sqrt{3}-1)$$
D. $$\frac{16}{\sqrt{3}}(2-\sqrt{3})$$

**Answer:** B

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l7rri7rq/1c703de6-5ecf-4544-826f-2ec23ff8478d/dc32c760-2ebf-11ed-b92e-01f1dabc9173/file-1l7rri7rr.png)

$$OP = OA\tan 15 = OB\tan 15$$ ...... (i)

$$OP = OC\tan 45 \Rightarrow OP = OC$$ ...... (ii)

$$OA = OB$$ ....... (iii)

$$O{C^2} + {8^2} = O{A^2}$$

$$O{P^2} + 64 = O{P^2}{\left( {{{\sqrt 3  + 1} \over {\sqrt 3  - 1}}} \right)^2}$$

$$64 = O{P^2}\left[ {{{{{\left( {\sqrt 3  + 1} \right)}^2} - {{\left( {\sqrt {3 - 1} } \right)}^2}} \over {{{\left( {\sqrt 3  - 1} \right)}^2}}}} \right]$$

$$ = O{P^2}\left( {{{4\sqrt 3 } \over {{{\left( {\sqrt 3  - 1} \right)}^2}}}} \right)$$

$$O{P^2} = {{64{{\left( {\sqrt 3  - 1} \right)}^2}} \over {4\sqrt 3 }} = {{32} \over {\sqrt 3 }}\left( {2 - \sqrt 3 } \right)$$

</details>

---

### Q101. (JEE MAIN 2022 · medium)

The angle of elevation of the top P of a vertical tower PQ of height 10 from a point A on the horizontal ground is $$45^{\circ}$$. Let R be a point on AQ and from a point B, vertically above $$\mathrm{R}$$, the angle of elevation of $$\mathrm{P}$$ is $$60^{\circ}$$. If $$\angle \mathrm{BAQ}=30^{\circ}, \mathrm{AB}=\mathrm{d}$$ and the area of the trapezium $$\mathrm{PQRB}$$ is $$\alpha$$, then the ordered pair $$(\mathrm{d}, \alpha)$$ is :

A. $$(10(\sqrt{3}-1), 25)$$
B. $$\left(10(\sqrt{3}-1), \frac{25}{2}\right)$$
C. $$(10(\sqrt{3}+1), 25)$$
D. $$\left(10(\sqrt{3}+1), \frac{25}{2}\right)$$

**Answer:** A

<details><summary>Solution</summary>

Let $$BR = x$$

![](https://app-content.cdn.examgoal.net/image/1l7qafj8i/a7a027fb-787f-4a20-838e-deb7a4fd2b6b/4dc88020-2df0-11ed-a744-1fb8f3709cfa/file-1l7qafj8j.png)

$${x \over d} = {1 \over 2} \Rightarrow x = {d \over 2}$$

$${{10 - x} \over {10 - x\sqrt 3 }} = \sqrt 3  \Rightarrow 10 - x = 10\sqrt 3  - 3x$$

$$2x = 10(\sqrt 3  - 1)$$

$$x = 5(\sqrt 3  - 1)$$

$$d = 2x = 10(\sqrt 3  - 1)$$

$$\alpha  = {1 \over 2}(x + 10)(10 - x\sqrt 3 )=$$ Area (PQRB)

$$ = {1 \over 2}\left( {5\sqrt 3  - 5 + 10} \right)\left( {10 - 5\sqrt 3 (\sqrt 3  - 1)} \right)$$

$$ = {1 \over 2}\left( {5\sqrt 3  + 5} \right)\left( {10 - 15 + 5\sqrt 3 } \right) - {1 \over 2}(75 - 25) = 25$$

</details>

---

### Q102. (JEE MAIN 2022 · medium)

Let a vertical tower $$A B$$ of height $$2 h$$ stands on a horizontal ground. Let from a point $$P%$$ on the ground a man can see upto height $$h$$ of the tower with an angle of elevation $$2 \alpha$$. When from $$P$$, he moves a distance $$d$$ in the direction of $$\overrightarrow{A P}$$, he can see the top $$B$$ of the tower with an angle of elevation $$\alpha$$.  If $$d=\sqrt{7} h$$, then $$\tan \alpha$$ is equal to

A. $$\sqrt{5}-2$$
B. $$\sqrt{3}-1$$
C. $$ \sqrt{7}-2$$
D. $$\sqrt{7}-\sqrt{3}$$

**Answer:** C

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l7psamcq/756ef252-1665-43d7-bc8f-4dd4bf8b8c96/60d220a0-2da9-11ed-8542-f96181a425b5/file-1l7psamcr.png)

$$\Delta{APM}$$ gives

$$\tan 2\alpha  = {h \over x}$$ ..... (i)

$$\Delta{AQB}$$ gives

$$\tan 2\alpha  = {{2h} \over {x + d}} = {{2h} \over {x + h\sqrt 7 }}$$ ...... (ii)

From (i) and (ii)

$$\tan 2\alpha  = {{2\,.\,\tan 2\alpha } \over {1 + \sqrt 7 \,.\,\tan 2\alpha }}$$

Let $$t = \tan \alpha $$

$$ \Rightarrow t = {{2{{2t} \over {1 - {t^2}}}} \over {1 + \sqrt 7 \,.\,{{2t} \over {1 - {t^2}}}}}$$

$$ \Rightarrow {t^2} - 2\sqrt 7 t + 3 = 0$$

$$t = \sqrt 7  - 2$$

</details>

---

### Q103. (JEE MAIN 2022 · medium)

A tower PQ stands on a horizontal ground with base $$Q$$ on the ground. The point $$R$$ divides the tower in two parts such that $$Q R=15 \mathrm{~m}$$. If from a point $$A$$ on the ground the angle of elevation of $$R$$ is $$60^{\circ}$$ and the part $$P R$$ of the tower subtends an angle of $$15^{\circ}$$ at $$A$$, then the height of the tower is :

A. $$5(2 \sqrt{3}+3) \,\mathrm{m}$$
B. $$5(\sqrt{3}+3) \,\mathrm{m}$$
C. $$10(\sqrt{3}+1) \,\mathrm{m}$$
D. $$10(2 \sqrt{3}+1) \,\mathrm{m}$$

**Answer:** A

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l79fj3e6/3edc2d44-ec0d-4c06-831f-a466d782744d/eb6330e0-24aa-11ed-8d2e-5f0df5271c2d/file-1l79fj3e7.png)

For $$\Delta$$AQR,

$$\tan 60^\circ  = {{15} \over x}$$ ....... (1)

From $$\Delta$$AQP,

$$\tan 75^\circ  = {h \over x}$$

$$ \Rightarrow \left( {2 + \sqrt 3 } \right) = {h \over x}$$ [$$\because$$ $$\tan 75^\circ  = 2 + \sqrt 3 $$]

$$ \Rightarrow h = \left( {2 + \sqrt 3 } \right)x$$

$$ = \left( {2 + \sqrt 3 } \right){{15} \over {\sqrt 3 }}$$ [From (1)]

$$ = \left( {2 + \sqrt 3 } \right) \times {{15\sqrt 3 } \over 3}$$

$$ = \left( {2 + \sqrt 3 } \right) \times 5\sqrt 3 $$

$$ = 5\left( {2\sqrt 3  + 3} \right)$$ m

</details>

---

### Q104. (JEE MAIN 2022 · easy)

From the base of a pole of height 20 meter, the angle of elevation of the top of a tower is 60$$^\circ$$. The pole subtends an angle 30$$^\circ$$ at the top of the tower. Then the height of the tower is :

A. $$15\sqrt 3 $$
B. $$20\sqrt 3 $$
C. 20 + $$10\sqrt 3 $$
D. 30

**Answer:** D

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l5flljg6/71a3df8b-f1e7-4fa5-9624-d4e70f01a8df/eb523e50-0076-11ed-bd71-b57b399a7926/file-1l5flljg7.png)

Here AB is a tower and CD is a pole.

In triangle ABC,

$$\tan 60^\circ  = {{AB} \over {AC}} = {{20 + h} \over x}$$ ...... (1)

In triangle BED,

$$\tan 30^\circ  = {h \over x}$$ ...... (2)

Divide equation (1) by equation (2), we get

$${{\tan 60^\circ } \over {\tan 30^\circ }} = {{20 + h} \over x} \times {x \over h}$$

$$ \Rightarrow {{\sqrt 3 } \over {{1 \over {\sqrt 3 }}}} = {{20 + h} \over h}$$

$$ \Rightarrow 3 = {{20 + h} \over h}$$

$$ \Rightarrow 3h = 20 + h$$

$$ \Rightarrow h = 10\,m$$

$$\therefore$$ Height of tower $$ = 20 + 10 = 30\,m$$

</details>

---

### Q105. (JEE MAIN 2022 · medium)

Let AB and PQ be two vertical poles, 160 m apart from each other. Let C be the middle point of B and Q, which are feet of these two poles. Let $${\pi  \over 8}$$ and $$\theta$$ be the angles of elevation from C to P and A, respectively. If the height of pole PQ is twice the height of pole AB, then tan^{2}$$\theta$$ is equal to

A. $${{3 - 2\sqrt 2 } \over 2}$$
B. $${{3 + \sqrt 2 } \over 2}$$
C. $${{3 - 2\sqrt 2 } \over 4}$$
D. $${{3 - \sqrt 2 } \over 4}$$

**Answer:** C

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l5oc0rd9/9c4c842e-b702-4002-a405-e2ab09551342/852123d0-0544-11ed-987f-3938cfc0f7f1/file-1l5oc0rda.png)

$${l \over {80}} = \tan \theta $$ ..... (i)

$${{2l} \over {80}} = \tan {\pi  \over 8}$$ ..... (ii)

From (i) and (ii)

$${1 \over 2} = {{\tan \theta } \over {\tan {\pi  \over 8}}} \Rightarrow {\tan ^2}\theta  = {1 \over 4}{\tan ^2}{\pi  \over 8}$$

$$ \Rightarrow {\tan ^2}\theta  = {{\sqrt 2  - 1} \over {4(\sqrt 2  + 1)}} = {{3 - 2\sqrt 2 } \over 4}$$

</details>

---

### Q106. (JEE ADVANCED 2022 · medium)

Consider the following lists :

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-amwm{font-weight:bold;text-align:center;vertical-align:top}
.tg .tg-0lax{text-align:left;vertical-align:top}

  
    List-I
    List-II
  

  
    (I) $$\left\{x \in\left[-\frac{2 \pi}{3}, \frac{2 \pi}{3}\right]: \cos x+\sin x=1\right\}$$
    (P) has two elements
  
  
    (II) $$\left\{x \in\left[-\frac{5 \pi}{18}, \frac{5 \pi}{18}\right]: \sqrt{3} \tan 3 x=1\right\}$$
    (Q) has three elements
  
  
    (III) $$\left\{x \in\left[-\frac{6 \pi}{5}, \frac{6 \pi}{5}\right]: 2 \cos (2 x)=\sqrt{3}\right\}$$
    (R) has four elements
  
  
    (IV) $$\left\{x \in\left[-\frac{7 \pi}{4}, \frac{7 \pi}{4}\right]: \sin x-\cos x=1\right\}$$
    (S) has five elements
  
  
    
    (T) has six elements
  

The correct option is:

A. (I) $$\rightarrow(\mathrm{P})$$; (II) $$\rightarrow(\mathrm{S})$$; (III) $$\rightarrow(\mathrm{P})$$; (IV) $$\rightarrow(\mathrm{S})$$
B. (I) $$\rightarrow$$ (P); (II) $$\rightarrow$$ (P); (III) $$\rightarrow$$ (T); (IV) $$\rightarrow$$ (R)
C. (I) $$\rightarrow$$ (Q); (II) $$\rightarrow(\mathrm{P})$$; (III) $$\rightarrow$$ (T); (IV) $$\rightarrow$$ (S)
D. (I) $$\rightarrow(\mathrm{Q})$$; (II) $$\rightarrow(\mathrm{S}) ;$$ (III) $$\rightarrow(\mathrm{P})$$; (IV) $$\rightarrow(\mathrm{R})$$

**Answer:** B

<details><summary>Solution</summary>

Solving all question one by one we get,

$$
\begin{aligned}
\text { (i) } & \left\{x \in\left[\frac{-2 \pi}{3}, \frac{2 \pi}{3}\right], \cos x+\sin x=1\right\} \\\\
& \cos x+\sin x=1 \\\\
\Rightarrow \quad & \sin \left(\frac{\pi}{4}+x\right)=\frac{1}{\sqrt{2}} \\\\
\Rightarrow & \frac{\pi}{4}+x=n \pi+(-1)^n \frac{\pi}{4}
\end{aligned}
$$

$$
\begin{aligned}
& \Rightarrow x=n \pi+(-1)^n \frac{\pi}{4}-\frac{\pi}{4} \\\\
& \text { So, } x \in\left\{0, \frac{\pi}{2}\right\} \\\\
& \therefore x \text { has } 2 \text { elements } \rightarrow P
\end{aligned}
$$

$$
\begin{aligned}
& \text { (ii) }\left\{x \in\left(\frac{-5 \pi}{18}, \frac{5 \pi}{18}\right), \sqrt{3} \tan 3 x=1\right\} \\\\
& \Rightarrow \tan 3 x=\frac{1}{\sqrt{3}} \\\\
& \Rightarrow x=n \pi+\frac{\pi}{6} \\\\
& \Rightarrow x=\frac{n \pi}{3}+\frac{\pi}{18} \\\\
& \text { So } x \in\left\{\frac{\pi}{18}, \frac{-5 \pi}{18}\right\} \\\\
& \therefore x \text { has 2 elements } \rightarrow P
\end{aligned}
$$

$$
\begin{aligned}
& \text { (iii) }\left\{x \in\left[\frac{-6 \pi}{5}, \frac{6 \pi}{5}\right], 2 \cos 2 x=\sqrt{3}\right\} \\\\
& \Rightarrow 2 \cos 2 x=\sqrt{3} \\\\
& \Rightarrow \cos 2 x=\frac{\sqrt{3}}{2} \\\\
& \Rightarrow 2 x=2 n \pi \pm \frac{\pi}{6} \\\\
& \Rightarrow x=n \pi \pm \frac{\pi}{12} \\\\
& \text { So } x \in\left\{ \pm \frac{\pi}{12}, \pi \pm \frac{\pi}{12},-\pi \pm \frac{\pi}{12}\right\} \\\\
& \therefore x \text { has } 6 \text { elements } \rightarrow \mathrm{T}
\end{aligned}
$$

$$
\begin{aligned}
& \text { (iv) }\left\{x \in\left[\frac{-7 \pi}{4}, \frac{7 \pi}{4}\right], \sin x-\cos x=1\right\} \\\\
& \Rightarrow \sin x-\cos x=1 \\\\
& \Rightarrow \sin \left(x-\frac{\pi}{4}\right)=\frac{1}{\sqrt{2}} \\\\
& \Rightarrow x-\frac{\pi}{4}=n \pi+(-1)^n \frac{\pi}{4} \\\\
& \Rightarrow x=n \pi+(-1)^n \frac{\pi}{4}+\frac{\pi}{4} \\\\
& \text { So, } \\\\
& x \in\left\{\frac{\pi}{2}, \frac{-3 \pi}{2}, \pi,-\pi\right\} \\\\
& \therefore x \text { has } 4 \text { elements } \rightarrow \mathrm{R}
\end{aligned}
$$

</details>

---

### Q107. (JEE ADVANCED 2022 · hard)

Let $\alpha$ and $\beta$ be real numbers such that $-\frac{\pi}{4}<\beta<0<\alpha<\frac{\pi}{4}$. 

If $\sin (\alpha+\beta)=\frac{1}{3}$ and $\cos (\alpha-\beta)=\frac{2}{3}$, then the greatest integer less than or equal to

$$
\left(\frac{\sin \alpha}{\cos \beta}+\frac{\cos \beta}{\sin \alpha}+\frac{\cos \alpha}{\sin \beta}+\frac{\sin \beta}{\cos \alpha}\right)^{2}
$$

is


**Answer:** 1

<details><summary>Solution</summary>

Given, $$\sin (\alpha  + \beta ) = {1 \over 3}$$

and $$\cos (\alpha  - \beta ) = {2 \over 3}$$

Let, $$E = {{\sin \alpha } \over {\cos \beta }} + {{\cos \beta } \over {\sin \alpha }} + {{\cos \alpha } \over {\sin \beta }} + {{\sin \beta } \over {\cos \alpha }}$$

$$ = {{\sin \alpha } \over {\cos \beta }} + {{\cos \alpha } \over {\sin \beta }} + {{\cos \beta } \over {\sin \alpha }} + {{\sin \beta } \over {\cos \alpha }}$$

$$ = {{\sin \alpha \sin \beta  + \cos \alpha \cos \beta } \over {\sin \beta \cos \beta }} + {{\cos \alpha \cos \beta  + \sin \alpha \sin \beta } \over {\sin \alpha \cos \alpha }}$$

$$ = {{\cos (\alpha  - \beta )} \over {\sin \beta \cos \beta }} + {{\cos (\alpha  - \beta )} \over {\sin \alpha \cos \alpha }}$$

$$ = \cos (\alpha  - \beta )\left[ {{2 \over {2\sin \beta \cos \beta }} + {2 \over {2\sin \alpha \cos \alpha }}} \right]$$

$$ = {2 \over 3}\left[ {{2 \over {\sin 2\beta }} + {2 \over {\sin 2\alpha }}} \right]$$

$$ = {4 \over 3}\left[ {{1 \over {\sin 2\beta }} + {1 \over {\sin 2\alpha }}} \right]$$

$$ = {4 \over 3}\left[ {{{\sin 2\alpha  + \sin 2\beta } \over {\sin 2\alpha \sin 2\beta }}} \right]$$

$$ = {{4 \times 2} \over 3}\left[ {{{2\sin \left( {{{2\alpha  + 2\beta } \over 2}} \right)\cos \left( {{{2\alpha  - 2\beta } \over 2}} \right)} \over {2\sin 2\alpha \sin 2\beta }}} \right]$$

$$ = {{16} \over 3}\left[ {{{\sin (\alpha  + \beta )\cos (\alpha  - \beta )} \over {\cos (2\alpha  - 2\beta ) - cos(2\alpha  + 2\beta )}}} \right]$$

$$ = {{16} \over 3}\left[ {{{{1 \over 3} \times {2 \over 3}} \over {(2{{\cos }^2}(\alpha  - \beta ) - 1) - (1 - 2{{\sin }^2}(\alpha  + \beta ))}}} \right]$$

$$ = {{32} \over {27}}\left[ {{1 \over {2 \times {4 \over 9} - 2 + 2 \times {1 \over 9}}}} \right]$$

$$ = {{32} \over {27}}\left[ {{9 \over {8 - 18 + 2}}} \right]$$

$$ = {{32} \over {27}}\left[ {{9 \over { - 8}}} \right]$$

$$ =  - {4 \over 3}$$

$$\therefore$$ $${E^2} = {{16} \over 9} = 1.77$$

$$ \Rightarrow [{E^2}] = 1$$

</details>

---

### Q108. (JEE ADVANCED 2022 · hard)

Let $P Q R S$ be a quadrilateral in a plane, where 

$Q R=1, \angle P Q R=\angle Q R S=70^{\circ}, \angle P Q S=15^{\circ}$ and $\angle P R S=40^{\circ}$. 

If $\angle R P S=\theta^{\circ}, P Q=\alpha$ and $P S=\beta$, then the interval(s) that contain(s) the value of 

$4 \alpha \beta \sin \theta^{\circ}$ is/are

A. $(0, \sqrt{2})$
B. $(1,2)$
C. $(\sqrt{2}, 3)$
D. $(2 \sqrt{2}, 3 \sqrt{2})$

**Answer:** A

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l89gkgk1/fd892b81-8a88-48d0-b26e-cb949a637b85/31df6410-387b-11ed-b2b7-c5f1c6c41393/file-1l89gkgk2.png)

Applying sine rule in $\triangle P Q R$,

$$
\begin{aligned}
& \frac{\alpha}{\sin 30^{\circ}}=\frac{1}{\sin 80^{\circ}} \\\\
\Rightarrow & \alpha=\frac{1}{2 \sin 80^{\circ}}
\end{aligned}
$$

Applying sine rule in $\triangle P R S$,

$$
\begin{aligned}
& \frac{\beta}{\sin 40^{\circ}}=\frac{1}{\sin \theta} \\\\
\Rightarrow \beta \sin \theta=& \sin 40^{\circ}
\end{aligned}
$$

From (i) and (ii),

$$
4 \alpha \beta \sin \theta=4 \cdot \frac{1}{2 \sin 80^{\circ}} \cdot \sin 40^{\circ}=\frac{1}{\cos 40^{\circ}}
$$

Using $\cos 0^{\circ}=1, \cos 30^{\circ}=\frac{\sqrt{3}}{2}, \cos 45^{\circ}=\frac{1}{\sqrt{2}}$ and $\cos 60^{\circ}=\frac{1}{2}$

Only Options (A) and (B) are correct.

</details>

---

### Q109. (JEE MAIN 2021 · medium)

The value of 

$$2\sin \left( {{\pi  \over 8}} \right)\sin \left( {{{2\pi } \over 8}} \right)\sin \left( {{{3\pi } \over 8}} \right)\sin \left( {{{5\pi } \over 8}} \right)\sin \left( {{{6\pi } \over 8}} \right)\sin \left( {{{7\pi } \over 8}} \right)$$ is :

A. $${1 \over {4\sqrt 2 }}$$
B. $${1 \over 4}$$
C. $${1 \over 8}$$
D. $${1 \over {8\sqrt 2 }}$$

**Answer:** C

<details><summary>Solution</summary>

$$2\sin \left( {{\pi  \over 8}} \right)\sin \left( {{{2\pi } \over 8}} \right)\sin \left( {{{3\pi } \over 8}} \right)\sin \left( {{{5\pi } \over 8}} \right)\sin \left( {{{6\pi } \over 8}} \right)\sin \left( {{{7\pi } \over 8}} \right)$$

$$2{\sin ^2}{\pi  \over 8}{\sin ^2}{{2\pi } \over 8}{\sin ^2}{{3\pi } \over 8}$$

$${\sin ^2}{\pi  \over 8}{\sin ^2}{{3\pi } \over 8}$$

$${\sin ^2}{\pi  \over 8}{\cos ^2}{\pi  \over 8}$$

$${1 \over 4}{\sin ^2}\left( {{\pi  \over 4}} \right) = {1 \over 8}$$

</details>

---

### Q110. (JEE MAIN 2021 · medium)

If $$\tan \left( {{\pi  \over 9}} \right),x,\tan \left( {{{7\pi } \over {18}}} \right)$$ are in arithmetic progression and $$\tan \left( {{\pi  \over 9}} \right),y,\tan \left( {{{5\pi } \over {18}}} \right)$$ are also in arithmetic progression, then $$|x - 2y|$$ is equal to :

A. 4
B. 3
C. 0
D. 1

**Answer:** C

<details><summary>Solution</summary>

$$x = {1 \over 2}\left( {\tan {\pi  \over 9} + \tan {{7\pi } \over {18}}} \right)$$

and $$2y = \tan {\pi  \over 9} + \tan {{5\pi } \over {18}}$$

If we interpret the angles in degrees (as suggested by the numbers 20, 50, and 70), we have :

$$x = \frac{1}{2} \left( \tan 20^\circ + \tan 70^\circ \right),$$

and 

$$2y = \tan 20^\circ + \tan 50^\circ.$$

The expression for $|x - 2y|$ is then :

$$|x - 2y| = \left|\frac{\tan 20^\circ + \tan 70^\circ}{2} - \left( \tan 20^\circ + \tan 50^\circ \right)\right|.$$

$$|x - 2y| = \left|\frac{\tan 20^\circ + \tan 70^\circ - 2 \tan 20^\circ - 2 \tan 50^\circ}{2}\right|,$$

which simplifies to :

$$|x - 2y| = \left|\frac{\tan 70^\circ - \tan 20^\circ - 2 \tan 50^\circ}{2}\right|.$$

We know, 

$$
\begin{aligned}
& \tan 70=\frac{\tan 20+\tan 50}{1-\tan 20 \tan 50} \\\\
&\Rightarrow  \tan 70-\tan 70 \cdot \tan 20 \tan 50=\tan 20+\tan 50 \\\\
&\Rightarrow \tan 70-\tan 50-\tan 20-\tan 50=0 \\\\
&\Rightarrow \tan 70-\tan 20-2 \tan 50=0
\end{aligned}
$$

$$ \therefore $$ $$|x - 2y| = \left|\frac{\tan 70^\circ - \tan 20^\circ - 2 \tan 50^\circ}{2}\right|$$ = $$\left| {{0 \over 2}} \right|$$ = 0

</details>

---

### Q111. (JEE MAIN 2021 · medium)

If $$\sin \theta  + \cos \theta  = {1 \over 2}$$, then 16(sin(2$$\theta$$) + cos(4$$\theta$$) + sin(6$$\theta$$)) is equal to :

A. 23
B. $$-$$27
C. $$-$$23
D. 27

**Answer:** C

<details><summary>Solution</summary>

$$\sin \theta  + \cos \theta  = {1 \over 2}$$

$${\sin ^2}\theta  + {\cos ^2}\theta  + 2\sin \theta \cos \theta  = {1 \over 4}$$

$$\sin 2\theta  =  - {3 \over 4}$$

Now :

$$\cos 4\theta  = 1 - 2{\sin ^2}2\theta $$

$$ = 1 - 2{\left( { - {3 \over 4}} \right)^2}$$

$$ = 1 - 2 \times {9 \over {16}} =  - {1 \over 8}$$

$$\sin 6\theta  = 3\sin 2\theta  - 4{\sin ^3}2\theta $$

$$ = (3 - 4{\sin ^2}2\theta ).\sin 2\theta $$

$$ = \left[ {3 - 4\left( {{9 \over {16}}} \right)} \right].\left( { - {3 \over 4}} \right)$$

$$ \Rightarrow \left[ {{3 \over 4}} \right] \times \left( { - {3 \over 4}} \right) =  - {9 \over {16}}$$

$$16[\sin 2\theta  + \cos 4\theta  + \sin 6\theta ]$$

= $$16\left( { - {3 \over 4} - {1 \over 8} - {9 \over {16}}} \right) =  - 23$$

</details>

---

### Q112. (JEE MAIN 2021 · hard)

The value of $$\cot {\pi  \over {24}}$$ is :

A. $$\sqrt 2  + \sqrt 3  + 2 - \sqrt 6 $$
B. $$\sqrt 2  + \sqrt 3  + 2 + \sqrt 6 $$
C. $$\sqrt 2  - \sqrt 3  - 2 + \sqrt 6 $$
D. $$3\sqrt 2  - \sqrt 3  - \sqrt 6 $$

**Answer:** B

<details><summary>Solution</summary>

$$\cot \theta  = {{1 + \cos 2\theta } \over {\sin 2\theta }} = {{1 + \left( {{{\sqrt 3  + 1} \over {2\sqrt 2 }}} \right)} \over {\left( {{{\sqrt 3  - 1} \over {2\sqrt 2 }}} \right)}}$$

$$\theta  = {\pi  \over {24}}$$

$$ \Rightarrow \cot \left( {{\pi  \over {24}}} \right) = {{1 + \left( {{{\sqrt 3  + 1} \over {2\sqrt 2 }}} \right)} \over {\left( {{{\sqrt 3  - 1} \over {2\sqrt 2 }}} \right)}}$$

$$ = {{\left( {2\sqrt 2  + \sqrt 3  + 1} \right)} \over {\left( {\sqrt 3  - 1} \right)}} \times {{\left( {\sqrt 3  + 1} \right)} \over {\left( {\sqrt 3  + 1} \right)}}$$

$$ = {{2\sqrt 6  + 2\sqrt 2  + 3 + \sqrt 3  + \sqrt 3  + 1} \over 2}$$

$$ = \sqrt 6  + \sqrt 2  + \sqrt 3  + 2$$

</details>

---

### Q113. (JEE MAIN 2021 · medium)

If 15sin^{4}$$\alpha$$ + 10cos^{4}$$\alpha$$ = 6, for some $$\alpha$$$$\in$$R, then the value of 

27sec^{6}$$\alpha$$ + 8cosec^{6}$$\alpha$$ is equal to :

A. 500
B. 400
C. 250
D. 350

**Answer:** C

<details><summary>Solution</summary>

$$
\begin{aligned}
& \text { Given, } 15 \sin ^4 \alpha+10 \cos ^4 \alpha=6 \\\\
& \Rightarrow \quad 15 \sin ^4 \alpha+10 \cos ^4 \alpha=6\left(\sin ^2 \alpha+\cos ^2 \alpha\right)^2 \\\\
& \Rightarrow \quad 15 \sin ^4 \alpha+10 \cos ^4 \alpha=6\left(\sin ^4 \alpha+\cos ^4 \alpha+2 \sin ^2 \alpha \cos ^2 \alpha\right) \\\\
& \Rightarrow 9 \sin ^4 \alpha+4 \cos ^4 \alpha-12 \sin ^2 \alpha \cos ^2 \alpha=0 \\\\
& \Rightarrow \quad\left(3 \sin ^2 \alpha-2 \cos ^2 \alpha\right)^2=0 \\\\
& \Rightarrow \quad 3 \sin ^2 \alpha-2 \cos ^2 \alpha=0 \\\\
& \Rightarrow \quad 3 \sin ^2 \alpha=2 \cos ^2 \alpha \\\\
& \Rightarrow \quad \tan ^2 \alpha=2 / 3 \\\\
& \therefore \quad \cot ^2 \alpha=3 / 2 \\\\
& \text { Now, } 27 \sec ^6 \alpha+8 \operatorname{cosec}^6 \alpha=27\left(\sec ^2 \alpha\right)^3+8\left(\operatorname{cosec}^2 \alpha\right)^3 \\\\
& =27\left(1+\tan ^2 \alpha\right)^3+8\left(+\cot ^2 \alpha\right)^3 \\\\
& =27\left(1+\frac{2}{3}\right)^3+8\left(1+\frac{3}{2}\right)^3=250
\end{aligned}
$$

</details>

---

### Q114. (JEE MAIN 2021 · medium)

If for x $$\in$$ $$\left( {0,{\pi  \over 2}} \right)$$, log_{10}sinx + log_{10}cosx = $$-$$1 and log_{10}(sinx + cosx) = $${1 \over 2}$$(log_{10} n $$-$$ 1), n > 0, then the value of n is equal to :

A. 16
B. 9
C. 12
D. 20

**Answer:** C

<details><summary>Solution</summary>

$$
\begin{aligned}
& \log _{10} \sin x+\log _{10} \cos x=-1, x \in(0, \pi / 2) \\\\
& \log _{10}(\sin x \cos x)=-1 \\\\
& \Rightarrow  \sin x \cos x=10^{-1}= {1 \over {10}} \\\\
& \log _{10}(\sin x+\cos x)={1 \over {2}}\left(\log _{10} n-1\right), n>0 \\\\
& 2 \log _{10}(\sin x+\cos x)=\left(\log _{10} n-\log _{10} 10\right) \\\\
& \Rightarrow \log _{10}(\sin x+\cos x)^2=\log _{10}({n \over {10}}) \\\\
& \Rightarrow (\sin x+\cos x)^2={n \over {10}} \\\\
& \Rightarrow \sin ^2 x+\cos ^2 x+2 \sin x \cos x=\frac{n}{10} \\\\
& \Rightarrow 1+2({1 \over {10}})={n \over {10}} \Rightarrow {12 \over {10}}={n \over {10}} \\\\
& \therefore n=12
\end{aligned}
$$

</details>

---

### Q115. (JEE MAIN 2021 · medium)

If 0 < x, y < $$\pi$$ and cosx + cosy $$-$$ cos(x + y) = $${3 \over 2}$$, then sinx + cosy is equal to :

A. $${{1 + \sqrt 3 } \over 2}$$
B. $${{1 \over 2}}$$
C. $${{\sqrt 3 } \over 2}$$
D. $${{1 - \sqrt 3 } \over 2}$$

**Answer:** A

<details><summary>Solution</summary>

$$2\cos \left( {{{x + y} \over 2}} \right)\cos \left( {{{x - y} \over 2}} \right) - \left[ {2{{\cos }^2}\left( {{{x + y} \over 2}} \right) - 1} \right] = {3 \over 2}$$

$$2\cos \left( {{{x + y} \over 2}} \right)\left[ {\cos \left( {{{x - y} \over 2}} \right) - \cos \left( {{{x + y} \over 2}} \right)} \right] = {1 \over 2}$$

$$2\cos \left( {{{x + y} \over 2}} \right)\left[ {2\sin \left( {{x \over 2}} \right).\sin \left( {{y \over 2}} \right)} \right] = {1 \over 2}$$

$$\cos \left( {{{x + y} \over 2}} \right).\sin \left( {{x \over 2}} \right).\sin \left( {{y \over 2}} \right) = {1 \over 8}$$

Possible when $${x \over 2} = 30^\circ $$ & $${y \over 2} = 30^\circ $$

$$x = y = 60^\circ $$

$$\sin x + \cos y = {{\sqrt 3 } \over 2} + {1 \over 2} = {{\sqrt 3  + 1} \over 2}$$

</details>

---

### Q116. (JEE MAIN 2021 · medium)

If
$${e^{\left( {{{\cos }^2}x + {{\cos }^4}x + {{\cos }^6}x + ...\infty } \right){{\log }_e}2}}$$
satisfies the equation t^{2} - 9t + 8 = 0, then the value of

$${{2\sin x} \over {\sin x + \sqrt 3 \cos x}}\left( {0 < x < {\pi  \over 2}} \right)$$ is :

A. $$\sqrt 3 $$
B. $${3 \over 2}$$
C. 2$$\sqrt 3 $$
D. $${1 \over 2}$$

**Answer:** D

<details><summary>Solution</summary>

$${e^{({{\cos }^2}x + {{\cos }^4}x + ...........\infty )\ln 2}} = {2^{{{\cos }^2}x + {{\cos }^4}x + ...........\infty }}$$

= $${2^{{{{{\cos }^2}x} \over {1 - {{\cos }^2}x}}}}$$

$$ = {2^{{{\cot }^2}x}}$$

Given, $${t^2} - 9t + 8 = 0 \Rightarrow t = 1,8$$

$$ \Rightarrow {2^{{{\cot }^2}x}} = 1,8 \Rightarrow co{t^2}x = 0,3$$

$$0 < x < {\pi  \over 2} \Rightarrow \cot x = \sqrt 3 $$

$$ \therefore $$ $$  {{2\sin x} \over {\sin x + \sqrt 3 \cos x}} = {2 \over {1 + \sqrt 3 \cot x}} = {2 \over 4} = {1 \over 2}$$

</details>

---

### Q117. (JEE MAIN 2021 · medium)

The number of integral values of 'k' for which the equation $$3\sin x + 4\cos x = k + 1$$ has a solution, k$$\in$$R is ___________.


**Answer:** 11

<details><summary>Solution</summary>

We know,

$$ - \sqrt {{a^2} + {b^2}}  \le a\cos x + b\sin x \le \sqrt {{a^2} + {b^2}} $$

$$ \therefore $$ $$ - \sqrt {{3^2} + {4^2}}  \le 3\cos x + 4\sin x \le \sqrt {{3^2} + {4^2}} $$

$$ - 5 \le k + 1 \le 5$$

$$ - 6 \le k \le 4$$

$$ \therefore $$ Set of integers = $$ - 6, - 5, - 4, - 3, - 2, - 1,0,1,2,3,4$$ = Total 11 intergers.

</details>

---

### Q118. (JEE MAIN 2021 · medium)

If n is the number of solutions of the equation 
$$2\cos x\left( {4\sin \left( {{\pi  \over 4} + x} \right)\sin \left( {{\pi  \over 4} - x} \right) - 1} \right) = 1,x \in [0,\pi ]$$ and S is the sum of all these solutions, then the ordered pair (n, S) is :

A. (3, 13$$\pi$$ / 9)
B. (2, 2$$\pi$$ / 3)
C. (2, 8$$\pi$$ / 9)
D. (3, 5$$\pi$$ / 3)

**Answer:** A

<details><summary>Solution</summary>

$$2\cos x\left( {4\sin \left( {{\pi  \over 4} + x} \right)\sin \left( {{\pi  \over 4} - x} \right) - 1} \right) = 1$$

$$2\cos x\left( {4\left( {{{\sin }^2}{\pi  \over 4} - {{\sin }^2}x} \right) - 1} \right) = 1$$

$$2\cos x\left( {4\left( {{1 \over 2} - {{\sin }^2}x} \right) - 1} \right) = 1$$

$$2\cos x(2 - 4{\sin ^2}x - 1) = 1$$

$$2\cos x(1 - 4{\sin ^2}x) = 1$$

$$2\cos x(4{\cos ^2}x - 3) = 1$$

$$4{\cos ^3}x - 3\cos x = {1 \over 2}$$

$$\cos 3x = {1 \over 2}$$

$$x \in [0,\pi ]$$ $$\therefore$$ $$3x \in [0,3\pi ]$$

![](https://app-content.cdn.examgoal.net/image/1kwopslc5/e1fc1c4b-20e2-4d94-b739-039c3cb2fe9d/6f656a60-534c-11ec-9cbb-695a838b20fb/file-1kwopslc6.png)

</details>

---

### Q119. (JEE MAIN 2021 · medium)

The number of solutions of the equation $${32^{{{\tan }^2}x}} + {32^{{{\sec }^2}x}} = 81,\,0 \le x \le {\pi  \over 4}$$ is :

A. 3
B. 1
C. 0
D. 2

**Answer:** B

<details><summary>Solution</summary>

$${(32)^{{{\tan }^2}x}} + {(32)^{{{\sec }^2}x}} = 81$$

$$ \Rightarrow {(32)^{{{\tan }^2}x}} + {(32)^{1 + {{\tan }^2}x}} = 81$$

$$ \Rightarrow {(32)^{{{\tan }^2}x}} = {{81} \over {33}}$$

taking log of base 32 both side,

$$ \Rightarrow $$ tan^{2}x = $${\log _{32}}\left( {{{81} \over {33}}} \right)$$

$$ \Rightarrow $$ tan x = $$\sqrt {{{\log }_{32}}\left( {{{81} \over {33}}} \right)} $$

As value of $$\sqrt {{{\log }_{32}}\left( {{{81} \over {33}}} \right)} $$ belongs to (0, 1).

In interval $$\,0 \le x \le {\pi  \over 4}$$ only one solution.

</details>

---

### Q120. (JEE MAIN 2021 · medium)

The sum of solutions of the equation 

$${{\cos x} \over {1 + \sin x}} = \left| {\tan 2x} \right|$$, $$x \in \left( { - {\pi  \over 2},{\pi  \over 2}} \right) - \left\{ {{\pi  \over 4}, - {\pi  \over 4}} \right\}$$ is :

A. $$ - {{11\pi } \over {30}}$$
B. $${\pi  \over {10}}$$
C. $$ - {{7\pi } \over {30}}$$
D. $$ - {\pi  \over {15}}$$

**Answer:** A

<details><summary>Solution</summary>

$${{\cos x} \over {1 + \sin x}} = \left| {\tan 2x} \right|$$

$$ \Rightarrow {{{{\cos }^2}x/2 - {{\sin }^2}x/2} \over {(\cos x/2 + \sin x/2)^2}} = \left| {\tan 2x} \right|$$

$$ \Rightarrow $$ $${{\cos {x \over 2} - \sin {x \over 2}} \over {\cos {x \over 2} + \sin {x \over 2}}} = \left| {\tan 2x} \right|$$

$$ \Rightarrow $$ $${{1 - \tan {x \over 2}} \over {1 + \tan {x \over 2}}} = \left| {\tan 2x} \right|$$

$$ \Rightarrow $$ $${{\tan {\pi  \over 4} - \tan {x \over 2}} \over {\tan {\pi  \over 4} + \tan {x \over 2}}} = \left| {\tan 2x} \right|$$

$$ \Rightarrow {\tan ^2}\left( {{\pi  \over 4} - {\pi  \over 2}} \right) = {\tan ^2}2x$$

$$ \Rightarrow 2x = n\pi  \pm \left( {{\pi  \over 4} - {\pi  \over 2}} \right)$$

$$ \Rightarrow x = {{ - 3\pi } \over {10}},{{ - \pi } \over 6},{\pi  \over {10}}$$

or sum $$ = {{ - 11\pi } \over 6}$$.

</details>

---

### Q121. (JEE MAIN 2021 · medium)

The sum of all values of x in [0, 2$$\pi$$], for which sin x + sin 2x + sin 3x + sin 4x = 0, is equal to :

A. 8$$\pi$$
B. 11$$\pi$$
C. 12$$\pi$$
D. 9$$\pi$$

**Answer:** D

<details><summary>Solution</summary>

$$(\sin x + \sin 4x) + (\sin 2x + \sin 3x) = 0$$

$$ \Rightarrow 2\sin {{5x} \over 2}\left\{ {\cos {{3x} \over 2} + \cos {x \over 2}} \right\} = 0$$

$$ \Rightarrow 2\sin {{5x} \over 2}\left\{ {2\cos x\cos {x \over 2}} \right\} = 0$$

$$2\sin {{5x} \over 2} = 0 \Rightarrow {{5x} \over 2} = 0,\pi ,2\pi ,3\pi ,4\pi ,5\pi $$

$$ \Rightarrow x = 0,{{2\pi } \over 5},{{4\pi } \over 5},{{6\pi } \over 5},{{8\pi } \over 5},2\pi $$

$$\cos {x \over 2} = 0 \Rightarrow {x \over 2} = {\pi  \over 2} \Rightarrow x = \pi $$

$$\cos x = 0 \Rightarrow x = {\pi  \over 2},{{3\pi } \over 2}$$

So, sum $$ = 6\pi  + \pi  + 2\pi  = 9\pi $$

</details>

---

### Q122. (JEE MAIN 2021 · medium)

The number of solutions of sin^{7}x + cos^{7}x = 1, x$$\in$$ [0, 4$$\pi$$] is equal to

A. 11
B. 7
C. 5
D. 9

**Answer:** C

<details><summary>Solution</summary>

sin^{7}x $$\le$$ sin^{2}x $$\le$$ 1 ...... (1)

and cos^{7}x $$\le$$ cos^{2}x $$\le$$ 1 ..... (2)

also sin^{2}x + cos^{2}x = 1

$$\Rightarrow$$ equality must hold for (1) & (2)

$$\Rightarrow$$ sin^{7}x = sin^{2}x & cos^{7}x = cos^{2}x

$$\Rightarrow$$ sin x = 0 & cos x = 1

or 

cos x = 0 & sin x = 1

$$\Rightarrow$$ x = 0, 2$$\pi$$, 4$$\pi$$, $${\pi  \over 2},{{5\pi } \over 2}$$

$$\Rightarrow$$ 5 solutions

</details>

---

### Q123. (JEE MAIN 2021 · medium)

The number of solutions of the equation x + 2tanx = $${\pi  \over 2}$$ in the interval [0, 2$$\pi$$] is :

A. 4
B. 3
C. 2
D. 5

**Answer:** B

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1kq4aid84/fa9c5e50-bf45-418e-9802-a8bae4ae96a0/b0d6c340-d147-11eb-8aa0-dbc12cd6ac56/file-1kq4aid85.jpg)

$$x + 2\tan x = {\pi  \over 2}$$ in [0, 2$$\pi$$]

$$2\tan x = {\pi  \over 2} - x$$

$$2\tan x = {\pi  \over 2} - x$$

$$\tan x = {\pi  \over 4} - {x \over 2}$$

$$y = \tan x$$ and $$y = {{ - x} \over 2} + {\pi  \over 4}$$

3 intersection points on the graph.

$$ \therefore $$ 3 solutions.

</details>

---

### Q124. (JEE MAIN 2021 · medium)

The number of roots of the equation, (81)^{sin2}x + (81)^{cos2}x = 30 in the interval [ 0, $$\pi$$ ] is equal to :

A. 2
B. 3
C. 4
D. 8

**Answer:** C

<details><summary>Solution</summary>

$${(81)^{{{\sin }^2}x}} + {(81)^{1 - {{\sin }^2}x}} = 30$$

$${(81)^{{{\sin }^2}x}} + {{81} \over {{{(81)}^{{{\sin }^2}x}}}} = 30$$

Let $${(81)^{{{\sin }^2}x}} = t$$

$$t + {{81} \over t} = 30 \Rightarrow {t^2} + 81 = 30t$$

$${t^2} - 30t + 81 = 0$$

$${t^2} - 27t - 3t + 81 = 0$$

$$(t - 3)(t - 27) = 0$$

$$t = 3,27$$

$${(81)^{{{\sin }^2}x}} = 3,{3^3}$$

$${3^{4{{\sin }^2}x}} = {3^1},{3^3}$$

$$4{\sin ^2}x = 1,3$$

$${\sin ^2}x = {1 \over 4},{3 \over 4}$$

in [0, $$\pi$$ ] sin x > 0

$$\sin x = {1 \over 2},{{\sqrt 3 } \over 2}$$

$$x = {\pi  \over 6},{{5\pi } \over 6},{\pi  \over 3},{{2\pi } \over 3}$$

Number of solution = 4

</details>

---

### Q125. (JEE MAIN 2021 · medium)

All possible values of $$\theta$$ $$\in$$ [0, 2$$\pi$$] for which sin 2$$\theta$$ + tan 2$$\theta$$ > 0 lie in :

A. $$\left( {0,{\pi  \over 4}} \right) \cup \left( {{\pi  \over 2},{{3\pi } \over 4}} \right) \cup \left( {{{3\pi } \over 2},{{11\pi } \over 6}} \right)$$
B. $$\left( {0,{\pi  \over 2}} \right) \cup \left( {\pi ,{{3\pi } \over 2}} \right)$$
C. $$\left( {0,{\pi  \over 2}} \right) \cup \left( {{\pi  \over 2},{{3\pi } \over 4}} \right) \cup \left( {\pi ,{{7\pi } \over 6}} \right)$$
D. $$\left( {0,{\pi  \over 4}} \right) \cup \left( {{\pi  \over 2},{{3\pi } \over 4}} \right) \cup \left( {\pi ,{{5\pi } \over 4}} \right) \cup \left( {{{3\pi } \over 2},{{7\pi } \over 4}} \right)$$

**Answer:** D

<details><summary>Solution</summary>

$$\sin 2\theta  + \tan 2\theta  > 0$$

$$ \Rightarrow \sin 2\theta  + {{\sin 2\theta } \over {\cos 2\theta }} > 0$$

$$ \Rightarrow \sin 2\theta {{(\cos 2\theta  + 1)} \over {\cos 2\theta }} > 0 \Rightarrow \tan 2\theta (2{\cos ^2}\theta ) > 0$$

Note : $$\cos 2\theta  \ne 0$$

$$ \Rightarrow 1 - 2{\sin ^2}\theta  \ne \theta  \Rightarrow \sin \theta  \ne  \pm {1 \over {\sqrt 2 }}$$

Now, $$\tan 2\theta (1 + \cos 2\theta ) > 0$$

$$ \Rightarrow \tan 2\theta  > 0$$ (as $$\cos 2\theta  + 1 > 0$$)

$$ \Rightarrow 2\theta  \in \left( {0,{\pi  \over 2}} \right) \cup \left( {\pi ,{{3\pi } \over 2}} \right) \cup \left( {2\pi ,{{5\pi } \over 2}} \right) \cup \left( {3\pi ,{{7\pi } \over 2}} \right)$$

$$ \Rightarrow \theta  \in \left( {0,{\pi  \over 4}} \right) \cup \left( {{\pi  \over 2},{{3\pi } \over 4}} \right) \cup \left( {\pi ,{{5\pi } \over 4}} \right) \cup \left( {{{3\pi } \over 2},{{7\pi } \over 4}} \right)$$

</details>

---

### Q126. (JEE MAIN 2021 · medium)

Let S be the sum of all solutions (in radians) of the equation $${\sin ^4}\theta  + {\cos ^4}\theta  - \sin \theta \cos \theta  = 0$$ in [0, 4$$\pi$$]. Then $${{8S} \over \pi }$$ is equal to ____________.


**Answer:** 56

<details><summary>Solution</summary>

Given equation 

$${\sin ^4}\theta  + {\cos ^4}\theta  - \sin \theta \cos \theta  = 0$$

$$ \Rightarrow 1 - {\sin ^2}\theta {\cos ^2}\theta  - \sin \theta \cos \theta  = 0$$

$$ \Rightarrow 2 - {(\sin 2\theta )^2} - \sin 2\theta  = 0$$

$$ \Rightarrow {(\sin 2\theta )^2} + (\sin 2\theta ) - 2 = 0$$

$$ \Rightarrow (\sin 2\theta  + 2)(\sin 2\theta  - 1) = 0$$

$$ \Rightarrow \sin 2\theta  = 1$$ or $$\sin 2\theta  =  - 2$$ (Not Possible)

$$ \Rightarrow 2\theta  = {\pi  \over 2},{{5\pi } \over 2},{{9\pi } \over 2},{{13\pi } \over 2}$$

$$ \Rightarrow \theta  = {\pi  \over 4},{{5\pi } \over 4},{{9\pi } \over 4},{{13\pi } \over 4}$$

$$ \Rightarrow S = {\pi  \over 4} + {{5\pi } \over 4} + {{9\pi } \over 4} + {{13\pi } \over 4} = 7\pi $$

$$ \Rightarrow {{8S} \over \pi } = {{8 \times 7\pi } \over \pi } = 56.00$$

</details>

---

### Q127. (JEE MAIN 2021 · medium)

The number of solutions of the equation 

$$|\cot x| = \cot x + {1 \over {\sin x}}$$ in the interval [ 0, 2$$\pi$$ ] is


**Answer:** 1

<details><summary>Solution</summary>

Case I : When cot x > 0, $$x \in \left[ {0,{\pi  \over 2}} \right] \cup \left[ {\pi ,{{3\pi } \over 2}} \right]$$

$$\cot x = \cot x + {1 \over {\sin x}} \Rightarrow $$ not possible

Case II : When cot x < 0, $$x \in \left[ {{\pi  \over 2},\pi } \right] \cup \left[ {{{3\pi } \over 2},2\pi } \right]$$

$$ - \cot x = \cot x + {1 \over {\sin x}}$$

$$ \Rightarrow {{ - 2\cos x} \over {\sin x}} = {1 \over {\sin x}}$$

$$ \Rightarrow \cos x = {{ - 1} \over 2}$$

$$ \Rightarrow x = {{2\pi } \over 3},{{4\pi } \over 3}$$(Rejected)

One solution.

</details>

---

### Q128. (JEE MAIN 2021 · medium)

If $$\sqrt 3 ({\cos ^2}x) = (\sqrt 3  - 1)\cos x + 1$$, the number of solutions of the given equation when $$x \in \left[ {0,{\pi  \over 2}} \right]$$ is __________.


**Answer:** 1

<details><summary>Solution</summary>

$$\sqrt 3 ({\cos ^2}x) = (\sqrt 3  - 1)\cos x + 1$$

$$ \Rightarrow $$ $$\sqrt 3 {\cos ^2}x - \sqrt 3 \cos x + \cos x - 1 = 0$$

$$ \Rightarrow \sqrt 3 \cos x(\cos x - 1) + (\cos x - 1) = 0$$

 $$ \Rightarrow (\cos x - 1)(\sqrt 3 \cos x + 1) = 0$$

$$\cos x = 1$$

$$ \Rightarrow x = 0$$ $$ [as x \in \left[ {0,{\pi  \over 2}} \right]$$]

and $$\cos x =  - {1 \over {\sqrt 3 }}$$ (not possible in $$x \in \left[ {0,{\pi  \over 2}} \right]$$]

$$ \therefore $$ Number of solution = 1

</details>

---

### Q129. (JEE MAIN 2021 · medium)

Let $${{\sin A} \over {\sin B}} = {{\sin (A - C)} \over {\sin (C - B)}}$$, where A, B, C are angles of triangle ABC. If the lengths of the sides opposite these angles are a, b, c respectively, then :

A. b^{2} $$-$$ a^{2} = a^{2} + c^{2}
B. b^{2}, c^{2}, a^{2} are in A.P.
C. c^{2}, a^{2}, b^{2} are in A.P.
D. a^{2}, b^{2}, c^{2} are in A.P.

**Answer:** B

<details><summary>Solution</summary>

$${{\sin A} \over {\sin B}} = {{\sin (A - C)} \over {\sin (C - B)}}$$

As A, B, C are angles of triangle.

A + B + C = $$\pi$$

A = $$\pi$$ $$-$$ (B + C) ...... (1)

Similarly sinB = sin(A + C) ..... (2)

From (1) and (2)

$${{\sin (B + C)} \over {\sin (A + C)}} = {{\sin (A - C)} \over {\sin (C - B)}}$$

$$\sin (C + B).\sin (C - B) = \sin (A - C)\sin (A + C)$$

$${\sin ^2}C - {\sin ^2}B = {\sin ^2}A - {\sin ^2}C$$

$$\because$$ $$\{ \sin (x + y)\sin (x - y) = {\sin ^2}x - {\sin ^2}y\} $$

$$2{\sin ^2}C = {\sin ^2}A + {\sin ^2}B$$

By sine rule

$$2{c^2} = {a^2} + {b^2}$$

$$\Rightarrow$$ b^{2}, c^{2} and a^{2} are in A.P.

</details>

---

### Q130. (JEE MAIN 2021 · medium)

If in a triangle ABC, AB = 5 units, $$\angle B = {\cos ^{ - 1}}\left( {{3 \over 5}} \right)$$ and radius of circumcircle of $$\Delta$$ABC is 5 units, then the area (in sq. units) of $$\Delta$$ABC is :

A. $$10 + 6\sqrt 2 $$
B. $$8 + 2\sqrt 2 $$
C. $$6 + 8\sqrt 3 $$
D. $$4 + 2\sqrt 3 $$

**Answer:** C

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l14vgj3y/f007ae64-29a9-4ba7-a06b-961129209c7b/fea546d0-ab5f-11ec-ba67-db8ddd9d738c/file-1l14vgj3z.png)
As, $$\cos B = {3 \over 5} \Rightarrow B = 53^\circ $$

As, $$R = 5 \Rightarrow {c \over {\sin c}} = 2R$$

$$ \Rightarrow {5 \over {10}} = \sin c \Rightarrow C = 30^\circ $$

Now, $${b \over {\sin B}} = 2R \Rightarrow b = 2(5)\left( {{4 \over 5}} \right) = 8$$

Now, by cosine formula

$$\cos B = {{{a^2} + {c^2} - {b^2}} \over {2ac}}$$

$$ \Rightarrow {3 \over 5} = {{{a^2} + 25 - 64} \over {2(5)a}}$$

$$ \Rightarrow {a^2} - 6a - 3g = 0$$

$$\therefore$$ $$a = {{6 \pm \sqrt {192} } \over 2} = {{6 \pm 8\sqrt 3 } \over 2}$$

$$ \Rightarrow 3 + 4\sqrt 3 $$ (Reject $$a = 3 - 4\sqrt 3 $$)

Now, $$\Delta  = {{abc} \over {4R}} = {{(3 + 4\sqrt 3 )(8)(5)} \over {4(5)}} = 2(3 + 4\sqrt 3 )$$

$$ \Rightarrow \Delta  = (6 + 8\sqrt 3 )$$

$$\Rightarrow$$ Option (3) is correct.

</details>

---

### Q131. (JEE MAIN 2021 · medium)

The triangle of maximum area that can be inscribed in a given circle of radius 'r' is :

A. An equilateral triangle having each of its side of length $$\sqrt 3 $$r.
B. An equilateral triangle of height $${{2r} \over 3}$$.
C. A right angle triangle having two of its sides of length 2r and r.
D. An isosceles triangle with base equal to 2r.

**Answer:** A

<details><summary>Solution</summary>

Area of triangle ABC

![](https://imagex.cdn.examgoal.net/1kmg7kmzx/e7a70d5b-b335-48ef-9643-b7a8434e0a12/bee53ac0-88a4-11eb-97b6-4998da76fb3b/file-1kmg7kmzy.png)

$$A = {1 \over 2} \times BC \times AM$$

$$ = {1 \over 2} \times 2\sqrt {{r^2} - {x^2}}  \times (r + x)$$

$$A = (r + x)\sqrt {{r^2} - {x^2}} $$

$${{dA} \over {dx}} = \sqrt {{r^2} - {x^2}}  - {x \over {\sqrt {{r^2} - {x^2}} }} \times (r + x) $$

$$= {{{r^2} - {x^2} - rx - {x^2}} \over {\sqrt {{r^2} - {x^2}} }} = {{{r^2} - rx - 2{x^2}} \over {\sqrt {{r^2} - {x^2}} }} = {{ - (x + r)(2x - r)} \over {\sqrt {{r^2} - {x^2}} }}$$

$${{dA} \over {dx}} = 0 \Rightarrow x = {r \over 2}$$

Sign change of $${{dA} \over {dx}}$$ at $$x = {r \over 2}$$ 

$$ \Rightarrow $$ A has maximum at $$x = {r \over 2}$$

$$BC = 2\sqrt {{r^2} - {x^2}}  = \sqrt 3 r$$, 

$$AM = r + {1 \over 2}r$$ = $${3 \over 2}r$$

$$ \Rightarrow AB = AC = \sqrt 3 r$$

</details>

---

### Q132. (JEE MAIN 2021 · medium)

Let a, b, c be in arithmetic progression. Let the centroid of the triangle with vertices (a, c), (2, b) and (a, b) be $$\left( {{{10} \over 3},{7 \over 3}} \right)$$. If $$\alpha$$, $$\beta$$ are the roots of the equation $$a{x^2} + bx + 1 = 0$$, then the value of $${\alpha ^2} + {\beta ^2} - \alpha \beta $$ is :

A. $${{69} \over {256}}$$
B. $${{71} \over {256}}$$
C. $$ - {{71} \over {256}}$$
D. $$ - {{69} \over {256}}$$

**Answer:** C

<details><summary>Solution</summary>

2b = a + c

$${{2a + 2} \over 3} = {{10} \over 3}$$ and $${{2b + c} \over 3} = {7 \over 3}$$

a = 4, 

$$\left\{ \matrix{
  2b + c = 7 \hfill \cr 
  2b - c = 4 \hfill \cr}  \right\}$$, solving

$$b = {{11} \over 4}$$

$$c = {3 \over 2}$$

$$ \therefore $$ Quadratic Equation is $$4{x^2} + {{11} \over 4}x + 1 = 0$$

$$ \therefore $$ The value of 

$${\alpha ^2} + {\beta ^2} - \alpha \beta $$

= $${\alpha ^2} + {\beta ^2} + 2\alpha \beta - 3\alpha \beta  $$

= $${(\alpha  + \beta )^2} - 3\alpha \beta  $$

$$= {{121} \over {256}} - {3 \over 4} =  - {{71} \over {256}}$$

</details>

---

### Q133. (JEE MAIN 2021 · medium)

If a rectangle is inscribed in an equilateral triangle of side length $$2\sqrt 2 $$ as shown in the figure, then the square of the largest area of such a rectangle is _____________.

![](https://imagex.cdn.examgoal.net/1ks0h4u1g/072f624d-e5ee-4f52-b8a4-a181b82d9d4b/e4909450-f6c6-11eb-826c-5377cfaa694d/file-1ks0h4u1h.jpg)


**Answer:** 3

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1ks0h68g6/8f742b57-d0ea-4b66-bca2-de837791958c/0b80d750-f6c7-11eb-8398-45b4acf18d36/file-1ks0h68g7.jpeg) 

In $$\Delta$$DBF

$$\tan 60^\circ  = {{2b} \over {2\sqrt 2  - l}} \Rightarrow b = {{\sqrt 3 \left( {2\sqrt 2  - l} \right)} \over 2}$$

A = Area of rectangle = l $$\times$$ b

$$A = l \times {{\sqrt 3 } \over 2}\left( {2\sqrt 2  - l} \right)$$

$${{dA} \over {dl}} = {{\sqrt 3 } \over 2}\left( {2\sqrt 2  - l} \right) - {{l.\sqrt 3 } \over 2} = 0$$

$$l = \sqrt 2 $$

$$A = l \times b = \sqrt 2  \times {{\sqrt 3 } \over 2}\left( {\sqrt 2 } \right) = \sqrt 3 $$

$$\Rightarrow$$ A^{2} = 3

</details>

---

### Q134. (JEE MAIN 2021 · medium)

In $$\Delta$$ABC, the lengths of sides AC and AB are 12 cm and 5 cm, respectively. If the area of $$\Delta$$ABC is 30 cm^{2} and R and r are respectively the radii of circumcircle and incircle of $$\Delta$$ABC, then the value of 2R + r (in cm) is equal to ___________.


**Answer:** 15

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1ko9wk1gf/0033f56f-9462-4936-aa01-288c3a40b7af/64b26600-acc5-11eb-8bbd-0d9c6d52b5ef/file-1ko9wk1gg.png)

Area = $${1 \over 2}(5)(12)\sin \theta  = 30$$

$$\sin \theta  = 1 \Rightarrow \theta  = {\pi  \over 2}$$

$$\Delta$$ is right angle $$\Delta$$

![](https://imagex.cdn.examgoal.net/1ko9wkcob/0c0e3b7f-4e41-4150-a222-f1cb22a38154/6d5cdfb0-acc5-11eb-8bbd-0d9c6d52b5ef/file-1ko9wkcoc.png)

$$r = (s - a)\tan {A \over 2}$$

$$r = (s - a)$$$$\tan {{90} \over 2}$$

$$r = (s - a)$$

$$2R + r = s$$, (As $$a = 2R$$)

$$2R + r = {{5 + 12 + 13} \over 2} = 15$$

</details>

---

### Q135. (JEE MAIN 2021 · hard)

Let ABCD be a square of side of unit length. Let a circle C_{1} centered at A with unit radius is drawn. Another circle C_{2} which touches C_{1} and the lines AD and AB are tangent to it, is also drawn. Let a tangent line from the point C to the circle C_{2} meet the side AB at E. If the length of EB is $$\alpha$$ + $${\sqrt 3 }$$ $$\beta$$, where $$\alpha$$, $$\beta$$ are integers, then $$\alpha$$ + $$\beta$$ is equal to ____________.


**Answer:** 1

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1kofqxvel/1049d731-2e1b-4965-98ab-ec87c63ee74a/2278bed0-affc-11eb-a25c-2923ff8b22f9/file-1kofqxvem.png)

(i) $$\sqrt 2 r + r = 1$$

$$r = {1 \over {\sqrt 2  + 1}}$$

$$r = \sqrt 2  - 1$$

(ii) $$C{C_2} = 2\sqrt 2  - 2 = 2\left( {\sqrt 2  - 1} \right)$$

From $$\Delta C{C_2}N = \sin \phi  = {{\sqrt 2  - 1} \over {2\left( {\sqrt 2  - 1} \right)}}$$

$$\phi  = 30^\circ $$

(iii) In $$\Delta$$ACE apply sine law

$${{AE} \over {\sin \phi }} = {{AC} \over {\sin 105^\circ }}$$

$$AE = {1 \over 2} \times {{\sqrt 2 } \over {\sqrt 3  + 1}}.2\sqrt 2 $$

$$AE = {2 \over {\sqrt 3  + 1}} = \sqrt 3  - 1$$

$$ \therefore $$ $$EB = 1 - \left( {\sqrt 3  - 1} \right)$$

= $$2 - \sqrt 3 $$

$$ \therefore $$ $$\alpha$$ = 2, $$\beta$$ = $$-$$1 $$ \Rightarrow $$ $$\alpha$$ + $$\beta$$ = 1

</details>

---

### Q136. (JEE MAIN 2021 · medium)

A vertical pole fixed to the horizontal ground is divided in the ratio 3 : 7 by a mark on it with lower part shorter than the upper part. If the two parts subtend equal angles at a point on the ground 18 m away from the base of the pole, then the height of the pole (in meters) is :

A. 12$$\sqrt {15} $$
B. 12$$\sqrt {10} $$
C. 8$$\sqrt {10} $$
D. 6$$\sqrt {10} $$

**Answer:** B

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1ku8f0l17/832f83b4-ba39-481b-b17a-b1abbd5b604a/501094b0-22bd-11ec-ae4a-1de5bfd9a290/file-1ku8f0l18.png)

Let height of pole = 10$$l$$

$$\tan \alpha  = {{3l} \over {18}} = {l \over 6}$$

$$\tan 2\alpha  = {{10l} \over {18}}$$

$${{2\tan \alpha } \over {1 - {{\tan }^2}\alpha }} = {{10l} \over {18}}$$

use $$\tan \alpha  = {l \over 6} \Rightarrow l = \sqrt {{{72} \over 5}} $$

height of pole = $$10l = 12\sqrt {10} $$

</details>

---

### Q137. (JEE MAIN 2021 · medium)

Two poles, AB of length a metres and CD of length a + b (b $$\ne$$ a) metres are erected at the same horizontal level with bases at B and D. If BD = x and tan$$\angle$$ACB = $${1 \over 2}$$, then :

A. x^{2} + 2(a + 2b)x $$-$$ b(a + b) = 0
B. x^{2} + 2(a + 2b)x + a(a + b) = 0
C. x^{2} $$-$$ 2ax + b(a + b) = 0
D. x^{2} $$-$$ 2ax + a(a + b) = 0

**Answer:** C

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1ktss1o7h/1820b4e5-32d5-4dc2-baf7-2ba709124421/ba9d6ee0-1a23-11ec-a0b7-9b5a0860a9f1/file-1ktss1o7i.jpeg) 

$$\tan \theta  = {1 \over 2}$$

$$\tan (\theta  + \alpha ) = {x \over b},\tan \alpha  = {x \over {a + b}}$$

$$ \Rightarrow {{{1 \over 2} + {x \over {a + b}}} \over {1 - {1 \over 2} \times {x \over {a + b}}}} = {x \over b}$$

$$ \Rightarrow {x^2} - 2ax + ab + {b^2} = 0$$

</details>

---

### Q138. (JEE MAIN 2021 · medium)

A 10 inches long pencil AB with mid point C and a small eraser P are placed on the horizontal top of a table such that PC = $$\sqrt 5 $$ inches and $$\angle$$PCB = tan^{-1}(2). The acute angle through which the pencil must be rotated about C so that the perpendicular distance between eraser and pencil becomes exactly 1 inch is :

![](https://app-content.cdn.examgoal.net/fly/@width/image/1kwlcjmkv/a0efd5bd-4ff0-4401-846e-b0dae951c499/457219f0-5172-11ec-81c8-372e0b624874/file-1kwlcjmkw.jpeg)

A. $${\tan ^{ - 1}}\left( {{3 \over 4}} \right)$$
B. tan^{$$-$$1}(1)
C. $${\tan ^{ - 1}}\left( {{4 \over 3}} \right)$$
D. $${\tan ^{ - 1}}\left( {{1 \over 2}} \right)$$

**Answer:** A

<details><summary>Solution</summary>

From figure,

$$\sin \beta  = {1 \over {\sqrt 5 }}$$

$$\therefore$$ $$\tan \beta  = {1 \over 2}$$

$$\tan (\alpha  + \beta ) = 2$$

$${{\tan \alpha  + \tan \beta )} \over {1 - \tan \alpha .\tan \beta }} = 2$$

$${{\tan \alpha  + {1 \over 2}} \over {1 - \tan \alpha \left( {{1 \over 2}} \right)}} = 2$$

$$\tan \alpha  = {3 \over 4}$$

$$\alpha  = {\tan ^{ - 1}}\left( {{3 \over 4}} \right)$$![](https://app-content.cdn.examgoal.net/fly/@width/image/1kwlcorx4/9da75a96-cc50-45bd-83d1-6ec5874ccc4f/d49e0490-5172-11ec-81c8-372e0b624874/file-1kwlcorx5.png)

</details>

---

### Q139. (JEE MAIN 2021 · medium)

A spherical gas balloon of radius 16 meter subtends an angle 60$$^\circ$$ at the eye of the observer A while the angle of elevation of its center from the eye of A is 75$$^\circ$$. Then the height (in meter) of the top most point of the balloon from the level of the observer's eye is :

A. $$8(2 + 2\sqrt 3  + \sqrt 2 )$$
B. $$8(\sqrt 6  + \sqrt 2  + 2)$$
C. $$8(\sqrt 2  + 2 + \sqrt 3 )$$
D. $$8(\sqrt 6  - \sqrt 2  + 2)$$

**Answer:** B

<details><summary>Solution</summary>

O $$\to$$ centre of sphere

P, Q $$\to$$ point of contact of tangents from A

Let T be top most point of balloon & R be foot of perpendicular from O to ground.

From triangle OAP, OA = 16cosec30$$^\circ$$ = 32

From triangle ABO, OR = OA sin75$$^\circ$$ = $$32{{\left( {\sqrt 3  + 1} \right)} \over {2\sqrt 2 }}$$

So level of top most point = OR + OT

$$ = 8\left( {\sqrt 6  + \sqrt 2  + 2} \right)$$![](https://app-content.cdn.examgoal.net/fly/@width/image/1kwld2tjm/54d13fc9-0216-4da9-b4ee-1d4f67320097/5b332f20-5174-11ec-b1ae-c1b029d25cc4/file-1kwld2tjn.png)

</details>

---

### Q140. (JEE MAIN 2021 · hard)

Let in a right angled triangle, the smallest angle be $$\theta$$. If a triangle formed by taking the reciprocal of its sides is also a right angled triangle, then sin$$\theta$$ is equal to :

A. $${{\sqrt 5  + 1} \over 4}$$
B. $${{\sqrt 5  - 1} \over 2}$$
C. $${{\sqrt 2  - 1} \over 2}$$
D. $${{\sqrt 5  - 1} \over 4}$$

**Answer:** B

<details><summary>Solution</summary>

Let a $$\Delta$$ABC having C = 90$$^\circ$$ and A = $$\theta$$

$${{\sin \theta } \over a} = {{\cos \theta } \over b} = {1 \over c}$$ ..... (i)

Also for triangle of reciprocals

$$\cos A = {{{{\left( {{1 \over c}} \right)}^2} + {{\left( {{1 \over b}} \right)}^2} - {{\left( {{1 \over a}} \right)}^2}} \over {2\left( {{1 \over c}} \right)\left( {{1 \over b}} \right)}}$$

$${1 \over {{c^2}}} + {1 \over {{{(c\cos \theta )}^2}}} = {1 \over {{{(c\sin \theta )}^2}}}$$

$$ \Rightarrow 1 + {\sec ^2}\theta  = \cos e{c^2}\theta $$

$$ \Rightarrow {1 \over 4} = {{{{\cos }^2}\theta } \over {4{{\sin }^2}\theta {{\cos }^2}\theta }}$$

$$ \Rightarrow {1 \over 4} = {{{{\cos }^2}\theta } \over {{{\sin }^2}2\theta }}$$

$$ \Rightarrow 1 - {\cos ^2}2\theta  = 4\cos 2\theta $$

$${\cos ^2}2\theta  + 4\cos 2\theta  - 1 = 0$$

$$\cos 2\theta  = {{ - 4 \pm \sqrt {16 + 4} } \over 2}$$

$$\cos 2\theta  =  - 2 \pm \sqrt 5 $$

$$\cos 2\theta  = \sqrt 5  - 2 = 1 - 2{\sin ^2}\theta $$

$$ \Rightarrow 2{\sin ^2}\theta  = 3 - \sqrt 5 $$

$$ \Rightarrow {\sin ^2}\theta  = {{3 - \sqrt 5 } \over 2}$$

$$ \Rightarrow \sin \theta  = {{\sqrt 5  - 1} \over 2}$$![](https://app-content.cdn.examgoal.net/fly/@width/image/1kwld6t6g/11cc28b4-5cf0-4c13-9cdb-f2eaaa5c2649/ca276b80-5174-11ec-b1ae-c1b029d25cc4/file-1kwld6t6h.jpeg)

</details>

---

### Q141. (JEE MAIN 2021 · medium)

A pole stands vertically inside a triangular park ABC. Let the angle of elevation of the top of the pole from each corner of the park be $${\pi  \over 3}$$. If the radius of the circumcircle of $$\Delta$$ABC is 2, then the height of the pole is equal to :

A. $${{1 \over {\sqrt 3 }}}$$
B. 2$${\sqrt 3 }$$
C. $${\sqrt 3 }$$
D. $${{{2\sqrt 3 } \over 3}}$$

**Answer:** B

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1kmth13wa/dd4cf3ad-230a-4049-b365-ab0bda2958e8/eb806cb0-8fef-11eb-8dc2-2d770738b30d/file-1kmth13wb-1040w.jpeg)

Let PD = h, R = 2

As angle of elevation of top of pole from A, B, C are equal. So D must be circumcentre of $$\Delta$$ABC

$$\tan \left( {{\pi  \over 3}} \right) = {{PD} \over R} = {h \over R}$$

$$h = R\tan \left( {{\pi  \over 3}} \right) = 2\sqrt 3 $$

</details>

---

### Q142. (JEE MAIN 2021 · medium)

A man is observing, from the top of a tower, a boat speeding towards the lower from a certain point A, with uniform speed. At that point, angle of depression of the boat with the man's eye is 30$$^\circ$$ (Ignore man's height). After sailing for 20 seconds, towards the base of the tower (which is at the level of water), the boat has reached a point B, where the angle of depression is 45$$^\circ$$. Then the time taken (in seconds) by the boat from B to reach the base of the tower is :

A. $$10(\sqrt 3  + 1)$$
B. $$10(\sqrt 3  - 1)$$
C. 10
D. $$10\sqrt 3$$

**Answer:** A

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1kreekoqf/903bd302-0989-4b70-ac0b-ecfa02fe9253/a3bca470-eaa3-11eb-a7ea-ab6bba998c7f/file-1kreekoqg.png)

$${h \over {x + y}} = \tan 30^\circ $$

$$x + y = \sqrt 3 h$$ ...... (1)

Also, 

$${h \over y} = \tan 45^\circ $$

$$h = y$$ ..... (2)

put in (1)

$$x + y = \sqrt 3 y$$

$$x = \left( {\sqrt 3  - 1} \right)y$$

$${x \over {20}} = 'v'$$ speed

$$ \therefore $$ time taken to reach Foot from B

$$ = {y \over V}$$

$$ = {x \over {\left( {\sqrt 3  - 1} \right).x}} \times 20$$

$$ = 10\left( {\sqrt 3  + 1} \right)$$

</details>

---

### Q143. (JEE MAIN 2021 · easy)

The angle of elevation of a jet plane from a point A on the ground is 60$$^\circ$$. After a flight of 20 seconds at the speed of 432 km/hour, the angle of elevation changes to 30$$^\circ$$. If the jet plane is flying at a constant height, then its height is :

A. $$3600\sqrt 3 $$ m
B. $$1200\sqrt 3 $$ m
C. $$1800\sqrt 3 $$ m
D. $$2400\sqrt 3 $$ m

**Answer:** B

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1krh650y6/6c960f3f-5f8f-4c0f-8ad8-ffa1cea4db64/012469f0-ec29-11eb-a11d-51ef7b2852da/file-1krh650y7.png)

$$v = 432 \times {{1000} \over {60 \times 60}}$$ m/sec = 120 m/sec

Distance AB = v $$\times$$ 20 = 2400 meter

In $$\Delta$$PAC

$$\tan 60^\circ  = {h \over {PC}} \Rightarrow PC = {h \over {\sqrt 3 }}$$

In $$\Delta$$PBD

$$\tan 30^\circ  = {h \over {PD}} \Rightarrow PD = \sqrt 3 h$$

PD = PC + CD

$$\sqrt 3 h = {h \over {\sqrt 3 }} + 2400 \Rightarrow {{2h} \over {\sqrt 3 }} = 2400$$

$$h = 1200\sqrt 3 $$ meter

</details>

---

### Q144. (JEE MAIN 2021 · medium)

Two vertical poles are 150 m apart and the height of one is three times that of the other. If
from the middle point of the line joining their feet, an observer finds the angles of elevation of
their tops to be complementary, then the height of the shorter pole (in meters) is :

A. 30
B. 25
C. 20$$\sqrt 3 $$
D. 25$$\sqrt 3 $$

**Answer:** D

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1klz522ud/46535afd-7a17-44d3-80a3-e2c30e01d30e/9576e150-7f41-11eb-94a8-5d66f740767e/file-1klz522ue-1400w.jpeg)

$$ \therefore $$ $$\tan (90 - \theta ) = {x \over {75}}$$

and $$\tan \theta  = {{3x} \over {75}}$$

As $$\cot \theta .\tan \theta  = 1$$

$$ \therefore $$ $${x \over {75}}.{{3x} \over {75}} = 1$$

$$ \Rightarrow x = 25\sqrt 3 $$

</details>

---

### Q145. (JEE ADVANCED 2021 · medium)

In a triangle ABC, let AB = $$\sqrt {23} $$, BC = 3 and CA = 4. Then the value of $${{\cot A + \cot C} \over {\cot B}}$$ is _________.


**Answer:** 2

<details><summary>Solution</summary>

Given,

$$AB = \sqrt {23}  = c$$

$$BC = 3 = a$$

$$CA = 4 = b$$

 ![](https://app-content.cdn.examgoal.net/image/1kxxg2fci/2727239e-f698-41f2-ad85-1a79793e8d15/aacac120-6be5-11ec-9d38-9bb0736ec41a/file-1kxxg2fcj.png) 
Now, 

$${{\cot A + \cot C} \over {\cot B}} = {{{{\cos A} \over {\sin A}} + {{\cos C} \over {\sin C}}} \over {{{\cos B} \over {\sin B}}}}$$

$$ = {{{{{b^2} + {c^2} - {a^2}} \over {2bc(\sin A)}} + {{{a^2} + {b^2} - {c^2}} \over {2ab(\sin C)}}} \over {{{{c^2} + {a^2} - {b^2}} \over {2ac(\sin B)}}}}$$

$$ = {{{{{b^2} + {c^2} - {a^2}} \over {4\Delta }} + {{{a^2} + {b^2} - {c^2}} \over {4\Delta }}} \over {{{{c^2} + {a^2} - {b^2}} \over {4\Delta }}}}$$

$$ = {{{b^2} + {c^2} - {a^2} + {a^2} + {b^2} - {c^2}} \over {{c^2} + {a^2} - {b^2}}}$$

$$ = {{2{b^2}} \over {{a^2} + {c^2} - {b^2}}} = {{2 \times 16} \over {9 + 23 - 16}} = {{32} \over {16}} = 2$$

</details>

---

### Q146. (JEE ADVANCED 2021 · hard)

Consider a triangle PQR having sides of lengths p, q and r opposite to the angles P, Q and R, respectively. Then which of the following statements is (are) TRUE?

A. $$\cos P \ge 1 - {{{p^2}} \over {2qr}}$$
B. $$\cos R \ge \left( {{{q - r} \over {p + q}}} \right)\cos P + \left( {{{p - r} \over {p + q}}} \right)\cos Q$$
C. $${{q + r} \over p} < 2{{\sqrt {\sin q\sin R} } \over {\sin P}}$$
D. If p < q and p < r, then $$\cos Q > {p \over r}$$ and $$\cos R > {p \over q}$$

**Answer:** A

<details><summary>Solution</summary>

For option (a) $$\cos P = {{{q^2} + {r^2} - {p^2}} \over {2qr}}$$ ..... (i)

 ![](https://app-content.cdn.examgoal.net/image/1kxxhtn9a/24260080-08d5-4a3d-9c5f-ce0154101155/88e0f1e0-6bec-11ec-acff-37f808e5d989/file-1kxxhtn9b.png) 
$$\because$$ $${{{q^2} + {r^2}} \over 2} \ge \sqrt {{q^2}{r^2}} (AM \ge GM)$$

$$ \Rightarrow {q^2} + {r^2} \ge 2qr$$

From Eq. (i), we get

$$\cos P \ge {{2qr - {p^2}} \over {2qr}}$$

$$ \Rightarrow \cos P \ge 1 - {{{p^2}} \over {2qr}}$$ $$\to$$ option (a) is correct.

For option (b)

$${{(q - r)\cos P + (p - r)\cos Q} \over {p + q}}$$$$ = {{(q\cos P + p\cos Q) - r(\cos P + \cos Q)} \over {p + q}}$$

$$ \Rightarrow 4{\lambda ^2} - 2\lambda  = 0$$

$$ \Rightarrow u\,.\,v\, = 0$$ (Rejected)

or $$u\,.\,v = {1 \over 2}$$

$$\therefore$$ $$u\,.\,v = {1 \over 2}$$

$$\therefore$$ $${\left| {3u + 5v} \right|^2} = 9{\left| u \right|^2} + 25{\left| v \right|^2} + 3 \times 5 \times 2 \times u\,.\,v$$

$$ = 9 + 25 + 30 \times {1 \over 2}$$

$$ = 49$$ ($$\because$$ $$\left| u \right| = \left| v \right| = 1$$, given)

$$\therefore$$ $$\left| {3u + 5v} \right| = 7$$

$$ = {{r - r(\cos P + \cos Q)} \over {p + q}} = {{r - r\cos P - r\cos Q} \over {p + q}}$$

$$ = {{r - (q - \cos R) - (p - q\cos R)} \over {p + q}}$$

$$ = {{(r - p - q) + (p + q)\cos R} \over {p + q}}$$

$$ = \cos R + {{r - (p + q)} \over {p + q}} \le \cos R$$ ($$\because$$ $$r < p + q$$)

Hence, option (b) is correct.

For option (c)

$${{q + r} \over p} = {{\sin Q + \sin R} \over {\sin P}} \ge {{2\sqrt {\sin Q.\sin R} } \over {\sin P}}$$

$$\to$$ option (c) is incorrect.

For option (d)

If p < q and p < r, then p is the smallest side and hence one of Q or R can be obtuse.

So, one of cos Q and cos R can be negative.

Therefore, $$\cos Q > {p \over r}$$ and $$\cos R > {p \over q}$$ cannot hold always.

Option (d) is incorrect.

</details>

---

### Q147. (JEE MAIN 2020 · medium)

If L = sin^{2}$$\left( {{\pi  \over {16}}} \right)$$ - sin^{2}$$\left( {{\pi  \over {8}}} \right)$$ and

M = cos^{2}$$\left( {{\pi  \over {16}}} \right)$$ - sin^{2}$$\left( {{\pi  \over {8}}} \right)$$, then :

A. L = $$ - {1 \over {2\sqrt 2 }} + {1 \over 2}\cos {\pi  \over 8}$$
B. M = $${1 \over {2\sqrt 2 }} + {1 \over 2}\cos {\pi  \over 8}$$
C. M = $${1 \over {4\sqrt 2 }} + {1 \over 4}\cos {\pi  \over 8}$$
D. L = $${1 \over {4\sqrt 2 }} - {1 \over 4}\cos {\pi  \over 8}$$

**Answer:** B

<details><summary>Solution</summary>

We will use here those two formulas,

sin^{2} $$\theta $$ = $${{1 - \cos 2\theta } \over 2}$$ and cos^{2} $$\theta $$ = $${{1 + \cos 2\theta } \over 2}$$

L = sin^{2}$$\left( {{\pi  \over {16}}} \right)$$ - sin^{2}$$\left( {{\pi  \over {8}}} \right)$$

$$ \Rightarrow $$ L = $$\left( {{{1 - \cos \left( {{\pi  \over 8}} \right)} \over 2}} \right)$$ - $$\left( {{{1 - \cos \left( {{\pi  \over 4}} \right)} \over 2}} \right)$$

$$ \Rightarrow $$ L = $${1 \over 2}\left( {\cos \left( {{\pi  \over 4}} \right) - \cos \left( {{\pi  \over 8}} \right)} \right)$$

$$ \Rightarrow $$ L = $${1 \over {2\sqrt 2 }} - {1 \over 2}\cos \left( {{\pi  \over 8}} \right)$$

M = cos^{2}$$\left( {{\pi  \over {16}}} \right)$$ - sin^{2}$$\left( {{\pi  \over {8}}} \right)$$

$$ \Rightarrow $$ M = $$\left( {{{1 + \cos \left( {{\pi  \over 8}} \right)} \over 2}} \right)$$ - $$\left( {{{1 - \cos \left( {{\pi  \over 4}} \right)} \over 2}} \right)$$

$$ \Rightarrow $$ M = $${1 \over {2\sqrt 2 }} + {1 \over 2}\cos {\pi  \over 8}$$

</details>

---

### Q148. (JEE MAIN 2020 · medium)

If the equation cos^{4} $$\theta $$ + sin^{4} $$\theta $$ +
$$\lambda $$ = 0 has real
solutions for
$$\theta $$, then
$$\lambda $$ lies in the interval :

A. $$\left[ { - {3 \over 2}, - {5 \over 4}} \right]$$
B. $$\left( { - {1 \over 2}, - {1 \over 4}} \right]$$
C. $$\left( { - {5 \over 4}, - 1} \right]$$
D. $$\left[ { - 1, - {1 \over 2}} \right]$$

**Answer:** D

<details><summary>Solution</summary>

cos^{4} $$\theta $$ + sin^{4} $$\theta $$ +
$$\lambda $$ = 0

$$ \Rightarrow $$ 1 – 2sin^{2} $$\theta $$ cos^{2} $$\theta $$ = -$$\lambda $$

$$ \Rightarrow $$ 1 - $$\frac{1}{2} \times 4$$sin^{2} $$\theta $$ cos^{2} $$\theta $$ = -$$\lambda $$

$$ \Rightarrow $$ 1 - $$\frac{\sin^{2} 2\theta }{2} $$ = -$$\lambda $$

$$ \Rightarrow $$2($$\lambda $$ + 1) = sin^{2} 2$$\theta $$

 0 $$ \le $$ 2 ($$\lambda $$ + 1) $$ \le $$ 1

 0 $$ \le $$  ($$\lambda $$ + 1) $$ \le $$ $$\frac{1}{2} $$

-1 $$ \le $$ $$\lambda $$ $$ \le $$ -$$\frac{1}{2} $$

</details>

---

### Q149. (JEE MAIN 2020 · medium)

If $$x = \sum\limits_{n = 0}^\infty  {{{\left( { - 1} \right)}^n}{{\tan }^{2n}}\theta } $$ and  $$y = \sum\limits_{n = 0}^\infty  {{{\cos }^{2n}}\theta } $$

 for
0 < $$\theta $$ < $${\pi  \over 4}$$, then :

A. x(1 + y) = 1
B. y(1 – x) = 1
C. y(1 + x) = 1
D. x(1 – y) = 1

**Answer:** B

<details><summary>Solution</summary>

$$x = \sum\limits_{n = 0}^\infty  {{{\left( { - 1} \right)}^n}{{\tan }^{2n}}\theta } $$

= 1 – tan^{2}$$\theta $$ + tan^{2} 4$$\theta $$ + ...

= $${1 \over {1 + {{\tan }^2}\theta }}$$ = cos^{2} $$\theta $$ ....(1)

$$y = \sum\limits_{n = 0}^\infty  {{{\cos }^{2n}}\theta } $$

=  1 + cos^{2}
$$\theta $$ + cos^{4}
$$\theta $$ + cos^{6}
$$\theta $$ + ....

= $${1 \over {1 - {{\cos }^2}\theta }}$$ = $${1 \over {{{\sin }^2}\theta }}$$

$$ \Rightarrow $$ sin^{2} $$\theta $$ = $${1 \over y}$$ ...(2)

Adding (1) and (2), we get, 

x + $${1 \over y}$$ = sin^{2} $$\theta $$ + cos^{2} $$\theta $$

$$ \Rightarrow $$ x + $${1 \over y}$$ = 1

$$ \Rightarrow $$ y(1 – x) = 1

</details>

---

### Q150. (JEE MAIN 2020 · medium)

The value of

$${\cos ^3}\left( {{\pi  \over 8}} \right)$$$${\cos}\left( {{3\pi  \over 8}} \right)$$+$${\sin ^3}\left( {{\pi  \over 8}} \right)$$$${\sin}\left( {{3\pi  \over 8}} \right)$$

is :

A. $${1 \over {\sqrt 2 }}$$
B. $${1 \over 2}$$
C. $${1 \over 4}$$
D. $${1 \over 2{\sqrt 2 }}$$

**Answer:** D

<details><summary>Solution</summary>

$${\cos ^3}\left( {{\pi  \over 8}} \right)$$$${\cos}\left( {{3\pi  \over 8}} \right)$$+$${\sin ^3}\left( {{\pi  \over 8}} \right)$$$${\sin}\left( {{3\pi  \over 8}} \right)$$

= $${\cos ^3}\left( {{\pi  \over 8}} \right)\sin \left( {{\pi  \over 8}} \right) + {\sin ^3}\left( {{\pi  \over 8}} \right)\cos \left( {{\pi  \over 8}} \right)$$

= $$\sin \left( {{\pi  \over 8}} \right)\cos \left( {{\pi  \over 8}} \right)\left[ {{{\cos }^2}\left( {{\pi  \over 8}} \right) + {{\sin }^2}\left( {{\pi  \over 8}} \right)} \right]$$

= $$\sin \left( {{\pi  \over 8}} \right)\cos \left( {{\pi  \over 8}} \right)$$ $$ \times $$ 1

= $${1 \over 2} \times 2\sin \left( {{\pi  \over 8}} \right)\cos \left( {{\pi  \over 8}} \right)$$

= $${1 \over 2}\sin \left( {{\pi  \over 4}} \right)$$

= $${1 \over {2\sqrt 2 }}$$

</details>

---

### Q151. (JEE MAIN 2020 · medium)

If $${{\sqrt 2 \sin \alpha } \over {\sqrt {1 + \cos 2\alpha } }} = {1 \over 7}$$ and $$\sqrt {{{1 - \cos 2\beta } \over 2}}  = {1 \over {\sqrt {10} }}$$

$$\alpha ,\beta  \in \left( {0,{\pi  \over 2}} \right)$$ then tan($$\alpha $$ + 2$$\beta $$) is equal to
_____.


**Answer:** 1

<details><summary>Solution</summary>

$${{\sqrt 2 \sin \alpha } \over {\sqrt {1 + \cos 2\alpha } }} = {1 \over 7}$$

$$ \Rightarrow $$ $${{\sqrt 2 \sin \alpha } \over {\sqrt {2{{\cos }^2}\alpha } }}$$ = $${1 \over 7}$$

$$ \Rightarrow $$ $${{\sqrt 2 \sin \alpha } \over {\sqrt 2 \cos \alpha }}$$ = $${1 \over 7}$$

$$ \Rightarrow $$ tan$$\alpha $$ = $${1 \over 7}$$

Also given $$\sqrt {{{1 - \cos 2\beta } \over 2}}  = {1 \over {\sqrt {10} }}$$

$$ \Rightarrow $$ $${{\sqrt 2 \sin \beta } \over {\sqrt 2 }}$$ = $${1 \over {\sqrt {10} }}$$

$$ \Rightarrow $$ sin $$\beta $$ = $${1 \over {\sqrt {10} }}$$

$$ \therefore $$ tan $$\beta $$ = $${1 \over 3}$$

$$\tan 2\beta  = {{2\tan \beta } \over {1 - {{\tan }^2}\beta }}$$

= $${{2\left( {{1 \over 3}} \right)} \over {1 - {1 \over 9}}}$$ = $${3 \over 4}$$

$$ \therefore $$ tan($$\alpha $$ + 2$$\beta $$) = $${{\tan \alpha  + \tan 2\beta } \over {1 - \tan \alpha .\tan 2\beta }}$$

= $${{{1 \over 7} + {3 \over 4}} \over {1 - {1 \over 7}.{3 \over 4}}}$$

= $${{25} \over {25}}$$ = 1

</details>

---

### Q152. (JEE MAIN 2020 · medium)

A triangle ABC lying in the first quadrant has two vertices as A(1, 2) and B(3, 1). If $$\angle BAC = {90^o}$$ and area$$\left( {\Delta ABC} \right) = 5\sqrt 5 $$ s units, then the abscissa of the vertex C is :

A. $$1 + 2\sqrt 5 $$
B. $$ 2\sqrt 5  - 1$$
C. $$1 + \sqrt 5 $$
D. $$2 + \sqrt 5 $$

**Answer:** A

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1kk85tick/f6692a58-ef2e-4d20-95fe-8bfb35c822f9/2f605550-5c9f-11eb-bd36-23e46d599ae0/file-1kk85ticl-860w.jpeg)

Distance between A and B

$$ = \sqrt {{{(2)}^2} + {{( - 1)}^2}}  = \sqrt 5 $$

Area of triangle = $$5\sqrt 5 $$

$$ \Rightarrow {1 \over 2} \times \sqrt 5  \times x = 5\sqrt 5 $$

$$ \Rightarrow x = 10$$

Slope of AB, $${m_{AB}} = {{1 - 2} \over {3 - 1}} =  - {1 \over 2}$$

AC is perpendicular to AB.

$$ \therefore $$ $${m_{AB}}\,.\,{m_{AC}} =  - 1$$

$$ \Rightarrow {m_{AC}} = 2 = \tan \theta $$

So, $$\sin \theta  = {2 \over {\sqrt 5 }}$$, $$\cos \theta  = {1 \over {\sqrt 5 }}$$

$$ \therefore $$ $$a = {x_A} + r\cos \theta $$

$$ = 1 + 10 \times {1 \over {\sqrt 5 }}$$

$$ = 1 + 2\sqrt 5 $$

</details>

---

### Q153. (JEE MAIN 2020 · medium)

The angle of elevation of the summit of a
mountain from a point on the ground is 45°.
After climbing up one km towards the summit
at an inclination of 30° from the ground, the
angle of elevation of the summit is found to be
60°. Then the height (in km) of the summit from
the ground is :

A. $${1 \over {\sqrt 3  - 1}}$$
B. $${{\sqrt 3  + 1} \over {\sqrt 3  - 1}}$$
C. $${1 \over {\sqrt 3  + 1}}$$
D. $${{\sqrt 3  - 1} \over {\sqrt 3  + 1}}$$

**Answer:** A

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/jgy2xukg93t5kw/2bfe894c-d559-41b1-985d-3af26d3c9d67/3e634800-0df3-11eb-8293-3b6cc591631c/file-jgy2xukg93t5kx-311w.png)

In $$\Delta $$CDF

sin 30^{o} = $${z \over 1}$$

$$ \Rightarrow $$ z = $${1 \over 2}$$ km

cos 30^{o} = $${Y \over 1}$$

$$ \Rightarrow $$ Y = $${{\sqrt 3 } \over 2}$$ km

Now in $$\Delta $$ABC,

tan 45^{o} = $${h \over {X + Y}}$$

$$ \Rightarrow $$ h = X + Y

$$ \Rightarrow $$ X = h - $${{\sqrt 3 } \over 2}$$

Now in $$\Delta $$BDE

tan 60^{o} = $${{h - z} \over X}$$

$$ \Rightarrow $$ $${\sqrt 3 }$$X = h - $${1 \over 2}$$

$$ \Rightarrow $$ $$\sqrt 3 \left( {h - {{\sqrt 3 } \over 2}} \right)$$ = h - $${1 \over 2}$$

$$ \Rightarrow $$ h = $${1 \over {\sqrt 3  - 1}}$$ km

</details>

---

### Q154. (JEE MAIN 2020 · medium)

The angle of elevation of a cloud C from a point P, 200 m above a still lake is 30°. If the angle of depression of the image of C in the lake from the point P is 60°,then PC (in m) is equal to :

A. $$200\sqrt 3 $$
B. 400
C. 100
D. $$400\sqrt 3 $$

**Answer:** B

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/1kjef9qj6/34d084e7-6612-40f7-aad9-e7287c4fe43a/a152fe30-4c44-11eb-acd8-e1852d7bc9ac/file-1kjef9qj7-1400w.jpg)

Let PA = x

For $$\Delta $$APC

$$AC = {{PA} \over {\sqrt 3 }} = {x \over {\sqrt 3 }}$$

$$A{C^1} = AB + B{C^1}$$

$$A{C^1} = 200 + {x \over {\sqrt 3 }}$$

From $$\Delta {C^1}PA, $$

$$A{C^1} = \sqrt 3 PA$$

$$ \Rightarrow \left( {200 + {x \over {\sqrt 3 }}} \right) = \sqrt 3 x $$

$$\Rightarrow x = (200)(\sqrt 3 )$$

From $$\Delta APC, $$

sin 30^{o} = $${{{x \over {\sqrt 3 }}} \over {PC}}$$

$$ \Rightarrow $$ $$PC = {{2x} \over {\sqrt 3 }} $$

$$\Rightarrow PC = 400$$

</details>

---

### Q155. (JEE MAIN 2020 · medium)

Let AD and BC be two vertical poles 
at A and B respectively on a horizontal ground. 
If
AD = 8 m, BC = 11 m and AB = 10 m; then the distance
 (in meters) of a point M on AB from the point
A such
 that MD^{2} + MC^{2} is minimum is ______.


**Answer:** 5

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/jgy2xukgubsxz1/e565ab88-d57c-4faf-8aec-f3209bd34faf/f72eaad0-199e-11eb-8293-3b6cc591631c/file-jgy2xukgubsxz2-273w.png)

(MD)^{2}
 + (MC)^{2}
 = h^{2}
 + 64 + (h – 10)^{2}
 + 121

= 2h^{2}
 – 20h + 64 + 100 + 121

= 2(h^{2}
– 10h) + 285

= 2(h – 5)^{2}
 + 235

It is minimum if h = 5.

</details>

---

### Q156. (JEE MAIN 2020 · medium)

The angle of elevation of the top of a hill from a point on the horizontal plane passing through the
foot of the hill is found to be 45^{o}. After walking a distance of 80 meters towards the top, up a slope
inclined at an angle of 30^{o} to the horizontal plane, the angle of elevation of the top of the hill
becomes 75^{o}. Then the height of the hill (in meters) is ____________.


**Answer:** 80

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/jgy2xukguc8hi8/b1ec0b96-f0ff-4de1-abb7-b8c31433d891/a768b110-19a0-11eb-8293-3b6cc591631c/file-jgy2xukguc8hi9-468w.png)

sin 30^{o} = $${x \over {80}}$$ $$ \Rightarrow $$ x = 40

cos 30^{o} = $${y \over {80}}$$ $$ \Rightarrow $$ y = $$40\sqrt 3 $$

Now, In $$\Delta $$AEF

tan 75^{o} = $${{h - x} \over {h - y}}$$

$$ \Rightarrow $$ 2 + $$\sqrt 3 $$ = $${{h - 40} \over {h - 40\sqrt 3 }}$$

$$ \Rightarrow $$ $$\left( {2 + \sqrt 3 } \right)\left( {h - 40\sqrt 3 } \right)$$ = h - 40

$$ \Rightarrow $$ 2h - 80$${\sqrt 3 }$$ + $${\sqrt 3 }$$h - 120 = h - 40

$$ \Rightarrow $$ h + $${\sqrt 3 }$$h = 80 + 80$${\sqrt 3 }$$

$$ \Rightarrow $$ ($${\sqrt 3 }$$ + 1)h = 80($${\sqrt 3 }$$ + 1)

$$ \Rightarrow $$ h = 80 m

</details>

---

### Q157. (JEE ADVANCED 2020 · medium)

In a triangle PQR, let a = QR, b = RP, and c = PQ. If |a| = 3, |b| = 4 

and $${{a\,.(\,c - \,b)} \over {c\,.\,(a - \,b)}} = {{|a|} \over {|a| + |b|}}$$, then the value of |a $$ \times $$ b|^{2} is ......


**Answer:** 108

<details><summary>Solution</summary>

It is given that, in a $$\Delta $$PQR

PQ = c, QR = a and RP = b, so a + b + c = 0

$$ \therefore $$ |a|^{2} + a . b + a . c = 0 ....(i)

and a . b + |b|^{2} + c . b = 0 ....(ii)

and, also given that |a| = 3, |b| = 4

and $${{a\,.\,c - a\,.\,b} \over {c\,.\,a - c\,.\,b}} = {{|a|} \over {|a| + |b|}} = {3 \over 7}$$

$$ \Rightarrow 7[(a\,.\,c) - (a\,.\,b)] = 3[(c\,.\,a) - (c\,.\,b)]$$

from Eqs. (i) and (ii), on putting the values of a . c and c . b, we get,

$$ \Rightarrow 7[ - 9 - (a\,.\,b) - (a\,.\,b)] = 3[ - 9 - (a\,.\,b) + 16 + (a\,.\,b)]$$

$$ \Rightarrow 7[ - 9 - 2(a\,.\,b)] = 3 \times 7$$

$$ \Rightarrow a\,.\,b =  - 6$$

$$ \because $$ $$|a \times b{|^2} = {(|a||b|)^2} - {(a\,.\,b)^2}$$

= $$144 - 36 = 108$$

</details>

---

### Q158. (JEE ADVANCED 2020 · medium)

Let x, y and z be positive real numbers. Suppose x, y and z are the lengths of the sides of a triangle opposite to its angles X, Y, and Z, respectively. If

$$\tan {X \over 2} + \tan {Z \over 2} = {{2y} \over {x + y + z}}$$, then which of the following statements is/are TRUE?

A. 2Y = X + Z
B. Y = X + Z
C. $$\tan {X \over 2}$$ = $${x \over {y + z}}$$
D. x^{2} + z^{2} $$-$$ y^{2} = xz

**Answer:** B

<details><summary>Solution</summary>

For a $$\Delta $$XYZ, it is given that

$$\tan {X \over 2} + \tan {Z \over 2} = {{2y} \over {x + y + z}}$$

$$ \Rightarrow {\Delta  \over {s(s - x)}} + {\Delta  \over {s(s - z)}} = {y \over s}$$

$$ \Rightarrow \Delta {{(s - z + s - x)} \over {(s - x)(s - z)}} = y$$

$$ \Rightarrow \Delta  = (s - x)(s - z)$$

$$ \Rightarrow s(s - x)(s - y)(s - z) = {(s - x)^2}{(s - z)^2}$$

$$ \Rightarrow {s^2} - sy = {s^2} - (x + z)s + xz$$

$$ \Rightarrow s(x + z - y) = xz$$

$$ \Rightarrow {(x + z)^2} - {y^2} = 2xz$$

$$ \Rightarrow {x^2} + {z^2} = {y^2} \Rightarrow y = {\pi  \over 2}$$

$$ \because $$ $$X + Y + Z = \pi  \Rightarrow X + Z = {\pi  \over 2} = Y$$

$$ \Rightarrow X + Z = Y$$

$$ \because $$ $$\tan {X \over 2} = \sqrt {{{1 - \cos x} \over {1 + \cos x}}}  = \sqrt {{{1 - {z \over y}} \over {1 + {z \over y}}}} $$

 ![](https://imagex.cdn.examgoal.net/1ks8q3var/850a70cd-11b9-41d8-be18-5760fc9aa9e3/4115b830-fb50-11eb-b668-b59e7a36a3de/file-1ks8q3vas.jpeg) 

$$ = \sqrt {{{y - z} \over {y + z}}}  = {{\sqrt {{y^2} - {z^2}} } \over {y + z}}$$

$$\tan {X \over 2} = {x \over {y + z}}$$ {$$ \because $$ x^{2} + z^{2} = y^{2}}

</details>

---

### Q159. (JEE MAIN 2019 · easy)

The equation y = sinx sin (x + 2) – sin^{2}
 (x + 1) represents a straight line lying in :

A. first, second and fourth quadrants
B. first, third and fourth quadrants
C. second and third quadrants only
D. third and fourth quadrants only

**Answer:** D

<details><summary>Solution</summary>

y = sinx.sin(x+2) - sin^{2}(x+1)

$$ \Rightarrow {1 \over 2}\left\{ {2\sin \left( {x + 2} \right)\sin x - 2{{\sin }^2}(x + 1)} \right\}$$

$$ \Rightarrow {1 \over 2}\left\{ {\cos 2 - \cos (2x + 2) + cos(2x + 2) - 1} \right\} =  - {\sin ^2}1 < 0$$

Hence the line passes through III and IV quadrant

</details>

---

### Q160. (JEE MAIN 2019 · medium)

The value of sin 10º sin30º sin50º sin70º is :-

A. $${1 \over {36}}$$
B. $${1 \over {16}}$$
C. $${1 \over {32}}$$
D. $${1 \over {18}}$$

**Answer:** B

<details><summary>Solution</summary>

sin 10º sin30º sin50º sin70º

= sin30º sin50º sin 10º sin70º

= $${1 \over 2}$$ [ sin50º sin 10º sin70º ]

= $${1 \over 2}$$ [ sin(60º - 10º)  sin 10º sin(60º + 10º) ]

= $${1 \over 2}$$ [ $${1 \over 4}\sin $$3(10º) ]

= $${1 \over 2}$$ [ $${1 \over 4} \times {1 \over 2}$$]

= $${1 \over {16}}$$

**Note :**

 $$\sin \left( {60^\circ  - A} \right)\sin A\sin \left( {60^\circ  - A} \right) = {1 \over 4}\sin 3A$$

</details>

---

### Q161. (JEE MAIN 2019 · medium)

The value of cos^{2}10° – cos10°cos50° + cos^{2}50° is

A. $${3 \over 2} + \cos {20^o}$$
B. $${3 \over 4}$$
C. $${3 \over 2}(1 + \cos {20^o})$$
D. $${3 \over 2}$$

**Answer:** B

<details><summary>Solution</summary>

cos^{2}10° – cos10°cos50° + cos^{2}50°

= $${1 \over 2}$$[ 2cos^{2}10° – 2cos10°cos50° + 2cos^{2}50°]

= $${1 \over 2}$$[ 1 + cos20° - cos60° - cos40° + 1 + cos100°]

= $${1 \over 2}$$[ 2 - $${1 \over 2}$$ + cos20° + cos100° - cos40°]

= $${1 \over 2}$$[ $${3 \over 2}$$ + 2cos60°cos40° - cos40°]

= $${1 \over 2}$$[ $${3 \over 2}$$ + cos40° - cos40°]

= $${3 \over 4}$$

</details>

---

### Q162. (JEE MAIN 2019 · medium)

If cos($$\alpha $$ + $$\beta $$) = 3/5 ,sin ( $$\alpha $$ - $$\beta $$) = 5/13 and
0 < $$\alpha , \beta$$ < $$\pi \over 4$$, then tan(2$$\alpha $$) is equal to :

A. 21/16
B. 63/52
C. 33/52
D. 63/16

**Answer:** D

<details><summary>Solution</summary>

Given $$0 < \alpha  < {\pi  \over 4}$$

and $$0 < \beta  < {\pi  \over 4}$$

$$ \therefore $$ $$0 >  - \beta  >  - {\pi  \over 4}$$

$$ \therefore $$ $$0 < \alpha  + \beta  < {\pi  \over 2}$$

and $$ - {\pi  \over 4} < \alpha  - \beta  < {\pi  \over 4}$$

As cos($$\alpha $$ + $$\beta $$) = 3/5

so $${\tan \left( {\alpha  + \beta } \right) = {4 \over 3}}$$

As sin( $$\alpha $$ - $$\beta $$) = 5/13

so $${\tan \left( {\alpha  - \beta } \right) = {5 \over {12}}}$$

Now tan(2$$\alpha $$) = tan($$\alpha $$ + $$\beta $$ + $$\alpha $$ - $$\beta $$)

= $${{\tan \left( {\alpha  + \beta } \right) + \tan \left( {\alpha  - \beta } \right)} \over {1 - \tan \left( {\alpha  + \beta } \right)\tan \left( {\alpha  - \beta } \right)}}$$

= $${{{4 \over 3} + {5 \over {12}}} \over {1 - {4 \over 3} \times {5 \over {12}}}}$$ = $${{63} \over {16}}$$

</details>

---

### Q163. (JEE MAIN 2019 · medium)

The maximum value of  3cos$$\theta $$ + 5sin $$\left( {\theta  - {\pi  \over 6}} \right)$$ for any real value of $$\theta $$ is :

A. $$\sqrt {34} $$
B. $$\sqrt {31} $$
C. $$\sqrt {19} $$
D. $${{\sqrt {79} } \over 2}$$

**Answer:** C

<details><summary>Solution</summary>

y = 3cos$$\theta $$ + 5 $$\left( {\sin \theta {{\sqrt 3 } \over 2} - \cos \theta {1 \over 2}} \right)$$

$${{5\sqrt 3 } \over 2}$$ sin$$\theta $$ + $${1 \over 2}$$cos$$\theta $$

y_{max} = $$\sqrt {{{75} \over 4} + {1 \over 4}} $$ = $$\sqrt {19} $$

</details>

---

### Q164. (JEE MAIN 2019 · medium)

The value of $$\cos {\pi  \over {{2^2}}}.\cos {\pi  \over {{2^3}}}\,.....\cos {\pi  \over {{2^{10}}}}.\sin {\pi  \over {{2^{10}}}}$$ is -

A. $${1 \over {256}}$$
B. $${1 \over {2}}$$
C. $${1 \over {1024}}$$
D. $${1 \over {512}}$$

**Answer:** D

<details><summary>Solution</summary>

Given $$\cos {\pi  \over {{2^2}}}.\cos {\pi  \over {{2^3}}}\,.....\cos {\pi  \over {{2^{10}}}}.\sin {\pi  \over {{2^{10}}}}$$

Let $${\pi  \over {{2^{10}}}}\, = \,\theta $$

$$ \therefore $$ $${\pi  \over {{2^9}}}\, = \,2\theta $$

 $${\pi  \over {{2^8}}}\, = \,{2^2}\theta $$

 $${\pi  \over {{2^7}}}\, = \,{2^3}\theta $$

.

.

$${\pi  \over {{2^2}}}\, = \,{2^8}\theta $$

So given term becomes,

$$\cos {2^8}\theta .\cos {2^7}\theta .....\cos \theta $$$$.\sin {\pi  \over {{2^{10}}}}$$

= $$(\cos \theta .\cos 2\theta ......\cos {2^8}\theta )\sin {\pi  \over {{2^{10}}}}$$

= $${{\sin {2^9}\theta } \over {{2^9}\sin \theta }}.\sin {\pi  \over {{2^{10}}}}$$

= $${{\sin {2^9}\left( {{\pi  \over {{2^{10}}}}} \right)} \over {{2^9}\sin {\pi  \over {{2^{10}}}}}}.\sin {\pi  \over {{2^{10}}}}$$

= $${{\sin \left( {{\pi  \over 2}} \right)} \over {{2^9}}}$$

= $${1 \over {{2^9}}}$$ = $${1 \over {512}}$$

**Note :**

$$(\cos \theta .\cos 2\theta ......\cos {2^{n - 1}}\theta )$$ = $${{\sin {2^n}\theta } \over {{2^n}\sin \theta }}$$

</details>

---

### Q165. (JEE MAIN 2019 · medium)

For any  $$\theta  \in \left( {{\pi  \over 4},{\pi  \over 2}} \right)$$, the expression

 $$3{(\cos \theta  - \sin \theta )^4}$$$$ + 6{(\sin \theta  + \cos \theta )^2} + 4{\sin ^6}\theta $$ 

equals :

A. 13 – 4 cos^{2}$$\theta $$ + 6sin^{2}$$\theta $$cos^{2}$$\theta $$
B. 13 – 4 cos^{6}$$\theta $$
C. 13 – 4 cos^{2}$$\theta $$ + 6cos^{2}$$\theta $$
D. 13 – 4 cos^{4}$$\theta $$ + 2sin^{2}$$\theta $$cos^{2}$$\theta $$

**Answer:** B

<details><summary>Solution</summary>

Given, 

3(sin$$\theta $$ $$-$$ cos$$\theta $$)^{4} + 6(sin$$\theta $$ + cos$$\theta $$)^{2} + 4sin^{6}$$\theta $$

=  3[(sin$$\theta $$ $$-$$ cos$$\theta $$)^{2}]^{2} + 6 (sin^{2}$$\theta $$ + cos^{2}$$\theta $$ + 2sin$$\theta $$cos$$\theta $$) + 4sin^{6}$$\theta $$

=  3[sin^{2}$$\theta $$ + cos^{2}$$\theta $$ $$-$$2sin$$\theta $$cos$$\theta $$]^{2} + 6(1 + sin2$$\theta $$) + 4sin^{6}$$\theta $$

=  3(1 $$-$$ sin2$$\theta $$)^{2} + 6(1 + sin2$$\theta $$) + 4sin^{6}$$\theta $$

=  3 (1 $$-$$ 2 sin2$$\theta $$ + sin^{2}2$$\theta $$) + 6 + 6sin2$$\theta $$ + 4sin^{6}$$\theta $$

=  3 $$-$$ 6sin2$$\theta $$ + 3sin^{2}2$$\theta $$ + 6 + 6sin2$$\theta $$ + 4sin^{6}$$\theta $$

=  9 + 3sin^{2}2$$\theta $$ + 4 sin^{6}$$\theta $$

=  9 + 3(2sin$$\theta $$cos$$\theta $$)^{2} + 4(1 $$-$$ cos^{2}$$\theta $$)^{3}

= 9 + 12sin^{2}$$\theta $$ cos^{2}$$\theta $$ + 4 (1 $$-$$ cos^{6}$$\theta $$ $$-$$ 3cos^{2}$$\theta $$ + 3cos^{4}$$\theta $$)

=  13 + 12 (1 $$-$$ cos^{2}$$\theta $$ $$-$$ 4cos^{6}$$\theta $$ $$-$$ 12cos$$\theta $$ + 12 cos^{4}$$\theta $$

= 13 + 12 cos^{2}$$\theta $$ $$-$$ 12 cos^{4}$$\theta $$ $$-$$ 4cos^{6}$$\theta $$ $$-$$ 12 cos^{2}$$\theta $$ + 12 cos^{4}$$\theta $$

= 13 $$-$$ 4 cos^{6}$$\theta $$

</details>

---

### Q166. (JEE MAIN 2019 · hard)

If [x] denotes the greatest integer $$ \le $$ x, then the system of linear equations [sin $$\theta $$]x + [–cos$$\theta $$]y = 0, [cot$$\theta $$]x + y = 0

A. has a unique solution if $$\theta  \in \left( {{\pi  \over 2},{{2\pi } \over 3}} \right)$$
 and have infinitely many solutions if $$\theta  \in \left( {\pi ,{{7\pi } \over 6}} \right)$$
B. have infinitely many solutions if $$\theta  \in \left( {{\pi  \over 2},{{2\pi } \over 3}} \right)$$ and has a unique solution if $$\theta  \in \left( {\pi ,{{7\pi } \over 6}} \right)$$
C. have infinitely many solutions if $$\theta  \in \left( {{\pi  \over 2},{{2\pi } \over 3}} \right) \cup \left( {\pi ,{{7\pi } \over 6}} \right)$$
D. has a unique solution if $$\theta  \in \left( {{\pi  \over 2},{{2\pi } \over 3}} \right) \cup \left( {\pi ,{{7\pi } \over 6}} \right)$$

**Answer:** B

<details><summary>Solution</summary>

if $$\theta $$ $$ \in $$ $$\left( {{\pi  \over 2},{{2\pi } \over 3}} \right)$$ $$ \Rightarrow \cos \theta  \in \left( { - {1 \over 2},0} \right) \Rightarrow  - \cos \theta  \in \left( {0,{1 \over 2}} \right)$$

$$\sin \theta  \in \left( {{{\sqrt 3 } \over 2},1} \right)$$ and  $$\cot \theta  \in \left( { - {1 \over {\sqrt 3 }},0} \right)$$

If $$\theta  \in \left( {\pi ,{{7\pi } \over 6}} \right) \Rightarrow \cos \theta  \in \left( { - 1,{{ - \sqrt 3 } \over 2}} \right) \Rightarrow  - \cos \theta  \in \left( {{{\sqrt 3 } \over 2},1} \right)$$

$$\sin \theta  \in \left( { - {1 \over 2},0} \right)$$ and $$\cot \theta  \in \left( {\sqrt 3 ,\infty } \right)$$

Then in $$\theta $$ $$ \in $$ $$\left( {{\pi  \over 2},{{2\pi } \over 3}} \right)$$ $$ \Rightarrow $$ [sin$$\theta $$] = 0; [-cos$$\theta $$] = 0; [cot$$\theta $$] = -1;

Hence 0 = 0 and -x + y = 0 [have infinitely solutions]

and  in $$\theta  \in \left( {\pi ,{{7\pi } \over 6}} \right)$$ $$ \Rightarrow $$ [sin$$\theta $$] = -1; [-cos$$\theta $$] = 0; [cot$$\theta $$] = 1, 2. 3 ...........;

Then -x - 0.y = 0 $$ \Rightarrow $$ x = 0

$$[\cot \theta ]x + y = 0$$

$$ \Rightarrow $$ 1.x + y = 0 or 2x + y = 0 or .......
each of the line will cut x = 0 at exactly one point.

Hence unique solutions.

</details>

---

### Q167. (JEE MAIN 2019 · medium)

Let S be the set of all $$\alpha $$ $$ \in $$ R such that the equation, cos2x + $$\alpha $$sinx = 2$$\alpha $$– 7 has a solution. Then S is equal to :

A. [2, 6]
B. [3, 7]
C. [1, 4]
D. R

**Answer:** A

<details><summary>Solution</summary>

1 - 2sin^{2}x + $$\alpha $$ sin x = 2$$\alpha $$ - 7 

$$ \Rightarrow $$ 2sin^{2}x - $$\alpha $$ sin x + (2$$\alpha $$ - 8) = 0

$$\sin x = {{\alpha  \pm \sqrt {{\alpha ^2} - 8(2\alpha  - 8)} } \over 4}$$

$$ \Rightarrow {{\alpha  \pm \sqrt {{\alpha ^2} - 16\alpha  + 64} } \over 4} = {{\alpha  \pm (\alpha  - 8)} \over 4}$$

$${{\alpha  \pm (\alpha  - 8)} \over 4} \Rightarrow {{2\alpha  - 8} \over 4},2$$

$$ \Rightarrow {{\alpha  - 4} \over 2},2$$ (rejected)

To exists solutions

$$ - 1 \le {{\alpha  - 4} \over 2} \le 1 \Rightarrow  - 2 \le \alpha  - 4 \le 2 \Rightarrow 2 \le \alpha  \le 6$$

$$ \therefore $$ $$\alpha  \in \left[ {2,6} \right]$$

</details>

---

### Q168. (JEE MAIN 2019 · medium)

The number of solutions of the equation 

 1 + sin^{4}
 x = cos^{2}3x, $$x \in \left[ { - {{5\pi } \over 2},{{5\pi } \over 2}} \right]$$ is :

A. 5
B. 3
C. 7
D. 4

**Answer:** A

<details><summary>Solution</summary>

$$\mathop {\underline {1 + {{\sin }^4}x} }\limits_{ \ge 1}  = \mathop {\underline {{{\cos }^2}3x} }\limits_{ \le 1} $$

Now for equality to hold sin^{4}x = 0 & cos^{2}3x = 1

sin^{4} = 0 $$ \Rightarrow $$ x = -2$$\pi $$, - $$\pi $$, 0, $$\pi $$, 2$$\pi $$

All of which satisfy cos^{2}3x = 1 $$ \Rightarrow $$ 5 solutions

</details>

---

### Q169. (JEE MAIN 2019 · medium)

Let S = {$$\theta $$ $$ \in $$ [–2$$\pi $$, 2$$\pi $$] : 2cos^{2}$$\theta $$ + 3sin$$\theta $$ = 0}.
Then the sum of the elements of S is

A. $$\pi $$
B. 2$$\pi $$
C. $${{13\pi } \over 6}$$
D. $${{5\pi } \over 3}$$

**Answer:** B

<details><summary>Solution</summary>

2cos^{2}$$\theta $$ + 3sin$$\theta $$ = 0

$$ \Rightarrow $$ 2(1 - sin^{2}$$\theta $$) + 3sin$$\theta $$ = 0

$$ \Rightarrow $$ 2sin^{2}$$\theta $$ - 3sin$$\theta $$ - 2 = 0

$$ \Rightarrow $$ 2sin^{2}$$\theta $$ - 4sin$$\theta $$ + sin$$\theta $$  - 2 = 0

$$ \Rightarrow $$ (2sin$$\theta $$ + 1)(sin$$\theta $$ - 2) = 0

$$ \therefore $$ sin$$\theta $$ = 2 (Not possible)

sin$$\theta $$ = $$ - {1 \over 2}$$

$$ \therefore $$ $$\theta $$ = n$$\pi $$ + (-1)^{n}$$\left( { - {\pi  \over 6}} \right)$$

When n = 0, $$\theta $$ = $${ - {\pi  \over 6}}$$

When n = 1, $$\theta $$ = $${{7\pi } \over 6}$$

When n = -1, $$\theta $$ = $${-{5\pi } \over 6}$$

When n = 2, $$\theta $$ = $${{11\pi } \over 6}$$

$$ \therefore $$ Sum of all solutions in [–2$$\pi $$, 2$$\pi $$] is

= $$ - {\pi  \over 6} + {{7\pi } \over 6} - {{5\pi } \over 6} + {{11\pi } \over 6}$$ = 2$$\pi $$

</details>

---

### Q170. (JEE MAIN 2019 · medium)

The sum of all values of $$\theta $$ $$ \in $$$$\left( {0,{\pi  \over 2}} \right)$$ satisfying 
sin^{2} 2$$\theta $$ + cos^{4} 2$$\theta $$ = $${3 \over 4}$$ is -

A. $${{5\pi } \over 4}$$
B. $${\pi  \over 2}$$
C. $$\pi $$
D. $${{3\pi } \over 8}$$

**Answer:** B

<details><summary>Solution</summary>

sin^{2}2$$\theta $$ + cos^{4}2$$\theta $$ = $${3 \over 4}, $$$$\theta $$ $$ \in $$ $$\left( {0,{\pi  \over 2}} \right)$$

$$ \Rightarrow $$  1 $$-$$ cos^{2}2$$\theta $$ + cos^{4}2$$\theta $$ = $${3 \over 4}$$

$$ \Rightarrow $$  4cos2$$\theta $$ $$-$$ 4cos^{2}2$$\theta $$ + 1 = 0

$$ \Rightarrow $$  (2cos^{2}2$$\theta $$ $$-$$ 1)^{2} = 0

$$ \Rightarrow $$  cos^{2}2$$\theta $$ = $${1 \over 2}$$ = cos^{2}$${{\pi  \over 4}}$$

$$ \Rightarrow $$  2$$\theta $$ = n$$\pi $$ $$ \pm $$ $${\pi  \over 4}$$, n $$ \in $$ I

$$ \Rightarrow $$  $$\theta $$ = $${{n\pi } \over 2} \pm {\pi  \over 8}$$

$$ \Rightarrow $$  $$\theta $$ = $${\pi  \over 8},{\pi  \over 2} - {\pi  \over 8}$$

Sum of solutions $${\pi  \over 2}$$

</details>

---

### Q171. (JEE MAIN 2019 · medium)

If  0 $$ \le $$ x < $${\pi  \over 2}$$,  then the number of values of x for which sin x $$-$$ sin 2x + sin 3x = 0, is :

A. 3
B. 1
C. 4
D. 2

**Answer:** D

<details><summary>Solution</summary>

sin x $$-$$ sin 2x + sin 3x = 0        $$x \in \left[ {0,{\pi  \over 2}} \right)$$

$$ \Rightarrow $$  (sin3x + sinx) $$-$$ sin2x = 0

$$ \Rightarrow $$  2sin2x.cos2x $$-$$ sin2x = 0

$$ \Rightarrow $$  sin2x (2cosx $$-$$ 1) = 0

sin 2x = 0

x = 0

and cos x = $${1 \over 2}$$

and x = $${\pi  \over 3}$$

two solutions

</details>

---

### Q172. (JEE MAIN 2019 · easy)

A triangle has a vertex at (1, 2) and the mid points of the two sides through it are (–1, 1) and (2, 3). Then the centroid of this triangle is :

A. $$\left( {{1 \over 3},2} \right)$$
B. $$\left( {{1 \over 3},{5 \over 3}} \right)$$
C. $$\left( {1,{7 \over 3}} \right)$$
D. $$\left( {{1 \over 3},1} \right)$$

**Answer:** A

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/3rsa0w4kejxszoh5i/ab203697-8eb0-4683-870a-8fa439b401bb/a88dd760-a0ba-11e9-a4ff-cd603c22e5ad/file-3rsa0w4kejxszoh5j.jpg)

Centroid = $$\left( {{{1 + 3 - 3} \over 3},{{2 + 0 + 4} \over 3}} \right) = \left( {{1 \over 3},2} \right)$$

</details>

---

### Q173. (JEE MAIN 2019 · medium)

The angles A, B and C of a triangle ABC are in A.P. and a : b = 1 : $$\sqrt 3 $$. If c = 4 cm, then the area (in sq. cm)
of this triangle is :

A. 2$$\sqrt 3 $$
B. 4$$\sqrt 3 $$
C. $${4 \over {\sqrt 3 }}$$
D. $${2 \over {\sqrt 3 }}$$

**Answer:** A

<details><summary>Solution</summary>

From the question  2B = A + C & A + B + C = $$\pi $$

$$ \Rightarrow $$ 3B = $$\pi $$

$$ \Rightarrow $$ B = $${\pi  \over 3}$$

$$ \therefore A + C = {{2\pi } \over 3}\sigma $$

$${a \over b} = {1 \over {\sqrt 3 }}$$

$${{2R\sin A} \over {2R\sin B}} = {1 \over {\sqrt 3 }}$$

sin A = $${1 \over 2}$$

$$ \therefore $$ A = 30^{o}

$$ \therefore $$ a = 2, b = 2$$\sqrt 3$$, c = 4

$$\Delta  = {1 \over 2} \times 2\sqrt 3  \times 2 = 2\sqrt 3 $$

</details>

---

### Q174. (JEE MAIN 2019 · medium)

If the lengths of the sides of a triangle are in A.P.
and the greatest angle is double the smallest, then
a ratio of lengths of the sides of this triangle is :

A. 5 : 9 : 13
B. 5 : 6 : 7
C. 4 : 5 : 6
D. 3 : 4 : 5

**Answer:** C

<details><summary>Solution</summary>

Let smallest angle $$\angle A$$ = $$\theta $$

and largest angle $$\angle C$$ is double of $$\angle A$$.

$$ \therefore $$ $$\angle C$$ = 2$$\theta $$

$$ \therefore $$ $$\angle B$$ = $$\pi $$ - 3$$\theta $$

Let length of sides are

a, b, c

where a < b < c

As a, b, c are in A.P then

 2b = a + c

From sin rule we can say,

2 sin B = sin A + sin C

$$ \Rightarrow $$ 2 sin ($$\pi $$ – 3$$\theta $$) = sin $$\theta $$ + sin 2$$\theta $$

$$ \Rightarrow $$ 2 sin (3$$\theta $$) = sin $$\theta $$ + sin 2$$\theta $$

$$ \Rightarrow $$ 2(3sin $$\theta $$ - 4sin^{3} $$\theta $$) = sin$$\theta $$ + 2sin $$\theta $$ cos $$\theta $$

$$ \Rightarrow $$ 2(3 - 4sin^{2} $$\theta $$) = 1 + 2cos $$\theta $$

$$ \Rightarrow $$ 2(3 - 4 + 4cos^{2} $$\theta $$) = 1 + 2cos $$\theta $$

$$ \Rightarrow $$ 2(4cos^{2} $$\theta $$ - 1) = 1 + 2cos $$\theta $$

$$ \Rightarrow $$ 8 cos^{2} $$\theta $$ – 2 cos $$\theta $$ – 3 = 0

$$ \Rightarrow $$ 8 cos^{2} $$\theta $$ – 6 cos $$\theta $$ + 4 cos $$\theta $$ – 3 = 0

$$ \Rightarrow $$ (2 cos $$\theta $$ + 1) ( 4 cos $$\theta $$ - 3) = 0

$$ \Rightarrow $$ cos $$\theta $$ = $${3 \over 4}$$ or cos $$\theta $$ = $$-{1 \over 2}$$

But cos $$\theta $$ = $$-{1 \over 2}$$ is not possible as $$\angle C$$ is acute angle.

Now we have to find,

a : b : c

$$ \Rightarrow $$ sin A : sin B : sin C [ from sin rule]

$$ \Rightarrow $$ sin $$\theta $$ : sin ($$\pi $$ - 3$$\theta $$)  : sin 2$$\theta $$

$$ \Rightarrow $$ sin $$\theta $$ : sin 3$$\theta $$  : sin 2$$\theta $$

$$ \Rightarrow $$ sin $$\theta $$ : (3sin $$\theta $$ - 4sin^{3} $$\theta $$)  : 2sin $$\theta $$ cos $$\theta $$

$$ \Rightarrow $$ 1 : (3 - 4sin^{2} $$\theta $$)  : 2 cos $$\theta $$

$$ \Rightarrow $$ 1 : (3 - 4 + 4cos^{2} $$\theta $$)  : 2 cos $$\theta $$

$$ \Rightarrow $$ 1 : (4cos^{2} $$\theta $$ - 1)  : 2 cos $$\theta $$

$$ \Rightarrow $$ 1 : (4$${\left( {{3 \over 4}} \right)^2}$$ - 1)  : 2 $$ \times $$ $${{3 \over 4}}$$

$$ \Rightarrow $$ 1 : $${5 \over 4}$$  : $${{3 \over 2}}$$

$$ \Rightarrow $$ 4 : 5  : 6

</details>

---

### Q175. (JEE MAIN 2019 · medium)

Given $${{b + c} \over {11}} = {{c + a} \over {12}} = {{a + b} \over {13}}$$ for a $$\Delta $$ABC with usual notation. 

If   $${{\cos A} \over \alpha } = {{\cos B} \over \beta } = {{\cos C} \over \gamma },$$ then the ordered triad ($$\alpha $$, $$\beta $$, $$\gamma $$) has a value :

A. (19, 7, 25)
B. (7, 19, 25)
C. (5, 12, 13)
D. (3, 4, 5)

**Answer:** B

<details><summary>Solution</summary>

b + c = 11$$\lambda $$, c + a = 12$$\lambda $$,  a + b = 13$$\lambda $$

$$ \Rightarrow $$  a = 7$$\lambda $$, b = 6$$\lambda $$, c = 5$$\lambda $$

(using cosine formula)

cosA = $${1 \over 5},$$ cosB = $${19 \over 35},$$  cosC = $${5 \over 7},$$ 

$$\alpha $$ : $$\beta $$ : $$\gamma $$ $$ \Rightarrow $$  7 : 19 : 25

</details>

---

### Q176. (JEE MAIN 2019 · medium)

In a triangle, the sum of lengths of two sides is x and the product of the lengths of the same two sides is y. If x^{2} – c^{2} = y, where c is the length of the third side of the triangle, then the circumradius of the triangle is :

A. $${y \over {\sqrt 3 }}$$
B. $${c \over 3}$$
C. $${c \over {\sqrt 3 }}$$
D. $${3 \over 2}$$y

**Answer:** C

<details><summary>Solution</summary>

Given a + b = x   and    ab = y

If  x^{2} $$-$$ c^{2} = y $$ \Rightarrow $$ (a + b)^{2} $$-$$ c^{2} = ab

$$ \Rightarrow $$  a^{2} + b^{2} $$-$$ c^{2} = $$-$$ ab

$$ \Rightarrow $$   $${{{a^2} + {b^2} - {c^2}} \over {2ab}} =  - {1 \over 2}$$

$$ \Rightarrow \cos C =  - {1 \over 2}$$

$$ \Rightarrow \angle C = {{2\pi } \over 3}$$

$$R = {c \over {2\sin C}} = {c \over {\sqrt 3 }}$$

</details>

---

### Q177. (JEE MAIN 2019 · medium)

With the usual notation, in $$\Delta $$ABC, if  $$\angle A + \angle B$$ = 120^{o},  a = $$\sqrt 3 $$ $$+$$ 1, b = $$\sqrt 3 $$ $$-$$ 1 then the ratio  $$\angle A:\angle B,$$ is :

A. 9 : 7
B. 7 : 1
C. 5 : 3
D. 3 : 1

**Answer:** B

<details><summary>Solution</summary>

A + B = 120^{o}

![](https://imagex.cdn.examgoal.net/KLw26DxQYJOyZ8BJd/DAn1UjQwUmqn6T7zA4XNuqc5awCde/rBfIXpvbahrX9SA45ln15c/image.png)

$$\tan {{A - B} \over 2} = {{a - b} \over {a + b}}\cot \left( {{c \over 2}} \right)$$

$$ = {{\sqrt 3  + 1 - \sqrt 3  + 1} \over {2\left( {\sqrt 3 } \right)}}\cot \left( {{{30}^o}} \right) = {1 \over {\sqrt 3 }}.\sqrt 3  = 1$$

$${{A - B} \over 2} = {45^o}$$

$$ \Rightarrow A - B = {90^o}$$

$$ \ A + B = {120^o}$$

$$2A = {210^o}$$

$$A = {105^o}$$

$$B = {15^o}$$

$$ \therefore $$ $$\angle A:\angle B,$$ = 7 : 1

</details>

---

### Q178. (JEE MAIN 2019 · medium)

The angle of elevation of the top of a vertical tower standing on a horizontal plane is observed to be 45^{o} from
a point A on the plane. Let B be the point 30 m vertically above the point A. If the angle of elevation of the
top of the tower from B be 30^{o}, then the distance (in m) of the foot of the tower from the point A is :

A. $$15\left( {1 + \sqrt 3 } \right)$$
B. $$15\left( {3 - \sqrt 3 } \right)$$
C. $$15\left( {3 + \sqrt 3 } \right)$$
D. $$15\left( {5 - \sqrt 3 } \right)$$

**Answer:** C

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/3rsa0w4kejxt0tsfb/87a2714c-4739-46dd-a408-ece4ff55e340/256fc370-a0bf-11e9-a4ff-cd603c22e5ad/file-3rsa0w4kejxt0tsfc.jpg)
$${x \over d} = \tan {30^o} \Rightarrow {x \over d} = {1 \over {\sqrt 3 }} \Rightarrow d = \sqrt 3 x$$

and $${{x + 30} \over d} = \tan {45^o}$$ $$ \Rightarrow $$ d = x + 30

$$d = {d \over {\sqrt 3 }} + 30 \Rightarrow \left( {1 - {1 \over {\sqrt 3 }}} \right)d = 30$$

$$ \Rightarrow d = {{30\sqrt 3 } \over {\sqrt 3  - 1}} \Rightarrow d = {{30\sqrt 3 (\sqrt 3  + 1)} \over 2} = 15\sqrt 3 (\sqrt 3  + 1)$$

$$ \Rightarrow $$ d = 15 ( 3 + $$\sqrt 3 $$)

</details>

---

### Q179. (JEE MAIN 2019 · medium)

ABC is a triangular park with AB = AC = 100 metres. A vertical tower is situated at the mid-point of BC. If
the angles of elevation of the top of the tower at A and B are cot^{–1}
 (3$$\sqrt 2 $$ ) and cosec^{–1}
(2$$\sqrt 2 $$ ) respectively,
then the height of the tower (in metres) is :

A. $${{100} \over {3\sqrt 3 }}$$
B. 25
C. 20
D. 10$$\sqrt 5 $$

**Answer:** C

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/jf76dm0jz7b8vwk/ac8e6046-f218-4431-a0cb-d81e8bb9389a/15060440-bc67-11e9-98a9-d9fba6ebbc7e/file-jf76dm0jz7b8vwl-680w.jpg)
$$\Delta $$APM

$${h \over {AM}} = {1 \over {3\sqrt 2 }}$$

$$\Delta $$BPM

$${h \over {BM}} = {1 \over {\sqrt 7 }}$$

$$\Delta $$ABM

AM^{2} + MB^{2} = (100)^{2}

'
$$ \Rightarrow $$ 18h^{2} + 7h^{2} = 100 × 100

$$ \Rightarrow $$ h^{2} = 4 × 100

$$ \Rightarrow $$ h = 20

</details>

---

### Q180. (JEE MAIN 2019 · easy)

Two poles standing on a horizontal ground are of
heights 5m and 10 m respectively. The line joining
their tops makes an angle of 15º with ground. Then
the distance (in m) between the poles, is :-

A. $$5\left( {2 + \sqrt 3 } \right)$$
B. $${5 \over 2}\left( {2 + \sqrt 3 } \right)$$
C. $$10\left( {\sqrt3  - 1 } \right)$$
D. $$5\left( {\sqrt3 + 1 } \right)$$

**Answer:** A

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/jf76dm0jz80nnlz/d4d545c9-5cf7-4c75-a324-d9ed69fbf249/73fb8570-bcca-11e9-98a9-d9fba6ebbc7e/file-jf76dm0jz80nnm0-320w.jpg)

$$\tan {15^o} = {5 \over d} \Rightarrow d = {5 \over {\tan {{15}^o}}}$$

$$ \Rightarrow {{5\left( {\sqrt 3  + 1} \right)} \over {\sqrt 3  - 1}} \Rightarrow {{5\left( {4 + 2\sqrt 3 } \right)} \over 2}$$

$$ = 5\left( {2 + \sqrt 3 } \right)$$

</details>

---

### Q181. (JEE MAIN 2019 · medium)

Two vertical poles of heights, 20 m and 80 m stand
a part on a horizontal plane. The height (in meters)
of the point of intersection of the lines joining the
top of each pole to the foot of the other, from this
horizontal plane is :

A. 12
B. 16
C. 15
D. 18

**Answer:** B

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/7km5fk0y260u2/ffc8b7cb-6255-4e62-b36d-9467eca6c2a4/f427d1a0-dee8-11e9-acf6-6d09a288f7f2/file-7km5fk0y260u3-500w.jpg)

From triangle BCD,

tan $$\alpha $$ = $${{80} \over x}$$

and from triangle BFE,

tan $$\alpha $$ = $${{h} \over y}$$

$$ \therefore $$ $${{80} \over x}$$ = $${{h} \over y}$$

$$ \Rightarrow $$ $$y = {{hx} \over {80}}$$ ........ (1)

From triangle ABC,

tan $$\beta $$ = $${{20} \over x}$$

and from triangle EFC,

tan $$\beta $$ = $${{h} \over {x-y}}$$

$$ \therefore $$ $${{20} \over x}$$ = $${{h} \over {x-y}}$$

$$ \Rightarrow $$ $$x-y = {{hx} \over {20}}$$ ........ (2)

By adding equation (1) and (2) we get,

x = $${{hx} \over {80}}$$ + $${{hx} \over {20}}$$

$$ \Rightarrow $$ 1 = $${{h} \over {80}}$$ + $${{h} \over {20}}$$

$$ \Rightarrow $$ h = 16 m

$$ \therefore $$ Height of intersection point is 16 m

</details>

---

### Q182. (JEE MAIN 2019 · easy)

If the angle of elevation of a cloud from a point P which is 25 m above a lake be 30^{o} and the angle of depression of reflection of the cloud in the lake from P be 60^{o}, then the height of the cloud (in meters) from
the surface of the lake is :

A. 45
B. 42
C. 50
D. 60

**Answer:** C

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/F3MmAq1tgBwe4nfxE/Ar9dHvYNW5eARhnBeOABx8RDEZlyU/VzB2MOfll4eLPE7K01OFl3/image.png)

tan 30^{o}  = $${x \over y} \Rightarrow y = \sqrt 3 x\,\,\,\,....(i)$$

tan 60^{o} = $${{25 + x + 25} \over y}$$

$$ \Rightarrow \,\,\sqrt 3 y = 50 + x$$

$$ \Rightarrow $$  $$3x = 50 + x$$

$$ \Rightarrow $$   x = 25 m

$$ \therefore $$   Height of cloud from surface 

= 25 + 25 = 50m

</details>

---

### Q183. (JEE MAIN 2019 · medium)

Consider a triangular plot ABC with sides AB = 7m, BC = 5m and CA = 6m. A vertical lamp-post at the mid point D of AC subtends an angle 30^{o} at B. The height (in m) of the lamp-post is -

A. $$2\sqrt {21} $$
B. $${3 \over 2}\sqrt {21} $$
C. $$7\sqrt {3} $$
D. $${2 \over 3}\sqrt {21} $$

**Answer:** D

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/HOja6d0Pln7qn9ZfX/cAqmPZSGya7GyZdtK7vPayChMaW2L/i3AouafbLWVhVbMPrgRS7q/image.png)

BD = hcot30^{o} = h$$\sqrt 3 $$

So, 7^{2} + 5^{2} = 2(h$$\sqrt 3 $$)^{2} + 3^{2})

$$ \Rightarrow $$  37 = 3h^{2} + 9

$$ \Rightarrow $$  3h^{2} = 28

$$ \Rightarrow $$  h = $$\sqrt {{{28} \over 3}}  = {2 \over 3}\sqrt {21} $$

</details>

---

### Q184. (JEE ADVANCED 2019 · hard)

Let f(x) = sin($$\pi $$ cos x) and g(x) = cos(2$$\pi $$ sin x) be two functions defined for x > 0. Define the following sets whose elements are written in the increasing order:

X = {x : f(x) = 0}, Y = {x : f'(x) = 0}

Z = {x : g(x) = 0}, W = {x : g'(x) = 0}

List - I contains the sets X, Y, Z and W. List - II contains some information regarding these sets.

![](https://app-content.cdn.examgoal.net/image/1kwzfqd3d/806eedaa-5b45-4254-b67b-dd605978aa3e/b542b480-5931-11ec-8549-cdf1b14d394a/file-1kwzfqd3e.png)

Which of the following is the only CORRECT combination?

A. (IV), (P), (R), (S)
B. (III), (P), (Q), (U)
C. (III), (R), (U)
D. (IV), (Q), (T)

**Answer:** A

<details><summary>Solution</summary>

For Z = {x : g(x) = 0}, x > 0

$$ \because $$ g(x) = cos(2$$\pi $$ sin x) = 0

$$ \Rightarrow $$ $$2\pi \sin x = (2n + 1){\pi  \over 2},\,n \in $$ Integer

$$ \Rightarrow $$ $$\sin x =  - {3 \over 4}, - {1 \over 4},{1 \over 4},{3 \over 4}$$ [$$ \because $$ sin x $$ \in $$ [$$-$$1, 1]]

here values of sin x, $$ - {3 \over 4}, - {1 \over 4},{1 \over 4},{3 \over 4}$$ are in an A.P. but corresponding values of x are not in an AP so, (iii) $$ \to $$ R.

For W = {x : g'(x) = 0}, x > 0

So, g'(x) = $$-$$2 $$\pi $$ cos x sin(2$$\pi $$ sin x) = 0

$$ \Rightarrow $$ either cos x = 0 or sin(2$$\pi $$ sin x) = 0

$$ \Rightarrow $$ either $$x = (2n + 1){\pi  \over 2}$$ or 2$$\pi $$ sin x = n$$\pi $$, n$$ \in $$ Integers.

$$ \because $$ $$2\pi \sin x = nx$$

$$ \Rightarrow $$ $$\sin x = {n \over 2} =  - 1, - {1 \over 2},0,{1 \over 2},1$$ {$$ \because $$ sin x $$ \in $$[$$-$$1, 1)}

$$ \because $$ $$x = n\pi ,\,(2n + 1){\pi  \over 2}$$ or $$x = n\pi  + {( - 1)^n}\left( { \pm {\pi  \over 6}} \right)$$

$$ \Rightarrow $$ (iv) $$ \to $$ P, R, S

Hence, option (a) is correct.

</details>

---

### Q185. (JEE ADVANCED 2019 · hard)

Let f(x) = sin($$\pi $$ cos x) and g(x) = cos(2$$\pi $$ sin x) be two functions defined for x > 0. Define the following sets whose elements are written in the increasing order :

X = {x : f(x) = 0}, Y = {x : f'(x) = 0}

Z = {x : g(x) = 0}, W = {x : g'(x) = 0}

List - I contains the sets X, Y, Z and W. List - II contains some information regarding these sets.

![](https://app-content.cdn.examgoal.net/image/1kwzfqd3d/806eedaa-5b45-4254-b67b-dd605978aa3e/b542b480-5931-11ec-8549-cdf1b14d394a/file-1kwzfqd3e.png)

Which of the following combinations is correct?

A. (II), (Q), (T)
B. (II), (R), (S)
C. (I), (P), (R)
D. (I), (Q), (U)

**Answer:** A

<details><summary>Solution</summary>

For, X = {x : f(x) = 0}, x > 0

Now, f(x) = 0

$$ \Rightarrow $$ sin($$\pi $$ cos x) = 0, x > 0

$$ \Rightarrow $$ $$\pi $$ cos x = n$$\pi $$, n $$ \in $$ Integer.

$$ \Rightarrow $$ cos x = n

$$ \Rightarrow $$ cos x = $$-$$1, 0, 1

{$$ \because $$ cos x $$ \in $$[$$-$$1, 1]}

When
cos x = ± 1$$ \Rightarrow $$ x = n$$\pi $$

When
cos x = 0 $$ \Rightarrow $$ x = (2n + 1)$${{\pi  \over 2}}$$

Hence, (i) $$ \to $$ (P), (Q)

For, Y = {x : f'(x) = 0}, x > 0

Now, f'(x) = 0

$$ \Rightarrow $$ $$-$$$$\pi $$ sin x cos($$\pi $$ cos x) = 0

$$ \Rightarrow $$ either sin x = 0 $$ \Rightarrow $$ x = n$$\pi $$, n is an integer,

or cos($$\pi $$ cos x) = 0

$$ \Rightarrow $$ $$\pi $$ cos x = (2n + 1)$${{\pi  \over 2}}$$, n is an integer

$$ \Rightarrow $$ cos x = $${{{2n + 1} \over 2}}$$

$$ \Rightarrow $$ $$\cos x =  \pm {1 \over 2}$$ {$$ \because $$ cos x $$ \in $$[$$-$$1, 1]}

$$ \Rightarrow $$ x = $$2n\pi  \pm {\pi  \over 3}$$ or $$2n\pi  \pm {{2\pi } \over 3}$$, n is an integer.

So, (ii) $$ \to $$ (Q), (T)

Hence, option (a) is correct.

</details>

---

### Q186. (JEE ADVANCED 2019 · hard)

For non-negative integers n, let

$$f(n) = {{\sum\limits_{k = 0}^n {\sin \left( {{{k + 1} \over {n + 2}}\pi } \right)} \sin \left( {{{k + 2} \over {n + 2}}\pi } \right)} \over {\sum\limits_{k = 0}^n {{{\sin }^2}\left( {{{k + 1} \over {n + 2}}\pi } \right)} }}$$

Assuming cos^{$$-1$$} x takes values in [0, $$\pi $$], which of the following options is/are correct?

A. If $$\alpha $$ = tan(cos^{$$-$$1} f(6)), then $$\alpha $$^{2} + 2$$\alpha $$ $$-$$1 = 0
B. $$f(4) = {{\sqrt 3 } \over 2}$$
C. sin(7 cos^{$$-$$1} f(5)) = 0
D. $$\mathop {\lim }\limits_{n \to \infty } \,f(n) = {1 \over 2}$$

**Answer:** A

<details><summary>Solution</summary>

It is given, that for non-negative integers 'n',

$$f(n) = {{\sum\limits_{k = 0}^n {\sin \left( {{{k + 1} \over {n + 2}}\pi } \right)} \sin \left( {{{k + 2} \over {n + 2}}\pi } \right)} \over {\sum\limits_{k = 0}^n {{{\sin }^2}\left( {{{k + 1} \over {n + 2}}\pi } \right)} }} $$

$$= {{\sum\limits_{k = 0}^n {\left( {\cos {\pi  \over {n + 2}} - \cos \left( {{{2k + 3} \over {n + 2}}\pi } \right)} \right)} } \over {\sum\limits_{k = 0}^n {\left( {1 - \cos \left( {{{2k + 2} \over {n + 2}}\pi } \right)} \right)} }}$$

[$$ \because $$ $$2\sin A\sin B = \cos (A - B) - \cos (A + B)\,and\,2si{n^2}A = 1 - \cos 2A$$]

$$={{\left( {\cos \left( {{\pi  \over {n + 2}}} \right)} \right)\sum\limits_{k = 0}^n {1 - \left\{ {\cos {{3\pi } \over {n + 2}} + \cos {{5\pi } \over {n + 2}} + \cos {{7\pi } \over {n + 2}} + ... + \cos \left( {{{2n + 3} \over {n + 2}}\pi } \right)} \right\}} } \over {\sum\limits_{k = 0}^n {1 - \left\{ {\cos {{2\pi } \over {n + 2}} + \cos {{4\pi } \over {n + 2}} + \cos {{6\pi } \over {n + 2}} + ... + \cos \left( {{{2n + 2} \over {n + 2}}\pi } \right)} \right\}} }}$$

$$={{(n + 1)\cos \left( {{\pi  \over {n + 2}}} \right) - {{\sin \left( {{{n\pi } \over {n + 2}}} \right)} \over {\sin \left( {{\pi  \over {n + 2}}} \right)}}\cos \left( {{{n + 3} \over {n + 2}}\pi } \right)} \over {(n + 1) - {{\sin \left( {{{n\pi } \over {n + 2}}} \right)} \over {\sin \left( {{\pi  \over {n + 2}}} \right)}}\cos \left( {{{n + 3} \over {n + 2}}\pi } \right)}}$$

[$$ \because $$ $$\cos (\alpha ) + \cos (\alpha  + \beta ) + cos(\alpha  + 2\beta ) + ... + cos(\alpha  + (n - 1)\beta ) = {{\sin \left( {{{n\beta } \over 2}} \right)} \over {\sin \left( {{\beta  \over 2}} \right)}}\cos \left. {\left( {{{2\alpha  + (n - 1)\beta } \over 2}} \right)} \right]$$

$$ = {{(n + 1)\cos \left( {{\pi  \over {n + 2}}} \right) - {{\sin \left( {\pi  - {\pi  \over {n + 2}}} \right)} \over {\sin \left( {{\pi  \over {n + 2}}} \right)}}\cos \left( {\pi  + {\pi  \over {n + 2}}} \right)} \over {(n + 1) - {{\sin \left( {\pi  - {\pi  \over {n + 2}}} \right)} \over {\sin \left( {{\pi  \over {n + 2}}} \right)}}\cos (\pi )}}$$

$$ = {{(n + 1)\cos \left( {{\pi  \over {n + 2}}} \right) + {{\sin \left( {{\pi  \over {n + 2}}} \right)} \over {\sin \left( {{\pi  \over {n + 2}}} \right)}}\cos \left( {{\pi  \over {n + 2}}} \right)} \over {(n + 1) + {{\sin \left( {{\pi  \over {n + 2}}} \right)} \over {\sin \left( {{\pi  \over {n + 2}}} \right)}}}}$$

$$ = {{(n + 2)\cos \left( {{\pi  \over {n + 2}}} \right)} \over {(n + 2)}} = \cos \left( {{\pi  \over {n + 2}}} \right)$$

$$ \Rightarrow f(n) = \cos \left( {{\pi  \over {n + 2}}} \right)$$

Now, $$f(6) = \cos \left( {{\pi  \over 8}} \right)$$

$$ \because $$ $$\alpha  = \tan ({\cos ^{ - 1}}f((6))) = \tan \left( {{\pi  \over 8}} \right)$$

$$\left\{ \matrix{
  {\cos ^{ - 1}}\cos x = x \hfill \cr 
  if\,x \in \left( {0,\,{\pi  \over 2}} \right) \hfill \cr}  \right\}$$

$$ = \sqrt 2  - 1$$

$$ \Rightarrow (\alpha  + 1) = \sqrt 2  \Rightarrow {(\alpha  + 1)^2} = 2 \Rightarrow {\alpha ^2} + 2\alpha  + 1 = 2$$

$$ \Rightarrow {\alpha ^2} + 2\alpha  - 1 = 0$$

Now, $$f(4) = \cos \left( {{\pi  \over {4 + 2}}} \right) = \cos \left( {{\pi  \over 6}} \right) = {{\sqrt 3 } \over 2}$$,

Now, $$\sin (7{\cos ^{ - 1}}f(5)) = \sin \left( {7{{\cos }^{ - 1}}\left( {\cos \left( {{\pi  \over {5 + 2}}} \right)} \right)} \right) = \sin \left( {7\left( {{\pi  \over 7}} \right)} \right) = \sin \pi  = 0$$

and Now, $$\mathop {\lim }\limits_{n \to \infty } f(x) = \mathop {\lim }\limits_{n \to \infty } \cos {\pi  \over {n + 2}} = \cos 0 = 1$$

Hence, options (a), (b) and (c) are correct.

</details>

---

### Q187. (JEE ADVANCED 2019 · hard)

In a non-right-angled triangle $$\Delta $$PQR, let p, q, r denote the lengths of the sides opposite to the angles At P, Q, R respectively. The median from R meets the side PQ at S, the perpendicular from P meets the side QR at E, and RS and PE intersect at O. If p = $${\sqrt 3 }$$, q = 1, and the radius of the circumcircle of the $$\Delta $$PQR equals 1, then which of the following options is/are correct?

A. Length of OE = $${1 \over 6}$$
B. Length of RS = $${{\sqrt 7 } \over 2}$$
C. Area of $$\Delta $$SOE = $${{\sqrt 3 } \over {12}}$$
D. Radius of incircle of $$\Delta $$PQR = $${{\sqrt 3 } \over {2}}$$($${2 - \sqrt 3 }$$)

**Answer:** A

<details><summary>Solution</summary>

Let a non-right angled $$\Delta $$PQR.

Now, by sine rule

 ![](https://imagex.cdn.examgoal.net/1kswgeaex/4b2d4647-88f5-4d30-89f6-8b05bb0a8625/1725b290-085d-11ec-b113-c51967274113/file-1kswgeaey.jpeg) 

$${P \over {\sin P}} = {q \over {\sin Q}} = {r \over {\sin R}} = 2 \times $$ circumradius

$$ \Rightarrow {{\sqrt 3 } \over {\sin P}} = {1 \over {\sin Q}} = {r \over {\sin R}} = 2 \times 1$$

[circumradius = 1 unit]

$$ \Rightarrow $$ $${\sin P}$$ = $${{\sqrt 3 } \over 2}$$ and sinQ = $${1 \over 2}$$

$$ \Rightarrow P = 120^\circ $$ and $$ \Rightarrow Q = 30^\circ $$

($$ \because $$ $$\Delta $$PQR is non-right angled triangle)

So, R = 30$$^\circ $$

$$ \Rightarrow $$ r = 1, so $$\Delta $$PQR is an isosceles triangle. And, since RS and PE are the median of $$\Delta $$PQR, so 'O' is centroid of the $$\Delta $$PQR.

Now, 

Option (a),

From Apollonius theorem,

$$2(P{E^2} + Q{E^2}) = P{Q^2} + P{R^2}$$

$$ \Rightarrow 2\left( {P{E^2} + {3 \over 4}} \right) = 1 + 1$$

$$ \Rightarrow P{E^2} = 1 - {3 \over 4} \Rightarrow P{E^2} = {1 \over 4}$$

$$ \Rightarrow PE = {1 \over 2}$$ units

and $$OE = {1 \over 3}PE = {1 \over 6}$$ units

[$$ \because $$ O divides PE is 2 : 1]

Option (b),

Again from Apollonius theorem,

2 (PS^{2} + RS^{2}) = PR^{2} + QR^{2}

$$ \Rightarrow 2\left( {{1 \over 4} + R{S^2}} \right) = 1 + 3$$

$$ \Rightarrow R{S^2} = 2 - {1 \over 4} \Rightarrow R{S^2} = {7 \over 4}$$

$$ \Rightarrow RS = {{\sqrt 7 } \over 2}$$ units

Option (c),

Area of $$\Delta $$SOE = $${1 \over 2}(OE)\,(ST)$$

= $${1 \over 2} \times {1 \over 6}[(PS)sin60^\circ ]$$

= $${1 \over {12}} \times {1 \over 2} \times {{\sqrt 3 } \over 2}$$

= $${{\sqrt 3 } \over {48}}$$ square units

Option (d),

$$ \because $$ Inradius of

$$\Delta PQR = {\Delta  \over s} = {{{1 \over 2}pq\sin R} \over {{1 \over 2}(p + q + r)}} = {{{1 \over 2}(\sqrt 2 )(1){1 \over 2}} \over {{1 \over 2}(\sqrt 3  + 1 + 1)}}$$

$$ = {{\sqrt 3 } \over 2}(2 - \sqrt 3 )$$ units

Hence, options (a), (b) and (d) are correct.

</details>

---

### Q188. (JEE MAIN 2018 · medium)

If sum of all the solutions of the equation

$$8\cos x.\left( {\cos \left( {{\pi  \over 6} + x} \right).\cos \left( {{\pi  \over 6} - x} \right) - {1 \over 2}} \right) = 1$$

in [0, $$\pi $$] is k$$\pi $$, then k is equal to

A. $${{20} \over 9}$$
B. $${2 \over 3}$$
C. $${{13} \over 9}$$
D. $${{8} \over 9}$$

**Answer:** C

<details><summary>Solution</summary>

As we know,  

$$\cos \left( {x + y} \right)\cos \left( {x - y} \right) = {\cos ^2}x - {\sin ^2}y$$ 

$$\therefore$$ $${\mathop{\rm cos}\nolimits} \left( {{\pi  \over 6} + x} \right)cos\left( {{\pi  \over 6} - x} \right) = {\cos ^2}\left( {{\pi  \over 6}} \right) - {\sin ^2}x$$ 

Given, $$8\cos x\left( {\cos \left( {{\pi  \over 6} + x} \right)\cos \left( {{\pi  \over 6} - x} \right) - {1 \over 2}} \right) = 1$$

$$ \Rightarrow 8\cos x\left( {{{\cos }^2}{\pi  \over 6} - {{\sin }^2}x - {1 \over 2}} \right) = 1$$ 

$$ \Rightarrow 8\cos x\left( {{3 \over 4} - {1 \over 2} - {{\sin }^2}x} \right) = 1$$ 

$$ \Rightarrow 8\cos x\left( {{3 \over 4} - {1 \over 2} - 1 + {{\cos }^2}x} \right) = 1$$

$$ \Rightarrow 8\cos x\left( {{{\cos }^2}x - {3 \over 4}} \right) = 1$$ 

$$ \Rightarrow 2\left( {4{{\cos }^3}x - 3\cos x} \right) = 1$$ 

(Taking $$4\cos x$$ inside the bracket). 

We know, 

$$4{\cos ^3}x - 3\cos x = \cos 3x$$ 

$$ \Rightarrow 2\cos 3x = 1$$ 

$$ \Rightarrow \cos 3x = {1 \over 2}$$ 

$$\therefore$$ $$\,\,\,$$ $$3x = 2n\pi  \pm {\pi  \over 3}$$ 

So, $$x = {{2n\pi } \over 3} \pm {\pi  \over 9}$$

At $$n=0,$$ $$x =  + {\pi  \over 9}$$ as $$x \in \left[ {0,\pi } \right]$$ 

At $$n=1,$$ $$x = {{2\pi } \over 3} + {\pi  \over 9}$$ 

$$\therefore$$ $$\,\,\,$$ $$x = {{2\pi } \over 3} + {\pi  \over 9}$$ 

and $$x = {{2\pi } \over 3} - {\pi  \over 9}$$

At $$n = 2,$$ $$x = {{4\pi } \over 3} \pm {\pi  \over 9}$$ 

Which does not belongs to $$\left[ {0,\pi } \right]$$ 

So, possible values of $$x$$ is $$ = {\pi  \over 9},{{2\pi } \over 3} + {\pi  \over 9},{{2\pi } \over 3} - {\pi  \over 3}$$ 

Sum of the solutions $$ = {\pi  \over 9} + {{2\pi } \over 3} + {\pi  \over 9} + {{2\pi } \over 3} - {\pi  \over 9}$$ v

$$ = {{4\pi } \over 3} + {\pi  \over 9}$$ $$ = {{13\,\pi } \over 9}$$ 

According to the question, 

$$k\pi  = {{13\pi } \over 9}$$ 

$$\therefore\,\,\,$$ $$k = {{13} \over 9}$$

</details>

---

### Q189. (JEE MAIN 2018 · medium)

The number of solutions of sin3x = cos 2x,  in the interval $$\left( {{\pi  \over 2},\pi } \right)$$ is :

A. 1
B. 2
C. 3
D. 4

**Answer:** A

<details><summary>Solution</summary>

sin 3x = cos 2x

$$ \Rightarrow $$$$\,\,\,$$ 3 sin x $$-$$ 4 sin^{3} x = 1 $$-$$ 2 sin^{2} x

$$ \Rightarrow $$$$\,\,\,$$ 4 sin^{3} x $$-$$ 2 sin^{2} x $$-$$ 3 sin x + 1 = 0

$$ \Rightarrow $$$$\,\,\,$$ sin x = 1, $${{ - 2 \pm 2\sqrt 5 } \over 8}$$

In the interval  $$\left( {{\pi  \over 2},\pi } \right)$$, sin x = $${{ - 2 + 2\sqrt 5 } \over 8}$$

So, there is only one solution.

</details>

---

### Q190. (JEE MAIN 2018 · medium)

Let the orthocentre and centroid of a triangle be A(-3, 5) and B(3, 3) respectively. If C is the circumcentre
of this triangle, then the radius of the circle having line segment AC as diameter, is :

A. $${{3\sqrt 5 } \over 2}$$
B. $$\sqrt {10} $$
C. $$2\sqrt {10} $$
D. $$3\sqrt {{5 \over 2}} $$

**Answer:** D

<details><summary>Solution</summary>

In a triangle, orthocentre, centroid and circumcenter are collinear and centroid divides orthocenter and circumcenter in 2 : 1 ratio.

![](https://imagex.cdn.examgoal.net/Z2fdu3jDdVC5eVRWT/p0moqvYt8qIsqbw39YPQxLLC6jHBi/TLU159x7BbgONlq8OnUJIG/image.png)

Here AB = 2 BC

$$AB = \sqrt {{{\left( {3 + 3} \right)}^2} + {{\left( {3 - 5} \right)}^2}} $$ 

$$ = \sqrt {36 + 4} $$ 

$$ = \sqrt {40} $$

$$ = 2\sqrt {10} $$

$$\therefore\,\,\,\,$$  BC $$ = \sqrt {10} $$

$$\therefore\,\,\,\,$$ AB + BC

$$ = 2\sqrt {10}  + \sqrt {10} $$

$$ = 3\sqrt {10} $$

AC is the diameter of the circle.

$$\therefore\,\,\,$$  Radius $$ = {1 \over 2}\,\,$$ AC

$$ = {1 \over 2} \times 3\sqrt {10} $$

$$ = 3\sqrt {{5 \over 2}} $$

</details>

---

### Q191. (JEE MAIN 2018 · easy)

A man on the top of a vertical tower observes a car moving at a uniform speed towards the tower on a horizontal road. If it takes 18 min. for the angle of depression of the car to change from 30^{o} to 45^{o} ; then after this, the time taken (in min.) by the car to reach the foot of the tower, is :

A. $$9\left( {1 + \sqrt 3 } \right)$$
B. $$18\left( {1 + \sqrt 3 } \right)$$
C. $$18\left( {\sqrt 3  - 1} \right)$$
D. $${9 \over 2}\left( {\sqrt 3  - 1} \right)$$

**Answer:** A

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/g8JUUA5xuur8YfORx/P7dN82K3WFerNTvykYvWBuErrKd58/ue9NRxOSQjEKBuTENBKOfA/image.png)

Assume height of tower = AB = h

From $$\Delta $$ABD,

tan45^{o} = $${{AB} \over {AD}}$$

$$ \Rightarrow $$$$\,\,\,$$ $${{AB} \over {AD}} = 1$$  [ as    tan45^{o} = 1]

$$ \Rightarrow $$ $$\,\,\,$$ AB = AD

$$\therefore\,\,\,$$ AD = h

From $$\Delta $$BAC,

tan30^{o} = $${{AB} \over {AC}}$$ 

$$ \Rightarrow $$ $$\,\,\,$$ $${h \over {AC}} = {1 \over {\sqrt 3 }}$$

$$ \Rightarrow $$ $$\,\,\,$$  AC = h $$\sqrt 3 $$

As,    AC = AD + DC

$$ \Rightarrow $$$$\,\,\,$$ DC = AC $$-$$ AD = $$\sqrt 3 h$$ $$-$$ h

Given that, time taken to reach from point C to D = 18 min. 

$$\therefore\,\,\,$$ Car speed = $${{distance} \over {time}}$$ = $${{CD} \over {18}}$$ = $${{(\sqrt 3  - 1)h} \over {18}}$$

$$\therefore\,\,\,$$ Time taken to move from D to A

= $${{Distan ce\,\,of\,\,DA} \over {speed}}$$

= $${h \over {{{\left( {\sqrt 3  - 1} \right)h} \over {18}}}}$$

= $${{18} \over {\left( {\sqrt 3  - 1} \right)}}$$

= $${{18\left( {\sqrt 3  + 1} \right)} \over {3 - 1}}$$

= 9 $$\left( {\sqrt 3  + 1} \right)$$ min.

</details>

---

### Q192. (JEE MAIN 2018 · medium)

PQR is a triangular park with PQ = PR = 200 m. A T.V. tower stands at the mid-point of QR. If the angles
of elevation of the top of the tower at P, Q and R are respectively 45$$^\circ $$, 30$$^\circ $$ and 30$$^\circ $$, then the height of the tower (in m) is :

A. $$50\sqrt 2 $$
B. 100
C. 50
D. $$100\sqrt 3 $$

**Answer:** B

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/zKNEuwI3tZFdVoW3c/0JdgKSwlNp8Oq4T9irA1L3FhgYCnD/uoeYdZHzyYHRGIdsxVdwNL/image.png) 

Let height of tower $$TM = h$$ 

From triangle $$PMT,$$

$$\tan {45^o} = {h \over {PM}}$$

$$ \Rightarrow \,\,\,PM = h$$

From triangle $$TRM,$$

$$\tan {30^o} = {{TM} \over {RM}}$$

$$ \Rightarrow \,\,\,RM = \sqrt3 h$$

From triangle. $$PMR,$$

$$P{M^2} + M{R^2} = {\left( {200} \right)^2}$$ 

$$ \Rightarrow \,\,\,h{}^2 + {\left( {\sqrt 3 h} \right)^2} = {200^2}$$

$$ \Rightarrow \,\,\,4{h^2} = {200^2}$$ 

$$ \Rightarrow \,\,\,{h^2} = {{{{200}^2}} \over 4}$$ 

$$ \Rightarrow \,\,\,h = {{200} \over 2} = 100\,m$$

$$\therefore\,\,\,$$ height of tower $$=100$$ $$m.$$

</details>

---

### Q193. (JEE MAIN 2018 · medium)

A tower T_{1} of height 60 m is located exactly opposite to a tower T_{2} of height 80 m on a straight road. Fromthe top of T_{1}, if the angle of depression of the foot of T_{2} is twice the angle of elevation of the top of T_{2}, then the width (in m) of the road between the feetof the towers T_{1} and T_{2} is :

A. $$10\sqrt 2 $$
B. $$10\sqrt 3 $$
C. $$20\sqrt 3 $$
D. $$20\sqrt 2 $$

**Answer:** C

<details><summary>Solution</summary>

Let the distance between  T_{1} and T_{2} be x 

![](https://imagex.cdn.examgoal.net/GozeUOSpc4nucVf5Z/9PYikOK4N7Jvr37Lh8P1xxYvVIk7j/Inb6JInLFXmTbv8GHm2rKi/image.png)

From the figure 

EA = 60 m (T_{1}) and DB = 80 m (T_{2})

$$\angle DEC = \theta $$ and $$\angle BEC = 2\theta $$

Now in $$\angle DEC$$,

$$\tan \theta  = {{DC} \over {AB}} = {{20} \over x}$$

and in $$\Delta BEC$$,

$$\tan 2\theta  = {{BC} \over {CE}} = {{60} \over x}$$

We know that

$$\tan 2\theta  = {{2\tan \theta } \over {1 - {{\left( {\tan \theta } \right)}^2}}}$$

$$ \Rightarrow $$  $${{60} \over x} = {{2\left( {{{20} \over x}} \right)} \over {1 - {{\left( {{{20} \over x}} \right)}^2}}}$$

$$ \Rightarrow $$  $${x^2} = 1200$$  $$ \Rightarrow $$ $$x = 20\sqrt 3 $$

</details>

---

### Q194. (JEE MAIN 2018 · medium)

An aeroplane flying at a constant speed, parallel to the horizontal ground, $$\sqrt 3 $$ kmabove it, is obsered at an elevation of  $${60^o}$$ from a point on the ground. If, after five seconds, its elevation from the same point, is $${30^o}$$, then the speed (in km / hr) of the aeroplane, is :

A. 1500
B. 1440
C. 750
D. 720

**Answer:** B

<details><summary>Solution</summary>

For $$\Delta $$OA, A, OA_{1} = $${{\sqrt 3 } \over {\tan {{60}^o}}}$$ = 1 km

![](https://imagex.cdn.examgoal.net/sR872qGg41RSKZfyW/DeCwULT2v5mKngY9QCPoboi2X4QxY/ahu6sPtrztTcIDuIM1fO3S/image.png)

For $$\Delta $$OB_{1}, B, OB_{1} = $${{\sqrt 3 } \over {\tan {{30}^o}}}$$ = 3km

As, a distance of 3 $$-$$ 1 = 2 km is convered in 5 seconds.

Therefore the speed of the plane is 

$${{2 \times 3600} \over 5}$$ = 1440 km/hr

</details>

---

### Q195. (JEE ADVANCED 2018 · medium)

Let f : R $$ \to $$ R be a differentiable function with f(0) = 1 and satisfying the equation f(x + y) = f(x) f'(y) + f'(x) f(y) for all x, y$$ \in $$ R.

Then, the value of log_{e}(f(4)) is ...........


**Answer:** 2

<details><summary>Solution</summary>

Given, 

$$f(x + y) = f(x)f'(y) + f'(x)f(y),\,\forall x,y \in R$$ and f(0) = 1

Put x = y = 0, we get

f(0) = f(0) f'(0) + f'(0) f(0)

$$ \Rightarrow 1 = 2f'(0) \Rightarrow f'(0) = {1 \over 2}$$

Put x = x and y = 0, we get

f(x) = f(x) f'(0) + f'(x) f(0)

$$ \Rightarrow f(x) = {1 \over 2}f(x) + f'(x)$$

$$ \Rightarrow f'(x) = {1 \over 2}f(x) \Rightarrow {{f'(x)} \over {f(x)}} = {1 \over 2}$$

On integrating, we get

$$\log f(x) = {1 \over 2}x + C$$

$$ \Rightarrow f(x) = A{e^{{1 \over 2}x}}$$, where e^{C} = A

If f(0) = 1, then A = 1

Hence, $$f(x) = {e^{{1 \over 2}x}}$$

$$ \Rightarrow {\log _e}f(x) = {1 \over 2}x$$

$$ \Rightarrow {\log _e}f(4) = {1 \over 2} \times 4 = 2$$

</details>

---

### Q196. (JEE ADVANCED 2018 · medium)

In a $$\Delta $$PQR = 30$$^\circ $$ and the sides PQ and QR have lengths 10$$\sqrt 3 $$ and 10, respectively. Then, which of the following statement(s) is(are) TRUE?

A. $$\angle QPR = 45^\circ $$
B. The area of the $$\Delta PQR$$ is $$25\sqrt 3 $$ and $$\angle QRP = 120^\circ $$
C. The radius of the incircle of the $$\Delta PQR$$ is $$10\sqrt 3 $$ $$-$$ 15
D. The area of the circumcircle of the $$\Delta PQR$$ is 100$$\pi $$

**Answer:** B

<details><summary>Solution</summary>

We have, 

In $$\Delta $$PQR

$$\angle PQR = 30^\circ $$

$$PQ = 10\sqrt 3 $$

$$QR = 10$$

![](https://app-content.cdn.examgoal.net/image/1kx1449u9/6fd48c9d-d115-4bde-b862-7eff61eba8b5/dbd34410-5a1d-11ec-9197-413c7acc42fc/file-1kx1449ua.png)

By cosine rule

$$\cos 30^\circ  = {{P{Q^2} + Q{R^2} - P{R^2}} \over {2PQ.QR}}$$

$$ \Rightarrow {{\sqrt 3 } \over 2} = {{300 + 100 - P{R^2}} \over {200\sqrt 3 }}$$

$$ \Rightarrow 300 = 300 + 100 - P{R^2}$$

$$ \Rightarrow PR = 10$$

Since, $$PR = QR = 10$$

$$ \therefore $$ $$\angle QPR = 30^\circ $$ and $$\angle QRP = 120^\circ $$

Area of $$\Delta PQR = {1 \over 2}PQ.QR.\sin 30^\circ $$

$$ = {1 \over 2} \times 10\sqrt 3  \times 10 \times {1 \over 2} = 25\sqrt 3 $$

Radius of incircle of 

$$\Delta PQR = {{Area\,of\,\Delta PQR} \over {Semi - perimetre\,of\,\Delta PQR}}$$

i.e. $$r = {\Delta  \over s} = {{25\sqrt 3 } \over {{{10\sqrt 3  + 10 + 10} \over 2}}} = {{25\sqrt 3 } \over {5(\sqrt 3  + 2)}}$$

$$ \Rightarrow r = 5\sqrt 3 (2 - \sqrt 3 ) = 10\sqrt 3  - 15$$

and radius of circumcircle

$$(R) = {{abc} \over {4\Delta }} = {{10\sqrt 3  \times 10 \times 10} \over {4 \times 25\sqrt 3 }} = 10$$

$$ \therefore $$ Area of circumcircle of

$$\Delta PQR = \pi {R^2} = 100\pi $$

Hence, option (b), (c) and (d) are correct answer.

</details>

---

### Q197. (JEE MAIN 2017 · medium)

If $$5\left( {{{\tan }^2}x - {{\cos }^2}x} \right) = 2\cos 2x + 9$$,

then the value of $$\cos 4x$$ is :

A. $${1 \over 3}$$
B. $${2 \over 9}$$
C. $$ - {7 \over 9}$$
D. $$ - {3 \over 5}$$

**Answer:** C

<details><summary>Solution</summary>

Given that, 

$$5\left( {{{\tan }^2}x - {{\cos }^2}x} \right) = 2\cos 2x + 9$$ 

$$ \Rightarrow 5\left( {{{{{\sin }^2}x} \over {{{\cos }^2}x}} - {{\cos }^2}x} \right) = 2\left( {2{{\cos }^2}x - 1} \right) + 9$$  

Let $${\cos ^2}x = t,$$ then we have 

$$5\left( {{{1 - t} \over t} - t} \right) = 2\left( {2t - 1} \right) + 9$$ 

$$ \Rightarrow 5\left( {{{1 - t - {t^2}} \over t}} \right) = 4t - 2 + 9$$ 

$$ \Rightarrow 5 - 5t - 5{t^2} = 4{t^2} + 7t$$ 

$$ \Rightarrow 9{t^2} + 12t - 5 = 0$$ 

$$ \Rightarrow 9{t^2} + 15t - 3t - 5 = 0$$ 

$$ \Rightarrow 3t\left( {3t + 5} \right) - 1\left( {3t + 5} \right) = 0$$ 

$$ \Rightarrow \left( {3t + 5} \right)\left( {3t - 1} \right) = 0$$ 

$$\therefore$$ $$t = {1 \over 3}$$ and $$t =  - {5 \over 3}$$ 

If $$t =  - {5 \over 3}$$  then $${\cos ^2}x$$ is negative 

So , $$t$$ can not be $$ - {5 \over 3}$$.

So, correct value of $$t = {1 \over 3}$$ then $$\cos {}^2x = t = {1 \over 3}$$ 

$$\therefore\,\,\,$$ $$\cos 4x$$ 

$$ = 2{\cos ^2}2x - 1$$ 

$$ = 2{\left[ {2{{\cos }^2}x - 1} \right]^2} - 1$$ 

$$ = 2.{\left[ {2.{1 \over 3} - 1} \right]^2} - 1$$ 

$$ = 2.{\left( { - {1 \over 3}} \right)^2} - 1$$ 

$$ = {2 \over 9} - 1$$ 

$$ =  - {7 \over 9}$$

</details>

---

### Q198. (JEE MAIN 2017 · medium)

Let a vertical tower AB have its end A on the level ground. Let C be the mid-point of AB and P be a point
on the ground such that AP = 2AB. If $$\angle $$BPC = $$\beta $$, then tan$$\beta $$ is equal to:

A. $${1 \over 4}$$
B. $${2 \over 9}$$
C. $${4 \over 9}$$
D. $${6 \over 7}$$

**Answer:** B

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/OtH3JKcT14mDQz7AP/RXmbOblwyXfvsUFIbxPpzNsi2fDqB/QKqFqdRg5KjaWX6GWQl3Sg/image.png) 

Let the height of tower $$AB = x$$ and $$LCPA =  \propto $$

From the diagram you can see,

$$\tan \left( { \propto  + \beta } \right) = {x \over {2x}} = {1 \over 2}$$

we know, 

$$\tan \left( { \propto  + \beta } \right) = {{\tan  \propto  + \tan \beta } \over {1 - \tan  \propto \tan \beta }}$$

$$\therefore\,\,\,$$ $${{\tan  \propto  + \tan \beta } \over {1 - \tan  \propto \tan \beta }} = {1 \over 2}....\left( 1 \right)$$

From the diagram, 

$$\tan \widehat  \propto  = {{x/2} \over {2x}} = {1 \over 4}......\left( 2 \right)$$

Putting value of $$\tan  \propto $$ in eq$$(1)$$,

$${{{1 \over 4} + \tan \beta } \over {1 - {1 \over 4}\tan \beta }} = {1 \over 2}$$ 

$$ \Rightarrow 1 - {1 \over 4}\tan \beta $$ $$ = {1 \over 2} + 2\tan \beta $$

$$ \Rightarrow {{9\tan \beta } \over 4} = {1 \over 2}$$ 

$$ \Rightarrow \tan \beta  = {2 \over 9}$$

</details>

---

### Q199. (JEE ADVANCED 2017 · medium)

If the triangle PQR varies, then the minimum value of cos(P + Q) + cos(Q + R) + cos(R + P) is

A. $$ - {3 \over 2}$$
B. $${3 \over 2}$$
C. $${5 \over 3}$$
D. $$ - {5 \over 3}$$

**Answer:** A

<details><summary>Solution</summary>

cos(P + Q) + cos(Q + R) + cos(R + P)

= $$-$$ (cosR + cosP + cosQ)

Max. of cosP + cosQ + cosR = $${3 \over 2}$$

Min. of cos(P + Q) + cos(Q + R) + cos(R + P) is = $$ - {3 \over 2}$$

</details>

---

### Q200. (JEE ADVANCED 2017 · medium)

Let $$\alpha $$ and $$\beta $$ be non zero real numbers such that $$2(\cos \beta  - \cos \alpha ) + \cos \alpha \cos \beta  = 1$$. Then which of the following is/are true?

A. $$\sqrt 3 \tan \left( {{\alpha  \over 2}} \right) - \tan \left( {{\beta  \over 2}} \right) = 2$$
B. $$\tan \left( {{\alpha  \over 2}} \right) - \sqrt 3 \tan \left( {{\beta  \over 2}} \right) = 0$$
C. $$\tan \left( {{\alpha  \over 2}} \right) + \sqrt 3 \tan \left( {{\beta  \over 2}} \right) = 0$$
D. $$\sqrt 3 \tan \left( {{\alpha  \over 2}} \right) + \tan \left( {{\beta  \over 2}} \right) = 2$$

**Answer:** B

<details><summary>Solution</summary>

$$2(\cos \beta  - \cos \alpha ) + \cos \alpha \cos \beta  = 1$$

or $$4(\cos \beta  - \cos \alpha ) + 2\cos \alpha \cos \beta  = 2$$

$$ \Rightarrow 1 - \cos \alpha  + \cos \beta  - \cos \alpha \cos \beta $$

$$ = 3 + 3\cos \alpha  - 3\cos \beta  - 3\cos \alpha \cos \beta $$

$$ \Rightarrow (1 - \cos \alpha )(1 + \cos \beta )$$

$$ = 3(1 + \cos \alpha )(1 - \cos \beta )$$

$$ \Rightarrow {{(1 - \cos \alpha )} \over {(1 + \cos \alpha )}} = {{3(1 - \cos \beta )} \over {1 + \cos \beta }}$$

$$ \Rightarrow {\tan ^2}{\alpha  \over 2} = 3{\tan ^2}{\beta  \over 2}$$

$$ \therefore $$ $$\tan {\alpha  \over 2} \pm \sqrt 3 \tan {\beta  \over 2} = 0$$

</details>

---

### Q201. (JEE MAIN 2016 · medium)

If  m and M are the minimum and the maximum values of

4 + $${1 \over 2}$$ sin^{2} 2x $$-$$ 2cos^{4} x, x $$ \in $$ **R**, then M $$-$$ m is equal to :

A. $${{15} \over 4}$$
B. $${{9} \over 4}$$
C. $${{7} \over 4}$$
D. $${{1} \over 4}$$

**Answer:** B

<details><summary>Solution</summary>

Given,

4 + $${1 \over 2}$$ sin^{2} 2x $$-$$ 2cos^{4} x

= 4 + $${1 \over 2}$$ (2sinx cosx)^{2} $$-$$ 2cos^{4}x

= 4 + $${1 \over 2}$$ $$ \times $$ 4 sin^{2}x cos^{2}x $$-$$ 2cos^{4} x

= 4 + 2 (1 $$-$$ cos^{2}x) cos^{2}x $$-$$ 2cos^{4} x

= 4 + 2 cos^{2}x $$-$$ 4cos^{4}x

= $$-$$ 4 $$\left\{ {\cos } \right.$$^{4}x $$-$$ $$\left. {{{{{\cos }^2}x} \over 2} - 1} \right\}$$

= $$-$$ 4 $$\left\{ {\cos } \right.$$^{4}x $$-$$ 2 .  $${1 \over 4}$$ . cos^{2}x + $$\left. {{1 \over {16}} - {1 \over {16}} - 1} \right\}$$

= $$-$$ 4 $$\left\{ {{{\left( {{{\cos }^2}x - {1 \over 4}} \right)}^2} - {{17} \over {16}}} \right\}$$

We know, 

O $$ \le $$ cos^{2}x $$ \le $$ 1

$$ \Rightarrow $$   $$ - {1 \over 4}$$ $$ \le $$cos^{2}x $$ - {1 \over 4}$$ $$ \le $$ $${3 \over 4}$$

$$ \Rightarrow $$   O $$ \le $$ $${\left( {{{\cos }^2}x - {1 \over 4}} \right)^2}$$ $$ \le $$ $${9 \over {16}}$$

$$ \Rightarrow $$   $$-$$ $${17 \over {16}}$$ $$ \le $$ $${\left( {{{\cos }^2}x - {1 \over 4}} \right)^2}$$ $$-$$ $${{17} \over {16}}$$ $$ \le $$ $${9 \over {16}}$$ $$-$$ $${{17} \over {16}}$$

$$ \Rightarrow $$    $$-$$ $${{17} \over {16}}$$ $$ \le $$ $${\left( {{{\cos }^2}x - {1 \over 4}} \right)^2}$$ $$-$$  $${{17} \over {16}}$$ $$ \le $$ $$-$$ $${{1} \over {2}}$$

$$ \Rightarrow $$   $${{17} \over {4}}$$ $$ \ge $$ $$-$$ 4 $$\left\{ {{{\left( {{{\cos }^2}x - {1 \over 4}} \right)}^2} - {{17} \over {16}}} \right\} \ge 2$$

$$ \therefore $$   Maximum value, M =  $${{17} \over 4}$$

      Minimum value, m = $$2$$

$$ \therefore $$   M $$-$$ m = $${{17} \over 4}$$ $$-$$ $$2$$ = $${{9} \over 4}$$

</details>

---

### Q202. (JEE MAIN 2016 · hard)

The number of x $$ \in $$ [0,   2$$\pi $$ ^{}] for  which 

$$\left| {\sqrt {2{{\sin }^4}x + 18{{\cos }^2}x}  - \sqrt {2{{\cos }^4}x + 18{{\sin }^2}x} } \right| = 1$$ is :

A. 2
B. 4
C. 6
D. 8

**Answer:** D

<details><summary>Solution</summary>

We have,

$$
\left|\sqrt{2 \sin ^4 x+18 \cos ^2 x}-\sqrt{2 \cos ^4 x+18 \sin ^2 x}\right|=1
$$

That is,

$$
f(x)=\left|\sqrt{2 \sin ^4 x+8 \cos ^2 x}-\sqrt{2 \cos ^4 x+18 \sin ^2 x}\right|
$$

Now, $f(x)=f\left(\frac{\pi}{2}-x\right) $

$\Rightarrow f(x)$ is symmetric about $x=\frac{\pi}{4}$.

If $f(x)$ has solution in $(0, \pi / 4)$, then in $(0,2 \pi)$, there are eight solutions.

</details>

---

### Q203. (JEE MAIN 2016 · medium)

If $$0 \le x < 2\pi $$, then the number of real values of $$x$$, which satisfy the equation $$\,\cos x + \cos 2x + \cos 3x + \cos 4x = 0$$ is:

A. 7
B. 9
C. 3
D. 5

**Answer:** A

<details><summary>Solution</summary>

$$\cos x + \cos 2x + \cos 3x + \cos 4x = 0$$

$$ \Rightarrow $$ $$(\cos x + \cos 3x)$$ + $$(\cos 2x + \cos 4x)$$ = 0

$$ \Rightarrow 2\cos 2x\cos x + 2\cos 3x\cos x = 0$$

$$ \Rightarrow 2\cos x\left( {2\cos {{5x} \over 2}\cos {x \over 2}} \right) = 0$$

$$\cos x = 0,\cos {{5x} \over 2} = 0,\cos {x \over 2} = 0$$

$$x = \pi ,{\pi  \over 2},{{3\pi } \over 2},{\pi  \over 5},{{3\pi } \over 5},{{7\pi } \over 5},{{9\pi } \over 5}$$

</details>

---

### Q204. (JEE MAIN 2016 · easy)

The angle of elevation of the top of a vertical tower from a point A, due east of it is 45^{o}. The angle of elevation of the top of the same tower from a point B, due south of A is 30^{o}. If the distance between A and B is $$54\sqrt 2 \,m,$$ then the height of the tower (in metres), is :

A. $$36\sqrt 3 $$
B. 54
C. $$54\sqrt 3 $$
D. 108

**Answer:** B

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/imtG3qf9YGhETVwFq/sM7MFmakcVeOgbcwqeraAXTyEXqan/ergqZAm1NSOyV2F87QgKju/image.png)

Let the height of tower = h

In triangle PQA,

tan45^{o} = $${h \over {QA}}$$

$$ \Rightarrow $$   h = QA

In triangle  PQB,

tan30^{0} = $${h \over {BQ}}$$

$$ \Rightarrow $$   BQ = $$\sqrt 3 $$h

In triangle BAQ

$$\angle $$ QAB = 90^{o}.

$$ \therefore $$    QA^{2} + AB^{2} = QB^{2}

$$ \Rightarrow $$   h^{2} + (54$$\sqrt 2 $$)^{2} = ($$\sqrt 3 $$h)^{2}

$$ \Rightarrow $$   2h^{2} = (54$$\sqrt 2 $$)^{2}

$$ \Rightarrow $$   $$\sqrt 2 h$$ = 54$$\sqrt 2 $$

$$ \Rightarrow $$   h = 54 m

</details>

---

### Q205. (JEE MAIN 2016 · easy)

A man is walking towards a vertical pillar in a straight path, at a uniform speed. At a certain point A on the path, he observes that the angle of elevation of the top of the pillar is 30^{o}. After walking for 10 minutes from A in the same direction, at a point B, he observes that the angle of elevation of the top of the pillar is 60^{o}. Then the time taken (in minutes) by him, from B to reach the pillar, is :

A. 6
B. 10
C. 20
D. 5

**Answer:** D

<details><summary>Solution</summary>

According to given information, we have the following figure

![](https://app-content.cdn.examgoal.net/image/1l87czgsa/9146332a-d177-4510-8b69-14ebf4d88eae/9d5eea90-3753-11ed-9417-1312e45a73c7/file-1l87czgsb.png)

Now, from $\triangle A C D$ and $\triangle B C D$, we have

$\tan 30^{\circ}=\frac{h}{x+y}$

and $\tan 60^{\circ}=\frac{h}{y}$

$\Rightarrow h=\frac{x+y}{\sqrt{3}}\quad...(i)$

and $h=\sqrt{3} y\quad...(ii)$

From Eqs. (i) and (ii),

$\frac{x+y}{\sqrt{3}}=\sqrt{3} y \Rightarrow x+y=3 y$

$\Rightarrow x-2 y=0 \Rightarrow y=\frac{x}{2}$

 $\because$ Speed is uniform.

$\therefore$ Distance $y$ will be cover in $5 \mathrm{~min}$.

$\because$ Distance $x$ covered in $10 \mathrm{~min}$.

$\therefore$ Distance $\frac{x}{2}$ will be cover in $5 \mathrm{~min}$.

</details>

---

### Q206. (JEE ADVANCED 2016 · medium)

The value of 

$$\sum\limits_{k = 1}^{13} {{1 \over {\sin \left( {{\pi  \over 4} + {{\left( {k - 1} \right)\pi } \over 6}} \right)\sin \left( {{\pi  \over 4} + {{k\pi } \over 6}} \right)}}} $$ is equal to

A. $$3 - \sqrt 3 $$
B. $$2\left( {3 - \sqrt 3 } \right)$$
C. $$2\left( {\sqrt 3  - 1} \right)\,\,\,$$
D. $$2\left( {2 - \sqrt 3 } \right)$$

**Answer:** C

<details><summary>Solution</summary>

It is given that,

$$\sum\limits_{k = 1}^{13} {{1 \over {\sin \left( {{\pi  \over 4} + {{(k - 1)\pi } \over 6}} \right)\sin \left( {{\pi  \over 4} + {{k\pi } \over 6}} \right)}}} $$

Let $$\alpha  = {\pi  \over 4}$$ and $$\beta  = {\pi  \over 6}$$. Therefore,

$$\sum\limits_{k = 1}^{13} {{1 \over {\sin (\alpha  + k\beta )sin(\alpha  + (k - 1)\beta )}}} $$

$$ = {1 \over {\sin \beta }}\sum\limits_{k = 1}^{13} {{{\sin ((\alpha  + k\beta ) - (\alpha  + (k - 1)\beta ))} \over {\sin (\alpha  + k\beta )\sin (\alpha  + (k - 1)\beta )}}} $$

$$ = {1 \over {\sin \beta }}\sum\limits_{k = 1}^{13} {(\cot (\alpha  + (k - 1)\beta ) - \cot (\alpha  + k\beta ))} $$

$$ = {1 \over {\sin \beta }}\{ [\cot (\alpha ) - \cot (\alpha  + \beta )] + [\cot (\alpha  + \beta ) - \cot (\alpha  + 2\beta )] + ...... + [\cot (\alpha  + 12\beta ) - \cot (\alpha  + 13\beta )]\} $$

$$ = {1 \over {\sin \beta }}(\cot \alpha  - \cot (\alpha  + 13\beta ))$$

$$ = {1 \over {\sin (\pi /6)}}\left( {\cot {\pi  \over 4} - \cot \left( {{\pi  \over 4} + {{13\pi } \over 6}} \right)} \right)$$

$$ = 2(1 - 2 + \sqrt 3 ) = 2(\sqrt 3  - 1)$$

</details>

---

### Q207. (JEE ADVANCED 2016 · medium)

Let $$S = \left\{ {x \in \left( { - \pi ,\pi } \right):x \ne 0, \pm {\pi  \over 2}} \right\}.$$ The sum of all distinct solutions of the equation $$\sqrt 3 \,\sec x + \cos ec\,x + 2\left( {\tan x - \cot x} \right) = 0$$ in the set S is equal to

A. $$ - {{7\pi } \over 9}$$
B. $$ - {{2\pi } \over 9}$$
C. 0
D. $${{5\pi } \over 9}$$

**Answer:** C

<details><summary>Solution</summary>

Let us consider

$$
S=\left\{x \in(-\pi, \pi), x \neq 0, \pm \frac{\pi}{2}\right\}
$$

The given equation is

$$
\begin{aligned}
& \sqrt{3} \sec x+\operatorname{cosec} x+2(\tan x-\cot x)=0 \\\\
& \Rightarrow \frac{\sqrt{3}}{\cos x}+\frac{1}{\sin x}+2\left(\frac{\sin x}{\cos x}-\frac{\cos x}{\sin x}\right)=0 \\\\
& \Rightarrow \sqrt{3} \sin x+\cos x+2\left(\sin ^2 x-\cos ^2 x\right)=0 \\\\
& \Rightarrow \sqrt{3} \sin x+\cos x=2 \cos 2 x \\\\
& \Rightarrow \frac{\sqrt{3}}{2} \sin x+\frac{1}{2} \cos x=\cos 2 x \\\\
& \Rightarrow \cos x \cos \frac{\pi}{3}+\sin x \sin \frac{\pi}{3}=\cos 2 x \\\\
& \Rightarrow \cos 2 x=\cos \left(x-\frac{\pi}{3}\right) \\\\
& \Rightarrow 2 x=2 n \pi \pm\left(x-\frac{\pi}{3}\right)  \quad\quad(x \in I)
\end{aligned}
$$

**Case 1**: When

$$
2 x=2 n \pi+x-\frac{\pi}{3},
$$

we have $x=2 n \pi-\frac{\pi}{3}$.

If $n=0$, we get $x=-\frac{\pi}{3}$.

If $n=1$, we get $x=2 \pi-\frac{\pi}{3}$.

If $n=-1, x=-2 \pi-\frac{\pi}{3}$.

**Case 2**: When

$2 x=2 n \pi-x+\frac{\pi}{3}$, we get $x=\frac{2 n \pi}{3}+\frac{\pi}{9}$.

If $n=0$, we get $x=\frac{\pi}{9}$.

If $n=1$, we get $x=\frac{2 \pi}{3}+\frac{\pi}{9}$.

If $n=2$, we get $n=2 x=\frac{4 \pi}{3}+\frac{\pi}{9}$.

If $n=-1$, we get $x=\frac{-2 \pi}{3}+\frac{\pi}{9}$.

Therefore, the sum of all distinct solutions of the given equation is

$$
\frac{-\pi}{3}+\frac{\pi}{9}+\frac{2 \pi}{3}+\frac{\pi}{9}-\frac{2 \pi}{3}+\frac{\pi}{9}=0
$$

</details>

---

### Q208. (JEE ADVANCED 2016 · medium)

In a triangle $$\Delta $$$$XYZ$$, let $$x, y, z$$ be the lengths of sides opposite to the angles $$X, Y, Z$$ respectively, and $$2s = x + y + z$$.

If $${{s - x} \over 4} = {{s - y} \over 3} = {{s - z} \over 2}$$ and area of incircle of the triangle $$XYZ$$ is $${{8\pi } \over 3}$$, then

A. area of the triangle $$XYZ$$ is $$6\sqrt 6 $$
B. the radius of circumcircle of the triangle $$XYZ$$ is $${{35} \over 6}\sqrt 6 $$
C. $$\sin {X \over 2}\sin {Y \over 2}\sin {Z \over 2} = {4 \over {35}}$$
D. $${\sin ^2}\left( {{{X + Y} \over 2}} \right) = {3 \over 5}$$

**Answer:** A

<details><summary>Solution</summary>

It is given that

$$
2 s=x+y+z
$$

Let us consider

$$
\frac{s-x}{4}=\frac{s-y}{3}=\frac{s-z}{2}=k
$$

That is, $s=4 k+x$

$$
\begin{aligned}
&s =3 k+y \\\\
&s =2 k+z \\\\
&3 s =9 k+(x+y+z)=9 k+2 s \\\\
&s =9 k \\\\
&x =9 k-4 k=5 k \\\\
&y  =6 k, z=7 k
\end{aligned}
$$

![](https://app-content.cdn.examgoal.net/image/1li8fq600/2a1c5268-e3f9-4ca1-92ce-840d03d6d6f8/489536f0-fde5-11ed-9c21-5fb8e6c5c251/file-1li8fq601.png)

Area of in-circle of the triangle $X Y Z$ is

$$
\begin{aligned}
\pi r^2 & =\pi\left(\frac{\Delta}{s}\right)^2 \\\\
& =\frac{\pi}{s^2} \Delta^2=\frac{\pi}{s^2} s(s-x)(s-y)(s-z) \\\\
& =\frac{\pi}{81 k^2} \times 9 k \times 4 k \times 3 k \times 2 k \\\\
& =\frac{\pi}{9 k} \times 24 k^3=\frac{\pi}{9} 24 k^2
\end{aligned}
$$

$$
\begin{aligned}
& \text {Therefore, } \frac{\pi}{9} 24 k^2=\frac{8 \pi}{3} \\\\
& \Rightarrow \quad k^2=\frac{8 \pi}{3} \times \frac{9}{24 \pi}=1 \Rightarrow k=1
\end{aligned}
$$

The sides of the triangle is given by $x=5, y=6, z=7$. Now, the area of $\triangle X Y Z$ is

$$
\sqrt{s(s-x)(s-y)(s-z)}=\sqrt{9 \times 4 \times 3 \times 2}=6 \sqrt{6}
$$

Hence, option $(\mathrm{A})$ is correct.

Now, $R=\frac{x y z}{4 \Delta}=\frac{5 \times 6 \times 7}{4 \times 6 \sqrt{6}}=\frac{35}{4 \sqrt{6}}$

$$
\begin{aligned}
& \sin \frac{X}{2} \sin \frac{Y}{2} \sin \frac{Z}{2} \\\\
& \left.\quad=\sqrt{\left[\frac{(s-y)(s-z)}{y z}\right]\left[\frac{(s-z)(s-z)}{x z}\right]\left[\frac{(s-y)(s-x)}{x y}\right]}\right. \\\\
& \quad=\frac{(s-z)(s-y)(s-z)}{x y z} \\\\
& \text {Now, } \frac{(s-z)(s-y)(s-z)}{x y z}=\frac{4 \times 3 \times 2}{5 \times 6 \times 7}=\frac{4}{25}
\end{aligned}
$$

Hence, option (C) is correct.

Now, $\sin ^2\left(\frac{X+Y}{2}\right)=\sin ^2\left(\frac{\pi-Z}{2}\right)=\cos ^2 \frac{z}{2}=\frac{s(s-z)}{x y}$

$$
=\frac{9 \times 2}{5 \times 6}=\frac{3}{5}
$$

Hence, option (D) is correct.

</details>

---

### Q209. (JEE MAIN 2015 · easy)

If the angles of elevation of the top of a tower from three collinear points $$A, B$$ and $$C,$$ on a line leading to the foot of the tower, are $${30^ \circ }$$, $${45^ \circ }$$ and $${60^ \circ }$$ respectively, then the ratio, $$AB:BC,$$ is :

A. $$1:\sqrt 3 $$
B. $$2:3$$
C. $$\sqrt 3 :1$$
D. $$\sqrt 3 :\sqrt 2 $$

**Answer:** C

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/1l91njbgq/c332d856-caa2-46a4-8d1d-eda9ad96fe55/6437c2a0-47fc-11ed-8757-0f869593f41f/file-1l91njbgr.png)

As $$PB$$ bisects $$\angle APC,$$ therefore $$AB$$ $$:$$ $$BC$$ $$=PA:PC$$

Also in $$\Delta APQ,\sin {30^ \circ } = {h \over {PA}} \Rightarrow PA = 2h$$ 

and in $$\Delta CPQ,$$ $$\sin {60^ \circ } = {h \over {PC}} \Rightarrow PC = {{2h} \over {\sqrt 3 }}$$

$$\therefore$$ $$AB:BC = 2h:{{2h} \over {\sqrt 3 }} = \sqrt 3 :1$$

</details>

---

### Q210. (JEE ADVANCED 2015 · medium)

The number of distinct solutions of the equation 

$${5 \over 4}{\cos ^2}\,2x + {\cos ^4}\,x + {\sin ^4}\,x + {\cos ^6}\,x + {\sin ^6}\,x\, = \,2$$

 in the interval $$\left[ {0,\,2\pi } \right]$$ is


**Answer:** 8

<details><summary>Solution</summary>

Given: $\frac{5}{4} \cos ^2 2 x+\cos ^4 x+\sin ^4 x+\cos ^6 x+$ $\sin ^6 x=2$

$$
\begin{aligned}
\Rightarrow & \frac{5}{4} \cos ^2 2 x+\left(\cos ^2 x\right)^2+\left(\sin ^2 x\right)^2+\left(\cos ^2 x\right)^3 \\\\
& +\left(\sin ^2 x\right)^3=2\quad\quad...(i)
\end{aligned}
$$

As we know, $a^2+b^2+2 a b=(a+b)^2$

$$
\Rightarrow a^2+b^2=(a+b)^2-2 a b
$$

And $a^3+b^3+3 a b(a+b)=(a+b)^3$

$$
\Rightarrow a^3+b^3=(a+b)^3-3 a b(a+b)
$$

So, equation (i) can be written as

$$
\begin{aligned}
& \frac{5}{4} \cos ^2 2 x+\left(\cos ^2 x+\sin ^2 x\right)^2-2\left(\cos ^2 x\right) \\\\
&\left(\sin ^2 x\right)+\left(\cos ^2 x+\sin ^2 x\right)^3-3 \cos ^2 x \sin ^2 x \\\\
&\left(\cos ^2 x+\sin ^2 x\right)=2 \\\\
& \Rightarrow \frac{5}{4} \cos ^2 2 x+(1)^2-2 \cos ^2 x \sin ^2 x+(1)^3 \\\\
&-3 \cos ^2 x \sin ^2 x(1)=2~~~~\left\{\because \cos ^2 x+\sin ^2 x=1\right\}
\end{aligned}
$$

$$
\begin{aligned}
& \Rightarrow \frac{5}{4} \cos ^2 2 x+2-5 \cos ^2 x \sin ^2 x=2 \\\\
& \Rightarrow \frac{5}{4} \cos ^2 2 x-5 \cos ^2 x \sin ^2 x=0
\end{aligned}
$$

As we know, $\sin 2 \theta=2 \sin \theta \cos \theta$

$$
\begin{aligned}
& \Rightarrow \frac{5}{4} \cos ^2 2 x-\frac{5}{4} \sin ^2 2 x=0 \\\\
& \because \cos 2 \theta=\cos ^2 \theta-\sin ^2 \theta \\\\
& \Rightarrow \frac{5}{4} \cos 4 x=0 \\\\
& \Rightarrow \cos 4 x=0 \\\\
& \Rightarrow 4 x=2(n+1) \frac{\pi}{2}, n \in \mathrm{I} \\\\
& \because x \in[0,2 \pi]
\end{aligned}
$$

So, possible distinct values of $x$ are $\frac{\pi}{8}, \frac{3 \pi}{8}, \frac{5 \pi}{8}, \frac{7 \pi}{8}, \frac{9 \pi}{8}, \frac{11 \pi}{8}, \frac{13 \pi}{8}$ and $\frac{15 \pi}{8}$.

So, the number of distinct solutions of the given equation are 8 .

</details>

---

### Q211. (JEE ADVANCED 2015 · hard)

Match the following : 

.tg  {border-collapse:collapse;border-spacing:0;width:100%}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-0pky{border-color:inherit;text-align:left;vertical-align:top}

  
    
    Column I
    
    Column I
  

  
    (A)
    $\begin{array}{l}\text { In a triangle } \Delta X Y Z \text {, let } a, b \text { and } c \text { be the lengths of the sides } \\\text { opposite to the angles } X, Y \text { and } Z \text {, respectively. If } 2\left(a^2-b^2\right)=c^2 \\\text { and } \lambda=\frac{\sin (X-Y)}{\sin Z} \text {, then possible values of } n \text { for which } \cos (n \lambda) \\=0 \text { is (are) }\end{array}$
    (P)
    1
  
  
    (B)
    $\begin{array}{l}\text { In a triangle } \triangle X Y Z \text {, let } a, b \text { and } c \text { be the lengths of the sides } \\\text { opposite to the angles } X, Y \text { and } Z \text {, respectively. If } 1+\cos 2 X-2 \\\cos 2 Y=2 \sin X \sin Y \text {, then possible value(s) of } \frac{a}{b} \text { is (are) }\end{array}$
    (Q)
    2
  
  
    (C)
    $\begin{array}{l}\text { In } \mathbb{R}^2 \text {, let } \sqrt{3} \hat{i}+\hat{j}, \hat{i}+\sqrt{3} \hat{j} \text { and } \beta \hat{i}+(1-\beta) \hat{j} \text { be the position } \\\text { vectors of } X, Y \text { and } Z \text { with respect of the origin } \mathrm{O} \text {, respectively. If } \\\text { the distance of } \mathrm{Z} \text { from the bisector of the acute angle of } \overrightarrow{\mathrm{OX}} \text { with } \\\overrightarrow{\mathrm{OY}} \text { is } \frac{3}{\sqrt{2}} \text {, then possible value(s) of }|\beta| \text { is (are) }\end{array}$
    (R)
    3
  
  
    (D)
    $\begin{array}{l}\text { Suppose that } F(\alpha) \text { denotes the area of the region bounded by } \\x=0, x=2, y^2=4 x \text { and } y=|\alpha x-1|+|\alpha x-2|+\alpha x \text {, } \\\text { where, } \alpha \in\{0,1\} \text {. Then the value(s) of } F(\alpha)+\frac{8}{2} \sqrt{2} \text {, when } \alpha=0 \\\text { and } \alpha=1 \text {, is (are) }\end{array}$
    (S)
    5
  
  
    
    
    (T)
    6

A. $$\left( A \right) \to P,R;\,\,\left( B \right) \to P;\,\,\left( C \right) \to P,Q;\,\,\left( D \right) \to S,T$$
B. $$\left( A \right) \to P,R,S;\,\,\left( B \right) \to P;\,\,\left( C \right) \to P,Q;\,\,\left( D \right) \to S,T$$
C. $$\left( A \right) \to P,R,S;\,\,\left( B \right) \to P;\,\,\left( C \right) \to P;\,\,\left( D \right) \to S,T$$
D. $$\left( A \right) \to S;\,\,\left( B \right) \to P;\,\,\left( C \right) \to P;\,\,\left( D \right) \to S,T$$

**Answer:** B

<details><summary>Solution</summary>

**Option (A)**:

$$
\begin{aligned}
& 2\left(a^2-b^2\right)=c^2 \quad\quad(1)\\\\
& \lambda=\frac{\sin (x-y)}{\sin z} \quad\quad(2)\\\\
& \cos (n \pi \lambda)=0 \quad\quad(3)\\\\
& \Rightarrow n \lambda=\frac{(2 m+1)}{2}\quad\quad(4)
\end{aligned}
$$

From Eq. (2), we have

$$
\lambda=\frac{\sin x(0) y-\cos x \sin y}{\sin z}
$$

$$
\begin{aligned}
& \Rightarrow \lambda=\frac{a \cos y-b \cos x}{c} \\\\
& \Rightarrow \lambda=\frac{a\left(\frac{a^2+c^2-b^2}{2 a c}\right)-b\left(\frac{b^2+c^2-a^2}{2 b c}\right)}{2 c} \quad \text { (by sine formula) } \\\\
& \Rightarrow \lambda=\frac{2\left(a^2-b^2\right)}{2 c^2}=\frac{1}{2}\quad\quad(5)
\end{aligned}
$$

Therefore, from Eqs. (4) and (5), we get

$$
\frac{x}{2}=\frac{2 m+1}{2} \Rightarrow x=(2 m+1)
$$

Hence, (A)→(P), (R), (S).

**Option (B)**:

![](https://app-content.cdn.examgoal.net/image/1li8i7gkx/32f3b68a-5ff9-45c8-aca0-8d072cdca221/fbc55210-fdee-11ed-bdf2-6f64b2810d22/file-1li8i7gky.png)

$$
\begin{aligned}
& 1+\cos 2 x-2 \cos 2 y=2 \sin x \sin y \\\\
\Rightarrow & 2 \cos ^2 x-2\left(2 \cos ^2 y-1\right)=2 \sin x \sin y \\\\
\Rightarrow & 2 \cos ^2 x-4 \cos ^2 y+2=2 \sin x \sin y \\\\
\Rightarrow & 2 \sin ^2 y-2 \sin x \sin y+\sin x \sin y-\sin ^2 x=0 \\\\
\Rightarrow & 2 \sin y(\sin y-\sin x)+\sin x(\sin y-\sin x)=0 \\\\
\Rightarrow & (\sin y-\sin x)(2 \sin y+\sin x)=0 \\\\
\Rightarrow & b=a \text { or } 2 b=-a(\text { which is impossible }) \\\\
\Rightarrow & \frac{a}{b}=1
\end{aligned}
$$

Hence, $(\mathrm{B}) \rightarrow(\mathrm{P})$

**Option (C)**:

![](https://app-content.cdn.examgoal.net/image/1li8i9nqe/b28dc0bb-952c-459a-8960-38e2981b297b/38ea1770-fdef-11ed-bdf2-6f64b2810d22/file-1li8i9nqf.png)

Vector along the bisector of acute angle between $\overrightarrow{O X}$ and $\overrightarrow{O Y}$ is

$$
\frac{\sqrt{3} \hat{i}+\hat{j}}{2}+\frac{\hat{i}+\sqrt{3} \hat{j}}{2}=\frac{(\sqrt{3}+1)}{2}(\hat{i}+\hat{j})
$$

Slope of $\overrightarrow{O B}=\tan \left(\frac{\pi}{4}\right)=1$

Equation of $O B$ is $y=x$.

Since

$$
\begin{aligned}
Z L & =\frac{3}{\sqrt{3}} \Rightarrow \frac{|\beta-(1-\beta)|}{\sqrt{2}}=\frac{3}{\sqrt{2}} \\\\
& \Rightarrow|2 \beta-1|=3 \\\\
& \Rightarrow(2 \beta-1)= \pm 3 \\\\
& \Rightarrow \beta=2 \text { or } \beta=-1 \\\\
& \Rightarrow|\beta|=1 \text { or } 2
\end{aligned}
$$

$(\mathrm{C}) \rightarrow(\mathrm{P}),(\mathrm{Q})$

**Option (D)**:

![](https://app-content.cdn.examgoal.net/image/1li8idni0/e740ccad-8a4e-4851-bb9e-5cce273792ad/a7f86b80-fdef-11ed-bdf2-6f64b2810d22/file-1li8idni1.png)

$$
\Rightarrow y=|\alpha x-1|+|\alpha x-2|+\alpha x ; \alpha \in\{0,1\}
$$

Case (I): For $\alpha=0, y=3$

Case (II): For $\alpha=1, y=|x-1|+|x-2|+x$

$\Rightarrow y=\left\{\begin{array}{cc}3-x ; & x \leq 1 \\ x+1 ; & 1 < x < 2 \\ 3 x-3 ; & x \geq 2\end{array}\right.$

Hence,

$$
\begin{aligned}
F(0) & =\int_0^2(3-2 \sqrt{x}) d x=\left[3 x-\frac{4}{3} x^{3 / 2}\right]_0^2 \\\\
& =\left[6-\frac{4}{3}(2 \sqrt{2})\right]=6-\frac{8}{3} \sqrt{2} \\\\
\Rightarrow & F(0)+\frac{8}{3} \sqrt{2}=6 \Rightarrow(T)
\end{aligned}
$$

and

$$
\begin{aligned}
F(1) & =F(0)-\text { area of } \triangle A C D \\\\
& =\left(6-\frac{8}{3} \sqrt{2}\right)-\frac{1}{2}(2)(1)=5-\frac{8}{3} \sqrt{2} \\\\
& \Rightarrow F(1)+\frac{8}{3} \sqrt{2}=5 \Rightarrow(S)
\end{aligned}
$$

Hence, $(\mathrm{D}) \rightarrow(\mathrm{T}),(\mathrm{S})$

</details>

---

### Q212. (JEE MAIN 2014 · medium)

Let $$f_k\left( x \right) = {1 \over k}\left( {{{\sin }^k}x + {{\cos }^k}x} \right)$$ where $$x \in R$$ and $$k \ge \,1.$$

Then $${f_4}\left( x \right) - {f_6}\left( x \right)\,\,$$ equals :

A. $${1 \over 4}$$
B. $${1 \over 12}$$
C. $${1 \over 6}$$
D. $${1 \over 3}$$

**Answer:** B

<details><summary>Solution</summary>

Let $${f_k}\left( x \right) = {1 \over k}\left( {{{\sin }^k}x + {{\cos }^k}.x} \right)$$

Consider 

$${f_4}\left( x \right) - {f_6}\left( x \right)  $$

$$=$$ $${1 \over 4}\left( {{{\sin }^4}x + {{\cos }^4}x} \right) - {1 \over 6}\left( {{{\sin }^6}x + {{\cos }^6}x} \right)$$

$$ = {1 \over 4}\left[ {1 - 2{{\sin }^2}x{{\cos }^2}x} \right] - {1 \over 6}\left[ {1 - 3{{\sin }^2}x{{\cos }^2}x} \right]$$

$$ = {1 \over 4} - {1 \over 6} = {1 \over {12}}$$

</details>

---

### Q213. (JEE MAIN 2014 · medium)

A bird is sitting on the top of a vertical pole $$20$$ m high and its elevation from a point $$O$$ on the ground is $${45^ \circ }$$. It files off horizontally straight away from the point $$O$$. After one second, the elevation of the bird from $$O$$ is reduced to $${30^ \circ }$$. Then the speed (in m/s) of the bird is :

A. $$20\sqrt 2 $$
B. $$20\left( {\sqrt 3  - 1} \right)$$
C. $$40\left( {\sqrt 2  - 1} \right)$$
D. $$40\left( {\sqrt 3  - \sqrt 2 } \right)$$

**Answer:** B

<details><summary>Solution</summary>

Let the speed be $$y$$ $$m/sec$$. 

Let $$AC$$ be the vertical pole of height $$20$$ $$m.$$

Let $$O$$ be the point on the ground such that $$\angle AOC = {45^ \circ }$$

Let $$OC = x$$

![](https://imagex.cdn.examgoal.net/5X2yNBP1WUpAUL9Kx/8arwWvOlt1fzz8dCtWNHhwhLNCdPo/nzSF6bqm3nheS0iSiKxp7V/image.png) 

Time $$t=1$$ $$s$$ 

From $$\Delta AOC,\,\,\tan {45^ \circ } = {{20} \over x}\,\,\,\,\,\,\,.....\left( i \right)$$

and from  $$\Delta BOD,\,\,\tan {30^ \circ } = {{20} \over {x + y}}...\left( {ii} \right)$$

From $$(i)$$ and $$(ii),$$ we have $$x=20$$

and $${1 \over {\sqrt 3 }} = {{20} \over {x + y}}$$

$$ \Rightarrow {1 \over {\sqrt 3 }} = {{20} \over {20 + y}}$$

$$ \Rightarrow 20 + y = 20\sqrt 3 $$

So, $$y = 20\left( {\sqrt 3  - 1} \right)\,\,i.e.,$$

speed $$ = 20\left( {\sqrt 3  - 1} \right)m/s$$

</details>

---

### Q214. (JEE ADVANCED 2014 · medium)

For  $$x \in \left( {0,\pi } \right),$$ the equation $$\sin x + 2\sin 2x - \sin 3x = 3$$ has

A. infinitely many solutions
B. three solutions
C. one solution
D. no solution

**Answer:** D

<details><summary>Solution</summary>

$$\begin{aligned}
& \text { Given, } \sin x+2 \sin 2 x-\sin 3 x=3 \quad \text{... (i)}\\
& \Rightarrow \quad-[\sin 3 x-\sin x]+2 \sin 2 x=3
\end{aligned}$$

We know

$$\begin{aligned}
& \sin \mathrm{C}-\sin \mathrm{D}=2 \cos \left(\frac{\mathrm{C}+\mathrm{D}}{2}\right) \cdot \sin \left(\frac{\mathrm{C}-\mathrm{D}}{2}\right) \\
& \text { and } \sin 2 \theta=2 \sin \theta \cdot \cos \theta \\
& \therefore-2 \cos \left(\frac{3 x+x}{2}\right) \cdot \sin \left(\frac{3 x-x}{2}\right)+2 \cdot 2 \sin x \cdot \cos x=3 \\
& \Rightarrow \quad-2 \cos 2 x \cdot \sin x+4 \sin x \cdot \cos x=3 \\
& \Rightarrow \quad-2 \sin x[\cos 2 x-2 \cos x]=3 \\
& \Rightarrow \quad-2 \sin x\left[2 \cos ^2 x-1-2 \cos x\right]=3 \\
& \Rightarrow \quad-4 \sin x\left[\cos ^2 x-2 \cdot \frac{1}{2} \cos x+\left(\frac{1}{2}\right)^2-\left(\frac{1}{2}\right)^2-\frac{1}{2}\right]=3
\end{aligned}$$

$$\begin{array}{lr}
\Rightarrow & -4 \sin x\left[\left(\cos x-\frac{1}{2}\right)^2-\frac{3}{4}\right]=3 \\
\Rightarrow & -4 \sin x\left(\cos x-\frac{1}{2}\right)^2+3 \sin x=3 \\
\Rightarrow & 3 \sin x-3=4 \sin x\left(\cos x-\frac{1}{2}\right)^2
\end{array}$$

Draw the graph of $$y=3 \sin x-3$$ and $$y=\left(\cos x-\frac{1}{2}\right)^2$$ in the interval $$x \in(0, \pi)$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1lzqlawqr/f137155a-7e03-421d-a7c0-728200ad2886/e0338930-5870-11ef-878d-7f9d967e4420/file-jaoe38c1lzqlawqs.png)

It is clear that the graphs $$y=3 \sin x-3$$ and $$y=\left(\cos x-\frac{1}{2}\right)$$ does not intersect in $$x \in(0, \pi)$$ Hence, the given equation $$\sin x+2 \sin 2 x-\sin 3 x=3$$ does not have any solution in the interval $$x \in(0, \pi)$$

Hint:

(i) Recall the formula $$\sin 2 x=2 \sin x \cdot \cos x, \cos 2 x=2 \cos ^2 x-1$$ and $$\sin \mathrm{C}-\sin \mathrm{D}=2 \cos \left(\frac{\mathrm{C}+\mathrm{D}}{2}\right) \cdot \sin \left(\frac{\mathrm{C}-\mathrm{D}}{2}\right)$$

(ii) The number of point of intersection of graphs of $$y=f(x)$$ and $$y=g(x)$$ is equal to the number of solution of $$f(x)=g(x)$$ in the given interval.

</details>

---

### Q215. (JEE ADVANCED 2014 · medium)

In a triangle the sum of two sides is $$x$$ and the product of the same sides is $$y$$. If $${x^2} - {c^2} = y$$, where $$c$$ is the third side of the triangle, then the ratio of the in radius to the circum-radius of the triangle is

A. $${{3y} \over {2x\left( {x + c} \right)}}$$
B. $${{3y} \over {2c\left( {x + c} \right)}}$$
C. $${{3y} \over {4x\left( {x + c} \right)}}$$
D. $${{3y} \over {4c\left( {x + c} \right)}}$$

**Answer:** B

<details><summary>Solution</summary>

Let $$a, b, c$$ are the sides of a triangle

And $$\quad a+b=x, a b =y$$

Given, $$\quad x^2-c^2 =y$$

$$\begin{array}{lrl}
\Rightarrow & (x+c)(x-c) & =y \\
\Rightarrow & (a+b+c)(a+b-c) & =y \\
\Rightarrow & 2 s(2 s-2 c) & =y \\
\Rightarrow & s(s-c) & =\frac{y}{4} \quad \text{... (i)}\\
\Rightarrow & \frac{s(s-c)}{y} & =\frac{1}{4}
\end{array}$$

$$\begin{array}{ll}
\Rightarrow & \frac{s(s-c)}{a b}=\frac{1}{4} \\
\Rightarrow & \cos ^2 \frac{C}{2}=\frac{1}{4} \\
\Rightarrow & \cos \frac{C}{2}= \pm \frac{1}{2} \\
\Rightarrow & \frac{C}{2}=\frac{\pi}{3}, \frac{2 \pi}{3} \\
\Rightarrow & \mathrm{C}=\frac{2 \pi}{3}, \frac{4 \pi}{3}
\end{array}$$

$$\because \quad C=\frac{4 \pi}{3}$$ is impossible in a triangle

$$\therefore \quad C=\frac{2 \pi}{3}$$

Now, $$\frac{r}{\mathrm{R}}=\frac{(s-c) \tan \frac{\mathrm{C}}{2}}{\frac{c}{2 \sin \mathrm{C}}}$$

$$\begin{aligned}
\Rightarrow \quad \frac{r}{\mathrm{R}} & =\frac{(s-c) \cdot \tan \frac{\pi}{3}}{\frac{c}{2 \sin \frac{2 \pi}{3}}} \\
\Rightarrow \quad \frac{r}{\mathrm{R}} & =\frac{\frac{y}{4 s} \cdot \sqrt{3}}{\frac{c}{2 \cdot \frac{\sqrt{3}}{2}}} \quad \left[(s-c)=\frac{y}{4 s} \text { from equation (i) }\right]
\end{aligned}$$

$$\begin{aligned}
& \Rightarrow \quad \frac{r}{\mathrm{R}}=\frac{3 y}{2 \cdot 2 s \cdot c} \\
& \Rightarrow \quad \frac{r}{\mathrm{R}}=\frac{3 y}{2(a+b+c) c} \\
& \Rightarrow \quad \frac{r}{\mathrm{R}}=\frac{3 y}{2(x+c) \cdot c}
\end{aligned}$$

Hint:

$$\Rightarrow$$ In a triangle $$\triangle \mathrm{ABC}$$

(i) $$r=(\mathrm{s}-c) \tan \frac{\mathrm{C}}{2}, \mathrm{R}=\frac{c}{2 \sin \mathrm{C}}$$

(ii) $$\cos \frac{c}{2}=\sqrt{\frac{s(s-c)}{a b}}, s=\frac{a+b+c}{2}$$

</details>

---

### Q216. (JEE MAIN 2013 · easy)

The expression $${{\tan {\rm A}} \over {1 - \cot {\rm A}}} + {{\cot {\rm A}} \over {1 - \tan {\rm A}}}$$  can be written as:

A. $$\sin {\rm A}\,\cos {\rm A} + 1$$
B. $$\,\sec {\rm A}\,\cos ec{\rm A} + 1$$
C. $$\tan {\rm A} + \cot {\rm A}$$
D. $$\sec {\rm A} + \cos ec{\rm A}$$

**Answer:** B

<details><summary>Solution</summary>

Given expression can be written as 

$${{\sin A} \over {\cos A}} \times {{sin\,A} \over {\sin A - \cos A}} + {{\cos A} \over {\sin A}} \times {{\cos A} \over {\cos A - sin\,A}}$$

(As $$\tan A = {{\sin A} \over {\cos A}}$$ and $$\cot A = {{\cos A} \over {\sin A}}$$ )

$$ = {1 \over {\sin A - \cos A}}\left\{ {{{{{\sin }^3}A - {{\cos }^3}A} \over {\cos A\sin A}}} \right\}$$

$$ = {{{{\sin }^2}A + \sin A\cos A + {{\cos }^2}\,A} \over {\sin A\cos A}}$$

$$ = 1 + \sec\, A{\mathop{\rm cosec}\nolimits} \,A$$

</details>

---

### Q217. (JEE MAIN 2013 · medium)

$$ABCD$$ is a trapezium such that $$AB$$ and $$CD$$ are parallel and $$BC \bot CD.$$ If $$\angle ADB = \theta ,\,BC = p$$ and $$CD = q,$$ then AB is equal to:

A. $${{\left( {{p^2} + {q^2}} \right)\sin \theta } \over {p\cos \theta  + q\sin \theta }}$$
B. $${{{p^2} + {q^2}\cos \theta } \over {p\cos \theta  + q\sin \theta }}$$
C. $${{{p^2} + {q^2}} \over {{p^2}\cos \theta  + {q^2}\sin \theta }}$$
D. $${{\left( {{p^2} + {q^2}} \right)\sin \theta } \over {{{\left( {p\cos \theta  + q\sin \theta } \right)}^2}}}$$

**Answer:** A

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/LqRZKYAULeONEALJk/uc5zeqaYEmJUE0OVvgl0PZypM9k7s/MXTeR8SutyYP9sDb3ucRq7/image.png)

From Sine Rule 

$${{AB} \over {\sin \theta }} = {{\sqrt {{p^2} + {q^2}} } \over {\sin \left( {\pi  - \left( {\theta  + \alpha } \right)} \right)}}$$

$$AB = {{\sqrt {{p^2} + {q^2}} \sin \theta } \over {\sin \theta \cos \alpha  + \cos \theta \sin \alpha }}$$ 

$$ = {{\left( {{p^2} + {q^2}} \right)\sin \theta } \over {q\sin \theta  + p\cos \theta }}$$ 

(As $$\cos \alpha  = {q \over {\sqrt {{p^2} + {q^2}} }}$$ and $$\sin \alpha  = {p \over {\sqrt {{p^2} + {q^2}} }}$$ )

</details>

---

### Q218. (JEE ADVANCED 2013 · medium)

The number of points in $$\left( { - \infty \,\infty } \right),$$ for which $${x^2} - x\sin x - \cos x = 0,$$ is

A. 6
B. 4
C. 2
D. 0

**Answer:** C

<details><summary>Solution</summary>

$$\text { We know the graph of } y=x \sin x \text { is }$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1lzseexo2/3719954a-fd42-4171-8e7b-559ba02da2a2/818c1d20-596f-11ef-8926-392951cb4beb/file-jaoe38c1lzseexo3.png)

And the graph of $$y=\cos x$$ is

![](https://app-content.cdn.examgoal.net/image/jaoe38c1lzseg6xz/ae64ee86-e25d-457f-9137-64e7a70fcba1/a4858370-596f-11ef-b18f-f1ccffaa7b8c/file-jaoe38c1lzseg6y0.png)

Now add the graph of $$y=x \sin x$$ and $$y=\cos x$$ and also draw the graph of $$y=x^2$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1lzsehmsb/06d21b0f-cca2-46fc-a21f-3348d7e79e52/cc9196b0-596f-11ef-b18f-f1ccffaa7b8c/file-jaoe38c1lzsehmsc.png)

It is clear that the graph of $$y=x^2$$ and $$y=x \sin x +\cos x$$ intersect at two points

$$\therefore$$ The equation $$x^2=x \sin x+x$$ satisfy for two values of $$x$$.

Hints:

(i) Recall the graph of $$y=x \sin x, y=\cos x$$ and $$y=x^2$$.

(ii) Recall the method of addition of two graphs.

(iii) The number of point of intersection of graphs of $$y=f(x)$$ and $$y=g(x)$$ is equal to the number of solution of $$f(x)=g(x)$$

</details>

---

### Q219. (JEE ADVANCED 2013 · medium)

Let $$f\left( x \right) = x\sin \,\pi x,\,x > 0.$$ Then for all natural numbers $$n,\,f'\left( x \right)$$ vanishes at

A. A unique point in the interval $$\left( {n,\,n + {1 \over 2}} \right)$$
B. A unique point in the interval $$\left( {n + {1 \over 2},n + 1} \right)$$
C. A unique point in the interval $$\left( {n,\,n + 1} \right)$$
D. Two points in the interval $$\left( {n,\,n + 1} \right)$$

**Answer:** B

<details><summary>Solution</summary>

Given, ,$$f(x)=x \cdot \sin \pi x, x>0$$

$$\Rightarrow \quad f^{\prime}(x)=1 \cdot \sin \pi x+x \cdot \pi \cos \pi x$$

Apply $$f^{\prime}(x)=0$$

$$\begin{aligned}
& \Rightarrow \sin \pi x+\pi x \cos \pi x=0 \\
& \Rightarrow \sin \pi x=-\pi x \cos \pi x \\
& \Rightarrow \frac{\sin \pi x}{\cos \pi x}=-\pi x \\
& \Rightarrow \tan \pi x=-\pi x
\end{aligned}$$

Draw the graph of $$y=\tan \pi x$$ and $$y=-\pi x$$ for $$x>0$$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1lzskr04h/20c8fe07-6ddd-44c7-941e-fe8900982d3d/47eddd10-5988-11ef-a03a-131eacf90cca/file-jaoe38c1lzskr04i.png)

It is clear that $$y=\tan \pi x$$ and $$y=-\pi x$$ intersect at a unique point if $$\frac{1}{2} < x < 1$$ as $$\frac{3}{2} < x < 2$$ as $$\frac{5}{2} < x < 3$$ or.....

So, $$y=\tan \pi x$$ and $$y=-\pi x$$ intersect at a unique point is $$x \in\left(n+\frac{1}{2}, n+1\right)$$ as $$(n, n+1)$$.

Hints:

The number of point of intersection of graphs of $$y=f(x)$$ and $$y=g(x)$$ is equal to the number of solution of $$f(x)=g(x)$$

</details>

---

### Q220. (JEE ADVANCED 2013 · medium)

In a triangle $$PQR$$, $$P$$ is the largest angle and $$\cos P = {1 \over 3}$$. Further the incircle of the triangle touches the sides $$PQ$$, $$QR$$ and $$RP$$ at $$N,L$$ and $$M$$ respectively, such that the lengths of $$PN, QL$$ and $$RM$$ are consecutive even integers. Then possible length(s) of the side(s) of the triangle is (are)

A. $$16$$
B. $$18$$
C. $$24$$
D. $$22$$

**Answer:** B

<details><summary>Solution</summary>

![](https://app-content.cdn.examgoal.net/image/jaoe38c1lzryfknz/d7a51e73-97b9-4d3d-9b7f-04efd8a69440/013efef0-5931-11ef-8186-a7426c236a15/file-jaoe38c1lzryfko0.png)

For the above circle PN and PM are its pair of tangents. So, its length are equal i.e. $$|\mathrm{PN}|=|\mathrm{PM}| \text {. }$$

Similarly $$|\mathrm{QL}|=|\mathrm{QN}|$$ and $$|\mathrm{RL}|=|\mathrm{RM}|$$

Let $$|\mathrm{PN}|=|\mathrm{PM}|=x,|\mathrm{QL}|=|\mathrm{QN}|=y$$ and
$$|R L|=|R M|=z$$

Given $$|\mathrm{PN}|,|\mathrm{QL}|$$ and $$|\mathrm{RM}|$$ are consecutive even integer

$$\therefore \quad x=2 n, y=2 n+2 \text { and } z=2 n+4$$

Given, $$\cos P=\frac{1}{3}$$

$$\begin{aligned}
& \Rightarrow \quad \frac{(4 n+4)^2+(4 n+2)^2-(4 n+6)^2}{2(4 n+4)(4 n+2)}=\frac{1}{3} \\
& \left(16 n^2+16+32 n\right)+\left(16 n^2+4+16 n\right) \\
& \Rightarrow \frac{-\left(16 n^2+36+48 n\right)}{32 n^2+48 n+16}=\frac{1}{3} \\
& \Rightarrow \quad 48 n^2-48=32 n^2+48 n+16 \\
& \Rightarrow \quad 16 n^2-48 n-64=0 \\
& \Rightarrow \quad n^2-3 n-4=0 \\
& \Rightarrow \quad n^2-4 n+n-4=0 \\
& \Rightarrow \quad(n-4)(n+1)=0 \\
& \Rightarrow \quad n=4 \\
\end{aligned}$$

$$\begin{aligned}
& \text { Now }|P Q|=4 n+2=18,|Q R|=4 n+6=22 \\
& \text { and }|R P|=4 n+4=20
\end{aligned}$$

Hints :

(i) Recall cosine rule in a triangle $$\triangle \mathrm{ABC}$$,

$$\begin{aligned}
& \cos \mathrm{A}=\frac{b^2+c^2-a^2}{2 b c}, \cos \mathrm{B}=\frac{c^2+a^2-b^2}{2 c a} \\
\text{and} \quad &  \cos \mathrm{C}=\frac{a^2+b^2-c^2}{2 a b}\end{aligned}$$

(ii) Three consecutive even integers are $$2 n, 2 n +2,2 n+4$$ where $$n$$ is an integer.

</details>

---

### Q221. (JEE MAIN 2012 · medium)

In a $$\Delta PQR,{\mkern 1mu} {\mkern 1mu} {\mkern 1mu} $$  If $$3{\mkern 1mu} \sin {\mkern 1mu} P + 4{\mkern 1mu} \cos {\mkern 1mu} Q = 6$$  and $$4\sin Q + 3\cos P = 1,$$ then the angle R is equal to :

A. $${{5\pi } \over 6}$$
B. $${{\pi } \over 6}$$
C. $${{\pi } \over 4}$$
D. $${{3\pi } \over 4}$$

**Answer:** B

<details><summary>Solution</summary>

Given $$3$$ $$\sin \,P + 4\cos Q = 6$$ $$\,\,\,\,\,\,\,\,...\left( i \right)$$

$$4\sin Q + 3\cos P = 1\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,...\left( {ii} \right)$$

Squaring and adding $$(i)$$ & $$(ii)$$  we get

$$9\,{\sin ^2}P + 16{\cos ^2}Q + 24\sin P\cos Q$$

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\, + 16\,{\sin ^2}Q + 9{\cos ^2}P + 24\sin Q\cos P$$

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,$$ $$ = 36 + 1 = 37$$

$$ \Rightarrow 9\left( {{{\sin }^2}p + {{\cos }^2}P} \right) + 16\left( {{{\sin }^2}Q + {{\cos }^2}q} \right)$$

$$\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\, + 24\left( {\sin P\cos Q + \cos P\sin Q} \right) = 37$$

$$ \Rightarrow 9 + 16 + 24\sin \left( {P + Q} \right) = 37$$

[ As $${\sin ^2}\theta  + {\cos ^2}\theta  = 1$$ and 

$$\sin A\cos B + \cos A\sin B$$ $$ = \sin \left( {A + B} \right)$$ ]

$$ \Rightarrow \sin \left( {P + Q} \right) = {1 \over 2}$$

$$ \Rightarrow P + Q = {\pi  \over 6}$$ or $${{5\pi } \over 6}$$

$$ \Rightarrow R = {{5\pi } \over 6}$$ or $${\pi  \over 6}$$

(as $$P + Q + R = \pi $$ )

If $$R = {{5\pi } \over 6}$$ then $$0 < P,Q < {\pi  \over 6}$$

$$ \Rightarrow \cos Q < 1$$ and $$\sin P < {1 \over 2}$$

$$ \Rightarrow 3\sin P + 4\cos Q < {{11} \over 2}$$ which is not true.

So $$R = {\pi  \over 6}$$

</details>

---

### Q222. (JEE ADVANCED 2012 · hard)

Let $$\theta ,\,\varphi \, \in \,\left[ {0,2\pi } \right]$$ be such that 

$$2\cos \theta \left( {1 - \sin \,\varphi } \right) = {\sin ^2}\theta \,\,\left( {\tan {\theta  \over 2} + \cot {\theta  \over 2}} \right)\cos \varphi  - 1,\,\tan \left( {2\pi  - \theta } \right) > 0$$ and $$ - 1 < \sin \theta \, <  - {{\sqrt 3 } \over 2},$$ 
then $$\varphi $$  cannot satisfy

A. $$0 < \varphi  < {\pi  \over 2}$$
B. $${\pi  \over 2} < \varphi  < {{4\pi } \over 3}$$
C. $${{4\pi } \over 3} < \varphi  < {{3\pi } \over 2}$$
D. $${{3\pi } \over 2} < \varphi  < 2\pi $$

**Answer:** C

<details><summary>Solution</summary>

Given, $$\tan (2 \pi-\theta)>0$$

$$\begin{aligned}
& \Rightarrow 0Also, $$-1$$\Rightarrow \frac{3 \pi}{2}From (i) and (ii),

$$\Rightarrow \theta \in\left(\frac{3 \pi}{2}, \frac{5 \pi}{3}\right)\quad \text{... (iii)}$$

Now,

$$\begin{aligned}
& 2 \cos \theta(1-\sin \phi)=\sin ^2 \theta\left(\tan \frac{\theta}{2}+\cot \frac{\theta}{2}\right) \cos \phi-1 \\
& \Rightarrow 2 \cos \theta(1-\sin \phi) \\
& =\sin ^2 \theta\left(\frac{\sin \frac{\theta}{2}}{\cos \frac{\theta}{2}}+\frac{\cos \frac{\theta}{2}}{\sin \frac{\theta}{2}}\right) \cos \phi-1 \\
& \Rightarrow 2 \cos \theta(1-\sin \phi) \\
& =\sin ^2 \theta\left(\frac{\sin ^2 \frac{\theta}{2}+\cos ^2 \frac{\theta}{2}}{\sin \frac{\theta}{2} \cos \frac{\theta}{2}}\right) \cos \phi-1
\end{aligned}$$

$$\begin{aligned}
& \Rightarrow \quad 2 \cos \theta(1-\sin \phi) \\
&=\sin \theta \cdot \sin \theta\left(\frac{1}{\sin \frac{\theta}{2} \cos \frac{\theta}{2}}\right) \cos \phi-1
\end{aligned}$$

$$\begin{aligned}
& \Rightarrow \quad 2 \cos (1-\sin \phi)=\frac{2 \sin \frac{\theta}{2} \cos \frac{\theta}{2} \cdot \cos \phi \cdot \sin \theta}{\sin \frac{\theta}{2} \cos \frac{\theta}{2}}-1 \\
& \Rightarrow \quad 2 \cos \theta(1-\sin \phi)=2 \sin \theta \cos \phi-1 \\
& \Rightarrow \quad 2 \cos \theta+1=2 \sin (\theta+\phi) \\
& \text { As } \theta \in\left(\frac{3 \pi}{2}, \frac{5 \pi}{3}\right) \quad \text{[from (iii)]}\\
& \Rightarrow 2 \cos \theta+1 \in(1,2) \\
& \Rightarrow 1$$\begin{aligned}
& \text { Now, } \theta, \phi \in[0,2 \pi] \\
& \theta+\phi \in[0,4 \pi] \\
& \Rightarrow \theta+\phi \in\left(\frac{\pi}{6}, \frac{5 \pi}{6}\right) \text { or } \theta+\phi \in\left(\frac{13 \pi}{6}, \frac{17 \pi}{6}\right) \\
& \Rightarrow \frac{\pi}{6}-\theta<\phi<\frac{5 \pi}{6}-\theta \text { or } \frac{13 \pi}{6}-\theta<\phi<\frac{17 \pi}{6}-\theta \\
& \Rightarrow \phi \in\left(-\frac{3 \pi}{2}, \frac{-2 \pi}{3}\right) \cup\left(\frac{2 \pi}{3}, \frac{7 \pi}{6}\right) \\
& {\left[\because \theta \in\left(\frac{3 \pi}{2}, \frac{5 \pi}{3}\right)\right] }
\end{aligned}$$

</details>

---

### Q223. (JEE ADVANCED 2012 · medium)

Let $$PQR$$ be a triangle of area $$\Delta $$ with $$a=2$$, $$b = {7 \over 2}$$ and $$c = {5 \over 2}$$; where $$a, b,$$ and $$c$$ are the lengths of the sides of the triangle opposite to the angles at $$P.Q$$ and $$R$$ respectively. Then $${{2\sin P - \sin 2P} \over {2\sin P + \sin 2P}}$$ equals.

A. $${3 \over {4\Delta }}$$
B. $${45 \over {4\Delta }}$$
C. $${\left( {{3 \over {4\Delta }}} \right)^2}$$
D. $${\left( {{45 \over {4\Delta }}} \right)^2}$$

**Answer:** C

<details><summary>Solution</summary>

Given, $$\Delta$$ be the area of $$\triangle \mathrm{PQR}$$ of side length

$$\begin{gathered}
a=2, b=\frac{7}{2} \text { and } c=\frac{5}{2} \\
\Rightarrow s=\frac{a+b+c}{2}=\frac{2+\frac{7}{2}+\frac{5}{2}}{2}=4
\end{gathered}$$

$$\begin{aligned}
\text { Now, } & \frac{2 \sin \mathrm{P}-\sin 2 \mathrm{P}}{2 \sin \mathrm{P}+\sin 2 \mathrm{P}} \\
&=\frac{2 \sin \mathrm{P}-2 \sin \mathrm{P} \cdot \cos \mathrm{P}}{2 \sin \mathrm{P}+2 \sin \mathrm{P} \cdot \cos \mathrm{P}} \\
& \quad(\sin 2 \theta=2 \sin \theta \cdot \cos \theta)
\end{aligned}$$

$$\begin{aligned}
& =\frac{1-\cos \mathrm{P}}{1+\cos \mathrm{P}} \\
& =\frac{1-\left(1-2 \sin ^2 \frac{\mathrm{P}}{2}\right)}{1+\left(2 \cos ^2 \frac{\mathrm{P}}{2}-1\right)} \\
& \quad\left(\cos 2 \theta=2 \cos ^2 \theta-1=1-2 \sin ^2 \theta\right) \\
& =\tan ^2 \frac{\mathrm{P}}{2} \\
& =\left(\sqrt{\left.\frac{(s-b)(s-c)}{s(s-a)}\right)^2}\right. \\
& =\left(\frac{(s-b)(s-c)}{\sqrt{s(s-a)(s-b)(s-c)}}\right)^2
\end{aligned}$$

$$\begin{aligned}
& =\left(\frac{(s-b)(s-c)}{\Delta}\right)^2 \\
& \therefore \quad(\Delta=\sqrt{s(s-a)(s-b)(s-c)}) \\
& =\frac{\left(4-\frac{7}{2}\right)^2\left(4-\frac{5}{2}\right)^2}{\Delta^2} \\
& =\frac{9}{16 \Delta^2} \\
& =\left(\frac{3}{4 \Delta}\right)^2
\end{aligned}$$

</details>

---

### Q224. (JEE MAIN 2011 · medium)

If $$A = {\sin ^2}x + {\cos ^4}x,$$ then for all real $$x$$:

A. $${{13} \over {16}} \le A \le 1$$
B. $$1 \le A \le 2$$
C. $${3 \over 4} \le A \le {{13} \over {16}}$$
D. $${{3} \over {4}} \le A \le 1$$

**Answer:** D

<details><summary>Solution</summary>

$$A = {\sin ^2}x + {\cos ^4}x$$

$$ = {\sin ^2}x + {\cos ^2}x\left( {1 - {{\sin }^2}x} \right)$$

$$ = {\sin ^2}x + {\cos ^2}x - {1 \over 4}{\left( {2\sin x.\cos x} \right)^2}$$

$$ = 1 - {1 \over 4}{\sin ^2}\left( {2x} \right)$$

Now $$0 \le {\sin ^2}\left( {2x} \right) \le 1$$

$$ \Rightarrow 0 \ge  - {1 \over 4}{\sin ^2}\left( {2x} \right) \ge  - {1 \over 4}$$ 

$$ \Rightarrow 1 \ge 1 - {1 \over 4}{\sin ^2}\left( {2x} \right) \ge 1 - {1 \over 4}$$ 

$$ \Rightarrow 1 \ge A \ge {3 \over 4}$$

</details>

---

### Q225. (JEE ADVANCED 2011 · easy)

Let $$P = \{ \theta :\sin \theta  - \cos \theta  = \sqrt 2 \cos \theta \} $$ and $$Q = \{ \theta :\sin \theta  + \cos \theta  = \sqrt 2 \sin \theta \} $$ be two sets. Then

A. $$P \subset Q$$ and $$Q - P \ne \emptyset $$
B. $$Q \not\subset P$$
C. $$P \not\subset Q$$
D. $$P = Q$$

**Answer:** D

<details><summary>Solution</summary>

$$P = \{ \theta :\sin \theta  - \cos \theta  = \sqrt 2 \cos \theta \} $$

$$ \Rightarrow \cos \theta \left( {\sqrt 2  + 1} \right) = \sin \theta $$

$$ \Rightarrow \tan \theta  = \sqrt 2  + 1$$ ..... (i)

$$Q = \{ \theta :\sin \theta  + \cos \theta  = \sqrt 2 \sin \theta \} $$

$$ \Rightarrow \sin \theta \left( {\sqrt 2  - 1} \right) = \cos \theta $$

$$ \Rightarrow \tan \theta  = {1 \over {\sqrt 2  - 1}} \times {{\sqrt 2  + 1} \over {\sqrt 2  + 1}}$$

$$ = \left( {\sqrt 2  + 1} \right)$$ ...... (ii)

$$\therefore$$ $$P = Q$$

</details>

---

### Q226. (JEE ADVANCED 2011 · hard)

The positive integer value of $$n\, > \,3$$ satisfying the equation $${1 \over {\sin \left( {{\pi  \over n}} \right)}} = {1 \over {\sin \left( {{{2\pi } \over n}} \right)}} + {1 \over {\sin \left( {{{3\pi } \over n}} \right)}}$$ is


**Answer:** 7

<details><summary>Solution</summary>

We have,

$${1 \over {\sin (\pi /n)}} - {1 \over {\sin (3\pi /n)}} = {1 \over {\sin (2\pi /n)}}$$

$$ \Rightarrow {{\sin (3\pi /n) - \sin (\pi /n)} \over {\sin (\pi /n)\sin (3\pi /n)}} = {1 \over {\sin (2\pi /n)}}{{(2\sin (\pi /n)\cos (2\pi /n))\sin (2\pi /n)} \over {\sin (\pi /n)\sin (3\pi /n)}} = 1$$

$$ \Rightarrow \sin {{4\pi } \over n} = \sin {{3\pi } \over n} \Rightarrow {{4\pi } \over n} + {{3\pi } \over n} = \pi  \Rightarrow n = 7$$

</details>

---

### Q227. (JEE MAIN 2010 · medium)

Let $$\cos \left( {\alpha  + \beta } \right) = {4 \over 5}$$ and $$\sin \,\,\,\left( {\alpha  - \beta } \right) = {5 \over {13}},$$ where $$0 \le \alpha ,\,\beta  \le {\pi  \over 4}.$$ 

Then $$tan\,2\alpha $$ =

A. $${56 \over 33}$$
B. $${19 \over 12}$$
C. $${20 \over 7}$$
D. $${25 \over 16}$$

**Answer:** A

<details><summary>Solution</summary>

$$\cos \left( {\alpha  + \beta } \right) = {4 \over 5} \Rightarrow \tan \left( {\alpha  + \beta } \right) = {3 \over 4}$$

$$\sin \left( {\alpha  - \beta } \right) = {5 \over {13}} \Rightarrow \tan \left( {\alpha  - \beta } \right) = {5 \over {12}}$$

$$\tan 2\alpha  = \tan \left[ {\left( {\alpha  + \beta } \right) + \left( {\alpha  - \beta } \right)} \right]$$

$$ = {{{3 \over 4} + {5 \over {12}}} \over {1 - {3 \over 4}.{5 \over {12}}}} = {{56} \over {33}}$$

</details>

---

### Q228. (JEE MAIN 2010 · medium)

For a regular polygon, let $$r$$ and $$R$$ be the radii of the inscribed and the circumscribed circles. A $$false$$ statement  among the following is :

A. There is a regular polygon with $${r \over R} = {1 \over {\sqrt 2 }}$$
B. There is a regular polygon with $${r \over R} = {2 \over 3}$$
C. There is a regular polygon with $${r \over R} = {{\sqrt 3 } \over 2}$$
D. There is a regular polygon with $${r \over R} = {1 \over 2}$$

**Answer:** B

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/6EQMGl3XwmTZh28dd/xEAKckW0u6GG0IoH5rXonH7WfwgdR/DlbKOpuc2Np8qqUpFgUvF6/image.png)

If $$O$$ is center of polygon and 

$$AB$$ is one of the side, then by figure

$$\cos {\pi  \over n} = {r \over R}$$

$$ \Rightarrow {r \over R} = {1 \over 2},{1 \over {\sqrt 2 }},{{\sqrt 3 } \over 2}\,\,for$$ 

$$n = 3,4,6$$ respectively.

</details>

---

### Q229. (JEE ADVANCED 2010 · hard)

The number of all possible values of $$\theta $$ where $$0 < \theta  < \pi ,$$ for which the system of equations
$$$\left( {y + z} \right)\cos {\mkern 1mu} 3\theta  = \left( {xyz} \right){\mkern 1mu} \sin 3\theta $$$
$$$x\sin 3\theta  = {{2\cos 3\theta } \over y} + {{2\sin 3\theta } \over z}$$$
$$$\left( {xyz} \right){\mkern 1mu} \sin 3\theta  = \left( {y + 2z} \right){\mkern 1mu} \cos 3\theta  + y{\mkern 1mu} sin3\theta $$$
have a solution $$\left( {{x_0},{y_0},{z_0}} \right)$$ with $${y_0}{z_0}{\mkern 1mu}  \ne {\mkern 1mu} 0,$$ is


**Answer:** 3

<details><summary>Solution</summary>

View the equation in xyz, y and t.

We have,

$$(xyz)\sin 3\theta  - y\cos 3\theta  - z\cos 3\theta  = 0$$

$$(xyz)\sin 3\theta  - 2y\sin 3\theta  - 2z\cos 3\theta  = 0$$

$$(xyz)\sin 3\theta  - y(\cos 3\theta  + \sin 3\theta ) - 2z\cos 3\theta  = 0$$

$$xyz \ne 0$$

Hence, the equation has non-trivial solution which gives

$$\left| {\matrix{
   {\sin 3\theta } & { - \cos 3\theta } & { - \cos 3\theta }  \cr 
   {\sin 3\theta } & { - 2\sin 3\theta } & { - 2\cos 3\theta }  \cr 
   {\sin 3\theta } & { - (\cos 3\theta  + \sin 3\theta )} & { - 2\cos 3\theta }  \cr 

 } } \right| = 0$$

$$ \Rightarrow \sin 3\theta \cos 3\theta (\sin 3\theta  - \cos 3\theta ) = 0$$

$$ \Rightarrow \sin 3\theta  = 0$$ then $$xyz = 0$$ (not possible)

$$\cos 3\theta  = 0$$ not possible

$$\sin 3\theta  = \cos 3\theta  \Rightarrow \tan 3\theta  = 1$$

$$3\theta  = n\pi  + {\pi  \over 4},n \in z$$

$$\theta  = {{n\pi } \over 3} + {\pi  \over {12}}$$ ; $$\theta  = {\pi  \over {12}},{{5\pi } \over {12}},{{9\pi } \over {12}}$$

Thus there are 3 solutions.

</details>

---

### Q230. (JEE ADVANCED 2010 · medium)

The number of values of $$\theta $$  in the interval, $$\left( { - {\pi  \over 2},\,{\pi  \over 2}} \right)$$ such 
that$$\,\theta  \ne {{n\pi } \over 5}$$ for $$n = 0,\, \pm 1,\, \pm 2$$ and $$\tan \,\theta  = \cot \,5\theta \,$$ as well as $$\sin \,2\theta  = \cos \,4 \theta $$ is


**Answer:** 3 

<details><summary>Solution</summary>

Given, $$\tan \theta  = \cot 5\theta $$

$$ \Rightarrow \tan \theta  = \tan \left( {{\pi  \over 2} - 5\theta } \right)$$

$$ \Rightarrow {\pi  \over 2} - 5\theta  = n\pi  + \theta $$

$$ \Rightarrow 6\theta  = {\pi  \over 2} - {{n\pi } \over 6}$$

$$ \Rightarrow \theta  = {\pi  \over {12}} - {{n\pi } \over 6}$$

Also $$\cos 4\theta  = \sin 2\theta  = \cos \left( {{\pi  \over 2} - 2\theta } \right)$$

$$ \Rightarrow 4\theta  = 2n\pi \, \pm \,\left( {{\pi  \over 2} - 2\theta } \right)$$

Taking positive

$$6\theta  = 2n\pi  + {\pi  \over 2} \Rightarrow \theta  = {{n\pi } \over 3} + {\pi  \over {12}}$$

Taking negative

$$2\theta  = 2n\pi  - {\pi  \over 2} \Rightarrow \theta  = n\pi  - {\pi  \over 4}$$

Above values of $$\theta$$ suggests that there are only 3 common solutions.

</details>

---

### Q231. (JEE ADVANCED 2010 · medium)

The maximum value of the expression $${1 \over {{{\sin }^2}\theta  + 3\sin \theta \cos \theta  + 5{{\cos }^2}\theta }}$$ is


**Answer:** 2

<details><summary>Solution</summary>

Let

$$f(\theta ) = {1 \over {{{\sin }^2}\theta  + 3\sin \theta \cos \theta  + 5{{\cos }^2}\theta }}$$

Again let

$$g(\theta ) = {\sin ^2}\theta  + 3\sin \theta \cos \theta  + 5{\cos ^2}\theta $$

$$ = {{1 - \cos 2\theta } \over 2} + 5\left( {{{1 + \cos 2\theta } \over 2}} \right) + {3 \over 2}\sin 2\theta $$

$$ = 3 + 2\cos 2\theta  + {3 \over 2}\sin 2\theta $$

$$\therefore$$ $$g{(\theta )_{\min }} = 3 - \sqrt {4 + {9 \over 4}}  = 3 - {5 \over 2} = {1 \over 2}$$

$$\therefore$$ $$f(\theta ) = {1 \over {g{{(\theta )}_{\min }}}} = 2$$

</details>

---

### Q232. (JEE ADVANCED 2010 · medium)

Two parallel chords of a circle of radius 2 are at a distance $$\sqrt 3  + 1$$ apart. If the chords subtend at the center , angles of $${\pi  \over k}$$ and $${{2\pi } \over k},$$ where$$k > 0,$$ then the value of $$\left[ k \right]$$ is
[**Note :[k]** denotes the largest integer less than or equal to k ]


**Answer:** 3 

<details><summary>Solution</summary>

Let $$\theta  = {\pi  \over {2k}}$$

![](https://app-content.cdn.examgoal.net/image/1l6and8ut/57e4ac77-1366-4134-8c26-e8a673a0bba3/230e6b60-118a-11ed-be43-e3f2ba4dcf27/file-1l6and8uu.png)

$$\cos \theta  = {x \over 2}$$

$$ \Rightarrow \cos 2\theta  = {{\sqrt 3  + 1 - x} \over 2}$$

$$ \Rightarrow 2{\cos ^2}\theta  - 1 = {{\sqrt 3  + 1 - x} \over 2}$$

$$ \Rightarrow 2\left( {{{{x^2}} \over 4}} \right) - 1 = {{\sqrt 3  + 1 - x} \over 2}$$

$$ \Rightarrow {x^2} + x - 3 - \sqrt 3  = 0$$

$$ \Rightarrow x = {{ - 1 \pm \sqrt {1 + 12 + 4\sqrt 3 } } \over 2}$$

$$ = {{ - 1 \pm \sqrt {13 + 4\sqrt 3 } } \over 2}$$

$$ = {{ - 1 + 2\sqrt 3  + 1} \over 2} = \sqrt 3 $$

$$\therefore$$ $$\cos \theta  = {{\sqrt 3 } \over 2} \Rightarrow \theta  = {\pi  \over 6}$$

$$\therefore$$ Required angle $$ = {\pi  \over k} = 2\theta  = {\pi  \over 3}$$

$$ \Rightarrow k = 3$$

</details>

---

### Q233. (JEE ADVANCED 2010 · medium)

If the angles $$A, B$$ and $$C$$ of a triangle are in an arithmetic progression and if $$a, b$$ and $$c$$ denote the lengths of the sides opposite to $$A, B$$ and $$C$$ respectively, then the value of the expression  $${a \over c}\sin 2C + {c \over a}\sin 2A$$ is

A. $${1 \over 2}$$
B. $${{\sqrt 3 } \over 2}$$
C. $$1$$
D. $${\sqrt 3 }$$

**Answer:** D

<details><summary>Solution</summary>

Since, A, B, C are in AP

$$\Rightarrow$$ 2B = A + C i.e., $$\angle$$B = 60$$^\circ$$

$$\therefore$$ $${a \over c}$$(2 sin C cos C) + $${c \over a}$$ (2 sin A cos A)

= 2k (a cos C + c cos A)

[using, $${a \over {\sin A}} = {b \over {\sin B}} = {c \over {\sin C}} = {1 \over k}$$]

= 2k (b)

= 2 sin B

[using, b = a cos C + c cos A]

= $$\sqrt3$$

</details>

---

### Q234. (JEE ADVANCED 2010 · medium)

Let $$ABC$$ be a triangle such that $$\angle ACB = {\pi  \over 6}$$ and let $$a, b$$ and $$c$$ denote the lengths of the sides opposite to $$A$$, $$B$$ and $$C$$ respectively. The value(s) of $$x$$ for which $$a = {x^2} + x + 1,\,\,\,b = {x^2} - 1\,\,\,$$ and $$c = 2x + 1$$ is (are)

A. $$ - \left( {2 + \sqrt 3 } \right)$$
B. $${1 + \sqrt 3 }$$
C. $${2 + \sqrt 3 }$$
D. $${4  \sqrt 3 }$$

**Answer:** B

<details><summary>Solution</summary>

Using, $$\cos C = {{{a^2} + {b^2} - {c^2}} \over {2ab}}$$

![](https://app-content.cdn.examgoal.net/image/1l30xe3cl/5ada8946-4a4b-41ef-860b-c9408da9aa0c/d945aa50-d0cc-11ec-9372-d31f6f396ecf/file-1l30xe3cm.png)

$$ \Rightarrow {{\sqrt 3 } \over 2} = {{{{({x^2} + x + 1)}^2} + {{({x^2} - 1)}^2} - {{(2x + 1)}^2}} \over {2({x^2} + x + 1)({x^2} - 1)}}$$

$$ \Rightarrow (x + 2)(x + 1)(x - 1)x + {({x^2} - 1)^2} = \sqrt 3 ({x^2} + x + 1)({x^2} - 1)$$

$$ \Rightarrow {x^2} + 2x + ({x^2} - 1) = \sqrt 3 ({x^2} + x + 1)$$

$$ \Rightarrow (2 - \sqrt 3 ){x^2} + (2 - \sqrt 3 )x - (\sqrt 3  + 1) = 0$$

$$ \Rightarrow x =  - (2 + \sqrt 3 )$$ and $$x = 1 + \sqrt 3 $$

But, $$x =  - (2 + \sqrt 3 ) \Rightarrow c$$ is negative.

$$\therefore$$ $$x = 1 + \sqrt 3 $$ is the only solution.

Hence, (b) is the correct option.

</details>

---

### Q235. (JEE ADVANCED 2010 · medium)

Consider a triangle $$ABC$$ and let $$a, b$$ and $$c$$ denote the lengths of the sides opposit to vertices $$A, B$$ and $$C$$ respectively. Suppose $$a = 6,b = 10$$ and the area of the triangle is $$15\sqrt 3 $$, if $$\angle ACB$$ is obtuse and if $$r$$ denotes the radius of the incircle of the triangle, then r^{2} is equal to :


**Answer:** 3

<details><summary>Solution</summary>

$$\sin C = {{\sqrt 3 } \over 2}$$ and C is given to be obtuse

$$ \Rightarrow C = {{2\pi } \over 3} = \sqrt {{a^2} + {b^2} - 2ab\cos C} $$

$$ = \sqrt {{6^2} + {{10}^2} - 2 \times 6 \times 10 \times \cos {{2\pi } \over 3}}  = 14$$

$$\therefore$$ $$r = {\Delta  \over s} \Rightarrow {r^2} = {{225 \times 3} \over {{{\left( {{{6 + 10 + 14} \over 2}} \right)}^2}}} = 3$$

</details>

---

### Q236. (JEE MAIN 2009 · medium)

Let **A** and **B** denote the statements 
**A**: $$\cos \alpha  + \cos \beta  + \cos \gamma  = 0$$

**B**: $$\sin \alpha  + \sin \beta  + \sin \gamma  = 0$$

If $$\cos \left( {\beta  - \gamma } \right) + \cos \left( {\gamma  - \alpha } \right) + \cos \left( {\alpha  - \beta } \right) =  - {3 \over 2},$$  then:

A. **A** is false and **B** is true
B. both **A** and **B** are true
C. both **A** and **B** are false
D. **A** is true and **B** is false

**Answer:** B

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/NsadawwaS2h3NirJH/tKh7VlaUvcffKgIxHbs77BOEdJKrc/nETh1WaoX7vL4KhWy9FT4k/uploadfile.jpg)

</details>

---

### Q237. (JEE ADVANCED 2009 · medium)

Match the statements/expressions in Column I with the values given in Column II:

.tg  {border-collapse:collapse;border-spacing:0;}
.tg td{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  overflow:hidden;padding:10px 5px;word-break:normal;}
.tg th{border-color:black;border-style:solid;border-width:1px;font-family:Arial, sans-serif;font-size:14px;
  font-weight:normal;overflow:hidden;padding:10px 5px;word-break:normal;}
.tg .tg-c3ow{border-color:inherit;text-align:center;vertical-align:top}
.tg .tg-7btt{border-color:inherit;font-weight:bold;text-align:center;vertical-align:top}
.tg .tg-0pky{border-color:inherit;text-align:left;vertical-align:top}
.tg .tg-fymr{border-color:inherit;font-weight:bold;text-align:left;vertical-align:top}

  
    
    Column I
    
    Column II
  

  
    (A)
    Root(s) of the expression $$2{\sin ^2}\theta  + {\sin ^2}2\theta  = 2$$
    (P)
    $${\pi  \over 6}$$
  
  
    (B)
    Points of discontinuity of the function $$f(x) = \left[ {{{6x} \over \pi }} \right]\cos \left[ {{{3x} \over \pi }} \right]$$, where $$[y]$$ denotes the largest integer less than or equal to y
    (Q)
    $${\pi  \over 4}$$
  
  
    (C)
    Volume of the parallelopiped with its edges represented by the vectors $$\widehat i + \widehat j + \widehat i + 2\widehat j$$ and $$\widehat i + \widehat j + \pi \widehat k$$
    (R)
    $${\pi  \over 3}$$
  
  
    (D)
    Angle between vectors $$\overrightarrow a $$ and $$\overrightarrow b $$ where $$\overrightarrow a $$, $$\overrightarrow b $$ and $$\overrightarrow c $$ are unit vectors satisfying $$\overrightarrow a  + \overrightarrow b  + \sqrt 3 \overrightarrow c  = \overrightarrow 0 $$
    (S)
    $${\pi  \over 2}$$
  
  
    
    
    (T)
    $$\pi $$

A. (A)$$\to$$(Q), (S); (B)$$\to$$(P), (R), (S), (T); (C)$$\to$$(Q); (D)$$\to$$(T)
B. (A)$$\to$$(R), (S); (B)$$\to$$(P), (R), (S), (T); (C)$$\to$$(T); (D)$$\to$$(P)
C. (A)$$\to$$(Q), (S); (B)$$\to$$(P), (R), (S), (T); (C)$$\to$$(T); (D)$$\to$$(R)
D. (A)$$\to$$(P), (S); (B)$$\to$$(Q), (R), (S), (T); (C)$$\to$$(T); (D)$$\to$$(R)

**Answer:** A

<details><summary>Solution</summary>

(a) We have

$$2{\sin ^2}\theta  + 4{\sin ^2}\theta {\cos ^2}\theta  = 2$$

$${\sin ^2}\theta  + 2{\sin ^2}\theta (1 - {\sin ^2}\theta ) = 1$$

$$3{\sin ^2}\theta  - 2{\sin ^4}\theta  - 1 = 0$$

$$ \Rightarrow \sin \theta  =  \pm {1 \over {\sqrt 2 }}, \pm 1$$

$$ \Rightarrow \theta  = {\pi  \over 4},{\pi  \over 2}$$

(B) Let $$y = {{3x} \over \pi } \Rightarrow {1 \over 2} \le y \le 3\forall x \in \left[ {{\pi  \over 4},\pi } \right]$$

Now, $$f(y) = [2y]\cos [y]$$.

The critical points are

$$y = {1 \over 2},y = 1,y = {3 \over 2}$$ and $$y = 3$$

$$\Rightarrow$$ points of discontinuity $$\left\{ {{\pi  \over 6},{\pi  \over 3},{\pi  \over 2},\pi } \right\}$$.

(C) $$\left| {\matrix{
   1 & 1 & 0  \cr 
   1 & 2 & 0  \cr 
   1 & 1 & \pi   \cr 

 } } \right| = \pi  \Rightarrow $$ volume of parallelepiped = $$\pi$$.

(D) We have

$$\left| {\overrightarrow a  + \overrightarrow b } \right| = \sqrt 3 $$

$$ \Rightarrow \sqrt {2 + 2\cos \alpha }  = \sqrt 3 $$

$$ \Rightarrow 2 + 2\cos \alpha  = 3$$

$$ \Rightarrow \alpha  = {\pi  \over 3}$$

</details>

---

### Q238. (JEE ADVANCED 2009 · medium)

For $$0 < \theta  < {\pi  \over 2},$$ the solution (s) of 
$$$\sum\limits_{m = 1}^6 {\cos ec\,\left( {\theta  + {{\left( {m - 1} \right)\pi } \over 4}} \right)\,\cos ec\,\left( {\theta  + {{m\pi } \over 4}} \right) = 4\sqrt 2 } $$$ is (are)

A. $$\,{\pi  \over 4}$$
B. $$\,{\pi  \over 6 }$$
C. $$\,{\pi  \over 12}$$
D. $$\,{5\pi  \over 12}$$

**Answer:** C

<details><summary>Solution</summary>

Given solutions

$${1 \over {\sin (\pi /4)}}\left[ {{{\sin (\theta  + \pi /4 - \theta )} \over {\sin \theta \,.\,\sin (\theta  + \pi /4)}} + {{\sin (\theta  + \pi /2 - (\theta  + \pi /4))} \over {\sin (\theta  + \pi /4)\,.\,(\theta  + \pi /2)}}\, + \,...\, + \,{{\sin ((\theta  + 3\pi /2) - (\theta  + 5\pi /4))} \over {\sin (\theta  + 3\pi /2)\,.\,\sin (\theta  + 5\pi /4)}}} \right] = 4\sqrt 2 $$

$$ \Rightarrow \sqrt 2 [\cos \theta  - \cot (\theta  + \pi /4) + \cot (\theta  + \pi /4) - \cot (\theta  + \pi /2)\, + \,...\, + \,\cot (\theta  + 5\pi /4) - \cot (\theta  + 3\pi /2)] = 4\sqrt 2 $$

$$ \Rightarrow \tan \theta  + \cot \theta  = 4 \Rightarrow \tan \theta  = 2 \pm \sqrt 3 $$

$$ \Rightarrow \theta  = {\pi  \over {12}}$$ or $${{5\pi } \over {12}}$$

</details>

---

### Q239. (JEE ADVANCED 2009 · medium)

If $${{{{\sin }^4}x} \over 2} + {{{{\cos }^4}x} \over 3} = {1 \over 5},$$ then

A. $${\tan ^2}x = {2 \over 3}$$
B. $${{{{\sin }^8}x} \over 8} + {{{{\cos }^8}x} \over {27}} = {1 \over {125}}$$
C. $${\tan ^2}x = {1 \over 3}$$
D. $${{{{\sin }^8}x} \over 8} + {{{{\cos }^8}x} \over {27}} = {2 \over {125}}$$

**Answer:** A

<details><summary>Solution</summary>

It is given that

$${{{{\sin }^4}x} \over 2} + {{{{\cos }^4}x} \over 3} = {1 \over 5}$$

$$3{\sin ^4}x + 2{(1 - {\sin ^2}x)^2} = {6 \over 5}$$

$$ \Rightarrow 25{\sin ^4}x - 20{\sin ^2}x + 4 = 0$$

$$ \Rightarrow {\sin ^2}x = {2 \over 5}$$ and $${\cos ^2}x = {3 \over 5}$$

Hence, $${\tan ^2}x = {2 \over 3}$$

Therefore, $${{{{\sin }^8}x} \over 8} + {{{{\cos }^8}x} \over {27}} = {1 \over {125}}$$

</details>

---

### Q240. (JEE ADVANCED 2009 · medium)

Let ABC and ABC' be two non-congruent triangles with sides AB = 4, AC = AC' = 2$$\sqrt2$$ and angle B = 30$$^\circ$$. The absolute value of the difference between the areas of these triangles is ___________.


**Answer:** 4

<details><summary>Solution</summary>

We have,

$$\cos \beta  = {{{a^2} + 16 - 8} \over {2 \times a \times 4}}$$

$$ \Rightarrow {{\sqrt 3 } \over 2} = {{{a^2} + 8} \over {8a}}$$

$$ \Rightarrow {a^2} - 4\sqrt 3 a + 8 = 0$$

$$ \Rightarrow {a_1} + {a_2} = 4\sqrt 3 ,{a_1}{a_2} = 8$$

$$ \Rightarrow |{a_1} - {a_2}| = 4$$

$$ \Rightarrow |{\Delta _1} - {\Delta _2}| = {1 \over 2} \times 4\sin 30^\circ  \times 4 = 4$$

![](https://app-content.cdn.examgoal.net/image/1lft5p2k0/a86562f1-5bf4-4d26-b2a5-e9ec0efd6876/de52b300-cde5-11ed-9ce1-7bd2ccf24231/file-1lft5p2k1.png)

</details>

---

### Q241. (JEE MAIN 2008 · medium)

$$AB$$ is a vertical pole with $$B$$ at the ground level and $$A$$ at the top. $$A$$ man finds that the angle of elevation of the point $$A$$ from a certain point $$C$$ on the ground is $${60^ \circ }$$. He moves away from the pole along the line $$BC$$ to a point $$D$$ such that $$CD=7$$ m. From $$D$$ the angle of elevation of the point $$A$$ is $${45^ \circ }$$. Then the height of the pole is :

A. $${{7\sqrt 3 } \over 2}  {1 \over {\sqrt {3 - 1} }}m$$
B. $${{7\sqrt 3 } \over 2}\left( {\sqrt {3 } + 1 } \right)m$$
C. $${{7\sqrt 3 } \over 2}\left( {\sqrt {3 } - 1 } \right)m$$
D. $${{7\sqrt 3 } \over 2}  {1 \over {\sqrt {3 + 1} }}m$$

**Answer:** B

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/NYuIfnXaI7MsBEav5/ScZkBx0GPpq8dzm3grHhrkqtujvDP/JsHouUcWzEirNkYxCA8QGJ/image.png)

In $$\Delta ABC$$

$${h \over x} = \tan {60^ \circ } = \sqrt 3 $$

$$ \Rightarrow x = {h \over {\sqrt 3 }}$$

In $$\Delta ABD{h \over {x + 7}}$$

$$ = \tan {45^ \circ } = 1$$

$$ \Rightarrow h = x + 7 \Rightarrow h - {h \over {\sqrt 3 }} = 7$$

$$ \Rightarrow h = {{7\sqrt 3 } \over {\sqrt 3  - 1}} \times {{\sqrt 3  + 1} \over {\sqrt 3  + 1}}$$

$$ \Rightarrow h = {{7\sqrt 3 } \over 2}\left( {\sqrt 3  + 1\,m} \right)$$

</details>

---

### Q242. (JEE ADVANCED 2008 · hard)

Match the Statements/Expressions in Column I with the Statements/Expressions in Column II.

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
    The minimum value of $${{{x^2} + 2x + 4} \over {x + 2}}$$ is
    (P)
    0
  
  
    (B)
    Let A and B be 3 $$\times$$ 3 matrices of real numbers, where A is symmetric, B is skew-symmetric and (A + B) (A $$-$$ B) = (A $$-$$ B) (A + B). If (AB)$$^t$$ = ($$-1$$)$$^k$$ AB, where (AB)$$^t$$ is the transpose of the matrix AB, then the possible values of k are
    (Q)
    1
  
  
    (C)
    Let $$a=\log_3\log_3 2$$. An integer k satisfying $$1 < {2^{( - k + 3 - a)}} < 2$$, must be less than
    (R)
    2
  
  
    (D)
    If $$\sin \theta  = \cos \varphi $$, then the possible values of $${1 \over \pi }\left( {\theta  + \varphi  - {\pi  \over 2}} \right)$$ are
    (S)
    3

A. A - iii; B - ii, iv; C - iii, iv; D - i, iii
B. A - iii; B - ii; C - iii, iv; D - i, iii
C. A - ii; B - ii, iv; C - iii, iv; D - i
D. A - ii; B - ii, iv; C - iii, iv; D - i, iii

**Answer:** A

<details><summary>Solution</summary>

(A) Let $$y = {{{x^2} + 2x + 4} \over {x + 2}}$$

$${{dy} \over {dx}} = {{{x^2} + 4x} \over {{{(x + 2)}^2}}} = 0$$

$$x = 0, - 4$$

$${{{d^2}y} \over {d{x^2}}} = {8 \over {{{(x + 2)}^3}}}$$

At $$x = 0,{{{d^2}y} \over {d{x^2}}}$$ is true

$$\therefore$$ y is min. when $$x = 0$$

$$\therefore$$ $${y_{\min }} = 2$$

(A) - (iii)

(B) As A is symmetric and B is skew symmetric matrix

We should have

A$$^+$$ = A and B$$^+$$ = $$-$$B ...... (i)

Also given that

(A + B) (A $$-$$ B) = (A $$-$$ B) (A + B)

A$$^2$$ $$-$$ AB + BA $$-$$ B$$^2$$ = A$$^2$$ + AB $$-$$ AB $$-$$ B$$^2$$

2BA = 2AB or AB = BA ...... (ii)

Now, given that

(AB)$$^t$$ = ($$-$$1)$$^k$$AB

(BA)$$^t$$ = ($$-$$1)$$^k$$AB (Using equation (i))

$$\Rightarrow$$ K should be an odd no.

$$\therefore$$ B - (ii, iv)

(C) Given that,

$$a = {\log _3}{\log _3}2$$

$$ \Rightarrow {\log _3}2 = {3^a} \Rightarrow {{{1_x}} \over {{{\log }_2}^3}} = {3^a}$$

Or $${\log _2}^3 = {3^{ - a}}$$

$$3 = {2^{(3 - a)}}$$

Now, $$ $$ \Rightarrow 1 $$ = {1 \over 3}\,.\, $$ \Rightarrow k = 1$$

$$\therefore$$ k is less than 2 and 3.

$$\therefore$$ (C) - (iii, iv)

(D) Given that,

$$\sin \theta  = \cos \phi $$

$$\cos \left( {{\pi  \over 2} - \theta } \right) = \cos \phi $$

$$ = {\pi  \over 2} - \theta  = 2n\pi  \pm \phi ,n \in Z$$

$$ \Rightarrow \theta  \pm \phi  - {\pi  \over 2} =  - 2n\pi $$

$$ = {1 \over \pi }\left( {\theta  \pm \phi  - {\pi  \over 2}} \right) =  - 2n$$

$$\therefore$$ Here, possible value of $${1 \over \pi }\left( {\theta  \pm \phi  - {\pi  \over 2}} \right)$$ are 0 and 2 for $$n = 0, - 1$$

$$\therefore$$ (D) - p, r

</details>

---

### Q243. (JEE MAIN 2007 · medium)

A tower stands at the centre of a circular park. $$A$$ and $$B$$ are two points on the boundary of the park such that $$AB(=a)$$ subtends an angle of $${60^ \circ }$$ at the foot of the tower, and the angle of elevation of the top of the tower from $$A$$ or $$B$$ is $${30^ \circ }$$. The height of the tower is :

A. $$a/\sqrt 3 $$
B. $$a\sqrt 3 $$
C. $$2a/\sqrt 3 $$
D. $$2a\sqrt 3 $$

**Answer:** A

<details><summary>Solution</summary>

In the $$\Delta AOB,\,\,\angle AOB = {60^ \circ },$$ and 

$$\angle OBA = \angle OAB$$ 

(since $$OA=OB=AB$$ radius of same circle). 

$$\therefore$$  $$\Delta AOB$$ is a equilateral triangle. 

Let the height of tower is $$h$$

![](https://imagex.cdn.examgoal.net/xNuDHUdryDWOmooMl/5siAeRobdWCHx95v6Rydt4D85132d/Jj2S5lYkTHRleRzsvdtiUj/image.png)

Given distance between two points $$A$$ & $$B$$ lie on boundary of 

circular park, subtends an angle of $${60^ \circ }$$ at the foot of the tower 

is $$AB$$ i.e. $$AB$$$$=a.$$ A tower $$OC$$ stands at the center of a circular 

park. Angle of elevation of the top of the tower from $$A$$ and $$B$$ is $${30^ \circ }$$ .

In $$\Delta OAC\,\,\tan {30^ \circ } = {h \over a}$$

$$ \Rightarrow {1 \over {\sqrt 3 }} = {h \over a} \Rightarrow h = {a \over {\sqrt 3 }}$$

</details>

---

### Q244. (JEE ADVANCED 2007 · medium)

The number of solutions of the pair of equations
$$$\,2{\sin ^2}\theta  - \cos 2\theta  = 0$$$
$$$2co{s^2}\theta  - 3\sin \theta  = 0$$$
in the interval $$\left[ {0,2\pi } \right]$$

A. zero
B. one
C. two
D. four

**Answer:** C

---

### Q245. (JEE ADVANCED 2007 · )

The number of solutions of the pair of equations

$$2{\sin ^2}\theta  - \cos 2\theta  = 0$$

$$2{\cos ^2}\theta  - 3\sin \theta  = 0$$

in the interval $$[0,2\pi]$$ is

A. zero
B. one
C. two
D. four

**Answer:** C

<details><summary>Solution</summary>

Given,

$$2{\sin ^2}\theta  - \cos 2\theta  = 0$$ and

$$2{\cos ^2}\theta  - 3\sin \theta  = 0$$

$$2{\sin ^2}\theta  - \cos 2\theta  = 0$$ ..... (i)

$$2{\sin ^2}\theta  - (1 - 2{\sin ^2}\theta ) = 0$$

$$4{\sin ^2}\theta  - 1 = 0$$

$$4{\sin ^2}\theta  = 1$$

$${\sin ^2}\theta  = {1 \over 4}$$

$$\sin \theta  = \sqrt {{1 \over 4}}  \Rightarrow \sin \theta  =  \pm {1 \over 2}$$

And, $$2{\cos ^2}\theta  - 3\sin \theta  = 0$$ ..... (ii)

$$2(1 - {\sin ^2}\theta ) - 3\sin \theta  = 0$$

$$2 - 2{\sin ^2}\theta  - 3\sin \theta  = 0$$

$$2{\sin ^2}\theta  + 3\sin \theta  - 2 = 0$$

$$\sin \theta  = {{ - 3 \pm \sqrt {{3^2} - 4 \times 2 \times ( - 2)} } \over {2 \times 2}}$$

$$\sin \theta  = {{ - 3 \pm \sqrt {9 + 16} } \over 4}$$ (using quadratic formula)

$$\sin \theta  = {{ - 3 \pm 5} \over 4}$$ or $$\sin \theta  = {{ - 3 + 5} \over 4},{{ - 3 - 5} \over 4}$$

$$\sin \theta  = {1 \over 2}$$ or $$\sin \theta  =  - 2$$ ($$ - 1 \le \sin \theta  \le 1$$)

$$\therefore$$ $$\sin \theta  = {1 \over 2}$$

So, the solution of the pair of equation is

$$\sin \theta  = {1 \over 2}$$

$$\sin \theta  = \sin {\pi  \over 6}$$

$$\sin \theta  = \sin \left( {\pi  - {\pi  \over 6}} \right)$$ [$$\because$$ $$\sin (\pi  - x) = \sin x$$]

$$\theta  = {\pi  \over 6}$$ or $${{5\pi } \over 6}$$

$$\theta  = {\pi  \over 6},{{5\pi } \over 6},\theta  \in [0,2\pi ]$$

So, the number of solutions are 2.

</details>

---

### Q246. (JEE ADVANCED 2007 · medium)

Let $$ABCD$$ be a quadrilateral with area $$18$$, with side $$AB$$ parallel to the side $$CD$$ and $$2AB=CD$$. Let $$AD$$ be perpendicular to $$AB$$ and $$CD$$. If a circle is drawn inside the quadrilateral $$ABCD$$ touching all the sides, then its radius is

A. $$3$$
B. $$2$$
C. $${3 \over 2}$$
D. $$1$$

**Answer:** B

---

### Q247. (JEE MAIN 2006 · medium)

If $$0 < x < \pi $$ and $$\cos x + \sin x = {1 \over 2},$$ then $$\tan x$$ is :

A. $${{\left( {1 - \sqrt 7 } \right)} \over 4}$$
B. $${{\left( {4 - \sqrt 7 } \right)} \over 3}$$
C. $$ - {{\left( {4 + \sqrt 7 } \right)} \over 3}$$
D. $${{\left( {1 + \sqrt 7 } \right)} \over 4}$$

**Answer:** C

<details><summary>Solution</summary>

$$\cos x + \sin x = {1 \over 2}$$ 

$$ \Rightarrow {\left( {\cos x + {\mathop{\rm sinx}\nolimits} } \right)^2} = {1 \over 4}$$

$$ \Rightarrow {\cos ^2}x + {\sin ^2}x + 2\cos x\sin x = {1 \over 4}$$

$$\left[ \because {{{\cos }^2}x + {{\sin }^2}x = 1\, \,and \,\,2\cos x\sin x = \sin 2x} \right]$$

$$ \Rightarrow 1 + \sin 2x = {1 \over 4}$$

$$ \Rightarrow \sin 2x =  - {3 \over 4},$$ so $$x$$ is obtuse and 

$${{2\tan x} \over {1 + {{\tan }^2}x}} =  - {3 \over 4}$$

$$ \Rightarrow 3{\tan ^2}x + 8\tan x + 3 = 0$$

$$\therefore$$ $$\tan x = {{ - 8 \pm \sqrt {64 - 36} } \over 6}$$

$$ = {{ - 4 \pm \sqrt 7 } \over 3}$$

as $$\tan x < 0\,$$ 

$$\therefore$$ $$\tan x = {{ - 4 - \sqrt 7 } \over 3}$$

</details>

---

### Q248. (JEE MAIN 2006 · easy)

The number of values of $$x$$ in the interval $$\left[ {0,3\pi } \right]\,$$  satisfying the equation $$2{\sin ^2}x + 5\sin x - 3 = 0$$ is

A. 4
B. 6
C. 1
D. 2

**Answer:** A

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/PIE1jYC7bDNqeDeyL/lS29m53NBRhkTZ9fmDghrt9RA2A8a/sFcrTuPhBaU17Ihfw31UaH/image.png) 

$$2{\sin ^2}x + 5\sin x - 3 = 0$$

$$ \Rightarrow \left( {\sin x + 3} \right)\left( {2\sin x - 1} \right) = 0$$

$$\sin x = {1 \over 2}$$ and $$\,\,\sin x \ne  - 3$$

Given that $$x \in \left[ {0,3\pi } \right]$$

So possible values of x are $$30^\circ $$, $$150^\circ $$, $$390^\circ $$, $$510^\circ $$. That means x have 4 values.

</details>

---

### Q249. (JEE ADVANCED 2006 · )

Let $$\theta \in\left(0, \frac{\pi}{4}\right)$$ and $$t_{1}=(\tan \theta)^{\tan \theta}, t_{2}=(\tan \theta)^{\cot \theta}, t_{3}=(\cot \theta)^{\tan \theta}$$ and $$t_{4}=(\cot \theta)^{\cot \theta}$$, then

A. $$t_{1}>t_{2}>t_{3}>t_{4}$$
B. $$t_{4}>t_{3}>t_{1}>t_{2}$$
C. $$t_{3}>t_{1}>t_{2}>t_{4}$$
D. $$t_{2}>t_{3}>t_{1}>t_{4}$$

**Answer:** B

<details><summary>Solution</summary>

$$\begin{aligned}
& 0 $$\text { And also }(\tan \theta)^{\tan \theta}  1$$

$$t_{1} $$\text { hence, } \quad t_{4} > t_{3}> t_{1} > t_{2}$$

Shortcut Method:

$$\begin{aligned}
& \tan \theta  1 \\
& \Rightarrow \quad(\tan \theta)^{\tan \theta} 1 \\
& t_{4} > t_{1} \\
& \text { Only (B) have option containing } t_{4} > t_{1}
\end{aligned}$$

</details>

---

### Q250. (JEE ADVANCED 2006 · )

If $00$, is

A. $\left(0, \frac{\pi}{6}\right) \cup\left(\frac{5 \pi}{6}, 2 \pi\right)$
B. $\left(\frac{\pi}{8}, \frac{5 \pi}{6}\right)$
C. $\left(0, \frac{\pi}{8}\right) \cup\left(\frac{\pi}{6}, \frac{5 \pi}{6}\right)$
D. $\left(\frac{41 \pi}{48}, \pi\right)$

**Answer:** A

<details><summary>Solution</summary>

We have the inequality: 

$$2 \sin^2 \theta - 5 \sin \theta + 2 > 0$$

**Step 1: Let $\sin \theta = t$**

The inequality becomes: 

$$2t^2 - 5t + 2 > 0$$

**Step 2: Factor the Quadratic**

We can write:

$$2t^2 - 5t + 2 = (t-2)(2t-1)$$

So, 

$$(t-2)(2t-1) > 0$$

**Step 3: Find When the Product is Positive**

A product $(t-a)(t-b) > 0$ when $t  \max(a,b)$.

Here, the roots are $t=2$ and $t=\frac{1}{2}$, so:

$$t  2$$

**Step 4: Relate Back to $\sin \theta$**

So,

$$\sin \theta  2$$

But $\sin \theta$ cannot be bigger than $1$ for any real $\theta$, so $\sin \theta > 2$ is not possible.

So the only valid option is:

$$\sin \theta **Step 5: Find the Values of $\theta$**

For $0 So, $\sin \theta So the solution is:

$$\theta \in \left(0, \frac{\pi}{6}\right) \cup \left(\frac{5\pi}{6}, 2\pi\right)$$

</details>

---

### Q251. (JEE ADVANCED 2006 · )

Given an isosceles triangle, whose one angle is $120^{\circ}$ and radius of its incircle $=\sqrt{3}$. Then the area of the triangle in sq. units is

A. $7+12 \sqrt{3}$
B. $12-7 \sqrt{3}$
C. $12+7 \sqrt{3}$
D. $4 \pi$

**Answer:** C

<details><summary>Solution</summary>

$$ \begin{aligned} \text { Given, } & \mathrm{AB} & =\mathrm{AC} \\ \text { and } & \angle \mathrm{A} & =120^{\circ} \end{aligned} $$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1mgui29ki/b6f034d8-20d9-48b8-a8e0-face8f060efe/047a8d20-ab27-11f0-8f3d-4bde4d14fc28/file-jaoe38c1mgui29kj.png)Let, $\quad \mathrm{AB}=\mathrm{AC}=b$

and $\quad \mathrm{BC}=a$

Const: Draw $\mathrm{AD} \perp \mathrm{BC}$

Since, AD is also bisector of unequal side BC .

Therefore, area of $\triangle \mathrm{ABC}$

$$ \begin{aligned} & =\frac{1}{2} \times \mathrm{BC} \times \mathrm{AD} \\ & =\frac{a}{2}(\mathrm{AD}) \end{aligned} $$

To calculate AD, we use trigonometry In $\Delta \mathrm{ADB}$

$$ \begin{aligned} \tan 30^{\circ} & =\frac{\mathrm{AD}}{\mathrm{BD}} \\ \Rightarrow \quad \frac{1}{\sqrt{3}} & =\frac{\mathrm{AD}}{\frac{a}{2}} \\ \Rightarrow \quad \mathrm{AD} & =\frac{a}{2 \sqrt{3}} \\ \text { Area of } \triangle \mathrm{ABC} & =\frac{a^2}{4 \sqrt{3}}\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,...(i) \end{aligned} $$

We know that the relation.

Area of triangle $=$ semi-perimeter $\times$ in radius

Now, area of $\Delta \mathrm{ABC}=\left(\frac{a+2 b}{2}\right) \times \sqrt{3}\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,...(ii)$

$$ \begin{aligned} &\text { From (i) and (ii) we have. }\\ &\left(\frac{a+2 b}{2}\right) \sqrt{3}=\frac{a^2}{4 \sqrt{3}}\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,\,...(iii) \end{aligned} $$

Also in right $\triangle \mathrm{ABD}$

$$ \begin{aligned} & & \cos 30^{\circ} & =\frac{\mathrm{BD}}{\mathrm{AB}} \\ & & \frac{\sqrt{3}}{2} & =\frac{a}{2} \\ \Rightarrow & & a & =\sqrt{3} b \end{aligned} $$

Substitute $a=\sqrt{3} b$ in (iii), we have

$$ \begin{aligned} & \left(\frac{\sqrt{3} b+2 b}{2}\right) \sqrt{3}=\frac{(\sqrt{3} b)^2}{4 \sqrt{3}} \\ & \Rightarrow \quad 3 b+2 \sqrt{3} b=\frac{3 b^2}{2 \sqrt{3}} \\ & \Rightarrow \quad b=\frac{6 \sqrt{3}+12}{3} \\ & \Rightarrow \quad b=(2 \sqrt{3}+4) \\ &\,\,\,\,\,\,\,\,\,\,\,\,\,\, a=\sqrt{3}(2 \sqrt{3}+4)=6+4 \sqrt{3} \\ & \text { Area, }=\frac{1}{2}\left(\frac{6+4 \sqrt{3}}{2}\right)(2 \sqrt{3}+4) \\ & =(3+2 \sqrt{3})(\sqrt{3}+2) \\ & =3 \sqrt{3}+6+6+4 \sqrt{3}=12+7 \sqrt{3} \end{aligned} $$

</details>

---

### Q252. (JEE ADVANCED 2006 · )

Internal bisector of $\angle A$ of triangle $A B C$ meets side BC at D . A line drawn through D perpendicular to AD intersects the side AC at E and the side AB at F . If $a, b, c$ represent sides of $\triangle \mathrm{ABC}$ then

A. AE is HM of $b$ and $c$
B. $\mathrm{AD}=\frac{2 b c}{b+c} \cos \frac{\mathrm{~A}}{2}$
C. $\mathrm{EF}=\frac{4 b c}{b+c} \sin \frac{\mathrm{~A}}{2}$
D. the triangle AEF is isosceles

**Answer:** A

<details><summary>Solution</summary>

$$ \text { Area of } \triangle \mathrm{ABC} $$

![](https://app-content.cdn.examgoal.net/image/jaoe38c1mgujlz25/21c65b24-28fa-4e1d-95f9-eb6a8aa134ce/11ac06d0-ab2d-11f0-8f3d-4bde4d14fc28/file-jaoe38c1mgujlz26.png)$$ \begin{aligned} & \text { = area }(\Delta \mathrm{ABD})+\text { area }(\Delta \mathrm{ACD}) \\ & \text { Let } \mathrm{AB}=c, \mathrm{BC}=a \text { and } \mathrm{AC}=b \\ & \frac{1}{2} b c \sin \mathrm{~A}=\frac{1}{2} c \times \mathrm{AD} \sin \frac{\mathrm{~A}}{2} \\ & +\frac{1}{2} \times b \times \mathrm{AD} \sin \frac{\mathrm{~A}}{2} \\ & \Rightarrow b c \sin \mathrm{~A}=c \times \mathrm{AD} \sin \frac{\mathrm{~A}}{2}+b \mathrm{AD} \sin \frac{\mathrm{~A}}{2} \\ & \Rightarrow b c 2 \sin \frac{\mathrm{~A}}{2} \cdot \cos \frac{\mathrm{~A}}{2}=c \times \mathrm{AD} \\ & \sin \frac{\mathrm{~A}}{2}+b \mathrm{AD} \sin \frac{\mathrm{~A}}{2} \\ & \because \quad \left(\sin \mathrm{~A}=2 \sin \frac{\mathrm{~A}}{2} \cos \frac{\mathrm{~A}}{2}\right) \\ & \Rightarrow \quad 2 b c \cos \frac{\mathrm{~A}}{2}=c \times \mathrm{AD}+b \times \mathrm{AD} \end{aligned} $$

$$ \Rightarrow \quad \mathrm{AD}=\frac{2 b c \cos \frac{\mathrm{~A}}{2}}{b+c} $$

Option (B) is correct.

In $\triangle \mathrm{ADE}$,

$$ \begin{aligned} \cos \left(\frac{\mathrm{A}}{2}\right)= & \frac{\mathrm{AD}}{\mathrm{AE}} \\ \mathrm{AE}= & \frac{\mathrm{AD}}{\cos \left(\frac{\mathrm{~A}}{2}\right)}=\frac{2 b c \cos \left(\frac{\mathrm{~A}}{2}\right)}{(b+c)\left(\cos \frac{\mathrm{A}}{2}\right)} \\ & \text { (using above calculated value of } \mathrm{AD} \text { ) } \\ = & \frac{2 b c}{b+c} \\ \mathrm{AE}= & \frac{2}{\frac{1}{b}+\frac{1}{c}} \text { Harmonic mean of } b \text { and } c \end{aligned} $$

Option (A) is correct.

$$ \begin{aligned} &\begin{aligned} \mathrm{EF} & =\mathrm{ED}+\mathrm{DF} \\ & =2 \mathrm{DE} \end{aligned}\\ &\text { Since, } \Delta \mathrm{ADE} \text { and } \Delta \mathrm{ADF} \text { is congruent by ASA }\\ &\begin{aligned} & =2 \times \mathrm{AD} \tan \left(\frac{\mathrm{~A}}{2}\right) \\ & =2 \times \frac{2 b c}{b+c} \cos \left(\frac{\mathrm{~A}}{2}\right) \frac{\sin \left(\frac{\mathrm{A}}{2}\right)}{\cos \left(\frac{\mathrm{A}}{2}\right)} \end{aligned} \end{aligned} $$

$$ \begin{aligned} \angle \mathrm{DAE} & =\angle \mathrm{DAF}=\angle \frac{\mathrm{A}}{2} \\ \angle \mathrm{ADE} & =\angle \mathrm{ADF}=90^{\circ} \\ \text { and } \mathrm{AD} & =\mathrm{AD}(\text { common side }) \\ \Rightarrow \mathrm{DE} & =\mathrm{DF} \text { by } \mathrm{CPCT} \\ \mathrm{EF} & =\frac{4 b c}{b+c} \sin \left(\frac{\mathrm{~A}}{2}\right) \end{aligned} $$

Option (C) is correct.

Since, AD is bisector and perpendicular on side EF

Therefore, $\triangle \mathrm{AEF}$ is an isosceles.

</details>

---

### Q253. (JEE MAIN 2005 · medium)

If in a $$\Delta ABC$$, the altitudes from the vertices $$A, B, C$$ on opposite sides are in H.P, then $$\sin A,\sin B,\sin C$$ are in :

A. G. P.
B. A. P.
C. A.P-G.P.
D. H. P

**Answer:** B

<details><summary>Solution</summary>

$$\Delta  = {1 \over 2}{p_1}a = {1 \over 2}{p_2}b = {1 \over 2}{p_3}b$$

$${p_1},{p_2},{p_3},$$ are in $$H.P.$$ 

$$ \Rightarrow {{2\Delta } \over a},{{2\Delta } \over b},{{2\Delta } \over c}$$ are in $$H.P.$$ 

$$ \Rightarrow {1 \over a},{1 \over b},{1 \over c},$$ are in $$H.P.$$

$$ \Rightarrow a,b,c$$ are in $$A.P.$$

$$ \Rightarrow $$ $$K\sin A,K\sin B,K\sin C$$ are in $$A.P.$$

$$ \Rightarrow $$ $$\sin A,\sin B,\sin C$$ are in $$A.P.$$

</details>

---

### Q254. (JEE MAIN 2005 · medium)

In a triangle $$ABC$$, let $$\angle C = {\pi  \over 2}$$. If $$r$$ is the inradius and $$R$$ is the circumradius of the triangle $$ABC$$, then $$2(r+R)$$ equals :

A. $$b+c$$
B. $$a+b$$
C. $$a+b+c$$
D. $$c+a$$

**Answer:** B

<details><summary>Solution</summary>

We know by sin c rule 

$${c \over {\sin C}} = 2R \Rightarrow c = 2R\sin C$$ 

$$ \Rightarrow c = 2R$$

$$\left( \, \right.$$as $$\,\,\,\angle C = {90^ \circ }$$ $$\left. \, \right)$$

Also $$\tan {C \over 2} = {r \over {s - c}}$$ 

$$ \Rightarrow \tan {\pi  \over 4} = {r \over {s - c}}$$

$$\left( \, \right.$$as $$\,\,\,\angle C = {90^ \circ }$$ $$\left. \, \right)$$

$$ \Rightarrow r = s - c = {{a + b - c} \over 2}$$

$$ \Rightarrow 2r + c = a + b$$

$$ \Rightarrow 2r + 2R = a + b$$ 

(using $$c=2R$$)

</details>

---

### Q255. (JEE ADVANCED 2005 · hard)

$$\cos \left( {\alpha  - \beta } \right) = 1$$ and $$\,\cos \left( {\alpha  + \beta } \right) = 1/e$$ where $$\alpha ,\,\beta  \in \left[ { - \pi ,\pi } \right].$$ 

Paris of $$\alpha ,\,\beta $$ which satisfy both the equations is/are

A. 0
B. 1
C. 2
D. 4

**Answer:** D

---

### Q256. (JEE ADVANCED 2005 · medium)

Find the range of values of $$\,t$$ for which $$$2\,\sin \,t = {{1 - 2x + 5{x^2}} \over {3{x^2} - 2x - 1}},\,\,\,\,\,t\, \in \,\left[ { - {\pi  \over 2},\,{\pi  \over 2}} \right].$$$


**Answer:** $$\,\left[ {{{ - \pi } \over 2},\,{{ - \pi } \over {10}}} \right]\, \cup \,\left[ {{{3\pi } \over {10}},\,{\pi  \over 2}} \right]$$ 

---

### Q257. (JEE ADVANCED 2005 · medium)

In a triangle $$ABC$$, $$a,b,c$$ are the lengths of its sides and $$A,B,C$$ are the angles of triangle $$ABC$$. The correct relation is given by

A. $$\left( {b - c} \right)\sin \left( {{{B - C} \over 2}} \right) = a\cos {A \over 2}$$
B. $$\left( {b - c} \right)cos\left( {{A \over 2}} \right) = a\,sin{{B - C} \over 2}$$
C. $$\left( {b + c} \right)\sin \left( {{{B + C} \over 2}} \right) = a\cos {A \over 2}$$
D. $$\left( {b - c} \right)cos\left( {{A \over 2}} \right) = 2a\,sin{{B + C} \over 2}$$

**Answer:** B

---

### Q258. (JEE ADVANCED 2005 · medium)

In an equilateral triangle, $$3$$ coins of radii $$1$$ unit each are kept so that they touch each other and also  the sides of the triangle. Area of the triangle is 
![](https://gateclass.cdn.examgoal.net/4tjlzrzs4vdyhKxNb/TAmp2m3IKjnKKdUmnp0fVnob5vLiY/OJfBO2egWnOGy0a1C5tfsT/image.svg)

A. $$4 + 2\sqrt 3 $$
B. $$6 + 4\sqrt 3 $$
C. $$12 + {{7\sqrt 3 } \over 4}$$
D. $$3 + {{7\sqrt 3 } \over 4}$$

**Answer:** B

---

### Q259. (JEE MAIN 2004 · medium)

Let $$\alpha ,\,\beta $$ be such that $$\pi  < \alpha  - \beta  < 3\pi $$.

If $$sin{\mkern 1mu} \alpha  + \sin \beta  =  - {{21} \over {65}}$$ and $$\cos \alpha  + \cos \beta  =  - {{27} \over {65}}$$   then the value of $$\cos {{\alpha  - \beta } \over 2}$$ :

A. $${{ - 6} \over {65}}\,\,$$
B. $${3 \over {\sqrt {130} }}$$
C. $${6 \over {65}}$$
D. $$ - {3 \over {\sqrt {130} }}$$

**Answer:** D

<details><summary>Solution</summary>

Given $$sin{\mkern 1mu} \alpha  + \sin \beta  =  - {{21} \over {65}}$$     .........(1) 

and $$\cos \alpha  + \cos \beta  =  - {{27} \over {65}}$$  ........(2)

Square and add (1) and (2) you will get

$$2\left( {1 + \cos \alpha \cos \beta  + \sin \alpha \sin \beta } \right)$$$$ = {{{{\left( {21} \right)}^2} + {{\left( {27} \right)}^2}} \over {{{\left( {65} \right)}^2}}}$$

$$ \Rightarrow $$ $$2\left( {1 + \cos \left( {\alpha  - \beta } \right)} \right) = {{1170} \over {{{\left( {65} \right)}^2}}}$$

$$ \Rightarrow $$ $$4{\cos ^2}{{\alpha  - \beta } \over 2}$$$$ = {{1170} \over {{{\left( {65} \right)}^2}}}$$

$$ \Rightarrow $$ $${\cos ^2}{{\alpha  - \beta } \over 2}$$$$ = {9 \over {130}}$$

$$\therefore$$ $$\cos {{\alpha  - \beta } \over 2} =  \pm {3 \over {\sqrt {130} }}$$

[ But $$\cos {{\alpha  - \beta } \over 2} \ne  + {3 \over {\sqrt {130} }}$$ 

as $$\pi  < \alpha  - \beta  < 3\pi $$ 

$$ \Rightarrow $$ $${\pi  \over 2} < {{\alpha  - \beta } \over 2} < {{3\pi } \over 2}$$

$$ \Rightarrow $$ $$\cos {{\alpha  - \beta } \over 2} < 0$$ ]

So $$\cos {{\alpha  - \beta } \over 2} =  - {3 \over {\sqrt {130} }}$$

</details>

---

### Q260. (JEE MAIN 2004 · medium)

If  $$u = \sqrt {{a^2}{{\cos }^2}\theta  + {b^2}{{\sin }^2}\theta }  + \sqrt {{a^2}{{\sin }^2}\theta  + {b^2}{{\cos }^2}\theta } $$ 

then the difference between the maximum and minimum values of $${u^2}$$  is given by :

A. $${\left( {a - b} \right)^2}$$
B. $$2\sqrt {{a^2} + {b^2}} $$
C. $${\left( {a + b} \right)^2}$$
D. $$2\left( {{a^2} + {b^2}} \right)$$

**Answer:** A

<details><summary>Solution</summary>

Given $$u = \sqrt {{a^2}{{\cos }^2}\theta  + {b^2}{{\sin }^2}\theta }  $$$$+ \sqrt {{a^2}{{\sin }^2}\theta  + {b^2}{{\cos }^2}\theta } $$

$$\therefore$$ $${u^2} = {a^2}{\cos ^2}\theta  + {b^2}{\sin ^2}\theta  + {a^2}{\sin ^2}\theta  + {b^2}{\cos ^2}\theta $$

              $$ + 2\sqrt {\left( {{a^2}{{\cos }^2}\theta  + {b^2}{{\sin }^2}\theta } \right)}  \times \sqrt {\left( {{a^2}{{\sin }^2}\theta  + {b^2}{{\cos }^2}\theta } \right)} $$

$$ \Rightarrow {u^2} = $$ $${a^2} + {b^2}$$$$ + $$$$2\sqrt {\left( {{a^4} + {b^4}} \right){{\cos }^2}\theta {{\sin }^2}\theta  + {a^2}{b^2}\left( {{{\cos }^4}\theta  + {{\sin }^4}\theta } \right)} $$

$$ \Rightarrow {u^2} = $$ $${a^2} + {b^2}$$$$ + $$$$2\sqrt {\left( {{a^4} + {b^4}} \right){{\cos }^2}\theta {{\sin }^2}\theta  + {a^2}{b^2}\left( {1 - 2{{\cos }^2}\theta {{\sin }^2}\theta } \right)} $$

$$ \Rightarrow {u^2} = $$ $${a^2} + {b^2}$$$$ + $$$$2\sqrt {\left( {{a^4} + {b^4} - 2{a^2}{b^2}} \right){{\cos }^2}\theta {{\sin }^2}\theta  + {a^2}{b^2}} $$

$$ \Rightarrow {u^2} = $$ $${a^2} + {b^2}$$$$ + $$$$2\sqrt {{{\left( {{a^2} - {b^2}} \right)}^2}{{{{\left( {2\cos \theta \sin \theta } \right)}^2}} \over 4} + {a^2}{b^2}} $$

$$ \Rightarrow {u^2} = $$ $${a^2} + {b^2}$$$$ + $$$$2\sqrt {{{\left( {{a^2} - {b^2}} \right)}^2}{{{{\sin }^2}2\theta } \over 4} + {a^2}{b^2}} $$

We know $$0 \le {\sin ^2}2\theta  \le 1$$

$$\therefore$$ $$0 \le {\left( {{a^2} - {b^2}} \right)^2}{{{{\sin }^2}2\theta } \over 4} \le {{{{\left( {{a^2} - {b^2}} \right)}^2}} \over 4}$$

$$ \Rightarrow $$ $${a^2}{b^2} \le $$ $${\left( {{a^2} - {b^2}} \right)^2}{{{{\sin }^2}2\theta } \over 4} + {a^2}{b^2}$$$$ \le {{{{\left( {{a^2} - {b^2}} \right)}^2}} \over 4} + {a^2}{b^2}$$

$$\therefore$$ Min value of $${u^2} = {a^2} + {b^2}$$ $$ + 2\sqrt {{a^2}{b^2}} $$ = $${\left( {a + b} \right)^2}$$

and Max value of $${u^2} = {a^2} + {b^2}$$ $$ + 2\sqrt {{{{{\left( {{a^2} - {b^2}} \right)}^2}} \over 4} + {a^2}{b^2}} $$

$$= {a^2} + {b^2}$$ $$ + 2\sqrt {{{{{\left( {{a^2} - {b^2}} \right)}^2} + 4{a^2}{b^2}} \over 4}} $$

$$= {a^2} + {b^2}$$ $$ + 2\sqrt {{{{{\left( {{a^2} + {b^2}} \right)}^2}} \over 4}} $$

$$= {a^2} + {b^2}$$ $$+\, {a^2} + {b^2}$$ 

$${ = 2\left( {{a^2} + {b^2}} \right)}$$

Max of $${u^2}$$ - Min of $${u^2}$$ = $${2\left( {{a^2} + {b^2}} \right)}$$ - $${\left( {a + b} \right)^2}$$

= $${2\left( {{a^2} + {b^2}} \right)}$$ - $${\left( {{a^2} + {b^2} + 2ab} \right)}$$

= $$\sqrt {{{ = 2\left( {{a^2} + {b^2} - 2ab} \right)} \over 4}} $$

= $${\left( {a - b} \right)^2}$$

</details>

---

### Q261. (JEE MAIN 2004 · medium)

The sides of a triangle are $$\sin \alpha ,\,\cos \alpha $$ and $$\sqrt {1 + \sin \alpha \cos \alpha } $$ for some $$0 < \alpha  < {\pi  \over 2}$$. Then the greatest angle of the triangle is :

A. $${150^ \circ }$$
B. $${90^ \circ }$$
C. $${120^ \circ }$$
D. $${60^ \circ }$$

**Answer:** C

<details><summary>Solution</summary>

Let $$a = \sin \alpha ,b = \cos \alpha $$

and $$c = \sqrt {1 + \sin \alpha \cos \alpha } $$

Clearly $$a$$ and $$b < 1$$ but $$c > 1$$ 

as $$\,\,\,\sin \alpha  > 0$$ and $$\cos \alpha  > 0$$

$$\therefore$$ $$c$$ is the greatest side and greatest angle is $$C$$

$$\therefore$$ $$\cos C = {{{a^2} + {b^2} - {c^2}} \over {2ab}}$$ 

$$ = {{{{\sin }^2}\alpha  + {{\cos }^2}\alpha  - 1 - \sin \alpha \cos \alpha } \over {2\,\sin \alpha \cos \alpha }}$$

$$ =  - {1 \over 2}$$ 

$$\therefore$$ $$C = {120^ \circ }$$

</details>

---

### Q262. (JEE MAIN 2004 · easy)

A person standing on the bank of a river observes that the angle of elevation of the top of a tree on the opposite bank of the river is $${60^ \circ }$$ and when he retires $$40$$ meters away from the tree the angle of elevation becomes $${30^ \circ }$$. The breadth of the river is :

A. $$60\,\,m$$
B. $$30\,\,m$$
C. $$40\,\,m$$
D. $$20\,\,m$$

**Answer:** D

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/QT8sYKAKhRWSAgBks/LgO949hcSDlVkqbSn9QPHkwVbFrrA/8EcWnxRpvwIJcPvz0TNLOs/image.png)

From the figure

$$\tan {60^ \circ } = {y \over x}$$

$$ \Rightarrow y = \sqrt {3x} .......\left( 1 \right)$$

$$\tan {30^ \circ } = {y \over {x + 40}}$$

$$ \Rightarrow y = {{x + 40} \over {\sqrt 3 }}........\left( 2 \right)$$

From $$(1)$$ and $$(2),$$ 

$$\sqrt 3 x = {{x + 40} \over {\sqrt 3 }} \Rightarrow x = 20m$$

</details>

---

### Q263. (JEE ADVANCED 2004 · easy)

Given both $$\theta $$ and $$\phi $$ are acute angles and $$\sin \,\theta  = {1 \over 2},\,$$ $$\cos \,\phi  = {1 \over 3},$$ then the value of $$\theta  + \phi $$ belongs to

A. $$\left( {{\pi  \over 3},\left. {{\pi  \over 2}} \right]} \right.$$
B. $$\left( {{\pi  \over 2},{{2\pi } \over 3}} \right)$$
C. $$\left( {{{2\pi } \over 3},\left. {{{5\pi } \over 6}} \right]} \right.$$
D. $$\left( {{{5\pi } \over 6},\pi } \right]$$

**Answer:** B

---

### Q264. (JEE ADVANCED 2004 · easy)

The sides of a triangle are in the ratio $$1:\sqrt 3 :2$$, then the angles of the triangle are in the ratio

A. $$1:3:5$$
B. $$2:3:4$$
C. $$3:2:1$$
D. $$1:2:3$$

**Answer:** D

---

### Q265. (JEE MAIN 2003 · medium)

The sum of the radii of inscribed and circumscribed circles for an $$n$$ sided regular polygon of side $$a, $$ is :

A. $${a \over 4}\cot \left( {{\pi  \over {2n}}} \right)$$
B. $$a\cot \left( {{\pi  \over {n}}} \right)$$
C. $${a \over 2}\cot \left( {{\pi  \over {2n}}} \right)$$
D. $$a\cot \left( {{\pi  \over {2n}}} \right)$$

**Answer:** C

<details><summary>Solution</summary>

$$\tan \left( {{\pi  \over n}} \right) = {a \over {2r}};\,\,\sin \left( {{\pi  \over n}} \right) = {a \over {2R}}$$

$$r + R = {a \over 2}\left[ {\cot {\pi  \over n} + \cos ec{\pi  \over n}} \right]$$

$$ = {a \over 2}\left[ {{{\cos {\pi  \over n} + 1} \over {\sin {\pi  \over n}}}} \right]$$

$$ = {a \over 2}\left[ {{{2{{\cos }^2}{\pi  \over {2n}}} \over {2\sin {\pi  \over {2n}}\cos {\pi  \over {2n}}}}} \right]$$

$$ = {a \over 2}\cot {\pi  \over {2\pi }}$$![](https://app-content.cdn.examgoal.net/fly/@width/image/1kwj5c728/3dbfb32f-aec8-426a-86ca-495696731c70/859754f0-503c-11ec-87d6-07ff3bfe6155/file-1kwj5c729.png)

</details>

---

### Q266. (JEE MAIN 2003 · medium)

In a triangle $$ABC$$, medians $$AD$$ and $$BE$$ are drawn. If $$AD=4$$, 

$$\angle DAB = {\pi  \over 6}$$ and $$\angle ABE = {\pi  \over 3}$$, then the area of the $$\angle \Delta ABC$$ is :

A. $${{64} \over 3}$$
B. $${8 \over 3}$$
C. $${{16} \over 3}$$
D. $${{32} \over {3\sqrt 3 }}$$

**Answer:** D

<details><summary>Solution</summary>

![](https://imagex.cdn.examgoal.net/TONcKcKZHZi8zsHu7/VOPqvndsFiRvx0bZIkRTq0fdv4Szs/2ntNvEP2G1RjSRkGv0zzEB/image.png)

$$AP = {2 \over 3}AD = {8 \over 3};\,\,PD = {4 \over 3};\,\,$$

Let $$PB=x$$ 

$$\tan {60^ \circ } = {{8/3} \over x}$$

or $$x = {8 \over {3\sqrt 3 }}$$

Area of $$\Delta ABD$$

$$ = {1 \over 2} \times 4 \times {8 \over {3\sqrt 3 }} = {{16} \over {3\sqrt 3 }}$$

$$\therefore$$ Area of $$\Delta ABC$$

$$ = 2 \times {{16} \over {3\sqrt 3 }} = {{32} \over {3\sqrt 3 }}$$

$$\left[ \, \right.$$ As median of a $$\Delta $$ divides it into two $$\Delta 's$$ of equal area. $$\left. \, \right]$$

</details>

---

### Q267. (JEE MAIN 2003 · medium)

If in a $$\Delta ABC$$ $$a\,{\cos ^2}\left( {{C \over 2}} \right) + c\,{\cos ^2}\left( {{A \over 2}} \right) = {{3b} \over 2},$$ then the sides $$a, b$$ and $$c$$ :

A. satisfy $$a+b=c$$
B. are in A.P
C. are in G.P
D. are in H.P

**Answer:** B

<details><summary>Solution</summary>

If $$a\,{\cos ^2}\left( {{C \over 2}} \right) + c\,{\cos ^2}\left( {{A \over 2}} \right) = {{3b} \over 2}$$

$$a\left[ {\cos C + 1} \right] + c\left[ {\cos A + 1} \right] = 3b$$

$$\left( {a + c} \right) + \left( {a\cos C + c\cos \,B} \right) = 3b$$

$$a + c + b = 3b$$ or $$a + c = 2b$$

or $$a,b,c$$ are in $$A.P.$$

</details>

---

### Q268. (JEE ADVANCED 2003 · medium)

If the angles of a triangle are in the ratio $$4:1:1$$, then the ratio of the longest side to the perimeter is

A. $$\sqrt 3 :\left( {2 + \sqrt 3 } \right)$$
B. $$1:6$$
C. $$1:2 + \sqrt 3 $$
D. $$2:3$$

**Answer:** A

---

### Q269. (JEE ADVANCED 2003 · hard)

If $${I_n}$$ is the area of $$n$$ sided regular polygon inscribed in a circle of unit radius and $${O_n}$$ be the area of the polygon circumscribing the given circle, prove that 
$$${I_n} = {{{O_n}} \over 2}\left( {1 + \sqrt {1 - {{\left( {{{2{I_n}} \over n}} \right)}^2}} } \right)$$$


**Answer:** Solve it.

---

### Q270. (JEE MAIN 2002 · medium)

The number of solution of $$\tan \,x + \sec \,x = 2\cos \,x$$ in $$\left[ {0,\,2\,\pi } \right]$$  is

A. 2
B. 3
C. 0
D. 1

**Answer:** B

<details><summary>Solution</summary>

We can simplify the equation by converting everything to sines and cosines:

$$\frac{\sin x}{\cos x} + \frac{1}{\cos x} = 2\cos x$$

Multiplying through by $\cos x$ gives:

$$\sin x + 1 = 2\cos^2 x$$

Using the identity $\cos^2 x + \sin^2 x = 1$, we can substitute $\sin^2 x$ with $1 - \cos^2 x$ to get:

$$\sin x + 1 = 2 - 2\sin^2 x$$

Rearranging terms gives:

$$2\sin^2 x + \sin x - 1 = 0$$

This is a quadratic equation in $\sin x$, which we can solve using the quadratic formula:

$$\sin x = \frac{-1 \pm \sqrt{1 + 8}}{4}$$

The discriminant is positive, so there are two solutions for $\sin x$:

$$\sin x = \frac{-1 \pm \sqrt{9}}{4} = -1, \frac{1}{2}$$

For $\sin x = -1$, we have $x = \frac{3\pi}{2}$.

For $\sin x = \frac{1}{2}$, we have $x = \frac{\pi}{6}, \frac{5\pi}{6}$.

Therefore, there are a total of $\boxed{3}$ solutions in the interval $\left[ 0, 2\pi \right]$.

</details>

---

### Q271. (JEE MAIN 2002 · medium)

The sides of a triangle are $$3x + 4y,$$ $$4x + 3y$$ and $$5x + 5y$$ where $$x$$, $$y>0$$ then the triangle is :

A. right angled
B. obtuse angled
C. equilateral
D. none of these

**Answer:** B

<details><summary>Solution</summary>

Let $$\,\,\,\,a = 3x + 4y,b = 4x + 3y$$ 

and $$c = 5x + 5y$$ 

as $$\,\,\,\,x,y > 0,c = 5x + 5y$$ is the largest side

$$\therefore$$ $$C$$ is the largest angle. Now

$$\cos \,C = {{{{\left( {3x + 4y} \right)}^2} + {{\left( {4x + 3y} \right)}^3} - {{\left( {5x + 5y} \right)}^2}} \over {2\left( {3x + 4y} \right)\left( {4x + 3y} \right)}}$$

$$ = {{ - 2xy} \over {2\left( {3x + 4y} \right)\left( {4x + 3y} \right)}} < 0$$

$$\therefore$$ $$C$$ is obtuse angle $$ \Rightarrow \Delta ABC$$ is obtuse angled

</details>

---

### Q272. (JEE MAIN 2002 · medium)

In a triangle with sides $$a, b, c,$$ $${r_1} > {r_2} > {r_3}$$ (which are the ex-radii) then  :

A. $$a>b>c$$
B. $$a < b < c$$
C. $$a > b$$ and $$b < c$$
D. $$a < b$$ and $$b > c$$

**Answer:** A

<details><summary>Solution</summary>

$${r_1} > {r_2} > {r_3}$$

$$ \Rightarrow {\Delta  \over {s - a}} > {\Delta  \over {s - b}} > {\Delta  \over {s - c}};$$

$$ \Rightarrow s - a < s - b < s - c$$

$$ \Rightarrow  - a <  - b <  - c$$

$$ \Rightarrow a > b > c$$

</details>

---

### Q273. (JEE ADVANCED 2002 · easy)

The number of integral values of $$k$$ for which the equation $$7\cos x + 5\sin x = 2k + 1$$ has a solution  is

A. 4
B. 8
C. 10
D. 12

**Answer:** B

---

### Q274. (JEE ADVANCED 2002 · medium)

Which of the following pieces of data does NOT uniquely determine an acute-angled triangle $$ABC$$ ($$R$$ being the radius of the circumcircle)?

A. $$a,\,\sin \,A,sin\,B$$
B. $$a,b,c$$
C. $$a,\,\sin \,B,R$$
D. $$a,\,\sin \,A,R$$

**Answer:** D

---

### Q275. (JEE ADVANCED 2001 · medium)

If $$\alpha  + \beta  = \pi /2$$ and $$\beta  + \gamma  = \alpha ,$$ then $$\tan \,\alpha \,$$ equals

A. $$2\left( {\tan \beta  + \tan \gamma } \right)$$
B. $$\,\tan \beta  + \tan \gamma $$
C. $$\tan \beta  + 2\tan \gamma $$
D. $$2\tan \beta  + \tan \gamma $$

**Answer:** C

---

### Q276. (JEE ADVANCED 2001 · medium)

The maximum value of $$\left( {\cos {\alpha _1}} \right).\left( {\cos {\alpha _2}} \right).....\left( {\cos {\alpha _n}} \right),$$  under the restrictions 
$$0 \le {\alpha _1},{\alpha _2},....,{\alpha _n} \le {\pi  \over 2}$$ vand $$\left( {\cot {\alpha _1}} \right).\left( {\cot {\alpha _2}} \right)....\left( {\cot {\alpha _n}} \right) = 1$$  is

A. $$1/{2^{n/2}}$$
B. $$1/{2^n}$$
C. $$1/2n\,$$
D. 1

**Answer:** A

---

### Q277. (JEE ADVANCED 2001 · medium)

The number of distinct real roots of $$\left| {\matrix{
   {\sin x} & {\cos x} & {\cos x}  \cr 
   {\cos x} & {\sin x} & {\cos x}  \cr 
   {\cos x} & {\cos x} & {\sin x}  \cr 

 } } \right|\,$$ 

$$\, = 0$$  in the interval $$ - {\pi  \over 4} \le x \le {\pi  \over 4}$$ is

A. 0
B. 2
C. 1
D. 3

**Answer:** C

---

### Q278. (JEE ADVANCED 2001 · easy)

A man from the top of a $$100$$ metres high tower sees a car moving towards the tower at an angle of depression of $${30^ \circ }$$. After some time,the angle of depression becomes $${60^ \circ }$$. The distance (in metres) travelled by the car during this time is

A. $$100\sqrt 3 $$
B. $$200\sqrt 3 /3$$
C. $$100\sqrt 3 /3$$
D. $$200\sqrt 3 $$

**Answer:** B

---

### Q279. (JEE ADVANCED 2001 · medium)

If $$\Delta $$ is the area of a triangle with side lengths $$a, b, c, $$ then show that $$\Delta  \le {1 \over 4}\sqrt {\left( {a + b + c} \right)abc} $$. Also show that the equality occurs in the above inequality if and only if $$a=b=c$$.


**Answer:** Solve it.

---

### Q280. (JEE ADVANCED 2000 · easy)

Let $$f\left( \theta  \right) = \sin \theta \left( {\sin \theta  + \sin 3\theta } \right)$$. Then $$f\left( \theta  \right)$$ is

A. $$ \ge 0\,\,$$ only when $$\theta  \ge 0$$
B. $$ \le 0$$ for all real $$\theta $$
C. $$ \ge 0$$ for all real $$\theta $$
D. $$ \le 0$$ only when $$\theta  \le 0$$

**Answer:** C

---

### Q281. (JEE ADVANCED 2000 · easy)

In any triangle $$ABC,$$ prove that 
$$$\cot {A \over 2} + \cot {B \over 2} + \cot {C \over 2} = \cot {A \over 2}\cot {B \over 2}\cot {C \over 2}.$$$


**Answer:** Solve it.

---

### Q282. (JEE ADVANCED 2000 · easy)

In a triangle $$ABC$$, $$2ac\,\sin {1 \over 2}\left( {A - B + C} \right) = $$

A. $${a^2} + {b^2} - {c^2}$$
B. $${c^2} + {a^2} - {b^2}$$
C. $${b^2} - {c^2} - {a^2}$$
D. $${c^2} - {a^2} - {b^2}$$

**Answer:** B

---

### Q283. (JEE ADVANCED 2000 · easy)

In a triangle $$ABC$$, let $$\angle C = {\pi  \over 2}$$. If $$r$$ is the inradius and $$R$$ is the circumradius of the triangle, then $$2(r+R)$$ is equal to

A. $$a+b$$
B. $$b+c$$
C. $$c+a$$
D. $$a+b+c$$

**Answer:** A

---

### Q284. (JEE ADVANCED 2000 · easy)

A pole stands vertically inside a triangular park $$\Delta ABC$$. If the angle of elevation of the top of the pole from each corner of the park is same, then in $$\Delta ABC$$ the foot of the pole is at the

A. centroid
B. circumcentre
C. incentre
D. orthocentre

**Answer:** B

---

### Q285. (JEE ADVANCED 2000 · hard)

Let $$ABC$$ be a triangle with incentre $$I$$ and inradius $$r$$. Let $$D,E,F$$ be the feet of the perpendiculars from $$I$$ to the sides $$BC$$, $$CA$$ and $$AB$$ respectively. If $${r_1},{r_2}$$ and $${r_3}$$ are the radii of circles inscribed in the quadrilaterals $$AFIE$$, $$BDIF$$ and $$CEID$$ respectively, prove that 
$$${{{r_1}} \over {r - {r_1}}} + {{{r_2}} \over {r - {r_2}}} + {{{r_3}} \over {r - {r_3}}} = {{{r_1}{r_2}{r_3}} \over {\left( {e - {r_1}} \right)\left( {r - {r_2}} \right)\left( {r - {r_3}} \right)}}$$$


**Answer:** Solve it.

---

### Q286. (JEE ADVANCED 1999 · easy)

In a triangle $$PQR,\angle R = \pi /2$$. If $$\,\,\tan \left( {P/2} \right)$$  and $$\tan \left( {Q/2} \right)$$ are the roots of the equation $$a{x^2} + bx + c = 0\left( {a \ne 0} \right)$$ then.

A. $$a + b = c$$
B. $$a + c = b$$
C. $$b + c = a$$
D. $$b = c$$

**Answer:** A

---

### Q287. (JEE ADVANCED 1999 · medium)

For a positive integer $$\,n$$,  let 

 $${f_n}\left( \theta  \right) = \left( {\tan {\theta  \over 2}} \right)\,\left( {1 + \sec \theta } \right)\,\left( {1 + \sec 2\theta } \right)\,\left( {1 + \sec 4\theta } \right).....\left( {1 + \sec {2^n}\theta } \right).$$ Then

A. $${f_2}\left( {{\pi  \over {16}}} \right) = 1$$
B. $${f_3}\left( {{\pi  \over {32}}} \right) = 1$$
C. $${f_4}\left( {{\pi  \over {64}}} \right) = 1$$
D. $${f_5}\left( {{\pi  \over {128}}} \right) = 1$$

**Answer:** B

---

### Q288. (JEE ADVANCED 1999 · hard)

Let $$ABC$$ be a triangle having $$O$$ and $$I$$ as its circumcenter and in centre respectively. If $$R$$ and $$r$$ are the circumradius and the inradius, respectively, then prove that $${\left( {IO} \right)^2} = {R^2} - 2{\mathop{\rm Rr}\nolimits} $$. Further show that the triangle BIO is a right-angled triangle if and only if $$b$$ is arithmetic mean of $$a$$ and $$c$$.


**Answer:** Solve it.

---

### Q289. (JEE ADVANCED 1998 · easy)

The number of values of $$x\,\,$$ in the interval $$\left[ {0,\,5\pi } \right]$$ satisfying the equation $$3\,{\sin ^2}x - 7\,\sin \,x + 2 = 0$$ is

A. 0
B. 5
C. 6
D. 10

**Answer:** C

---

### Q290. (JEE ADVANCED 1998 · easy)

Which of the following number(s) is /are rational?

A. $$\sin {\mkern 1mu} {15^ \circ }$$
B. $$\cos {\mkern 1mu} {15^ \circ }$$
C. $$\sin {\mkern 1mu} {15^ \circ }{\mkern 1mu} \cos {\mkern 1mu} {15^ \circ }$$
D. $$\sin {\mkern 1mu} {15^ \circ }{\mkern 1mu} \cos {\mkern 1mu} {75^ \circ }$$

**Answer:** C

---

### Q291. (JEE ADVANCED 1998 · medium)

Prove that $$\tan \,\alpha  + 2\tan 2\alpha  + 4\tan 4\alpha  + 8\cot 8\alpha  = \cot \alpha $$


**Answer:** Solve it.

---

### Q292. (JEE ADVANCED 1998 · easy)

Let $${A_0}{A_1}{A_2}{A_3}{A_4}{A_5}$$ be a regular hexagon inscribed in a circle of unit radius. Then the product of the lengths of the line segments $${A_0}{A_1},{A_0}{A_2}$$ and $${A_0}{A_4}$$ is

A. $${3 \over 4}$$
B. $$3\sqrt 3 $$
C. $$3$$
D. $${{3\sqrt 3 } \over 2}$$

**Answer:** C

---

### Q293. (JEE ADVANCED 1998 · medium)

If in a triangle $$PQR$$, $$\sin P,\sin Q,\sin R$$ are in $$A.P.,$$ then

A. the altitudes are in $$A.P.$$
B. the altitudes are in $$H.P.$$
C. the medians are in $$G.P.$$
D. the medians are in $$A.P$$

**Answer:** B

---

### Q294. (JEE ADVANCED 1998 · medium)

A bird flies in a circle on a horizontal plane. An observer stands at a point on the ground. Suppose $${60^ \circ }$$ and $${30^ \circ }$$ are the maximum and the minimum angles of elevation of the bird and that they occur when the bird is at the points $$P$$ and $$Q$$ respectively on its path. Let $$\theta $$ be the angle of elevation of the bird when it is a point on the are of the circle exactly midway between $$P$$ and $$Q$$. Find the numerical value of  $${\tan ^2}\theta $$. (Assume that the observer is not inside the vertical projection of the path of the bird.)


**Answer:** $${3 \over 5}$$ 

---

### Q295. (JEE ADVANCED 1998 · medium)

Prove that a triangle $$ABC$$ is equilateral if and only if $$\tan A + \tan B + \tan C = 3\sqrt 3 $$.


**Answer:** Solve it.

---

### Q296. (JEE ADVANCED 1997 · hard)

Prove that the values of the function $${{\sin x\cos 3x} \over {\sin 3x\cos x}}$$ do not lie between $${1 \over 3}$$ and 3 for any real $$x.$$


**Answer:** Solve it.

---

### Q297. (JEE ADVANCED 1997 · hard)

Prove that $$\sum\limits_{k = 1}^{n - 1} {\left( {n - k} \right)\,\cos \,{{2k\pi } \over n} =  - {n \over 2},} $$ where $$n \ge 3$$  is an integer.


**Answer:** Solve it.

---

### Q298. (JEE ADVANCED 1997 · medium)

The real roots of the equation $$\,{\cos ^7}x + {\sin ^4}x = 1$$ in the interval $$\left( { - \pi ,\pi } \right)$$ are ...., ...., and ______.


**Answer:** $$ - {\pi  \over 2},{\pi  \over 2},0$$ 

---

### Q299. (JEE ADVANCED 1996 · easy)

$${\sec ^2}\theta  = {{4xy} \over {{{\left( {x + y} \right)}^2}}}\,$$ is true if and only if

A. $$x + y \ne 0\,$$
B. $$x = y,\,x \ne 0$$
C. $$x = y\,$$
D. $$x \ne 0,\,y \ne 0$$

**Answer:** B

---

### Q300. (JEE ADVANCED 1996 · medium)

Find all values of $$\theta $$  in the interval $$\left( { - {\pi  \over 2},{\pi  \over 2}} \right)$$ satisfying the equation $$\left( {1 - \tan \,\theta } \right)\left( {1 + \tan \,\theta } \right)\,\,{\sec ^2}\theta  + \,\,{2^{{{\tan }^2}\theta }} = 0.$$


**Answer:** $$ \pm {\pi  \over 3}$$ 

---

### Q301. (JEE ADVANCED 1996 · medium)

General value of $$\theta $$ satisfying the equation $${\tan ^2}\theta  + \sec \,2\,\theta  = 1$$ is _________.


**Answer:** $$n\pi ,n\pi  \pm {\pi  \over 3}$$ 

---

### Q302. (JEE ADVANCED 1996 · medium)

In a triangle $$ABC$$, $$a:b:c=4:5:6$$. The ratio of the radius of the circumcircle to that of the incircle is ............


**Answer:** $$16:7$$ 

---

### Q303. (JEE ADVANCED 1995 · hard)

The minimum value of the expression $$\sin \,\alpha  + \sin \,\beta \, + \sin \,\gamma ,\,$$  where $$\alpha ,\,\beta ,\,\gamma $$ are real numbers satisfying $$\alpha  + \beta  + \gamma  = \pi $$ is

A. positive
B. zero
C. negative
D. -3

**Answer:** C

---

### Q304. (JEE ADVANCED 1995 · medium)

$$\,3{\left( {\sin x - \cos x} \right)^4} + 6{\left( {\sin x + \cos x} \right)^2} + 4\left( {{{\sin }^6}x + {{\cos }^6}x} \right) = $$

A. 11
B. 12
C. 13
D. 14

**Answer:** C

---

### Q305. (JEE ADVANCED 1995 · easy)

The general values of $$\theta $$ satisfying the equation $$2{\sin ^2}\theta  - 3\sin \theta  - 2 = 0$$ is

A. $$n\pi  + {\left( { - 1} \right)^n}\pi /6$$
B. $$n\pi  + {\left( { - 1} \right)^n}\pi /2 $$
C. $$n\pi  + {\left( { - 1} \right)^n}5\pi /6$$
D. $$n\pi  + {\left( { - 1} \right)^n}7\pi /6$$

**Answer:** D

---

### Q306. (JEE ADVANCED 1995 · medium)

Find the smallest positive number $$p$$ for which the equation $$\cos \left( {p\,\sin x} \right) = \sin \left( {p\cos x} \right)$$ has a solution $$x\, \in \,\left[ {0,2\pi } \right]$$.


**Answer:** $${{\pi \sqrt 2 } \over 4}$$ 

---

### Q307. (JEE ADVANCED 1995 · easy)

In a triangle $$ABC$$, $$\angle B = {\pi  \over 3}$$ and $$\angle C = {\pi  \over 4}$$. Let $$D$$ divide $$BC$$ internally in the ratio $$1:3$$ then $${{\sin \angle BAD} \over {\sin \angle CAD}}$$ is equal to

A. $${1 \over {\sqrt 6 }}$$
B. $${1 \over 3}$$
C. $${1 \over {\sqrt 3 }}$$
D. $$\sqrt {{2 \over 3}} $$

**Answer:** A

---

### Q308. (JEE ADVANCED 1994 · easy)

If $$\omega \,$$ is an imaginary cube root of unity then the value of $$\sin \left\{ {\left( {{\omega ^{10}} + {\omega ^{23}}} \right)\pi  - {\pi  \over 4}} \right\}$$ is

A. $$ - {{\sqrt 3 } \over 2}\,$$
B. $$ - {1 \over {\sqrt 2 }}$$
C. $${1 \over {\sqrt 2 }}$$
D. $${{\sqrt 3 } \over 2}$$

**Answer:** C

---

### Q309. (JEE ADVANCED 1994 · medium)

Let $$2{\sin ^2}x + 3\sin x - 2 > 0$$ and $${x^2} - x - 2 < 0$$ ($$x$$ is measured in radians). Then $$x$$ lies in the interval

A. $$\left( {{\pi  \over 6},\,{{5\pi } \over 6}} \right)\,\,$$
B. $$\left( { - 1,\,{{5\pi } \over 6}} \right)$$
C. $$\left( { - 1,\,2} \right)\,\,\,$$
D. $$\left( {{\pi  \over 6},\,2} \right)$$

**Answer:** D

---

### Q310. (JEE ADVANCED 1994 · easy)

Let $$0 < x < {\pi  \over 4}$$ then $$\left( {\sec 2x - \tan 2x} \right)$$ equals

A. $$\tan \left[ {x - {\pi  \over 4}} \right]$$
B. $$\tan \left[ {{\pi  \over 4} - x} \right]$$
C. $$\tan \left[ {x +  {\pi  \over 4}} \right]$$
D. $${\tan ^2}\left[ {x + {\pi  \over 4}} \right]$$

**Answer:** B

---

### Q311. (JEE ADVANCED 1994 · medium)

Let $$n$$  be a positive integer such that $$\sin {\pi  \over {2n}} + \cos {\pi  \over {2n}} = {{\sqrt n } \over 2}.$$ Then

A. $$6 \le n \le 8$$
B. $$4 < n \le 8$$
C. $$4 \le n \le 8$$
D. $$4 < n < 8$$

**Answer:** D

---

### Q312. (JEE ADVANCED 1994 · easy)

If the lengths of the sides of triangle are $$3, 5, 7$$ then the largest angle of the triangle is

A. $${\pi  \over 2}$$
B. $${5\pi  \over 6}$$
C. $${2\pi  \over 3}$$
D. $${3\pi  \over 4}$$

**Answer:** C

---

### Q313. (JEE ADVANCED 1994 · medium)

Consider the following statements connecting a triangle $$ABC$$ 
(i) The sides $$a, b, c$$ and area $$\Delta $$ are rational.

(ii) $$a,\tan {B \over 2},\tan {c \over 2}$$ are rational.

(iii) $$a,\sin A,\sin B,\sin C$$ are rational.

Prove that $$\left( i \right) \Rightarrow \left( {ii} \right) \Rightarrow \left( {iii} \right) \Rightarrow \left( i \right)$$


**Answer:** Solve it.

---

### Q314. (JEE ADVANCED 1994 · hard)

Let $${A_1},{A_2},........,{A_n}$$ be the vertices of an $$n$$-sided regular polygon such that $${1 \over {{A_1}{A_2}}} = {1 \over {{A_1}{A_3}}} + {1 \over {{A_1}{A_4}}}$$, Find the value of $$n$$.


**Answer:** $$7$$

---

### Q315. (JEE ADVANCED 1994 · medium)

A tower $$AB$$ leans towards west making an angle $$\alpha $$ with the vertical. The angular elevation of $$B$$, the topmost point of the tower is $$\beta $$ as observed from a point $$C$$ due west of $$A$$ at a distance $$d$$ from $$A$$. If the angular elevation of $$B$$ from a point $$D$$ due east of $$C$$ at a distance $$2d$$ from $$C$$ is $$\gamma $$, then prove that $$2$$ tan $$\alpha  =  - \cot \beta  + \cot \gamma $$.


**Answer:** Solve it.

---

### Q316. (JEE ADVANCED 1994 · easy)

A circle is inscribed in an equilateral triangle of side $$a$$.  The area of any square inscribed in this circle is ..............


**Answer:** $${{{a^2}} \over 6}$$ sq. unit

---

### Q317. (JEE ADVANCED 1994 · medium)

In a triangle $$ABC$$, $$AD$$ is the altitude from $$A$$. Given $$b>c$$, $$\angle C = {23^ \circ }$$ and $$AD = {{abc} \over {{b^2} - {c^2}}}$$ then $$\angle B = $$.................


**Answer:** $${113^ \circ }$$

---

### Q318. (JEE ADVANCED 1993 · medium)

Number of solutions of the equation $$\tan x + \sec x = 2\cos x\,$$ lying in the interval $$\left[ {0,2\pi } \right]$$ is:

A. 0
B. 1
C. 2
D. 3

**Answer:** C

---

### Q319. (JEE ADVANCED 1993 · medium)

Determine the smallest positive value of  number $$x$$ (in degrees) for which 
$$$\tan \left( {x + {{100}^ \circ }} \right) = \tan \left( {x + {{50}^ \circ }} \right)\,\tan \left( x \right)\tan \left( {x - {{50}^ \circ }} \right).$$$


**Answer:** $${30^ \circ }$$ 

---

### Q320. (JEE ADVANCED 1993 · medium)

If $$A > 0,B > 0\,$$ and $$A + B = \pi /3,$$ then the maximum value of tan A tan B is _______.


**Answer:** $${\raise0.5ex\hbox{$\scriptstyle 1$}
\kern-0.1em/\kern-0.15em
\lower0.25ex\hbox{$\scriptstyle 3$}}$$ 

---

### Q321. (JEE ADVANCED 1993 · easy)

If $$K = \sin \left( {\pi /18} \right)\sin \left( {5\pi /18} \right)\sin \left( {7\pi /18} \right),$$  then the numerical value of K is ______.


**Answer:** $${\raise0.5ex\hbox{$\scriptstyle 1$}
\kern-0.1em/\kern-0.15em
\lower0.25ex\hbox{$\scriptstyle 8$}}$$ 

---

### Q322. (JEE ADVANCED 1993 · medium)

An observer at $$O$$ notices that the angle of elevation of the top of a tower is $${30^ \circ }$$. The line joining $$O$$ to the base of the tower makes an angle of $${\tan ^{ - 1}}\left( {1/\sqrt 2 } \right)$$ with the North and is inclined Eastwards. The observer travels a distance of $$300$$ meters towards the North to a point A and finds the tower to his East. The angle of elevation of the top of the tower at $$A$$ is $$\phi $$, Find $$\phi $$ and the height of the tower.


**Answer:** $${45^ \circ }$$,  $${150\sqrt 2 }$$  $$m$$

---

### Q323. (JEE ADVANCED 1993 · medium)

If in a triangle $$ABC$$, $${{2\cos A} \over a} + {{\cos B} \over b} + {{2\cos C} \over c} = {a \over {bc}} + {b \over {ca}},$$ then the value of the angle $$A$$ is .................... degrees.


**Answer:** $${90^ \circ }$$

---

### Q324. (JEE ADVANCED 1992 · medium)

In this questions there are entries in columns 1 and 2. Each entry in column 1 is related to exactly one entry in column 2. Write the correct letter from column 2 against the entry number in column 1 in your answer book.
$${{\sin \,3\alpha } \over {\cos 2\alpha }}$$ is

 
**Column $${\rm I}$$**

(A) positive

(B) negative

 

**Column $${\rm I}$$$${\rm I}$$**

(p) $$\left( {{{13\pi } \over {48}},{{14\pi } \over {48}}} \right)$$ 

(q) $$\left( {{{14\pi } \over {48}},\,{{18\pi } \over {48}}} \right)$$ 

(r) $$\left( {{{18\pi } \over {48}},\,{{23\pi } \over {48}}} \right)$$ 

(s) $$\left( {0,\,{\pi  \over 2}} \right)$$

 
**Options:-**

A. $$\left( A \right) - r,\,\left( B \right) - q$$
B. $$\left( A \right) - r,\,\left( B \right) - p$$
C. $$\left( A \right) - s,\,\left( B \right) - r$$
D. $$\left( A \right) - p,\,\left( B \right) - q$$

**Answer:** B

---

### Q325. (JEE ADVANCED 1992 · medium)

Show that the value of $${{\tan x} \over {\tan 3x}},$$ wherever defined never lies between $${1 \over 3}$$ and 3.


**Answer:** Solve it.

---

### Q326. (JEE ADVANCED 1992 · medium)

Three circles touch the one another externally. The tangent at their point of contact meet at a point whose distance from a point of contact is $$4$$. Find the ratio of the product of the radii to the sum of the radii of the circles.


**Answer:** $$16:1$$ 

---

### Q327. (JEE ADVANCED 1991 · medium)

If $$\exp \,\,\,\left\{ {\left( {\left( {{{\sin }^2}x + {{\sin }^4}x + {{\sin }^6}x + \,\,\,..............\infty } \right)\,In\,\,2} \right)} \right\}$$ satiesfies the equation $${x^2} - 9x + 8 = 0,$$  find the value of $${{\cos x} \over {\cos x + \sin x}},\,0 < x < {\pi  \over 2}.$$


**Answer:** $${{\sqrt 3  - 1} \over 2}$$ 

---

### Q328. (JEE ADVANCED 1991 · medium)

The value of 

$$\sin {\pi  \over {14}}\sin {{3\pi } \over {14}}\sin {{5\pi } \over {14}}\sin {{7\pi } \over {14}}\sin {{9\pi } \over {14}}\sin {{11\pi } \over {14}}\sin {{13\pi } \over {14}}$$ is equal to ______.


**Answer:** $${\raise0.5ex\hbox{$\scriptstyle 1$}
\kern-0.1em/\kern-0.15em
\lower0.25ex\hbox{$\scriptstyle {64}$}}$$ 

---

### Q329. (JEE ADVANCED 1991 · medium)

In a triangle of base a the ratio of the other two sides is $$r\left( { < 1} \right)$$. Show that the altitude of the triangle is less than of equal to $${{ar} \over {1 - {r^2}}}$$


**Answer:** Solve it.

---

### Q330. (JEE ADVANCED 1991 · medium)

A man notices two objects in a straight line due west. After walking a distance $$c$$ due north he observes that the objects subtend an angle $$\alpha $$  at his eye; and, after walking a further distance $$2c$$ due north, an angle $$\beta $$. Show that the distance between the objects is $${{8c} \over {3\cot \beta  - \cot \alpha }}$$; the height of the man is being ignored.


**Answer:** Solve it.

---

### Q331. (JEE ADVANCED 1991 · hard)

The sides of a triangle are three consecutive natural numbers and its largest angle is twice the smallest one. Determine the sides of the triangle.


**Answer:** $$4, 5, 6$$

---

### Q332. (JEE ADVANCED 1990 · medium)

The equation $$\left( {\cos p - 1} \right){x^2} + \left( {\cos p} \right)x + \sin p = 0\,$$ 
In the variable x, has real roots. Then p can take any value in the interval

A. $$\left( {0,2\pi } \right)\,$$
B. $$\left( { - \pi ,0} \right)\,\,\,$$
C. $$\left[ { - {\pi  \over 2},{\pi  \over 2}} \right]\,$$
D. $$\left( {0,\pi } \right)$$

**Answer:** D

---

### Q333. (JEE ADVANCED 1990 · medium)

$$ABC$$ is a triangle such that 
$$$\sin \left( {2A + B} \right) = \sin \left( {C - A} \right) = \, - \sin \left( {B + 2C} \right) = {1 \over 2}.$$$
If $$A,\,B$$ and $$C$$ are in arithmetic progression, determine the values of $$A,\,B$$ and $$C$$.


**Answer:** $${45^ \circ },\,\,\,{60^ \circ },\,\,\,{75^ \circ }$$ 

---

### Q334. (JEE ADVANCED 1990 · medium)

In a triangle $$ABC$$, angle $$A$$ is greater than angle $$B$$. If the measures of angles $$A$$ and $$B$$ satify the equation $$3{\mathop{\rm sinx}\nolimits}  - 4si{n^3}x - k = 0,$$ $$0 < k < 1$$, then the measure of angle $$C$$ is

A. $${\pi  \over 3}$$
B. $${\pi  \over 2}$$
C. $${2\pi  \over 3}$$
D. $${5\pi  \over 6}$$

**Answer:** C

---

### Q335. (JEE ADVANCED 1990 · medium)

A vertical tower $$PQ$$ stands at a point $$P$$. Points $$A$$ and $$B$$ are located to the South and East of $$P$$ respectively. $$M$$ is the mid point of $$AB$$. $$PAM$$ is an equilateral triangle; and $$N$$ is the foot of the perpendicular from $$P$$ and $$AB$$. Let $$AN$$$$=20$$ mrtres and the angle of elevation of the top of the tower at $$N$$ is $${\tan ^{ - 1}}\left( 2 \right)$$. Determine the height of the tower and the angles of elevation of the top of the tower at $$A$$ and $$B$$.


**Answer:** $$40\sqrt 3 \,\,\,m,\,\,\,{60^ \circ },\,\,\,{45^ \circ }$$ 

---

### Q336. (JEE ADVANCED 1989 · medium)

The general solutions of $$\,\sin x - 3\sin 2x + \sin 3x = \cos x - 3\cos 2x + \cos 3x$$ is

A. $$n\pi  + {\pi  \over 8}$$
B. $${{n\pi } \over 2} + {\pi  \over 8}$$
C. $${\left( { - 1} \right)^n}{{n\pi } \over 2} + {\pi  \over 8}\,\,$$
D. $$2n\pi  + {\cos ^{ - 1}}{3 \over 2}$$

**Answer:** B

---

### Q337. (JEE ADVANCED 1989 · medium)

$$ABC$$ is a triangular park with $$AB=AC=100$$ $$m$$. A television tower stands at the midpoint of $$BC$$. The angles of elevetion of the top of the tower at $$A, B, C$$ are 45$$^ \circ $$, 60$$^ \circ $$, 60$$^ \circ $$, respectively. Find the height of the tower.


**Answer:** $$50\sqrt 3 $$ $$m$$

---

### Q338. (JEE ADVANCED 1988 · medium)

The value of the expression $$\sqrt 3 \,\cos \,ec\,{20^0} - \sec \,{20^0}$$ is equal to

A. 2
B. $$2\sin {20^0}/\sin {40^0}$$
C. 4
D. $$4\sin {20^0}/\sin {40^0}$$

**Answer:** C

---

### Q339. (JEE ADVANCED 1988 · medium)

The values of $$\theta $$ lying between $$\theta  = \theta $$ and $$\theta  = \pi /2$$ and satisfying the equation 
$$\left| {\matrix{
   {1 + {{\sin }^2}\theta } & {{{\cos }^2}\theta } & {4\sin 4\theta }  \cr 
   {{{\sin }^2}\theta } & {1 + {{\cos }^2}\theta } & {4\sin 4\theta }  \cr 
   {{{\sin }^2}\theta } & {{{\cos }^2}\theta } & {1 + 4\sin 4\theta }  \cr 

 } } \right| = 0$$  are

A. $$7\pi /24$$
B. $$5\pi /24$$
C. $$11\pi /24$$
D. $$\pi /24$$

**Answer:** A

---

### Q340. (JEE ADVANCED 1988 · medium)

A sign -post in the form of an isosceles triangle $$ABC$$ is mounted on a pole of height $$h$$ fixed to the ground. The base $$BC$$ of the triangle is parallel to the ground. A man standing on the ground at a distance $$d$$ from the sign-post finds that the top vertex $$A$$ of the triangle subtends an angle $$\beta $$ and either of the other two vertices subtends the same angle $$\alpha $$ at his feet. Find the area of the triangle.


**Answer:** $$\left( {d\tan \beta  - h} \right)\sqrt {{h^2}{{\cot }^2}\alpha  - {d^2}} $$ 

---

### Q341. (JEE ADVANCED 1988 · medium)

If the angles of a triangle are $${30^ \circ }$$ and $${45^ \circ }$$ and the included side is $$\left( {\sqrt 3  + 1} \right)$$ cms, then the area of the triangle is ...............


**Answer:** $${{\sqrt 3  + 1} \over 2}$$ sq. unit

---

### Q342. (JEE ADVANCED 1987 · easy)

The number of all possible triplets $$\left( {{a_1},\,{a_2},\,{a_3}} \right)$$ such that $${a_1} + {a_2}\,\,\cos \left( {2x} \right) + {a_3}{\sin ^2}\left( x \right) = 0\,$$ for all $$x$$ is

A. zero
B. one
C. three
D. infinite

**Answer:** D

---

### Q343. (JEE ADVANCED 1987 · easy)

The solution set of the system of equations $$X + Y = {{2\pi } \over 3},$$ $$cox\,x + cos\,y = {3 \over 2},$$ where x and y are real, is _____.


**Answer:** $$\phi $$ 

---

### Q344. (JEE ADVANCED 1987 · medium)

The sides of a triangle inscribed in a given circle subtend angles $$\alpha $$, $$\beta $$ and $$\gamma $$ at the centre. The minimum value of the arithmetic mean of $$cos\left[ {\alpha  + {\pi  \over 2}} \right],\,\cos \left[ {\beta  + {\pi  \over 2}} \right]$$ and $$cos\left[ {\gamma  + {\pi  \over 2}} \right]$$ is equal to _______.


**Answer:** $${{ - \sqrt 3 } \over 2}$$ 

---

### Q345. (JEE ADVANCED 1987 · medium)

The set of all $$x$$  in the interval $$\left[ {0,\,\pi } \right]$$ for which $$2\,{\sin ^2}x - 3$$ $$\sin x + 1 \ge 0,$$ is _____.


**Answer:** $$\,\left[ {0,{\pi  \over 6}} \right]U\left\{ {{\pi  \over 2}} \right\}U\left[ {{{s\pi } \over 6},\pi } \right]$$ 

---

### Q346. (JEE ADVANCED 1987 · hard)

In a triangle, the lengths of the two larger sides are $$10$$ and $$9$$, respectively. If the angles are in $$AP$$. Then the length of the third side can be

A. $$5 - \sqrt 6 $$
B. $$3\sqrt 3 $$
C. $$5$$
D. $$5 + \sqrt 6 $$

**Answer:** A

---

### Q347. (JEE ADVANCED 1987 · easy)

A polygon of nine sides, each of length $$2$$, is inscribed in a circle. The radius of the circle is .................


**Answer:** $$\cos ec\,{\raise0.5ex\hbox{$\scriptstyle \pi $}
\kern-0.1em/\kern-0.15em
\lower0.25ex\hbox{$\scriptstyle 9$}}$$ 

---

### Q348. (JEE ADVANCED 1986 · medium)

The expression $$2\left[ {{{\sin }^6}\left( {{\pi  \over 2} + \alpha } \right) + {{\sin }^6}\left( {5\pi  - \alpha } \right)} \right]$$ is equal to

A. 0
B. 1
C. 3
D. $$\sin \,4\,\alpha  + \cos \,6\,\alpha \,\,\,\,$$

**Answer:** B

---

### Q349. (JEE ADVANCED 1986 · medium)

There exists a triangle $$ABC$$ satisfying the conditions

A. $$b\sin A = a,A < \pi /2$$
B. $$b\sin A > a,A > \pi /2$$
C. $$b\sin A > a,A < \pi /2$$
D. $$b\sin A < a,A < \pi /2,b > a$$

**Answer:** A

---

### Q350. (JEE ADVANCED 1986 · medium)

If in a triangle $$ABC$$, $$\cos A\cos B + \sin A\sin B\sin C = 1,$$ Show that $$a:b:c = 1:1:\sqrt 2 $$


**Answer:** Solve it.

---

### Q351. (JEE ADVANCED 1985 · medium)

A ladder rests against a wall at an angle $$\alpha $$ to the horizintal. Its foot is pulled away from the wall through a distance $$a$$, so that it slides $$a$$ distance $$b$$ down the wall making an angle $$\beta $$ with the horizontal. Show that $$a = b\tan {1 \over 2}\left( {\alpha  + \beta } \right)$$


**Answer:** Solve it.

---

### Q352. (JEE ADVANCED 1985 · medium)

In a triangle $$ABC$$, the median to the side $$BC$$ is of length 
$$${1 \over {\sqrt {11 - 6\sqrt 3 } }}$$$ and it divides the angle $$A$$ into angles $${30^ \circ }$$ and $${45^ \circ }$$. Find the length of the side $$BC$$.


**Answer:** $$2$$ units.

---

### Q353. (JEE ADVANCED 1985 · medium)

The set of all real numbers $$a$$ such that $${a^2} + 2a,2a + 3$$ and $${a^2} + 3a + 8$$ are the sides of a triangle is ...........


**Answer:** $$\left( {5,x} \right)$$ 

---

### Q354. (JEE ADVANCED 1985 · medium)

In a triangle $$ABC$$, if cot $$A$$, cot $$B$$, cot $$C$$ are in A.P., then $${a^2},{b^2},{c^2}$$, are in ............... progression.


**Answer:** Arithmetic

---

### Q355. (JEE ADVANCED 1984 · medium)

$$\left( {1 + \cos {\pi  \over 8}} \right)\left( {1 + \cos {{3\pi } \over 8}} \right)\left( {1 + \cos {{5\pi } \over 8}} \right)\left( {1 + \cos {{7\pi } \over 8}} \right)$$ is equal to

A. $${1 \over 2}$$
B. $$\cos {\pi  \over 8}$$
C. $${1 \over 8}$$
D. $${{1 + \sqrt 2 } \over {2\sqrt 2 }}$$

**Answer:** C

---

### Q356. (JEE ADVANCED 1984 · medium)

Find the values of $$x \in \left( { - \pi , + \pi } \right)$$ which satisfy the equation $${g^{(1 + \left| {\cos x} \right| + \left| {{{\cos }^2}x} \right| + \left| {{{\cos }^3}x} \right| + ...)}} = {4^3}$$


**Answer:** $$ \pm {\pi  \over 3}, \pm {{2\pi } \over 3}$$

---

### Q357. (JEE ADVANCED 1984 · easy)

There exists a value of $$\theta $$ between 0 and $$2\pi $$ that satisfies the equation $$\,\,{\sin ^4}\theta  - 2{\sin ^2}\theta  - 1 = 0.$$

A. TRUE
B. FALSE

**Answer:** B

---

### Q358. (JEE ADVANCED 1984 · medium)

For a triangle $$ABC$$ it is given that $$\cos A + \cos B + \cos C = {3 \over 2}$$. Prove that the triangle is equilateral.


**Answer:** Solve it.

---

### Q359. (JEE ADVANCED 1984 · medium)

With usual notation, if in a triangle $$ABC$$; 

$${{b + c} \over {11}} = {{c + a} \over {12}} = {{a + b} \over {13}}$$  then prove that $${{\cos A} \over 7} = {{\cos B} \over {19}} = {{\cos C} \over {25}}$$.


**Answer:** Solve it.

---

### Q360. (JEE ADVANCED 1983 · medium)

Find all solutions of $$4{\cos ^2}\,x\sin x - 2{\sin ^2}x = 3\sin x$$


**Answer:** Solve by yourself

---

### Q361. (JEE ADVANCED 1983 · medium)

Show that $$$16\cos \left( {{{2\pi } \over {15}}} \right)\cos \left( {{{4\pi } \over {15}}} \right)\cos \left( {{{8\pi } \over {15}}} \right)\cos \left( {{{16\pi } \over {15}}} \right) = 1$$$


**Answer:** Solve by yourself

---

### Q362. (JEE ADVANCED 1983 · easy)

If $$\tan \,A = \left( {1 - \cos B} \right)/\sin B,$$ then $$tan2A = tan\,B$$.

A. TRUE
B. FALSE

**Answer:** B

---

### Q363. (JEE ADVANCED 1983 · medium)

From the top of a light-house 60 metres high with its base at the sea-level, the angle of depression of a boat is $${15^ \circ }$$. The distance of the boat from the foot of the light house is

A. $$\left( {{{\sqrt 3  - 1} \over {\sqrt 3  + 1}}} \right)60$$ metres
B. $$\left( {{{\sqrt 3  + 1} \over {\sqrt 3  - 1}}} \right)60$$ metres
C. $${\left( {{{\sqrt 3  + 1} \over {\sqrt 3  - 1}}} \right)^2}$$ metres
D. none of these

**Answer:** B

---

### Q364. (JEE ADVANCED 1983 · easy)

The ex-radii $${r_1},{r_2},{r_3}$$ of $$\Delta $$$$ABC$$ are H.P. Show that its sides $$a, b, c$$ are in A.P.


**Answer:** Solve it.

---

### Q365. (JEE ADVANCED 1982 · medium)

Without using tables, prove that  $$\left( {\sin \,{{12}^ \circ }} \right)\left( {\sin \,{{48}^ \circ }} \right)\left( {\sin \,{{54}^ \circ }} \right) = {1 \over 8}.$$


**Answer:** Solve it.

---

### Q366. (JEE ADVANCED 1982 · medium)

A vertical pole stands at a point $$Q$$ on a horizontal ground. $$A$$ and $$B$$ are points on the ground, $$d$$ meters apart. The pole subtends angles $$\alpha $$ and $$\beta $$ at $$A$$ and $$B$$ respectively. $$AB$$ subtends an angle $$\gamma $$ and $$Q$$. Find the height of the pole.


**Answer:** $${d \over {\sqrt {{{\cot }^2}\alpha  + {{\cot }^2}\beta  - \cot \alpha \cot \beta \cot \gamma } }}$$ 

---

### Q367. (JEE ADVANCED 1981 · easy)

The general solution of the trigonometric equation sin x+cos x=1 is given by:

A. $$2n\pi ;\,n = 0,\, \pm 1,\, \pm 2....$$
B. $$x = 2n\pi  + \pi /2;\,n = 0,\, \pm 1,\, \pm 2....$$
C. $$x = n\pi  + {\left( { - 1} \right)^n}\,\,\,\,\,\,\,{\pi  \over 4} - {\pi  \over 4}$$ ; $$n = 0,\, \pm 1,\, \pm 2..$$
D. none of these

**Answer:** C

---

### Q368. (JEE ADVANCED 1981 · medium)

Suppose $${\sin ^3}\,x\sin 3x = \sum\limits_{m = 0}^n {{C_m}\cos \,mx} $$  is an identity in x, where C_{0}, C_{1} ,....C_{n} are constants, and $${C_n} \ne 0$$  , then the value of n is _____.


**Answer:** 6

---

### Q369. (JEE ADVANCED 1981 · easy)

Let the angles $$A, B, C$$ of a triangle $$ABC$$ be in A.P. and let $$b:c = \sqrt 3 :\sqrt 2 $$. Find the angle $$A$$.


**Answer:** $${75^ \circ }$$ 

---

### Q370. (JEE ADVANCED 1980 · medium)

The equation $$\,2{\cos ^2}{x \over 2}{\sin ^2}x = {x^2} + {x^{ - 2}};\,0 < x \le {\pi  \over 2}$$ has

A. no real solution
B. one real solution
C. more than one solution
D. none of these

**Answer:** A

---

### Q371. (JEE ADVANCED 1980 · medium)

Given $$A = {\sin ^2}\theta  + {\cos ^4}\theta $$ then for all real values of $$\theta $$

A. $$1 \le A \le 2$$
B. $${3 \over 4} \le A \le 1$$
C. $${13\over 16} \le A \le 1$$
D. $${3 \over 4} \le A \le {{13} \over {16}}$$

**Answer:** B

---

### Q372. (JEE ADVANCED 1980 · medium)

For all $$\theta $$ in $$\left[ {0,\,\pi /2} \right]$$ show that,  $$\cos \left( {\sin \theta } \right) \ge \,\sin \,\left( {\cos \theta } \right).$$


**Answer:** Solve it.

---

### Q373. (JEE ADVANCED 1980 · medium)

Given $$A = \left\{ {x:{\pi  \over 6} \le x \le {\pi  \over 3}} \right\}$$ and 

$$f\left( x \right) = \cos x - x\left( {1 + x} \right);$$ find $$f\left( A \right).$$


**Answer:** $$\left[ {{1 \over 2} - {\pi  \over 3}\left( {1 + {\pi  \over 3}} \right),\,{{\sqrt 3 } \over 2} - {\pi  \over 6}\left( {1 + {\pi  \over 6}} \right)} \right]$$ 

---

### Q374. (JEE ADVANCED 1980 · medium)

Given $$\alpha  + \beta  - \gamma  = \pi ,$$ prove that 

$$\,{\sin ^2}\alpha  + {\sin ^2}\beta  - {\sin ^2}\gamma  = 2\sin \alpha {\mkern 1mu} \sin \beta {\mkern 1mu} \cos y$$


**Answer:** Solve it.

---

### Q375. (JEE ADVANCED 1980 · medium)

(i) $$PQ$$ is a vertical tower. $$P$$ is the foot and $$Q$$ is the top of the tower. $$A, B, C$$ are three points in the horizontal plane through $$P$$. The angles of elevation of $$Q$$ from $$A$$, $$B$$, $$C$$ are equal, and each is equal to $$\theta $$. The sides of the triangle $$ABC$$ are $$a, b, c$$; and the area of the triangle $$ABC$$ is $$\Delta $$. Show that the height of the tower is $${{abc\tan \theta } \over {4\Delta }}$$.
(ii) $$AB$$ is vertical pole. The end $$A$$ is on the level ground. $$C$$ is the middle point of $$AB$$. $$P$$ is a point on the level ground. The portion $$CB$$ subtends an angle $$\beta $$ at $$P$$. If $$AP = n\,AB,$$ then show that tan$$\beta $$ $$ = {n \over {2{n^2} + 1}}$$


**Answer:** (i) Solve it.
<p>(ii) Solve it.</p>

---

### Q376. (JEE ADVANCED 1980 · medium)

$$ABC$$ is a triangle with $$AB=AC$$. $$D$$ is any point on the side $$BC$$. $$E$$ and $$F$$ are points on the side $$AB$$ and $$AC$$, respectively, such that $$DE$$ is parallel to $$AC$$, and $$DF$$ is parallel to $$AB$$. Prove that 
$$$DF + FA + AE + ED = AB + AC$$$


**Answer:** Solve it.

---

### Q377. (JEE ADVANCED 1980 · medium)

$$ABC$$ is a triangle. $$D$$ is the middle point of $$BC$$. If $$AD$$ is perpendicular to $$AC$$, then prove that 
$$$\cos A\,\cos C = {{2\left( {{c^2} - {a^2}} \right)} \over {3ac}}$$$


**Answer:** Solve it.

---

### Q378. (JEE ADVANCED 1980 · easy)

$$ABC$$ is a triangle with $$\angle B$$ greater than $$\angle C.\,D$$ and $$E$$ are points on $$BC$$ such that $$AD$$ is perpendicular to $$BC$$ and $$AE$$ is the bisector of angle $$A$$. Complete the relation 
$$$\angle DAE = {1 \over 2}\left[ {\left( {} \right) - \angle C} \right]$$$


**Answer:** $${\angle B}$$ 

---

### Q379. (JEE ADVANCED 1980 · easy)

In a $$\Delta ABC,\,\angle A = {90^ \circ }$$ and $$AD$$ is an altitude. Complete the relation $${{BD} \over {BA}} = {{AB} \over {\left( {....} \right)}}$$.


**Answer:** $$B$$ $$C$$

---

### Q380. (JEE ADVANCED 1980 · easy)

$$ABC$$ is a triangle, $$P$$ is a point on $$AB$$, and $$Q$$ is point on $$AC$$ such that $$\angle AQP = \angle ABC$$. Complete the relation 
$$${{area\,\,of\,\,\Delta APQ} \over {area\,\,of\,\,\Delta ABC}} = {{\left( {...} \right)} \over {A{C^2}}}$$$


**Answer:** $$A{P^2}$$ 

---

### Q381. (JEE ADVANCED 1979 · easy)

If   $$\alpha  + \beta  + \gamma  = 2\pi ,$$ then

A. $$tan{\alpha  \over 2} + \tan {\beta  \over 2} + \tan {\gamma  \over 2} = \tan {\alpha  \over 2}\tan {\beta  \over 2}\tan {\gamma  \over 2}$$
B. $$\tan {\alpha  \over 2}\tan {\beta  \over 2} + \tan {\beta  \over 2}\tan {\gamma  \over 2} + \tan {\gamma  \over 2}\tan {\alpha  \over 2} = 1$$
C. $$tan{\alpha  \over 2} + \tan {\beta  \over 2} + \tan {\gamma  \over 2} =  - \tan {\alpha  \over 2}\tan {\beta  \over 2}\tan {\gamma  \over 2}$$
D. None of these.

**Answer:** A

---

### Q382. (JEE ADVANCED 1979 · easy)

If $$\tan \theta  =  - {4 \over 3},then\sin \theta \,is\,$$

A. $$ - {4 \over 5}\,but\,not\,{4 \over 5}$$
B. $$ - {4 \over 5}\,or\,{4 \over 5}$$
C. $${4 \over 5}\,\,but\,not\, - {4 \over 5}$$
D. None of these.

**Answer:** B

---

### Q383. (JEE ADVANCED 1979 · medium)

(a) Draw the graph of $$y = {1 \over {\sqrt 2 }}\left( {cinx + \cos x} \right)$$ from $$x =  - {\pi  \over 2}$$ to $$x = {\pi  \over 2}$$.
(b) If $$\cos \left( {\alpha  + \beta } \right) = {4 \over 5},\,\,\sin \,\left( {\alpha  - \beta } \right) = \,{5 \over {13}},$$ and $$\alpha ,\,\beta $$ lies between 0 and $${\pi  \over 4}$$, find tan2$$\alpha $$.


**Answer:** $${56 \over {33}}$$ 

---

### Q384. (JEE ADVANCED 1979 · easy)

If the bisector of the angle $$P$$ of a triangle $$PQR$$ meets $$QR$$ in $$S$$, then

A. $$QS=SR$$
B. $$QS:SR$$ $$= PR:PQ$$
C. $$QS:SR=PQ:PR$$
D. None of these

**Answer:** C

---

### Q385. (JEE ADVANCED 1979 · medium)

(a) If a circle is inscribed in a right angled triangle $$ABC$$ with the right angle at $$B$$, show that the diameter of the circle is equal to $$AB+BC-AC$$. 
(b) If a triangle is inscribed in a circle, then the product of any two sides of the triangle is equal to the product of the diameter and the perpendicular distance of the third side from the opposite vertex. Prove the above statement.


**Answer:** Solve it. 

---

### Q386. (JEE ADVANCED 1979 · hard)

(a) A balloon is observed simultaneously from three points $$A, B$$ and $$C$$ on a straight road directly beneath it. The angular elevation at $$B$$ is twice that at $$A$$ and the angular elevation at $$C$$ is thrice that at $$A$$. If the distance between $$A$$ and $$B$$ is a and the distance between $$B$$ and $$C$$ is $$b$$, find the height of the balloon in terms of $$a$$ and $$b$$.
(b) Find the area of the smaller part of a disc of radius $$10$$ cm, cut off by a chord $$AB$$ which subtends an angle of  at the circumference.


**Answer:** (a) $${a \over {2b}}\sqrt {\left( {a + b} \right)\left( {3b - a} \right)} $$ 
<p>(b) $$3.91$$ sq. cm.</p>

---

### Q387. (JEE ADVANCED 1978 · medium)

If $$\tan \alpha  = {m \over {m + 1}}\,$$ and $$\tan \beta  = {2 \over {2m + 1}},$$  find the possible values of $$\left( {\alpha  + \beta } \right).$$


**Answer:** $$n\pi  + {\pi  \over 4}$$ 

---

### Q388. (JEE ADVANCED 1978 · hard)

A triangle $$ABC$$ has sides $$AB=AC=5$$ cm and $$BC=6$$ cm Triangle $$A'B'C'$$ is the reflection of the triangle $$ABC$$ in a line parallel to $$AB$$ placed at a distance $$2$$ cm from $$AB$$, outside the triangle $$ABC$$. Triangle $$A''B''C''$$ is the reflection of the triangle $$A'B'C'$$ in a line parallel to $$BC$$ placed at a distance of $$2$$ cm from $$B'C'$$ outside the triangle $$A'B'C'$$. Find the distance between $$A$$ and $$A''$$.


**Answer:** $$8\sqrt {{{17} \over 5}} $$ 

---

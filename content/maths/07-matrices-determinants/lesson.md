# Matrices & Determinants

> When Google ranks a webpage, when a robot arm rotates a gripper, when an engineer balances three chemical reactions at once — under the hood is a **grid of numbers** being multiplied and a **single number** that decides whether the whole system has an answer. That grid is a matrix; that single number is its determinant.

**Prerequisites:** [[found-06-basic-algebra]]

## The big idea

A **matrix** is nothing more exotic than a *rectangular table of numbers* — rows and columns, like a spreadsheet. Its real power is that it lets you carry around a whole **system of linear equations** as a single object and manipulate it with one set of rules.

Here is the picture to hold in your head. The system
$$\begin{aligned} 2x + y &= 5\\ x - 3y &= -1 \end{aligned}$$
hides three separate pieces of information: the **coefficients** $\begin{bmatrix}2 & 1\\ 1 & -3\end{bmatrix}$, the **unknowns** $\begin{bmatrix}x\\y\end{bmatrix}$, and the **answers** $\begin{bmatrix}5\\-1\end{bmatrix}$. Stack them and the whole system becomes one tidy equation $AX = B$. Solving "many equations at once" becomes "divide $B$ by $A$" — except for matrices, *dividing* means multiplying by the **inverse** $A^{-1}$.

But here's the catch that makes this chapter beautiful: **not every $A$ can be inverted.** Some systems have no solution, some have infinitely many. A single number — the **determinant** $\det A$ — tells you instantly which case you're in. If $\det A \ne 0$, there's exactly one solution and the inverse exists. If $\det A = 0$, the matrix is "degenerate" and the system is either inconsistent or under-determined.

So the chapter is really two intertwined stories: matrices (the *machinery* of linear systems) and determinants (the *single diagnostic number* that governs them).

## Build-up

### What a matrix is — order, elements, types

A matrix is an array with $m$ rows and $n$ columns; we say it has **order** $m \times n$. The entry in row $i$, column $j$ is written $a_{ij}$:
$$A = [a_{ij}]_{m\times n}, \qquad A = \begin{bmatrix} a_{11} & a_{12} & \cdots & a_{1n}\\ a_{21} & a_{22} & \cdots & a_{2n}\\ \vdots & & \ddots & \vdots\\ a_{m1} & a_{m2} & \cdots & a_{mn}\end{bmatrix}.$$

Names you must recognise on sight:

- **Row matrix** ($1\times n$), **column matrix** ($m\times 1$).
- **Square matrix**: $m=n$. Only square matrices have determinants and inverses.
- **Diagonal matrix**: square, with $a_{ij}=0$ for $i\ne j$ — only the main diagonal survives.
- **Scalar matrix**: diagonal with all diagonal entries equal.
- **Identity matrix** $I_n$: scalar matrix with $1$s on the diagonal. It is the matrix "$1$": $AI = IA = A$.
- **Zero matrix** $O$: every entry $0$. The matrix "$0$".
- **Triangular**: upper triangular has all zeros below the diagonal; lower triangular all zeros above.

Two matrices are **equal** iff they have the same order *and* every corresponding entry matches. This is how matrix equations get unpacked into ordinary equations.

### Algebra of matrices

**Addition / subtraction** works entry-by-entry and needs the *same order*:
$$(A \pm B)_{ij} = a_{ij} \pm b_{ij}.$$
It is commutative and associative, with $O$ as identity.

**Scalar multiplication** scales every entry: $(kA)_{ij} = k\,a_{ij}$.

**Matrix multiplication** is the one with character. The product $AB$ exists only when the number of columns of $A$ equals the number of rows of $B$:
$$A_{m\times n}\,B_{n\times p} = (AB)_{m\times p}, \qquad (AB)_{ij} = \sum_{k=1}^{n} a_{ik}\,b_{kj}.$$
Read it as: *"$i$-th row of $A$ dotted with $j$-th column of $B$."* This row-times-column rule is exactly how the [[math-18-vectors]] dot product reappears inside every entry.

Three traps that this definition forces on you:

- **Not commutative:** $AB \ne BA$ in general (often one product doesn't even exist).
- **Zero divisors exist:** $AB = O$ does **not** imply $A=O$ or $B=O$.
- **No cancellation:** $AC = BC$ does **not** imply $A = B$.

What *does* hold: associativity $A(BC)=(AB)C$, distributivity $A(B+C)=AB+AC$, and $AI = IA = A$.

**Positive integer powers** of a square matrix: $A^2 = AA$, $A^n = A\cdots A$, with $A^0 = I$. A matrix with $A^2 = A$ is **idempotent**; with $A^k = O$ for some $k$ it is **nilpotent**; with $A^2 = I$ it is **involutory**.

### Transpose

The **transpose** $A^T$ (also $A'$) flips rows into columns: $(A^T)_{ij} = a_{ji}$. Key rules — memorise the reversal in the last one:
$$(A^T)^T = A, \quad (kA)^T = kA^T, \quad (A+B)^T = A^T + B^T, \quad \boxed{(AB)^T = B^T A^T}.$$

### Symmetric and skew-symmetric matrices

A square matrix is **symmetric** if $A^T = A$ (mirror across the diagonal) and **skew-symmetric** if $A^T = -A$. In a skew-symmetric matrix the diagonal entries satisfy $a_{ii} = -a_{ii}$, so **the diagonal is all zeros**.

A gorgeous structural fact you should be able to reproduce: *every* square matrix splits uniquely into a symmetric part plus a skew-symmetric part:
$$A = \underbrace{\tfrac{1}{2}(A + A^T)}_{\text{symmetric}} + \underbrace{\tfrac{1}{2}(A - A^T)}_{\text{skew-symmetric}}.$$
(Check: transpose the first bracket — it's unchanged; transpose the second — it negates.)

### Elementary row and column transformations

To compute inverses by hand we are allowed three reversible moves on a matrix:

1. Interchange two rows (or columns): $R_i \leftrightarrow R_j$.
2. Multiply a row by a nonzero scalar: $R_i \to k R_i$.
3. Add a multiple of one row to another: $R_i \to R_i + k R_j$.

These are the engine of **Gaussian elimination**. To find $A^{-1}$ by row operations, write $[A \mid I]$ and apply row moves until the left block becomes $I$; the right block becomes $A^{-1}$.

### Determinant — the diagnostic number

To every **square** matrix we attach a number $\det A = |A|$.

For order 1: $|[a]| = a$. For order 2:
$$\begin{vmatrix} a & b\\ c & d\end{vmatrix} = ad - bc.$$
For order 3 we **expand along a row or column** using cofactors:
$$\begin{vmatrix} a_{11} & a_{12} & a_{13}\\ a_{21} & a_{22} & a_{23}\\ a_{31} & a_{32} & a_{33}\end{vmatrix} = a_{11}\begin{vmatrix} a_{22} & a_{23}\\ a_{32} & a_{33}\end{vmatrix} - a_{12}\begin{vmatrix} a_{21} & a_{23}\\ a_{31} & a_{33}\end{vmatrix} + a_{13}\begin{vmatrix} a_{21} & a_{22}\\ a_{31} & a_{32}\end{vmatrix}.$$

**Minor** $M_{ij}$ = determinant left after deleting row $i$ and column $j$. **Cofactor** $C_{ij} = (-1)^{i+j} M_{ij}$. The sign board is the checkerboard
$$\begin{bmatrix} + & - & +\\ - & + & -\\ + & - & +\end{bmatrix}.$$
Then $\det A = \sum_j a_{ij} C_{ij}$ along *any* row $i$ (or any column). Choose the row/column with the most zeros — that's the time-saver.

Geometrically, $|\det A|$ is the **scaling factor** the matrix applies to area (2D) or volume (3D). $\det A = 0$ means the matrix *collapses* space to a lower dimension — which is exactly why the system loses its unique solution.

### Properties of determinants (your speed toolkit)

These let you evaluate ugly determinants without brute expansion:

- $\det(A^T) = \det A$. (So every row property has a column twin.)
- Swapping two rows (or columns) **multiplies $\det$ by $-1$**.
- If two rows (or columns) are **identical or proportional**, $\det = 0$.
- A common factor $k$ pulled from one row scales $\det$ by $k$. Hence $\det(kA) = k^n \det A$ for order $n$.
- A row operation $R_i \to R_i + kR_j$ leaves $\det$ **unchanged** — the workhorse for creating zeros.
- $\det$ is *additive* in a single row: if one row is a sum, the determinant splits into two.
- **Product rule:** $\det(AB) = \det A \cdot \det B$. Hence $\det(A^{-1}) = 1/\det A$ and $\det(A^n) = (\det A)^n$.

A determinant of a triangular (or diagonal) matrix is just the **product of its diagonal entries**.

### Adjoint and inverse

The **adjoint** (adjugate) of a square matrix is the **transpose of its cofactor matrix**:
$$\operatorname{adj} A = [C_{ij}]^T, \qquad (\operatorname{adj}A)_{ij} = C_{ji}.$$
The cornerstone identity, true for every square $A$:
$$A\,(\operatorname{adj}A) = (\operatorname{adj}A)\,A = (\det A)\, I.$$
Divide by $\det A$ (when it's nonzero) and the inverse drops out:
$$\boxed{A^{-1} = \frac{1}{\det A}\,\operatorname{adj}A, \qquad \det A \ne 0.}$$

A matrix with $\det A \ne 0$ is called **non-singular** (invertible); with $\det A = 0$, **singular** (no inverse). Handy companions you should derive once and then quote:
$$|\operatorname{adj}A| = |A|^{\,n-1}, \qquad \operatorname{adj}(AB) = \operatorname{adj}B\,\operatorname{adj}A, \qquad (AB)^{-1} = B^{-1}A^{-1}, \qquad (A^{-1})^T = (A^T)^{-1}.$$
For order 3, $|\operatorname{adj}(\operatorname{adj}A)| = |A|^{(n-1)^2} = |A|^4$.

### Area of a triangle

Determinants give a slick formula for the area of a triangle with vertices $(x_1,y_1),(x_2,y_2),(x_3,y_3)$:
$$\text{Area} = \frac{1}{2}\,\Big| \begin{vmatrix} x_1 & y_1 & 1\\ x_2 & y_2 & 1\\ x_3 & y_3 & 1\end{vmatrix}\Big|.$$
If this determinant is **zero**, the three points are **collinear** — a fact you'll re-use constantly in [[math-10-straight-lines]] and [[math-09-intro-coordinate]]. (The $\tfrac12$ and absolute value matter: the bare determinant can be negative because it tracks orientation.)

### Solving linear systems — Cramer's rule and the matrix method

Write the system $AX = B$. Two routes:

**Cramer's rule** (good for $2$ or $3$ variables). Let $\Delta = \det A$, and let $\Delta_x,\Delta_y,\Delta_z$ be $\Delta$ with the corresponding column replaced by $B$. (In plain terms: to get $\Delta_x$, take the coefficient determinant and overwrite its *first* column — the one carrying the $x$-coefficients — with the answer column $B$; likewise the second column for $\Delta_y$, the third for $\Delta_z$.) Then
$$x = \frac{\Delta_x}{\Delta},\quad y = \frac{\Delta_y}{\Delta},\quad z = \frac{\Delta_z}{\Delta}, \qquad (\Delta \ne 0).$$

**Matrix-inverse method:** $X = A^{-1}B$ whenever $\det A \ne 0$.

**Consistency — read it off $\Delta$:**

- $\Delta \ne 0$: a **unique solution** (system is consistent). This is the everyday case.
- $\Delta = 0$ **and** $\Delta_x=\Delta_y=\Delta_z=0$: **either** infinitely many solutions **or** no solution — you must check further (e.g. by elimination).
- $\Delta = 0$ but at least one of $\Delta_x,\Delta_y,\Delta_z \ne 0$: **no solution** (inconsistent).

**Homogeneous systems** ($B = O$) always have the trivial solution $X=O$. They have a **non-trivial** solution **iff** $\det A = 0$. This $\det = 0$ condition is a JEE favourite for "find the value of $\lambda$ for which the system has a non-trivial solution." The whole story rests on the [[math-03-quadratic-equations]]-style algebra of when an expression vanishes.

## Worked examples

**Example 1 — multiplication and non-commutativity.** Let $A = \begin{bmatrix}1 & 2\\ 3 & 4\end{bmatrix}$, $B = \begin{bmatrix}0 & 1\\ 1 & 0\end{bmatrix}$. Show $AB \ne BA$.

$AB = \begin{bmatrix}1\cdot 0 + 2\cdot 1 & 1\cdot 1 + 2\cdot 0\\ 3\cdot 0 + 4\cdot 1 & 3\cdot 1 + 4\cdot 0\end{bmatrix} = \begin{bmatrix}2 & 1\\ 4 & 3\end{bmatrix}$, while $BA = \begin{bmatrix}3 & 4\\ 1 & 2\end{bmatrix}$. They differ — order of multiplication genuinely matters. (Right-multiplying by this $B$ swapped columns; left-multiplying swapped rows.)

**Example 2 — inverse via adjoint.** Find $A^{-1}$ for $A = \begin{bmatrix}2 & 3\\ 1 & 4\end{bmatrix}$.

$\det A = 2\cdot 4 - 3\cdot 1 = 5 \ne 0$, so the inverse exists. For a $2\times 2$ matrix the adjoint is "swap the diagonal, negate the off-diagonal":
$$\operatorname{adj}A = \begin{bmatrix}4 & -3\\ -1 & 2\end{bmatrix} \;\Rightarrow\; A^{-1} = \frac{1}{5}\begin{bmatrix}4 & -3\\ -1 & 2\end{bmatrix}.$$
Check: $A A^{-1} = \tfrac15\begin{bmatrix}2 & 3\\ 1 & 4\end{bmatrix}\begin{bmatrix}4 & -3\\ -1 & 2\end{bmatrix} = \tfrac15\begin{bmatrix}5 & 0\\ 0 & 5\end{bmatrix} = I.$ 

**Example 3 — determinant by smart row operations.** Evaluate
$$\Delta = \begin{vmatrix} a & a+b & a+b+c\\ 2a & 3a+2b & 4a+3b+2c\\ 3a & 6a+3b & 10a+6b+3c\end{vmatrix}.$$
Brute expansion is a nightmare; use operations. Do $R_2 \to R_2 - 2R_1$ and $R_3 \to R_3 - 3R_1$ (these don't change $\Delta$):
$$\Delta = \begin{vmatrix} a & a+b & a+b+c\\ 0 & a & 2a+b\\ 0 & 3a & 7a+3b\end{vmatrix}.$$
Now $R_3 \to R_3 - 3R_2$:
$$\Delta = \begin{vmatrix} a & a+b & a+b+c\\ 0 & a & 2a+b\\ 0 & 0 & a\end{vmatrix} = a\cdot a\cdot a = a^3,$$
since the matrix is now upper-triangular. The whole monster collapses to $a^3$.

**Example 4 — consistency / non-trivial solution.** For what value of $\lambda$ does
$$x + y + z = 0,\quad x + 2y + 3z = 0,\quad x + \lambda y + 9z = 0$$
have a **non-trivial** solution?

This is homogeneous, so non-trivial solutions exist iff the coefficient determinant is zero:
$$\begin{vmatrix} 1 & 1 & 1\\ 1 & 2 & 3\\ 1 & \lambda & 9\end{vmatrix} = 0.$$
Expand along column 1 (or use $R_2 \to R_2 - R_1,\ R_3 \to R_3 - R_1$):
$$\begin{vmatrix} 1 & 1 & 1\\ 0 & 1 & 2\\ 0 & \lambda-1 & 8\end{vmatrix} = 1\cdot\big(1\cdot 8 - 2(\lambda-1)\big) = 8 - 2\lambda + 2 = 10 - 2\lambda.$$
Set $10 - 2\lambda = 0 \Rightarrow \lambda = 5$. So only at $\lambda = 5$ does a non-zero solution exist.

## Common traps

- **Order mismatch in multiplication.** $A_{m\times n}B_{p\times q}$ exists only if $n = p$; the result is $m\times q$. Always check before multiplying.
- **Assuming commutativity / cancellation.** $AB \ne BA$, and $AB = AC$ does **not** give $B = C$. Never "cancel" a matrix.
- **Forgetting the cofactor sign.** $C_{ij} = (-1)^{i+j}M_{ij}$. The minor and the cofactor differ by a sign whenever $i+j$ is odd.
- **$\det(A+B) \ne \det A + \det B$.** The product rule holds; the sum rule does not.
- **$\det(kA) = k^n\det A$, not $k\det A$** — the scalar hits every one of the $n$ rows.
- **Adjoint is the transpose of the cofactor matrix**, not just the cofactor matrix. Forgetting to transpose is the classic order-3 inverse error.
- **$\Delta = 0$ is not automatically "no solution."** With $\Delta=0$ you must also test $\Delta_x,\Delta_y,\Delta_z$: all zero → infinite-or-none (check further); any nonzero → inconsistent.
- **Area is $\tfrac12|\det|$**, with absolute value — the raw determinant can be negative (it encodes orientation).
- **Skew-symmetric ⇒ zero diagonal.** And an odd-order skew-symmetric matrix always has $\det = 0$.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — If $A$ is a $3\times 3$ matrix with $\det A = 4$, find $\det(2A)$ and $\det(\operatorname{adj}A)$.</summary>

$\det(2A) = 2^3\det A = 8\cdot 4 = 32$. And $|\operatorname{adj}A| = |A|^{\,n-1} = 4^{2} = 16$.

Why: the scalar multiplies all $3$ rows ($k^n$), and the adjoint identity gives $|\operatorname{adj}A| = |A|^{n-1}$.

</details>

<details class="check"><summary>Checkpoint 2 — A square matrix satisfies $A^T = -A$ and is of order $3$. What is $\det A$?</summary>

$\det A = 0$. 

Why: $\det A = \det(A^T) = \det(-A) = (-1)^3\det A = -\det A$, so $2\det A = 0$. (Any odd-order skew-symmetric matrix is singular.)

</details>

<details class="check"><summary>Checkpoint 3 — The system $AX = B$ has $\det A = 0$ and $\Delta_x = 3 \ne 0$. How many solutions?</summary>

**None** — the system is inconsistent.

Why: when $\Delta = 0$ but some $\Delta_i \ne 0$, Cramer's rule demands $x = \Delta_x/\Delta$ with a zero denominator and nonzero numerator — impossible, so no solution exists.

</details>

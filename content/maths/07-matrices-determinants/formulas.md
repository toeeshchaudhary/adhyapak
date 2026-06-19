# Matrices & Determinants — Formula Sheet

| # | Formula | When to use |
|---|---------|-------------|
| 1 | $A = [a_{ij}]_{m\times n}$, order $m\times n$ | Naming a matrix; $a_{ij}$ = row $i$, col $j$ entry |
| 2 | $A=B \iff$ same order and $a_{ij}=b_{ij}$ all $i,j$ | Equating matrices to extract scalar equations |
| 3 | $(A\pm B)_{ij}=a_{ij}\pm b_{ij}$ (same order) | Adding/subtracting matrices |
| 4 | $(kA)_{ij}=k\,a_{ij}$ | Scalar multiplication |
| 5 | $(AB)_{ij}=\sum_{k}a_{ik}b_{kj}$, needs cols($A$)=rows($B$) | Matrix product (row · column) |
| 6 | $AB\ne BA$; $AB=O\not\Rightarrow A=O$ or $B=O$ | Multiplication is non-commutative; zero divisors |
| 7 | $A(BC)=(AB)C$, $A(B+C)=AB+AC$, $AI=IA=A$ | Valid manipulations |
| 8 | $(A^T)^T=A,\ (A+B)^T=A^T+B^T,\ (AB)^T=B^TA^T$ | Transpose rules (note reversal in product) |
| 9 | $A^T=A$ symmetric; $A^T=-A$ skew (zero diagonal) | Classifying square matrices |
| 10 | $A=\tfrac12(A+A^T)+\tfrac12(A-A^T)$ | Split into symmetric + skew-symmetric parts |
| 11 | $\begin{vmatrix}a&b\\c&d\end{vmatrix}=ad-bc$ | Determinant of order 2 |
| 12 | $\det A=\sum_j a_{ij}C_{ij}$ along any row/column | Determinant of order 3 (expand on most zeros) |
| 13 | $C_{ij}=(-1)^{i+j}M_{ij}$ | Cofactor from minor $M_{ij}$ |
| 14 | $\det(A^T)=\det A$ | Row props ↔ column props |
| 15 | Swap two rows/cols $\Rightarrow \det \to -\det$ | Sign change on interchange |
| 16 | Two rows/cols equal or proportional $\Rightarrow \det=0$ | Spotting a zero determinant |
| 17 | $R_i\to R_i+kR_j$ leaves $\det$ unchanged | Creating zeros to simplify |
| 18 | $\det(kA)=k^n\det A$ (order $n$) | Scalar multiple of whole matrix |
| 19 | $\det(AB)=\det A\,\det B$, $\det(A^n)=(\det A)^n$ | Product / power of determinants |
| 20 | Triangular/diagonal: $\det=\prod$ diagonal entries | After row-reducing to triangular form |
| 21 | $\operatorname{adj}A=[C_{ij}]^T$ | Build adjoint (transpose of cofactor matrix) |
| 22 | $A(\operatorname{adj}A)=(\operatorname{adj}A)A=(\det A)I$ | Fundamental adjoint identity |
| 23 | $A^{-1}=\dfrac{1}{\det A}\operatorname{adj}A,\ \det A\ne0$ | Inverse of a non-singular matrix |
| 24 | $|\operatorname{adj}A|=|A|^{n-1}$; $|\operatorname{adj}(\operatorname{adj}A)|=|A|^{(n-1)^2}$ | Determinant of adjoint |
| 25 | $(AB)^{-1}=B^{-1}A^{-1}$, $\operatorname{adj}(AB)=\operatorname{adj}B\,\operatorname{adj}A$ | Inverse/adjoint of a product (reversal) |
| 26 | $(A^{-1})^T=(A^T)^{-1}$, $\det(A^{-1})=1/\det A$ | Transpose & determinant of inverse |
| 27 | Area $=\tfrac12\left|\begin{smallmatrix}x_1&y_1&1\\x_2&y_2&1\\x_3&y_3&1\end{smallmatrix}\right|$ | Triangle area; $=0 \Rightarrow$ collinear |
| 28 | $x=\Delta_x/\Delta,\ y=\Delta_y/\Delta,\ z=\Delta_z/\Delta$ | Cramer's rule, $\Delta\ne0$ |
| 29 | $X=A^{-1}B$ for $AX=B$, $\det A\ne0$ | Matrix-inverse method (unique solution) |
| 30 | $\Delta\ne0$: unique; $\Delta=0,$ all $\Delta_i=0$: infinite/none; $\Delta=0,$ some $\Delta_i\ne0$: no soln | Consistency test for linear systems |
| 31 | Homogeneous $AX=O$: non-trivial soln $\iff \det A=0$ | Finding $\lambda$ for non-trivial solutions |

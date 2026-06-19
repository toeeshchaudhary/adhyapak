# Binomial Theorem — Formula Sheet

| # | Formula | When to use |
|---|---------|-------------|
| 1 | $(a+b)^n = \displaystyle\sum_{r=0}^{n}\binom{n}{r}a^{n-r}b^r$ | Expand any positive-integer power of a binomial |
| 2 | $(a-b)^n = \displaystyle\sum_{r=0}^{n}(-1)^r\binom{n}{r}a^{n-r}b^r$ | Expansion of a difference (alternating signs) |
| 3 | $(1+x)^n = \displaystyle\sum_{r=0}^{n}\binom{n}{r}x^r$ | Standard form; substitute $x$ to harvest identities |
| 4 | $T_{r+1} = \binom{n}{r}a^{n-r}b^r$ | The general $(r{+}1)$-th term — find a specific/constant term |
| 5 | Middle term: $T_{\frac{n}{2}+1}$ ($n$ even); $T_{\frac{n+1}{2}}, T_{\frac{n+3}{2}}$ ($n$ odd) | Locate the central (largest-coefficient) term |
| 6 | Greatest coefficient: $\binom{n}{n/2}$ ($n$ even); $\binom{n}{(n\pm1)/2}$ ($n$ odd) | Identify the largest binomial coefficient |
| 7 | $\dfrac{T_{r+1}}{T_r}=\dfrac{n-r+1}{r}\cdot\dfrac{b}{a}$; greatest term at $r\le\dfrac{(n+1)|b/a|}{1+|b/a|}$ | Numerically greatest term for given $a,b$ |
| 8 | $\binom{n}{r}=\binom{n}{n-r}$ | Symmetry of coefficients |
| 9 | $\binom{n}{r-1}+\binom{n}{r}=\binom{n+1}{r}$ | Pascal's rule (builds the triangle) |
| 10 | $r\binom{n}{r}=n\binom{n-1}{r-1}$, i.e. $\dfrac{C_r}{C_{r-1}}=\dfrac{n-r+1}{r}$ | Absorption / consecutive-coefficient ratio |
| 11 | $C_0+C_1+\cdots+C_n = 2^n$ | Sum of all coefficients ($x=1$) |
| 12 | $C_0-C_1+C_2-\cdots = 0$ | Alternating sum ($x=-1$) |
| 13 | $C_0+C_2+\cdots = C_1+C_3+\cdots = 2^{n-1}$ | Even- vs odd-indexed coefficient sums |
| 14 | $\displaystyle\sum_{r=1}^{n} rC_r = n\,2^{n-1}$ | Weighted sum (differentiate then $x=1$) |
| 15 | $\displaystyle\sum_{r=0}^{n}\frac{C_r}{r+1} = \frac{2^{n+1}-1}{n+1}$ | Coefficient/$(r{+}1)$ sum (integrate $0$ to $1$) |
| 16 | $\displaystyle\sum_{r=0}^{n}\binom{n}{r}^2 = \binom{2n}{n}$ | Sum of squares of coefficients |
| 17 | $\displaystyle\sum_{r}\binom{m}{r}\binom{n}{p-r}=\binom{m+n}{p}$ | Vandermonde's identity (products of coefficients) |
| 18 | $(1+x)^n = 1+nx+\frac{n(n-1)}{2!}x^2+\cdots,\;|x|<1$ | Binomial series for any real $n$ (negative/fractional) |
| 19 | $(1\mp x)^{-1}=1\pm x+x^2\pm\cdots$; $(1\mp x)^{-2}=1\pm2x+3x^2\pm\cdots$ | Standard infinite expansions ($|x|<1$) |
| 20 | $(1+x)^n \approx 1+nx$ for $|x|\ll 1$ | First-order approximation of small powers |
| 21 | $(x_1+\cdots+x_k)^n=\sum \dfrac{n!}{n_1!\cdots n_k!}x_1^{n_1}\cdots x_k^{n_k}$ | Multinomial expansion ($n_1+\cdots+n_k=n$) |
| 22 | Number of terms in multinomial $=\binom{n+k-1}{k-1}$ | Count distinct terms (stars and bars) |
| 23 | $a^n\equiv \varepsilon^n \pmod m$ when $a=qm+\varepsilon$ | Remainder/divisibility via expansion |

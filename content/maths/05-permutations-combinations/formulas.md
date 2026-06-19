# Permutations & Combinations — Formula Sheet

| # | Formula | When to use |
|---|---------|-------------|
| 1 | Total $= m \times n \times \cdots$ | Multiplication principle: stages done one **after** another ("AND") |
| 2 | Total $= m + n + \cdots$ | Addition principle: separate non-overlapping **cases** ("OR") |
| 3 | $n! = 1\cdot2\cdots n,\quad n!=n(n-1)!,\quad 0!=1$ | Factorial; simplify ratios by cancelling the smaller factorial |
| 4 | $^nP_r = \dfrac{n!}{(n-r)!}$ | Arrange $r$ from $n$ **distinct** objects, order matters, no repeats |
| 5 | $^nP_n=n!,\ ^nP_0=1,\ ^nP_1=n$ | Special permutation values |
| 6 | $n^r$ | Arrange $r$ slots from $n$ objects, **repetition allowed** |
| 7 | $^nC_r = \dfrac{n!}{r!\,(n-r)!} = \dfrac{^nP_r}{r!}$ | Select $r$ from $n$ distinct, **order irrelevant** (teams, subsets) |
| 8 | $^nC_r = {}^nC_{n-r}$ | Symmetry — compute the easier of the two |
| 9 | $^nC_r + {}^nC_{r-1} = {}^{n+1}C_r$ | Pascal's rule (builds Pascal's triangle) |
| 10 | $^nC_a={}^nC_b \Rightarrow a=b \text{ or } a+b=n$ | Solving combination equations (give **both** roots) |
| 11 | $\displaystyle\sum_{r=0}^{n} {}^nC_r = 2^n$ | Total number of subsets / "in-or-out" counting |
| 12 | $\dfrac{n!}{p_1!\,p_2!\cdots p_k!}$ | Arrange $n$ objects with repeated/identical types (multinomial) |
| 13 | $(n-1)!$ | Circular arrangements of $n$ distinct objects (round table) |
| 14 | $\dfrac{(n-1)!}{2}$ | Circular with flips allowed (necklace / garland of beads) |
| 15 | Bundle: $(n-k+1)!\times k!$ | $k$ objects must stay **together** (glue method) |
| 16 | $(\text{total}) - (\text{together})$ | "Never together" via complement |
| 17 | Gap method: arrange others, then $^{(\text{gaps})}P_{(\text{restricted})}$ | "No two of a set adjacent" |
| 18 | $r^n$ | $n$ distinct objects into $r$ distinct boxes (any size) |
| 19 | $\dfrac{n!}{p!\,q!\,r!}$ (then $\div\,m!$ for $m$ equal-size groups) | Divide $n$ distinct objects into labelled / unlabelled groups |
| 20 | $^{n+r-1}C_{r-1}$ | Identical objects into $r$ distinct boxes; solutions of $x_1+\cdots+x_r=n,\ x_i\ge0$ |
| 21 | $^{n-1}C_{r-1}$ | Same, but each box $\ge 1$ |
| 22 | $(a+1)(b+1)(c+1)$ for $N=p^aq^br^c$ | Number of divisors of $N$ |
| 23 | $D_n = n!\sum_{k=0}^{n}\dfrac{(-1)^k}{k!}$ | Derangements (no object in its own place); $D_3=2,D_4=9,D_5=44$ |
| 24 | $|A\cup B|=|A|+|B|-|A\cap B|$ (generalised) | Inclusion–exclusion for overlapping "OR" cases |

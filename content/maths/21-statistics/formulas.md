# Statistics — Formula Sheet

| # | Formula | When to use |
|---|---|---|
| 1 | $\bar{x} = \dfrac{1}{n}\sum_{i=1}^{n} x_i$ | Mean of $n$ raw (ungrouped) observations |
| 2 | $\bar{x} = \dfrac{1}{N}\sum f_i x_i,\quad N=\sum f_i$ | Mean of a frequency distribution (grouped); use class mid-points for continuous data |
| 3 | $M = \left(\tfrac{n+1}{2}\right)^{\text{th}}$ obs (odd $n$); mean of $\tfrac{n}{2}$ & $\tfrac{n}{2}+1$ obs (even $n$) | Median of sorted ungrouped data |
| 4 | $M = l + \dfrac{\tfrac{N}{2}-C}{f}\times h$ | Median of continuous grouped data ($l,f,h$ of median class; $C$ = c.f. of class before it) |
| 4a | $\text{Mode} = l + \dfrac{f_1-f_0}{2f_1-f_0-f_2}\times h$ | Mode of continuous grouped data ($l,h$ of modal class; $f_1$ modal freq, $f_0$/$f_2$ freq before/after) |
| 4b | $\text{Mode} = 3\,\text{Median} - 2\,\text{Mean}$ | Empirical relation linking the three central measures (moderately skewed data) |
| 5 | $\text{Range} = x_{\max} - x_{\min}$ | Quickest, crudest dispersion measure |
| 6 | $\text{M.D.}(\bar{x}) = \dfrac{1}{n}\sum |x_i - \bar{x}|$ | Mean deviation about mean, ungrouped |
| 7 | $\text{M.D.}(M) = \dfrac{1}{n}\sum |x_i - M|$ | Mean deviation about median, ungrouped (minimal of all M.D.) |
| 8 | $\text{M.D.}(a) = \dfrac{1}{N}\sum f_i |x_i - a|$ | Mean deviation (about mean or median), grouped |
| 9 | $\sigma^2 = \dfrac{1}{n}\sum (x_i - \bar{x})^2$ | Variance of ungrouped data (definition) |
| 10 | $\sigma = \sqrt{\dfrac{1}{n}\sum (x_i - \bar{x})^2}$ | Standard deviation of ungrouped data |
| 11 | $\sigma^2 = \dfrac{\sum x_i^2}{n} - \bar{x}^2$ | Variance shortcut: mean of squares − square of mean |
| 12 | $\sigma^2 = \dfrac{1}{N}\sum f_i (x_i - \bar{x})^2$ | Variance of a frequency distribution |
| 13 | $\sigma = \dfrac{1}{N}\sqrt{N\sum f_i x_i^2 - \big(\sum f_i x_i\big)^2}$ | SD shortcut for grouped data (one pass over the table) |
| 14 | $\sigma_x = \dfrac{h}{N}\sqrt{N\sum f_i y_i^2 - \big(\sum f_i y_i\big)^2},\ \ y_i=\tfrac{x_i-A}{h}$ | Step-deviation method for SD (large mid-points) |
| 15 | $\bar{x} = A + h\,\bar{y},\quad y_i = \tfrac{x_i - A}{h}$ | Step-deviation method for mean (assumed mean $A$, width $h$) |
| 16 | $y_i = x_i + a \Rightarrow \sigma_y^2 = \sigma_x^2$ | Adding a constant: variance unchanged (shift-invariant) |
| 17 | $y_i = k x_i \Rightarrow \sigma_y^2 = k^2\sigma_x^2,\ \ \sigma_y = |k|\sigma_x$ | Scaling: variance $\times k^2$, SD $\times |k|$ |
| 18 | $\text{C.V.} = \dfrac{\sigma}{\bar{x}}\times 100$ | Comparing consistency/variability of two series (larger C.V. = more variable) |
| 19 | $\bar{x}_{12} = \dfrac{n_1\bar{x}_1 + n_2\bar{x}_2}{n_1+n_2}$ | Combined mean of two groups |
| 20 | $\sigma_{12}^2 = \dfrac{n_1(\sigma_1^2 + d_1^2) + n_2(\sigma_2^2 + d_2^2)}{n_1+n_2},\ d_j=\bar{x}_j-\bar{x}_{12}$ | Combined variance of two groups |
| 21 | $\bar{x} = \dfrac{n+1}{2},\quad \sigma^2 = \dfrac{n^2-1}{12}$ | Mean & variance of the first $n$ natural numbers |
| 22 | $\sum (x_i - \bar{x}) = 0$ | Deviations from the mean always cancel (why we square/abs them) |

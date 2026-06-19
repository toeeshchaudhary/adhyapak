# Inverse Trigonometric Functions — Formula Sheet

| # | Formula | When to use |
|---|---------|-------------|
| 1 | $\sin^{-1}:[-1,1]\to[-\tfrac\pi2,\tfrac\pi2]$ | Principal branch of arcsine |
| 2 | $\cos^{-1}:[-1,1]\to[0,\pi]$ | Principal branch of arccosine |
| 3 | $\tan^{-1}:\mathbb{R}\to(-\tfrac\pi2,\tfrac\pi2)$ | Principal branch of arctan (open ends) |
| 4 | $\cot^{-1}:\mathbb{R}\to(0,\pi)$ | Principal branch of arccot |
| 5 | $\sec^{-1}:\mathbb{R}\setminus(-1,1)\to[0,\pi]\setminus\{\tfrac\pi2\}$ | Principal branch of arcsec |
| 6 | $\csc^{-1}:\mathbb{R}\setminus(-1,1)\to[-\tfrac\pi2,\tfrac\pi2]\setminus\{0\}$ | Principal branch of arccsc |
| 7 | $\sin(\sin^{-1}x)=x,\ \cos(\cos^{-1}x)=x,\ \tan(\tan^{-1}x)=x$ | Cancel "outer trig" — always valid in domain |
| 8 | $\sin^{-1}(\sin x)=x$ only if $x\in[-\tfrac\pi2,\tfrac\pi2]$ | Cancel "inner trig" — reduce angle first otherwise |
| 9 | $\sin^{-1}(-x)=-\sin^{-1}x,\ \tan^{-1}(-x)=-\tan^{-1}x,\ \csc^{-1}(-x)=-\csc^{-1}x$ | Odd (sign-flipping) negatives |
| 10 | $\cos^{-1}(-x)=\pi-\cos^{-1}x,\ \cot^{-1}(-x)=\pi-\cot^{-1}x,\ \sec^{-1}(-x)=\pi-\sec^{-1}x$ | Reflect-through-$\tfrac\pi2$ negatives |
| 11 | $\csc^{-1}x=\sin^{-1}\tfrac1x,\ \sec^{-1}x=\cos^{-1}\tfrac1x$ $(|x|\ge1)$ | Reciprocal → primary inverse |
| 12 | $\cot^{-1}x=\tan^{-1}\tfrac1x\ (x>0);\ =\pi+\tan^{-1}\tfrac1x\ (x<0)$ | Convert arccot to arctan (mind sign) |
| 13 | $\sin^{-1}x+\cos^{-1}x=\tfrac\pi2$ | Complementary pair $(x\in[-1,1])$ |
| 14 | $\tan^{-1}x+\cot^{-1}x=\tfrac\pi2$ | Complementary pair $(x\in\mathbb{R})$ |
| 15 | $\sec^{-1}x+\csc^{-1}x=\tfrac\pi2$ | Complementary pair $(|x|\ge1)$ |
| 16 | $\tan^{-1}x+\tan^{-1}y=\tan^{-1}\tfrac{x+y}{1-xy}$ if $xy<1$ | Sum of arctans (clean case) |
| 17 | $=\pi+\tan^{-1}\tfrac{x+y}{1-xy}$ $(x,y>0,xy>1)$; $=-\pi+(\dots)$ $(x,y<0,xy>1)$ | Sum of arctans, $xy>1$ correction |
| 18 | $\tan^{-1}x-\tan^{-1}y=\tan^{-1}\tfrac{x-y}{1+xy}$ $(xy>-1)$ | Difference of arctans |
| 19 | $2\tan^{-1}x=\sin^{-1}\tfrac{2x}{1+x^2}$ $(|x|\le1)$ | Double arctan → arcsin |
| 20 | $2\tan^{-1}x=\cos^{-1}\tfrac{1-x^2}{1+x^2}$ $(x\ge0)$ | Double arctan → arccos |
| 21 | $2\tan^{-1}x=\tan^{-1}\tfrac{2x}{1-x^2}$ $(-1<x<1)$ | Double arctan → arctan |
| 22 | $2\sin^{-1}x=\sin^{-1}\!\big(2x\sqrt{1-x^2}\big)$ $(|x|\le\tfrac1{\sqrt2})$ | Double arcsin |
| 23 | $2\cos^{-1}x=\cos^{-1}(2x^2-1)$ $(0\le x\le1)$ | Double arccos |
| 24 | $3\sin^{-1}x=\sin^{-1}(3x-4x^3)$ $(|x|\le\tfrac12)$ | Triple arcsin |
| 25 | $3\cos^{-1}x=\cos^{-1}(4x^3-3x)$ $(\tfrac12\le x\le1)$ | Triple arccos |
| 26 | $\sin^{-1}x=\cos^{-1}\!\sqrt{1-x^2}=\tan^{-1}\tfrac{x}{\sqrt{1-x^2}}$ $(0\le x\le1)$ | Right-triangle conversion between inverses |
| 27 | $\dfrac{d}{dx}\sin^{-1}x=\dfrac{1}{\sqrt{1-x^2}},\quad \dfrac{d}{dx}\cos^{-1}x=-\dfrac{1}{\sqrt{1-x^2}}$ | Derivatives (calculus link) |
| 28 | $\dfrac{d}{dx}\tan^{-1}x=\dfrac{1}{1+x^2},\quad \dfrac{d}{dx}\cot^{-1}x=-\dfrac{1}{1+x^2}$ | Derivatives (calculus link) |
| 29 | $\dfrac{d}{dx}\sec^{-1}x=\dfrac{1}{|x|\sqrt{x^2-1}},\quad \dfrac{d}{dx}\csc^{-1}x=-\dfrac{1}{|x|\sqrt{x^2-1}}$ | Derivatives of sec/csc inverses |

# Intro Coordinate Geometry

> In the 1630s, René Descartes (the story goes) lay in bed watching a fly crawl across his ceiling and wondered: *how could I describe exactly where that fly is, using only numbers?* His answer rewired mathematics forever. Pin two numbers to every point, and suddenly **geometry becomes algebra** — lines become equations, shapes become formulas, and motion becomes something you can *calculate*. Every graph you've ever seen, every projectile path, every curve in calculus rests on this one idea.

**Prerequisites:** [[found-06-basic-algebra]]

## The big idea

Suppose I tell you a point is "on the floor of this room." Not helpful — there are infinitely many spots on the floor. But if I say *"go 3 metres along the front wall, then 2 metres straight in from there,"* you can walk to the **exact** spot. Two numbers, in a fixed order, name one point with zero ambiguity.

That is the whole of coordinate geometry. We lay down a grid — the **Cartesian plane** (named after Descartes) — and every point gets an **address**:

$$(x, y)$$

The first number $x$ says *how far across*. The second number $y$ says *how far up*. Order matters: $(3, 2)$ and $(2, 3)$ are different points, just as "3rd floor, flat 2" is a different home from "2nd floor, flat 3."

Once points are numbers, *relationships between points become equations.* The distance between two towns, the slope of a ramp, whether three dots lie on one straight line — all of it turns into arithmetic you can just *do*. That's the magic we're about to unlock.

## Build-up

### The axes, the origin, and how to read an address

Draw two number lines that cross at right angles:

- The **$x$-axis** runs left–right (horizontal).
- The **$y$-axis** runs up–down (vertical).
- They cross at the **origin**, the point $(0, 0)$ — your home base, the "you are here" of the plane.

To plot a point like $(4, 3)$: start at the origin, walk **4 to the right** along the $x$-axis, then **3 up** parallel to the $y$-axis. Mark it. That's your point.

Negative numbers just reverse the direction. $x = -4$ means 4 to the **left**; $y = -3$ means 3 **down**. So the axes carry signs exactly like the number lines from [[found-06-basic-algebra]] — coordinate geometry is two number lines glued together at $0$.

### Quadrants and the signs of coordinates

The two axes chop the plane into four regions, called **quadrants**, numbered anticlockwise starting top-right:

| Quadrant | Where | Sign of $x$ | Sign of $y$ |
|----------|-------|:-----------:|:-----------:|
| I   | top-right    | $+$ | $+$ |
| II  | top-left     | $-$ | $+$ |
| III | bottom-left  | $-$ | $-$ |
| IV  | bottom-right | $+$ | $-$ |

A quick way to *feel* it: $x$ is positive on the right, $y$ is positive up — so the top-right corner is "all positive" (Quadrant I), and the signs flip as you go around. Knowing the quadrant from the signs (and vice versa) is a tiny skill that saves you from silly plotting errors later.

Points sitting *on* an axis are special: anything on the $x$-axis has $y = 0$ (e.g. $(5, 0)$), and anything on the $y$-axis has $x = 0$ (e.g. $(0, -2)$).

### The distance formula — Pythagoras in disguise

How far apart are two points $A(x_1, y_1)$ and $B(x_2, y_2)$? Don't memorise — *build* it.

Drop a horizontal line from $A$ and a vertical line from $B$ until they meet at a corner point $C$. Now $A$, $B$, $C$ form a **right-angled triangle**:

- The horizontal leg $AC$ has length $x_2 - x_1$ (the across-distance).
- The vertical leg $BC$ has length $y_2 - y_1$ (the up-distance).
- The line $AB$ is the **hypotenuse** — the straight distance we want.

Pythagoras (from [[found-08-geometry-mensuration]]) says hypotenuse$^2$ = leg$^2$ + leg$^2$:

$$AB^2 = (x_2 - x_1)^2 + (y_2 - y_1)^2$$

Take the square root, and there it is — the **distance formula**:

$$d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$$

Because the differences are **squared**, the order of subtraction never matters here: $(x_2 - x_1)^2 = (x_1 - x_2)^2$. Distance is always positive — comfortingly, you can't be "$-5$ metres" from a friend.

### The midpoint formula — meet in the middle

The midpoint of the segment from $A(x_1, y_1)$ to $B(x_2, y_2)$ is just the **average** of the two addresses — average the $x$'s, average the $y$'s:

$$M = \left( \frac{x_1 + x_2}{2}, \; \frac{y_1 + y_2}{2} \right)$$

This is exactly what "middle" should mean: halfway across **and** halfway up. If $A = (2, 1)$ and $B = (6, 5)$, the midpoint is $\left(\frac{2+6}{2}, \frac{1+5}{2}\right) = (4, 3)$.

### The section formula — splitting in any ratio

The midpoint cuts a segment $1{:}1$. What if you want the point that divides $AB$ in the ratio $m{:}n$ — say, the point one-third of the way along (ratio $1{:}2$)?

The **section formula** (internal division) gives the point $P$ that splits $AB$ so that $AP{:}PB = m{:}n$:

$$P = \left( \frac{m x_2 + n x_1}{m + n}, \; \frac{m y_2 + n y_1}{m + n} \right)$$

Notice the **cross-over**: the ratio piece $m$ (the part next to $B$) multiplies the $x_2$ that belongs to $B$. A handy sanity check: put $m = n = 1$ and the formula collapses straight back to the midpoint. So the midpoint is just the section formula's simplest special case.

### Slope — the steepness of a line

Now to lines. The **slope** (or gradient) measures *how steep* a line is — how much it climbs for each step you take to the right. Pick any two points on the line, $(x_1, y_1)$ and $(x_2, y_2)$:

$$m = \frac{y_2 - y_1}{x_2 - x_1} = \frac{\text{rise}}{\text{run}}$$

"Rise over run": the **rise** is how much $y$ changes (up = positive), the **run** is how much $x$ changes (right = positive). A slope of $2$ means *up 2 for every 1 across* — a fairly steep climb. A slope of $\frac{1}{2}$ is a gentle ramp.

What the sign tells you, at a glance:

- $m > 0$: line goes **up** as you move right (uphill ↗).
- $m < 0$: line goes **down** as you move right (downhill ↘).
- $m = 0$: **flat** — a horizontal line (no rise).
- vertical line: slope is **undefined** (run is $0$, and you can't divide by zero — see [[found-06-basic-algebra]]).

> **Warning, and it's the #1 slope mistake:** subtract the coordinates in the **same order** on top and bottom. If $y_2$ comes first in the numerator, then $x_2$ must come first in the denominator. Flip one without the other and your sign is wrong.

### Slope and parallel / perpendicular lines

Slope quietly answers two geometry questions:

- **Parallel** lines have the **same slope**: $m_1 = m_2$. (Same steepness ⇒ they never meet.)
- **Perpendicular** lines have slopes that multiply to $-1$: $m_1 \cdot m_2 = -1$. Equivalently, one slope is the **negative reciprocal** of the other — flip it and change the sign. So a line of slope $2$ is perpendicular to a line of slope $-\frac{1}{2}$.

### The equation of a line — $y = mx + c$

Here's where geometry becomes algebra in full. A straight line is captured by one tidy equation:

$$y = mx + c$$

Read it as a rule that *every point on the line obeys*. Plug in any $x$ and it spits out the matching $y$. Two characters do all the work:

- $m$ is the **slope** — the steepness, exactly as above.
- $c$ is the **$y$-intercept** — the $y$-value where the line crosses the $y$-axis (i.e. the value of $y$ when $x = 0$).

Intuition: $c$ tells you *where the line starts* (its height at $x = 0$), and $m$ tells you *which way and how fast it climbs* from there. Change $c$ and the whole line slides up or down; change $m$ and it tilts.

For example, $y = 2x + 1$ starts at height $1$ on the $y$-axis and climbs $2$ for every $1$ rightward. At $x = 0$, $y = 1$; at $x = 1$, $y = 3$; at $x = 2$, $y = 5$. Plot those and they line up perfectly straight — guaranteed, because the slope is constant.

### Intercepts and reading a straight-line graph

A line generally crosses both axes, and those crossing points are the **intercepts**:

- **$y$-intercept:** set $x = 0$, solve for $y$. (For $y = mx + c$, this is just $c$.)
- **$x$-intercept:** set $y = 0$, solve for $x$. (Where the line hits the floor.)

These two points alone are enough to draw the whole line — mark both intercepts, lay a ruler across them, done.

To **read** a straight-line graph: find where it cuts the $y$-axis (that's $c$), then count rise-over-run between any two grid points to get $m$. With $m$ and $c$ in hand you can write the line's equation straight off the picture — and predict any point on it without drawing. This back-and-forth between *graph* and *equation* is the heartbeat of the JEE [[math-10-straight-lines]] chapter, and it's exactly how a position-time graph reveals velocity in [[phy-02-kinematics]] (slope = speed).

## Worked examples

**Example 1 — distance formula.** Find the distance between $A(1, 2)$ and $B(4, 6)$.

Across-distance: $x_2 - x_1 = 4 - 1 = 3$. Up-distance: $y_2 - y_1 = 6 - 2 = 4$. Apply Pythagoras:

$$d = \sqrt{3^2 + 4^2} = \sqrt{9 + 16} = \sqrt{25} = 5.$$

(The classic $3$–$4$–$5$ triangle, hiding in plain sight.)

**Example 2 — midpoint and section formula.** For $A(-2, 3)$ and $B(6, 7)$, find (a) the midpoint, and (b) the point $P$ dividing $AB$ internally in the ratio $1{:}3$.

(a) Average each coordinate:
$$M = \left( \frac{-2 + 6}{2}, \frac{3 + 7}{2} \right) = (2, 5).$$

(b) With $m = 1$, $n = 3$, the cross-over formula gives:
$$P = \left( \frac{1\cdot 6 + 3\cdot(-2)}{1+3}, \; \frac{1\cdot 7 + 3\cdot 3}{1+3} \right) = \left( \frac{6 - 6}{4}, \frac{7 + 9}{4} \right) = (0, 4).$$

$P$ sits one-quarter of the way from $A$ to $B$ — closer to $A$, which makes sense since $AP{:}PB = 1{:}3$.

**Example 3 — slope and collinearity.** Are the points $A(1, 2)$, $B(3, 6)$, $C(5, 10)$ collinear (on one straight line)?

If they're on one line, the slope from $A$ to $B$ must equal the slope from $B$ to $C$.

$$m_{AB} = \frac{6 - 2}{3 - 1} = \frac{4}{2} = 2, \qquad m_{BC} = \frac{10 - 6}{5 - 3} = \frac{4}{2} = 2.$$

Same slope, and they share point $B$ — so yes, all three are **collinear**. (Equal slopes from a shared point is the cleanest collinearity test you'll meet in [[math-10-straight-lines]].)

**Example 4 — equation of a line from a graph.** A line crosses the $y$-axis at $(0, -1)$ and also passes through $(2, 3)$. Find its equation.

The $y$-intercept is the height at $x = 0$, so $c = -1$. The slope, rise over run between the two points:

$$m = \frac{3 - (-1)}{2 - 0} = \frac{4}{2} = 2.$$

Slot into $y = mx + c$:

$$y = 2x - 1.$$

Check: at $x = 2$, $y = 2(2) - 1 = 3$. ✓ The line obeys its own equation.

## Common traps

- **Order of subtraction in slope.** Top and bottom must subtract in the *same* order. $\frac{y_2 - y_1}{x_2 - x_1}$ is right; $\frac{y_2 - y_1}{x_1 - x_2}$ flips your sign. (Distance is forgiving because of the squaring — slope is **not**.)
- **Reading off the wrong quadrant sign.** A point in Quadrant II is $(-,+)$, *not* $(+,-)$. When a coordinate plots in the "wrong" place, recheck which sign goes with which axis.
- **Confusing midpoint with section formula.** The midpoint averages ($\div 2$). The section formula uses the ratio $m{:}n$ and **cross-multiplies** ($m$ pairs with the *far* point's coordinate). Only when $m = n$ do they agree.
- **Swapping $x$ and $y$.** $(3, 2)$ is *not* $(2, 3)$. The first slot is always across, the second always up.
- **Calling a vertical line's slope "zero."** Horizontal lines have slope $0$; vertical lines have **undefined** slope (division by zero). They are opposite cases, easy to mix up.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — Find the distance between $P(-3, 1)$ and $Q(1, 4)$.</summary>

Across: $1 - (-3) = 4$. Up: $4 - 1 = 3$. Then
$$d = \sqrt{4^2 + 3^2} = \sqrt{16 + 9} = \sqrt{25} = 5.$$
Another $3$–$4$–$5$ in disguise.

</details>

<details class="check"><summary>Checkpoint 2 — Line $\ell$ has slope $3$. What is the slope of any line perpendicular to $\ell$? And of any line parallel to it?</summary>

Perpendicular: the **negative reciprocal** of $3$, which is $-\frac{1}{3}$ (check: $3 \times -\frac{1}{3} = -1$ ✓). Parallel: the **same** slope, $3$.

</details>

<details class="check"><summary>Checkpoint 3 — Write the equation of the line through $(0, 4)$ with slope $-2$. Where does it cross the $x$-axis?</summary>

The $y$-intercept is $c = 4$ and $m = -2$, so $y = -2x + 4$.

For the $x$-intercept, set $y = 0$: $0 = -2x + 4 \Rightarrow 2x = 4 \Rightarrow x = 2$. It crosses the $x$-axis at $(2, 0)$.

</details>

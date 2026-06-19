# Quadratics — Intuition

> Throw a ball. Watch its path: it rises, slows, curves over, and falls — a smooth, symmetric arch. That arch *is* a quadratic. The same shape decides how far a cannon fires, what price maximises profit, and the largest field you can fence with a fixed length of wire. Once you can *see* the curve behind $ax^2+bx+c$, half of JEE algebra stops being symbols and starts being a picture.

**Prerequisites:** [[found-06-basic-algebra]]

## The big idea

You already know **linear** things — $2x+1$, the straight lines of [[found-06-basic-algebra]]. A straight line has *one* speed: change $x$ by 1, $y$ changes by the same fixed amount every time. Boring, predictable, flat.

Now let a term **square** the variable:

$$ax^2 + bx + c$$

That little $x^2$ changes everything. As $x$ grows, $x^2$ grows *faster and faster* — and crucially, $x^2$ is the same whether $x$ is positive or negative ($(-3)^2 = 9 = 3^2$). That symmetry — left side mirrors right side — bends the straight line into a **U-shaped curve** called a **parabola**.

- If $a > 0$, the curve opens **upward** like a valley: $\smile$ (a "U"). It has a lowest point.
- If $a < 0$, the curve opens **downward** like a hill: $\frown$ (an "∩"). It has a highest point.

The squared term is the boss. The whole story of this chapter is: *what does that U-shape do, where does it cross the floor, and where is its tip?* That's it. Everything else is detail.

## Build-up

### Expression vs equation — two different questions

Be careful about a word. A quadratic **expression** like $x^2 - 5x + 6$ is just a *recipe*: feed it an $x$, it spits out a number. Feed it $x=2$, you get $2^2-5(2)+6 = 0$. Feed it $x=10$, you get $56$. An expression is the whole curve, every height at once.

A quadratic **equation** sets that expression equal to something — usually zero:

$$x^2 - 5x + 6 = 0$$

This asks a *specific* question: **"for which $x$ does the curve sit exactly on the floor ($y=0$)?"** Those special $x$-values are the **roots** (also called *solutions* or *zeros*). Most of this chapter is about finding them.

### The shape, and how $a$ steers it

Picture $y = ax^2$ (forget $b$ and $c$ for a moment). The constant $a$ does two jobs:

- **Sign of $a$ → direction.** Positive opens up, negative opens down. (Above.)
- **Size of $a$ → width.** A big $|a|$ (like $5x^2$) makes a *narrow, steep* curve — it shoots up fast. A small $|a|$ (like $0.2x^2$) makes a *wide, lazy* curve. The pure $y=x^2$ is the reference.

The $b$ and $c$ terms then *slide* this U-shape around the plane (left/right and up/down) without changing whether it's a U or an ∩. So the skeleton is always the same — only its position and width move.

### Roots = where the curve crosses the x-axis

The **x-axis** is the line $y=0$ — the "floor." Roots are exactly where the parabola touches or crosses it. And here's the beautiful part: **a U-shape can hit a horizontal floor in only three possible ways.**

- It dips through, in and out → **two** crossings → two roots.
- It just kisses the floor at its tip → **one** crossing → one (repeated) root.
- It floats entirely above (or sinks entirely below) → **no** crossing → no real roots.

You can never get three or four. The U can't wiggle. Hold onto this picture — when we meet the *discriminant* below, it's just this same fact written as algebra.

### Solving by factorising — the fast lane

Suppose we can rewrite the expression as a product of two linear pieces:

$$x^2 - 5x + 6 = (x-2)(x-3).$$

Now the equation $(x-2)(x-3) = 0$ is easy, because of one golden rule: **if two things multiply to zero, at least one of them is zero.** So either $x-2=0$ or $x-3=0$, giving $x=2$ or $x=3$. Those are the roots. Check against the curve: yes, $x^2-5x+6$ touches the floor at $2$ and $3$.

How do you find the factorisation of $x^2 + (\text{sum})x + (\text{product})$? Find two numbers that **multiply to $c$** and **add to $b$**. For $x^2-5x+6$: two numbers multiplying to $+6$ and adding to $-5$ → that's $-2$ and $-3$. Done.

Factorising is wonderful — *when it works*. But not every quadratic factors with nice whole numbers. So we need a method that *always* works.

### Solving by completing the square — the always-works idea

The trick that breaks every quadratic open is to force it into a **perfect square** shape, because we know how to undo a square (take the square root).

Recall $(x+p)^2 = x^2 + 2px + p^2$. So $x^2 + bx$ is *almost* the start of a perfect square — it's missing the $p^2$ tail. The matching $p$ is $b/2$, so the missing piece is $\left(\tfrac{b}{2}\right)^2$. We add it and subtract it (adding zero, so nothing changes):

$$x^2 + bx + c = \underbrace{x^2 + bx + \left(\tfrac{b}{2}\right)^2}_{\text{perfect square}} - \left(\tfrac{b}{2}\right)^2 + c = \left(x + \tfrac{b}{2}\right)^2 - \left(\tfrac{b}{2}\right)^2 + c.$$

Now the variable appears **only once**, inside one neat square. Set it to zero, move the constants over, and take the square root of both sides. Worked Example 2 shows this end to end. This isn't a trick to memorise so much as the *engine* — run it on the general quadratic and out pops the famous formula.

### The quadratic formula — completing the square, done once for all

If you complete the square on the *general* equation $ax^2+bx+c=0$ (divide by $a$ first, then complete the square, then solve), every quadratic collapses into a single result:

$$x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$$

This is the master key — plug in $a$, $b$, $c$ and it spits out the roots, factorable or not. Two things to notice:

- The $\pm$ is **why there are two roots**: the square root gives both a positive and a negative branch. One symbol, two answers. (Forgetting it is the #1 mistake — see Traps.)
- The $-b/2a$ part is the *centre*, and the $\sqrt{\cdots}/2a$ part is how far the two roots sit *either side* of it. The roots are symmetric about $-b/2a$. (Remember the U mirrors itself? This is that mirror, in algebra.)

### The discriminant — counting roots before you solve

Look under that square root: the quantity

$$\Delta = b^2 - 4ac$$

is called the **discriminant**, and it alone decides how many real roots you get — because you cannot take the real square root of a negative number. This is exactly the "three ways a U meets the floor" picture from before:

| $\Delta = b^2-4ac$ | $\sqrt{\Delta}$ | Roots | Picture |
|---|---|---|---|
| $\Delta > 0$ | real, nonzero | **two** distinct real roots | curve cuts the floor twice |
| $\Delta = 0$ | zero | **one** repeated real root | curve kisses the floor |
| $\Delta < 0$ | not real | **no** real roots | curve misses the floor entirely |

So you can *count* the roots without finding them — just check the sign of $b^2-4ac$. Hugely useful when a question only asks "how many solutions?"

### The vertex — the tip of the curve

Every parabola has one special point: the **vertex** (or **turning point**) — the bottom of the valley ($a>0$) or the top of the hill ($a<0$). Because the curve is symmetric, the vertex sits exactly above the *midpoint of the roots*, at

$$x = -\frac{b}{2a}.$$

(That's the centre we already met in the formula.) The vertex is *the* point for **optimisation**: the lowest cost, the maximum height of a thrown ball, the largest area. When you meet [[phy-02-kinematics]], the peak of a projectile's flight is literally this vertex; the calculus version arrives in [[math-14-differentiation-aod]].

### Sum and product of roots — a shortcut worth memorising

Call the two roots $\alpha$ and $\beta$. If you add the two formula branches, the $\pm\sqrt{\cdots}$ parts cancel; if you multiply them, you get a difference of squares. The result is gorgeously simple:

$$\alpha + \beta = -\frac{b}{a}, \qquad \alpha\beta = \frac{c}{a}.$$

Quick sanity check on $x^2-5x+6$: sum should be $-(-5)/1 = 5$ (and indeed $2+3=5$); product should be $6/1=6$ (and $2\times3=6$). These let you check answers in seconds, or build an equation *backwards* from its roots — the heavy machinery lives in [[math-03-quadratic-equations]].

## Worked examples

**Example 1 — solving by factorising.** Solve $x^2 + 7x + 12 = 0$.

Find two numbers multiplying to $+12$ and adding to $+7$: that's $3$ and $4$. So
$$x^2+7x+12 = (x+3)(x+4) = 0.$$
Either factor is zero: $x = -3$ or $x = -4$. (Check with sum/product: $-3+-4=-7=-b/a$ ✓, $(-3)(-4)=12=c/a$ ✓.)

**Example 2 — completing the square.** Solve $x^2 - 6x + 4 = 0$.

Half of $-6$ is $-3$, and $(-3)^2 = 9$. Add and subtract $9$:
$$x^2 - 6x + 9 - 9 + 4 = (x-3)^2 - 5 = 0.$$
So $(x-3)^2 = 5$. Take the square root of **both** sides — remembering the $\pm$:
$$x - 3 = \pm\sqrt{5} \quad\Rightarrow\quad x = 3 \pm \sqrt{5}.$$
Two roots, $3+\sqrt5 \approx 5.24$ and $3-\sqrt5 \approx 0.76$ — symmetric about the vertex at $x=3$. This wouldn't have factored with whole numbers, yet completing the square cracked it cleanly.

**Example 3 — the quadratic formula.** Solve $2x^2 + 3x - 5 = 0$.

Here $a=2$, $b=3$, $c=-5$. First the discriminant:
$$\Delta = b^2 - 4ac = 3^2 - 4(2)(-5) = 9 + 40 = 49.$$
Since $\Delta = 49 > 0$, expect two real roots, and $\sqrt{49}=7$ is clean:
$$x = \frac{-3 \pm 7}{2(2)} = \frac{-3 \pm 7}{4}.$$
The two branches: $x = \frac{4}{4} = 1$ and $x = \frac{-10}{4} = -\frac{5}{2}$. (Sum $1 + (-\tfrac52) = -\tfrac32 = -b/a$ ✓.)

**Example 4 — reading the discriminant.** How many real roots does $x^2 + x + 1 = 0$ have?

Don't solve — just inspect. Here $a=1$, $b=1$, $c=1$:
$$\Delta = 1^2 - 4(1)(1) = 1 - 4 = -3 < 0.$$
$\Delta$ is **negative**, so there are **no real roots** — the parabola $y=x^2+x+1$ floats entirely above the x-axis and never touches it. (Indeed its vertex sits at $x=-\tfrac12$, height $\tfrac34$, comfortably above the floor.) No solving required.

## Common traps

- **Forgetting the $\pm$.** $(x-3)^2 = 5$ gives $x-3 = \pm\sqrt5$, **two** answers — not just $+\sqrt5$. A square root always opens *two* doors. Dropping the negative branch silently loses a root.
- **Misjudging the discriminant's sign.** $\Delta < 0$ means *no real roots* (curve misses the floor), $\Delta = 0$ means *one repeated* root (just touches), $\Delta > 0$ means *two*. Mixing up "zero" and "negative" is the classic slip. Watch signs inside $-4ac$ especially when $c$ is negative — $-4(2)(-5) = +40$, not $-40$.
- **Dividing by something that might be zero.** Tempted to "cancel" $x$ from $x^2 = 5x$ to get $x = 5$? You just *threw away the root $x=0$*. Never divide both sides by a variable expression — instead move everything to one side, $x^2 - 5x = 0$, factor $x(x-5)=0$, and keep **both** roots $x=0$ and $x=5$.
- **Assuming everything factors.** If two nice whole numbers don't jump out, don't grind forever — reach for the formula or complete the square. They never fail.
- **Sign of $-b/a$ for the sum of roots.** It's $-b/a$, *with* the minus. For $x^2-5x+6$ the sum is $-(-5)=+5$, not $-5$.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — Solve $x^2 - x - 6 = 0$ by factorising.</summary>

Two numbers multiplying to $-6$ and adding to $-1$: that's $-3$ and $+2$. So $(x-3)(x+2)=0$, giving $x = 3$ or $x = -2$. (Check: sum $3+(-2)=1=-b/a$ ✓, product $(3)(-2)=-6=c/a$ ✓.)

</details>

<details class="check"><summary>Checkpoint 2 — Without solving, how many real roots does $4x^2 - 4x + 1 = 0$ have?</summary>

Discriminant $\Delta = (-4)^2 - 4(4)(1) = 16 - 16 = 0$. Since $\Delta = 0$, there is **one repeated real root** — the parabola just kisses the x-axis. (It's $(2x-1)^2=0$, root $x=\tfrac12$.)

</details>

<details class="check"><summary>Checkpoint 3 — Use the quadratic formula on $x^2 + 4x + 1 = 0$.</summary>

$a=1,\,b=4,\,c=1$, so $\Delta = 16 - 4 = 12$. Then
$$x = \frac{-4 \pm \sqrt{12}}{2} = \frac{-4 \pm 2\sqrt3}{2} = -2 \pm \sqrt3.$$
Two roots, $-2+\sqrt3 \approx -0.27$ and $-2-\sqrt3 \approx -3.73$, mirrored about the vertex at $x=-2$.

</details>

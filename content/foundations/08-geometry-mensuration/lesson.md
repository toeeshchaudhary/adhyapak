# Basic Geometry & Mensuration

> Geometry is the mathematics of **shape and space** — of *where things are* and *how big they are*. Master it here and you've quietly built the launchpad for vectors, optics, mechanics, and every diagram you'll draw for the next four years. Mensuration is its practical wing: turning shapes into **numbers** (lengths, areas, volumes) you can actually compute.

**Prerequisites:** [[found-03-ratio-percent]]

## The big idea

Start with the simplest thing imaginable: a **point** — a location with *no size at all*, just an address in space. Drag a point and it sweeps out a **line** (length, but no width). Sweep a line and you get a **surface** (area). Sweep a surface and you get a **solid** (volume). That's the whole subject in one sentence: **everything is built by sweeping the thing below it.**

Geometry studies the *relationships* between these objects — when angles are equal, when shapes are the same, when a right angle hides inside a triangle. Mensuration then asks the grown-up question: **"okay, but how much?"** How long is the fence (perimeter)? How much paint (area)? How much water fits (volume)? Same shapes, two questions — and they have **different units**, a trap we'll hammer on later.

Almost nothing here needs memorising blindly. Each formula *grows* out of the one before it, and we'll build them in exactly that order.

## Build-up

### Points, lines, rays, angles

Four bedrock objects:

- A **point** marks a position. We label it with a capital letter, $A$.
- A **line** is straight and goes on **forever in both directions**. The bit between two points $A$ and $B$ is a **line segment** $\overline{AB}$ — it has a definite length.
- A **ray** starts at a point and shoots off forever in **one** direction (think: a torch beam).
- An **angle** is the *amount of turning* between two rays that share a starting point (the **vertex**). We measure it in **degrees**: a full spin is $360°$, a half-turn (straight line) is $180°$, a quarter-turn (a square corner) is $90°$ — a **right angle**.

Angles by size:

- **Acute:** less than $90°$ (sharp).
- **Right:** exactly $90°$ (marked with a little square).
- **Obtuse:** between $90°$ and $180°$ (blunt).
- **Straight:** exactly $180°$.
- **Reflex:** more than $180°$.

### Angle pairs — the equalities that do the work

When angles sit next to each other, fixed relationships appear. These are your everyday tools:

- **Complementary** angles add to $90°$. So the complement of $30°$ is $60°$.
- **Supplementary** angles add to $180°$. The supplement of $130°$ is $50°$. (Memory hook: **C** comes before **S**, and $90 < 180$.)
- **Vertically opposite** angles: when two lines cross, the angles *facing each other* are **equal**. Why? Each pair shares a straight line ($180°$) with the same neighbour, so they must match.

$$\text{If } x + y = 180° \text{ and } z + y = 180°, \text{ then } x = z.$$

### Parallel lines & a transversal

Two lines are **parallel** (written $\parallel$) if they never meet — like rail tracks. Cut them with a third line (a **transversal**) and a beautiful pattern of equal angles appears:

- **Corresponding angles** (same position at each crossing) are **equal** — the "$\mathsf{F}$ shape".
- **Alternate angles** (opposite sides of the transversal, between the lines) are **equal** — the "$\mathsf{Z}$ shape".
- **Co-interior (allied) angles** (same side, between the lines) are **supplementary**, adding to $180°$ — the "$\mathsf{C}$ shape".

These three facts let you chase an angle across an entire figure from a single known value. You'll use them constantly in [[found-09-intro-coordinate]] when slopes of parallel lines turn out equal.

### Triangles

A **triangle** is the simplest polygon — three sides, three angles. By **sides**:

- **Equilateral:** all three sides equal (and all angles $60°$).
- **Isosceles:** two sides equal (the angles opposite them are equal too).
- **Scalene:** all sides different.

By **angles**: **acute** (all $<90°$), **right** (one $=90°$), **obtuse** (one $>90°$).

**The angle-sum rule — the most-used fact in geometry:**

$$\angle A + \angle B + \angle C = 180°.$$

*Why?* Slide a copy of each corner together along a straight line and they fill exactly a half-turn. Tear the corners off a paper triangle and lay them edge-to-edge — they always form a straight line.

A neat consequence is the **exterior angle theorem**. Extend one side; the angle *outside* equals the **sum of the two opposite interior angles**:

$$\angle\text{ext} = \angle A + \angle B.$$

(It must, because $\angle\text{ext} + \angle C = 180°$ and $\angle A + \angle B + \angle C = 180°$ — subtract.)

### Congruence & similarity

Two figures are **congruent** ($\cong$) if they are **identical** — same shape *and* same size; you could slide/rotate/flip one onto the other perfectly. For triangles, you only need to match a few parts to guarantee it: **SSS, SAS, ASA, RHS**.

Two figures are **similar** ($\sim$) if they have the **same shape but possibly different size** — one is a scaled photocopy of the other. For triangles, similarity means:

1. all corresponding angles are **equal**, and
2. all corresponding sides are in the **same ratio**.

$$\frac{AB}{A'B'} = \frac{BC}{B'C'} = \frac{CA}{C'A'} = k \quad(\text{the scale factor}).$$

This is pure [[found-03-ratio-percent]] in disguise, and it's the engine behind trigonometry — the side ratios in [[found-10-intro-trig]] only *work* because all right triangles with the same angle are similar. Note: **areas scale as $k^2$, volumes as $k^3$.** Double every length and area quadruples, volume octuples.

### Pythagoras' theorem

In a **right-angled** triangle, with legs $a$ and $b$ and the long side opposite the right angle (the **hypotenuse**) called $c$:

$$\boxed{\,a^2 + b^2 = c^2\,}$$

*Intuition:* build a literal **square** on each side. The theorem says the two smaller squares' areas **add up to** the big square's area. A famous picture proof: arrange four copies of the triangle inside a big square of side $a+b$ two different ways — one leaves a $c^2$ hole, the other leaves $a^2 + b^2$ of hole. Same big square, same four triangles, so the holes are equal.

The everyday workhorse is the **3–4–5** triangle: $3^2 + 4^2 = 9 + 16 = 25 = 5^2$. Memorise it; also **5–12–13** and **8–15–17**.

### Quadrilaterals

A **quadrilateral** is any four-sided polygon, and its angles always sum to $360°$ (cut it into two triangles: $2 \times 180°$). The family, from special to general:

- **Square:** all sides equal, all angles $90°$.
- **Rectangle:** opposite sides equal, all angles $90°$.
- **Parallelogram:** both pairs of opposite sides parallel and equal.
- **Rhombus:** parallelogram with all four sides equal (a "pushed-over square").
- **Trapezium:** *exactly one* pair of parallel sides.

### Circles

A **circle** is the set of all points a fixed distance — the **radius** $r$ — from a centre. Key parts:

- **Diameter** $d = 2r$: a straight line through the centre, the widest span.
- **Circumference:** the distance *around* it — the circle's "perimeter".
- **Arc:** a piece of the circumference; a **chord** is a straight line joining two points on the circle.

The magic constant $\pi \approx 3.14159$ is **defined** as circumference $\div$ diameter — the same for *every* circle. So:

$$\text{Circumference } = \pi d = 2\pi r.$$

### Perimeter & area of 2-D shapes

**Perimeter** = total distance around the boundary (a length, in metres). **Area** = how much surface it covers (in **square** metres, $\text{m}^2$). Build them up:

- **Rectangle:** area $= \text{length} \times \text{breadth} = lb$. (Count unit squares in a grid.) Perimeter $= 2(l+b)$.
- **Square:** area $= s^2$, perimeter $= 4s$.
- **Parallelogram:** area $= \text{base} \times \text{height} = bh$. *Why?* Slice the slanted triangle off one end and slot it onto the other — you get a rectangle. Note $h$ is the **perpendicular** height, **not** the slanted side.
- **Triangle:** a triangle is *exactly half* of a parallelogram (draw the diagonal). So

$$\text{Area} = \tfrac{1}{2}\,b\,h.$$

  When you don't know the height but know all three sides $a,b,c$, use **Heron's formula** with semi-perimeter $s = \tfrac{a+b+c}{2}$:

$$\text{Area} = \sqrt{s(s-a)(s-b)(s-c)}.$$

- **Trapezium:** average the two parallel sides $a$ and $b$, multiply by the gap $h$ between them:

$$\text{Area} = \tfrac{1}{2}(a+b)\,h.$$

- **Circle:**

$$\text{Area} = \pi r^2.$$

  *Intuition:* cut the disc into thin pizza slices and re-lay them alternating up/down — they approximate a rectangle of height $r$ and length $\pi r$ (half the circumference), giving $\pi r \times r = \pi r^2$.

### Surface area & volume of 3-D solids

Now sweep 2-D shapes into solids. **Volume** measures the space *inside* (cubic units, $\text{m}^3$); **surface area** measures the skin *outside* ($\text{m}^2$).

- **Cube** (side $a$): volume $= a^3$; surface area $= 6a^2$ (six square faces).
- **Cuboid** ($l\times b\times h$): volume $= lbh$; surface area $= 2(lb + bh + hl)$.
- **Cylinder** (radius $r$, height $h$): stack circular discs of area $\pi r^2$ to height $h$ →

$$V = \pi r^2 h.$$

  Unroll its side and it's a rectangle $2\pi r$ wide and $h$ tall, so **curved** surface $= 2\pi r h$; add two circular ends for **total** surface $= 2\pi r h + 2\pi r^2$.

- **Cone** (base radius $r$, height $h$): exactly **one-third** of the cylinder that boxes it in →

$$V = \tfrac{1}{3}\pi r^2 h.$$

  Its **slant height** $l$ (centre of base to apex *along the surface*) obeys Pythagoras: $l^2 = r^2 + h^2$. Curved surface $= \pi r l$; total $= \pi r l + \pi r^2$.

- **Sphere** (radius $r$):

$$V = \tfrac{4}{3}\pi r^3, \qquad \text{Surface area} = 4\pi r^2.$$

  (Neatly, the sphere's surface area is exactly **four** times its great-circle area $\pi r^2$.)

## Worked examples

**Example 1 — angle chasing.** Two parallel lines are cut by a transversal. One co-interior angle is $112°$. Find its partner, and the corresponding angle to *that* partner.

Co-interior angles are supplementary: partner $= 180° - 112° = 58°$. A corresponding angle is **equal**, so the corresponding angle is also $58°$.

$$\boxed{58°}$$

**Example 2 — Pythagoras application.** A $13\text{ m}$ ladder leans against a wall with its foot $5\text{ m}$ from the base. How high up the wall does it reach?

The wall, ground, and ladder form a right triangle; the ladder is the hypotenuse ($c = 13$), the foot-distance a leg ($a = 5$). Solve for the height $b$:

$$b^2 = c^2 - a^2 = 13^2 - 5^2 = 169 - 25 = 144 \implies b = 12.$$

The ladder reaches $\boxed{12\text{ m}}$ up the wall. (It's the 5–12–13 triple — spotting it saves the arithmetic.)

**Example 3 — Heron's formula.** Find the area of a triangle with sides $7$, $8$, $9$ cm.

Semi-perimeter $s = \tfrac{7+8+9}{2} = 12$. Then

$$\text{Area} = \sqrt{12(12-7)(12-8)(12-9)} = \sqrt{12 \cdot 5 \cdot 4 \cdot 3} = \sqrt{720} = 12\sqrt{5} \approx 26.83\ \text{cm}^2.$$

**Example 4 — volume & surface area of a cone.** A cone has base radius $r = 6\text{ cm}$ and height $h = 8\text{ cm}$. Find its volume and total surface area (take $\pi \approx 3.14$).

Volume first:

$$V = \tfrac{1}{3}\pi r^2 h = \tfrac{1}{3}\pi (6)^2(8) = \tfrac{1}{3}\pi (288) = 96\pi \approx 301.4\ \text{cm}^3.$$

For surface area we need the **slant height**, *not* the vertical height:

$$l = \sqrt{r^2 + h^2} = \sqrt{36 + 64} = \sqrt{100} = 10\text{ cm}.$$

$$\text{Total surface} = \pi r l + \pi r^2 = \pi(6)(10) + \pi(6)^2 = 60\pi + 36\pi = 96\pi \approx 301.4\ \text{cm}^2.$$

(Coincidentally equal in number here — but note the **units differ**: $\text{cm}^3$ vs $\text{cm}^2$.)

## Common traps

- **Area vs perimeter (and their units).** Perimeter is a *length* ($\text{cm}$); area is a *surface* ($\text{cm}^2$); volume is *space* ($\text{cm}^3$). If your answer's units don't match the question, you've used the wrong formula. Doubling a square's side *doubles* its perimeter but *quadruples* its area — they don't scale together.
- **Radius vs diameter.** Formulas use the **radius** $r$. If the problem hands you a diameter, **halve it first**. Forgetting this multiplies your area error by $4$ and volume by $8$.
- **Cone slant height vs vertical height.** Volume uses the **vertical** height $h$; curved surface area uses the **slant** height $l = \sqrt{r^2+h^2}$. Mixing them up is the single most common cone mistake.
- **Parallelogram/triangle "height" is perpendicular.** $h$ is the *straight-down* distance between base and opposite vertex/side — never the slanted edge length.
- **Forgetting a face.** "Total" surface area of a cylinder or cone includes the flat circular base(s); "curved/lateral" surface does not. Read which one is asked.

## Checkpoints

<details class="check"><summary>Checkpoint 1 — In a triangle, two angles are $48°$ and $67°$. Find the third angle and the exterior angle at the third vertex.</summary>

Angle sum: third angle $= 180° - 48° - 67° = 65°$. The exterior angle there equals the sum of the two opposite interior angles: $48° + 67° = 115°$. (Check: $65° + 115° = 180°$. ✓)

</details>

<details class="check"><summary>Checkpoint 2 — A circular pond has diameter $14\text{ m}$. Find its circumference and area (take $\pi = \tfrac{22}{7}$).</summary>

First halve the diameter: $r = 7\text{ m}$.
Circumference $= 2\pi r = 2 \cdot \tfrac{22}{7} \cdot 7 = 44\text{ m}$.
Area $= \pi r^2 = \tfrac{22}{7} \cdot 7^2 = \tfrac{22}{7}\cdot 49 = 154\ \text{m}^2$.
Note the units: $\text{m}$ for the boundary, $\text{m}^2$ for the surface.

</details>

<details class="check"><summary>Checkpoint 3 — A solid metal cube of side $6\text{ cm}$ is melted and recast as a cube. If instead you wanted a sphere of the same volume, what radius? (Leave $\pi$ in.)</summary>

Cube volume $= 6^3 = 216\ \text{cm}^3$. Set the sphere equal: $\tfrac{4}{3}\pi r^3 = 216$, so

$$r^3 = \frac{216 \cdot 3}{4\pi} = \frac{162}{\pi} \implies r = \sqrt[3]{\dfrac{162}{\pi}} \approx 3.72\ \text{cm}.$$

The key move: **volume is conserved** when you melt and recast — set the two volume formulas equal.

</details>

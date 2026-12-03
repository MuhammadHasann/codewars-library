[Codewars Kata Link](https://www.codewars.com/kata/643ea1adef815316e5389d17)

## Description

# Task

Your task is to check whether a segment is completely in one quadrant or it crosses more. Return `true` if the segment lies in two or more quadrants. If the segment lies within only one quadrant, return `false`.

There are two parameters: `A` (coord) and `B` (coord), the endpoints defining the segment `AB`.

No coordinate will be zero; expect that all X and Y are positive or negative.

# Examples

1. This whole segment is in the first quadrant.

```typescript
quadrantSegment(new Coord(1, 2), new Coord(3, 4)); // => false
```

2. This segment intersects the Y axis, therefore being in two quadrants: I and II.

```typescript
quadrantSegment(new Coord(9, 3), new Coord(-1, 6)); // => true
```

3. This segment is completely in the second quadrant.

```typescript
quadrantSegment(new Coord(-1, 6), new Coord(-9, 1)); // => false
```

# Predefined

There is a class named `coord`/`Coord` (see in code). It has the following members:

- `(constructor)`: Constructs the coordinate
  - `x` (number): The X coordinate
  - `y` (number): The Y coordinate
- `x` (number): The X coordinate
- `y` (number): The Y coordinate
- `equal` (bool): Compares two coordinates if they're the same
  - `c` (coord): The coordinate to compare with
- `toString` (string): Turns coordinate into string

# Task Series

1. [Quadrants](https://www.codewars.com/kata/643af0fa9fa6c406b47c5399)
2. Quadrants 2: Segments (this kata)

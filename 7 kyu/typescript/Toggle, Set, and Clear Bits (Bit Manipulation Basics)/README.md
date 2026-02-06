[Codewars Kata Link](https://www.codewars.com/kata/696eacb39271f8aa43b61841)

## Description

#### Toggle, Set, and Clear Bits

Your task is to implement a collection of utility functions that perform common **bitwise operations** on integers. All bit positions are **zero-based**, meaning position 0 refers to the **least significant bit**.

---

Toggles (flips) the bit at the given position. If the bit is 0, it becomes 1; if it is 1, it becomes 0.

```typescript
toggleBit(5, 1) => 7
```

Sets the bit at the given position to 1, without modifying other bits.

```typescript
setBit(5, 1) => 7
```

Clears (sets to 0) the bit at the given position, leaving all other bits unchanged.

```typescript
clearBit(7, 1) => 5
```

Checks whether the bit at the given position is set to 1. Returns true if it is set, otherwise false.

```typescript
isBitSet(5, 0) => true
```

Sets all bits to 1 wherever the mask has 1s.

```typescript
setMultipleBits(5, 3) => 7
```

Clears all bits wherever the mask has 1s.

```typescript
clearMultipleBits(7, 2) => 5
```

Toggles all bits wherever the mask has 1s.

```typescript
toggleMultipleBits(5, 3) => 6
```

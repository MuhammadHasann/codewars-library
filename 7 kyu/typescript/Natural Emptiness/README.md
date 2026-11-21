[Codewars Kata Link](https://www.codewars.com/kata/64b8c6c09416795eb9fbdcbf)

## Description

# Task

In abstract set theory, a construction due to von Neumann represents the natural numbers by sets, as follows:

- 0 = [ ] is the empty set
- 1 = 0 ∪ [ 0 ] = [ 0 ] = [ [ ] ]
- 2 = 1 ∪ [ 1 ] = [ 0, 1 ] = [ [ ], [ [ ] ] ]
- n = n−1 ∪ [ n−1 ] = ...

Write a function that receives an integer `n` and produces the representing set.

# Examples

```typescript
repSet(0); // => []

repSet(1); // => [[]]

repSet(2); // => [[], [[]]]

repSet(3); // => [[], [[]], [[], [[]]]]
```

# Input Constraints

- 0 <= n <= 15
- Code limit is <= 200 characters for Python and <= 300 characters for TypeScript and JavaScript.

[Codewars Kata Link](https://www.codewars.com/kata/592a6ad46d6c5a62b600003f)

## Description

## Introduction

The GADERYPOLUKI is a simple substitution cypher used in scouting to encrypt messages. The encryption is based on short, easy to remember key. The key is written as paired letters, which are in the cipher simple replacement.

The most frequently used key is "GA-DE-RY-PO-LU-KI".

```typescript
 G => A
 g => a
 a => g
 A => G
 D => E
  etc.
```

The letters, which are not on the list of substitutes, stays in the encrypted text without changes.

## Task

Your task is to help scouts to encrypt and decrypt thier messages. Write the `Encode` and `Decode` functions.

## Input/Output

The input string consists of lowercase and uperrcase characters and white . The substitution has to be case-sensitive.

## Example

```typescript
Encode("ABCD"); // => GBCE
Encode("Ala has a cat"); // => Gug hgs g cgt
Encode("gaderypoluki"); // => agedyropulik
Decode("Gug hgs g cgt"); // => Ala has a cat
Decode("agedyropulik"); // => gaderypoluki
Decode("GBCE"); // => ABCD
```

## GADERYPOLUKI collection

[GADERYPOLUKI cypher vol 1](https://www.codewars.com/kata/592a6ad46d6c5a62b600003f)

---

[GADERYPOLUKI cypher vol 2](https://www.codewars.com/kata/592b7b16281da94068000107)

---

[GADERYPOLUKI cypher vol 3 - Missing Key](https://www.codewars.com/kata/592bdf59912f2209710000e9)

---

[GADERYPOLUKI cypher vol 4 - Missing key madness](https://www.codewars.com/kata/592ceef6af58a64c7f00003c)

---

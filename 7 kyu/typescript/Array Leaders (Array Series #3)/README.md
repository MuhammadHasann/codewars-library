[Codewars Kata Link](https://www.codewars.com/kata/5a651865fd56cb55760000e0)

## Description

## Introduction and Warm-up (Highly recommended)

[Playing With Lists/Arrays Series](https://www.codewars.com/collections/playing-with-lists-slash-arrays)

---

## Definition

An _**element is leader** if it is greater than The Sum all the elements to its right side._

---

## Task

_**Given**_ an _array/list [] of integers , **Find** all the **LEADERS** in the array._

---

## Notes

- _**Array/list** size is at least 3 ._

- _**Array/list's numbers**_ Will be _**mixture of positives , negatives and zeros**_

- _**Repetition**_ of numbers in _the array/list could occur._

- _**Returned Array/list** should store the leading numbers **in the same order** in the original array/list ._

---

## Input >> Output Examples

```typescript
arrayLeaders ({1, 2, 3, 4, 0}) ==> return {4}
```

_**Explanation:**_

- _`4` is greater than the sum all the elements to its right side_

- _**Note : The last element** `0` is equal to right sum of its elements (abstract zero)._

---

```typescript
arrayLeaders ({16, 17, 4, 3, 5, 2}) ==> return {17, 5, 2}
```

_**Explanation:**_

- _`17` is greater than the sum all the elements to its right side_

- _`5` is greater than the sum all the elements to its right side_

- _**Note : The last element** `2` is greater than the sum of its right elements (abstract zero)._

---

```typescript
arrayLeaders ({5, 2, -1}) ==> return {5, 2}
```

_**Explanation:**_

- _`5` is greater than the sum all the elements to its right side_

- _`2` is greater than the sum all the elements to its right side_

- _**Note : The last element** `-1` is less than the sum of its right elements (abstract zero)._

---

```typescript
arrayLeaders ({0, -1, -29, 3, 2}) ==> return {0, -1, 3, 2}
```

_**Explanation:**_

- _`0` is greater than the sum all the elements to its right side_

- _`-1` is greater than the sum all the elements to its right side_

- _`3` is greater than the sum all the elements to its right side_

- _**Note : The last element** `2` is greater than the sum of its right elements (abstract zero)._

---

[Playing with Numbers Series](https://www.codewars.com/collections/playing-with-numbers)
[Playing With Lists/Arrays Series](https://www.codewars.com/collections/playing-with-lists-slash-arrays)
[For More Enjoyable Katas](https://www.codewars.com/users/MrZizoScream/authored)

---

**ALL translations are welcomed**
**Enjoy Learning !!**
**Zizou**

[Codewars Kata Link](https://www.codewars.com/kata/5a91a7c5fd8c061367000002)

## Description

## Task

_**Given** an array of N integers, you have to find **how many times** you have to **add up the smallest numbers** in the array until **their Sum** becomes greater or equal to **K**._

---

## Notes:

- _**List size** is at least 3._

- _**All numbers** will be **positive**._

- _**Numbers** could occur more than once, **(Duplications may exist)**._

- _Threshold **K** will always be reachable._

---

## Input >> Output Examples

```typescript
minimumSteps({1, 10, 12, 9, 2, 3}, 6)  ==>  return (2)
```

_**Explanation:**_

- We _add two smallest elements **(1 + 2)**, their sum is 3._

- _**Then**_ we _**add the next smallest number to it (3 + 3)**, so the sum becomes 6._

- _**Now**_ the result is greater or equal to _**6**, Hence the output is (2) i.e (2) operations are required to do this._

---

```typescript
minimumSteps({8 , 9, 4, 2}, 23)  ==> return (3)
```

_**Explanation:**_

- We _add two smallest elements (4 + 2), their sum is 6._

- _**Then**_ we _**add the next smallest number to it (6 + 8)**, so the sum becomes 14._

- _**Now**_ we _**add the next smallest number (14 + 9)** so the sum becomes 23._

- _**Now**_ the result is greater or equal to _**23**, Hence the output is (3) i.e (3) operations are required to do this._

---

```typescript
minimumSteps({19,98,69,28,75,45,17,98,67}, 464)  ==>  return (8)
```

_**Explanation:**_

- We _add two smallest elements **(19 + 17)**, their sum is 36._

- _**Then**_ we _**add the next smallest number to it (36 + 28)**, so the sum becomes 64._

- We need to _**keep doing this** until **the sum** becomes greater or equal to **K** (464 in this case),_ which will require _**8**_ Steps.\_

---

## Expected Time Complexity `O(n Log n)`

---

[Playing with Numbers Series](https://www.codewars.com/collections/playing-with-numbers)
[Playing With Lists/Arrays Series](https://www.codewars.com/collections/playing-with-lists-slash-arrays)
[For More Enjoyable Katas](https://www.codewars.com/users/MrZizoScream/authored)

---

**ALL translations are welcomed**
**Enjoy Learning !!**
**Zizou**

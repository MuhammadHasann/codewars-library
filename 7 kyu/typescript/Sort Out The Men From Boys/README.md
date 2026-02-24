[Codewars Kata Link](https://www.codewars.com/kata/5af15a37de4c7f223e00012d)

## Description

#### Scenario

_Now that the competition gets tough it will **Sort out the men from the boys**._

_**Men** are the **Even numbers** and **Boys** are the **odd**_

---

#### Task

\*.**Given** an array/list [] of n integers , **Separate** The even numbers from the odds , or **Separate the men from the boys\***

---

#### Notes

- \*.**Return** an array/list where **Even numbers come first then odds\***

- _Since, **Men are stronger than Boys**, Then **Even numbers** in **ascending order** While **odds in descending**._

- _**Array/list** size is at least **4**._

- _**Array/list** numbers could be a mixture of positives , negatives._

- _**Have no fear**, It is guaranteed that no Zeroes will exists._

- _**Repetition** of numbers in the array/list could occur , So **(duplications are not included when separating)**._

---

#### Input >> Output Examples:

```typescript
menFromBoys ({7, 3 , 14 , 17}) ==> return ({14, 17, 7, 3})
```

_Explanation:_

_**Since**, `{ 14 }` is the **even number** here, So it **came first**, **then** the odds in descending order `{17 , 7 , 3}`._

---

```typescript
menFromBoys ({-94, -99 , -100 , -99 , -96 , -99 }) ==> return ({-100 , -96 , -94 , -99})
```

_Explanation:_

- _**Since**, `{ -100, -96 , -94 }` is the **even numbers** here, So it **came first** in *ascending order*, **then** the odds in descending order `{ -99 }`_

- _**Since**, **(Duplications are not included when separating)**, then you can see **only one (-99)** was appeared in the final array/list._

---

```typescript
menFromBoys ({49 , 818 , -282 , 900 , 928 , 281 , -282 , -1 }) ==> return ({-282 , 818 , 900 , 928 , 281 , 49 , -1})
```

_Explanation:_

- _**Since**, `{-282 , 818 , 900 , 928 }` is the **even numbers** here, So it **came first** in ascending order, **then** the odds in descending order `{ 281 , 49 , -1 }`_

- _**Since**, **(Duplications are not included when separating)**, then you can see **only one (-282)** was appeared in the final array/list._

---

[Playing with Numbers Series](https://www.codewars.com/collections/playing-with-numbers)
[Playing With Lists/Arrays Series](https://www.codewars.com/collections/playing-with-lists-slash-arrays)
[Bizarre Sorting-katas](https://www.codewars.com/collections/bizarre-sorting-katas)
[For More Enjoyable Katas](https://www.codewars.com/users/MrZizoScream/authored)

---

**ALL translations are welcomed**
**Enjoy Learning !!**
**Zizou**

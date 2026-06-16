[Codewars Kata Link](https://www.codewars.com/kata/5bd776533a7e2720c40000e5)

## Description

### Scenario

_the rhythm of beautiful musical notes is drawing a Pendulum_

_**Beautiful musical notes** are the **Numbers**_

### Task

_**Given** an array/list [] of n integers , **Arrange** them in a way similar to the to-and-fro movement of a Pendulum_

- _**The Smallest element** of the list of integers , must come in center position of array/list._
  - _**The Higher than smallest** , goes to the right ._

- _**The Next higher** number goes to the left of minimum number and So on , in a to-and-fro manner similar to that of a Pendulum._

![alt](https://i.imgur.com/xWoPbdq.png)

---

### Notes

- _**Array/list** size is at least **3** ._

- _In **Even array size** , The minimum element should be moved to (n-1)/2 index (considering that indexes start from 0)_

- _**Repetition** of numbers in the array/list could occur , So **(duplications are included when Arranging)**._

### Input >> Output Examples:

```typescript
pendulum ([6, 6, 8 ,5 ,10]) ==> [10, 6, 5, 6, 8]
```

_**Explanation:**_

- _**Since** , `5` is the **The Smallest element** of the list of integers , came in The center position of array/list_

- _**The Higher than smallest** is `6` goes to the right of `5` ._

- _**The Next higher** number goes to the left of minimum number and So on ._

- _Remember , **Duplications are included when Arranging** , Don't Delete Them ._

---

```typescript
pendulum ([-9, -2, -10, -6]) ==> [-6, -10, -9, -2]
```

_**Explanation:**_

- _**Since** , `-10` is the **The Smallest element** of the list of integers , came in The center position of array/list_

- _**The Higher than smallest** is `-9` goes to the right of it ._

- _**The Next higher** number goes to the left of `-10` , and So on ._

- _Remeber , In **Even array size** , The minimum element moved to (n-1)/2 index (considering that indexes start from 0) ._

---

```typescript
pendulum ([11, -16, -18, 13, -11, -12, 3, 18]) ==> [13, 3, -12, -18, -16, -11, 11, 18]
```

_**Explanation:**_

- _**Since** , `-18` is the **The Smallest element** of the list of integers , came in The center position of array/list_

- _**The Higher than smallest** is `-16` goes to the right of it ._

- _**The Next higher** number goes to the left of `-18` , and So on ._

- _Remember , In **Even array size** , The minimum element moved to (n-1)/2 index (considering that indexes start from 0) ._

### Tune Your Code , There are 200 Assertions , 60.000 element For Each .

---

[Playing with Numbers Series](https://www.codewars.com/collections/playing-with-numbers)
[Playing With Lists/Arrays Series](https://www.codewars.com/collections/playing-with-lists-slash-arrays)
[Bizarre Sorting-katas](https://www.codewars.com/collections/bizarre-sorting-katas)
[For More Enjoyable Katas](https://www.codewars.com/users/MrZizoScream/authored)

---

**ALL translations are welcomed**
**Enjoy Learning !!**
**Zizou**

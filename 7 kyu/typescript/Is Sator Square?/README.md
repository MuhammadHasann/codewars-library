[Codewars Kata Link](https://www.codewars.com/kata/5cb7baa989b1c50014a53333)

## Description

#### A Discovery

One fine day while Farmer Arepo Tenaciously Labored at Turning the soil, he discovered a field that was scattered with strange stone tablets. Noticing they were carved with letters in a square pattern, he wisely kept them in case some might be special.

#### Your Task

Please help Farmer Arepo by inspecting each tablet to see if it forms a valid [Sator Square](https://en.wikipedia.org/wiki/Sator_Square)!

![sator square](https://i.imgur.com/DjVOjV4.jpeg)

#### The Square

is a two-dimentional palindrome, made from words of equal length that can be read in these four ways:

```typescript
    1)    left-to-right    (across)
    2)    top-to-bottom    (down)
    3)    bottom-to-top    (up)
    4)    right-to-left    (reverse)
```

#### An Example

Considering this square:

```typescript
    B A T S
    A B U T
    T U B A
    S T A B
```

Here are the four ways a word (in this case "TUBA") can be read:

```typescript
                         down
                          ↓
           B A T S    B A T S    B A T S    B A T S
           A B U T    A B U T    A B U T    A B U T ← reverse
  across → T U B A    T U B A    T U B A    T U B A
           S T A B    S T A B    S T A B    S T A B
                                   ↑
                                   up
```

IMPORTANT:

- In a `true` Sator Square, ALL of its words can be read in ALL four of these ways.
- If there is any deviation, it would be `false` to consider it a Sator Square.

#### Some Details

- tablet (square) dimensions range from `2x2` to `33x33` inclusive
- all characters used will be upper-case alphabet letters
- there is no need to validate any input

#### Input

- an N x N (square) two-dimentional matrix of uppercase letters

#### Output

- boolean `true` or `false` whether or not the tablet is a Sator Square

#### Enjoy!

...and please consider one of the following kata to solve next:

Is Sator Square?

- [Playing With Toy Blocks ~ Can you build a 4x4 square?](https://www.codewars.com/kata/5cb7baa989b1c50014a53333)
- [Four Letter Words ~ Mutations](https://www.codewars.com/kata/5cab471da732b30018968071)
- [Crossword Puzzle! (2x2)](https://www.codewars.com/kata/5cb5eb1f03c3ff4778402099)
- [Interlocking Binary Pairs](https://www.codewars.com/kata/5c658c2dd1574532507da30b)
- [Setting Places for the Dead](http://codewars.com/kata/628e3ee2e1daf90030239e8a)
- [Four Letter Words ~ Anagrams](https://www.codewars.com/kata/6646c0c08b97085ca216d346)
- [Shuffle an Integer](https://www.codewars.com/kata/6467a353f81b1f0031004eb8)

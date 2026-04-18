[Codewars Kata Link](https://www.codewars.com/kata/567d71b93f8a50f461000019)

## Description

In genetic algorithms, crossover is a genetic operator used to vary the programming of chromosomes from one generation to the next.

The one-point crossover consists in swapping one's cromosome part with another in a specific given point. The image bellow shows the crossover being applied on chromosomes `1011011001111` and `1011100100110` with the cut point (index) `4`:

![gift](http://i.imgur.com/nZ4hgnS.gif)

In this kata you have to implement a function that receives two chromosomes `chromosome1`, `chromosome2` and a zero-based `index` and it has to return an array with the crossover result on both chromosomes `[chromosome1, chromosome2]`.

### Example:

```typescript
chromosome1 = "111000"
chromosome2 = "000110"
index = 3
# should return ["111110", "000000"]
```

### See other katas from this series

- [Genetic Algorithm Series - #1 Generate](https://www.codewars.com/kata/genetic-algorithm-series-number-1-generate)
- [Genetic Algorithm Series - #2 Mutation](https://www.codewars.com/kata/genetic-algorithm-series-number-2-mutation)
- **Genetic Algorithm Series - #3 Crossover**
- [Genetic Algorithm Series - #4 Get population and fitnesses](https://www.codewars.com/kata/genetic-algorithm-series-number-4-get-population-and-fitnesses)
- [Genetic Algorithm Series - #5 Roulette wheel selection](https://www.codewars.com/kata/genetic-algorithm-series-number-5-roulette-wheel-selection)

_This kata is a piece of_

![2 kyu](http://i.imgur.com/CGlQhDW.png)

_[Binary Genetic Algorithm](https://www.codewars.com/kata/526f35b9c103314662000007)_

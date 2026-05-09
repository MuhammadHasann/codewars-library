export function* allRationals(): Generator<[number, number]> {
  const queue: [number, number][] = [[1, 1]];
  let i = 0;

  while (true) {
    const [a, b] = queue[i++];

    yield [a, b];

    queue.push([a, a + b]);
    queue.push([a + b, b]);
  }
}

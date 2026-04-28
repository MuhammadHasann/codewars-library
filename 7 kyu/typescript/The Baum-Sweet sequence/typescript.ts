export function* baumSweet(): Generator<number> {
  let n = 0;

  while (true) {
    const binary = n === 0 ? "" : n.toString(2);
    yield /(^|1)0(00)*(1|$)/.test(binary) ? 0 : 1;
    n++;
  }
}

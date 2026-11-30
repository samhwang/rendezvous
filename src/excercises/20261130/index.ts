export function simplifyRoute(_input: string[]): string[] {
  return [];
}

if (import.meta.vitest) {
  const { describe, expect, it } = import.meta.vitest;

  describe('simplify route', () => {
    it.each<[string[], string[]]>([
      [['N', 'E', 'W', 'S', 'W'], ['W']],
      [
        ['N', 'N', 'S', 'E', 'W', 'W'],
        ['N', 'W'],
      ],
      [['N', 'E', 'W', 'S'], []],
      [
        ['N', 'E', 'S', 'W'],
        ['N', 'E', 'S', 'W'],
      ],
    ])('Should solve the problem correctly', (input, output) => {
      expect(simplifyRoute(input)).toEqual(output);
    });
  });
}

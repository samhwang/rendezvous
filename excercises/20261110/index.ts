function comebackRound(input: number[][]): number {
  if (input.length === 0) {
    return -1;
  }

  let comebackRoundIndex = -1;
  let currentWinner = -1;

  const scores = Array.from({ length: input[0].length }).map(() => 0);
  input.forEach((game, roundIndex) => {
    game.forEach((score, scoreIndex) => {
      scores[scoreIndex] += score;
    });

    const highestScore = Math.max(...scores);
    const numWinners = scores.reduce((accum, s) => (s === highestScore ? accum + 1 : accum), 0);
    // Reset when there's a tie
    if (numWinners > 1) {
      currentWinner = -1;
      comebackRoundIndex = -1;
      return;
    }

    const winnerIndex = scores.findIndex((s) => s === highestScore);
    if (winnerIndex !== currentWinner) {
      currentWinner = winnerIndex;
      comebackRoundIndex = roundIndex + 1;
    }
  });

  return comebackRoundIndex;
}

if (import.meta.vitest) {
  const { describe, expect, it } = import.meta.vitest;

  describe('comeback round', () => {
    it.each<[number[][], number]>([
      [
        [
          [5, 3, 2],
          [0, 5, 2],
          [4, 2, 2],
          [1, 3, 0],
        ],
        2,
      ],
      [
        [
          [4, 2],
          [1, 3],
          [2, 1],
        ],
        3,
      ],
      [
        [
          [4, 2],
          [1, 3],
        ],
        -1,
      ],
      [[], -1],
    ])('Should solve the problem correctly', (input, output) => {
      expect(comebackRound(input)).toEqual(output);
    });
  });
}

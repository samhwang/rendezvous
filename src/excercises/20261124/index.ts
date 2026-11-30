function buildNoSeatGraph(guests: string[], noSeatTogetherPairs: [string, string][]): Map<string, Set<string>> {
  const noSeatGraph = new Map<string, Set<string>>();

  // Build edges
  for (let guest of guests) {
    noSeatGraph.set(guest, new Set<string>());
  }

  // Build vertexes
  for (let [guestA, guestB] of noSeatTogetherPairs) {
    const currentSetA = noSeatGraph.get(guestA)!;
    currentSetA.add(guestB);
    noSeatGraph.set(guestA, currentSetA);

    const currentSetB = noSeatGraph.get(guestB)!;
    currentSetB.add(guestA);
    noSeatGraph.set(guestB, currentSetB);
  }

  return noSeatGraph;
}

export function canSeat(guests: string[], noSeatTogetherPairs: [string, string][]): boolean {
  if (noSeatTogetherPairs.length === 0) {
    return true;
  }

  let success = true;

  const noSeatGraph = buildNoSeatGraph(guests, noSeatTogetherPairs);
  const table1: string[] = [guests[0]];
  const table2: string[] = [];
  for (let guest of guests.slice(1)) {
    if (!success) {
      break;
    }

    let canSeatAtTable1 = true;
    const noSeatSet = noSeatGraph.get(guest)!;
    if (noSeatSet.size === 0) {
      table1.push(guest);
      continue;
    }
    for (let guestTable1 of table1) {
      if (noSeatSet.has(guestTable1)) {
        canSeatAtTable1 = false;
        break;
      }
    }
    if (canSeatAtTable1) {
      table1.push(guest);
      continue;
    }

    let canSeatAtTable2 = true;
    for (let guestTable2 of table2) {
      if (noSeatSet.has(guestTable2)) {
        canSeatAtTable2 = false;
        break;
      }
    }
    if (canSeatAtTable2) {
      table2.push(guest);
      continue;
    }
    if (!canSeatAtTable1 && !canSeatAtTable2) {
      success = false;
    }
  }

  return success;
}

if (import.meta.vitest) {
  const { describe, expect, it } = import.meta.vitest;

  describe('Can seat together', () => {
    it.each<[string[], [string, string][], boolean]>([
      [
        ['Ang', 'Ben', 'Cam'],
        [
          ['Ang', 'Ben'],
          ['Ben', 'Cam'],
        ],
        true,
      ],
      [
        ['Ang', 'Ben', 'Cam', 'Dex'],
        [
          ['Ang', 'Ben'],
          ['Ben', 'Cam'],
        ],
        true,
      ],
      [
        ['Ang', 'Ben', 'Cam'],
        [
          ['Ang', 'Ben'],
          ['Ben', 'Cam'],
          ['Cam', 'Ang'],
        ],
        false,
      ],
      [['Ang', 'Ben', 'Cam'], [], true],
    ])('Should solve the problem correctly', (guests, noSeatTogetherPairs, output) => {
      expect(canSeat(guests, noSeatTogetherPairs)).toEqual(output);
    });
  });
}

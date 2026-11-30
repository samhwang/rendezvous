type Step = 'N' | 'S' | 'W' | 'E';
const CANCELLING_OUT_STEP_MAP: Record<Step, Step> = {
  N: 'S',
  S: 'N',
  E: 'W',
  W: 'E',
};

export function simplifyRoute(steps: Step[]): Step[] {
  const simplifiedSteps: Step[] = [];
  let i = 0;
  while (i < steps.length) {
    const currentStep = steps[i];
    if (i === steps.length - 1) {
      simplifiedSteps.push(steps[i]);
      i += 1;
      continue;
    }

    const nextStep = steps[i + 1];
    const cancellingOutStep = CANCELLING_OUT_STEP_MAP[currentStep];
    if (cancellingOutStep === nextStep) {
      i += 2;
      continue;
    }

    simplifiedSteps.push(currentStep);
    i += 1;
  }

  // If the steps left are either 1 or 0, then it can't be simplified any more.
  // Or, if the number of steps is the exact same as its input, it also can't be
  // simplified anymore.
  if (simplifiedSteps.length <= 1 || simplifiedSteps.length === steps.length) {
    return simplifiedSteps;
  }

  return simplifyRoute(simplifiedSteps);
}

if (import.meta.vitest) {
  const { describe, expect, it } = import.meta.vitest;

  describe('simplify route', () => {
    it.each<[Step[], Step[]]>([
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

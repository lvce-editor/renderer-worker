import type { VisibleE2eTest } from '../VisibleE2eTest/VisibleE2eTest.ts'

export const getVisibleE2eTests = (tests: readonly string[], index: number): readonly VisibleE2eTest[] => {
  const visible: VisibleE2eTest[] = []
  for (let i = 0; i < tests.length; i++) {
    const test = tests[i]
    visible.push({
      name: test,
      isActive: i === index,
    })
  }
  return visible
}

// Source coverage: every topic listed in each source's table of contents, and
// whether the course teaches it. Status values: covered, partial, not-covered,
// needs-review (taught but an open question remains), not-applicable.
import type { CoverageItem } from '../types';

export const COVERAGE: CoverageItem[] = [];

export function addCoverage(items: CoverageItem[]) {
  COVERAGE.push(...items);
}

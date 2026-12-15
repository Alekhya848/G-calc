export const GRADE_ORDER = ['O', 'A+', 'A', 'B+', 'B', 'C', 'F'];

export const GRADING_PRESETS = [
  {
    id: 'standard-10',
    name: 'Standard 10-Point Grading Scale',
    shortName: 'Standard 10-Pt',
    description: 'Default 10-point absolute/relative grade-point mapping.',
    scale: {
      O: 10,
      'A+': 9,
      A: 8,
      'B+': 7,
      B: 6,
      C: 5,
      F: 0,
    },
  },
  {
    id: 'half-step-variant',
    name: 'Half-Step 10-Point Variant',
    shortName: 'Half-Step 10-Pt',
    description: 'Alternate half-step grade-point configuration.',
    scale: {
      O: 10,
      'A+': 9.5,
      A: 9,
      'B+': 8,
      B: 7,
      C: 6,
      F: 0,
    },
  },
  {
    id: 'regulation-alt-variant',
    name: 'Alternate Regulation Variant',
    shortName: 'Regulation Alt',
    description: 'Alternate regulation mapping with 5.5 on C grade.',
    scale: {
      O: 10,
      'A+': 9,
      A: 8,
      'B+': 7,
      B: 6,
      C: 5.5,
      F: 0,
    },
  },
];

export function sanitizeNumber(value, min = 0, max = 100) {
  if (value === '' || value === null || value === undefined) return 0;
  const parsed = Number(value);
  if (!Number.isFinite(parsed) || Number.isNaN(parsed)) return 0;
  return Math.min(max, Math.max(min, parsed));
}

export function getMaxGradePoint(gradeScale) {
  const values = Object.values(gradeScale || {}).map((v) => Number(v) || 0);
  const max = Math.max(...values, 10);
  return max > 0 ? max : 10;
}

export function calculateSGPA(courses, gradeScale) {
  let totalCredits = 0;
  let weightedPoints = 0;
  let countedSubjects = 0;

  courses.forEach((course) => {
    const credits = sanitizeNumber(course.credits, 0, 30);
    const gradePoint = Number(gradeScale?.[course.grade] ?? 0);

    if (credits > 0) {
      totalCredits += credits;
      weightedPoints += credits * gradePoint;
      countedSubjects += 1;
    }
  });

  const sgpa = totalCredits > 0 ? weightedPoints / totalCredits : 0;

  return {
    value: Number(sgpa.toFixed(2)),
    rawValue: sgpa,
    totalCredits: Number(totalCredits.toFixed(2)),
    totalSubjects: courses.length,
    countedSubjects,
    weightedPoints: Number(weightedPoints.toFixed(2)),
  };
}

export function calculateCGPA(semesters, maxPoint = 10) {
  let totalCredits = 0;
  let weightedSgpa = 0;
  let countedSemesters = 0;

  semesters.forEach((sem) => {
    const credits = sanitizeNumber(sem.credits, 0, 100);
    const sgpa = sanitizeNumber(sem.sgpa, 0, maxPoint);

    if (credits > 0) {
      totalCredits += credits;
      weightedSgpa += credits * sgpa;
      countedSemesters += 1;
    }
  });

  const cgpa = totalCredits > 0 ? weightedSgpa / totalCredits : 0;

  return {
    value: Number(cgpa.toFixed(2)),
    rawValue: cgpa,
    totalCredits: Number(totalCredits.toFixed(2)),
    totalSemesters: semesters.length,
    countedSemesters,
  };
}

export function getPerformanceStatus(score, totalCredits, maxPoint = 10) {
  if (!totalCredits || totalCredits <= 0) {
    return {
      label: 'AWAITING CREDITS',
      tier: 'idle',
    };
  }

  const ratio = score / (maxPoint || 10);

  if (ratio >= 0.9) {
    return {
      label: 'OUTSTANDING • TOPPER TIER',
      tier: 'high',
    };
  }
  if (ratio >= 0.8) {
    return {
      label: 'FIRST CLASS WITH DISTINCTION',
      tier: 'high',
    };
  }
  if (ratio >= 0.65) {
    return {
      label: 'FIRST CLASS',
      tier: 'mid',
    };
  }
  if (ratio >= 0.5) {
    return {
      label: 'SECOND CLASS • PASS',
      tier: 'mid',
    };
  }
  return {
    label: 'COMEBACK MODE REQUIRED',
    tier: 'low',
  };
}

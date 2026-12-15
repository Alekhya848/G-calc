import { useState, useEffect, useMemo, useCallback } from 'react';
import {
  GRADING_PRESETS,
  calculateSGPA,
  calculateCGPA,
  getMaxGradePoint,
  getPerformanceStatus,
} from '../utils/gradeCalculations';

const STORAGE_KEYS = {
  COURSES: 'gcalac_courses_v1',
  SEMESTERS: 'gcalac_semesters_v1',
  SCALE_PRESET: 'gcalac_scale_preset_v1',
  CUSTOM_SCALE: 'gcalac_custom_scale_v1',
  HISTORY: 'gcalac_history_v1',
  ACTIVE_TAB: 'gcalac_active_tab_v1',
};

const createInitialCourses = () => [
  { id: 'c-1', credits: '', grade: 'O' },
  { id: 'c-2', credits: '', grade: 'O' },
  { id: 'c-3', credits: '', grade: 'O' },
  { id: 'c-4', credits: '', grade: 'O' },
  { id: 'c-5', credits: '', grade: 'O' },
];

const createInitialSemesters = () => [
  { id: 's-1', sgpa: '', credits: '' },
  { id: 's-2', sgpa: '', credits: '' },
];

function safeReadStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function useGradeCalculator() {
  const [activeTab, setActiveTab] = useState(() =>
    safeReadStorage(STORAGE_KEYS.ACTIVE_TAB, 'SGPA')
  );

  const [courses, setCourses] = useState(() => {
    const saved = safeReadStorage(STORAGE_KEYS.COURSES, null);
    return Array.isArray(saved) && saved.length > 0 ? saved : createInitialCourses();
  });

  const [semesters, setSemesters] = useState(() => {
    const saved = safeReadStorage(STORAGE_KEYS.SEMESTERS, null);
    return Array.isArray(saved) && saved.length > 0 ? saved : createInitialSemesters();
  });

  const [scalePresetId, setScalePresetId] = useState(() =>
    safeReadStorage(STORAGE_KEYS.SCALE_PRESET, GRADING_PRESETS[0].id)
  );

  const [gradeScale, setGradeScale] = useState(() => {
    const savedCustom = safeReadStorage(STORAGE_KEYS.CUSTOM_SCALE, null);
    if (savedCustom && typeof savedCustom === 'object') {
      return savedCustom;
    }
    return { ...GRADING_PRESETS[0].scale };
  });

  const [history, setHistory] = useState(() =>
    safeReadStorage(STORAGE_KEYS.HISTORY, [])
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ACTIVE_TAB, JSON.stringify(activeTab));
    } catch {}
  }, [activeTab]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.COURSES, JSON.stringify(courses));
    } catch {}
  }, [courses]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.SEMESTERS, JSON.stringify(semesters));
    } catch {}
  }, [semesters]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.SCALE_PRESET, JSON.stringify(scalePresetId));
    } catch {}
  }, [scalePresetId]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CUSTOM_SCALE, JSON.stringify(gradeScale));
    } catch {}
  }, [gradeScale]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(history));
    } catch {}
  }, [history]);

  const maxGradePoint = useMemo(() => getMaxGradePoint(gradeScale), [gradeScale]);

  const sgpaResult = useMemo(
    () => calculateSGPA(courses, gradeScale),
    [courses, gradeScale]
  );

  const cgpaResult = useMemo(
    () => calculateCGPA(semesters, maxGradePoint),
    [semesters, maxGradePoint]
  );

  const activeResult = activeTab === 'SGPA' ? sgpaResult : cgpaResult;

  const performanceStatus = useMemo(
    () =>
      getPerformanceStatus(
        activeResult.value,
        activeResult.totalCredits,
        maxGradePoint
      ),
    [activeResult.value, activeResult.totalCredits, maxGradePoint]
  );

  const selectedScaleLabel = useMemo(() => {
    if (scalePresetId === 'custom') return 'Custom Grading Scale';
    const found = GRADING_PRESETS.find((p) => p.id === scalePresetId);
    return found ? found.shortName : 'Custom Grading Scale';
  }, [scalePresetId]);

  // Course actions
  const addCourse = useCallback(() => {
    setCourses((prev) => [
      ...prev,
      { id: `c-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, credits: '', grade: 'O' },
    ]);
  }, []);

  const updateCourse = useCallback((id, field, value) => {
    setCourses((prev) =>
      prev.map((course) => (course.id === id ? { ...course, [field]: value } : course))
    );
  }, []);

  const removeCourse = useCallback((id) => {
    setCourses((prev) => prev.filter((course) => course.id !== id));
  }, []);

  // Semester actions
  const addSemester = useCallback(() => {
    setSemesters((prev) => [
      ...prev,
      { id: `s-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, sgpa: '', credits: '' },
    ]);
  }, []);

  const updateSemester = useCallback((id, field, value) => {
    setSemesters((prev) =>
      prev.map((sem) => (sem.id === id ? { ...sem, [field]: value } : sem))
    );
  }, []);

  const removeSemester = useCallback((id) => {
    setSemesters((prev) => prev.filter((sem) => sem.id !== id));
  }, []);

  // Scale actions
  const applyPresetScale = useCallback((presetId) => {
    const preset = GRADING_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setScalePresetId(preset.id);
    setGradeScale({ ...preset.scale });
  }, []);

  const updateGradePoint = useCallback((gradeKey, points) => {
    setScalePresetId('custom');
    setGradeScale((prev) => ({
      ...prev,
      [gradeKey]: points,
    }));
  }, []);

  // Reset active calculator
  const resetActiveCalculator = useCallback(() => {
    if (activeTab === 'SGPA') {
      setCourses(createInitialCourses());
    } else {
      setSemesters(createInitialSemesters());
    }
  }, [activeTab]);

  // History actions
  const saveToHistory = useCallback(
    (themeName) => {
      if (activeResult.totalCredits <= 0) return null;
      const entry = {
        id: `hist-${Date.now()}`,
        mode: activeTab,
        score: activeResult.value,
        totalCredits: activeResult.totalCredits,
        count:
          activeTab === 'SGPA' ? sgpaResult.totalSubjects : cgpaResult.totalSemesters,
        scaleLabel: selectedScaleLabel,
        themeName,
        createdAt: new Date().toISOString(),
        snapshot:
          activeTab === 'SGPA'
            ? { courses, gradeScale, scalePresetId }
            : { semesters },
      };
      setHistory((prev) => [entry, ...prev].slice(0, 20));
      return entry;
    },
    [
      activeResult,
      activeTab,
      sgpaResult.totalSubjects,
      cgpaResult.totalSemesters,
      selectedScaleLabel,
      courses,
      gradeScale,
      scalePresetId,
      semesters,
    ]
  );

  const loadHistoryEntry = useCallback((entry) => {
    if (!entry) return;
    setActiveTab(entry.mode);
    if (entry.mode === 'SGPA' && entry.snapshot?.courses) {
      setCourses(entry.snapshot.courses);
      if (entry.snapshot.gradeScale) setGradeScale(entry.snapshot.gradeScale);
      if (entry.snapshot.scalePresetId) setScalePresetId(entry.snapshot.scalePresetId);
    } else if (entry.mode === 'CGPA' && entry.snapshot?.semesters) {
      setSemesters(entry.snapshot.semesters);
    }
  }, []);

  const deleteHistoryEntry = useCallback((id) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
  }, []);

  return {
    activeTab,
    setActiveTab,
    courses,
    addCourse,
    updateCourse,
    removeCourse,
    semesters,
    addSemester,
    updateSemester,
    removeSemester,
    gradeScale,
    scalePresetId,
    selectedScaleLabel,
    maxGradePoint,
    applyPresetScale,
    updateGradePoint,
    sgpaResult,
    cgpaResult,
    activeResult,
    performanceStatus,
    resetActiveCalculator,
    history,
    saveToHistory,
    loadHistoryEntry,
    deleteHistoryEntry,
    clearHistory,
  };
}

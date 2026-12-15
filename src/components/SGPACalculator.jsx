import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2 } from 'lucide-react';
import { GRADE_ORDER } from '../utils/gradeCalculations';

export default function SGPACalculator({
  courses,
  gradeScale,
  onAddCourse,
  onUpdateCourse,
  onRemoveCourse,
  theme,
}) {
  const handleCreditsChange = (id, raw) => {
    if (raw === '') {
      onUpdateCourse(id, 'credits', '');
      return;
    }
    const parsed = Number(raw);
    if (Number.isNaN(parsed) || parsed < 0) return;
    if (parsed > 30) {
      onUpdateCourse(id, 'credits', '30');
      return;
    }
    onUpdateCourse(id, 'credits', raw);
  };

  return (
    <div className="calc-section">
      {/* Table Headers matching GradeX minimalist structure */}
      <div className="calc-table-head calc-table-head--sgpa" style={{ color: theme.colors.mutedText }}>
        <span>S.No</span>
        <span>Credits</span>
        <span>Grade</span>
        <span className="sr-only">Action</span>
      </div>

      <div className="calc-rows">
        <AnimatePresence initial={false}>
          {courses.map((course, index) => (
            <motion.div
              key={course.id}
              layout
              initial={{ opacity: 0, y: 8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: -16, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className="calc-row calc-row--sgpa"
              style={{
                background: theme.colors.inputBg,
                borderColor: theme.colors.inputBorder,
              }}
            >
              <span
                className="calc-row__sno"
                style={{ color: theme.colors.secondary }}
              >
                {index + 1}.
              </span>

              <input
                type="number"
                inputMode="decimal"
                min="0"
                max="30"
                step="0.5"
                placeholder="0"
                aria-label={`Course ${index + 1} credits`}
                value={course.credits}
                onChange={(e) => handleCreditsChange(course.id, e.target.value)}
                className="calc-input"
                style={{
                  color: theme.colors.text,
                  borderColor: theme.colors.inputBorder,
                }}
              />

              <select
                aria-label={`Course ${index + 1} grade`}
                value={course.grade}
                onChange={(e) => onUpdateCourse(course.id, 'grade', e.target.value)}
                className="calc-select"
                style={{
                  color: theme.colors.text,
                  borderColor: theme.colors.inputBorder,
                }}
              >
                {GRADE_ORDER.map((gradeKey) => (
                  <option key={gradeKey} value={gradeKey}>
                    {gradeKey} ({gradeScale[gradeKey] ?? 0})
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() => onRemoveCourse(course.id)}
                className="calc-remove-btn"
                aria-label={`Remove course ${index + 1}`}
                title="Remove course"
              >
                <Trash2 size={15} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>

        {courses.length === 0 && (
          <div className="calc-empty" style={{ color: theme.colors.mutedText }}>
            No courses added yet. Tap <strong>+ ADD COURSE</strong> below!
          </div>
        )}
      </div>

      <motion.button
        type="button"
        onClick={onAddCourse}
        whileTap={{ scale: 0.97 }}
        whileHover={{ scale: 1.015 }}
        className="calc-add-btn"
        style={{
          background: theme.colors.buttonGradient,
          color: theme.colors.buttonText,
          boxShadow: `0 6px 22px ${theme.colors.resultGlow}`,
        }}
      >
        <Plus size={17} strokeWidth={2.6} />
        <span>+ ADD COURSE</span>
      </motion.button>
    </div>
  );
}

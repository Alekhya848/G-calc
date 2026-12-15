import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2 } from 'lucide-react';

export default function CGPACalculator({
  semesters,
  maxGradePoint,
  onAddSemester,
  onUpdateSemester,
  onRemoveSemester,
  theme,
}) {
  const handleSgpaChange = (id, raw) => {
    if (raw === '') {
      onUpdateSemester(id, 'sgpa', '');
      return;
    }
    const parsed = Number(raw);
    if (Number.isNaN(parsed) || parsed < 0) return;
    if (parsed > maxGradePoint) {
      onUpdateSemester(id, 'sgpa', String(maxGradePoint));
      return;
    }
    onUpdateSemester(id, 'sgpa', raw);
  };

  const handleCreditsChange = (id, raw) => {
    if (raw === '') {
      onUpdateSemester(id, 'credits', '');
      return;
    }
    const parsed = Number(raw);
    if (Number.isNaN(parsed) || parsed < 0) return;
    if (parsed > 100) {
      onUpdateSemester(id, 'credits', '100');
      return;
    }
    onUpdateSemester(id, 'credits', raw);
  };

  return (
    <div className="calc-section">
      <div className="calc-table-head calc-table-head--cgpa" style={{ color: theme.colors.mutedText }}>
        <span>Sem</span>
        <span>SGPA</span>
        <span>Credits</span>
        <span className="sr-only">Action</span>
      </div>

      <div className="calc-rows">
        <AnimatePresence initial={false}>
          {semesters.map((sem, index) => (
            <motion.div
              key={sem.id}
              layout
              initial={{ opacity: 0, y: 8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: -16, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className="calc-row calc-row--cgpa"
              style={{
                background: theme.colors.inputBg,
                borderColor: theme.colors.inputBorder,
              }}
            >
              <span
                className="calc-row__sno"
                style={{ color: theme.colors.secondary }}
              >
                Sem {index + 1}
              </span>

              <input
                type="number"
                inputMode="decimal"
                min="0"
                max={maxGradePoint}
                step="0.01"
                placeholder="0.00"
                aria-label={`Semester ${index + 1} SGPA`}
                value={sem.sgpa}
                onChange={(e) => handleSgpaChange(sem.id, e.target.value)}
                className="calc-input"
                style={{
                  color: theme.colors.text,
                  borderColor: theme.colors.inputBorder,
                }}
              />

              <input
                type="number"
                inputMode="decimal"
                min="0"
                max="100"
                step="0.5"
                placeholder="0"
                aria-label={`Semester ${index + 1} total credits`}
                value={sem.credits}
                onChange={(e) => handleCreditsChange(sem.id, e.target.value)}
                className="calc-input"
                style={{
                  color: theme.colors.text,
                  borderColor: theme.colors.inputBorder,
                }}
              />

              <button
                type="button"
                onClick={() => onRemoveSemester(sem.id)}
                className="calc-remove-btn"
                aria-label={`Remove semester ${index + 1}`}
                title="Remove semester"
              >
                <Trash2 size={15} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>

        {semesters.length === 0 && (
          <div className="calc-empty" style={{ color: theme.colors.mutedText }}>
            No semesters added yet. Tap <strong>+ ADD SEMESTER</strong> below!
          </div>
        )}
      </div>

      <motion.button
        type="button"
        onClick={onAddSemester}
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
        <span>+ ADD SEMESTER</span>
      </motion.button>
    </div>
  );
}

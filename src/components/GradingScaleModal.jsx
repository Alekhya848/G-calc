import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, Sliders } from 'lucide-react';
import { GRADE_ORDER, GRADING_PRESETS } from '../utils/gradeCalculations';

export default function GradingScaleModal({
  isOpen,
  onClose,
  gradeScale,
  scalePresetId,
  onApplyPreset,
  onUpdateGradePoint,
  theme,
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="modal-card"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              background: 'rgba(13, 14, 20, 0.94)',
              borderColor: theme.colors.panelBorder,
              color: theme.colors.text,
              boxShadow: `0 20px 60px rgba(0, 0, 0, 0.75), 0 0 32px ${theme.colors.resultGlow}`,
            }}
          >
            <div className="modal-card__head">
              <div className="modal-card__title-wrap">
                <Sliders size={18} style={{ color: theme.colors.primary }} />
                <h3>GRADING SYSTEM</h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="modal-close-btn"
                aria-label="Close grading scale settings"
              >
                <X size={18} />
              </button>
            </div>

            <p className="modal-card__desc" style={{ color: theme.colors.mutedText }}>
              Select your campus / academic regulation preset, or customize any
              grade point value directly below.
            </p>

            {/* Presets */}
            <div className="scale-presets">
              {GRADING_PRESETS.map((preset) => {
                const active = scalePresetId === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => onApplyPreset(preset.id)}
                    className={`scale-preset-btn ${active ? 'is-active' : ''}`}
                    style={{
                      borderColor: active
                        ? theme.colors.primary
                        : 'rgba(255, 255, 255, 0.14)',
                      background: active
                        ? 'rgba(255, 255, 255, 0.08)'
                        : 'rgba(255, 255, 255, 0.03)',
                    }}
                  >
                    <div className="scale-preset-btn__top">
                      <strong>{preset.name}</strong>
                      {active && (
                        <Check size={15} style={{ color: theme.colors.primary }} />
                      )}
                    </div>
                    <span style={{ color: theme.colors.mutedText }}>
                      {preset.description}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Editable grade points */}
            <div className="scale-grid-title" style={{ color: theme.colors.secondary }}>
              Editable Grade-Point Mapping {scalePresetId === 'custom' ? '(Custom)' : ''}
            </div>

            <div className="scale-grid">
              {GRADE_ORDER.map((gradeKey) => (
                <label
                  key={gradeKey}
                  className="scale-cell"
                  style={{
                    background: theme.colors.inputBg,
                    borderColor: theme.colors.inputBorder,
                  }}
                >
                  <span
                    className="scale-cell__grade"
                    style={{ color: theme.colors.secondary }}
                  >
                    {gradeKey}
                  </span>
                  <input
                    type="number"
                    min="0"
                    max="10"
                    step="0.5"
                    value={gradeScale[gradeKey] ?? 0}
                    onChange={(e) => {
                      const val = e.target.value === '' ? 0 : Math.max(0, Math.min(10, Number(e.target.value)));
                      onUpdateGradePoint(gradeKey, Number.isNaN(val) ? 0 : val);
                    }}
                    className="scale-cell__input"
                    style={{ color: theme.colors.text }}
                  />
                </label>
              ))}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="calc-add-btn"
              style={{
                marginTop: '18px',
                background: theme.colors.buttonGradient,
                color: theme.colors.buttonText,
              }}
            >
              DONE
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

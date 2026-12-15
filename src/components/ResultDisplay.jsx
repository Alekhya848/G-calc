import React from 'react';
import { motion } from 'framer-motion';

export default function ResultDisplay({
  mode,
  result,
  maxGradePoint,
  performanceStatus,
  theme,
}) {
  const score = result.value;
  const progress =
    result.totalCredits > 0 ? Math.min(1, Math.max(0, score / (maxGradePoint || 10))) : 0;

  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - progress);

  const countLabel = mode === 'SGPA' ? 'Subjects' : 'Semesters';
  const countValue = mode === 'SGPA' ? result.totalSubjects : result.totalSemesters;

  const motivationText =
    theme.motivation?.[performanceStatus.tier] || theme.motivation?.idle;

  return (
    <div className="result-display">
      <div className="result-display__main">
        {/* Glowing Circular Score Ring */}
        <div
          className="result-ring"
          style={{
            filter: `drop-shadow(0 0 18px ${theme.colors.resultGlow})`,
          }}
        >
          <svg className="result-ring__svg" viewBox="0 0 124 124">
            <circle
              className="result-ring__track"
              cx="62"
              cy="62"
              r={radius}
              strokeWidth="8"
            />
            <motion.circle
              className="result-ring__progress"
              cx="62"
              cy="62"
              r={radius}
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={circumference}
              animate={{ strokeDashoffset }}
              transition={{ type: 'spring', stiffness: 120, damping: 20 }}
              style={{
                stroke: theme.colors.resultAccent,
              }}
            />
          </svg>
          <div className="result-ring__center">
            <motion.span
              key={`${mode}-${score.toFixed(2)}`}
              initial={{ scale: 0.9, opacity: 0.7 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.22 }}
              className="result-ring__value"
              style={{ color: theme.colors.text }}
            >
              {result.totalCredits > 0 ? score.toFixed(2) : '0.00'}
            </motion.span>
            <span
              className="result-ring__label"
              style={{ color: theme.colors.resultAccent }}
            >
              {mode}
            </span>
          </div>
        </div>

        {/* Metrics & Status */}
        <div className="result-display__stats">
          <div
            className="result-status-pill"
            style={{
              borderColor: theme.colors.panelBorder,
              color: theme.colors.secondary,
              background: 'rgba(0, 0, 0, 0.35)',
            }}
          >
            {performanceStatus.label}
          </div>

          <div className="result-metrics-grid">
            <div className="result-metric">
              <span className="result-metric__label" style={{ color: theme.colors.mutedText }}>
                Total Credits
              </span>
              <strong className="result-metric__val" style={{ color: theme.colors.text }}>
                {result.totalCredits}
              </strong>
            </div>

            <div className="result-metric">
              <span className="result-metric__label" style={{ color: theme.colors.mutedText }}>
                {countLabel}
              </span>
              <strong className="result-metric__val" style={{ color: theme.colors.text }}>
                {countValue}
              </strong>
            </div>
          </div>

          {/* Character Motivational Quote */}
          <motion.p
            key={`${theme.id}-${performanceStatus.tier}`}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="result-motivation"
            style={{
              color: theme.colors.secondary,
              borderLeftColor: theme.colors.primary,
            }}
          >
            {motivationText}
          </motion.p>
        </div>
      </div>
    </div>
  );
}

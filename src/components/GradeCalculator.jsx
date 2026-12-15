import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookmarkPlus,
  History,
  RotateCcw,
  Download,
  Printer,
  Sliders,
  SunMoon,
  Check,
} from 'lucide-react';
import ResultDisplay from './ResultDisplay';
import SGPACalculator from './SGPACalculator';
import CGPACalculator from './CGPACalculator';
import { GRADE_ORDER } from '../utils/gradeCalculations';

export default function GradeCalculator({
  theme,
  readabilityMode,
  onCycleReadability,
  calculator,
  onOpenScaleModal,
  onOpenHistoryModal,
}) {
  const [savedToast, setSavedToast] = useState(false);

  const {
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
    selectedScaleLabel,
    maxGradePoint,
    sgpaResult,
    cgpaResult,
    activeResult,
    performanceStatus,
    resetActiveCalculator,
    history,
    saveToHistory,
  } = calculator;

  const handleSave = () => {
    const saved = saveToHistory(theme.name);
    if (saved) {
      setSavedToast(true);
      setTimeout(() => setSavedToast(false), 1800);
    }
  };

  const handleDownload = () => {
    const lines = [
      '==========================================',
      'G-CALC — MULTIVERSE SCORECARD',
      '==========================================',
      `Universe Theme : ${theme.name}`,
      `Mode           : ${activeTab}`,
      `Grading Scale  : ${selectedScaleLabel}`,
      `Result (${activeTab}) : ${activeResult.totalCredits > 0 ? activeResult.value.toFixed(2) : '0.00'}`,
      `Total Credits  : ${activeResult.totalCredits}`,
      `Status         : ${performanceStatus.label}`,
      `Generated On   : ${new Date().toLocaleString()}`,
      '------------------------------------------',
    ];

    if (activeTab === 'SGPA') {
      lines.push('COURSES:');
      courses.forEach((c, idx) => {
        lines.push(
          `  ${idx + 1}. Credits: ${c.credits || 0} | Grade: ${c.grade} (${gradeScale[c.grade] ?? 0} pts)`
        );
      });
    } else {
      lines.push('SEMESTERS:');
      semesters.forEach((s, idx) => {
        lines.push(
          `  Sem ${idx + 1}: SGPA = ${s.sgpa || 0} | Credits = ${s.credits || 0}`
        );
      });
    }

    lines.push('==========================================');

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `G-CALC-${activeTab}-${new Date().toISOString().slice(0, 10)}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  const scaleSummary = GRADE_ORDER.map(
    (g) => `${g}:${gradeScale[g] ?? 0}`
  ).join(' · ');

  const panelOpacityClass =
    readabilityMode === 'high-contrast'
      ? 'calc-panel--high-contrast'
      : readabilityMode === 'cinematic'
      ? 'calc-panel--cinematic'
      : 'calc-panel--balanced';

  const readabilityLabel =
    readabilityMode === 'high-contrast'
      ? 'Contrast+'
      : readabilityMode === 'cinematic'
      ? 'Cinematic'
      : 'Balanced';

  return (
    <motion.section
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`calc-panel ${panelOpacityClass}`}
      style={{
        backgroundColor: theme.colors.panelBg,
        borderColor: theme.colors.panelBorder,
        color: theme.colors.text,
        boxShadow: `0 24px 64px rgba(0, 0, 0, 0.65), 0 0 36px ${theme.colors.resultGlow}`,
      }}
      aria-label="Grade Calculator"
    >
      {/* Top Heading + Mode Tabs */}
      <div className="calc-panel__header">
        <div className="calc-panel__title-block">
          <h2 className="calc-panel__heading" style={{ color: theme.colors.text }}>
            GRADE CALCULATOR
          </h2>
          <span
            className="calc-panel__universe-pill"
            style={{ color: theme.colors.secondary }}
          >
            {theme.name} EDITION
          </span>
        </div>

        {/* SGPA | CGPA Tab Switcher */}
        <div
          className="calc-tabs"
          role="tablist"
          aria-label="Calculator Mode"
          style={{
            borderColor: theme.colors.inputBorder,
            background: 'rgba(0, 0, 0, 0.42)',
          }}
        >
          {['SGPA', 'CGPA'].map((tab) => {
            const isSelected = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab)}
                className={`calc-tab-btn ${isSelected ? 'is-active' : ''}`}
                style={{
                  color: isSelected ? theme.colors.buttonText : theme.colors.mutedText,
                }}
              >
                {isSelected && (
                  <motion.span
                    layoutId="calc-tab-pill"
                    className="calc-tab-btn__bg"
                    style={{ background: theme.colors.buttonGradient }}
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="calc-tab-btn__text">{tab}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Live Circular Result Display */}
      <ResultDisplay
        mode={activeTab}
        result={activeTab === 'SGPA' ? sgpaResult : cgpaResult}
        maxGradePoint={maxGradePoint}
        performanceStatus={performanceStatus}
        theme={theme}
      />

      {/* Selected Grading Scale Indicator & Config Trigger */}
      <button
        type="button"
        onClick={onOpenScaleModal}
        className="scale-banner"
        style={{
          background: 'rgba(0, 0, 0, 0.34)',
          borderColor: theme.colors.inputBorder,
          color: theme.colors.text,
        }}
      >
        <div className="scale-banner__left">
          <Sliders size={14} style={{ color: theme.colors.primary }} />
          <div className="scale-banner__text">
            <strong>{selectedScaleLabel}</strong>
            <span style={{ color: theme.colors.mutedText }}>{scaleSummary}</span>
          </div>
        </div>
        <span
          className="scale-banner__edit"
          style={{ color: theme.colors.secondary }}
        >
          Configure
        </span>
      </button>

      {/* Active Calculator Body */}
      <AnimatePresence mode="wait">
        {activeTab === 'SGPA' ? (
          <motion.div
            key="sgpa-view"
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 12 }}
            transition={{ duration: 0.22 }}
          >
            <SGPACalculator
              courses={courses}
              gradeScale={gradeScale}
              onAddCourse={addCourse}
              onUpdateCourse={updateCourse}
              onRemoveCourse={removeCourse}
              theme={theme}
            />
          </motion.div>
        ) : (
          <motion.div
            key="cgpa-view"
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.22 }}
          >
            <CGPACalculator
              semesters={semesters}
              maxGradePoint={maxGradePoint}
              onAddSemester={addSemester}
              onUpdateSemester={updateSemester}
              onRemoveSemester={removeSemester}
              theme={theme}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Extra Features Toolbar */}
      <div
        className="calc-toolbar"
        style={{ borderTopColor: theme.colors.inputBorder }}
      >
        <button
          type="button"
          onClick={handleSave}
          disabled={activeResult.totalCredits <= 0}
          className="toolbar-btn"
          style={{
            borderColor: theme.colors.inputBorder,
            color: savedToast ? theme.colors.primary : theme.colors.text,
          }}
          title="Save calculation to local storage"
        >
          {savedToast ? <Check size={14} /> : <BookmarkPlus size={14} />}
          <span>{savedToast ? 'Saved!' : 'Save'}</span>
        </button>

        <button
          type="button"
          onClick={onOpenHistoryModal}
          className="toolbar-btn"
          style={{
            borderColor: theme.colors.inputBorder,
            color: theme.colors.text,
          }}
          title="View saved calculation history"
        >
          <History size={14} />
          <span>History ({history.length})</span>
        </button>

        <button
          type="button"
          onClick={onCycleReadability}
          className="toolbar-btn"
          style={{
            borderColor: theme.colors.inputBorder,
            color: theme.colors.text,
          }}
          title="Adjust background / panel contrast"
        >
          <SunMoon size={14} />
          <span>{readabilityLabel}</span>
        </button>

        <button
          type="button"
          onClick={handleDownload}
          className="toolbar-btn"
          style={{
            borderColor: theme.colors.inputBorder,
            color: theme.colors.text,
          }}
          title="Download scorecard (.txt)"
        >
          <Download size={14} />
          <span>Export</span>
        </button>

        <button
          type="button"
          onClick={handlePrint}
          className="toolbar-btn"
          style={{
            borderColor: theme.colors.inputBorder,
            color: theme.colors.text,
          }}
          title="Print calculation result"
        >
          <Printer size={14} />
          <span>Print</span>
        </button>

        <button
          type="button"
          onClick={resetActiveCalculator}
          className="toolbar-btn toolbar-btn--reset"
          style={{
            borderColor: theme.colors.inputBorder,
          }}
          title="Reset current calculator"
        >
          <RotateCcw size={14} />
          <span>Reset</span>
        </button>
      </div>
    </motion.section>
  );
}

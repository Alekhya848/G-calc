import React, { useState, useEffect, useCallback } from 'react';
import {
  THEME_CONFIG,
  DEFAULT_THEME_ID,
  getThemeById,
} from './themes/themeConfig';
import { useGradeCalculator } from './hooks/useGradeCalculator';
import BackgroundLayer from './components/BackgroundLayer';
import CharacterDialogue from './components/CharacterDialogue';
import HeaderBranding from './components/HeaderBranding';
import ThemeSelector from './components/ThemeSelector';
import GradeCalculator from './components/GradeCalculator';
import GradingScaleModal from './components/GradingScaleModal';
import HistoryDrawer from './components/HistoryDrawer';

const THEME_STORAGE_KEY = 'sheru_grade_selected_theme_v1';
const READABILITY_STORAGE_KEY = 'sheru_grade_readability_v1';
const READABILITY_MODES = ['balanced', 'cinematic', 'high-contrast'];

export default function App() {
  const [activeThemeId, setActiveThemeId] = useState(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved && THEME_CONFIG.some((t) => t.id === saved)) {
        return saved;
      }
    } catch {}
    return DEFAULT_THEME_ID;
  });

  const [readabilityMode, setReadabilityMode] = useState(() => {
    try {
      const saved = localStorage.getItem(READABILITY_STORAGE_KEY);
      if (saved && READABILITY_MODES.includes(saved)) return saved;
    } catch {}
    return 'balanced';
  });

  const [isMultiverseJump, setIsMultiverseJump] = useState(false);
  const [isScaleModalOpen, setIsScaleModalOpen] = useState(false);
  const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);

  const activeTheme = getThemeById(activeThemeId);
  const calculator = useGradeCalculator();

  useEffect(() => {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, activeThemeId);
    } catch {}
  }, [activeThemeId]);

  useEffect(() => {
    try {
      localStorage.setItem(READABILITY_STORAGE_KEY, readabilityMode);
    } catch {}
  }, [readabilityMode]);

  // Sync CSS variables for global focus rings, scrollbars, and theme color
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--theme-bg', activeTheme.colors.bgBase);
    root.style.setProperty('--theme-primary', activeTheme.colors.primary);
    root.style.setProperty('--theme-secondary', activeTheme.colors.secondary);
    root.style.setProperty('--theme-text', activeTheme.colors.text);
    root.style.setProperty('--theme-glow', activeTheme.colors.resultGlow);
  }, [activeTheme]);

  const handleSurpriseMe = useCallback(() => {
    const others = THEME_CONFIG.filter((t) => t.id !== activeThemeId);
    const pick = others[Math.floor(Math.random() * others.length)] || THEME_CONFIG[0];
    setIsMultiverseJump(true);
    setActiveThemeId(pick.id);
    setTimeout(() => setIsMultiverseJump(false), 680);
  }, [activeThemeId]);

  const handleCycleReadability = useCallback(() => {
    setReadabilityMode((prev) => {
      const idx = READABILITY_MODES.indexOf(prev);
      return READABILITY_MODES[(idx + 1) % READABILITY_MODES.length];
    });
  }, []);

  return (
    <div
      className="app-shell"
      style={{
        backgroundColor: activeTheme.colors.bgBase,
        color: activeTheme.colors.text,
      }}
    >
      {/* Full-screen fixed character background */}
      <BackgroundLayer
        theme={activeTheme}
        readabilityMode={readabilityMode}
        isMultiverseJump={isMultiverseJump}
      />

      {/* Foreground scrollable single-page experience */}
      <div className="app-content">
        <div className="top-sticky-region">
          <HeaderBranding theme={activeTheme} />
          <ThemeSelector
            themes={THEME_CONFIG}
            activeThemeId={activeThemeId}
            onSelectTheme={setActiveThemeId}
            onSurpriseMe={handleSurpriseMe}
            activeTheme={activeTheme}
          />
        </div>

        {/* Hero showcase area revealing character + iconic dialogue typography */}
        <main className="stage-main">
          <CharacterDialogue theme={activeTheme} />

          {/* Floating Glassmorphism Calculator directly over the background */}
          <div className="calculator-float-slot">
            <GradeCalculator
              theme={activeTheme}
              readabilityMode={readabilityMode}
              onCycleReadability={handleCycleReadability}
              calculator={calculator}
              onOpenScaleModal={() => setIsScaleModalOpen(true)}
              onOpenHistoryModal={() => setIsHistoryModalOpen(true)}
            />
          </div>
        </main>

        <footer className="app-footer" style={{ color: activeTheme.colors.mutedText }}>
          <span>G-CALC • MULTIVERSE EDITION</span>
          <span>•</span>
          <span>Live Multiverse SGPA & CGPA Calculator</span>
        </footer>
      </div>

      {/* Grading Scale Configuration Modal */}
      <GradingScaleModal
        isOpen={isScaleModalOpen}
        onClose={() => setIsScaleModalOpen(false)}
        gradeScale={calculator.gradeScale}
        scalePresetId={calculator.scalePresetId}
        onApplyPreset={calculator.applyPresetScale}
        onUpdateGradePoint={calculator.updateGradePoint}
        theme={activeTheme}
      />

      {/* Saved Calculation History Drawer */}
      <HistoryDrawer
        isOpen={isHistoryModalOpen}
        onClose={() => setIsHistoryModalOpen(false)}
        history={calculator.history}
        onLoadEntry={calculator.loadHistoryEntry}
        onDeleteEntry={calculator.deleteHistoryEntry}
        onClearHistory={calculator.clearHistory}
        theme={activeTheme}
      />
    </div>
  );
}

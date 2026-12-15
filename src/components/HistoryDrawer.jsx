import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, History, Trash2, ArrowUpRight } from 'lucide-react';

export default function HistoryDrawer({
  isOpen,
  onClose,
  history,
  onLoadEntry,
  onDeleteEntry,
  onClearHistory,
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
                <History size={18} style={{ color: theme.colors.primary }} />
                <h3>SAVED HISTORY</h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="modal-close-btn"
                aria-label="Close saved history"
              >
                <X size={18} />
              </button>
            </div>

            {history.length === 0 ? (
              <div className="history-empty" style={{ color: theme.colors.mutedText }}>
                No saved calculations yet. Enter credits and tap <strong>Save</strong>{' '}
                to store your scorecards locally!
              </div>
            ) : (
              <>
                <div className="history-list">
                  {history.map((item) => (
                    <div
                      key={item.id}
                      className="history-item"
                      style={{
                        background: theme.colors.inputBg,
                        borderColor: theme.colors.inputBorder,
                      }}
                    >
                      <div className="history-item__info">
                        <div className="history-item__top">
                          <span
                            className="history-item__mode"
                            style={{
                              background: theme.colors.primary,
                              color: theme.colors.buttonText,
                            }}
                          >
                            {item.mode}
                          </span>
                          <strong className="history-item__score">
                            {Number(item.score).toFixed(2)}
                          </strong>
                          <span style={{ color: theme.colors.mutedText }}>
                            • {item.totalCredits} cr
                          </span>
                        </div>
                        <small style={{ color: theme.colors.mutedText }}>
                          {item.themeName} • {item.scaleLabel} •{' '}
                          {new Date(item.createdAt).toLocaleDateString()}
                        </small>
                      </div>

                      <div className="history-item__actions">
                        <button
                          type="button"
                          onClick={() => {
                            onLoadEntry(item);
                            onClose();
                          }}
                          className="history-icon-btn"
                          title="Load calculation"
                          style={{ color: theme.colors.secondary }}
                        >
                          <ArrowUpRight size={16} />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteEntry(item.id)}
                          className="history-icon-btn history-icon-btn--danger"
                          title="Delete entry"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={onClearHistory}
                  className="history-clear-btn"
                >
                  Clear All History
                </button>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

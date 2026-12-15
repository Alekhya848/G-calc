import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CharacterDialogue({ theme }) {
  return (
    <div className="dialogue-backdrop" aria-hidden="true">
      <AnimatePresence mode="wait">
        <motion.div
          key={theme.id}
          className="dialogue-backdrop__inner"
          initial={{ opacity: 0, y: 12, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 1.01 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Subtle layered ghost watermark behind */}
          <span
            className="dialogue-backdrop__ghost"
            style={{
              fontFamily: theme.dialogueFont,
              fontWeight: theme.dialogueWeight,
              letterSpacing: theme.dialogueLetterSpacing,
              WebkitTextStrokeColor: theme.colors.primary,
            }}
          >
            {theme.dialogue}
          </span>

          {/* Main luminous background typography */}
          <motion.p
            className="dialogue-backdrop__main"
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              fontFamily: theme.dialogueFont,
              fontWeight: theme.dialogueWeight,
              letterSpacing: theme.dialogueLetterSpacing,
              backgroundImage: theme.colors.dialogueGradient,
              filter: `drop-shadow(0 0 18px ${theme.colors.dialogueGlow}) drop-shadow(0 4px 12px rgba(0, 0, 0, 0.85))`,
            }}
          >
            “{theme.dialogue}”
          </motion.p>

          {theme.subDialogue && (
            <p
              className="dialogue-backdrop__sub"
              style={{ color: theme.colors.secondary }}
            >
              “{theme.subDialogue}”
            </p>
          )}

          <span
            className="dialogue-backdrop__universe"
            style={{ color: theme.colors.secondary }}
          >
            ◆ {theme.universeTag} ◆
          </span>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

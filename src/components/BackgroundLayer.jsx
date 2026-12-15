import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function BackgroundLayer({
  theme,
  readabilityMode,
  isMultiverseJump,
}) {
  const overlayOpacity =
    readabilityMode === 'high-contrast'
      ? 0.7
      : readabilityMode === 'cinematic'
      ? 0.22
      : 0.42;

  return (
    <div className="bg-layer" aria-hidden="true">
      <AnimatePresence mode="sync">
        <motion.div
          key={theme.id}
          className="bg-layer__image"
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          style={{
            backgroundImage: `url("${theme.image}")`,
            '--bg-pos-desktop': theme.bgPositionDesktop || 'center 18%',
            '--bg-pos-mobile': theme.bgPositionMobile || 'center 18%',
          }}
        />
      </AnimatePresence>

      {/* Theme-tinted atmospheric veil */}
      <div
        className="bg-layer__tint"
        style={{
          background: theme.colors.bgTint,
          opacity: overlayOpacity,
        }}
      />

      {/* Vignette for readability around floating calculator */}
      <div
        className="bg-layer__vignette"
        style={{
          background: theme.colors.vignette,
        }}
      />

      {/* Cinematic multiverse portal flash when Surprise Me is triggered */}
      <AnimatePresence>
        {isMultiverseJump && (
          <motion.div
            key="multiverse-flash"
            className="bg-layer__flash"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: [0, 0.55, 0], scale: [0.8, 1.35, 1.6] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            style={{
              background: `radial-gradient(circle, ${theme.colors.primary} 0%, ${theme.colors.resultAccent} 35%, transparent 72%)`,
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

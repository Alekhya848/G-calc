import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Shuffle, Sparkles } from 'lucide-react';

export default function ThemeSelector({
  themes,
  activeThemeId,
  onSelectTheme,
  onSurpriseMe,
  activeTheme,
}) {
  const scrollRef = useRef(null);

  const handleSelect = (id, event) => {
    onSelectTheme(id);
    if (event?.currentTarget && scrollRef.current) {
      event.currentTarget.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  };

  return (
    <section className="theme-selector" aria-label="Universe Theme Selector">
      <div className="theme-selector__top">
        <div className="theme-selector__heading-wrap">
          <Sparkles size={14} style={{ color: activeTheme.colors.primary }} />
          <h2 className="theme-selector__heading">CHOOSE YOUR UNIVERSE</h2>
        </div>

        <motion.button
          type="button"
          className="surprise-btn"
          onClick={onSurpriseMe}
          whileTap={{ scale: 0.94 }}
          whileHover={{ scale: 1.04 }}
          style={{
            background: activeTheme.colors.buttonGradient,
            color: activeTheme.colors.buttonText,
            boxShadow: `0 0 18px ${activeTheme.colors.resultGlow}`,
          }}
        >
          <Shuffle size={13} strokeWidth={2.5} />
          <span>SURPRISE ME!</span>
        </motion.button>
      </div>

      <div className="theme-selector__rail" ref={scrollRef} role="tablist" aria-label="Multiverse Themes">
        {themes.map((item) => {
          const isActive = item.id === activeThemeId;
          return (
            <motion.button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={(e) => handleSelect(item.id, e)}
              whileTap={{ scale: 0.95 }}
              whileHover={{ y: -2 }}
              className={`theme-chip ${isActive ? 'theme-chip--active' : ''}`}
              style={{
                '--chip-accent': item.colors.primary,
                '--chip-glow': item.colors.resultGlow,
                borderColor: isActive ? item.colors.primary : 'rgba(255, 255, 255, 0.14)',
                background: isActive
                  ? 'rgba(15, 15, 20, 0.88)'
                  : 'rgba(10, 10, 14, 0.64)',
                boxShadow: isActive
                  ? `0 0 20px ${item.colors.resultGlow}, inset 0 0 12px rgba(255,255,255,0.08)`
                  : '0 4px 12px rgba(0,0,0,0.35)',
              }}
            >
              <div className="theme-chip__avatar-wrap">
                <img
                  src={item.image}
                  alt={item.name}
                  className="theme-chip__avatar"
                  loading="eager"
                />
                <span
                  className="theme-chip__dot"
                  style={{ backgroundColor: item.colors.primary }}
                />
              </div>
              <span
                className="theme-chip__name"
                style={{
                  color: isActive ? item.colors.secondary : '#f1f5f9',
                }}
              >
                {item.name}
              </span>
              {isActive && (
                <motion.span
                  layoutId="active-universe-underline"
                  className="theme-chip__active-bar"
                  style={{ background: item.colors.primary }}
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                />
              )}
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}

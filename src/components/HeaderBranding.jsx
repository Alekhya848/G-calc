import React from 'react';
import { Crown } from 'lucide-react';

export default function HeaderBranding({ theme }) {
  return (
    <header className="brand-header">
      <div className="brand-header__logo-row">
        <div
          className="brand-logo-mark"
          style={{
            background: theme.colors.buttonGradient,
            color: theme.colors.buttonText,
            boxShadow: `0 0 22px ${theme.colors.resultGlow}`,
          }}
        >
          <Crown size={20} strokeWidth={2.4} />
        </div>

        <div className="brand-header__titles">
          <div className="brand-header__name-line">
            <h1
              className="brand-header__name"
              style={{
                backgroundImage: theme.colors.dialogueGradient,
                filter: `drop-shadow(0 2px 12px ${theme.colors.dialogueGlow})`,
              }}
            >
              G-CALC
            </h1>
            <span
              className="brand-header__badge"
              style={{
                borderColor: theme.colors.panelBorder,
                color: theme.colors.secondary,
                background: theme.colors.panelBg,
              }}
            >
              MULTIVERSE EDITION
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}

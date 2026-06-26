/* ===========================================================================
   Weapon 360 Viewer — thème sombre, outil pro
   =========================================================================== */

:root {
  --bg: #0c0e12;
  --bg-elev: #14171d;
  --bg-elev-2: #1a1e26;
  --panel: #11141a;
  --line: #262b34;
  --line-soft: #1e222a;
  --text: #e7eaf0;
  --text-dim: #9aa3b2;
  --text-faint: #6b7280;
  --accent: #4da3ff;
  --accent-dim: #2f6fbf;
  --accent-soft: rgba(77, 163, 255, 0.14);
  --rec: #ff4d5e;
  --rec-soft: rgba(255, 77, 94, 0.16);
  --ok: #46d29a;
  --warn: #ffc24d;
  --radius: 10px;
  --radius-sm: 7px;
  --mono: ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, monospace;
  --sans: system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
}

* {
  box-sizing: border-box;
}

html,
body,
#root {
  height: 100%;
  margin: 0;
}

body {
  font-family: var(--sans);
  background: var(--bg);
  color: var(--text);
  -webkit-font-smoothing: antialiased;
  overflow: hidden;
}

/* ---- Layout ------------------------------------------------------------- */
.app {
  display: flex;
  flex-direction: column;
  height: 100vh;
}

.workspace {
  flex: 1;
  display: flex;
  min-height: 0;
}

.viewer {
  position: relative;
  flex: 1;
  min-width: 0;
  background:
    radial-gradient(120% 120% at 50% 0%, #161a22 0%, #0a0c10 70%);
}

.viewer canvas {
  display: block;
  width: 100% !important;
  height: 100% !important;
}

/* ---- Toolbar ------------------------------------------------------------ */
.toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 10px 16px;
  background: var(--bg-elev);
  border-bottom: 1px solid var(--line);
  flex-wrap: wrap;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
}

.brand-mark {
  width: 16px;
  height: 16px;
  border-radius: 4px;
  background: conic-gradient(from 210deg, var(--accent), #8b5cf6, var(--rec), var(--accent));
  box-shadow: 0 0 0 1px var(--line) inset;
}

.brand-name {
  font-weight: 650;
  letter-spacing: 0.2px;
  font-size: 14px;
}

.toolbar-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

/* ---- Buttons ------------------------------------------------------------ */
.btn {
  appearance: none;
  border: 1px solid var(--line);
  background: var(--bg-elev-2);
  color: var(--text);
  font-family: var(--sans);
  font-size: 13px;
  font-weight: 550;
  padding: 8px 13px;
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: background 0.14s, border-color 0.14s, transform 0.05s, color 0.14s;
  white-space: nowrap;
}

.btn:hover:not(:disabled) {
  background: #232833;
  border-color: #323845;
}

.btn:active:not(:disabled) {
  transform: translateY(1px);
}

.btn:disabled {
  opacity: 0.42;
  cursor: not-allowed;
}

.btn.primary {
  background: var(--accent);
  border-color: var(--accent);
  color: #06131f;
  font-weight: 650;
}

.btn.primary:hover:not(:disabled) {
  background: #62b0ff;
  border-color: #62b0ff;
}

.btn.record {
  background: var(--rec-soft);
  border-color: #5a2730;
  color: #ff8a96;
  font-weight: 650;
}

.btn.record:hover:not(:disabled) {
  background: rgba(255, 77, 94, 0.26);
}

.btn.active {
  background: var(--accent-soft);
  border-color: var(--accent-dim);
  color: var(--accent);
}

.btn.ghost {
  background: transparent;
  color: var(--text-dim);
}

.btn.block {
  display: block;
  width: 100%;
  margin-top: 8px;
}

.btn-row {
  display: flex;
  gap: 8px;
  margin-top: 8px;
}

.btn-row .btn {
  flex: 1;
}

/* ---- Panel -------------------------------------------------------------- */
.panel {
  width: 332px;
  flex-shrink: 0;
  background: var(--panel);
  border-left: 1px solid var(--line);
  display: flex;
  flex-direction: column;
}

.panel-scroll {
  overflow-y: auto;
  padding: 6px 0 40px;
}

.panel-scroll::-webkit-scrollbar {
  width: 10px;
}
.panel-scroll::-webkit-scrollbar-thumb {
  background: #262b34;
  border-radius: 8px;
  border: 2px solid var(--panel);
}

/* ---- Section (collapsible) --------------------------------------------- */
.section {
  border-bottom: 1px solid var(--line-soft);
}

.section-head {
  list-style: none;
  cursor: pointer;
  padding: 13px 16px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--text-dim);
  display: flex;
  align-items: center;
  justify-content: space-between;
  user-select: none;
}

.section-head::-webkit-details-marker {
  display: none;
}

.section-head:hover {
  color: var(--text);
}

.chev {
  transition: transform 0.18s;
  color: var(--text-faint);
  font-size: 10px;
}

.section[open] > .section-head .chev {
  transform: rotate(180deg);
}

.section-body {
  padding: 4px 16px 16px;
  display: flex;
  flex-direction: column;
  gap: 11px;
}

/* ---- Fields ------------------------------------------------------------- */
.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.field.is-disabled {
  opacity: 0.45;
  pointer-events: none;
}

.field-label {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12.5px;
  color: var(--text-dim);
}

.field-value {
  font-family: var(--mono);
  font-size: 11.5px;
  color: var(--accent);
  background: var(--accent-soft);
  padding: 1px 7px;
  border-radius: 5px;
}

/* range slider */
.slider-field input[type='range'] {
  -webkit-appearance: none;
  appearance: none;
  width: 100%;
  height: 4px;
  border-radius: 4px;
  background: #2a303b;
  outline: none;
}

.slider-field input[type='range']::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 15px;
  height: 15px;
  border-radius: 50%;
  background: var(--accent);
  border: 2px solid #0c0e12;
  cursor: pointer;
  box-shadow: 0 0 0 1px var(--accent-dim);
}

.slider-field input[type='range']::-moz-range-thumb {
  width: 15px;
  height: 15px;
  border-radius: 50%;
  background: var(--accent);
  border: 2px solid #0c0e12;
  cursor: pointer;
}

/* toggle switch */
.toggle-field {
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
}

.switch {
  appearance: none;
  border: none;
  width: 40px;
  height: 22px;
  border-radius: 22px;
  background: #2a303b;
  position: relative;
  cursor: pointer;
  transition: background 0.16s;
  flex-shrink: 0;
}

.switch .knob {
  position: absolute;
  top: 3px;
  left: 3px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #c5ccd8;
  transition: transform 0.16s, background 0.16s;
}

.switch.on {
  background: var(--accent-dim);
}

.switch.on .knob {
  transform: translateX(18px);
  background: #fff;
}

/* color input */
.color-field {
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
}

.color-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
}

.color-field input[type='color'] {
  -webkit-appearance: none;
  appearance: none;
  width: 30px;
  height: 24px;
  border: 1px solid var(--line);
  border-radius: 6px;
  background: none;
  cursor: pointer;
  padding: 0;
}
.color-field input[type='color']::-webkit-color-swatch-wrapper {
  padding: 2px;
}
.color-field input[type='color']::-webkit-color-swatch {
  border: none;
  border-radius: 4px;
}

.color-hex {
  font-family: var(--mono);
  font-size: 11px;
  color: var(--text-faint);
  text-transform: uppercase;
  min-width: 56px;
}

/* select */
.select-field select {
  width: 100%;
  appearance: none;
  background: var(--bg-elev-2);
  color: var(--text);
  border: 1px solid var(--line);
  border-radius: var(--radius-sm);
  padding: 8px 30px 8px 10px;
  font-size: 13px;
  font-family: var(--sans);
  cursor: pointer;
  background-image: linear-gradient(45deg, transparent 50%, var(--text-faint) 50%),
    linear-gradient(135deg, var(--text-faint) 50%, transparent 50%);
  background-position: calc(100% - 16px) 52%, calc(100% - 11px) 52%;
  background-size: 5px 5px, 5px 5px;
  background-repeat: no-repeat;
}

.select-field select:focus {
  border-color: var(--accent-dim);
  outline: none;
}

/* ---- Swatches (background presets) ------------------------------------- */
.swatches {
  display: grid;
  grid-template-columns: repeat(9, 1fr);
  gap: 6px;
}

.swatch {
  aspect-ratio: 1;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  cursor: pointer;
  padding: 0;
  transition: transform 0.1s, box-shadow 0.1s;
}

.swatch:hover {
  transform: scale(1.12);
  box-shadow: 0 0 0 2px var(--accent);
}

/* ---- Lights ------------------------------------------------------------- */
.light-block {
  border: 1px solid var(--line-soft);
  border-radius: var(--radius);
  padding: 11px;
  background: rgba(255, 255, 255, 0.012);
}

.light-body {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 10px;
  padding-top: 10px;
  border-top: 1px solid var(--line-soft);
}

.xyz {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

/* ---- Hints & status ----------------------------------------------------- */
.hint {
  font-size: 11.5px;
  line-height: 1.45;
  color: var(--text-faint);
  margin: 2px 0 0;
}

.status {
  font-size: 12px;
  margin: 4px 0 0;
  padding: 7px 9px;
  border-radius: var(--radius-sm);
  word-break: break-word;
}

.status.loading,
.status.info {
  background: var(--accent-soft);
  color: var(--accent);
}

.status.ok {
  background: rgba(70, 210, 154, 0.12);
  color: var(--ok);
}

.status.error {
  background: var(--rec-soft);
  color: #ff8a96;
}

/* ---- Progress bar ------------------------------------------------------- */
.progress {
  height: 8px;
  border-radius: 8px;
  background: #20252e;
  overflow: hidden;
  margin-top: 10px;
}

.progress-bar {
  height: 100%;
  background: linear-gradient(90deg, var(--accent), #8b5cf6);
  transition: width 0.12s linear;
}

/* ---- Overlays ----------------------------------------------------------- */
.overlay {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
}

.empty-card {
  text-align: center;
  pointer-events: none;
  padding: 30px 36px;
  border: 1px dashed var(--line);
  border-radius: 16px;
  background: rgba(12, 14, 18, 0.5);
  backdrop-filter: blur(2px);
}

.empty-card h2 {
  margin: 0 0 6px;
  font-size: 18px;
  font-weight: 650;
}

.empty-card p {
  margin: 4px 0;
  color: var(--text-dim);
  font-size: 13px;
}

.empty-card .formats {
  font-family: var(--mono);
  font-size: 12px;
  color: var(--text-faint);
  margin-top: 12px;
}

.loading-overlay {
  flex-direction: column;
  gap: 14px;
  color: var(--text-dim);
  background: rgba(8, 10, 13, 0.5);
}

.spinner {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 3px solid #2a303b;
  border-top-color: var(--accent);
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* ---- Recording badge ---------------------------------------------------- */
.rec-badge {
  position: absolute;
  top: 16px;
  left: 16px;
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(12, 14, 18, 0.78);
  border: 1px solid #5a2730;
  color: #ff8a96;
  font-weight: 700;
  font-size: 12px;
  letter-spacing: 0.1em;
  padding: 6px 11px;
  border-radius: 8px;
}

.rec-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--rec);
  animation: pulse 1s ease-in-out infinite;
}

@keyframes pulse {
  50% {
    opacity: 0.25;
  }
}

/* ---- Hide UI ------------------------------------------------------------ */
.show-ui-btn {
  position: absolute;
  top: 16px;
  right: 16px;
  pointer-events: auto;
  background: rgba(12, 14, 18, 0.78);
  border: 1px solid var(--line);
  color: var(--text-dim);
  padding: 8px 12px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 12px;
}

.show-ui-btn:hover {
  color: var(--text);
}

/* ---- Responsive --------------------------------------------------------- */
@media (max-width: 880px) {
  body {
    overflow: auto;
  }
  .workspace {
    flex-direction: column;
  }
  .viewer {
    height: 56vh;
  }
  .panel {
    width: 100%;
    border-left: none;
    border-top: 1px solid var(--line);
  }
  .app {
    height: auto;
    min-height: 100vh;
  }
}

/* Accessibilité : focus visible clavier */
.btn:focus-visible,
.switch:focus-visible,
.select-field select:focus-visible,
.swatch:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

/* Respect du reduced-motion */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.001ms !important;
    transition-duration: 0.001ms !important;
  }
}

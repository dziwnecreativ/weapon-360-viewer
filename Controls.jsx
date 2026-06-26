// ----------------------------------------------------------------------------
// Petits composants d'interface réutilisables (contrôlés).
// ----------------------------------------------------------------------------

export function Slider({ label, value, min, max, step = 0.01, onChange, suffix = '', disabled }) {
  return (
    <label className={`field slider-field ${disabled ? 'is-disabled' : ''}`}>
      <span className="field-label">
        {label}
        <span className="field-value">
          {Number.isInteger(value) ? value : value.toFixed(2)}
          {suffix}
        </span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(parseFloat(e.target.value))}
      />
    </label>
  )
}

export function Toggle({ label, checked, onChange, disabled }) {
  return (
    <label className={`field toggle-field ${disabled ? 'is-disabled' : ''}`}>
      <span className="field-label">{label}</span>
      <button
        type="button"
        className={`switch ${checked ? 'on' : ''}`}
        onClick={() => !disabled && onChange(!checked)}
        aria-pressed={checked}
        disabled={disabled}
      >
        <span className="knob" />
      </button>
    </label>
  )
}

export function ColorInput({ label, value, onChange, disabled }) {
  return (
    <label className={`field color-field ${disabled ? 'is-disabled' : ''}`}>
      <span className="field-label">{label}</span>
      <span className="color-wrap">
        <input
          type="color"
          value={value}
          disabled={disabled}
          onChange={(e) => onChange(e.target.value)}
        />
        <span className="color-hex">{value}</span>
      </span>
    </label>
  )
}

export function Select({ label, value, options, onChange, disabled }) {
  return (
    <label className={`field select-field ${disabled ? 'is-disabled' : ''}`}>
      {label && <span className="field-label">{label}</span>}
      <select value={value} disabled={disabled} onChange={(e) => onChange(e.target.value)}>
        {options.map((opt) => {
          const val = typeof opt === 'object' ? opt.value : opt
          const lbl = typeof opt === 'object' ? opt.label : opt
          return (
            <option key={val} value={val}>
              {lbl}
            </option>
          )
        })}
      </select>
    </label>
  )
}

export function Section({ title, children, defaultOpen = true }) {
  return (
    <details className="section" open={defaultOpen}>
      <summary className="section-head">
        <span>{title}</span>
        <span className="chev" aria-hidden>
          ▾
        </span>
      </summary>
      <div className="section-body">{children}</div>
    </details>
  )
}

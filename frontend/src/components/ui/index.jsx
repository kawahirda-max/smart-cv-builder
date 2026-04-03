import React from 'react';

// ─── Button ───────────────────────────────────────────────────────────────────
export function Button({ children, variant = 'primary', size = 'md', onClick, disabled, type = 'button', fullWidth, style }) {
  const base = {
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
    gap: 8, border: 'none', cursor: disabled ? 'not-allowed' : 'pointer',
    fontFamily: 'inherit', fontWeight: 600, borderRadius: 10,
    transition: 'all 0.2s', opacity: disabled ? 0.55 : 1,
    width: fullWidth ? '100%' : undefined, letterSpacing: '-0.1px',
  };
  const sizes = {
    sm: { padding: '8px 16px', fontSize: 13 },
    md: { padding: '12px 28px', fontSize: 15 },
    lg: { padding: '15px 36px', fontSize: 16 },
  };
  const variants = {
    primary: {
      background: 'var(--blue-600)',
      color: 'white',
      boxShadow: '0 2px 8px rgba(37,99,235,0.3)',
    },
    teal: {
      background: 'var(--teal-cta)',
      color: 'white',
      boxShadow: '0 4px 16px rgba(14,165,233,0.4)',
    },
    secondary: {
      background: 'white',
      color: 'var(--gray-700)',
      border: '1.5px solid var(--gray-200)',
    },
    danger: {
      background: 'var(--red-500)',
      color: 'white',
    },
    success: {
      background: 'var(--green-600)',
      color: 'white',
    },
    ghost: {
      background: 'transparent',
      color: 'var(--gray-600)',
      border: '1.5px solid var(--gray-200)',
    },
  };
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={{ ...base, ...sizes[size], ...variants[variant], ...style }}
      onMouseEnter={e => { if (!disabled) e.currentTarget.style.filter = 'brightness(1.08)'; }}
      onMouseLeave={e => { e.currentTarget.style.filter = ''; }}
    >
      {children}
    </button>
  );
}

// ─── Input ────────────────────────────────────────────────────────────────────
export function Input({ label, value, onChange, placeholder, type = 'text', error, required, min, max }) {
  return (
    <div style={{ marginBottom: 20 }}>
      {label && (
        <label style={labelStyle}>
          {label}{required && <span style={{ color: 'var(--red-500)', marginInlineStart: 4 }}>*</span>}
        </label>
      )}
      <input
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        min={min} max={max}
        style={{ ...inputStyle, ...(error ? { borderColor: 'var(--red-500)' } : {}) }}
        onFocus={e => { e.target.style.borderColor = 'var(--blue-400)'; e.target.style.boxShadow = '0 0 0 3px rgba(59,130,246,0.12)'; }}
        onBlur={e => { e.target.style.borderColor = error ? 'var(--red-500)' : 'var(--gray-200)'; e.target.style.boxShadow = 'none'; }}
      />
      {error && <p style={{ fontSize: 12, color: 'var(--red-500)', marginTop: 4 }}>{error}</p>}
    </div>
  );
}

// ─── Textarea ─────────────────────────────────────────────────────────────────
export function Textarea({ label, value, onChange, placeholder, error, required, rows = 4 }) {
  return (
    <div style={{ marginBottom: 20 }}>
      {label && (
        <label style={labelStyle}>
          {label}{required && <span style={{ color: 'var(--red-500)', marginInlineStart: 4 }}>*</span>}
        </label>
      )}
      <textarea
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        style={{ ...inputStyle, resize: 'vertical', minHeight: rows * 28, ...(error ? { borderColor: 'var(--red-500)' } : {}) }}
        onFocus={e => { e.target.style.borderColor = 'var(--blue-400)'; e.target.style.boxShadow = '0 0 0 3px rgba(59,130,246,0.12)'; }}
        onBlur={e => { e.target.style.borderColor = error ? 'var(--red-500)' : 'var(--gray-200)'; e.target.style.boxShadow = 'none'; }}
      />
      {error && <p style={{ fontSize: 12, color: 'var(--red-500)', marginTop: 4 }}>{error}</p>}
    </div>
  );
}

// ─── Select ───────────────────────────────────────────────────────────────────
export function Select({ label, value, onChange, options, placeholder, error, required }) {
  return (
    <div style={{ marginBottom: 20 }}>
      {label && (
        <label style={labelStyle}>
          {label}{required && <span style={{ color: 'var(--red-500)', marginInlineStart: 4 }}>*</span>}
        </label>
      )}
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        style={{
          ...inputStyle,
          appearance: 'none',
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='%2364748b' viewBox='0 0 16 16'%3E%3Cpath d='M7.247 11.14L2.451 5.658C1.885 5.013 2.345 4 3.204 4h9.592a1 1 0 0 1 .753 1.659l-4.796 5.48a1 1 0 0 1-1.506 0z'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'right 14px center',
          paddingRight: 40,
          ...(error ? { borderColor: 'var(--red-500)' } : {}),
        }}
        onFocus={e => { e.target.style.borderColor = 'var(--blue-400)'; e.target.style.boxShadow = '0 0 0 3px rgba(59,130,246,0.12)'; }}
        onBlur={e => { e.target.style.borderColor = error ? 'var(--red-500)' : 'var(--gray-200)'; e.target.style.boxShadow = 'none'; }}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((opt, i) => (
          <option key={i} value={opt}>{opt}</option>
        ))}
      </select>
      {error && <p style={{ fontSize: 12, color: 'var(--red-500)', marginTop: 4 }}>{error}</p>}
    </div>
  );
}

// ─── Card ─────────────────────────────────────────────────────────────────────
export function Card({ children, style, hover }) {
  const [isHover, setIsHover] = React.useState(false);
  return (
    <div
      style={{
        background: 'white', borderRadius: 16,
        boxShadow: isHover && hover ? 'var(--card-shadow-hover)' : 'var(--card-shadow)',
        border: '1px solid var(--gray-100)',
        transition: 'box-shadow 0.2s, transform 0.2s',
        transform: isHover && hover ? 'translateY(-2px)' : 'none',
        ...style,
      }}
      onMouseEnter={() => setIsHover(true)}
      onMouseLeave={() => setIsHover(false)}
    >
      {children}
    </div>
  );
}

// ─── Status Badge ─────────────────────────────────────────────────────────────
export function StatusBadge({ status }) {
  const configs = {
    pending:     { bg: 'var(--amber-100)',  color: '#d97706',          label: '⏳ Pending' },
    in_review:   { bg: 'var(--blue-100)',   color: 'var(--blue-700)',   label: '🔍 In Review' },
    generated:   { bg: '#ede9fe',           color: '#7c3aed',           label: '⚡ Generated' },
    delivered:   { bg: 'var(--green-100)',  color: 'var(--green-600)',  label: '✅ Delivered' },
    // legacy compat
    in_progress: { bg: 'var(--blue-100)',   color: 'var(--blue-700)',   label: '🔄 In Progress' },
    completed:   { bg: 'var(--green-100)',  color: 'var(--green-600)',  label: '✅ Completed' },
  };
  const c = configs[status] || configs.pending;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 4,
      background: c.bg, color: c.color,
      padding: '4px 12px', borderRadius: 20,
      fontSize: 12, fontWeight: 700, whiteSpace: 'nowrap',
    }}>
      {c.label}
    </span>
  );
}

// ─── Toast ────────────────────────────────────────────────────────────────────
export function Toast({ message, type = 'info', onClose }) {
  const colors = {
    info: { bg: 'var(--gray-900)', color: 'white' },
    success: { bg: 'var(--green-600)', color: 'white' },
    error: { bg: 'var(--red-500)', color: 'white' },
  };
  const c = colors[type] || colors.info;
  return (
    <div style={{
      position: 'fixed', bottom: 24, right: 24, zIndex: 9999,
      background: c.bg, color: c.color,
      padding: '14px 20px', borderRadius: 12,
      fontSize: 14, fontWeight: 600,
      boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
      animation: 'fadeInUp 0.3s ease',
      maxWidth: 380,
      display: 'flex', alignItems: 'center', gap: 12,
    }}>
      <span>{message}</span>
      <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'inherit', fontSize: 18, cursor: 'pointer', opacity: 0.7 }}>×</button>
    </div>
  );
}

// ─── Modal ────────────────────────────────────────────────────────────────────
export function Modal({ title, children, onClose, maxWidth = 560 }) {
  return (
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 1000,
        background: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(4px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20,
      }}
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <div style={{
        background: 'white', borderRadius: 20, padding: 40,
        width: '100%', maxWidth, boxShadow: '0 24px 80px rgba(0,0,0,0.25)',
        animation: 'fadeInUp 0.3s ease', maxHeight: '85vh', overflowY: 'auto',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
          <h3 style={{ fontSize: 20, fontWeight: 800, color: 'var(--gray-900)' }}>{title}</h3>
          <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: 24, cursor: 'pointer', color: 'var(--gray-400)', lineHeight: 1 }}>×</button>
        </div>
        {children}
      </div>
    </div>
  );
}

// ─── Spinner ──────────────────────────────────────────────────────────────────
export function Spinner({ size = 24, color = 'var(--blue-600)' }) {
  return (
    <div style={{
      width: size, height: size, border: `2.5px solid ${color}20`,
      borderTopColor: color, borderRadius: '50%',
      animation: 'spin 0.7s linear infinite',
    }} />
  );
}

// ─── Shared styles ────────────────────────────────────────────────────────────
const labelStyle = {
  display: 'block',
  fontSize: 13, fontWeight: 600, color: 'var(--gray-600)',
  marginBottom: 6, letterSpacing: '0.2px',
};
const inputStyle = {
  width: '100%', padding: '12px 14px',
  border: '1.5px solid var(--gray-200)', borderRadius: 10,
  fontSize: 15, color: 'var(--gray-800)', background: 'var(--gray-50)',
  transition: 'border-color 0.2s, box-shadow 0.2s', outline: 'none',
};

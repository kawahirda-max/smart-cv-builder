import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useLang } from '../../i18n';

export default function Navbar({ onAdminLoginClick }) {
  const { t, isRTL, lang, setLang } = useLang();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const isAdmin = !!localStorage.getItem('adminToken');

  const handleLangChange = (l) => {
    setLang(l);
    setMenuOpen(false);
  };

  return (
    <nav style={styles.nav}>
      <div style={styles.navInner}>
        {/* Logo */}
        <button style={styles.logo} onClick={() => navigate('/')}>
          <LogoIcon />
          <span style={styles.logoText}>
            Smart <span style={{ color: 'var(--blue-600)' }}>CV</span> Builder
          </span>
        </button>

        {/* Desktop Links */}
        <div style={styles.links}>
          <NavLink onClick={() => navigate('/')} active={location.pathname === '/'}>
            {t('navHome')}
          </NavLink>
          <NavLink onClick={() => navigate('/#how-it-works')}>
            {t('navHowItWorks')}
          </NavLink>
          <NavLink onClick={() => navigate('/dashboard')}>
            {t('navDashboard')}
          </NavLink>

          {isAdmin ? (
            <NavLink onClick={() => navigate('/admin')} highlight>
              Admin Panel
            </NavLink>
          ) : (
            <NavLink onClick={() => navigate('/admin/login')} highlight>
              {t('navAdminLogin')}
            </NavLink>
          )}

          {/* Language Toggle */}
          <div style={{ position: 'relative' }}>
            <button style={styles.langBtn} onClick={() => setMenuOpen(!menuOpen)}>
              🌐 {lang?.toUpperCase()}
            </button>
            {menuOpen && (
              <div style={styles.langDropdown}>
                {['en', 'ar', 'ku'].map(l => (
                  <button
                    key={l}
                    style={{ ...styles.langOption, ...(lang === l ? styles.langOptionActive : {}) }}
                    onClick={() => handleLangChange(l)}
                  >
                    {l === 'en' ? '🇬🇧 English' : l === 'ar' ? '🇮🇶 العربية' : '🏴 Kurdî'}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

function NavLink({ children, onClick, active, highlight }) {
  return (
    <button
      onClick={onClick}
      style={{
        background: highlight ? 'var(--blue-600)' : 'none',
        color: highlight ? 'white' : active ? 'var(--blue-600)' : 'var(--gray-600)',
        border: 'none',
        padding: highlight ? '8px 18px' : '8px 14px',
        borderRadius: 8,
        fontSize: 14,
        fontWeight: 500,
        cursor: 'pointer',
        transition: 'all 0.2s',
        fontFamily: 'inherit',
      }}
      onMouseEnter={e => {
        if (!highlight) e.target.style.background = 'var(--gray-100)';
      }}
      onMouseLeave={e => {
        if (!highlight) e.target.style.background = 'none';
      }}
    >
      {children}
    </button>
  );
}

function LogoIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
      <rect x="2" y="2" width="18" height="24" rx="3" fill="var(--blue-100)" stroke="var(--blue-600)" strokeWidth="1.5"/>
      <line x1="6" y1="8" x2="16" y2="8" stroke="var(--blue-600)" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="6" y1="12" x2="16" y2="12" stroke="var(--blue-400)" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="6" y1="16" x2="12" y2="16" stroke="var(--blue-300)" strokeWidth="1.5" strokeLinecap="round"/>
      <circle cx="25" cy="25" r="7" fill="var(--teal-cta)"/>
      <path d="M22 25l2 2 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

const styles = {
  nav: {
    position: 'sticky',
    top: 0,
    zIndex: 100,
    background: 'rgba(255,255,255,0.95)',
    backdropFilter: 'blur(12px)',
    borderBottom: '1px solid var(--gray-200)',
    boxShadow: '0 1px 8px rgba(0,0,0,0.06)',
  },
  navInner: {
    maxWidth: 1200,
    margin: '0 auto',
    padding: '0 24px',
    height: 64,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: 0,
  },
  logoText: {
    fontSize: 18,
    fontWeight: 800,
    color: 'var(--gray-900)',
    letterSpacing: '-0.3px',
  },
  links: {
    display: 'flex',
    alignItems: 'center',
    gap: 4,
  },
  langBtn: {
    background: 'var(--gray-100)',
    border: '1px solid var(--gray-200)',
    borderRadius: 8,
    padding: '7px 14px',
    fontSize: 13,
    fontWeight: 600,
    cursor: 'pointer',
    color: 'var(--gray-600)',
    fontFamily: 'inherit',
  },
  langDropdown: {
    position: 'absolute',
    top: '110%',
    right: 0,
    background: 'white',
    border: '1px solid var(--gray-200)',
    borderRadius: 12,
    boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
    overflow: 'hidden',
    minWidth: 140,
    zIndex: 200,
  },
  langOption: {
    display: 'block',
    width: '100%',
    padding: '10px 16px',
    background: 'none',
    border: 'none',
    fontSize: 13,
    fontWeight: 500,
    cursor: 'pointer',
    textAlign: 'left',
    color: 'var(--gray-700)',
    fontFamily: 'inherit',
    transition: 'background 0.15s',
  },
  langOptionActive: {
    background: 'var(--blue-50)',
    color: 'var(--blue-600)',
    fontWeight: 700,
  },
};

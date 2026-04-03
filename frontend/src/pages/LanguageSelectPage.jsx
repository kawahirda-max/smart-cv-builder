import React from 'react';
import { useLang } from '../i18n';

export default function LanguageSelectPage({ onSelect }) {
  const { setLang } = useLang();

  const handleSelect = (l) => {
    setLang(l);
    onSelect(l);
  };

  const languages = [
    {
      code: 'ar',
      flag: '🇮🇶',
      primary: 'العربية',
      secondary: 'Arabic',
      fontClass: 'arabic',
    },
    {
      code: 'en',
      flag: '🇬🇧',
      primary: 'English',
      secondary: 'English',
    },
    {
      code: 'ku',
      flag: '🏴',
      primary: 'کوردی',
      secondary: 'Kurdî',
      fontClass: 'kurdish',
    },
  ];

  return (
    <div style={styles.page}>
      {/* Blurred background overlay */}
      <div style={styles.bgOverlay} />

      {/* Main card */}
      <div style={styles.card}>
        {/* Header: Suleiman Nabhan */}
        <div style={styles.profileHeader}>
          <div style={styles.avatarPlaceholder}>
            <span style={{ fontSize: 32 }}>👨‍💼</span>
          </div>
          <div style={styles.profileNames}>
            <div style={{ ...styles.profileNameAr, fontFamily: "'Noto Naskh Arabic', sans-serif" }}>
              المهندس سليمان نيهان
            </div>
            <div style={styles.profileNameEn}>Engineer Suleiman Nabhan</div>
            <div style={{ ...styles.profileNameKu, fontFamily: "'Noto Naskh Arabic', sans-serif" }}>
              مەلتدیسری سلیمابن نەهڵ
            </div>
          </div>
        </div>

        {/* Titles */}
        <div style={styles.titlesBlock}>
          <h1 style={{ ...styles.titleAr, fontFamily: "'Noto Naskh Arabic', sans-serif" }}>
            اختر لغتك
          </h1>
          <h2 style={styles.titleEn}>Choose Your Language</h2>
          <p style={{ ...styles.titleKu, fontFamily: "'Noto Naskh Arabic', sans-serif" }}>
            زمانەکت هەلبژیرە
          </p>
        </div>

        {/* Language Cards */}
        <div style={styles.langGrid}>
          {languages.map(lang => (
            <LangCard key={lang.code} lang={lang} onSelect={handleSelect} />
          ))}
        </div>
      </div>

      {/* Attribution */}
      <div style={styles.footer}>
        Smart CV Builder • Engineered by <strong>Suleiman Nabhan</strong>
      </div>
    </div>
  );
}

function LangCard({ lang, onSelect }) {
  const [hovered, setHovered] = React.useState(false);

  return (
    <button
      style={{
        ...styles.langCard,
        ...(hovered ? styles.langCardHover : {}),
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onSelect(lang.code)}
    >
      <span style={styles.flag}>{lang.flag}</span>
      <span style={{
        ...styles.langPrimary,
        fontFamily: lang.fontClass ? "'Noto Naskh Arabic', sans-serif" : "'Plus Jakarta Sans', sans-serif",
      }}>
        {lang.primary}
      </span>
      <span style={styles.langSecondary}>{lang.secondary}</span>
    </button>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #b8d4f0 0%, #c5ddf5 25%, #d8ecf8 50%, #e2f0fb 75%, #c0d8ef 100%)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    position: 'relative',
    overflow: 'hidden',
  },
  bgOverlay: {
    position: 'absolute',
    inset: 0,
    background: `
      radial-gradient(ellipse at 20% 50%, rgba(180,210,240,0.4) 0%, transparent 60%),
      radial-gradient(ellipse at 80% 20%, rgba(200,225,245,0.3) 0%, transparent 50%)
    `,
    pointerEvents: 'none',
  },
  card: {
    background: 'rgba(255,255,255,0.85)',
    backdropFilter: 'blur(24px)',
    WebkitBackdropFilter: 'blur(24px)',
    borderRadius: 24,
    padding: '40px 48px',
    maxWidth: 700,
    width: '100%',
    boxShadow: '0 20px 64px rgba(0,80,160,0.18), 0 0 0 1px rgba(255,255,255,0.7)',
    border: '1px solid rgba(255,255,255,0.6)',
    position: 'relative',
    zIndex: 1,
    textAlign: 'center',
  },
  profileHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: 20,
    padding: '18px 24px',
    background: 'rgba(255,255,255,0.85)',
    borderRadius: 16,
    border: '1px solid rgba(200,220,240,0.6)',
    marginBottom: 36,
    textAlign: 'left',
  },
  avatarPlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 12,
    background: 'linear-gradient(135deg, var(--blue-500), var(--teal-cta))',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    border: '3px solid var(--blue-300)',
  },
  profileNames: {
    flex: 1,
  },
  profileNameAr: {
    fontSize: 22,
    fontWeight: 700,
    color: '#1e3a8a',
    marginBottom: 2,
  },
  profileNameEn: {
    fontSize: 16,
    fontWeight: 600,
    color: '#2563eb',
    marginBottom: 2,
  },
  profileNameKu: {
    fontSize: 14,
    color: '#64748b',
  },
  titlesBlock: {
    marginBottom: 36,
  },
  titleAr: {
    fontSize: 38,
    fontWeight: 800,
    color: '#0f172a',
    marginBottom: 8,
    lineHeight: 1.2,
  },
  titleEn: {
    fontSize: 22,
    fontWeight: 700,
    color: '#1d4ed8',
    marginBottom: 6,
  },
  titleKu: {
    fontSize: 17,
    color: '#475569',
    fontWeight: 500,
  },
  langGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: 16,
  },
  langCard: {
    background: 'white',
    border: '2px solid rgba(200,215,235,0.7)',
    borderRadius: 16,
    padding: '24px 16px',
    cursor: 'pointer',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 10,
    transition: 'all 0.25s ease',
    fontFamily: 'inherit',
  },
  langCardHover: {
    borderColor: '#3b82f6',
    transform: 'translateY(-5px)',
    boxShadow: '0 12px 32px rgba(37,99,235,0.18)',
    background: '#f8fbff',
  },
  flag: {
    fontSize: 48,
    lineHeight: 1,
  },
  langPrimary: {
    fontSize: 20,
    fontWeight: 700,
    color: '#0f172a',
  },
  langSecondary: {
    fontSize: 13,
    color: '#64748b',
    fontFamily: "'Plus Jakarta Sans', sans-serif",
  },
  footer: {
    marginTop: 24,
    fontSize: 13,
    color: 'rgba(30,58,138,0.6)',
    position: 'relative',
    zIndex: 1,
  },
};

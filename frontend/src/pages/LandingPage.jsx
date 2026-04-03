import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useLang } from '../i18n';

export default function LandingPage() {
  const { t, isRTL } = useLang();
  const navigate = useNavigate();

  return (
    <div>
      {/* ── Hero ────────────────────────────────────────────────────────────── */}
      <section style={styles.hero}>
        {/* Wave decorations */}
        <div style={styles.waveDecor1} />
        <div style={styles.waveDecor2} />
        <div style={styles.dots1} />
        <div style={styles.dots2} />

        <div style={{ ...styles.heroInner, flexDirection: isRTL ? 'row-reverse' : 'row' }}>
          {/* Left: Text */}
          <div style={styles.heroText}>
            <h1 style={styles.heroTitle}>
              {t('heroTitle').split('\n').map((line, i) => (
                <React.Fragment key={i}>{line}{i === 0 && <br />}</React.Fragment>
              ))}
            </h1>
            <p style={styles.heroSub}>{t('heroSubtitle')}</p>
            <button
              style={styles.heroCTA}
              onClick={() => navigate('/builder')}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--teal-cta-hover)'}
              onMouseLeave={e => e.currentTarget.style.background = 'var(--teal-cta)'}
            >
              {t('heroCTA')}
              <ArrowIcon />
            </button>
            <p style={styles.credit}>
              <em>{t('heroCredit')} </em>
              <strong style={{ color: 'rgba(255,255,255,0.95)' }}>{t('heroCreator')}</strong>
            </p>
          </div>

          {/* Right: CV Mockup */}
          <div style={styles.heroVisual}>
            <CVMockup />
          </div>
        </div>
      </section>

      {/* ── Steps Bar ────────────────────────────────────────────────────────── */}
      <section style={styles.stepsSection}>
        <div style={styles.stepsBar}>
          {[
            t('stepAboutYou'), t('stepJobTarget'),
            t('stepExperience'), t('stepSkills'),
          ].map((label, i) => (
            <React.Fragment key={i}>
              <div style={{ ...styles.stepItem, ...(i === 0 ? styles.stepItemActive : {}) }}>
                <div style={{ ...styles.stepCircle, ...(i === 0 ? styles.stepCircleActive : {}) }}>
                  {i === 0 ? <CheckIcon /> : i + 1}
                </div>
                <span style={{ fontSize: 14, fontWeight: i === 0 ? 700 : 500, color: i === 0 ? 'var(--blue-600)' : 'var(--gray-500)' }}>
                  {label}
                </span>
              </div>
              {i < 3 && <div style={styles.connector} />}
            </React.Fragment>
          ))}
        </div>

        {/* Inline teaser form */}
        <div style={styles.teaserForm}>
          <h3 style={{ fontSize: 24, fontWeight: 800, marginBottom: 8, color: 'var(--gray-900)' }}>
            {t('builderStep1Q').split('.')[0]}
          </h3>
          <p style={{ color: 'var(--gray-500)', marginBottom: 24 }}>{t('builderStep1Sub')}</p>
          <div style={styles.teaserField}>
            <select style={styles.teaserSelect} defaultValue="">
              <option value="" disabled>{t('phField')}</option>
              {(t('fields') || []).map(f => <option key={f}>{f}</option>)}
            </select>
            <ChevronIcon />
          </div>
          <button
            style={styles.teaserBtn}
            onClick={() => navigate('/builder')}
            onMouseEnter={e => e.currentTarget.style.background = 'var(--blue-700)'}
            onMouseLeave={e => e.currentTarget.style.background = 'var(--blue-600)'}
          >
            {t('btnNext')}
          </button>
        </div>
      </section>

      {/* ── Features ────────────────────────────────────────────────────────── */}
      <section style={styles.features}>
        <div style={styles.featuresGrid}>
          <FeatureCard icon="📋" title={t('feat1Title')} desc={t('feat1Desc')} />
          <FeatureCard icon="💼" title={t('feat2Title')} desc={t('feat2Desc')} />
          <FeatureCard icon="🚀" title={t('feat3Title')} desc={t('feat3Desc')} />
        </div>
      </section>

      {/* ── How It Works ─────────────────────────────────────────────────────── */}
      <section style={styles.howSection} id="how-it-works">
        <h2 style={styles.sectionTitle}>{t('howTitle')}</h2>
        <div style={styles.howGrid}>
          <HowCard num="01" title={t('how1Title')} desc={t('how1Desc')} />
          <HowCard num="02" title={t('how2Title')} desc={t('how2Desc')} />
          <HowCard num="03" title={t('how3Title')} desc={t('how3Desc')} />
        </div>
        <div style={{ textAlign: 'center', marginTop: 48 }}>
          <button
            style={styles.ctaBtn}
            onClick={() => navigate('/builder')}
            onMouseEnter={e => e.currentTarget.style.filter = 'brightness(1.08)'}
            onMouseLeave={e => e.currentTarget.style.filter = ''}
          >
            {t('heroCTA')} →
          </button>
        </div>
      </section>
    </div>
  );
}

// ─── Sub-components ───────────────────────────────────────────────────────────
function CVMockup() {
  return (
    <div style={{
      background: 'white', borderRadius: 16, padding: 28, width: 300,
      boxShadow: '0 24px 72px rgba(0,0,0,0.28)',
      position: 'relative',
    }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 18 }}>
        <div style={{
          width: 44, height: 44, borderRadius: '50%',
          background: 'linear-gradient(135deg, #60a5fa, #0ea5e9)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'white', fontWeight: 800, fontSize: 18,
        }}>J</div>
        <div>
          <div style={{ fontWeight: 800, fontSize: 15, color: '#0f172a' }}>CV</div>
          <div style={{ height: 6, background: '#e2e8f0', borderRadius: 4, marginTop: 4, width: 100 }} />
        </div>
      </div>
      {/* Summary */}
      <div style={{ fontSize: 11, fontWeight: 700, color: '#2563eb', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: 6 }}>Summary</div>
      {[100, 85, 70].map((w, i) => (
        <div key={i} style={{ height: 6, background: '#e2e8f0', borderRadius: 4, marginBottom: 5, width: `${w}%` }} />
      ))}
      {/* Experience */}
      <div style={{ fontSize: 11, fontWeight: 700, color: '#2563eb', textTransform: 'uppercase', letterSpacing: '0.8px', margin: '14px 0 6px' }}>Experience</div>
      {[90, 70].map((w, i) => (
        <div key={i} style={{ height: 6, background: '#e2e8f0', borderRadius: 4, marginBottom: 5, width: `${w}%` }} />
      ))}
      {/* Achievement Badge */}
      <div style={{
        position: 'absolute', top: -14, right: -14,
        background: 'linear-gradient(135deg, #059669, #10b981)',
        color: 'white', padding: '8px 14px', borderRadius: 10,
        fontSize: 11, fontWeight: 700,
        boxShadow: '0 4px 16px rgba(16,185,129,0.4)',
        display: 'flex', alignItems: 'center', gap: 4,
      }}>
        🏆 Achievements
      </div>
      {/* Floating card */}
      <div style={{
        position: 'absolute', top: '30%', left: -50,
        background: 'white', borderRadius: 10, padding: '10px 14px',
        boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
        width: 80,
      }}>
        {[50, 70, 40].map((w, i) => (
          <div key={i} style={{ height: 5, background: '#e2e8f0', borderRadius: 4, marginBottom: 4, width: `${w}%` }} />
        ))}
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, desc }) {
  return (
    <div style={{ textAlign: 'center', padding: '32px 24px' }}>
      <div style={{ fontSize: 52, marginBottom: 16, lineHeight: 1 }}>{icon}</div>
      <h3 style={{ fontSize: 17, fontWeight: 800, color: 'var(--gray-900)', marginBottom: 8 }}>{title}</h3>
      <p style={{ fontSize: 14, color: 'var(--gray-500)', lineHeight: 1.7 }}>{desc}</p>
    </div>
  );
}

function HowCard({ num, title, desc }) {
  return (
    <div style={{
      background: 'white', borderRadius: 16, padding: 32,
      boxShadow: 'var(--card-shadow)', border: '1px solid var(--gray-100)',
      textAlign: 'center',
    }}>
      <div style={{
        width: 52, height: 52, borderRadius: '50%',
        background: 'var(--blue-50)', color: 'var(--blue-600)',
        fontWeight: 900, fontSize: 20, display: 'flex',
        alignItems: 'center', justifyContent: 'center',
        margin: '0 auto 16px', border: '2px solid var(--blue-200)',
      }}>{num}</div>
      <h3 style={{ fontSize: 17, fontWeight: 800, marginBottom: 8, color: 'var(--gray-900)' }}>{title}</h3>
      <p style={{ fontSize: 14, color: 'var(--gray-500)', lineHeight: 1.7 }}>{desc}</p>
    </div>
  );
}

function ArrowIcon() {
  return <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6"/></svg>;
}
function CheckIcon() {
  return <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/></svg>;
}
function ChevronIcon() {
  return (
    <div style={{ position: 'absolute', right: 16, top: '50%', transform: 'translateY(-50%)', color: 'var(--gray-400)', pointerEvents: 'none' }}>
      <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"/></svg>
    </div>
  );
}

const styles = {
  hero: {
    background: 'var(--hero-gradient)',
    padding: '80px 40px',
    position: 'relative',
    overflow: 'hidden',
    minHeight: 440,
  },
  heroInner: {
    maxWidth: 1160,
    margin: '0 auto',
    display: 'flex',
    alignItems: 'center',
    gap: 60,
    position: 'relative',
    zIndex: 1,
  },
  heroText: { flex: 1 },
  heroTitle: {
    fontSize: 48,
    fontWeight: 900,
    color: 'white',
    lineHeight: 1.15,
    marginBottom: 16,
    letterSpacing: '-1px',
  },
  heroSub: {
    fontSize: 18,
    color: 'rgba(255,255,255,0.8)',
    marginBottom: 32,
    lineHeight: 1.6,
  },
  heroCTA: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    background: 'var(--teal-cta)',
    color: 'white',
    fontWeight: 700,
    fontSize: 16,
    padding: '14px 32px',
    borderRadius: 10,
    border: 'none',
    cursor: 'pointer',
    transition: 'all 0.2s',
    boxShadow: '0 4px 20px rgba(14,165,233,0.45)',
    fontFamily: 'inherit',
    letterSpacing: '-0.2px',
  },
  credit: {
    marginTop: 28,
    fontSize: 14,
    color: 'rgba(255,255,255,0.55)',
    fontStyle: 'italic',
  },
  heroVisual: {
    flexShrink: 0,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 20,
  },
  waveDecor1: {
    position: 'absolute', bottom: -40, left: -40, width: 600, height: 400,
    borderRadius: '50%', border: '1px solid rgba(255,255,255,0.08)',
    pointerEvents: 'none',
  },
  waveDecor2: {
    position: 'absolute', top: -80, right: -80, width: 500, height: 500,
    borderRadius: '50%', border: '1px solid rgba(255,255,255,0.06)',
    pointerEvents: 'none',
  },
  dots1: {
    position: 'absolute', top: 40, right: 200,
    width: 120, height: 120,
    backgroundImage: 'radial-gradient(rgba(255,255,255,0.15) 1px, transparent 1px)',
    backgroundSize: '16px 16px',
    pointerEvents: 'none',
  },
  dots2: {
    position: 'absolute', bottom: 40, left: '40%',
    width: 80, height: 80,
    backgroundImage: 'radial-gradient(rgba(255,255,255,0.1) 1px, transparent 1px)',
    backgroundSize: '12px 12px',
    pointerEvents: 'none',
  },
  stepsSection: {
    background: 'white',
    borderBottom: '1px solid var(--gray-100)',
  },
  stepsBar: {
    maxWidth: 900,
    margin: '0 auto',
    padding: '36px 40px 20px',
    display: 'flex',
    alignItems: 'center',
    overflowX: 'auto',
  },
  stepItem: {
    display: 'flex', alignItems: 'center', gap: 8,
    padding: '6px 12px',
    whiteSpace: 'nowrap', flexShrink: 0,
    borderBottom: '3px solid transparent',
    paddingBottom: 8,
  },
  stepItemActive: {
    borderBottomColor: 'var(--blue-600)',
  },
  stepCircle: {
    width: 22, height: 22, borderRadius: '50%',
    border: '2px solid var(--gray-300)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: 11, fontWeight: 700, color: 'var(--gray-400)',
  },
  stepCircleActive: {
    background: 'var(--blue-600)', borderColor: 'var(--blue-600)', color: 'white',
  },
  connector: {
    flex: 1, height: 1, background: 'var(--gray-200)', minWidth: 20,
  },
  teaserForm: {
    maxWidth: 560,
    margin: '0 auto',
    padding: '20px 40px 60px',
    textAlign: 'center',
  },
  teaserField: {
    position: 'relative',
    marginBottom: 20,
  },
  teaserSelect: {
    width: '100%', padding: '14px 44px 14px 16px',
    border: '1.5px solid var(--gray-200)', borderRadius: 10,
    fontSize: 15, color: 'var(--gray-700)', background: 'white',
    appearance: 'none', cursor: 'pointer', outline: 'none',
    fontFamily: 'inherit',
    boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
  },
  teaserBtn: {
    background: 'var(--blue-600)', color: 'white',
    fontWeight: 700, fontSize: 16, padding: '14px 64px',
    borderRadius: 10, border: 'none', cursor: 'pointer',
    transition: 'all 0.2s', fontFamily: 'inherit',
    letterSpacing: '-0.2px',
  },
  features: {
    background: 'var(--gray-50)',
    padding: '80px 40px',
  },
  featuresGrid: {
    maxWidth: 960,
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: 24,
  },
  howSection: {
    background: 'white',
    padding: '80px 40px',
  },
  sectionTitle: {
    textAlign: 'center',
    fontSize: 32,
    fontWeight: 900,
    color: 'var(--gray-900)',
    marginBottom: 48,
    letterSpacing: '-0.5px',
  },
  howGrid: {
    maxWidth: 900,
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: 24,
  },
  ctaBtn: {
    background: 'var(--blue-600)', color: 'white',
    fontWeight: 700, fontSize: 16, padding: '14px 40px',
    borderRadius: 10, border: 'none', cursor: 'pointer',
    transition: 'all 0.2s', fontFamily: 'inherit',
  },
};

import React from 'react';
import { useNavigate } from 'react-router-dom';

// ─── Config ───────────────────────────────────────────────────────────────────
// Replace with actual WhatsApp number (international format, no + or spaces)
const WHATSAPP_NUMBER = '9647501234567';

export function buildWhatsAppLink(name) {
  const msg = encodeURIComponent(
    `Hello! 👋 My name is ${name || 'a user'} and I just submitted my CV request on Smart CV Builder. I'm looking forward to hearing from you!`
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
}

// ─── Submission Success Screen ────────────────────────────────────────────────
export default function SubmissionSuccess({ name, t, isRTL, navigate }) {
  const nav = useNavigate ? useNavigate() : null;
  const goToDashboard = () => (navigate || nav)('/dashboard');

  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--gray-50)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: 24,
      direction: isRTL ? 'rtl' : 'ltr',
    }}>
      <div style={{
        background: 'white', borderRadius: 24, padding: '56px 48px',
        maxWidth: 520, width: '100%', textAlign: 'center',
        boxShadow: '0 4px 32px rgba(0,0,0,0.08)',
        border: '1px solid var(--gray-100)',
        animation: 'fadeInUp 0.4s ease',
      }}>
        {/* Success icon */}
        <div style={{
          width: 80, height: 80, borderRadius: '50%',
          background: 'linear-gradient(135deg, var(--green-500), #34d399)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 24px',
          boxShadow: '0 8px 24px rgba(34,197,94,0.3)',
          fontSize: 36,
        }}>✅</div>

        <h2 style={{ fontSize: 26, fontWeight: 900, color: 'var(--gray-900)', marginBottom: 12 }}>
          {t ? t('submitSuccess') : 'Request Submitted!'}
        </h2>

        <p style={{ fontSize: 15, color: 'var(--gray-500)', lineHeight: 1.7, marginBottom: 32 }}>
          {t ? t('whatsappNote') : 'We will contact you via WhatsApp to confirm details and payment.'}
        </p>

        {/* WhatsApp CTA */}
        <a
          href={buildWhatsAppLink(name)}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 10,
            background: '#25D366', color: 'white',
            padding: '14px 32px', borderRadius: 12,
            fontWeight: 700, fontSize: 16,
            textDecoration: 'none',
            boxShadow: '0 4px 20px rgba(37,211,102,0.35)',
            marginBottom: 16,
            transition: 'all 0.2s',
          }}
          onMouseEnter={e => e.currentTarget.style.filter = 'brightness(1.08)'}
          onMouseLeave={e => e.currentTarget.style.filter = ''}
        >
          <WhatsAppIcon />
          {t ? t('whatsappBtn') : 'Chat with us on WhatsApp'}
        </a>

        <div style={{ fontSize: 13, color: 'var(--gray-400)', marginBottom: 32 }}>
          {t ? t('whatsappOr') : 'or track your request below'}
        </div>

        {/* Timeline */}
        <div style={{
          background: 'var(--gray-50)', borderRadius: 14,
          padding: '20px 24px', marginBottom: 32, textAlign: isRTL ? 'right' : 'left',
        }}>
          <p style={{ fontSize: 13, fontWeight: 700, color: 'var(--gray-600)', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            {t ? t('whatsappNextSteps') : 'What happens next'}
          </p>
          {[
            { icon: '✅', text: t ? t('whatsappStep1') : 'Your request has been received' },
            { icon: '💬', text: t ? t('whatsappStep2') : 'We\'ll contact you via WhatsApp' },
            { icon: '⚡', text: t ? t('whatsappStep3') : 'Expert writes your professional CV' },
            { icon: '📩', text: t ? t('whatsappStep4') : 'CV delivered to your dashboard' },
          ].map((s, i) => (
            <div key={i} style={{
              display: 'flex', gap: 12, alignItems: 'center',
              padding: '7px 0',
              borderBottom: i < 3 ? '1px solid var(--gray-200)' : 'none',
            }}>
              <span style={{ fontSize: 16 }}>{s.icon}</span>
              <span style={{ fontSize: 14, color: 'var(--gray-700)', fontWeight: i === 0 ? 700 : 400 }}>{s.text}</span>
            </div>
          ))}
        </div>

        {/* Dashboard button */}
        <button
          onClick={goToDashboard}
          style={{
            background: 'var(--blue-600)', color: 'white',
            padding: '12px 32px', borderRadius: 10, border: 'none',
            fontWeight: 700, fontSize: 15, cursor: 'pointer',
            fontFamily: 'inherit',
            transition: 'all 0.2s',
          }}
          onMouseEnter={e => e.currentTarget.style.filter = 'brightness(1.08)'}
          onMouseLeave={e => e.currentTarget.style.filter = ''}
        >
          {t ? t('goToDashboard') : 'View My Dashboard'} →
        </button>
      </div>
    </div>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.126 1.535 5.857L0 24l6.335-1.652A11.954 11.954 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.9 0-3.681-.513-5.209-1.406l-.374-.222-3.862 1.008 1.036-3.774-.242-.388A9.96 9.96 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
    </svg>
  );
}

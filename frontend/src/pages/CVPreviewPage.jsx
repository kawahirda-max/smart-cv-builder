import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useLang } from '../i18n';
import { Button, Spinner, StatusBadge } from '../components/ui';
import { requestsAPI } from '../utils/api';

export default function CVPreviewPage() {
  const { id } = useParams();
  const { t, isRTL } = useLang();
  const navigate = useNavigate();
  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) { setError('No CV ID provided'); setLoading(false); return; }
    requestsAPI.getById(id)
      .then(res => setRequest(res.data))
      .catch(() => setError('Could not load your CV. Please try again.'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
      <Spinner size={48} />
    </div>
  );

  if (error || !request) return (
    <div style={{ textAlign: 'center', padding: 80 }}>
      <div style={{ fontSize: 56, marginBottom: 16 }}>⚠️</div>
      <h2 style={{ color: 'var(--gray-700)', marginBottom: 12 }}>{error || 'CV not found'}</h2>
      <Button variant="primary" onClick={() => navigate('/dashboard')}>← Back to Dashboard</Button>
    </div>
  );

  const d = request.formData || {};
  const hasCV = request.status === 'delivered' || request.status === 'completed' || request.status === 'generated';
  const cvText = request.cvResult;

  return (
    <div style={{
      background: 'var(--gray-50)', minHeight: '100vh',
      padding: '40px 20px',
      direction: isRTL ? 'rtl' : 'ltr',
    }}>
      <div style={{ maxWidth: 860, margin: '0 auto' }}>

        {/* Top bar */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          marginBottom: 28, flexWrap: 'wrap', gap: 12,
        }}>
          <Button variant="ghost" onClick={() => navigate('/dashboard')}>
            ← {t('btnBack') || 'Back'}
          </Button>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <StatusBadge status={request.status} />
            {hasCV && cvText && (
              <Button variant="primary" onClick={() => window.print()}>
                🖨️ {t('btnDownload') || 'Print / Download'}
              </Button>
            )}
          </div>
        </div>

        {/* CV Not Ready */}
        {!hasCV || !cvText ? (
          <NotReadyCard t={t} status={request.status} navigate={navigate} />
        ) : (
          <CVDocument request={request} cvText={cvText} t={t} isRTL={isRTL} />
        )}
      </div>
    </div>
  );
}

// ─── Not Ready ────────────────────────────────────────────────────────────────
function NotReadyCard({ t, status, navigate }) {
  const statusInfo = {
    pending:     { icon: '⏳', color: 'var(--amber-500)',  bg: 'var(--amber-50)',  msg: t('dashCVPending') || 'Your CV is being prepared…' },
    in_review:   { icon: '🔍', color: 'var(--blue-600)',   bg: 'var(--blue-50)',   msg: 'Our expert is reviewing your information…' },
    generated:   { icon: '⚡', color: 'var(--blue-700)',   bg: 'var(--blue-50)',   msg: 'Your CV has been written and is being finalized…' },
    in_progress: { icon: '🔄', color: 'var(--blue-600)',   bg: 'var(--blue-50)',   msg: t('dashCVInProgress') || 'Our expert is working on your CV…' },
  };
  const s = statusInfo[status] || statusInfo.pending;

  return (
    <div style={{
      background: 'white', borderRadius: 20, padding: '72px 40px',
      textAlign: 'center', boxShadow: 'var(--card-shadow)',
    }}>
      <div style={{
        width: 80, height: 80, borderRadius: '50%',
        background: s.bg, border: `2px solid ${s.color}30`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 36, margin: '0 auto 24px',
      }}>{s.icon}</div>
      <h2 style={{ fontSize: 22, fontWeight: 900, color: 'var(--gray-900)', marginBottom: 10 }}>
        {t('cvNotReady') || 'Your CV is not ready yet.'}
      </h2>
      <p style={{ fontSize: 15, color: 'var(--gray-500)', marginBottom: 36, maxWidth: 400, margin: '0 auto 36px' }}>
        {s.msg}
      </p>
      <Button variant="primary" onClick={() => navigate('/dashboard')}>
        View Dashboard
      </Button>
    </div>
  );
}

// ─── CV Document ──────────────────────────────────────────────────────────────
function CVDocument({ request, cvText, t, isRTL }) {
  const d = request.formData || {};

  const styleConfig = {
    formal:   { accent: '#1e3a8a', headerBg: 'linear-gradient(135deg,#1e3a8a,#1d4ed8)' },
    modern:   { accent: '#2563eb', headerBg: 'linear-gradient(135deg,#2563eb,#0ea5e9)' },
    creative: { accent: '#7c3aed', headerBg: 'linear-gradient(135deg,#7c3aed,#ec4899)' },
  };
  const style = styleConfig[d.cvStyle] || styleConfig.modern;

  return (
    <div style={{
      background: 'white', borderRadius: 20,
      boxShadow: '0 8px 48px rgba(0,0,0,0.12)',
      overflow: 'hidden',
      printColorAdjust: 'exact',
    }}>
      {/* Header */}
      <div style={{
        background: style.headerBg, padding: '48px 52px',
        color: 'white', direction: isRTL ? 'rtl' : 'ltr',
      }}>
        <h1 style={{ fontSize: 34, fontWeight: 900, marginBottom: 6, letterSpacing: '-0.5px' }}>
          {d.name || 'Professional CV'}
        </h1>
        <p style={{ fontSize: 18, opacity: 0.85, marginBottom: 16 }}>
          {d.jobTarget || d.field || 'Professional'}
        </p>
        <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', fontSize: 14, opacity: 0.75 }}>
          {d.email && <span>✉️ {d.email}</span>}
          {d.field && <span>📁 {d.field}</span>}
          {d.yearsExp && <span>⏱ {d.yearsExp} yrs experience</span>}
          {d.experienceLevel && <span>📊 {d.experienceLevel.charAt(0).toUpperCase() + d.experienceLevel.slice(1)}-level</span>}
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: '48px 52px', direction: isRTL ? 'rtl' : 'ltr' }}>
        <CVTextRenderer text={cvText} accent={style.accent} />
      </div>

      {/* Footer */}
      <div style={{
        background: 'var(--gray-50)', padding: '20px 52px',
        borderTop: '1px solid var(--gray-100)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        fontSize: 12, color: 'var(--gray-400)',
        direction: isRTL ? 'rtl' : 'ltr',
      }}>
        <span>Smart CV Builder • Engineered by Suleiman Nabhan</span>
        <span>Generated {new Date(request.updatedAt || request.createdAt).toLocaleDateString()}</span>
      </div>
    </div>
  );
}

// ─── CV Text Renderer ─────────────────────────────────────────────────────────
// Converts plain-text CV output (from admin AI paste) into rich HTML sections
function CVTextRenderer({ text, accent }) {
  if (!text) return null;

  const lines = text.split('\n');
  const elements = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i].trim();

    if (!line) { i++; continue; }

    // ALL-CAPS section header (e.g. PROFESSIONAL SUMMARY, WORK EXPERIENCE)
    const isHeader = line === line.toUpperCase() && line.length > 3 && /^[A-ZÀ-Ö\s]+$/.test(line);

    if (isHeader) {
      elements.push(
        <div key={i} style={{
          fontSize: 11, fontWeight: 800, color: accent,
          textTransform: 'uppercase', letterSpacing: '1.5px',
          borderBottom: `2px solid ${accent}22`,
          paddingBottom: 8, marginTop: 32, marginBottom: 14,
        }}>
          {line}
        </div>
      );
    } else if (line.startsWith('•') || line.startsWith('-') || line.startsWith('*')) {
      // Bullet point
      elements.push(
        <div key={i} style={{
          display: 'flex', gap: 10, marginBottom: 7,
          paddingInlineStart: 4,
        }}>
          <span style={{ color: accent, flexShrink: 0, marginTop: 2, fontWeight: 900 }}>•</span>
          <span style={{ fontSize: 14, lineHeight: 1.75, color: 'var(--gray-700)' }}>
            {line.replace(/^[•\-*]\s*/, '')}
          </span>
        </div>
      );
    } else if (line.includes('|')) {
      // Job title line: "Title | Company | Date"
      const parts = line.split('|').map(p => p.trim());
      elements.push(
        <div key={i} style={{ marginTop: 16, marginBottom: 6 }}>
          <span style={{ fontWeight: 800, fontSize: 15, color: 'var(--gray-900)' }}>{parts[0]}</span>
          {parts[1] && <span style={{ color: 'var(--gray-500)', fontSize: 13, marginInlineStart: 8 }}>• {parts[1]}</span>}
          {parts[2] && <span style={{ color: 'var(--gray-400)', fontSize: 12, marginInlineStart: 8, fontStyle: 'italic' }}>{parts[2]}</span>}
        </div>
      );
    } else {
      // Regular paragraph
      elements.push(
        <p key={i} style={{ fontSize: 14, lineHeight: 1.8, color: 'var(--gray-700)', marginBottom: 8 }}>
          {line}
        </p>
      );
    }
    i++;
  }

  return <div>{elements}</div>;
}

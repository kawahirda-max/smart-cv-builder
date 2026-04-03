import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLang } from '../i18n';
import { Button, Card, StatusBadge, Spinner, Toast } from '../components/ui';
import { requestsAPI } from '../utils/api';

export default function DashboardPage() {
  const { t, isRTL } = useLang();
  const navigate = useNavigate();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    loadRequests();
  }, []);

  const loadRequests = async () => {
    const ids = JSON.parse(localStorage.getItem('myRequests') || '[]');
    if (!ids.length) { setLoading(false); return; }
    try {
      const results = await Promise.allSettled(ids.map(id => requestsAPI.getById(id)));
      const loaded = results
        .filter(r => r.status === 'fulfilled')
        .map(r => r.value.data);
      setRequests(loaded);
    } catch {
      setToast({ message: 'Failed to load requests', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (iso) => {
    try { return new Date(iso).toLocaleDateString(); } catch { return iso; }
  };

  return (
    <div style={{ background: 'var(--gray-50)', minHeight: '100vh', padding: '48px 24px', direction: isRTL ? 'rtl' : 'ltr' }}>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <div style={{ maxWidth: 860, margin: '0 auto' }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 36, flexWrap: 'wrap', gap: 16 }}>
          <div>
            <h1 style={{ fontSize: 28, fontWeight: 900, color: 'var(--gray-900)', marginBottom: 4 }}>{t('dashTitle')}</h1>
            <p style={{ color: 'var(--gray-500)', fontSize: 15 }}>{t('dashSubtitle')}</p>
          </div>
          <Button variant="primary" onClick={() => navigate('/builder')}>
            + {t('btnBuildCV')}
          </Button>
        </div>

        {/* Content */}
        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: 80 }}>
            <Spinner size={40} />
          </div>
        ) : requests.length === 0 ? (
          <EmptyState t={t} navigate={navigate} />
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {requests.map(req => (
              <RequestCard key={req.id} req={req} t={t} formatDate={formatDate} navigate={navigate} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function EmptyState({ t, navigate }) {
  return (
    <div style={{
      textAlign: 'center', padding: '80px 40px',
      background: 'white', borderRadius: 20, boxShadow: 'var(--card-shadow)',
    }}>
      <div style={{ fontSize: 72, marginBottom: 20 }}>📄</div>
      <h3 style={{ fontSize: 22, fontWeight: 800, color: 'var(--gray-800)', marginBottom: 10 }}>{t('dashEmpty')}</h3>
      <p style={{ color: 'var(--gray-500)', marginBottom: 32, fontSize: 15, maxWidth: 400, margin: '0 auto 32px' }}>{t('dashEmptyDesc')}</p>
      <Button variant="primary" onClick={() => navigate('/builder')} size="lg">
        {t('btnBuildCV')} →
      </Button>
    </div>
  );
}

function RequestCard({ req, t, formatDate, navigate }) {
  const d = req.formData || {};
  const statusMessages = {
    pending:     t('dashCVPending')    || 'Your CV is being prepared by our team…',
    in_review:   t('dashCVInReview')   || 'Our expert is reviewing your information…',
    in_progress: t('dashCVInProgress') || 'Our expert is working on your CV right now…',
    generated:   t('dashCVGenerated')  || 'Your CV has been written — being finalized…',
    completed:   t('dashCVReady')      || '🎉 Your CV is ready! Click below to view it.',
    delivered:   t('dashCVDelivered')  || '🎉 Your CV is ready! Click below to view it.',
  };

  const isDone = ['completed', 'delivered', 'generated'].includes(req.status);
  const isGreen = ['completed', 'delivered'].includes(req.status);

  return (
    <Card style={{ padding: '28px 32px' }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 16, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h3 style={{ fontSize: 20, fontWeight: 800, color: 'var(--gray-900)', marginBottom: 4 }}>{d.name || '—'}</h3>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            <MetaItem icon="📁" value={d.field || '—'} />
            <MetaItem icon="🎯" value={d.jobTarget || '—'} />
            <MetaItem icon="📅" label={t('dashSubmitted')} value={formatDate(req.createdAt)} />
          </div>
        </div>
        <StatusBadge status={req.status} />
      </div>

      {/* Status message */}
      <div style={{
        background: isGreen ? 'var(--green-50)' : req.status === 'generated' ? '#f5f3ff' : 'var(--blue-50)',
        border: `1px solid ${isGreen ? 'var(--green-100)' : req.status === 'generated' ? '#ede9fe' : 'var(--blue-100)'}`,
        borderRadius: 10, padding: '12px 16px',
        fontSize: 14,
        color: isGreen ? 'var(--green-600)' : req.status === 'generated' ? '#7c3aed' : 'var(--blue-700)',
        fontWeight: 500, marginBottom: isDone && req.cvResult ? 16 : 0,
      }}>
        {statusMessages[req.status] || statusMessages.pending}
      </div>

      {/* View CV button — show for generated, completed, delivered */}
      {isDone && req.cvResult && (
        <div style={{ marginTop: 16 }}>
          <Button variant="primary" onClick={() => navigate(`/cv/${req.id}`)}>
            {t('btnViewCV')} →
          </Button>
        </div>
      )}
    </Card>
  );
}

function MetaItem({ icon, label, value }) {
  return (
    <span style={{ fontSize: 13, color: 'var(--gray-500)', display: 'flex', alignItems: 'center', gap: 4 }}>
      {icon} {label && <span style={{ fontWeight: 600 }}>{label}:</span>} {value}
    </span>
  );
}

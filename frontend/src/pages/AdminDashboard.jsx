import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLang } from '../i18n';
import { Button, Card, StatusBadge, Modal, Spinner, Toast } from '../components/ui';
import { adminAPI } from '../utils/api';
import { buildAIPrompt } from '../utils/promptBuilder';

// ─── Status flow config ───────────────────────────────────────────────────────
const STATUS_FLOW = ['pending', 'in_review', 'generated', 'delivered'];

const STATUS_LABELS = {
  pending:     { label: '⏳ Pending',     color: 'var(--amber-500)',  bg: '#fffbeb' },
  in_review:   { label: '🔍 In Review',  color: 'var(--blue-600)',   bg: '#eff6ff' },
  generated:   { label: '⚡ Generated',  color: '#7c3aed',           bg: '#f5f3ff' },
  delivered:   { label: '✅ Delivered',  color: 'var(--green-600)',   bg: '#f0fdf4' },
  // legacy compat
  in_progress: { label: '🔄 In Progress', color: 'var(--blue-600)',  bg: '#eff6ff' },
  completed:   { label: '✅ Completed',   color: 'var(--green-600)', bg: '#f0fdf4' },
};

export default function AdminDashboard() {
  const { t, isRTL } = useLang();
  const navigate = useNavigate();

  const [requests, setRequests]   = useState([]);
  const [stats, setStats]         = useState(null);
  const [loading, setLoading]     = useState(true);
  const [toast, setToast]         = useState(null);

  // Modals
  const [promptModal, setPromptModal] = useState(null);  // { request }
  const [pasteModal, setPasteModal]   = useState(null);  // { request }
  const [pasteText, setPasteText]     = useState('');
  const [pasteLoading, setPasteLoading] = useState(false);

  // Filter
  const [filter, setFilter] = useState('all');

  const showToast = (msg, type = 'info') => {
    setToast({ message: msg, type });
    setTimeout(() => setToast(null), 4000);
  };

  const loadData = useCallback(async () => {
    const token = localStorage.getItem('adminToken');
    if (!token) { navigate('/admin/login'); return; }
    try {
      const [reqRes, statsRes] = await Promise.all([
        adminAPI.getAll(),
        adminAPI.getStats(),
      ]);
      setRequests(reqRes.data);
      setStats(statsRes.data);
    } catch (err) {
      if (err?.response?.status === 401) {
        localStorage.removeItem('adminToken');
        navigate('/admin/login');
      } else {
        showToast('Failed to load data', 'error');
      }
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => { loadData(); }, [loadData]);

  // ─── Actions ────────────────────────────────────────────────────────────────
  const updateStatus = async (id, status) => {
    try {
      await adminAPI.updateStatus(id, status);
      setRequests(prev => prev.map(r => r.id === id ? { ...r, status, updatedAt: new Date().toISOString() } : r));
      showToast(`Status updated to ${status}`, 'success');
    } catch {
      showToast('Failed to update status', 'error');
    }
  };

  const handleGeneratePrompt = (req) => {
    setPromptModal(req);
  };

  const handleCopyPrompt = (req) => {
    const prompt = buildAIPrompt(req);
    navigator.clipboard.writeText(prompt)
      .then(() => showToast('✅ Prompt copied! Paste into ChatGPT or Claude.', 'success'))
      .catch(() => showToast('Copy failed. Please copy manually.', 'error'));
    // Move to in_review automatically
    if (req.status === 'pending') updateStatus(req.id, 'in_review');
  };

  const handleOpenPaste = (req) => {
    setPasteText(req.cvResult || '');
    setPasteModal(req);
  };

  const handleSaveCV = async () => {
    if (!pasteText.trim()) { showToast('Please paste the CV text first', 'error'); return; }
    setPasteLoading(true);
    try {
      await adminAPI.saveCV(pasteModal.id, pasteText.trim(), '');
      setRequests(prev => prev.map(r =>
        r.id === pasteModal.id
          ? { ...r, cvResult: pasteText.trim(), status: 'generated', updatedAt: new Date().toISOString() }
          : r
      ));
      setPasteModal(null);
      setPasteText('');
      showToast('✅ CV saved and marked as Generated!', 'success');
    } catch {
      showToast('Failed to save CV', 'error');
    } finally {
      setPasteLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this request permanently?')) return;
    try {
      await adminAPI.delete(id);
      setRequests(prev => prev.filter(r => r.id !== id));
      showToast('Request deleted', 'info');
    } catch {
      showToast('Failed to delete', 'error');
    }
  };

  const handleLogout = async () => {
    try { await adminAPI.logout(); } catch {}
    localStorage.removeItem('adminToken');
    navigate('/admin/login');
  };

  // ─── Filtered list ───────────────────────────────────────────────────────────
  const filtered = filter === 'all' ? requests : requests.filter(r => r.status === filter || (filter === 'delivered' && r.status === 'completed'));

  if (loading) return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
      <Spinner size={48} />
    </div>
  );

  return (
    <div style={{ background: 'var(--gray-50)', minHeight: '100vh', padding: '40px 24px', direction: isRTL ? 'rtl' : 'ltr' }}>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <div style={{ maxWidth: 1000, margin: '0 auto' }}>

        {/* ── Header ─────────────────────────────────────────────────────── */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 32, flexWrap: 'wrap', gap: 16 }}>
          <div>
            <h1 style={{ fontSize: 28, fontWeight: 900, color: 'var(--gray-900)', marginBottom: 4 }}>
              {t('adminTitle') || 'Admin Dashboard'}
            </h1>
            <p style={{ color: 'var(--gray-500)', fontSize: 15 }}>
              {t('adminSubtitle') || 'Manage all CV requests'}
            </p>
          </div>
          <Button variant="ghost" onClick={handleLogout} size="sm">
            🚪 {t('btnLogout') || 'Logout'}
          </Button>
        </div>

        {/* ── Stats ──────────────────────────────────────────────────────── */}
        {stats && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12, marginBottom: 32 }}>
            {[
              { key: 'all',        label: 'Total',       val: stats.total,       color: 'var(--blue-600)',  icon: '📋' },
              { key: 'pending',    label: 'Pending',     val: stats.pending,     color: 'var(--amber-500)', icon: '⏳' },
              { key: 'in_review',  label: 'In Review',   val: stats.in_review,   color: 'var(--blue-500)',  icon: '🔍' },
              { key: 'generated',  label: 'Generated',   val: stats.generated,   color: '#7c3aed',          icon: '⚡' },
              { key: 'delivered',  label: 'Delivered',   val: stats.delivered,   color: 'var(--green-600)', icon: '✅' },
            ].map(s => (
              <button
                key={s.key}
                onClick={() => setFilter(s.key)}
                style={{
                  background: filter === s.key ? 'white' : 'white',
                  border: `2px solid ${filter === s.key ? s.color : 'var(--gray-200)'}`,
                  borderRadius: 14, padding: '16px 12px', cursor: 'pointer',
                  textAlign: 'center', transition: 'all 0.2s', fontFamily: 'inherit',
                  boxShadow: filter === s.key ? `0 4px 16px ${s.color}22` : 'var(--card-shadow)',
                }}
              >
                <div style={{ fontSize: 22, marginBottom: 4 }}>{s.icon}</div>
                <div style={{ fontSize: 22, fontWeight: 900, color: s.color }}>{s.val ?? 0}</div>
                <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--gray-500)' }}>{s.label}</div>
              </button>
            ))}
          </div>
        )}

        {/* ── Workflow legend ─────────────────────────────────────────────── */}
        <div style={{
          background: 'white', borderRadius: 14, padding: '14px 20px', marginBottom: 24,
          border: '1px solid var(--gray-100)', display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap',
        }}>
          <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--gray-500)', marginInlineEnd: 8 }}>WORKFLOW:</span>
          {['pending', 'in_review', 'generated', 'delivered'].map((s, i) => (
            <React.Fragment key={s}>
              <span style={{
                fontSize: 12, fontWeight: 600,
                color: STATUS_LABELS[s]?.color,
                background: STATUS_LABELS[s]?.bg,
                padding: '3px 10px', borderRadius: 20,
              }}>
                {STATUS_LABELS[s]?.label}
              </span>
              {i < 3 && <span style={{ color: 'var(--gray-300)', fontSize: 14 }}>→</span>}
            </React.Fragment>
          ))}
        </div>

        {/* ── Requests ───────────────────────────────────────────────────── */}
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 80, background: 'white', borderRadius: 20, boxShadow: 'var(--card-shadow)' }}>
            <div style={{ fontSize: 56, marginBottom: 16 }}>📭</div>
            <p style={{ color: 'var(--gray-500)', fontSize: 16 }}>
              {filter === 'all' ? (t('adminEmpty') || 'No requests yet.') : `No ${filter} requests.`}
            </p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {filtered.map(req => (
              <RequestRow
                key={req.id}
                req={req}
                t={t}
                onStatusChange={updateStatus}
                onGeneratePrompt={handleGeneratePrompt}
                onCopyPrompt={handleCopyPrompt}
                onOpenPaste={handleOpenPaste}
                onDelete={handleDelete}
                navigate={navigate}
              />
            ))}
          </div>
        )}
      </div>

      {/* ── Prompt Modal ───────────────────────────────────────────────────── */}
      {promptModal && (
        <Modal
          title="🤖 AI Prompt — Copy & Paste into ChatGPT or Claude"
          onClose={() => setPromptModal(null)}
          maxWidth={680}
        >
          <p style={{ fontSize: 13, color: 'var(--gray-500)', marginBottom: 12 }}>
            Copy the prompt below, paste it into <strong>ChatGPT</strong> or <strong>Claude</strong>, then paste the result back using "Paste CV Result".
          </p>
          <textarea
            readOnly
            value={buildAIPrompt(promptModal)}
            style={{
              width: '100%', minHeight: 340, padding: '14px 16px',
              border: '1.5px solid var(--gray-200)', borderRadius: 10,
              fontSize: 12, fontFamily: 'monospace', lineHeight: 1.7,
              color: 'var(--gray-700)', background: 'var(--gray-50)',
              resize: 'vertical', outline: 'none',
            }}
          />
          <div style={{ display: 'flex', gap: 10, marginTop: 16, justifyContent: 'flex-end' }}>
            <Button variant="ghost" onClick={() => setPromptModal(null)} size="sm">Close</Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                navigator.clipboard.writeText(buildAIPrompt(promptModal))
                  .then(() => {
                    showToast('✅ Prompt copied!', 'success');
                    if (promptModal.status === 'pending') updateStatus(promptModal.id, 'in_review');
                    setPromptModal(null);
                  })
                  .catch(() => showToast('Copy failed. Select all and copy manually.', 'error'));
              }}
            >
              📋 Copy Prompt
            </Button>
          </div>
        </Modal>
      )}

      {/* ── Paste CV Modal ─────────────────────────────────────────────────── */}
      {pasteModal && (
        <Modal
          title={`📝 Paste Generated CV — ${pasteModal.formData?.name || ''}`}
          onClose={() => { setPasteModal(null); setPasteText(''); }}
          maxWidth={640}
        >
          <p style={{ fontSize: 13, color: 'var(--gray-500)', marginBottom: 12 }}>
            Paste the full CV text generated by AI. It will be saved and shown to the user.
          </p>
          <textarea
            value={pasteText}
            onChange={e => setPasteText(e.target.value)}
            placeholder="Paste the complete CV text here...&#10;&#10;PROFESSIONAL SUMMARY&#10;...&#10;&#10;WORK EXPERIENCE&#10;..."
            style={{
              width: '100%', minHeight: 360, padding: '14px 16px',
              border: '1.5px solid var(--gray-200)', borderRadius: 10,
              fontSize: 13, fontFamily: 'monospace', lineHeight: 1.75,
              color: 'var(--gray-800)', background: 'white',
              resize: 'vertical', outline: 'none',
            }}
            onFocus={e => e.target.style.borderColor = 'var(--blue-400)'}
            onBlur={e => e.target.style.borderColor = 'var(--gray-200)'}
          />
          <div style={{ display: 'flex', gap: 10, marginTop: 16, justifyContent: 'flex-end' }}>
            <Button variant="ghost" onClick={() => { setPasteModal(null); setPasteText(''); }} size="sm">Cancel</Button>
            <Button variant="success" onClick={handleSaveCV} disabled={pasteLoading} size="sm">
              {pasteLoading ? '⏳ Saving...' : '💾 Save CV'}
            </Button>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ─── Request Row ──────────────────────────────────────────────────────────────
function RequestRow({ req, t, onStatusChange, onGeneratePrompt, onCopyPrompt, onOpenPaste, onDelete, navigate }) {
  const [expanded, setExpanded] = useState(false);
  const d = req.formData || {};
  const statusInfo = STATUS_LABELS[req.status] || STATUS_LABELS.pending;

  const formatDate = (iso) => {
    try { return new Date(iso).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }); }
    catch { return iso; }
  };

  return (
    <Card style={{ padding: '24px 28px', border: `1px solid ${statusInfo.color}22` }}>
      {/* ── Row header ── */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12, flexWrap: 'wrap', gap: 10 }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 5, flexWrap: 'wrap' }}>
            <h3 style={{ fontSize: 18, fontWeight: 800, color: 'var(--gray-900)' }}>{d.name || '—'}</h3>
            <span style={{
              fontSize: 11, fontWeight: 700, padding: '2px 10px', borderRadius: 20,
              background: statusInfo.bg, color: statusInfo.color, whiteSpace: 'nowrap',
            }}>{statusInfo.label}</span>
            {d.experienceLevel && (
              <span style={{ fontSize: 11, fontWeight: 700, padding: '2px 10px', borderRadius: 20, background: 'var(--gray-100)', color: 'var(--gray-600)' }}>
                {d.experienceLevel.toUpperCase()}
              </span>
            )}
          </div>
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <Meta icon="📁" val={d.field} />
            <Meta icon="🎯" val={d.jobTarget} />
            <Meta icon="⏱" val={d.yearsExp ? `${d.yearsExp} yrs` : null} />
            <Meta icon="🌐" val={req.lang?.toUpperCase()} />
            <Meta icon="📅" val={formatDate(req.createdAt)} />
            {d.email && <Meta icon="✉️" val={d.email} />}
          </div>
        </div>

        {/* Expand toggle */}
        <button
          onClick={() => setExpanded(e => !e)}
          style={{ background: 'var(--gray-100)', border: 'none', borderRadius: 8, padding: '6px 12px', cursor: 'pointer', fontSize: 13, fontWeight: 600, color: 'var(--gray-600)', fontFamily: 'inherit' }}
        >
          {expanded ? '▲ Less' : '▼ Details'}
        </button>
      </div>

      {/* ── Expanded data ── */}
      {expanded && (
        <div style={{
          background: 'var(--gray-50)', borderRadius: 12, padding: '16px 20px',
          marginBottom: 16, fontSize: 13, lineHeight: 1.8,
        }}>
          <DataField label="Target Job" val={d.jobTarget} />
          <DataField label="Experience" val={d.expDesc} multiline />
          <DataField label="Achievement" val={d.achievement} multiline />
          <DataField label="Skills" val={(d.skills || []).join(', ')} />
          <DataField label="Education" val={d.education} />
          <DataField label="CV Style" val={d.cvStyle} />
          {d.tailored === 'yes' && d.jobDesc && <DataField label="Job Description" val={d.jobDesc} multiline />}
        </div>
      )}

      {/* ── Action buttons ── */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>

        {/* Status flow buttons */}
        {req.status === 'pending' && (
          <ActionBtn color="var(--blue-600)" bg="var(--blue-50)" onClick={() => onStatusChange(req.id, 'in_review')}>
            🔍 Mark In Review
          </ActionBtn>
        )}

        {/* Always show prompt buttons */}
        <ActionBtn color="var(--blue-700)" bg="var(--blue-50)" onClick={() => onGeneratePrompt(req)}>
          👁 View Prompt
        </ActionBtn>
        <ActionBtn color="#059669" bg="#f0fdf4" onClick={() => onCopyPrompt(req)}>
          📋 Copy Prompt
        </ActionBtn>

        {/* Paste CV */}
        <ActionBtn color="#7c3aed" bg="#f5f3ff" onClick={() => onOpenPaste(req)}>
          📝 {req.cvResult ? 'Update CV' : 'Paste CV'}
        </ActionBtn>

        {/* Send to User */}
        {req.cvResult && req.status !== 'delivered' && (
          <ActionBtn color="var(--green-600)" bg="var(--green-50)" onClick={() => onStatusChange(req.id, 'delivered')}>
            📩 Send to User
          </ActionBtn>
        )}

        {/* View final CV */}
        {req.cvResult && (
          <ActionBtn color="var(--gray-600)" bg="var(--gray-100)" onClick={() => navigate(`/cv/${req.id}`)}>
            👀 Preview CV
          </ActionBtn>
        )}

        {/* WhatsApp */}
        {d.email || d.name ? (
          <a
            href={`https://wa.me/?text=${encodeURIComponent(`Hello ${d.name || ''}, your CV is ready! View it at: [link]`)}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 5,
              padding: '7px 14px', borderRadius: 8, fontSize: 13, fontWeight: 600,
              background: '#dcfce7', color: '#15803d', textDecoration: 'none',
              border: 'none', cursor: 'pointer',
            }}
          >
            💬 WhatsApp
          </a>
        ) : null}

        {/* Delete */}
        <button
          onClick={() => onDelete(req.id)}
          style={{
            marginInlineStart: 'auto', padding: '7px 12px', borderRadius: 8, fontSize: 12,
            background: 'var(--red-50)', color: 'var(--red-500)', border: 'none',
            cursor: 'pointer', fontWeight: 600, fontFamily: 'inherit',
          }}
        >
          🗑
        </button>
      </div>
    </Card>
  );
}

// ─── Small helpers ────────────────────────────────────────────────────────────
function Meta({ icon, val }) {
  if (!val) return null;
  return (
    <span style={{ fontSize: 13, color: 'var(--gray-500)', display: 'flex', alignItems: 'center', gap: 3 }}>
      {icon} {val}
    </span>
  );
}

function DataField({ label, val, multiline }) {
  if (!val) return null;
  return (
    <div style={{ marginBottom: 8 }}>
      <span style={{ fontWeight: 700, color: 'var(--gray-600)', marginInlineEnd: 6 }}>{label}:</span>
      {multiline
        ? <p style={{ color: 'var(--gray-700)', marginTop: 2, whiteSpace: 'pre-wrap' }}>{val}</p>
        : <span style={{ color: 'var(--gray-700)' }}>{val}</span>
      }
    </div>
  );
}

function ActionBtn({ children, onClick, color, bg }) {
  const [hov, setHov] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        padding: '7px 14px', borderRadius: 8, border: 'none',
        fontSize: 13, fontWeight: 600, cursor: 'pointer',
        background: hov ? color : bg,
        color: hov ? 'white' : color,
        transition: 'all 0.18s', fontFamily: 'inherit',
        display: 'inline-flex', alignItems: 'center', gap: 4,
      }}
    >
      {children}
    </button>
  );
}

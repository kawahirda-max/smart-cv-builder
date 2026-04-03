import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLang } from '../i18n';
import { Button, Input, Toast } from '../components/ui';
import { adminAPI } from '../utils/api';

export default function AdminLoginPage() {
  const { t, isRTL } = useLang();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async () => {
    if (!username || !password) { setError(t('errorRequired')); return; }
    setLoading(true);
    setError('');
    try {
      const res = await adminAPI.login(username, password);
      localStorage.setItem('adminToken', res.data.token);
      navigate('/admin');
    } catch {
      setError(t('adminInvalidCreds'));
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e) => { if (e.key === 'Enter') handleLogin(); };

  return (
    <div style={{
      minHeight: '100vh', background: 'var(--gray-50)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: 24, direction: isRTL ? 'rtl' : 'ltr',
    }}>
      <div style={{
        background: 'white', borderRadius: 20, padding: '48px 40px',
        maxWidth: 420, width: '100%',
        boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
        border: '1px solid var(--gray-100)',
        animation: 'fadeInUp 0.4s ease',
      }}>
        {/* Lock icon */}
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <div style={{
            width: 60, height: 60, borderRadius: '50%',
            background: 'var(--blue-50)', border: '2px solid var(--blue-200)',
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 26, marginBottom: 16,
          }}>🔐</div>
          <h1 style={{ fontSize: 24, fontWeight: 900, color: 'var(--gray-900)', marginBottom: 6 }}>{t('adminLoginTitle')}</h1>
          <p style={{ fontSize: 14, color: 'var(--gray-500)' }}>{t('adminLoginSubtitle')}</p>
        </div>

        {error && (
          <div style={{
            background: 'var(--red-50)', border: '1px solid var(--red-100)',
            color: 'var(--red-500)', borderRadius: 10, padding: '12px 16px',
            fontSize: 14, fontWeight: 500, marginBottom: 20,
          }}>
            ⚠️ {error}
          </div>
        )}

        <Input
          label={t('adminUsername')}
          value={username}
          onChange={setUsername}
          placeholder="admin"
          required
        />
        <Input
          label={t('adminPassword')}
          value={password}
          onChange={setPassword}
          placeholder="••••••••"
          type="password"
          required
        />

        <div onKeyDown={handleKey}>
          <Button variant="primary" onClick={handleLogin} disabled={loading} fullWidth size="lg">
            {loading ? '⏳ Logging in...' : t('btnLogin')}
          </Button>
        </div>

        <p style={{ textAlign: 'center', fontSize: 12, color: 'var(--gray-400)', marginTop: 20 }}>
          admin / admin123
        </p>
      </div>
    </div>
  );
}

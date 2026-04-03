import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLang } from '../i18n';
import { Button, Input, Textarea, Select, Toast } from '../components/ui';
import SubmissionSuccess from '../components/ui/SubmissionSuccess';
import { requestsAPI } from '../utils/api';

// Steps config
const STEP_IDS = ['intro', 'jobTarget', 'experience', 'achievement', 'skills', 'education', 'tailoring', 'style'];

export default function BuilderPage() {
  const { t, isRTL } = useLang();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    name: '', email: '', field: '', yearsExp: '',
    experienceLevel: '',
    jobTarget: '', expDesc: '', achievement: '',
    skills: [], education: '', tailored: 'no',
    jobDesc: '', cvStyle: 'modern',
  });
  const [skillInput, setSkillInput] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [submittedName, setSubmittedName] = useState('');

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const update = (key, val) => {
    setForm(f => ({ ...f, [key]: val }));
    if (errors[key]) setErrors(e => ({ ...e, [key]: null }));
  };

  const validate = () => {
    const e = {};
    if (step === 0) {
      if (!form.name.trim()) e.name = t('errorRequired');
      if (!form.field) e.field = t('errorRequired');
      if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = t('errorInvalidEmail');
    }
    if (step === 1 && !form.jobTarget.trim()) e.jobTarget = t('errorRequired');
    if (step === 2 && !form.expDesc.trim()) e.expDesc = t('errorRequired');
    if (step === 4 && form.skills.length === 0) e.skills = t('errorRequired');
    if (step === 7 && !form.cvStyle) e.cvStyle = t('errorRequired');
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => {
    if (!validate()) return;
    if (step < STEP_IDS.length - 1) setStep(s => s + 1);
    else handleSubmit();
  };

  const prev = () => {
    if (step > 0) setStep(s => s - 1);
    else navigate('/');
  };

  const addSkill = (skill) => {
    if (!skill.trim() || form.skills.includes(skill)) return;
    update('skills', [...form.skills, skill]);
    setSkillInput('');
  };

  const removeSkill = (s) => update('skills', form.skills.filter(x => x !== s));

  const toggleSkill = (s) => {
    if (form.skills.includes(s)) removeSkill(s);
    else addSkill(s);
  };

  const handleSubmit = async () => {
    setLoading(true);
    const lang = localStorage.getItem('cvLang') || 'en';
    try {
      const res = await requestsAPI.create(form, lang);
      const id = res.data.request.id;
      const requests = JSON.parse(localStorage.getItem('myRequests') || '[]');
      requests.push(id);
      localStorage.setItem('myRequests', JSON.stringify(requests));
      setSubmittedName(form.name);
      setSubmitted(true);
    } catch {
      showToast('Failed to submit. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const stepKeys = [
    t('stepAboutYou'), t('stepJobTarget'), t('stepExperience'),
    t('stepAchievements'), t('stepSkills'), t('stepEducation'),
    t('stepTailoring'), t('stepStyle'),
  ];

  // WhatsApp confirmation screen shown after successful submission
  if (submitted) {
    return <SubmissionSuccess name={submittedName} t={t} isRTL={isRTL} navigate={navigate} />;
  }

  return (
    <div style={{ background: 'var(--gray-50)', minHeight: '100vh', padding: '40px 20px' }}>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <div style={{ maxWidth: 680, margin: '0 auto' }}>
        {/* Progress dots */}
        <div style={{ display: 'flex', gap: 6, justifyContent: 'center', marginBottom: 32 }}>
          {STEP_IDS.map((_, i) => (
            <div key={i} style={{
              height: 8, borderRadius: 4,
              width: i === step ? 28 : 8,
              background: i < step ? 'var(--green-500)' : i === step ? 'var(--blue-600)' : 'var(--gray-200)',
              transition: 'all 0.3s',
            }} />
          ))}
        </div>

        {/* Step indicator */}
        <p style={{ textAlign: 'center', fontSize: 13, fontWeight: 600, color: 'var(--gray-400)', marginBottom: 24 }}>
          {step + 1} / {STEP_IDS.length} — {stepKeys[step]}
        </p>

        {/* Card */}
        <div style={{
          background: 'white', borderRadius: 20, padding: '48px 52px',
          boxShadow: 'var(--card-shadow)', border: '1px solid var(--gray-100)',
          animation: 'fadeInUp 0.35s ease',
          direction: isRTL ? 'rtl' : 'ltr',
        }}>
          {step === 0 && <Step1 form={form} update={update} errors={errors} t={t} />}
          {step === 1 && <Step2 form={form} update={update} errors={errors} t={t} />}
          {step === 2 && <Step3 form={form} update={update} errors={errors} t={t} />}
          {step === 3 && <Step4 form={form} update={update} errors={errors} t={t} />}
          {step === 4 && <Step5 form={form} skillInput={skillInput} setSkillInput={setSkillInput} addSkill={addSkill} removeSkill={removeSkill} toggleSkill={toggleSkill} errors={errors} t={t} />}
          {step === 5 && <Step6 form={form} update={update} errors={errors} t={t} />}
          {step === 6 && <Step7 form={form} update={update} t={t} />}
          {step === 7 && <Step8 form={form} update={update} errors={errors} t={t} />}

          {/* Navigation */}
          <div style={{ display: 'flex', gap: 12, marginTop: 36, justifyContent: 'center' }}>
            <Button variant="ghost" onClick={prev}>{t('btnBack')}</Button>
            {step < STEP_IDS.length - 1 ? (
              <Button variant="primary" onClick={next} style={{ minWidth: 140 }}>
                {t('btnNext')} →
              </Button>
            ) : (
              <Button variant="success" onClick={next} disabled={loading} style={{ minWidth: 200 }}>
                {loading ? '⏳ Submitting...' : t('btnSubmit')}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Step Components ──────────────────────────────────────────────────────────
function StepHeader({ question, subtitle }) {
  return (
    <div style={{ textAlign: 'center', marginBottom: 32 }}>
      <h2 style={{ fontSize: 26, fontWeight: 900, color: 'var(--gray-900)', marginBottom: 8, lineHeight: 1.3 }}>{question}</h2>
      <p style={{ fontSize: 15, color: 'var(--gray-500)' }}>{subtitle}</p>
    </div>
  );
}

function Step1({ form, update, errors, t }) {
  const expLevels = [
    { val: 'junior', icon: '🌱', label: t('levelJunior') || 'Junior (0–2 yrs)' },
    { val: 'mid',    icon: '⚡', label: t('levelMid')    || 'Mid-Level (3–6 yrs)' },
    { val: 'senior', icon: '🏆', label: t('levelSenior') || 'Senior (7+ yrs)' },
  ];
  return (
    <>
      <StepHeader question={t('builderStep1Q')} subtitle={t('builderStep1Sub')} />
      <Input
        label={t('labelFullName')}
        value={form.name}
        onChange={v => update('name', v)}
        placeholder={t('phName') || 'e.g. Ahmed Mohammed — your full legal name'}
        error={errors.name}
        required
      />
      <Input
        label={t('labelEmail')}
        value={form.email}
        onChange={v => update('email', v)}
        placeholder="e.g. ahmed@email.com — we'll send updates here"
        type="email"
        error={errors.email}
      />
      <Select
        label={t('labelField')}
        value={form.field}
        onChange={v => update('field', v)}
        options={t('fields')}
        placeholder={t('phField')}
        error={errors.field}
        required
      />
      <Input
        label={t('labelYearsExp')}
        value={form.yearsExp}
        onChange={v => update('yearsExp', v)}
        placeholder="e.g. 5 — include internships and freelance"
        type="number"
        min="0"
        max="60"
      />

      {/* Experience Level — new field */}
      <div style={{ marginBottom: 8 }}>
        <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: 'var(--gray-600)', marginBottom: 10 }}>
          {t('labelExpLevel') || 'Experience Level'} <span style={{ color: 'var(--red-500)' }}>*</span>
        </label>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10 }}>
          {expLevels.map(lvl => (
            <button
              key={lvl.val}
              type="button"
              onClick={() => update('experienceLevel', lvl.val)}
              style={{
                padding: '14px 10px', borderRadius: 12, border: '2px solid',
                borderColor: form.experienceLevel === lvl.val ? 'var(--blue-500)' : 'var(--gray-200)',
                background: form.experienceLevel === lvl.val ? 'var(--blue-50)' : 'white',
                cursor: 'pointer', textAlign: 'center', transition: 'all 0.2s',
                fontFamily: 'inherit',
              }}
            >
              <div style={{ fontSize: 22, marginBottom: 4 }}>{lvl.icon}</div>
              <div style={{ fontSize: 12, fontWeight: 700, color: form.experienceLevel === lvl.val ? 'var(--blue-700)' : 'var(--gray-600)' }}>
                {lvl.label}
              </div>
            </button>
          ))}
        </div>
        {errors.experienceLevel && <p style={{ fontSize: 12, color: 'var(--red-500)', marginTop: 6 }}>{errors.experienceLevel}</p>}
      </div>
    </>
  );
}

function Step2({ form, update, errors, t }) {
  return (
    <>
      <StepHeader question={t('builderStep2Q')} subtitle={t('builderStep2Sub')} />
      <Input
        label={t('labelTargetJob')}
        value={form.jobTarget}
        onChange={v => update('jobTarget', v)}
        placeholder="e.g. Senior Software Engineer — be as specific as possible"
        error={errors.jobTarget}
        required
      />
    </>
  );
}

function Step3({ form, update, errors, t }) {
  return (
    <>
      <StepHeader question={t('builderStep3Q')} subtitle={t('builderStep3Sub')} />
      <Textarea
        label={t('labelExpDesc')}
        value={form.expDesc}
        onChange={v => update('expDesc', v)}
        placeholder="e.g. Led a team of 8 engineers at TechCorp (2021–2024). Built a payments system handling $2M/month. Reduced deployment time by 60% through CI/CD automation..."
        error={errors.expDesc}
        required
        rows={5}
      />
    </>
  );
}

function Step4({ form, update, errors, t }) {
  return (
    <>
      <StepHeader question={t('builderStep4Q')} subtitle={t('builderStep4Sub')} />
      <Textarea
        label={t('labelAchievement')}
        value={form.achievement}
        onChange={v => update('achievement', v)}
        placeholder="e.g. Grew organic traffic by 220% in 4 months, generating $500K in new pipeline. Received company-wide 'Excellence Award' Q3 2023..."
        error={errors.achievement}
        rows={4}
      />
    </>
  );
}

function Step5({ form, skillInput, setSkillInput, addSkill, removeSkill, toggleSkill, errors, t }) {
  return (
    <>
      <StepHeader question={t('builderStep5Q')} subtitle={t('builderStep5Sub')} />
      <div style={{ marginBottom: 16 }}>
        <div style={{ display: 'flex', gap: 8 }}>
          <input
            value={skillInput}
            onChange={e => setSkillInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addSkill(skillInput); } }}
            placeholder={t('phSkill')}
            style={{
              flex: 1, padding: '12px 14px', border: '1.5px solid var(--gray-200)',
              borderRadius: 10, fontSize: 15, outline: 'none', fontFamily: 'inherit',
            }}
          />
          <Button variant="primary" onClick={() => addSkill(skillInput)} size="sm">+</Button>
        </div>
        {errors.skills && <p style={{ fontSize: 12, color: 'var(--red-500)', marginTop: 4 }}>{errors.skills}</p>}
      </div>

      {/* Suggestions */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
        {(t('skillSuggestions') || []).map(s => (
          <button
            key={s}
            onClick={() => toggleSkill(s)}
            style={{
              padding: '7px 14px', borderRadius: 20, fontSize: 13, fontWeight: 600,
              cursor: 'pointer', border: '1.5px solid',
              background: form.skills.includes(s) ? 'var(--blue-600)' : 'white',
              color: form.skills.includes(s) ? 'white' : 'var(--gray-600)',
              borderColor: form.skills.includes(s) ? 'var(--blue-600)' : 'var(--gray-200)',
              transition: 'all 0.2s', fontFamily: 'inherit',
            }}
          >
            {form.skills.includes(s) ? '✓ ' : '+ '}{s}
          </button>
        ))}
      </div>

      {/* Selected */}
      {form.skills.length > 0 && (
        <div>
          <p style={{ fontSize: 12, fontWeight: 700, color: 'var(--gray-500)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 8 }}>Selected ({form.skills.length})</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {form.skills.map(s => (
              <span key={s} style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                background: 'var(--blue-50)', color: 'var(--blue-700)',
                border: '1px solid var(--blue-200)', borderRadius: 20,
                padding: '5px 12px', fontSize: 13, fontWeight: 600,
              }}>
                {s}
                <button onClick={() => removeSkill(s)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--blue-400)', fontSize: 14, lineHeight: 1, padding: 0 }}>×</button>
              </span>
            ))}
          </div>
        </div>
      )}
    </>
  );
}

function Step6({ form, update, errors, t }) {
  return (
    <>
      <StepHeader question={t('builderStep6Q')} subtitle={t('builderStep6Sub')} />
      <Textarea label={t('labelEducation')} value={form.education} onChange={v => update('education', v)} placeholder={t('phEducation')} error={errors.education} rows={4} />
    </>
  );
}

function Step7({ form, update, t }) {
  const options = [
    { val: 'no', icon: '📄', label: t('labelGeneralCV') },
    { val: 'yes', icon: '🎯', label: t('labelTailoredCV') },
  ];
  return (
    <>
      <StepHeader question={t('builderStep7Q')} subtitle={t('builderStep7Sub')} />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 20 }}>
        {options.map(o => (
          <button
            key={o.val}
            onClick={() => update('tailored', o.val)}
            style={{
              padding: '20px 16px', borderRadius: 14, border: '2px solid',
              borderColor: form.tailored === o.val ? 'var(--blue-500)' : 'var(--gray-200)',
              background: form.tailored === o.val ? 'var(--blue-50)' : 'white',
              cursor: 'pointer', textAlign: 'center', transition: 'all 0.2s',
              fontFamily: 'inherit',
            }}
          >
            <div style={{ fontSize: 28, marginBottom: 8 }}>{o.icon}</div>
            <div style={{ fontSize: 14, fontWeight: 700, color: form.tailored === o.val ? 'var(--blue-700)' : 'var(--gray-700)' }}>{o.label}</div>
          </button>
        ))}
      </div>
      {form.tailored === 'yes' && (
        <Textarea label={t('labelJobDesc')} value={form.jobDesc} onChange={v => update('jobDesc', v)} placeholder={t('phJobDesc')} rows={5} />
      )}
    </>
  );
}

function Step8({ form, update, errors, t }) {
  const styles_data = [
    { val: 'formal', icon: '🏛️', label: t('styleFormal'), desc: t('styleFormalDesc') },
    { val: 'modern', icon: '✨', label: t('styleModern'), desc: t('styleModernDesc') },
    { val: 'creative', icon: '🎨', label: t('styleCreative'), desc: t('styleCreativeDesc') },
  ];
  return (
    <>
      <StepHeader question={t('builderStep8Q')} subtitle={t('builderStep8Sub')} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
        {styles_data.map(s => (
          <button
            key={s.val}
            onClick={() => update('cvStyle', s.val)}
            style={{
              padding: '24px 16px', borderRadius: 14, border: '2px solid',
              borderColor: form.cvStyle === s.val ? 'var(--blue-500)' : 'var(--gray-200)',
              background: form.cvStyle === s.val ? 'var(--blue-50)' : 'white',
              cursor: 'pointer', textAlign: 'center', transition: 'all 0.2s',
              fontFamily: 'inherit',
            }}
          >
            <div style={{ fontSize: 32, marginBottom: 10 }}>{s.icon}</div>
            <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 4, color: form.cvStyle === s.val ? 'var(--blue-700)' : 'var(--gray-800)' }}>{s.label}</div>
            <div style={{ fontSize: 12, color: 'var(--gray-400)' }}>{s.desc}</div>
          </button>
        ))}
      </div>
      {errors.cvStyle && <p style={{ fontSize: 12, color: 'var(--red-500)', marginTop: 8, textAlign: 'center' }}>{errors.cvStyle}</p>}
    </>
  );
}

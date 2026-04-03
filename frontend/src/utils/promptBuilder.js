export function buildAIPrompt(request) {
  const d = request.formData;

  // Map level to coaching note
  const levelNote = {
    junior: 'IMPORTANT: This is a Junior-level candidate. Emphasize potential, learning speed, academic results, and any internships or projects.',
    mid: 'IMPORTANT: This is a Mid-level candidate. Balance technical skills with demonstrated impact and ownership of projects.',
    senior: 'IMPORTANT: This is a Senior-level candidate. Emphasize leadership, strategic impact, quantified results, and cross-team influence.',
  }[d.experienceLevel] || '';

  return `You are a world-class HR expert, executive career coach, and ATS optimization specialist.

Your task: Write a highly professional, ATS-optimized CV that will pass automated screening AND impress human hiring managers.

=============================
CORE WRITING RULES
=============================
- Lead every bullet with a STRONG action verb (Spearheaded, Engineered, Drove, Accelerated, Reduced, Grew, Launched, Optimized...)
- Quantify every result where possible (%, $, time saved, team size, user count...)
- Focus exclusively on ACHIEVEMENTS and IMPACT — NOT daily duties or responsibilities
- Be concise, punchy, and high-impact — no filler phrases
- Avoid: "responsible for", "worked on", "helped with", "assisted in"
- Mirror keywords from the target job title for ATS matching
- Tailor tone to the CV style: Formal = precise & corporate | Modern = clean & confident | Creative = bold & distinctive
${levelNote}

=============================
CANDIDATE DATA
=============================
Name: ${d.name || '—'}
Email: ${d.email || '—'}
Field: ${d.field || '—'}
Years of Experience: ${d.yearsExp || '—'}
Experience Level: ${d.experienceLevel ? d.experienceLevel.charAt(0).toUpperCase() + d.experienceLevel.slice(1) : 'Not specified'}
Target Job Title: ${d.jobTarget || '—'}

Work Experience Description:
${d.expDesc || '—'}

Biggest Professional Achievement:
${d.achievement || '—'}

Key Skills:
${(d.skills || []).join(', ') || '—'}

Education:
${d.education || '—'}

CV Style Preference: ${d.cvStyle ? d.cvStyle.charAt(0).toUpperCase() + d.cvStyle.slice(1) : 'Modern'}
Output Language: ${request.lang === 'ar' ? 'Arabic' : request.lang === 'ku' ? 'Kurdish (Sorani)' : 'English'}
${
  d.tailored === 'yes' && d.jobDesc
    ? `\n=============================\nTAILOR FOR THIS SPECIFIC JOB:\n=============================\n${d.jobDesc}\n\nMatch the CV structure and keywords to this job description precisely.`
    : '\nNote: Write a strong general-purpose professional CV optimized for the stated target role.'
}

=============================
REQUIRED OUTPUT STRUCTURE
=============================
1. PROFESSIONAL SUMMARY
   — 3–4 lines. Hook the reader. Mention years of experience, field, top strength, and career goal.

2. WORK EXPERIENCE
   — Job title | Company (if known) | Duration (estimate if unknown)
   — 3–5 bullet points per role, each starting with a strong verb
   — Quantify results wherever possible

3. KEY SKILLS
   — Group into 2–3 categories if relevant (e.g. Technical, Management, Languages)
   — Include ATS-friendly keywords for the target role

4. EDUCATION
   — Degree | Institution | Year

5. KEY ACHIEVEMENT (highlight box)
   — Pull out the single most impressive achievement as a standalone callout

=============================
FORMAT INSTRUCTIONS
=============================
- Return clean plain text only
- Section headers in ALL CAPS
- Use bullet points (•) throughout
- Ready to hand directly to a hiring manager`;
}

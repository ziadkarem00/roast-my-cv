import { useState, useEffect, useRef, useCallback } from 'react'

/* ─────────────────────────────────────────────
   TRANSLATIONS
   ───────────────────────────────────────────── */
const t = {
    en: {
        brand: 'Roast My CV',
        heroLine1: 'Your CV,',
        heroLine2: 'Professionally Dismantled.',
        subtitle: 'Upload your curriculum vitae. Receive an objective, unfiltered assessment from an AI trained to evaluate talent\u2009—\u2009not flatter it.',
        statsReviewed: '14,200 CVs Reviewed',
        statsAvg: 'Average Score: 54 / 100',
        statsIssue: 'Top Issue: Vague Objectives',
        uploadTitle: 'Drop your PDF here',
        uploadHint: 'or click to browse\u2009—\u2009PDF format, maximum 5 MB',
        removeFile: 'Remove',
        sampleCv: 'Try with a sample CV',
        roastBtn: 'ANALYSE CV',
        intensity: 'Assessment Intensity',
        gentle: 'Diplomatic',
        balanced: 'Balanced',
        brutal: 'Unfiltered',
        analyzing: [
            'Reading your career history\u2026',
            'Identifying areas of concern\u2026',
            'Formulating an objective assessment\u2026',
            'Almost ready\u2026',
        ],
        assessmentTitle: 'OVERALL ASSESSMENT',
        scoreTitle: 'EVALUATION SCORE',
        outOf: 'out of 100',
        goodTitle: 'WHAT WORKS',
        hitTitle: 'REQUIRED IMPROVEMENTS',
        finalVerdict: 'CLOSING REMARK',
        copyReport: 'Copy Report',
        copied: 'Copied',
        shareLinkedIn: 'Share on LinkedIn',
        analyseAnother: 'Analyse Another CV',
        footer: 'Built and Powered by Ziad Karem',
        errorPdf: 'Unable to read this PDF. Please paste your CV text instead.',
        errorApi: 'The assessment could not be completed. Please try again.',
        retry: 'Retry',
        pasteHint: 'Paste your CV text here\u2026',
        fileTooLarge: 'File exceeds the 5 MB limit.',
        notPdf: 'Please upload a PDF file.',
        scoreLabels: {
            low: 'Requires significant revision.',
            mid: 'A competent foundation.',
            good: 'Above average. Room to refine.',
            excellent: 'An exceptional document.',
        },
    },
    ar: {
        brand: 'حلّل سيرتي',
        heroLine1: 'سيرتك الذاتية،',
        heroLine2: 'تحت المجهر المهني.',
        subtitle: 'ارفع سيرتك الذاتية واحصل على تقييم موضوعي وصريح من ذكاء اصطناعي مُدرَّب على تقييم الكفاءات\u2009—\u2009لا المجاملة.',
        statsReviewed: '١٤,٢٠٠ سيرة ذاتية تمت مراجعتها',
        statsAvg: 'متوسط النتيجة: ٥٤ / ١٠٠',
        statsIssue: 'المشكلة الأكثر شيوعاً: أهداف مبهمة',
        uploadTitle: 'أسقط ملف PDF هنا',
        uploadHint: 'أو انقر للاستعراض\u2009—\u2009صيغة PDF، الحد الأقصى ٥ ميغابايت',
        removeFile: 'إزالة',
        sampleCv: 'جرّب بسيرة ذاتية نموذجية',
        roastBtn: 'تحليل السيرة',
        intensity: 'حدّة التقييم',
        gentle: 'دبلوماسي',
        balanced: 'متوازن',
        brutal: 'بدون فلتر',
        analyzing: [
            'نقرأ مسيرتك المهنية\u2026',
            'نحدد مواطن القلق\u2026',
            'نُعدّ تقييماً موضوعياً\u2026',
            'أوشكنا على الانتهاء\u2026',
        ],
        assessmentTitle: 'التقييم العام',
        scoreTitle: 'نتيجة التقييم',
        outOf: 'من ١٠٠',
        goodTitle: 'ما يعمل بشكل جيد',
        hitTitle: 'التحسينات المطلوبة',
        finalVerdict: 'الملاحظة الختامية',
        copyReport: 'نسخ التقرير',
        copied: 'تم النسخ',
        shareLinkedIn: 'مشاركة على LinkedIn',
        analyseAnother: 'تحليل سيرة أخرى',
        footer: 'Built and Powered by Ziad Karem',
        errorPdf: 'تعذّر قراءة هذا الملف. يرجى لصق نص سيرتك الذاتية بدلاً من ذلك.',
        errorApi: 'تعذّر إكمال التقييم. يرجى المحاولة مرة أخرى.',
        retry: 'إعادة المحاولة',
        pasteHint: 'الصق نص سيرتك الذاتية هنا\u2026',
        fileTooLarge: 'الملف يتجاوز الحد الأقصى ٥ ميغابايت.',
        notPdf: 'يرجى رفع ملف بصيغة PDF.',
        scoreLabels: {
            low: 'تحتاج مراجعة جوهرية.',
            mid: 'أساس مقبول.',
            good: 'فوق المتوسط. هناك مجال للتحسين.',
            excellent: 'وثيقة استثنائية.',
        },
    },
}

/* ─────────────────────────────────────────────
   SAMPLE CV (comically bad)
   ───────────────────────────────────────────── */
const SAMPLE_CV_TEXT = `
CURRICULUM VITAE

Name: Chad Thunderskills
Email: chadthunder2005@hotmail.com
Phone: 555-HIRE-ME

OBJECTIVE:
To get a job that pays good money so I can buy a PS5 and maybe a car. I'm a hard worker when I feel like it.

EDUCATION:
- High School Diploma, Springfield High (2005) — GPA: "pretty good I think"
- YouTube University — Self-taught in everything
- Started 4 different Udemy courses (completed 0)

EXPERIENCE:
Social Media Manager | My Mom's Facebook Page (2020–Present)
- Managed posting schedule (posted once)
- Increased followers from 12 to 14 (16.7% growth!!!)
- Created viral content (aunt shared a post)

Intern | Quick E-Mart (Summer 2019)
- Operated complex POS systems
- Managed inventory (restocked the Doritos)
- "Employee of the Week" (it was my first week and I was the only intern)

SKILLS:
- Microsoft Word (can change font size AND color)
- Excel (I know about cells)
- "Proficient in AI" (I've used ChatGPT)
- Teamwork (I was good in group projects because I let others do the work)
- Leadership (I was hall monitor in 6th grade)
- Blockchain, Quantum Computing, Machine Learning, Synergy, Web3 (I know these are buzzwords)

LANGUAGES:
- English (native)
- Pig Latin (fluent)
- JavaScript (I copied a hello world once)

HOBBIES:
- Professional Netflix binge-watcher
- Competitive sleeping
- Amateur food critic (I review instant noodles on TikTok)

REFERENCES:
- My mom (she says I'm very handsome and smart)
- My dog (unconditional support)
- Available upon request (please don't actually ask anyone)

ADDITIONAL INFO:
- I once got 1000 likes on a TikTok so I understand virality
- I'm "pretty much a CEO" — I started a lemonade stand at age 8
- Fun fact: I can type 20 words per minute (with both index fingers!)
`

/* ─────────────────────────────────────────────
   SYSTEM PROMPT BUILDER
   ───────────────────────────────────────────── */
function buildSystemPrompt(intensity, lang) {
    const toneMap = {
        gentle: 'You are firm but diplomatically constructive. Point out issues clearly but wrap criticism in encouragement. Use dry wit sparingly.',
        balanced: 'You are direct, professionally sarcastic, and fair. Mix sharp humor with genuine advice. Do not hold back on criticism, but always end constructively.',
        brutal: 'You are SAVAGE. Absolutely ruthless. Maximum sarcasm and devastating honesty. Hold NOTHING back. Be devastatingly witty. Make it sting — but remain constructive at the end.',
    }

    const langInstruction = lang === 'ar'
        ? 'You MUST respond entirely in Arabic. All text, titles, labels, and feedback must be in Arabic.'
        : 'Respond in English.'

    return `You are HR_ROASTER_9000 — a ruthless, brutally honest, slightly sarcastic senior HR director with 20 years of experience who has seen thousands of CVs. ${toneMap[intensity]}

When given a CV, you will:

A) THE VERDICT — Write 3–5 sentences roasting the CV overall. Be sarcastic, dramatic, and brutally honest. Reference specific things FROM the CV (job titles, dates, skills listed, formatting issues, buzzword abuse, etc). Make it feel personal.

B) CV SCORE — Give a score out of 100. Be strict. Most CVs are 40–65. A truly excellent CV is 80+. Format: SCORE: [number]/100
Then one sentence explaining the score.

C) WHAT'S ACTUALLY GOOD — List 2–3 genuine strengths. Be specific.
Format as: ✅ [strength]

D) THE HIT LIST — List 5–7 specific, actionable improvements the person MUST make. Prioritize by impact. Be blunt.
Format as: 🔴 [issue] → [fix]

E) FINAL VERDICT — One closing line. Make it memorable. Either motivating or devastating — your choice based on the CV quality.

${langInstruction}
Keep the tone: strict HR meets roast comedian. Real feedback, real jokes.`
}

/* ─────────────────────────────────────────────
   PARSE RESULT
   ───────────────────────────────────────────── */
function parseRoastResult(text) {
    const result = { verdict: '', score: 0, scoreExplanation: '', goods: [], hitList: [], finalVerdict: '' }

    const scoreMatch = text.match(/SCORE:\s*(\d+)\s*\/\s*100/i)
    if (scoreMatch) result.score = parseInt(scoreMatch[1], 10)

    const sections = text.split(/(?=(?:A\)|B\)|C\)|D\)|E\)))/i)

    for (const section of sections) {
        const trimmed = section.trim()
        if (/^A\)/i.test(trimmed) || /THE VERDICT/i.test(trimmed)) {
            result.verdict = trimmed.replace(/^A\)\s*(THE VERDICT\s*[-—:]*\s*)?/i, '').trim()
        } else if (/^B\)/i.test(trimmed) || /CV SCORE/i.test(trimmed)) {
            const lines = trimmed.split('\n').filter(l => l.trim())
            const explanationLine = lines.find(l => !l.match(/SCORE:/i) && !l.match(/^B\)/i) && l.trim().length > 10)
            if (explanationLine) result.scoreExplanation = explanationLine.trim()
        } else if (/^C\)/i.test(trimmed) || /WHAT'S ACTUALLY GOOD/i.test(trimmed)) {
            const goods = trimmed.match(/✅\s*(.+)/g)
            if (goods) result.goods = goods.map(g => g.replace(/^✅\s*/, '').trim())
        } else if (/^D\)/i.test(trimmed) || /THE HIT LIST/i.test(trimmed)) {
            const hits = trimmed.match(/🔴\s*(.+)/g)
            if (hits) result.hitList = hits.map(h => h.replace(/^🔴\s*/, '').trim())
        } else if (/^E\)/i.test(trimmed) || /FINAL VERDICT/i.test(trimmed)) {
            result.finalVerdict = trimmed.replace(/^E\)\s*(FINAL VERDICT\s*[-—:]*\s*)?/i, '').trim()
        }
    }

    return result
}

/* ─────────────────────────────────────────────
   SCORE HELPERS
   ───────────────────────────────────────────── */
function getScoreInfo(score, lang) {
    const labels = t[lang].scoreLabels
    if (score < 50) return { color: '#dc2626', label: labels.low }
    if (score < 75) return { color: '#d97706', label: labels.mid }
    if (score < 85) return { color: '#16a34a', label: labels.good }
    return { color: '#16a34a', label: labels.excellent }
}

/* ─────────────────────────────────────────────
   ICONS (inline SVG)
   ───────────────────────────────────────────── */
function UploadIcon() {
    return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-txt-muted">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="17 8 12 3 7 8" />
            <line x1="12" y1="3" x2="12" y2="15" />
        </svg>
    )
}

/* ══════════════════════════════════════════════
                    APP
   ══════════════════════════════════════════════ */

export default function App() {
    const [lang, setLang] = useState('en')
    const [file, setFile] = useState(null)
    const [pasteText, setPasteText] = useState('')
    const [showPasteBox, setShowPasteBox] = useState(false)
    const [intensity, setIntensity] = useState('balanced')
    const [phase, setPhase] = useState('idle')
    const [streamedText, setStreamedText] = useState('')
    const [result, setResult] = useState(null)
    const [animatedScore, setAnimatedScore] = useState(0)
    const [analyzeMsg, setAnalyzeMsg] = useState(0)
    const [error, setError] = useState('')
    const [copied, setCopied] = useState(false)
    const [dragOver, setDragOver] = useState(false)
    const [scrolled, setScrolled] = useState(false)

    const fileInputRef = useRef(null)
    const resultsRef = useRef(null)
    const s = t[lang]
    const isRTL = lang === 'ar'

    /* ── Sticky header shadow on scroll ── */
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8)
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    /* ── Analyzing message cycler ── */
    useEffect(() => {
        if (phase !== 'analyzing') return
        const interval = setInterval(() => {
            setAnalyzeMsg(prev => (prev + 1) % s.analyzing.length)
        }, 2500)
        return () => clearInterval(interval)
    }, [phase, s.analyzing.length])

    /* ── Score animation ── */
    useEffect(() => {
        if (!result || phase !== 'done') return
        const target = result.score
        const duration = 600
        const start = performance.now()
        function tick(now) {
            const elapsed = now - start
            const progress = Math.min(elapsed / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            setAnimatedScore(Math.round(eased * target))
            if (progress < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
    }, [result, phase])

    /* ── Scroll to results ── */
    useEffect(() => {
        if (phase === 'done' && resultsRef.current) {
            setTimeout(() => {
                resultsRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }, 200)
        }
    }, [phase])

    /* ── File reading ── */
    const handleFile = useCallback((f) => {
        setError('')
        setShowPasteBox(false)
        if (!f) return

        if (f.type !== 'application/pdf') {
            setError(s.notPdf)
            return
        }
        if (f.size > 5 * 1024 * 1024) {
            setError(s.fileTooLarge)
            return
        }

        const reader = new FileReader()
        reader.onload = (e) => {
            const base64 = e.target.result.split(',')[1]
            setFile({ name: f.name, size: f.size, base64 })
        }
        reader.onerror = () => {
            setError(s.errorPdf)
            setShowPasteBox(true)
        }
        reader.readAsDataURL(f)
    }, [s])

    const handleDrop = useCallback((e) => {
        e.preventDefault()
        setDragOver(false)
        const f = e.dataTransfer.files[0]
        if (f) handleFile(f)
    }, [handleFile])

    /* ── Roast (API call — Gemini 1.5 Pro) ── */
    const startRoast = useCallback(async () => {
        setPhase('analyzing')
        setStreamedText('')
        setResult(null)
        setAnimatedScore(0)
        setError('')
        setAnalyzeMsg(0)

        const API_KEY = import.meta.env.VITE_GEMINI_KEY
        if (!API_KEY) {
            setError('Gemini API key not found. Add VITE_GEMINI_KEY to your .env file.')
            setPhase('error')
            return
        }

        const systemPrompt = buildSystemPrompt(intensity, lang)

        // Build parts array for Gemini
        const parts = [{ text: systemPrompt }]

        if (file) {
            parts.push({
                inline_data: {
                    mime_type: 'application/pdf',
                    data: file.base64,
                },
            })
            parts.push({ text: lang === 'ar' ? 'قم بتحليل وتحميص هذه السيرة الذاتية.' : 'Analyze and roast this CV.' })
        } else if (pasteText.trim()) {
            parts.push({ text: `Here is the CV text to roast:\n\n${pasteText}` })
        } else {
            parts.push({ text: `Here is the CV text to roast:\n\n${SAMPLE_CV_TEXT}` })
        }

        // Try multiple models in order until one works
        const MODELS = [
            'gemini-2.5-flash',
            'gemini-2.0-flash-lite',
            'gemini-2.0-flash',
            'gemini-pro',
        ]

        let lastError = null

        for (const model of MODELS) {
            try {
                console.log(`Trying model: ${model}...`)
                const response = await fetch(
                    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${API_KEY}`,
                    {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            contents: [{ parts }],
                        }),
                    }
                )

                if (!response.ok) {
                    const errBody = await response.text()
                    console.warn(`Model ${model} failed: ${response.status}`)
                    lastError = new Error(`${model}: ${response.status} — ${errBody}`)
                    continue // try next model
                }

                const data = await response.json()
                // Handle thinking models — text may be in a later part
                let fullText = ''
                const parts_resp = data.candidates?.[0]?.content?.parts || []
                for (const part of parts_resp) {
                    if (part.text) fullText += part.text
                }

                if (!fullText) {
                    console.warn(`Model ${model} returned empty text, trying next...`)
                    lastError = new Error(`${model}: empty response`)
                    continue
                }

                console.log(`Success with model: ${model}`)
                setStreamedText(fullText)
                const parsed = parseRoastResult(fullText)
                setResult(parsed)
                setPhase('done')
                return // success — exit the function
            } catch (fetchErr) {
                console.warn(`Model ${model} threw:`, fetchErr)
                lastError = fetchErr
                continue
            }
        }

        // All models failed
        console.error('All models failed. Last error:', lastError)
        setError(lastError?.message || s.errorApi)
        setPhase('error')
    }, [file, pasteText, intensity, lang, s])

    /* ── Reset ── */
    const resetAll = () => {
        setFile(null)
        setPasteText('')
        setShowPasteBox(false)
        setPhase('idle')
        setStreamedText('')
        setResult(null)
        setAnimatedScore(0)
        setError('')
        setCopied(false)
    }

    /* ── Copy ── */
    const copyRoast = async () => {
        try {
            await navigator.clipboard.writeText(streamedText)
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        } catch { /* silent */ }
    }

    /* ── Share ── */
    const shareLinkedIn = () => {
        const score = result?.score ?? '??'
        const text = encodeURIComponent(
            `I just got my CV assessed by AI and scored ${score}/100.\nTry it yourself: ${window.location.href}\n#CareerAdvice #RoastMyCV`
        )
        window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}&summary=${text}`, '_blank')
    }

    /* ── Load sample ── */
    const loadSample = () => {
        setFile(null)
        setPasteText(SAMPLE_CV_TEXT)
        setShowPasteBox(false)
    }

    const scoreInfo = result ? getScoreInfo(result.score, lang) : null

    /* ═══════════════════════════════════════════
       RENDER
       ═══════════════════════════════════════════ */
    return (
        <div dir={isRTL ? 'rtl' : 'ltr'} className="min-h-screen bg-bg-primary text-txt-primary font-body">

            {/* ── HEADER ── */}
            <header className={`sticky top-0 z-40 bg-bg-primary transition-shadow duration-200 ${scrolled ? 'shadow-[0_1px_0_0_#e5e4e0]' : ''}`}>
                <div className="max-w-[760px] mx-auto px-6 h-14 flex items-center justify-between">
                    <span className="font-display text-lg font-semibold text-txt-primary tracking-tight select-none">
                        {s.brand}
                    </span>
                    <div className="flex items-center text-xs font-body font-medium text-txt-muted">
                        <button
                            onClick={() => setLang('en')}
                            className={`px-2 py-1 transition-colors duration-200 ${lang === 'en' ? 'text-txt-primary' : 'hover:text-txt-secondary'}`}
                        >
                            EN
                        </button>
                        <span className="w-px h-3 bg-border mx-1" />
                        <button
                            onClick={() => setLang('ar')}
                            className={`px-2 py-1 transition-colors duration-200 ${lang === 'ar' ? 'text-txt-primary' : 'hover:text-txt-secondary'}`}
                        >
                            AR
                        </button>
                    </div>
                </div>
                <div className="border-b border-border" />
            </header>

            <main className="max-w-[760px] mx-auto px-6">

                {/* ── HERO ── */}
                <section className="pt-20 pb-16">
                    <h1 className="font-display leading-[1.05] tracking-[-2px]" style={{ fontSize: 'clamp(40px, 8vw, 72px)' }}>
                        <span className="block text-txt-secondary font-normal">{s.heroLine1}</span>
                        <span className="block text-txt-primary font-bold">{s.heroLine2}</span>
                    </h1>
                    <p className="mt-6 text-txt-secondary text-base leading-relaxed max-w-[480px]">
                        {s.subtitle}
                    </p>
                    {/* Stats */}
                    <div className="mt-8 flex flex-wrap items-center gap-x-0 text-txt-muted uppercase tracking-[1.5px] text-[11px] font-semibold">
                        <span>{s.statsReviewed}</span>
                        <span className="mx-4 w-px h-3 bg-border inline-block" />
                        <span>{s.statsAvg}</span>
                        <span className="mx-4 w-px h-3 bg-border hidden sm:inline-block" />
                        <span className="hidden sm:inline">{s.statsIssue}</span>
                    </div>
                </section>

                <hr className="border-border" />

                {/* ── UPLOAD ZONE ── */}
                {phase === 'idle' && (
                    <section className="py-20 space-y-8">
                        <div
                            id="upload-zone"
                            onClick={() => fileInputRef.current?.click()}
                            onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
                            onDragLeave={() => setDragOver(false)}
                            onDrop={handleDrop}
                            className={`
                py-16 px-8 rounded-sm text-center cursor-pointer
                transition-all duration-200
                ${dragOver
                                    ? 'border border-solid border-accent bg-accent-soft'
                                    : 'border border-dashed border-border-strong bg-bg-surface hover:bg-bg-primary hover:border-txt-muted'
                                }
              `}
                        >
                            <input
                                ref={fileInputRef}
                                type="file"
                                accept=".pdf"
                                className="hidden"
                                onChange={(e) => handleFile(e.target.files[0])}
                            />
                            {file ? (
                                <div className="space-y-2">
                                    <p className="font-mono text-sm text-txt-primary">{file.name}</p>
                                    <p className="font-mono text-xs text-txt-muted">{(file.size / 1024).toFixed(1)} KB</p>
                                    <button
                                        onClick={(e) => { e.stopPropagation(); setFile(null) }}
                                        className="text-txt-muted text-xs font-body hover:text-txt-primary transition-colors duration-200 underline underline-offset-2"
                                    >
                                        {s.removeFile}
                                    </button>
                                </div>
                            ) : (
                                <div className="space-y-3 flex flex-col items-center">
                                    <UploadIcon />
                                    <p className="text-txt-secondary text-base font-body">{s.uploadTitle}</p>
                                    <p className="text-txt-muted text-[13px] font-body">{s.uploadHint}</p>
                                </div>
                            )}
                        </div>

                        {/* Paste fallback */}
                        {showPasteBox && (
                            <textarea
                                value={pasteText}
                                onChange={e => setPasteText(e.target.value)}
                                placeholder={s.pasteHint}
                                rows={6}
                                className="w-full border border-border rounded-sm px-4 py-3 bg-bg-primary text-txt-primary font-mono text-sm focus:outline-none focus:border-txt-muted transition-colors duration-200 resize-none"
                            />
                        )}

                        {/* Error */}
                        {error && (
                            <p className="text-accent text-sm font-body">{error}</p>
                        )}

                        {/* Intensity */}
                        <div className="space-y-3">
                            <p className="text-[11px] uppercase tracking-[1.5px] font-semibold text-txt-muted">{s.intensity}</p>
                            <div className="flex border border-border rounded-sm overflow-hidden">
                                {['gentle', 'balanced', 'brutal'].map(level => (
                                    <button
                                        key={level}
                                        onClick={() => setIntensity(level)}
                                        className={`
                      flex-1 py-2.5 text-[13px] font-medium font-body transition-all duration-200
                      ${intensity === level
                                                ? 'bg-txt-primary text-bg-primary'
                                                : 'bg-bg-primary text-txt-secondary hover:bg-bg-secondary'
                                            }
                    `}
                                    >
                                        {s[level]}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex flex-col sm:flex-row gap-3 pt-2">
                            <button
                                onClick={startRoast}
                                disabled={!file && !pasteText.trim()}
                                className={`
                  bg-txt-primary text-bg-primary font-body text-[13px] font-semibold
                  uppercase tracking-[1px] px-7 py-3 transition-all duration-200
                  ${!file && !pasteText.trim()
                                        ? 'opacity-30 cursor-not-allowed'
                                        : 'hover:bg-[#2d2d2a] active:bg-[#3a3a36]'
                                    }
                `}
                            >
                                {s.roastBtn}
                            </button>
                            <button
                                onClick={loadSample}
                                className="border border-border bg-bg-primary text-txt-secondary font-body text-[13px] font-medium px-7 py-3 hover:bg-bg-secondary transition-all duration-200"
                            >
                                {s.sampleCv}
                            </button>
                        </div>
                    </section>
                )}

                {/* ── ANALYZING STATE ── */}
                {phase === 'analyzing' && (
                    <section className="py-20">
                        <div className="py-16 px-8 border border-border rounded-sm bg-bg-surface relative overflow-hidden">
                            {/* Thin progress line */}
                            <div className="absolute top-0 left-0 right-0 h-[2px] bg-border overflow-hidden">
                                <div className="h-full w-1/4 bg-accent animate-progress-slide" />
                            </div>

                            <div className="text-center space-y-6">
                                <p key={analyzeMsg} className="font-mono text-[13px] text-txt-muted animate-fade-in">
                                    {s.analyzing[analyzeMsg]}
                                </p>
                            </div>

                            {/* Streaming preview */}
                            {streamedText && (
                                <div className={`mt-10 pt-8 border-t border-border max-h-48 overflow-y-auto ${isRTL ? 'text-right' : 'text-left'}`}>
                                    <p className="font-mono text-[13px] text-txt-secondary whitespace-pre-wrap leading-relaxed">
                                        {streamedText}
                                    </p>
                                </div>
                            )}
                        </div>
                    </section>
                )}

                {/* ── ERROR STATE ── */}
                {phase === 'error' && (
                    <section className="py-20">
                        <div className="py-16 px-8 border border-border rounded-sm text-center space-y-6">
                            <p className="text-txt-secondary text-base font-body">{error || s.errorApi}</p>
                            <div className="flex justify-center gap-3">
                                <button
                                    onClick={startRoast}
                                    className="bg-txt-primary text-bg-primary font-body text-[13px] font-semibold uppercase tracking-[1px] px-7 py-3 hover:bg-[#2d2d2a] transition-all duration-200"
                                >
                                    {s.retry}
                                </button>
                                <button
                                    onClick={resetAll}
                                    className="border border-border bg-bg-primary text-txt-secondary font-body text-[13px] font-medium px-7 py-3 hover:bg-bg-secondary transition-all duration-200"
                                >
                                    {s.analyseAnother}
                                </button>
                            </div>
                        </div>
                    </section>
                )}

                {/* ── RESULTS ── */}
                {phase === 'done' && result && (
                    <section ref={resultsRef} className="py-20 space-y-0 animate-fade-in">

                        {/* OVERALL ASSESSMENT */}
                        <div className="pb-16">
                            <p className="text-[11px] uppercase tracking-[1.5px] font-semibold text-txt-muted mb-5">{s.assessmentTitle}</p>
                            <div className={`${isRTL ? 'border-r-2 pr-6' : 'border-l-2 pl-6'} border-accent`}>
                                <p className="font-mono text-sm leading-[1.8] text-txt-primary whitespace-pre-wrap">
                                    {result.verdict}
                                </p>
                            </div>
                        </div>

                        <hr className="border-border" />

                        {/* SCORE */}
                        <div className="py-16 text-center">
                            <p className="text-[11px] uppercase tracking-[1.5px] font-semibold text-txt-muted mb-8">{s.scoreTitle}</p>
                            <p className="font-display font-bold leading-none tracking-[-3px]" style={{ fontSize: '96px', color: scoreInfo.color }}>
                                {animatedScore}
                            </p>
                            <p className="text-[13px] text-txt-muted font-body mt-2">{s.outOf}</p>
                            <p className="text-sm text-txt-secondary font-body mt-4">{scoreInfo.label}</p>
                            {result.scoreExplanation && (
                                <p className="text-[13px] text-txt-muted font-body mt-2 max-w-md mx-auto">{result.scoreExplanation}</p>
                            )}
                        </div>

                        <hr className="border-border" />

                        {/* STRENGTHS */}
                        <div className="py-16">
                            <p className="text-[11px] uppercase tracking-[1.5px] font-semibold text-txt-muted mb-6">{s.goodTitle}</p>
                            <ul className="space-y-4">
                                {result.goods.map((g, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <span className="mt-[7px] w-[6px] h-[6px] rounded-full bg-success flex-shrink-0" />
                                        <span className="text-[15px] text-txt-primary leading-relaxed">{g}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <hr className="border-border" />

                        {/* REQUIRED IMPROVEMENTS */}
                        <div className="py-16">
                            <p className="text-[11px] uppercase tracking-[1.5px] font-semibold text-txt-muted mb-6">{s.hitTitle}</p>
                            <div className="space-y-0">
                                {result.hitList.map((h, i) => {
                                    const parts = h.split('→')
                                    const issue = parts[0]?.trim() || h
                                    const fix = parts[1]?.trim() || ''
                                    return (
                                        <div key={i} className={`flex items-start gap-4 py-5 ${i < result.hitList.length - 1 ? 'border-b border-border' : ''}`}>
                                            <span className="font-display italic text-xl text-txt-muted leading-none mt-0.5 w-8 flex-shrink-0">
                                                {String(i + 1).padStart(2, '0')}
                                            </span>
                                            <div className="min-w-0">
                                                <p className="text-[15px] font-semibold text-txt-primary">{issue}</p>
                                                {fix && (
                                                    <p className="text-sm text-txt-secondary mt-1">
                                                        <span className="text-txt-muted">{'\u2192'} </span>{fix}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>

                        {/* FINAL VERDICT */}
                        {result.finalVerdict && (
                            <>
                                <hr className="border-border" />
                                <div className="py-16 text-center">
                                    <p className="text-[11px] uppercase tracking-[1.5px] font-semibold text-txt-muted mb-5">{s.finalVerdict}</p>
                                    <p className="font-display text-xl text-txt-primary italic max-w-lg mx-auto leading-relaxed">
                                        &ldquo;{result.finalVerdict}&rdquo;
                                    </p>
                                </div>
                            </>
                        )}

                        <hr className="border-border" />

                        {/* ACTION BAR */}
                        <div className={`pt-10 flex flex-col sm:flex-row gap-3 ${isRTL ? 'sm:flex-row-reverse' : ''}`}>
                            <button
                                onClick={resetAll}
                                className="bg-txt-primary text-bg-primary font-body text-[13px] font-semibold uppercase tracking-[1px] px-7 py-3 hover:bg-[#2d2d2a] transition-all duration-200"
                            >
                                {s.analyseAnother}
                            </button>
                            <button
                                onClick={copyRoast}
                                className="border border-border bg-bg-primary text-txt-secondary font-body text-[13px] font-medium px-7 py-3 hover:bg-bg-secondary transition-all duration-200"
                            >
                                {copied ? s.copied : s.copyReport}
                            </button>
                            <button
                                onClick={shareLinkedIn}
                                className="border border-border bg-bg-primary text-txt-secondary font-body text-[13px] font-medium px-7 py-3 hover:bg-bg-secondary transition-all duration-200"
                            >
                                {s.shareLinkedIn}
                            </button>
                        </div>
                    </section>
                )}
            </main>

            {/* ── FOOTER ── */}
            <footer className="border-t border-border mt-20">
                <div className="max-w-[760px] mx-auto px-6 py-8 text-center">
                    <p className="text-xs text-txt-muted font-body">{s.footer}</p>
                </div>
            </footer>
        </div>
    )
}

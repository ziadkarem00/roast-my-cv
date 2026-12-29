# Roast My CV

**Bilingual AI résumé feedback prototype** — a direct, adjustable critique rather than generic career advice.

[Demo URL](https://roast-my-cv-eight.vercel.app/) · [Source](https://github.com/ziadkarem00/roast-my-cv)

![Roast My CV browser interface](docs/preview.jpg)

*Actual local production build. The usage counters in the existing interface are static example copy, not verified product analytics.*

## What it does

- Accepts a PDF résumé (up to 5 MB) using browser file selection or drag and drop.
- Includes a fictional sample résumé for trying the interface without supplying a personal document.
- Switches between English and Arabic with an RTL layout for Arabic.
- Offers diplomatic, balanced and unfiltered feedback tones.
- Prompts Gemini for a verdict, a score out of 100, strengths, actionable fixes and a closing remark. The client parses the returned text into report sections.
- Copies the report and offers a LinkedIn sharing action.

The score is a model-generated editorial assessment, **not an actual employer ATS score or a guarantee of recruitment success**.

## Run locally

Requirements: Node.js 18+ and npm; a Gemini API key is needed for live AI responses.

```bash
git clone https://github.com/ziadkarem00/roast-my-cv.git
cd roast-my-cv
npm ci
npm run dev
```

Create a local `.env.local` file containing:

```dotenv
VITE_GEMINI_KEY=your_development_key
```

Restart the development server after changing it. Use the URL printed by Vite (normally `http://localhost:5173`).

```bash
npm run build
npm run preview
```

> **Privacy and API key warning:** This is currently a client-side prototype, not a private document-processing service. When you start an assessment, the résumé PDF is base64-encoded and sent to Google's Gemini API, or the sample/text is sent instead. Do not submit confidential or third-party CVs without permission. Variables starting with `VITE_` are bundled into client JavaScript; never treat this development API key as a server-side secret or deploy an unrestricted key. A production version should move inference behind a rate-limited server-side API and implement explicit consent and retention controls. Provider quotas, charges, model availability and policies may change.

## Architecture and current stack

| Layer | Implementation |
| --- | --- |
| Frontend | React 18, Vite, Tailwind CSS |
| Input | Browser FileReader; inline PDF data sent directly to Gemini |
| Inference | Gemini REST API with a model fallback list |
| Report | Prompt templates, regular-expression parsing, animated score presentation |
| Build | Static Vite output in `dist/` |

```
src/App.jsx       UI, prompt generation, API request and report parser
src/index.css     styling and animation
src/main.jsx      React entry point
vite.config.js    Vite configuration
```

## Verification and next steps

The local production build completed successfully. Sample selection, Arabic RTL, and missing-key handling were checked in Chromium without making a live Gemini request or submitting a real résumé.

Known improvement areas: move the API key server-side, replace example counters with measured data (or remove them), and strengthen structured response validation. The parser currently depends on model-formatted text, so some outputs may require adjustments.

Built by **Ziad Karem**, Business Information Systems student, as an applied AI and bilingual product-development project.

## Licensing

First-party application source code is available under the [MIT License](LICENSE). Third-party libraries, fonts, branding, images and other visual assets retain their respective rights and notices. The Gemini API and any model/service output are subject to their own terms; this license does not grant rights to those services.

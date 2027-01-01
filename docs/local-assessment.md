# Run a private local assessment

Use Node 22 and the locked dependencies. Run `npm ci` and `npm run dev` and open the printed 127.0.0.1 URL. You can inspect and edit the fictional English or Arabic CV without credentials. With no local service key the readiness check sends only an empty JSON object. The CV stays in the page.

For a real assessment the trusted operator must supply **GEMINI_API_KEY** in the local server process environment before starting Vite. Do not use VITE_GEMINI_KEY or enter a key in the CV. Rotate any key exposed in a previously published frontend bundle. [Google's key handling guidance](https://aistudio.google.com/docs/api-key#security) explains why.

Clicking Analyse after configuration sends the selected file or text to Gemini via the local middleware. Charges may apply. Review the input for personal details first. No automatic paid retries. This adapter is for local development and preview only. Static hosting alone cannot perform assessments. A shared production service would require authenticated access and quota controls.

For the mobile check, build to a fresh test folder, then run `node tests/mobile.cjs path-to-build` from this checkout with playwright-core available and TEST_BROWSER pointing to Chromium. The test explicitly unsets the provider key.

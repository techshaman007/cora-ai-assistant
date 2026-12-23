# Cora AI Assistant (older version)

> An **older** Cora version, shared for review; the latest Cora stays private.

**A voice-and-vision AI assistant prototype built and iterated on
WebSim (Pro)** — glowing-ring interface, spoken conversation, camera
awareness, and a wall of working panels: system dashboard, whiteboard,
frequency generator, weather map, 3D globe, calendar, and PDF document
analysis.

<!-- Screenshot/GIF slot: add docs/demo.png (alt text required) before
     any publish. Capture the standby screen + dashboard. -->

## Live demo

**[Open Cora on WebSim](https://websim.com/@Spaceblaster/cora-ai-assistant)**

## Run it locally

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Verified locally 2026-12-21: all files serve (HTTP 200) and
`script.js` passes a syntax check.

## Honest runtime note — read this first

Cora's AI brain is **WebSim's injected `websim` object**
(`websim.chat.completions.create`, `websim.imageGen` — 8 call sites in
`script.js`). That object only exists inside WebSim, so:

- **On WebSim (live demo above):** full assistant — voice, vision,
  image generation, PDF summarising.
- **Standalone (this repo, local server):** the interface and panels
  load and work (dashboard, whiteboard, frequency generator, weather,
  globe, calendar), but AI replies do not — there is no AI connection
  outside WebSim, and no API key is bundled. A text box was added
  locally (2026-12-21) so this is stated plainly in the UI instead of
  failing silently, and so Cora is usable without mic/camera on WebSim.

No claim is made that the downloaded code is a standalone AI product.

## What Cora does

- **Voice session:** tap to activate; speech recognition in, spoken
  replies out, with selectable voice personas (Butler, Agent, Warm,
  Technical, Rogue…) and speed/pitch/volume controls.
- **Vision:** camera feed with "what do you see?" analysis and emotion
  reading (WebSim vision calls); explicit, graceful error if mic/camera
  permission is denied.
- **Action system:** the model returns structured JSON
  (`response_text` + `action`), and Cora executes actions — open/search
  the web in a built-in browser panel, generate images, manage calendar
  events, remember/recall facts in `localStorage`, search a mock file
  system, get weather.
- **Panels:** system dashboard (status, last action, conversation log,
  memory, analytics), whiteboard with image upload + AI analysis,
  frequency generator (20 Hz–20 kHz, waveform/gain, visualiser),
  weather map, 3D globe, month/week/day calendar, PDF upload with
  extraction + AI summary stored to memory.
- **Text fallback (local addition):** type a command instead of
  speaking; no mic/camera required.

## Built with

- Vanilla HTML/CSS/JavaScript (`index.html`, `style.css`, `script.js`
  ~2,800 lines), built/iterated on **WebSim Pro** and downloaded from
  there (`cora_ai_assistant_v6.zip`, files dated Jun–Jul 2025).
- CDN libraries: GSAP, PDF.js, WebGL Earth, Google Fonts (Orbitron,
  Material Symbols).
- Public data services: wttr.in, Windy embed, OpenStreetMap/Nominatim.
- Browser APIs: Web Speech (recognition + synthesis), `getUserMedia`,
  Web Audio, Canvas, `localStorage`.

[PLACEHOLDER — Douglass verdict: what WebSim nailed, where it fell
short, what you fixed by hand. In your words before any publish.]

## Limitations

- AI features require WebSim (see runtime note). Voice recognition
  needs a browser with `SpeechRecognition` (Chrome-family) plus
  mic/camera permission for the full session.
- Email sending is simulated — the EmailJS config in `script.js` is a
  placeholder (`YOUR_EMAILJS_PUBLIC_KEY`), not a live credential.
- The "computer" file search runs over a built-in mock file system,
  not a real disk.
- No automated tests in the original download; local verification was
  serve + syntax + secret/PII scan (clean — see `SETUP-NOTES.md`).
- Mobile toolbar clipping from the original was patched locally with
  a small `@media` block at the end of `style.css`; needs a real-phone
  visual check before any publish.

## Microphone troubleshooting (diagnosed 2026-12-21, local fix only)

Symptom on Douglass's Android phone: Cora spoke her greeting, then did
not respond to speech. The live WebSim copy is still the original code
— the fixes below exist only in this local folder until Douglass
approves replacing the WebSim version. Nothing was published.

Causes found in the original code:

1. The session held a live `getUserMedia` audio track open (for the
   visualiser) while `SpeechRecognition` tried to open the mic again.
   Desktop Chrome shares the mic; Android Chrome often cannot
   (`audio-capture` / silence). Fix: release the visualiser audio
   track before listening on Android, and on `audio-capture` + retry.
2. Every recognition error except `no-speech` called `stopSession()`,
   which overwrote the error text with "Session Ended." — the reason
   was never visible. Fix: keep the session, name the error in plain
   English (`not-allowed`, `audio-capture`, `network`, …), bounded
   retries for recoverable errors, and point to the text box.
3. Silence made Cora say "I didn't hear anything" — while speaking she
   is not listening, so answering her missed the window, in a loop.
   Fix: quiet bounded re-listen, then a tap/type prompt.
4. Recognition only started from the greeting's `utterance.onend`,
   which Android Chrome sometimes never fires. Fix: watchdog so
   listening starts exactly once.
5. Session required camera AND mic; a denied camera killed the mic.
   Fix: audio-only fallback, secure-context check, named errors.

Phone checklist (Android Chrome): open the WebSim link in Chrome (not
an in-app browser), tap TAP TO ACTIVATE, Allow microphone (and camera),
wait for the greeting to finish and status to read Listening, then
speak. If blocked: lock/tune icon in the address bar > Site settings >
Microphone > Allow, reload. Speech recognition on Android Chrome is
server-based and needs a network connection; inside WebSim the page
frame must also be delegated microphone permission. The type-a-command
box (local addition) works with no mic at all — on WebSim it gets full
AI replies; standalone it states plainly that AI needs WebSim.

## License

**All Rights Reserved.**
See `LICENSE`. This code is shared for review only; no permission to
copy, use, modify, or redistribute is granted. (Not MIT — Douglass's
call, 2026-12-21.)

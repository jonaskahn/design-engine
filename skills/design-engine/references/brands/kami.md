# Kami
Lesson: print-grade document typesetting
Fit: content, personal (resumes, one-pagers, reports, decks, PDF) · Poor fit: application UI, dashboards, playful consumer
Register: warm · Theme: light, with a white-paper print variant
Source: https://github.com/tw93/kami, an open-source document skill (published, MIT) · Verified: 2026-12-16
Colour, light: canvas parchment `#f5f4ed`, never pure white · one accent, ink blue `#1b365d`, on no more than about 5% of a page · warm greys only (observed in the skill) · tag fills as solid hex, never alpha, so print does not double-paint (observed)
Colour, dark: none; dark is not part of the system
Type: serif everywhere. English Charter (system), Simplified Chinese TsangerJinKai02, Traditional Chinese Source Han Serif TC, Japanese YuMincho, Korean Source Han Serif K (published). One weight, 500, no italic (observed). Tabular figures in metric columns.
Shape: print rhythm; line-heights 1.10–1.55, denser than web body (observed)
Depth: 1px rings and a whisper shadow `0 4px 24px rgba(0,0,0,0.05)`, never hard drops (observed)
Motion: none; output is static
Signature: parchment page; one ink-blue accent; serif hierarchy by size and space alone; per-language typefaces
Do: one typeface per language per page · fix line breaks by layout, never by rewording · check every page for orphans
Don't: synthetic bold · a second accent · alpha tag fills
Slop overlap: parchment plus serif is wave 2 (`craft/anti-slop.md` → Generations) on screen UI; it fits printed documents only
Licensing: kami is MIT; TsangerJinKai02 is free for personal use only, commercial use needs a licence.

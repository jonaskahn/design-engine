# Material Design 3 Expressive (Google)
Source: https://m3.material.io/ (color, typography, shape, motion, components; Material Theme Builder) , https://m3.material.io/blog/compose-material-3-is-stable
Verified as of: never — stored snapshot, last edited 2026-12-11; run the lock-in procedure (`design-references.md`) before relying on values
Platform profile: `platforms/android-m3e.md` — for native Android it takes precedence over this file.
Verify at lock-in: Expressive (default since Compose Material3 1.5.0, 2026-11-18) vs baseline M3; Flutter has no official Expressive.
Character: Systematic and accessible by construction, now more emotive: tonal palettes from a seed or the user's wallpaper, a 35-shape library with morphing, and spring-based motion.
Poor fit for: editorial magazines, luxury branding
Palette roles: derived from a seed (HCT). Light: surface tone 98, on-surface tone 10, primary tone 40, on-primary tone 100. Dark: surface tone 6 (~#141218), surface-container tones 12/17/22, primary tone 80, on-primary tone 20. Expressive containers are more vibrant — check contrast. Generate exact values with Material Theme Builder; prefer dynamic color with a brand fallback.
Typography: Roboto Flex / Roboto (open, Apache), Roboto Serif optional; baseline scale (sp) Display 57/45/36, Headline 32/28/24, Title 22/16/14, Body 16/14/12, Label 14/12/11, each with an emphasized variant.
Shape & space: corner scale from extra-small 4dp to full, plus increased steps (20 / 32 / 48dp, re-verify); 35 decorative shapes with built-in morph; 4/8dp spacing; 48dp touch targets; tonal elevation
Motion: spring physics — `MotionScheme.expressive()` (default, overshoot) or `.standard()` (dense screens); spatial springs for position/size/shape, effects springs for color/opacity, at fast/default/slow
Signature moves: button groups and split buttons, FAB menu, morphing loading indicator, floating toolbar, wavy progress, tonal surface containers, navigation bar → rail by window size class
Slop overlap: pill-shaped buttons, tinted dark surfaces, bouncy motion (deliberate here; tonal roles are not the "purple gradient" tell — but bouncy springs on dense data screens are)

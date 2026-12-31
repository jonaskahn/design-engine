# Numbers

Made from the scanner tables by a script in the repo; never edit by hand. Other files cite a value by its name here (`COMFORT`, `MOTION.web.md`).

**`COMFORT`**: floors per density level, px. Padding is vertical / horizontal.

| level | body text | any text | `leading` | `group` gap | card | control | cell | chip | icon |
|---|---|---|---|---|---|---|---|---|---|
| compact | 13 | 11 | 1.35 | 1.25 × | 12 / 12 | 4 / 8 | 6 / 8 | 2 / 6 | 4 / 4 |
| regular | 14 | 12 | 1.42 | 1.5 × | 16 / 16 | 6 / 12 | 8 / 12 | 2 / 8 | 6 / 6 |
| comfortable | 15 | 12 | 1.5 | 1.5 × | 24 / 24 | 10 / 16 | 12 / 16 | 4 / 10 | 8 / 8 |

- **`TARGET`**, smallest hit area (px, pt or dp): web 24 · coarse 44 · ios 44 · android 48 · macos 20 · windows 24 · gnome 24 · kde 24. `coarse` is web under touch.
- **`MEASURE`**: 40–80 characters a line (`maxCh`; android 75 · kde 85), at most 800 px; a text block at most 90 words.
- **`MOTION`**, ms: `timing` phone 100–400, desktop 80–300 · `fullScreen` 500 · `press` 100 · `peerFade` 150 · `follow` 50 · exits 20% to 30% shorter (`exitFaster`) · `travel` 4–16 px · `popoverScale` 0.96 · `stagger` 5 items at most, 30 apart, 200 in total.
- **`MOTION.web`**, ms: xs 100 · sm 150 · md 200 · lg 300 · xl 400 · hover 100–150.
- **`ICONS`**: `stroke` 1.5 px at a 20 px icon beside text of weight 400–500, 2 px beside heavier. `ramp`: 16 px icon with 13–14 px text · 20 px icon with 15–16 px text · 24 px icon with 18–20 px text.
- **`SCRIPT`**, body leading: ja-jp 1.7–1.8, body 16 px · zh-cn 1.6–1.8 · ko-kr 1.5–1.7.
- **`LEAD`**: the deciding value from 1.5 × body text (`times`); a page headline from 1.2 × the largest section heading (`headline`); a hole is over 25% of a panel (`empty`). **`LAYER.min`**: a box without a border from 1.06:1 against its page.
- **`TEXT.expansion`**: localized text runs 35% longer than English.
- **Tolerances of the checks:** `DRIFT` 2 px, breakpoint 1 px · `CONSIST` 4 px and 25%, from 3 parts.

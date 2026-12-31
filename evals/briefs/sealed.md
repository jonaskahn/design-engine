# Sealed briefs: for a person outside the project

Thank you for helping. You write 15 short design tasks that nobody on this project may see before the test starts. That way nobody can tune the tool for them.

**You fit if** you have never worked on Design Engine and won't vote in the test. You need no design or code skills. It takes one to two hours.

**Don't send us the briefs.** Don't show them to anyone, and don't paste them into an AI chat.

## What to write

Three tasks of each kind:

1. **A new web page or web screen:** a shop, a club, a public service, a course.
2. **A change in something that exists:** describe the old screen in words, then what should change and what must stay.
3. **A phone app screen:** iPhone or Android, say which.
4. **A screen for daily work:** many rows, numbers or messages, used for hours.
5. **A flow with several steps:** order, sign up, cancel, upload, approve.

Take situations from your own life and work. Please don't use a kind of business from the [public list](../README.md#2-prompt-set).

## What a task holds

- **Who uses it,** and where: "a nurse on a night shift, with gloves".
- **The one main thing** they want to get done.
- **Real content:** six to ten names, numbers or texts. Make one name very long, leave one value empty, and let one thing go wrong.
- **The device:** computer, iPhone, Android phone.
- **What must not change,** for kind 2.

50 to 150 words. English is best, two or three may be in another language you speak well.

**Leave out:** a style ("modern", "clean"), a color, a font, the name of any tool or skill, and what you think a good solution looks like. No real private data about anyone.

At least two tasks should ask for something loud and playful, for example a festival page. A tool made for calm work screens may lose there, and the test must be able to show it.

## How to hand them over

1. Save each task as its own text file: `web-1.md`, `web-2.md`, `web-3.md`, then `change-1.md`, `phone-1.md`, `work-1.md`, `flow-1.md` and so on. Put all 15 in one ZIP.
2. Make a fingerprint of the ZIP. It proves later that nothing was changed.
   - Mac: `shasum -a 256 briefs.zip`
   - Linux: `sha256sum briefs.zip`
   - Windows: `Get-FileHash briefs.zip`
3. Send us only that line of letters and numbers, with the date. Keep the ZIP.
4. We tell you when the version under test is frozen, with its tag. Then send the ZIP.

We publish your 15 briefs with the result, also if the tool loses. Tell us if your name may stand beside them.

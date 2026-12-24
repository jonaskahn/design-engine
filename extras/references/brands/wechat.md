# WeChat (WeUI)
Lesson: native-feeling mini programs
Fit: mobile, application (zh-CN mini programs, official accounts) · Poor fit: marketing sites, Western desktop apps, luxury
Register: quiet · Theme: both, plus a care (large text) mode
Source: https://github.com/weui/weui ; `weui` 2.6.26 on npm, MIT (published) · Verified: 2026-12-16
Colour, light: page `#ededed` · cells `#ffffff` · secondary fill `#f7f7f7` · ink `rgba(0,0,0,0.9)` · secondary text `rgba(0,0,0,0.55)` · hint `rgba(0,0,0,0.3)` · separators `rgba(0,0,0,0.1)` · brand green `#07c160` · link `#576b95` · red `#fa5151` · blue `#10aeff`
Colour, dark: page `#111111` · cells `#191919` · raised `#1e1e1e` · ink `rgba(255,255,255,0.8)` · secondary `rgba(255,255,255,0.5)` · brand green `#07c160` · link `#7d90a9` · red `#fa5151`
Type: `system-ui, -apple-system, "Helvetica Neue", sans-serif` (published); PingFang SC on iOS. Buttons 17px at weight 500.
Shape: buttons radius 8, 184px wide, centred, padded 12 by 24 (published); grouped cells on a grey page
Depth: grey page and white cells; no shadows
Motion: native-like push transitions; half-screen dialogs
Signature: grouped white cells on grey; one centred green primary button per screen; link-blue `#576b95` text actions; action sheets from the bottom
Do: one primary green button per screen · cells for settings and lists · care mode tested
Don't: brand colours that fight the host chrome · custom navigation bars that copy WeChat's · more than one primary action
Slop overlap: none specific; follow `extras/markets/zh-cn.md`
Licensing: WeUI is MIT; the WeChat mark is Tencent's.

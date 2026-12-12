import fs from 'node:fs';
import { lu, ms, sil, TOOLS, STATUS_TEXT, LU_ICON, MS_ICON, strip, hatchSwatch, stenc, hero, statusIcons, page } from './lib.mjs';
const out = new URL('../', import.meta.url).pathname;
const write = (f, s) => fs.writeFileSync(out + f, s);

/* ---------------- iOS phone ---------------- */
const iosTerms = `<div class="terms">
  <div class="term">${lu('calendar-clock', 24)}<div><strong>Loan: 3 days</strong><span>Back at the shed by 19:30 on Mon 21 Dec.</span></div></div>
  <div class="term">${lu('banknote', 24)}<div><strong>Deposit: £20</strong><span>Paid at pickup. Refunded when it comes back.</span></div></div>
  <div class="term">${lu('alarm-clock', 24)}<div><strong>If it's late: £2 a day</strong><span>Comes off your deposit, day by day.</span></div></div>
</div>`;
const iosSlots = `<div class="slots" role="group" aria-label="Pickup time, Saturday 19 December">
  <button class="slot" aria-pressed="false">10:00</button>
  <button class="slot taken" disabled aria-label="10:30, taken">10:30</button>
  <button class="slot sel" aria-pressed="true">${lu('check', 18, 2.5)}11:00</button>
  <button class="slot" aria-pressed="false">11:30</button></div>`;

const iosPhone = `<div class="device phone"><div class="screen">
  <div class="island"></div>
  <div class="statusbar"><span>10:12</span><span class="sb-r">${statusIcons()}</span></div>
  <button class="nav-btn l glass" aria-label="Back to Browse">${lu('chevron-left', 24, 2)}</button>
  <button class="nav-btn r glass" aria-label="Share this tool">${lu('share', 22)}</button>
  <div class="content">
    ${hero(156, 46)}
    <div class="pad" style="padding-top:10px">
      <h1 class="t-title1">Cordless drill</h1>
      <p class="t-sub muted">18 V. Two batteries, charger, 12 bits, case.</p>
      <p class="t-sub status-line" style="margin-top:4px">${lu('clock', 18)}<span><b style="font-weight:600">On loan until 14 Dec.</b> Free from Tue 15 Dec.</span></p>
      <p class="t-foot muted" id="cond" style="margin-top:6px"><b style="font-weight:600;color:var(--ink)">Condition, by the Thursday volunteers:</b> chuck grips well; battery lasts about 40 minutes of hard drilling.</p>
      <div style="margin-top:12px"><div class="t-head" style="margin-bottom:6px">Free days, 12 to 25 Dec</div>${strip()}
        <div class="legend" style="margin-top:6px">${hatchSwatch}<span>Hatched days are out on loan or the shed is shut.</span></div></div>
      <div style="margin-top:10px"><div class="t-sub" style="margin-bottom:6px"><b style="font-weight:600">Pick up Sat 19 Dec</b> <span class="muted">· shed hours 10:00 to 12:00</span></div>${iosSlots}</div>
    </div>
  </div>
  <div class="dim"></div>
  <section class="sheet" aria-label="Reserve the cordless drill">
    <div class="grabber"></div>
    <div class="sheet-head"><div><div class="t-title3">Reserve the cordless drill</div></div><button class="sheet-x" aria-label="Close">${lu('x', 20, 2)}</button></div>
    ${iosTerms}
    <button class="btn prom" style="width:100%;margin-top:16px">Reserve for Sat 19 Dec, 11:00</button>
    <p class="t-cap muted" style="text-align:center;margin:6px 0 0;height:16px">No payment now. Free to cancel until Fri 18 Dec, 18:00.</p>
    <div style="height:20px"></div>
  </section>
  <div class="home-ind"></div>
</div></div>`;
write('ios.html', page('Toolshed, iOS', 'ios.css', iosPhone, 520, 1000).replace('</head>', '<style>.stage{} .content{position:absolute;inset:0}</style></head>'));

/* ---------------- shared tablet bits ---------------- */
const listRows = (kind, selKey = 'drill') => TOOLS.map(t => {
  const st = kind === 'ios' && t.k === 'drill' ? 'yours' : t.st;
  const icon = kind === 'ios' ? lu(LU_ICON[st], 18) : ms(MS_ICON[st], 20);
  const cls = kind === 'ios' ? 'row' : 'arow';
  return `<div class="${cls}${t.k === selKey ? ' sel' : ''}" role="button" tabindex="0">${sil(t.k, st === 'avail' ? 'on' : 'out', 52)}<div><div class="nm">${t.n}</div><div class="st">${icon}<span>${STATUS_TEXT[st]}</span></div><div class="mt">Deposit £${t.dep} · borrow Sat to Mon</div></div></div>`;
}).join('');

/* ---------------- iPad landscape ---------------- */
const side = (icon, label, sel) => `<div class="side-item${sel ? ' sel' : ''}">${lu(icon, 22)}<span>${label}</span></div>`;
const iosDetailTerms = `<div class="terms" style="gap:10px">
  <div class="term">${lu('calendar-clock', 22)}<div><strong>Loan: 3 days</strong><span>Back by 19:30 on Mon 21 Dec.</span></div></div>
  <div class="term">${lu('banknote', 22)}<div><strong>Deposit: £20</strong><span>Refunded when the drill comes back.</span></div></div>
  <div class="term">${lu('alarm-clock', 22)}<div><strong>If it's late: £2 a day</strong><span>Comes off the deposit.</span></div></div></div>`;
const ipad = `<div class="device pad-dev ipad"><div class="screen"><div class="cols">
  <nav class="sidebar" aria-label="Toolshed"><div class="side-card">
    <div class="brand">${sil('drill', 'on', 30)}<span class="word">TOOLSHED</span></div>
    ${side('wrench', 'Browse', true)}${side('clipboard-list', 'My loans')}${side('warehouse', 'Shed')}${side('user-round', 'Account')}
    <div class="side-cap">Categories</div>
    ${side('hammer', 'Power tools')}${side('layout-list', 'Decorating')}${side('wrench', 'Garden and cleaning')}${side('hand-coins', 'Sewing')}${side('hammer', 'Hand tools')}
  </div></nav>
  <section class="col-list wall" aria-label="Tools">
    <div style="padding:22px 16px 6px" class="t-large">Browse</div>
    <div class="searchf" style="background:rgba(244,244,239,.85)">${lu('search', 20)}<span>Search tools</span></div>
    <div class="seg" style="background:rgba(244,244,239,.6)"><div class="on">All tools</div><div>Free today</div></div>
    <div class="rows">${listRows('ios')}</div>
  </section>
  <section class="col-detail" aria-label="Cordless drill">
    ${hero(172, 66)}
    <button class="nav-btn r glass" style="top:14px;right:14px" aria-label="Share this tool">${lu('share', 22)}</button>
    <div class="pad" style="padding-top:12px">
      <h1 class="t-title1">Cordless drill</h1>
      <p class="t-sub muted">18 V. Two batteries, charger, 12 bits, case.</p>
      <p class="t-sub status-line yours" style="margin-top:4px">${lu('ticket', 18)}<span><b style="font-weight:600">Reserved for you.</b> Pick up Sat 19 Dec, 11:00.</span></p>
      <p class="t-foot muted" style="margin-top:6px"><b style="font-weight:600;color:var(--ink)">Condition, by the Thursday volunteers:</b> chuck grips well; battery lasts about 40 minutes of hard drilling. Hammer setting is stiff.</p>
      <div style="margin-top:14px"><div class="t-head" style="margin-bottom:6px">Free days, 12 to 25 Dec</div>${strip()}
        <div class="legend" style="margin-top:6px">${hatchSwatch}<span>Hatched days are out on loan or the shed is shut.</span></div></div>
      <div style="margin-top:14px"><div class="t-head" style="margin-bottom:8px">Terms you agreed</div>${iosDetailTerms}</div>
      <p class="t-foot muted" style="margin-top:12px">Today the drill is out until 14 Dec. The shed is open Mon and Thu 18:00 to 19:30, Sat 10:00 to 12:00.</p>
    </div>
  </section>
  <aside class="col-panel" aria-label="Reservation">
    <div style="padding:22px 16px 10px" class="t-title3">Your reservation</div>
    <div class="ticket" style="margin:0 12px">
      <div class="tag-head" style="display:flex;align-items:center;gap:8px;padding:10px 14px">${lu('key-round', 20, 2)}<span style="font:800 20px/1 var(--stencil);letter-spacing:.12em">PICKUP CODE</span></div>
      <div style="padding:14px 14px 4px;text-align:center"><div class="code" style="font-size:76px">4826</div></div>
      <p class="t-foot" style="padding:2px 14px 12px;text-align:center;color:var(--muted)">Show this at the shed on Sat 19 Dec, 11:00. A volunteer reads it back and hands over the drill.</p>
      <div style="background:var(--paper-2);padding:12px 14px;display:grid;gap:8px" class="t-foot">
        <div style="display:flex;justify-content:space-between"><span class="muted">Tool</span><b style="font-weight:600">Cordless drill, hook 07</b></div>
        <div style="display:flex;justify-content:space-between"><span class="muted">Pick up</span><b style="font-weight:600">Sat 19 Dec, 11:00</b></div>
        <div style="display:flex;justify-content:space-between"><span class="muted">Back by</span><b style="font-weight:600">Mon 21 Dec, 19:30</b></div>
        <div style="display:flex;justify-content:space-between"><span class="muted">Deposit</span><b style="font-weight:600">£20, refunded</b></div>
        <div style="display:flex;justify-content:space-between"><span class="muted">Late</span><b style="font-weight:600">£2 a day</b></div>
      </div>
    </div>
    <div style="padding:14px 12px 0;display:grid;gap:4px">
      <button class="btn sec">${lu('calendar-plus', 20)}Add to Calendar</button>
      <button class="btn txt" style="color:#8A1F17">Cancel reservation</button>
      <p class="t-cap muted" style="text-align:center">Free to cancel until Fri 18 Dec, 18:00.</p>
    </div>
    <div style="margin:12px 12px 0;padding:12px 14px;border:1px solid var(--line);border-radius:16px;background:var(--paper)" class="t-foot">
      <div style="display:flex;gap:10px;align-items:flex-start">${lu('map-pin', 20)}<div><b style="font-weight:600">The shed, Mill Lane yard</b><br><span class="muted">Behind the Methodist hall. Step-free door on the yard side.</span></div></div>
    </div>
  </aside>
</div></div></div>`;
write('ipados.html', page('Toolshed, iPadOS', 'ios.css', ipad, 1330, 970));

/* ---------------- Android phone ---------------- */
const aTerms = `<div class="terms">
  <div class="term">${ms('event_available', 24)}<div><strong>Loan: 3 days</strong><span>Back at the shed by 19:30 on Mon 21 Dec.</span></div></div>
  <div class="term">${ms('payments', 24)}<div><strong>Deposit: £20</strong><span>Paid at pickup, refunded when the drill comes back.</span></div></div>
  <div class="term">${ms('alarm', 24)}<div><strong>If it's late: £2 a day</strong><span>Comes off the deposit. Cancel free until Fri 18 Dec, 18:00.</span></div></div></div>`;
const aSlots = `<div class="slots" role="group" aria-label="Pickup time, Saturday 19 December">
  <button class="slot">10:00</button><button class="slot taken" disabled aria-label="10:30, taken">10:30</button>
  <button class="slot sel">${ms('check', 18)}11:00</button><button class="slot">11:30</button></div>`;
const aPhone = `<div class="device phone"><div class="screen">
  <div class="cam"></div>
  <div class="statusbar"><span>10:12</span><span class="sb-r">${statusIcons()}</span></div>
  <div class="content" style="position:absolute;inset:0;overflow:hidden">
    ${hero(150, 46, 'tight')}
    <div class="pad" style="padding-top:10px">
      <h1 class="m-head-s">Cordless drill</h1>
      <p class="m-body-m muted">18 V. Two batteries, charger, 12 bits, case.</p>
      <p class="m-body-m status-line" style="margin-top:2px">${ms('schedule', 20)}<span><b style="font-weight:600">On loan until 14 Dec.</b> Free from Tue 15 Dec.</span></p>
      <p class="m-body-m muted" style="margin-top:6px;font-size:13px;line-height:18px"><b style="font-weight:600;color:var(--ink)">Condition, by the Thursday volunteers:</b> chuck grips well; battery lasts about 40 minutes of hard drilling.</p>
      <div style="margin-top:12px"><div class="m-title-m" style="margin-bottom:6px">Free days, 12 to 25 Dec</div>${strip()}
        <div class="legend" style="margin-top:6px">${hatchSwatch}<span>Hatched days are out on loan or the shed is shut.</span></div></div>
      <div style="margin-top:10px"><div class="m-label-l" style="margin-bottom:6px">Pick up Sat 19 Dec <span class="muted" style="font-weight:400">· shed hours 10:00 to 12:00</span></div>${aSlots}</div>
      <div class="surface-box" style="margin-top:10px;padding:12px 14px"><div class="m-title-m" style="margin-bottom:8px">Before you reserve</div>${aTerms}</div>
    </div>
  </div>
  <header class="appbar"><button class="ibtn scrim" aria-label="Back">${ms('arrow_back', 24)}</button><span class="sr">Cordless drill</span><span style="flex:1"></span><button class="ibtn scrim" aria-label="Share this tool">${ms('share', 24)}</button><button class="ibtn scrim" aria-label="More options">${ms('more_vert', 24)}</button></header>
  <footer class="bottombar">
    <div class="sum"><div class="m-label-l">Sat 19 Dec, 11:00</div><div class="m-body-m muted">Back Mon 21 Dec, 19:30</div></div>
    <button class="mbtn fill" style="padding:0 24px">Reserve drill</button>
  </footer>
  <div class="gesture"></div>
</div></div>`;
write('android.html', page('Toolshed, Android', 'android.css', aPhone, 530, 1040));

/* ---------------- Android tablet ---------------- */
const rail = (icon, label, sel) => `<div class="ri${sel ? ' sel' : ''}"><span class="ind">${ms(icon, 24)}</span><span>${label}</span></div>`;
const aT = `<div class="device tab-dev"><div class="screen"><div class="tcols">
  <nav class="rail" aria-label="Toolshed"><div class="brand">TOOLSHED</div>${rail('home_repair_service', 'Browse', true)}${rail('inventory_2', 'My loans')}${rail('warehouse', 'Shed')}${rail('person', 'Account')}</nav>
  <section class="tlist wall" aria-label="Tools">
    <div class="sbar">${ms('search', 24)}<span>Search tools</span></div>
    <div class="chips"><div class="chip sel">${ms('check', 18)}All</div><div class="chip">Free today</div><div class="chip">Power tools</div></div>
    <div style="padding-top:4px">${listRows('and')}</div>
  </section>
  <section class="tdetail" aria-label="Cordless drill">
    ${hero(160, 60)}
    <div class="pad" style="padding:14px 24px 0">
      <h1 class="m-head-s">Cordless drill</h1>
      <p class="m-body-m muted">18 V. Two batteries, charger, 12 bits, case.</p>
      <p class="m-body-m status-line" style="margin-top:2px">${ms('schedule', 20)}<span><b style="font-weight:600">On loan until 14 Dec.</b> Free from Tue 15 Dec.</span></p>
      <p class="m-body-m muted" style="margin-top:6px"><b style="font-weight:600;color:var(--ink)">Condition, by the Thursday volunteers:</b> chuck grips well; battery lasts about 40 minutes of hard drilling. Hammer setting is stiff.</p>
      <div style="margin-top:14px"><div class="m-title-m" style="margin-bottom:8px">Free days, 12 to 25 Dec</div>${strip()}
        <div class="legend" style="margin-top:8px">${hatchSwatch}<span>Hatched days are out on loan or the shed is shut.</span></div></div>
      <div style="margin-top:14px"><div class="m-label-l" style="margin-bottom:8px">Pick up Sat 19 Dec <span class="muted" style="font-weight:400">· shed hours 10:00 to 12:00</span></div>${aSlots}</div>
      <div style="margin-top:18px"><div class="m-title-m" style="margin-bottom:8px">What's included</div>
        <ul class="incl m-body-m"><li>${ms('check', 20)}Two 18 V batteries and a charger</li><li>${ms('check', 20)}12 drill and driver bits</li><li>${ms('check', 20)}Hard case with the hook-07 tag</li><li>${ms('check', 20)}Spare chuck key (please return it)</li></ul></div>
    </div>
  </section>
  <aside class="tsupport" aria-label="Reservation">
    <div class="m-title-l" style="padding-top:20px">Reserve the drill</div>
    <div class="m-body-m muted" style="margin-top:-8px">Pick up Sat 19 Dec, 11:00. These are the full terms.</div>
    ${aTerms}
    <button class="mbtn fill" style="margin-top:2px">Reserve drill</button>
    <p class="m-label-m muted" style="text-align:center;font-weight:500">No payment now. Free to cancel until Fri 18 Dec, 18:00.</p>
  </aside>
</div></div></div>`;
write('android-tablet.html', page('Toolshed, Android tablet', 'android.css', aT, 1420, 940));
console.log('built');

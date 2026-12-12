import fs from 'node:fs';
import { lu, ms, sil, TOOLS, STATUS_TEXT, LU_ICON, MS_ICON, strip, hatchSwatch, hero, statusIcons, page } from './lib.mjs';
const out = new URL('../', import.meta.url).pathname;
const write = (f, s) => fs.writeFileSync(out + f, s);

/* Shared copy. Names, hours, address and amounts are fictional sample data. */
const SUB = '18 V. Two batteries, charger, 12 bits, case.';
const COND = 'Checked Thursday by the volunteers: chuck grips well; battery lasts about 40 minutes of hard drilling.';
const COND_LONG = COND + ' Hammer setting is stiff.';
const legend = `<div class="legend">${hatchSwatch}<span>Hatched days are out on loan or the shed is shut.</span></div>`;
const CATS = [['hammer', 'Power tools', 8], ['layout-list', 'Decorating', 6], ['wrench', 'Garden and cleaning', 9], ['hand-coins', 'Sewing', 3], ['hammer', 'Hand tools', 12]];

/* ---------------- iOS phone: detail with slot-taken state, floating tab bar, bottom accessory ---------------- */
const kv = (icon, l, v) => `<div class="kv">${lu(icon, 22)}<span class="l">${l}</span><span class="v">${v}</span></div>`;
const iosTerms = `<div class="group">
  ${kv('calendar-clock', 'Loan', '3 days, back Mon 21 Dec, 19:30')}
  ${kv('banknote', 'Deposit', '£20, refunded when it’s back')}
  ${kv('alarm-clock', 'If it’s late', '£2 a day off the deposit')}</div>`;
const iosSlots = `<div class="slots" role="group" aria-label="Pickup time, Saturday 19 December">
  <button class="slot" aria-pressed="false">10:00</button>
  <button class="slot taken" disabled aria-label="10:30, taken">10:30</button>
  <button class="slot taken" disabled aria-label="11:00, just taken">11:00</button>
  <button class="slot" aria-pressed="false">11:30</button></div>`;
const tab = (icon, label, sel) => `<div class="tab${sel ? ' sel' : ''}" role="tab" aria-selected="${!!sel}">${lu(icon, 24, sel ? 2 : 1.75)}<span>${label}</span></div>`;
const iosPhone = `<div class="device phone"><div class="screen">
  <div class="island"></div>
  <div class="statusbar"><span>10:12</span><span class="sb-r">${statusIcons()}</span></div>
  <button class="nav-btn l glass" aria-label="Back to Browse">${lu('chevron-left', 24, 2)}</button>
  <button class="nav-btn r glass" aria-label="Share this tool">${lu('share', 22)}</button>
  <div class="content">
    ${hero('p', 40)}
    <div class="body blocks">
      <div class="block tight">
        <h1 class="t-title1">Cordless drill</h1>
        <p class="t-sub muted">${SUB}</p>
        <p class="t-sub status-line">${lu('clock', 18)}<span><b>On loan until 14 Dec.</b> Free from Tue 15 Dec.</span></p>
      </div>
      <div class="block"><div class="t-head">Free days, 12 to 25 Dec</div>${strip(2)}</div>
      <div class="block">
        <div class="t-sub"><b>Pick up Sat 19 Dec</b> <span class="muted">· shed hours 10:00 to 12:00</span></div>
        ${iosSlots}
        <div class="notice" role="status">${lu('circle-alert', 20, 2)}<span>11:00 was just taken. Pick another time.</span></div>
      </div>
      <div class="block"><div class="t-head">Before you reserve</div>${iosTerms}</div>
    </div>
  </div>
  <div class="acc glass" role="group" aria-label="Reservation">
    <div class="txt"><div class="t-sub"><b>Sat 19 Dec: pick a time</b></div><div class="t-cap muted">Free to cancel until Fri 18:00</div></div>
    <button class="btn dis" disabled>Reserve</button>
  </div>
  <nav class="tabbar glass" role="tablist" aria-label="Toolshed">${tab('wrench', 'Browse', true)}${tab('clipboard-list', 'My loans')}${tab('warehouse', 'Shed')}${tab('user-round', 'Account')}</nav>
  <div class="home-ind"></div>
</div></div>`;
write('ios.html', page('Toolshed, iOS', 'ios.css', iosPhone, 520, 1000));

/* ---------------- shared tablet list rows ---------------- */
const listRows = (kind, selKey = 'drill') => TOOLS.map(t => {
  const st = kind === 'ios' && t.k === 'drill' ? 'yours' : t.st;
  const icon = kind === 'ios' ? lu(LU_ICON[st], 18) : ms(MS_ICON[st], 20);
  const cls = kind === 'ios' ? 'row' : 'arow';
  return `<div class="${cls}${t.k === selKey ? ' sel' : ''}" role="button" tabindex="0">${sil(t.k, st === 'avail' ? 'on' : 'out', kind === 'ios' ? 48 : 52)}<div><div class="top"><span class="nm">${t.n}</span><span class="dep">£${t.dep}</span></div><div class="st">${icon}<span>${STATUS_TEXT[st]}</span></div></div></div>`;
}).join('');

/* ---------------- iPad landscape ---------------- */
const side = (icon, label, sel, n) => `<div class="side-item${sel ? ' sel' : ''}">${lu(icon, 22)}<span>${label}</span>${n ? `<span class="n">${n}</span>` : ''}</div>`;
const ipad = `<div class="device pad-dev ipad"><div class="screen"><div class="cols">
  <nav class="sidebar" aria-label="Toolshed"><div class="side-list">
    <div class="brand">${sil('drill', 'on', 30)}<span class="word">TOOLSHED</span></div>
    ${side('wrench', 'Browse', true)}${side('clipboard-list', 'My loans')}${side('warehouse', 'Shed')}${side('user-round', 'Account')}
    <div class="side-cap">Categories</div>
    ${CATS.map(([i, l, n]) => side(i, l, false, n)).join('')}
    <div class="shed-now">${lu('clock', 22)}<div class="t-foot"><b class="k">The shed is open today</b><br><span class="muted">Sat 10:00 to 12:00. Next: Mon 18:00 to 19:30.</span></div></div>
  </div></nav>
  <section class="col-list wall" aria-label="Tools">
    <div class="head">
      <div class="t-large">Browse</div>
      <div class="searchf">${lu('search', 20)}<span>Search tools</span></div>
      <div class="seg"><div class="on">All tools</div><div>Free today</div></div>
    </div>
    <div class="rows">${listRows('ios')}</div>
    <div class="list-foot t-cap">Showing 9 of 38 tools. Deposit is at the right. Borrow Sat to Mon.</div>
  </section>
  <section class="col-detail" aria-label="Cordless drill">
    ${hero('t', 52)}
    <button class="nav-btn r glass" aria-label="Share this tool">${lu('share', 22)}</button>
    <div class="body blocks wide">
      <div class="block tight">
        <h1 class="t-title1">Cordless drill</h1>
        <p class="t-sub muted">${SUB}</p>
        <p class="t-sub status-line yours">${lu('ticket', 18)}<span><b>Reserved for you.</b> Pick up Sat 19 Dec, 11:00.</span></p>
        <p class="t-sub muted">${COND_LONG}</p>
      </div>
      <div class="block"><div class="t-head">Free days, 12 Dec to 8 Jan</div>${strip(4)}${legend}</div>
      <div class="block"><div class="t-head">Terms you agreed</div>${iosTerms}</div>
    </div>
  </section>
  <aside class="col-panel" aria-label="Reservation">
    <div class="t-title3">Your reservation</div>
    <div class="ticket">
      <div class="tag-head">${lu('key-round', 20, 2)}<span>PICKUP CODE</span></div>
      <div class="tk-body"><div class="code" style="font-size:76px">4826</div></div>
      <p class="tk-note t-sub">Show this at the shed on Sat 19 Dec, 11:00. A volunteer reads it back and hands over the drill.</p>
      <div class="tk-rows t-foot">
        <div><span>Tool</span><b>Cordless drill, hook 07</b></div>
        <div><span>Pick up</span><b>Sat 19 Dec, 11:00</b></div>
        <div><span>Back by</span><b>Mon 21 Dec, 19:30</b></div>
        <div><span>Deposit</span><b>£20, refunded</b></div>
        <div><span>Late</span><b>£2 a day</b></div>
      </div>
    </div>
    <div class="actions">
      <button class="btn sec">${lu('calendar-plus', 20)}Add to Calendar</button>
      <button class="btn txt danger">Cancel reservation</button>
      <p class="t-cap muted" style="text-align:center">Free to cancel until Fri 18 Dec, 18:00.</p>
    </div>
    <div class="panel-box t-foot">
      <div class="line">${lu('map-pin', 20)}<div><b>The shed, Mill Lane yard</b><br><span class="muted">Behind the Methodist hall. Step-free door on the yard side.</span></div></div>
      <dl><dt>Mon</dt><dd>18:00 to 19:30</dd><dt>Thu</dt><dd>18:00 to 19:30</dd><dt>Sat</dt><dd>10:00 to 12:00</dd></dl>
    </div>
  </aside>
</div></div></div>`;
write('ipados.html', page('Toolshed, iPadOS', 'ios.css', ipad, 1330, 970));

/* ---------------- Android phone: detail with offline state ---------------- */
const mterm = (icon, strong, rest) => `<div class="term">${ms(icon, 24)}<div class="m-body-m"><strong>${strong}</strong> <span>${rest}</span></div></div>`;
const aTermsShort = `<div class="terms">
  ${mterm('event_available', 'Loan 3 days.', 'Back Mon 21 Dec, 19:30.')}
  ${mterm('payments', 'Deposit £20,', 'refunded when it’s back.')}
  ${mterm('alarm', 'Late: £2 a day', 'off the deposit.')}
  ${mterm('event_busy', 'Cancel free', 'until Fri 18 Dec, 18:00.')}</div>`;
const mterm2 = (icon, strong, rest) => `<div class="term two">${ms(icon, 24)}<div class="m-body-m"><strong>${strong}</strong><span>${rest}</span></div></div>`;
const aTermsLong = `<div class="terms">
  ${mterm2('event_available', 'Loan: 3 days', 'Back at the shed by 19:30 on Mon 21 Dec.')}
  ${mterm2('payments', 'Deposit: £20', 'Paid at pickup, refunded when the drill comes back.')}
  ${mterm2('alarm', 'If it’s late: £2 a day', 'Comes off the deposit.')}
  ${mterm2('event_busy', 'Cancel free', 'until Fri 18 Dec, 18:00.')}</div>`;
const aSlots = `<div class="slots" role="group" aria-label="Pickup time, Saturday 19 December">
  <button class="slot">10:00</button><button class="slot taken" disabled aria-label="10:30, taken">10:30</button>
  <button class="slot sel">${ms('check', 18)}11:00</button><button class="slot">11:30</button></div>`;
const aPhone = `<div class="device phone"><div class="screen">
  <div class="cam"></div>
  <div class="statusbar"><span>10:12</span><span class="sb-r">${statusIcons()}</span></div>
  <div class="content">
    ${hero('p', 40)}
    <div class="body blocks">
      <div class="banner" role="status">${ms('cloud_off', 24)}<span class="m-body-m">Offline. Showing availability from 10:04.</span><button class="mbtn text">Retry</button></div>
      <div class="block tight">
        <h1 class="m-head-s">Cordless drill</h1>
        <p class="m-body-m muted">${SUB}</p>
        <p class="m-body-m status-line">${ms('schedule', 20)}<span><b>On loan until 14 Dec.</b> Free from Tue 15 Dec.</span></p>
      </div>
      <div class="block"><div class="m-title-m">Free days, 12 to 25 Dec</div>${strip(2)}</div>
      <div class="block"><div class="m-label-l">Pick up Sat 19 Dec <span class="muted" style="font-weight:400">· shed hours 10:00 to 12:00</span></div>${aSlots}</div>
      <div class="surface-box"><div class="m-title-m">Before you reserve</div>${aTermsShort}</div>
    </div>
  </div>
  <header class="appbar"><button class="ibtn scrim" aria-label="Back">${ms('arrow_back', 24)}</button><span class="sr">Cordless drill</span><span style="flex:1"></span><button class="ibtn scrim" aria-label="Share this tool">${ms('share', 24)}</button><button class="ibtn scrim" aria-label="More options">${ms('more_vert', 24)}</button></header>
  <footer class="bottombar">
    <div class="sum"><div class="m-label-l">Sat 19 Dec, 11:00</div><div class="m-body-s muted">Reserving needs a connection</div></div>
    <button class="mbtn dis" disabled>Reserve drill</button>
  </footer>
  <div class="gesture"></div>
</div></div>`;
write('android.html', page('Toolshed, Android', 'android.css', aPhone, 530, 1040));

/* ---------------- Android tablet: rail, list-detail, supporting pane ---------------- */
const rail = (icon, label, sel) => `<div class="ri${sel ? ' sel' : ''}"><span class="ind">${ms(icon, 24)}</span><span>${label}</span></div>`;
const aT = `<div class="device tab-dev"><div class="screen"><div class="tcols">
  <nav class="rail" aria-label="Toolshed"><div class="brand">TOOLSHED</div>${rail('home_repair_service', 'Browse', true)}${rail('inventory_2', 'My loans')}${rail('warehouse', 'Shed')}${rail('person', 'Account')}</nav>
  <section class="tlist wall" aria-label="Tools">
    <div class="sbar">${ms('search', 24)}<span>Search tools</span></div>
    <div class="chips"><div class="chip sel"><span class="chip-body">${ms('check', 18)}All</span></div><div class="chip"><span class="chip-body">Free today</span></div><div class="chip"><span class="chip-body">Power tools</span></div></div>
    <div class="list-cap m-body-s">38 tools. Deposit is at the right. Borrow Sat to Mon.</div>
    <div>${listRows('and')}</div>
  </section>
  <section class="tdetail" aria-label="Cordless drill">
    ${hero('t', 52)}
    <div class="body blocks wide">
      <div class="block tight">
        <h1 class="m-head-s">Cordless drill</h1>
        <p class="m-body-m muted">${SUB}</p>
        <p class="m-body-m status-line">${ms('schedule', 20)}<span><b>On loan until 14 Dec.</b> Free from Tue 15 Dec.</span></p>
        <p class="m-body-m muted">${COND_LONG}</p>
      </div>
      <div class="block"><div class="m-title-m">Free days, 12 Dec to 8 Jan</div>${strip(4)}${legend}</div>
      <div class="block"><div class="m-title-m">What’s included</div>
        <ul class="incl m-body-m"><li>${ms('check', 20)}Two 18 V batteries and a charger</li><li>${ms('check', 20)}12 drill and driver bits</li><li>${ms('check', 20)}Hard case with the hook-07 tag</li><li>${ms('check', 20)}Spare chuck key (please return it)</li></ul></div>
    </div>
  </section>
  <aside class="tsupport" aria-label="Reservation">
    <div class="block tight"><div class="m-title-l">Reserve the drill</div><div class="m-body-m muted">Sat 19 Dec. These are the full terms.</div></div>
    <div class="block"><div class="m-label-l">Pickup time</div>
      <div class="slots two" role="group" aria-label="Pickup time, Saturday 19 December"><button class="slot">10:00</button><button class="slot taken" disabled aria-label="10:30, taken">10:30</button><button class="slot sel">${ms('check', 18)}11:00</button><button class="slot">11:30</button></div></div>
    ${aTermsLong}
    <div class="block"><button class="mbtn fill">Reserve drill</button>
    <p class="m-body-m muted" style="text-align:center">No payment now. Free to cancel until Fri 18 Dec, 18:00.</p></div>
    <div class="shed-card m-body-m"><div class="term">${ms('location_on', 24)}<div><strong>The shed, Mill Lane yard</strong><br><span class="m-body-s muted">Behind the Methodist hall. Step-free door on the yard side.</span></div></div>
      <dl class="m-body-s"><dt>Mon, Thu</dt><dd>18:00 to 19:30</dd><dt>Sat</dt><dd>10:00 to 12:00</dd></dl></div>
  </aside>
</div></div></div>`;
write('android-tablet.html', page('Toolshed, Android tablet', 'android.css', aT, 1420, 940));
console.log('built');

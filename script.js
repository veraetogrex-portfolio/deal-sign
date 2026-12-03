// VECTOR CRM · Deal Sign — zero dependencies.
// <section class="vc" data-assets="assets/"></section> becomes the Team West dashboard on Dec 2.
// A click on "Proposal #024" in Awaiting signature unfolds the proposal as a light sheet; "Sign as Nia Vale" draws Nia's signature on it
// and opens the deal: the green mark runs along the stages to Signed, the signed sheet opens in Documents, the history gets one event.
// Back on the dashboard the row turns green and leaves the widget: Contracts signed 3 → 4, December's bar grows by the proposal's total,
// the open pipeline drops by the same sum, Maya's line grows, the activity gets "Proposal signed". Every number is counted from the lists below.
;(() => {
  'use strict';

  const svg = (d, o = {}) => `<svg width="${o.s || 18}" height="${o.s || 18}" viewBox="0 0 24 24" fill="none" stroke="${o.c || 'currentColor'}" stroke-width="${o.w || 1.8}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const P = {
    dashboard: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
    pipeline: '<rect x="3" y="4" width="5" height="16" rx="1.5"/><rect x="10" y="4" width="5" height="11" rx="1.5"/><rect x="17" y="4" width="4" height="7" rx="1.5"/>',
    deals: '<path d="M3 12l9-9h8v8l-9 9z"/><circle cx="16" cy="8" r="1.5"/>',
    contacts: '<circle cx="9" cy="9" r="3.2"/><path d="M3.5 19c.8-3 3-4.5 5.5-4.5s4.7 1.5 5.5 4.5M16 6.5a3 3 0 0 1 0 5.6M17.5 14.8c1.6.6 2.6 2 3 4.2"/>',
    inbox: '<path d="M4 13l2.5-8h11L20 13v6H4z"/><path d="M4 13h4.5l1.5 2.5h4l1.5-2.5H20"/>',
    meetings: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
    reports: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    check: '<path d="m5 12 5 5 9-10"/>',
    back: '<path d="m15 6-6 6 6 6"/>', mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
    doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
    pen: '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/>',
    down: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
    pin: '<path d="M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11z"/><circle cx="12" cy="10" r="2"/>',
  };
  const NAV = ['dashboard', 'pipeline', 'deals', 'contacts', 'inbox', 'meetings', 'reports', 'settings'];
  const TODAY = 'Dec 2';
  const SIGN = 'M6 52c14-26 26-32 30-18s-8 26 4 18 20-36 30-24-6 26 9 18 15-20 27-14 3 18 18 12 26-14 44-8 33 0 66-6';   // Nia's signature, drawn once

  const TEAM = [{ id: 'maya', name: 'Maya Reed', pic: 'maya.jpg' }, { id: 'sam', name: 'Sam Ortiz', pic: 'sam.jpg' }, { id: 'elsa', name: 'Elsa Park', pic: 'elsa.jpg' }, { id: 'owen', name: 'Owen Hart', pic: 'owen.jpg' }];
  const ITEMS = [['Team seats', '20 seats × $300 · yearly', 6000], ['Onboarding', 'one-time · 3 sessions', 1500], ['Priority support', '12 months', 500]];
  const TOTAL = ITEMS.reduce((n, i) => n + i[2], 0);
  // proposals waiting for the client's signature; the first one is the one the video signs
  const WAIT = [
    { doc: 'Proposal #024', co: 'Alder Room', tile: '#9FE3C9', amt: TOTAL, pic: 'nia.jpg', who: 'Nia Vale', note: 'today 11:00', owner: 'maya' },
    { doc: 'Proposal #021', co: 'Cedar & Pine', tile: '#E9D3A8', amt: 11200, pic: 'IB', who: 'Iris Bell', note: 'sent Nov 25', owner: 'sam' },
    { doc: 'Renewal #017', co: 'Northgate Legal', tile: '#C9D3FF', amt: 6400, pic: 'PN', who: 'Paul Nair', note: 'sent Nov 28', owner: 'elsa' },
  ];
  // contracts already signed in December: [company, amount, owner, day]
  const SIGNED = [['Juniper Hotels', 12000, 'sam', 'Dec 1'], ['Kestrel Freight', 9400, 'elsa', 'Dec 1'], ['Meadow & Co', 11100, 'maya', 'Dec 2']];
  const EARLY = [['Lead', 4, 15100], ['Qualified', 4, 29700]];   // open deals before a proposal goes out
  const MONTHS = [['Jul', 21400], ['Aug', 26800], ['Sep', 24100], ['Oct', 31900], ['Nov', 50000]];   // revenue booked, closed months
  const WIN90 = [8, 24];                                           // won and closed in the 90 days before December
  // [time, pic, who, what, detail]
  const ACTIVITY = [
    ['09:10', 'maya.jpg', 'Maya Reed', 'Meadow & Co signed', `Agency plan · ${money(11100)}`],
    ['Dec 1', 'nia.jpg', 'Nia Vale', 'Opened Proposal #024', '6th time · page 4, pricing'],
    ['Dec 1', 'elsa.jpg', 'Elsa Park', 'Kestrel Freight signed', `Fleet desk · ${money(9400)}`],
    ['Dec 1', 'sam.jpg', 'Sam Ortiz', 'Juniper Hotels signed', `Front desk CRM · ${money(12000)}`],
  ];
  function money(n) { return `$${Math.round(n).toLocaleString('en-US')}`; }
  const sum = l => l.reduce((n, x) => n + x, 0);

  // the deal behind Proposal #024: people, stages, files and the negotiation history
  const PEOPLE = {
    nia: { name: 'Nia Vale', pic: 'nia.jpg', role: 'Head of Operations', co: 'Alder Room' },
    theo: { name: 'Theo Grant', pic: 'TG', role: 'Finance director', co: 'Alder Room' },
    maya: { name: 'Maya Reed', pic: 'maya.jpg', role: 'Account executive', co: 'VECTOR' },
    sam: { name: 'Sam Ortiz', pic: 'sam.jpg', role: 'Solutions engineer', co: 'VECTOR' },
  };
  const STAGES = [['Qualified', 'Nov 12'], ['Demo', 'Nov 18'], ['Proposal', 'Nov 24'], ['Signature', 'Nov 27'], ['Signed', ''], ['Closed Won', '']];
  const SIG = 3;                                     // the stage the deal waits on: Signature
  // [file, meta, status, who] — the first one is the proposal the video signs
  const DOCS = [
    ['Proposal #024', '4 pages · sent Nov 27', 'pending', 'maya'],
    ['Order form AR-1130', 'draft · Nov 27', 'draft', 'maya'],
    ['Security review', 'PDF · Nov 21', 'ok', 'sam'],
    ['Mutual NDA', 'PDF · Nov 14', 'ok', 'nia'],
  ];
  // [date, who, kind, text, quote]
  const HISTORY = [
    ['Dec 1', 'nia', 'Email', 'Signed copy comes back tomorrow', 'Theo approved the budget — I’ll sign the proposal with Maya in the morning.'],
    ['Nov 27', 'maya', 'Proposal', `Proposal #024 sent · ${money(TOTAL)}`, ''],
    ['Nov 26', 'theo', 'Call', 'Onboarding at $1,500 agreed', 'Three sessions instead of five, same price per seat.'],
    ['Nov 24', 'sam', 'Demo', 'Demo for 12 team leads', ''],
  ];

  class DealSign {
    constructor(root) {
      this.root = root;
      const A = this.A = root.dataset.assets || 'assets/';
      this.pic = (pic, cls = 'vc-av') => (pic.includes('.') ? `<img class="${cls}" src="${A}${pic}" alt="">` : `<span class="vc-ini ${cls}" aria-hidden="true">${pic}</span>`);
      root.innerHTML = `
<img class="vc-bg" src="${A}office-bg.jpg" alt="">
<div class="vc-tint"></div>
<div class="vc-shell">
  <nav class="vc-side" aria-label="Main">
    <div class="vc-logo"><svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><path d="M4 6l9 15 9-15" fill="none" stroke="#EEF2F8" stroke-width="2.2" stroke-linejoin="round"/><circle cx="13" cy="9" r="2.6" fill="#6CB6FF"/></svg><b>VECTOR</b><span>CRM</span></div>
    <div class="vc-team vc-pane"><div class="vc-stack">${TEAM.map(m => `<img src="${A}${m.pic}" alt="">`).join('')}</div><div><div class="vc-t13">Team West</div><div class="vc-t11">4 people · Sales</div></div></div>
    ${NAV.map(n => `<a class="vc-nav${n === 'dashboard' ? ' is-on' : ''}" href="#" data-nav="${n}"${n === 'dashboard' ? ' aria-current="page"' : ''}>${svg(P[n])}${n[0].toUpperCase() + n.slice(1)}${n === 'inbox' ? '<span class="vc-badge">3</span>' : n === 'meetings' ? '<span class="vc-badge">2</span>' : ''}</a>`).join('')}
    <div class="vc-next vc-pane"><div class="vc-bt-top"><span>Next up</span><span>11:00</span></div><div class="vc-nx"><img class="vc-av" src="${A}nia.jpg" alt=""><div><div class="vc-t13">Meet Nia Vale</div><div class="vc-t11">Alder Room · 3rd floor</div></div></div></div>
    <div class="vc-board-team vc-pane" data-owners></div>
    <div class="vc-me"><img class="vc-av" src="${A}maya.jpg" alt="" style="width:36px;height:36px"><div><div class="vc-t13">Maya Reed</div><div class="vc-t11">Account executive</div></div></div>
  </nav>
  <main class="vc-main">
   <section class="vc-view is-on" data-view="dash" aria-label="Dashboard" data-dash-view></section>
   <section class="vc-view" data-view="doc" aria-label="Proposal #024" data-doc-view></section>
   <section class="vc-view" data-view="deal" aria-label="Deal" data-deal-view></section>
  </main>
</div>`;
      this.$ = s => root.querySelector(s); this.$$ = s => [...root.querySelectorAll(s)];
      root.addEventListener('click', e => {
        const doc = e.target.closest('[data-doc]'); if (doc) this.open('doc', doc);
        if (e.target.closest('[data-sign]')) this.sign();
        if (e.target.closest('[data-to-dash]')) this.open('dash');
        if (e.target.closest('[data-to-deal]')) this.open('deal');
        const n = e.target.closest('[data-nav]'); if (n && n.dataset.nav === 'dashboard') this.open('dash');
        if (e.target.closest('a[href="#"]')) e.preventDefault();
      });
      root.addEventListener('keydown', e => { if (e.key === 'Escape') this.open('dash'); });
      this.reset();
    }

    sheet(signed, draw, cls = '') {
      return `<article class="vc-sheet ${cls}" aria-label="Proposal #024">
        <header class="vc-sh"><div class="vc-sl"><svg width="20" height="20" viewBox="0 0 26 26" aria-hidden="true"><path d="M4 6l9 15 9-15" fill="none" stroke="#18202E" stroke-width="2.4" stroke-linejoin="round"/><circle cx="13" cy="9" r="2.6" fill="#2F7FD6"/></svg><b>VECTOR</b></div><span>Proposal #024 · page 4 of 4</span></header>
        <h2>Workspace rollout for Alder Room</h2>
        <p class="vc-sp">Prepared for Nia Vale, Head of Operations · by Maya Reed · valid until Dec 11, 2026</p>
        <div class="vc-st">${ITEMS.map(([n, q, a]) => `<div><b>${n}</b><span>${q}</span><em>${money(a)}</em></div>`).join('')}
          <div class="is-total"><b>Total, first year</b><span>billed yearly from Dec 1, 2026 · net 15</span><em>${money(TOTAL)}</em></div></div>
        <ul class="vc-terms"><li>20 seats for the operations, community and front desk teams</li><li>Data import from the current booking sheets in week one</li><li>Seats can be added at $300 a year at any time</li></ul>
        <div class="vc-sigs">
          <div class="vc-sg${signed ? ' is-signed' : ''}" data-sg><span>Accepted for Alder Room</span><svg viewBox="0 0 260 70" aria-hidden="true"><path class="vc-ink${draw ? ' is-draw' : ''}" d="${SIGN}"/></svg><b>Nia Vale</b><small>Head of Operations · ${signed ? TODAY + ', 2026' : 'date'}</small></div>
          <div class="vc-sg is-signed is-ours"><span>For VECTOR</span><svg viewBox="0 0 260 70" aria-hidden="true"><path class="vc-ink" d="M8 48c18-20 30-30 34-16s-12 22 2 14 22-30 34-20-4 20 12 12 24-16 40-10 40 2 74-8"/></svg><b>Maya Reed</b><small>Account executive · Nov 27, 2026</small></div>
        </div>
      </article>`;
    }

    // the dashboard; `fresh` plays the signing once: the row turns green and leaves, the numbers and the bar take the proposal in
    renderDash(fresh) {
      const s = this.signed, f = fresh ? ' is-fresh' : '';
      const wait = s ? WAIT.slice(1) : WAIT, signed = s ? [...SIGNED, ['Alder Room', TOTAL, 'maya', TODAY]] : SIGNED;
      const booked = sum(signed.map(x => x[1])), open = sum(EARLY.map(x => x[2])) + sum(wait.map(w => w.amt)), openN = sum(EARLY.map(x => x[1])) + wait.length;
      const won = WIN90[0] + SIGNED.length, closed = WIN90[1] + SIGNED.length;   // a signature is not a win yet: Closed Won comes after the invoice
      const kpi = (l, v, sub, chg) => `<div class="vc-pane vc-kpi${chg && s ? ' is-changed' + f : ''}"><div class="vc-kl">${l}</div><div class="vc-kv"><span>${v}</span>${chg && s ? `<span class="vc-chip${chg[0] === '−' ? ' is-down' : ''}">${chg}</span>` : ''}</div><div class="vc-ks">${sub}</div></div>`;
      this.owners(signed);
      this.$('[data-dash-view]').innerHTML = `
    <div class="vc-head">
      <div><h1 class="vc-h1">Dashboard</h1><p class="vc-sub">December 2026 · Team West · today, ${TODAY}</p></div>
      <div class="vc-tools"><div class="vc-search">${svg(P.search, { s: 16 })}Search deals<kbd>⌘K</kbd></div>
        <button class="vc-ib" type="button" aria-label="Notifications">${svg(P.bell)}<span class="vc-dot"></span></button>
        <button class="vc-pill is-main" type="button">${svg(P.plus, { s: 16, w: 2.2 })}New deal</button></div>
    </div>
    <div class="vc-dash">
      <div class="vc-dkpis">
        ${kpi('Revenue booked', money(booked), 'December, month to date', `+${money(TOTAL)}`)}
        ${kpi('Contracts signed', signed.length, `December · ${wait.length} awaiting signature`, '+1')}
        ${kpi('Open pipeline', money(open), `${openN} open deals`, `−${money(TOTAL)}`)}
        ${kpi('Win rate', `${Math.round(won / closed * 100)}%`, `${won} won of ${closed} closed · 90 days`)}
      </div>
      <section class="vc-pane vc-chart" aria-label="Revenue booked by month"><div class="vc-mh"><span class="vc-mt">Revenue booked</span><span class="vc-sub">by month, signed contracts</span></div>${this.bars(booked, s, f)}</section>
      <section class="vc-pane vc-wait${f}" aria-label="Awaiting signature"><div class="vc-mh"><span class="vc-mt">Awaiting signature</span><span class="vc-sub">${wait.length} proposals · ${money(sum(wait.map(w => w.amt)))}</span></div>
        ${(s && fresh ? WAIT : wait).map((w, i) => { const main = w === WAIT[0], tag = main && !s ? 'button type="button" data-doc' : 'div';
          return `<${tag} class="vc-wrow${main ? (s ? ' is-gone' : ' is-main') : ''}"><span class="vc-tile" style="background:${w.tile}">${w.co.split(/[ &]+/).map(x => x[0]).join('').slice(0, 2)}</span>
            <span class="vc-wn"><b>${w.co}</b><small>${w.doc} · ${w.note}</small></span>${this.pic(w.pic)}<span class="vc-wa">${money(w.amt)}</span>
            ${main && s ? `<span class="vc-ds is-ok">${svg(P.check, { s: 12, w: 2.8 })}Signed</span>` : ''}</${tag.split(' ')[0]}>`; }).join('')}
        <div class="vc-wf"><span>Signed today</span>${signed.filter(x => x[3] === TODAY).map(x => `<span class="vc-ds is-ok${x[0] === WAIT[0].co ? ' is-new' : ''}">${svg(P.check, { s: 12, w: 2.8 })}${x[0]}</span>`).join('')}</div></section>
      <section class="vc-pane vc-funnel" aria-label="Pipeline by stage"><div class="vc-mh"><span class="vc-mt">Pipeline by stage</span><span class="vc-sub">deals and value</span></div>
        ${(() => { const rows = [...EARLY, ['Awaiting signature', wait.length, sum(wait.map(w => w.amt))], ['Signed · December', signed.length, booked]], top = Math.max(...rows.map(r => r[2]), sum(SIGNED.map(x => x[1])) + TOTAL);   // one scale before and after the signature
          return rows.map(([n, c, v], i) => `<div class="vc-fr${i === 3 ? ' is-won' : ''}${i >= 2 && s ? ' is-changed' + f : ''}"><span>${n}</span><b>${c}</b><div class="vc-fb"><i style="width:${v / top * 100}%"></i></div><em>${money(v)}</em></div>`).join(''); })()}</section>
      <section class="vc-pane vc-feed" aria-label="Activity"><div class="vc-mh"><span class="vc-mt">Activity</span><span class="vc-sub">today and yesterday</span></div>
        ${s ? `<div class="vc-ac is-signed${f}"><i>${svg(P.check, { s: 11, w: 3, c: '#062616' })}</i><div><b>Proposal signed · Alder Room</b><span>Nia Vale · in person · ${money(TOTAL)}</span></div><small>11:24</small></div>` : ''}
        ${ACTIVITY.slice(0, s ? 3 : 4).map(([t, p, who, a, b]) => `<div class="vc-ac">${this.pic(p)}<div><b>${a}</b><span>${who} · ${b}</span></div><small>${t}</small></div>`).join('')}</section>
    </div>`;
    }

    // the sidebar's December by owner
    owners(signed) {
      const by = TEAM.map(m => [m, sum(signed.filter(x => x[2] === m.id).map(x => x[1]))]), top = Math.max(...by.map(b => b[1]), 1);
      this.$('[data-owners]').innerHTML = `<div class="vc-bt-top"><span>Signed · December</span><span>by owner</span></div>
        ${by.map(([m, v]) => `<div class="vc-mate"><img src="${this.A}${m.pic}" alt=""><span>${m.name.split(' ')[0]}</span><b>${money(v)}</b><div class="vc-mbar"><i style="width:${v / top * 100}%"></i></div></div>`).join('')}`;
    }

    // revenue booked by month: closed months grey-blue, December to date; the signed proposal lands on top of December in green
    bars(booked, s, f) {
      const W = 680, H = 262, L = 50, B = 28, T = 26, hi = 60000, y = v => T + (hi - v) / hi * (H - T - B), bw = 58, gap = (W - L - 6 * bw) / 6;
      const x = i => L + gap / 2 + i * (bw + gap), dec = booked - (s ? TOTAL : 0);
      return `<svg class="vc-bars${f}" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Revenue booked by month, December ${money(booked)} to date">
        ${[0, 20000, 40000, 60000].map(v => `<line class="vc-grid" x1="${L}" x2="${W}" y1="${y(v)}" y2="${y(v)}"/><text class="vc-ax" x="${L - 10}" y="${y(v) + 4}" text-anchor="end">${v ? `$${v / 1000}k` : '$0'}</text>`).join('')}
        ${MONTHS.map(([m, v], i) => `<rect class="vc-bar" x="${x(i)}" y="${y(v)}" width="${bw}" height="${y(0) - y(v)}" rx="6"/><text class="vc-ax" x="${x(i) + bw / 2}" y="${H - 8}" text-anchor="middle">${m}</text>`).join('')}
        <rect class="vc-bar is-dec" x="${x(5)}" y="${y(dec)}" width="${bw}" height="${y(0) - y(dec)}" rx="6"/>
        ${s ? `<rect class="vc-bar is-new" x="${x(5)}" y="${y(booked)}" width="${bw}" height="${y(dec) - y(booked) + 6}" rx="6"/>` : ''}
        <text class="vc-ax is-dec" x="${x(5) + bw / 2}" y="${H - 8}" text-anchor="middle">Dec</text>
        <text class="vc-bv${s ? ' is-new' : ''}" x="${x(5) + bw / 2}" y="${y(booked) - 10}" text-anchor="middle">${money(booked)}</text>
      </svg>`;
    }

    // the proposal as a light sheet, the pages beside it, the signers and what happened to the file
    renderDoc(draw) {
      const s = this.signed;
      this.$('[data-doc-view]').innerHTML = `
    <div class="vc-head">
      <div class="vc-dh"><span class="vc-tile is-xl is-doc">${svg(P.doc, { s: 24, c: '#18202E', w: 2 })}</span><div>
        <a class="vc-crumb" href="#" data-to-dash>${svg(P.back, { s: 14, w: 2 })}Dashboard · Awaiting signature</a>
        <h1 class="vc-h1"><span>Proposal #024</span><span class="vc-state${s ? ' is-signed' : ''}">${s ? `${svg(P.check, { s: 13, w: 2.8 })}Signed · ${TODAY}` : '<i></i>Awaiting signature'}</span></h1>
        <p class="vc-sub">Workspace rollout · Alder Room · ${money(TOTAL)} · 4 pages · sent Nov 27 by Maya Reed</p></div></div>
      <div class="vc-tools"><button class="vc-pill" type="button">${svg(P.down, { s: 16 })}Download PDF</button>${s ? '' : `<button class="vc-pill" type="button">${svg(P.mail, { s: 16 })}Send reminder</button>`}</div>
    </div>
    <div class="vc-docv">
      <div class="vc-pages" aria-label="Pages">${['Cover', 'Scope', 'Plan', 'Pricing & signatures'].map((n, i) => `<div class="vc-pg${i === 3 ? ' is-on' : ''}"><i>${'<u></u>'.repeat(i === 0 ? 2 : 5)}</i><span>${i + 1} · ${n}</span></div>`).join('')}</div>
      <div class="vc-desk">${this.sheet(s, draw)}
        <section class="vc-pane vc-will${s ? ' is-done' : ''}" aria-label="What the signature changes"><div class="vc-mh"><span class="vc-mt">${s ? 'Signing changed' : 'Signing will change'}</span><span class="vc-sub">on the dashboard</span></div>
          ${(() => { const was = sum(SIGNED.map(x => x[1]));
            return [['Contracts signed · December', SIGNED.length, SIGNED.length + 1], ['Revenue booked · December', money(was), money(was + TOTAL)], ['Awaiting signature', WAIT.length, WAIT.length - 1]]
              .map(([n, a, b]) => `<div class="vc-wl"><i>${s ? svg(P.check, { s: 11, w: 3, c: '#062616' }) : ''}</i><span>${n}</span><b>${a}<em>→</em>${b}</b></div>`).join(''); })()}</section></div>
      <div class="vc-dcol">
        <section class="vc-pane vc-signers" aria-label="Signers"><div class="vc-mh"><span class="vc-mt">Signers</span><span class="vc-sub">${s ? '2 of 2 signed' : '1 of 2 signed'}</span></div>
          <div class="vc-sr is-ok">${this.pic('maya.jpg')}<div><b>Maya Reed</b><span>VECTOR · e-signature · Nov 27</span></div><span class="vc-ds is-ok">${svg(P.check, { s: 12, w: 2.8 })}Signed</span></div>
          <div class="vc-sr${s ? ' is-ok' : ' is-wait'}">${this.pic('nia.jpg')}<div><b>Nia Vale</b><span>Alder Room · ${s ? `in person · ${TODAY}` : 'signing now'}</span></div><span class="vc-ds is-${s ? 'ok' : 'pending'}">${s ? `${svg(P.check, { s: 12, w: 2.8 })}Signed` : 'Pending'}</span></div>
          <div class="vc-mode">${svg(P.pen, { s: 14 })}<span>Signing in person on Maya’s screen</span></div>
          <button class="vc-pill is-sign is-wide" type="button" data-sign${s ? ' disabled' : ''}>${s ? svg(P.check, { s: 16, w: 2.2 }) : this.pic('nia.jpg', 'vc-av is-btn')}${s ? 'Signed by Nia Vale' : 'Sign as Nia Vale'}</button></section>
        <section class="vc-pane vc-act" aria-label="Document activity"><div class="vc-mh"><span class="vc-mt">Activity</span><span class="vc-sub">this file</span></div>
          ${s ? `<div class="vc-ac is-signed">${this.pic('nia.jpg')}<div><b>Signed by Nia Vale</b><span>in person · page 4</span></div><small>Dec 2 · 11:24</small></div>` : ''}
          ${[['Dec 1 · 18:32', 'nia.jpg', 'Opened by Nia Vale', '6th time · page 4'], ['Nov 30 · 09:05', 'TG', 'Opened by Theo Grant', 'pricing, page 4'], ['Nov 27 · 10:14', 'maya.jpg', 'Sent to Nia Vale', 'with the order form draft'], ['Nov 27 · 10:12', 'maya.jpg', 'Signed by Maya Reed', 'e-signature'], ['Nov 26 · 17:40', 'sam.jpg', 'Pricing checked by Sam Ortiz', '20 seats · onboarding $1,500']].map(([t, p, a, b]) => `<div class="vc-ac">${this.pic(p)}<div><b>${a}</b><span>${b}</span></div><small>${t}</small></div>`).join('')}</section>
      </div>
    </div>`;
    }

    // the deal after the signature: the mark runs to Signed, the signed sheet opens in Documents, the event arrives
    renderDeal(fresh) {
      const s = this.signed, at = s ? SIG + 2 : SIG, nia = PEOPLE.nia;   // once signed, Signed is done and Closed Won waits for its own step
      this.$('[data-deal-view]').innerHTML = `
    <div class="vc-head">
      <div class="vc-dh"><span class="vc-tile is-xl" style="background:#9FE3C9">AR</span><div>
        <a class="vc-crumb" href="#" data-to-dash>${svg(P.back, { s: 14, w: 2 })}Dashboard · Awaiting signature</a>
        <h1 class="vc-h1"><span>Workspace rollout</span><span class="vc-state${s ? ' is-signed' : ''}">${s ? `${svg(P.check, { s: 13, w: 2.8 })}Signed · ${TODAY}` : '<i></i>Signature pending'}</span></h1>
        <p class="vc-sub">Alder Room · coworking · 3 floors · 240 members</p></div></div>
      <div class="vc-tools"><span class="vc-amount">${money(TOTAL)}</span>
        <button class="vc-pill" type="button">${svg(P.phone, { s: 16 })}Log a call</button><button class="vc-pill is-main" type="button" data-to-dash>${svg(P.dashboard, { s: 16 })}Back to dashboard</button></div>
    </div>
    <section class="vc-pane vc-steps${fresh ? ' is-fresh' : ''}" aria-label="Stage">${STAGES.map(([n, d], i) => `<div class="vc-step${i < at ? ' is-done' : ''}${i === at && !s ? ' is-now' : ''}${i === SIG + 1 ? ' is-signed' : ''}${i === STAGES.length - 1 ? ' is-last' : ''}"><i>${i < at ? svg(P.check, { s: 12, w: 2.8, c: '#062616' }) : i + 1}</i><b>${n}</b><span>${i === SIG + 1 ? (s ? TODAY : 'next') : i === STAGES.length - 1 ? 'after invoice' : d}</span></div>`).join('<em class="vc-line"><u></u></em>')}</section>
    <div class="vc-deal">
      <div class="vc-dcol">
        <section class="vc-pane vc-contact" aria-label="Contact">${this.pic(nia.pic, 'vc-av is-xl')}<div class="vc-cn2">${nia.name}</div><div class="vc-sub">${nia.role} · ${nia.co}</div>
          <div class="vc-line2">${svg(P.mail, { s: 15 })}nia@alderroom.co</div><div class="vc-line2">${svg(P.phone, { s: 15 })}+1 415 555 0147</div>
          <div class="vc-line2 is-next">${svg(P.pin, { s: 15 })}Today 11:00 · Alder Room, 3rd floor</div>
          <img class="vc-floor" src="${this.A}alder-floor.jpg" alt=""></section>
        <section class="vc-pane vc-people" aria-label="People on the deal"><div class="vc-mh"><span class="vc-mt">People</span><span class="vc-sub">4 on this deal</span></div>
          ${Object.values(PEOPLE).map(p => `<div class="vc-pp">${this.pic(p.pic)}<div><b>${p.name}</b><span>${p.role} · ${p.co}</span></div></div>`).join('')}</section>
      </div>
      <div class="vc-dcol">
        <section class="vc-pane vc-docs" aria-label="Documents"><div class="vc-mh"><span class="vc-mt">Documents</span><span class="vc-sub">${DOCS.length} files</span></div>
          ${DOCS.map(([f, m, st, who], i) => { const done = st === 'ok' || (i === 0 && s);
            return `<div class="vc-drow${i === 0 ? ' is-main' : ''}${i === 0 && s ? ' is-signed' : ''}">
              <span class="vc-dic">${svg(P.doc, { s: 18 })}</span><span class="vc-dn"><b>${f}</b><small>${i === 0 && s ? `4 pages · signed ${TODAY}` : m}</small></span>
              ${this.pic(PEOPLE[who].pic)}<span class="vc-ds is-${done ? 'ok' : st}">${done ? `${svg(P.check, { s: 12, w: 2.8 })}${i === 0 || f === 'Mutual NDA' ? 'Signed' : 'Approved'}` : st === 'draft' ? 'Draft' : 'Awaiting signature'}</span></div>
              ${i === 0 && s ? `<div class="vc-open${fresh ? ' is-fresh' : ''}">${this.sheet(true, false, 'is-mini')}</div>` : ''}`; }).join('')}</section>
        <section class="vc-pane vc-task" aria-label="Next task"><span class="vc-box${s ? ' is-done' : ''}">${s ? svg(P.check, { s: 13, w: 2.8, c: '#062616' }) : ''}</span>
          <div><b${s ? ' class="is-done"' : ''}>Collect Nia’s signature on Proposal #024</b><span>${s ? `Done ${TODAY} · 11:24` : 'Due today · 12:00'}</span></div>${this.pic('maya.jpg')}
          ${s ? `<div class="vc-then"><span>Next</span><b>Kickoff with Nia · Dec 4, 10:00</b></div>` : ''}</section>
      </div>
      <section class="vc-pane vc-hist" aria-label="Negotiation history"><div class="vc-mh"><span class="vc-mt">History</span><span class="vc-sub">negotiation · ${HISTORY.length + (s ? 1 : 0)} events</span></div>
        ${s ? `<div class="vc-ev is-signed${fresh ? ' is-fresh' : ''}"><i>${svg(P.check, { s: 10, w: 3, c: '#062616' })}</i><span>${TODAY}</span><div><b>Proposal signed</b><small>Nia Vale · in person · recorded by Maya</small></div></div>` : ''}
        ${HISTORY.map(([d, who, k, t, q]) => `<div class="vc-ev"><i></i><span>${d}</span><div><b>${t}</b><small>${PEOPLE[who].name} · ${k}</small>${q ? `<q>${q}</q>` : ''}</div></div>`).join('')}</section>
    </div>`;
    }

    // signing: once, whatever the number of clicks — the ink runs, then the deal opens signed
    sign() {
      if (this.signed) return;
      this.signed = true;
      this.renderDoc(true);
      this.$('[data-doc-view] .vc-crumb').focus({ preventScroll: true });   // the focused Sign button is gone: keep focus inside, so Esc still leaves
      clearTimeout(this.t2); this.t2 = setTimeout(() => this.open('deal'), 1300);
    }

    // views: the proposal grows out of its row, the signed deal and the dashboard rise in
    open(view, from) {
      const cur = this.$('.vc-view.is-on'), next = this.$(`.vc-view[data-view="${view}"]`);
      if (view === 'doc' && this.signed) return;
      if (view === 'deal' && !this.signed) return;
      if (cur === next) return;
      clearTimeout(this.t2);
      const k = this.root.getBoundingClientRect().width / 1440, m = this.$('.vc-main').getBoundingClientRect();
      if (from) {   // remember the row: the sheet unfolds from it
        const r = from.getBoundingClientRect();
        this.origin = `${(r.left + r.width / 2 - m.left) / k}px ${(r.top + r.height / 2 - m.top) / k}px`;
      }
      if (view === 'doc') { this.renderDoc(); next.style.transformOrigin = this.origin || ''; next.dataset.enter = 'grow'; }
      else if (view === 'deal') { this.renderDeal(!this.dealSeen); this.dealSeen = true; next.dataset.enter = 'rise'; this.owners([...SIGNED, ['Alder Room', TOTAL, 'maya', TODAY]]); }
      else { this.renderDash(this.signed && !this.dashSeen); if (this.signed) this.dashSeen = true; next.dataset.enter = 'rise'; }
      cur.dataset.under = '';   // the new view comes in over the old one, never over an empty frame
      this.$$('[data-nav]').forEach(a => { const on = a.dataset.nav === (view === 'deal' ? 'deals' : 'dashboard'); a.classList.toggle('is-on', on); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
      this.view = view;
      cur.classList.remove('is-on'); cur.classList.add('is-out');
      next.classList.add('is-on');
      const f = next.querySelector('[data-sign]:not([disabled])') || next.querySelector('[data-doc]') || next.querySelector('.vc-pill[data-to-dash]') || next.querySelector('.vc-crumb');
      if (f) f.focus({ preventScroll: true });
      clearTimeout(this.t1); this.t1 = setTimeout(() => { cur.classList.remove('is-out'); delete cur.dataset.under; }, 560);
    }

    reset() {
      clearTimeout(this.t1); clearTimeout(this.t2);
      this.root.classList.add('is-instant');
      Object.assign(this, { view: 'dash', signed: false, origin: '', dealSeen: false, dashSeen: false });
      this.$$('.vc-view').forEach(v => { v.classList.toggle('is-on', v.dataset.view === 'dash'); v.classList.remove('is-out'); delete v.dataset.enter; delete v.dataset.under; });
      this.$$('[data-nav]').forEach(a => { const on = a.dataset.nav === 'dashboard'; a.classList.toggle('is-on', on); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
      this.renderDash();
      requestAnimationFrame(() => requestAnimationFrame(() => this.root.classList.remove('is-instant')));
    }
  }

  document.querySelectorAll('.vc').forEach(el => { el.dealSign = new DealSign(el); });
})();

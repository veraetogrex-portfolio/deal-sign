# Deal Sign

**The client signs on your screen. Watch the dashboard take the deal.**

![Deal Sign preview](preview.gif)

**Live demo:** [veraetogrex-portfolio.github.io/deal-sign](https://veraetogrex-portfolio.github.io/deal-sign/) · **Mockup:** [full-screen version](https://veraetogrex-portfolio.github.io/deal-sign/mockup/deal-sign.html)

A sales CRM dashboard on clear glass in three screens: open a proposal straight from the Awaiting signature widget, the client signs it on your screen, the deal moves to Signed with the signed file in Documents, and back on the dashboard the row leaves the widget, contracts go 3 → 4 and December's bar grows by $8,000. Keyboard path, every number counted from one data set. Vanilla HTML/CSS/JS, zero dependencies.

## Try it

- The dashboard opens on Team West, December 2: $32,500 booked from 3 contracts, and three proposals awaiting signature — Proposal #024 for Alder Room, $8,000, is first.
- Click the Proposal #024 row: the proposal grows out of it as a light sheet — three line items, Total $8,000, Maya's signature already there and Nia's line empty. The panel beside it says what the signature will change.
- Sign as Nia Vale: her signature draws onto the sheet, the signers turn 2 of 2 and the panel switches to "Signing changed". Clicking again does nothing — it signs once.
- The deal opens by itself: the stages run to Signed (Closed Won waits for the invoice), the signed sheet opens under Proposal #024 in Documents, the task closes and "Proposal signed" tops the history.
- Back to dashboard: the Alder Room row turns green and leaves the widget, Contracts signed 3 → 4, Revenue booked $40,500 with +$8,000 in green on December's bar, Open pipeline −$8,000, and the signing arrives in the activity feed.
- Keyboard: Tab to the Proposal #024 row, Enter opens it with focus on Sign, Enter signs; Esc steps back to the dashboard. Every control is a real button or link.
- With reduced motion on, transitions and the signature drawing are skipped.

## Use it

Three files and a folder of photos, no build step, no dependencies:

```
index.html   markup
style.css    styles
script.js    logic
assets/      office photo and portraits
```

Download the repo and open `index.html`, or copy the files into your project.

## License

MIT

# Biblical Wealth Budget Tracker

_Started 2026-06-16 21:52 UTC_

---

## User

I would like to create a budget tracking website with biblical type artwork througout the website. I would like to title to be Biblical Wealth. Centered around the lessons from the bible about wealth. The main sections I would like is to create an emergency fund. create and income and expense easy to use log. investment tab with live tracking integrated. debt tracker and a goal area that can be customized for holiday or house deposit for example. I want it to really represent christ and the bible throughout the website!

## Assistant

This is a meaty project — let me ask a focused round of questions before designing, so the look and scope land right.

_[tool: questions_v2]_

## User

Questions answered:
- aesthetic: Illuminated manuscript — gold leaf, ornate borders, deep parchment
- palette: Earthy olive, terracotta, stone (Holy Land)
- typography: Elegant serif (e.g. Cormorant / EB Garamond) — timeless & scriptural
- artwork_source: Decide for me
- fidelity: A fully interactive prototype (clickable, working logs & state)
- scope_first: Dashboard overview (all sections at a glance)
- variations: No — pick one strong direction and build it out
- investment_live: Design it to look live; wire real data later
- scripture_role: Use scripture from anywhere in the bible. Just dont deviate from the bible.
- audience: Anyone who wants to build biblical wealth using the knowledge from the Bible.

## Assistant

This is a great, meaty build. Let me lay out the plan and then build the full interactive prototype as a single Design Component.

_[tool: update_todos]_

_[tool: dc_write]_

Let me screenshot the dashboard and check each section.

_[tool: show_html]_

_[tool: show_html]_

Looks great. One bug: the verse citation overlaps the drop-cap float. Fix by clearing the float on all six citation lines.

_[tool: dc_html_str_replace]_

_[tool: show_html]_

The capture tool mishandles floats — let me check actual layout positions in the real DOM rather than trust the re-render.

_[tool: eval_js]_

Real DOM confirms no overlap (citation sits below the paragraph) — the earlier overlap was just a float-rendering artifact in the capture tool. The design is working. Marking todos done and handing to verification.

_[tool: update_todos]_

**Biblical Wealth** is built — a fully interactive prototype in illuminated-manuscript style (parchment, gold leaf, Holy-Land earth tones, Cormorant + EB Garamond).

Six working sections, each framed by a KJV scripture with an illuminated drop-cap:
- **The Storehouse** (dashboard) — net worth, monthly net, allocation bars, recent ledger, live portfolio mini, tithe tracker, goal progress
- **Emergency Fund** — a filling "vessel" with deposit/withdraw
- **Income & Expense** — working ledger: add/delete entries, category breakdown, income/expense/net totals
- **Investments** — simulated live tickers with animated sparklines (ready to wire to a real feed)
- **Debt Tracker** — balances, APR, make payments, mark settled
- **Goals & Vows** — customizable goals (house deposit, pilgrimage…), contribute, add your own

Everything persists to your browser, so your data survives reloads. Tweaks panel lets you toggle the scripture banners, set the tithe %, and pause/run the live market.

_[tool: ready_for_verification]_

Done. Open the **Investments** tab to watch the tickers move, and try adding entries in the ledger or contributing to a goal — it all saves automatically.

Two things worth deciding next:
- **Real market data** — the investment prices are simulated; I can wire them to a live feed when you're ready.
- **Imagery** — it's currently typographic/ornamental. If you'd like actual biblical artwork (frescoes, illuminated borders), send images and I'll drop them into hero spots.

## User

Top right corner add an option to change which currency they would like to use.

## Assistant

Adding a currency selector to the top-right that reformats all amounts. Let me wire it into state and the money formatters, then add the control.

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

Now the control in the top-right of the content area, above all sections:

_[tool: dc_html_str_replace]_

_[tool: eval_js]_

_[tool: eval_js]_

_[tool: eval_js]_

_[tool: show_html]_


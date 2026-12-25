# Bet Diary

**Your private Stake record.**

A one-page tracker for your Stake rounds: log each slip and see your real
record — win rate, profit/loss by sport and by odds range — instead of
remembering the wins and forgetting the losses.

## What it does

- **Scoreboard** — total staked, returned, profit/loss, win rate, ROI and
  pending bets, computed from settled bets only.
- **Where the money goes** — profit/loss split by sport and by odds band
  (short under 1.30 / mid 1.30–1.99 / long 2.00+), so you can see whether
  the short-odds grind or the bolder play actually pays.
- **Log a bet** — date, sport, pick, odds, stake, result (won / lost /
  refunded / pending), round label and note. A win's return is worked out
  from stake × odds, or from an amount you type in.
- **Every slip** — filter by result, sport or search text; delete any row.
- **Your data** — export/import JSON, restore the sample entries, or clear
  everything. Data lives only in the browser (localStorage). No account,
  no upload, nothing shared.

## Sample entries

The diary opens with sample entries so the scoreboard and breakdowns have
something to show. They are illustrative only — clear them (Your data →
clear everything) and log your own slips to start your real record. A
refund counts as its stake returned.

## Honesty notes

- Nothing here is a tip and no pick is a guaranteed win — the diary just
  shows what actually happened.
- Figures are only as good as the entries behind them; if a result looks
  wrong, delete the row and re-add it.

## Tech

One static page (`site/index.html`) plus a banner drawn with Python/PIL.
No build step. Published via GitHub Pages from the `site/` folder.

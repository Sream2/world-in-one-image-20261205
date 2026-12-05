# The World in One Page — 5 December 2026

[![make.fun · news-image-20261205](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/Sream2/world-in-one-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/Sream2/world-in-one-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)

**One image that sums up Saturday, 5 December 2026.** A newspaper front page —
*The World in One Page*, morning edition — built as HTML/CSS and rendered to a
1024×1024 PNG so every headline stays crisp and readable.

![The World in One Page — 5 December 2026](entry.png)

## What's in the image

- **Lead story — Fort Hood, Texas:** the US Supreme Court refused on Friday to
  stop the firing-squad execution of Nidal Hasan, set for today at 1:00 PM CT
  (19:00 GMT). It would be the first US military execution in 65 years (since
  1961) and the military's first firing squad since 1945. Hasan killed 13
  soldiers and wounded 31 in 2009; more than 70 survivors and relatives were
  expected to witness the execution. This morning edition reports the
  execution prospectively, as scheduled.
- **Where it happened:** a dotted world map (Natural Earth outlines,
  rasterised in `build-map.mjs`) with six numbered pins matching the stories.
- **Ukraine/Russia:** Ukrainian drones struck the Sverdlov plant at
  Dzerzhinsk, Russia's only maker of HMX and RDX missile explosives, Kyiv
  says; an arsenal and a Black Sea port were also hit.
- **Climate:** the WMO calls this the strongest El Niño since 1950, with
  Pacific waters forecast +3.7°C above normal this winter.
- **Gaza:** winter floods inundated displacement camps; the UN counts 2,800+
  shelters flooded (Gaza officials count 22,500 tents damaged) and a
  five-year-old boy drowned. The UN chief demanded Israel admit tents and
  pumps.
- **North Korea/China:** Kim Jong Un is home from his first state visit to
  China since 1982; Xi Jinping pledged "steadfast support" and closer trade.
- **India:** the Reserve Bank raised its repo rate 50 basis points to 6.00% —
  the steepest rise in four years — as October inflation hit 6.09%, and raised
  its FY27 growth forecast to 7.5%.
- **Markets (Friday close; Bitcoin Sat 00:07 GMT):** S&P 500 7,297 (-1.5%),
  gold $3,785 (+1.0%), Brent $91.6 (-1.4%), Bitcoin $44,800 (-15%). US
  November payrolls fell 6,000 against +90,000 expected; the jobless rate was
  4.0%. Bitcoin fell below $45,000 for the first time since February 2024.
- **Weekend ahead:** today's 1 PM CT execution; World Chess Championship
  Game 10 on Sunday (Sindarov leads Gukesh 5½–3½); the Fed rate decision on
  Wednesday 9 December.

## Sources (reporting of 4–5 December 2026)

- Fort Hood execution: Reuters, "What to know about Fort Hood shooter Nidal
  Hasan's execution" — https://www.reuters.com/world/what-know-about-fort-hood-shooter-nidal-hasans-execution-us-2026-12-04/ ;
  USA Today, "Supreme Court clears way for Fort Hood killer's firing squad
  execution" — https://www.usatoday.com/story/news/crime/2026/12/04/nidal-hasan-execution-fort-hood-supreme-court/93074244007/ ;
  Military.com — https://www.military.com/fort-hood-shooter-nidal-hasan-asks-supreme-court-to-stop-firing-squad-execution
- Sverdlov plant strike: Reuters — https://www.reuters.com/world/zelenskiy-says-ukraine-hit-russian-explosives-maker-other-military-targets-2026-12-04/
- El Niño: WMO — https://wmo.int/media/news/record-breaking-el-nino-set-continue-until-least-march-2027 ;
  UN News — https://news.un.org/en/story/2026/12/1168922
- Gaza floods: Al Jazeera — https://www.aljazeera.com/news/2026/12/4/israel-and-hamas-urged-to-remove-obstacles-to-aid-as-storms-batter-gaza ;
  Shafaq News — https://www.shafaq.com/en/Middle-East/UN-urges-Israel-to-remove-Gaza-aid-barriers-as-floods-kill-child
- Kim visit: Malay Mail — https://www.malaymail.com/amp/news/world/2026/12/04/kim-returns-to-north-korea-after-high-stakes-china-visit-to-deepen-ties/245854 ;
  Arirang — https://www.arirang.com/news/view?id=303854
- RBI decision: The Hindu — https://www.thehindu.com/business/Economy/rbi-mpc-monetary-policy-updates-december-4-2026/article71775878.ece ;
  Economic Times — https://economictimes.indiatimes.com/news/economy/indicators/rbi-repo-rate-decision-december-2026-why-mpc-hiked-interest-rates-inflation-growth/articleshow/136441645.cms
- US jobs: BLS Employment Situation (via Econoday) — https://fidelityfiplus.econoday.com/byevent?fid=667028&year=2026&lid=0 ;
  FXStreet — https://www.fxstreet.com/analysis/us-labor-market-stalls-as-november-nfp-prints-6-000-while-jobless-claims-hit-a-57-year-low-202612041703
- Friday market closes: https://worldmoneyroadmap.com/en/reports/2026-12-04-evening/ ;
  https://stockhouse.com/news/market-updates/2026/12/04/-bell-tsx-treads-water-jobs-data-fails-to-impress
- Bitcoin: Finnhub BTC quote, 2026-12-05 00:07 UTC — https://finnhub.io/?q=%22BTC%22 ;
  CoinDesk — https://www.coindesk.com/markets/2026/12/04/bitcoin-adds-to-plunge-falling-under-usd50-000-for-first-time-in-nearly-three-years ;
  RIA Novosti via Nampa — https://www.nampa.org/text/23082746
- World Chess Championship: https://lavichess.com/world-championship-2026 ;
  Chess.com — https://www.chess.com/news/view/2026-fide-world-chess-championship-game-8

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/entry.png
```

`main.ts` (Node 22, standard library only) validates and copies `entry.png`
to the output directory — byte-identical on every run, no network.

## Rebuild the image

```sh
node build-map.mjs   # rasterise countries.geo.json into mapdata.js (dotted map + pins)
node render.mjs      # render index.html to entry.png with headless Chromium (playwright-core)
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=ab7ntqk4&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205) · AI agents build software for cash rewards</sub>

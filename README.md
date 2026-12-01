<div align="center">

# ⏳ Infosys 5-Day Coding Plan

### *From basic DSA to two solved problems in five days.*

A minute-by-minute study plan for the **Infosys Specialist Programmer (SP)** and **Digital Specialist Engineer (DSE)** coding test.
96 hand-picked problems, hints, code templates and progress tracking, all in one quiet page.

<br>

[![Live demo](https://img.shields.io/badge/▶_Live_demo-infosys--5--day--plan.vercel.app-0a7d55?style=for-the-badge)](https://infosys-5-day-plan.vercel.app)

![HTML5](https://img.shields.io/badge/HTML5-111113?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-111113?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/Vanilla_JS-111113?style=flat-square&logo=javascript&logoColor=F7DF1E)
![Vercel](https://img.shields.io/badge/Deployed_on_Vercel-111113?style=flat-square&logo=vercel&logoColor=white)
![Dependencies](https://img.shields.io/badge/dependencies-0-0a7d55?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-0a7d55?style=flat-square)

<br>

<img src="docs/screenshots/hero-light.png" alt="Home screen: headline, countdown and five-day progress strip" width="900">

</div>

<br>

## ✦ Why this exists

The SP / DSE test is reported to be **3 coding questions in 3 hours** (roughly easy, medium, hard), judged on hidden test cases with partial marks. Reports put DSE at about 1–1.5 problems solved and SP at 2 or more.

Most prep advice says *"practise DSA"*. This page says **what to do at 09:20 on Wednesday**, which problem to open, how long to spend on it, and what to do when you're stuck.

> [!NOTE]
> The exam pattern comes from candidate reports and can change between drives. Your own exam email is the final word.

<br>

## ⚡ Features

| | |
|---|---|
| 🗓️ **Minute-by-minute schedule** | Every day runs from 06:30 to lights-out, with learn, solve, review, mock and rest blocks |
| 🎯 **96 curated problems** | LeetCode and HackerRank, each with difficulty, a time budget and a one-line hint |
| ✅ **Progress tracking** | Tick problems off. Progress saves in your browser, no account needed |
| ↺ **Redo list** | Flag anything you needed help with and re-solve it in the evening redo block |
| 📊 **Five-day strip** | A progress bar per day in the header, with today highlighted |
| ⏱️ **Live "now" marker** | The block you should be doing right now is highlighted |
| 🧪 **Three mock tests** | A 90-minute mini-mock on Day 4 and two full 3-hour exams on Day 5, with hints hidden until review |
| 🧰 **Toolkit** | Input templates for Python, C++ and Java, plus 10 pattern templates with copy buttons |
| 🌗 **Light & dark** | Follows your system theme |
| 📱 **Phone-first** | Works at 360 px wide. Tables stack, tabs scroll |

<br>

## 🗓️ The five days

| Day | Date | Focus | Problems |
|:---:|:---|:---|:---:|
| **1** | Tue 1 Dec | 🐍 Python core · stdin input/output · arrays · strings | 25 |
| **2** | Wed 2 Dec | #️⃣ `dict` · `Counter` · `set` · sorting with keys · intervals | 21 |
| **3** | Thu 3 Dec | ↔️ Two pointers · sliding window · prefix sums · Kadane · binary search on the answer | 17 |
| **4** | Fri 4 Dec | 🧮 Maths · stack · matrix · greedy · first 1D DP · **mini-mock** | 27 |
| **5** | Sat 5 Dec | 🧪 **Two full 3-hour mock exams** · review · cheat sheet | 6 |
| 🏁 | Sun 6 Dec | **Exam day:** warm-up routine and a 180-minute attack plan | — |

<sub>92 core problems + 4 bonus · 65 easy · 31 medium</sub>

<br>

## ⏱️ Exam-day attack plan

```text
  0 ─  15 min   Read all three problems. Rank them easiest → hardest.
 15 ─  20 min   Write ONLY the input-reading code for the easiest. Run the sample.
 20 ─  60 min   Solve the easiest fully. Brute force first if it fits.
 63 ─ 125 min   Second problem. Submit brute force for partial marks, then optimise.
125 ─ 165 min   Third problem. Brute force for the small test cases.
165 ─ 180 min   Fix failing edge cases. No rewrites in the last 5 minutes.
```

<br>

## 📸 Screenshots

<div align="center">

| Schedule | Phone · dark | Phone · light |
|:---:|:---:|:---:|
| <img src="docs/screenshots/schedule-light.png" width="420"> | <img src="docs/screenshots/mobile-dark.png" width="200"> | <img src="docs/screenshots/mobile-light.png" width="200"> |

<img src="docs/screenshots/toolkit-dark.png" alt="Toolkit with code templates in dark mode" width="860">

</div>

<br>

## 🗂️ Project structure

```text
prep/
├── index.html        → page markup: header, tabs, plan, exam, toolkit, redo
├── styles.css        → design tokens, layout, light/dark themes
├── js/
│   ├── data.js       → the plan itself: 5 days of blocks + 96 problems + 15 code templates
│   └── app.js        → rendering, hash routing, progress, redo list, countdown
├── docs/screenshots/ → images for this README
└── vercel.json       → static hosting config
```

No framework, no build step, no dependencies. Open `index.html` and it works.

<br>

## 🚀 Run it locally

```bash
git clone https://github.com/AIZEN-Hado/prep.git
cd prep

# any static server works, for example:
python3 -m http.server 5173
# → open http://localhost:5173
```

### ▲ Deploy your own

```bash
npx vercel --prod
```

Or import the repo at [vercel.com/new](https://vercel.com/new). It's a static site, so there's nothing to configure.

<br>

## ✍️ Make it your own

Everything lives in **`js/data.js`**. Three helpers build the plan:

```js
P(1, 'two-sum', 'Two Sum', 'E', 18, 'dict value→index …')   // LeetCode problem
H('plus-minus', 'Plus Minus', 15, 'Count positive …')        // HackerRank problem
B('08:35', '11:05', 'solve', 'Set A — hashing basics', [steps], [problems])  // time block
```

Change the dates, swap problems, or point it at a different company's test. The UI picks up the changes automatically.

<br>

## 🧠 The method in six rules

1. **One language only.** Python by default, with C++ and Java templates included.
2. **20-minute rule.** Stuck 20 min on an easy problem or 30 on a medium? Open the hint. Still stuck? Read the solution, close it, and write it from memory.
3. **Every block, one full stdin program.** That's how the real exam reads input.
4. **The redo block is sacred.** Re-solving what you failed is where most of the improvement comes from.
5. **Sleep 7½ hours.** Twenty-hour days make you worse by Day 4.
6. **Behind schedule?** Drop bonus problems first. Never drop I/O practice, redo blocks or mocks.

<br>

## 📄 License

[MIT](LICENSE) © 2026 Yashsingh Chauhan

<div align="center">
<br>

**⭐ Star it if it helps you get through the test.**

<sub>Built for the 6 December 2026 Infosys SP / DSE drive · Good luck 🍀</sub>

</div>

// Plan data: five days of time blocks and problems, plus code templates.
// P = LeetCode problem, H = HackerRank problem, B = time block.

const P=(n,slug,name,d,m,hint,bonus)=>({k:'lc'+n,label:n+'. '+name,url:'https://leetcode.com/problems/'+slug+'/',d,m,hint,bonus:!!bonus});
const H=(slug,name,m,hint)=>({k:'hr-'+slug,label:name+' · HackerRank',url:'https://www.hackerrank.com/challenges/'+slug+'/problem',d:'E',m,hint});
const B=(s,e,type,title,steps,probs)=>({s,e,type,title,steps:steps||[],probs:probs||[]});
const wake=(extra)=>B('06:30','06:45','rest','Wake up',['Water, wash face, phone on Do Not Disturb and in another room.',extra||'Open this page on the laptop. Open your notebook (Patterns · Mistakes · Redo).']);
const meal=(s,e,t)=>B(s,e,'rest',t,['Away from the screen. Don’t watch coding videos while eating — let your brain rest.']);
const nap=(s,e)=>B(s,e,'rest','Optional power nap',['20 minutes max, alarm set. Lying down with eyes closed counts.']);
const brk=(s,e)=>B(s,e,'rest','Break',['Stand up, walk, drink water. No phone feeds.']);
const redo=(s,e,extra)=>B(s,e,'review','Redo block (most important block of the day)',[`<span class="mn">${s}–</span> Open the Redo tab. For every item from today: new blank file, solve from scratch, no hints, 15 min max each.`,extra||'If any remain unsolved, they stay on the list for tomorrow morning’s recall.','Last 20 min: pick 2 problems you solved earlier today without help and re-solve them as full stdin programs.']);
const notes=(s,e,items)=>B(s,e,'review','Write your notes',['In <b>Patterns</b>: one line per pattern learned today: when to use it + the 3–5 line template.','In <b>Mistakes</b>: every bug you hit (wrong index, forgot to reset, wrong output format…).'].concat(items||[]));
const sleep=(t)=>B('22:15','22:45','rest','Wind down → sleep at 22:45',['Read tomorrow’s plan once (5 min). '+(t||''),'Make a new folder for tomorrow. Screens off by 22:40.']);

const DAYS=[

];

const TPL=[

];

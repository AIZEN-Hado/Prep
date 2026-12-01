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
{n:1,date:'2026-12-01',dl:'Tue 1 Dec',title:'Python, input/output, arrays & strings',topics:'Python basics · stdin I/O · arrays · strings',
goal:'By tonight you can read any input format from stdin and solve easy array and string problems without looking anything up.',
blocks:[
wake('Install Python 3 and VS Code (or use an online editor like OneCompiler/Programiz). Make a free LeetCode and HackerRank account.'),
B('06:45','07:00','learn','Set up your notebook',['Paper notebook, 3 sections: <b>Patterns</b>, <b>Mistakes</b>, <b>Redo</b>.','Make folder <code>infosys/day1</code>. One file per problem, named by number.']),
B('07:00','08:00','learn','Learn: Python core (type every example yourself)',[
'<span class="mn">07:00–07:15</span> Numbers: <code>+ - * / // % **</code>, <code>abs min max sum</code>, <code>int()</code> <code>str()</code>.',
'<span class="mn">07:15–07:30</span> <code>if / elif / else</code>, <code>for i in range(n)</code>, <code>range(a,b,step)</code>, <code>while</code>, <code>break / continue</code>.',
'<span class="mn">07:30–07:45</span> Lists: <code>append pop len sort() sorted()</code>, slicing <code>a[l:r]</code>, <code>a[::-1]</code>, <code>enumerate</code>, <code>zip</code>, list comprehension <code>[x*2 for x in a]</code>.',
'<span class="mn">07:45–08:00</span> Strings: indexing, <code>lower() upper() split() strip() replace()</code>, <code>\' \'.join(list)</code>, <code>isdigit() isalpha()</code>, <code>ord() chr()</code>, f-strings.']),
B('08:00','09:00','learn','Learn: input & output — the most important hour this week',[
'<span class="mn">08:00–08:15</span> <code>n = int(input())</code>, <code>a = list(map(int, input().split()))</code>. Try inputs on one line and on separate lines.',
'<span class="mn">08:15–08:35</span> Copy the <b>"Read all input"</b> template from Toolkit. Understand every line. It works whatever the line layout is.',
'<span class="mn">08:35–08:45</span> Output: <code>print(x)</code>, <code>print(*a)</code> for space-separated, <code>print(f"{x:.6f}")</code> for decimals.',
'<span class="mn">08:45–09:00</span> Close everything. Write the template from memory twice. Test it on a sample input you type yourself.']),
meal('09:00','09:20','Breakfast'),
B('09:20','11:50','solve','Set A — HackerRank warm-ups (these read stdin like the real exam)',['~15 min each. Use the "Read all input" template in every single one.'],[
H('solve-me-first','Solve Me First',10,'Read two integers and print their sum. Practice: input() vs sys.stdin.'),
H('simple-array-sum','Simple Array Sum',12,'First line n, second line n numbers. Print the sum.'),
H('compare-the-triplets','Compare the Triplets',15,'Two lines of 3 numbers. Compare position by position, count points for each, print both.'),
H('a-very-big-sum','A Very Big Sum',10,'Same as array sum. Python ints never overflow (in C++/Java use long long / long).'),
H('diagonal-difference','Diagonal Difference',15,'Read an n×n grid. Sum a[i][i] and a[i][n-1-i]. Print the absolute difference.'),
H('plus-minus','Plus Minus',15,'Count positive, negative, zero. Print each count/n with 6 decimals: f"{x:.6f}".'),
H('staircase','Staircase',15,'Row i (1..n): (n-i) spaces then i \'#\' characters.'),
H('mini-max-sum','Mini-Max Sum',15,'Sort the 5 numbers. Min = sum of first 4, max = sum of last 4.'),
H('birthday-cake-candles','Birthday Cake Candles',12,'Count how many times the maximum value appears.'),
H('time-conversion','Time Conversion',20,'Slice hh, mm, ss and AM/PM. 12AM → 00, 12PM stays 12, PM adds 12 otherwise.')]),
brk('11:50','12:05'),
B('12:05','13:30','solve','Set B — LeetCode arrays',['~15–18 min each. On LeetCode you write a function; still think about how the input would be read.'],[
P(1480,'running-sum-of-1d-array','Running Sum of 1d Array','E',12,'Keep a running total: a[i] += a[i-1] for i from 1.'),
P(1929,'concatenation-of-array','Concatenation of Array','E',8,'Return nums + nums.'),
P(1672,'richest-customer-wealth','Richest Customer Wealth','E',12,'Answer = max of sum(row) over all rows.'),
P(1431,'kids-with-the-greatest-number-of-candies','Kids With the Greatest Number of Candies','E',15,'Compute m = max(candies) once. Kid i is True if candies[i] + extra >= m.'),
P(1365,'how-many-numbers-are-smaller-than-the-current-number','How Many Numbers Are Smaller Than the Current Number','E',18,'n ≤ 500 so two nested loops (O(n²)) are fine. Faster: sort a copy; answer is the first index of each value.')]),
meal('13:30','14:15','Lunch + 10-minute walk'),
nap('14:15','14:35'),
B('14:35','15:05','learn','Learn: string patterns',[
'Reverse: <code>s[::-1]</code>. Palindrome check with two indices <code>l, r</code> moving inward.',
'Counting letters: <code>cnt = [0]*26; cnt[ord(c)-97] += 1</code> or a dict.',
'Building strings: append pieces to a list, then <code>\'\'.join(parts)</code> (adding strings in a loop is slow).']),
B('15:05','16:50','solve','Set C — strings',['~15 min each.'],[
P(412,'fizz-buzz','Fizz Buzz','E',10,'Check divisibility by 15 first, then 3, then 5.'),
P(9,'palindrome-number','Palindrome Number','E',10,'Negative → False. Otherwise compare str(x) with str(x)[::-1].'),
P(344,'reverse-string','Reverse String','E',12,'Two indices l=0, r=n-1: swap, move inward until they meet.'),
P(125,'valid-palindrome','Valid Palindrome','E',15,'Keep only c.isalnum() characters, lowercased. Compare with its reverse.'),
P(58,'length-of-last-word','Length of Last Word','E',8,'len(s.split()[-1]). Then try it with a loop from the end.'),
P(14,'longest-common-prefix','Longest Common Prefix','E',18,'Compare column by column: for index i, check every word has the same char at i.'),
P(1108,'defanging-an-ip-address','Defanging an IP Address','E',6,'s.replace(".", "[.]").')]),
brk('16:50','17:05'),
B('17:05','18:50','solve','Set D — in-place array tricks + stdin re-solves',['The 3 LeetCode problems: ~20 min each.','<span class="mn">18:05–18:50</span> Re-solve 3 HackerRank problems from Set A as full programs from a blank file, 10 min each, timed.'],[
P(26,'remove-duplicates-from-sorted-array','Remove Duplicates from Sorted Array','E',20,'Write pointer k=1. For each i, if nums[i] != nums[k-1]: nums[k] = nums[i]; k += 1. Return k.'),
P(27,'remove-element','Remove Element','E',15,'Same write-pointer idea: copy only values != val.'),
P(66,'plus-one','Plus One','E',20,'Walk from the end. Digit < 9 → add 1 and return. Digit 9 → set 0, continue. All 9s → [1] + digits.')]),
meal('18:50','19:30','Dinner'),
redo('19:30','21:30'),
notes('21:30','22:15',['Write the "Read all input" template in your notebook by hand.']),
sleep('Tomorrow: dict and Counter.')]}
];

const TPL=[

];

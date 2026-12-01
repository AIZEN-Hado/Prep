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
sleep('Tomorrow: dict and Counter.')]},

{n:2,date:'2026-12-02',dl:'Wed 2 Dec',title:'Hashing (dict, Counter, set) & sorting',topics:'dict · Counter · set · sorting with keys · intervals',
goal:'By tonight, whenever a problem says "count", "seen before", "duplicate" or "group", you reach for a dict without thinking.',
blocks:[
wake(),
B('06:45','07:15','review','Morning recall',['Pick 2 problems from your redo list (or 2 from yesterday). Blank file, 15 min each, no hints.']),
B('07:15','08:15','learn','Learn: hashing',[
'<span class="mn">07:15–07:30</span> dict: <code>d[k] = v</code>, <code>d.get(k, 0)</code>, <code>k in d</code>, looping <code>for k, v in d.items()</code>.',
'<span class="mn">07:30–07:45</span> <code>from collections import Counter, defaultdict</code>. <code>Counter(s)</code>, <code>.most_common(k)</code>, <code>defaultdict(list)</code>.',
'<span class="mn">07:45–08:00</span> set: <code>add</code>, <code>in</code> (fast!), <code>&</code> intersection, <code>|</code> union. <code>x in list</code> is slow; <code>x in set</code> is fast.',
'<span class="mn">08:00–08:15</span> The "complement" trick: walk the array, for each x ask "have I already seen target − x?" Type the Two Sum solution from Toolkit.']),
meal('08:15','08:35','Breakfast'),
B('08:35','11:05','solve','Set A — hashing basics',['~15–18 min each.'],[
P(1,'two-sum','Two Sum','E',18,'dict value→index. For each x: if target-x in dict, return both indices; else store x.'),
P(217,'contains-duplicate','Contains Duplicate','E',8,'len(set(nums)) < len(nums).'),
P(242,'valid-anagram','Valid Anagram','E',10,'Counter(s) == Counter(t).'),
P(383,'ransom-note','Ransom Note','E',15,'Count magazine letters; every letter in the note must have enough.'),
P(387,'first-unique-character-in-a-string','First Unique Character in a String','E',15,'Counter first, then the first index i with count[s[i]] == 1.'),
P(1512,'number-of-good-pairs','Number of Good Pairs','E',15,'For each x: answer += times x seen so far; then increment its count.'),
P(169,'majority-element','Majority Element','E',15,'Counter, return key with max count. Bonus: Boyer–Moore voting.'),
P(349,'intersection-of-two-arrays','Intersection of Two Arrays','E',10,'list(set(a) & set(b)).')]),
brk('11:05','11:20'),
B('11:20','13:30','solve','Set B — mapping and grouping (first mediums)',['Easy ~18 min, medium ~35 min.'],[
P(350,'intersection-of-two-arrays-ii','Intersection of Two Arrays II','E',15,'(Counter(a) & Counter(b)).elements().'),
P(205,'isomorphic-strings','Isomorphic Strings','E',20,'Two dicts s→t and t→s. Any conflicting mapping → False.'),
P(290,'word-pattern','Word Pattern','E',20,'Same as 205 with words. Check len(words) == len(pattern) first.'),
P(49,'group-anagrams','Group Anagrams','M',30,'Key = "".join(sorted(word)). Append the word to groups[key] in a defaultdict(list).'),
P(347,'top-k-frequent-elements','Top K Frequent Elements','M',30,'[x for x, c in Counter(nums).most_common(k)].')]),
meal('13:30','14:15','Lunch + walk'),
nap('14:15','14:35'),
B('14:35','15:20','learn','Learn: sorting like a pro',[
'<code>a.sort()</code> changes a; <code>sorted(a)</code> returns new. Both O(n log n).',
'Custom order: <code>sorted(a, key=lambda x: (-cnt[x], x))</code> → by count descending, then value ascending.',
'Sorting pairs/intervals: <code>iv.sort(key=lambda p: p[0])</code>, then walk once merging overlaps.',
'Many "hard-looking" problems become easy after sorting. Always ask: "would sorting help?"']),
B('15:20','17:05','solve','Set C — sorting',['~18–25 min each.'],[
P(1051,'height-checker','Height Checker','E',12,'Compare with sorted(heights) and count mismatches.'),
P(977,'squares-of-a-sorted-array','Squares of a Sorted Array','E',15,'sorted(x*x for x in nums). Bonus: two pointers from both ends.'),
P(88,'merge-sorted-array','Merge Sorted Array','E',20,'Fill from the back: pointers at end of nums1 data, end of nums2, and the write position.'),
P(1636,'sort-array-by-increasing-frequency','Sort Array by Increasing Frequency','E',18,'c = Counter(nums); sorted(nums, key=lambda x: (c[x], -x)).'),
P(56,'merge-intervals','Merge Intervals','M',30,'Sort by start. If start <= last merged end, extend end = max(end, e); else append.')]),
brk('17:05','17:20'),
B('17:20','18:50','solve','Set D — medium stretch',['~30–35 min each. Use the 20/30-minute rule strictly.'],[
P(128,'longest-consecutive-sequence','Longest Consecutive Sequence','M',35,'Put all in a set. Only start counting at x where x-1 is not in the set; count up while x+1 exists.'),
P(75,'sort-colors','Sort Colors','M',25,'Count 0s, 1s, 2s and overwrite. Bonus: one-pass Dutch flag with 3 pointers.'),
P(179,'largest-number','Largest Number','M',35,'Sort strings with compare: a before b if a+b > b+a (functools.cmp_to_key). If result starts with "0", return "0".',true)]),
meal('18:50','19:30','Dinner'),
redo('19:30','21:30','Then 2 leftovers from Day 1 if any.'),
notes('21:30','22:15',['Copy the constraint → speed table from Toolkit by hand.']),
sleep('Tomorrow: two pointers and sliding window.')]},

{n:3,date:'2026-12-03',dl:'Thu 3 Dec',title:'Two pointers, sliding window, prefix sums, binary search',topics:'two pointers · sliding window · prefix sums · Kadane · binary search on the answer',
goal:'These four patterns cover most Infosys medium questions. By tonight you know which one a problem needs from its wording.',
blocks:[
wake(),
B('06:45','07:15','review','Morning recall',['1 problem from Day 1 and 1 from Day 2 redo list. 15 min each.']),
B('07:15','08:15','learn','Learn: two pointers & sliding window',[
'<span class="mn">07:15–07:35</span> Two pointers from both ends on a sorted array (pair sum). Write pointer for in-place filtering.',
'<span class="mn">07:35–08:00</span> Sliding window: grow <code>right</code> every step; <b>while</b> the window breaks the rule, shrink <code>left</code>; record the answer. Type the template from Toolkit.',
'<span class="mn">08:00–08:15</span> Fixed-size window: add the new element, remove the one leaving.']),
meal('08:15','08:35','Breakfast'),
B('08:35','10:45','solve','Set A — two pointers',['Easy ~15 min, medium ~35 min.'],[
P(283,'move-zeroes','Move Zeroes','E',15,'Write pointer for non-zeros, then fill the rest with zeros.'),
P(167,'two-sum-ii-input-array-is-sorted','Two Sum II – Input Array Is Sorted','M',20,'l=0, r=n-1. Sum too big → r -= 1, too small → l += 1. Return 1-based indices.'),
P(121,'best-time-to-buy-and-sell-stock','Best Time to Buy and Sell Stock','E',15,'Track lowest price so far; best = max(best, price - lowest).'),
P(11,'container-with-most-water','Container With Most Water','M',30,'l, r at the ends. Area = min(h[l],h[r]) * (r-l). Move the shorter side inward.'),
P(15,'3sum','3Sum','M',40,'Sort. Fix i, two-pointer on the rest. Skip duplicate values for i, l and r.')]),
brk('10:45','11:00'),
B('11:00','13:30','solve','Set B — sliding window',['These are classic Infosys mediums. ~30–40 min each.'],[
P(643,'maximum-average-subarray-i','Maximum Average Subarray I','E',15,'Sum of first k. Slide: add nums[i], subtract nums[i-k]. Track max sum, divide by k at the end.'),
P(3,'longest-substring-without-repeating-characters','Longest Substring Without Repeating Characters','M',35,'Window with a set. While s[r] is in the set, remove s[l], l += 1. Then add s[r]; best = max(best, r-l+1).'),
P(209,'minimum-size-subarray-sum','Minimum Size Subarray Sum','M',30,'Add nums[r]. While sum >= target: record r-l+1, subtract nums[l], l += 1.'),
P(1004,'max-consecutive-ones-iii','Max Consecutive Ones III','M',30,'Count zeros in the window. While zeros > k, shrink from left. Answer = longest window.')]),
meal('13:30','14:15','Lunch + walk'),
nap('14:15','14:35'),
B('14:35','15:20','learn','Learn: prefix sums & Kadane',[
'<code>p[0]=0; p[i+1]=p[i]+a[i]</code> → sum of a[l..r] = <code>p[r+1]-p[l]</code> in O(1).',
'Count subarrays with sum K: keep a dict of how often each prefix sum appeared, start with <code>{0: 1}</code>, add <code>count[pref-k]</code> each step.',
'Kadane: <code>cur = max(x, cur + x); best = max(best, cur)</code>.']),
B('15:20','17:05','solve','Set C — prefix sums',['~20–35 min each.'],[
P(303,'range-sum-query-immutable','Range Sum Query – Immutable','E',15,'Build prefix array in __init__. sumRange = p[r+1] - p[l].'),
P(724,'find-pivot-index','Find Pivot Index','E',20,'total = sum. Walk with left sum; pivot when left == total - left - nums[i].'),
P(53,'maximum-subarray','Maximum Subarray','M',25,'Kadane: cur = max(x, cur+x); best = max(best, cur). Start best = nums[0].'),
P(560,'subarray-sum-equals-k','Subarray Sum Equals K','M',35,'count = {0:1}. pref += x; ans += count.get(pref-k, 0); count[pref] += 1.')]),
brk('17:05','17:20'),
B('17:20','18:50','solve','Set D — binary search (incl. "binary search on the answer")',['<span class="mn">17:20–17:35</span> Learn: lo/hi/mid loop; then the idea "guess an answer, check if it works, halve the range". Template in Toolkit.','Then ~15–30 min per problem.'],[
P(704,'binary-search','Binary Search','E',12,'lo=0, hi=n-1; while lo <= hi: mid=(lo+hi)//2; move lo or hi.'),
P(35,'search-insert-position','Search Insert Position','E',12,'Same loop; when it ends, lo is the insert position.'),
P(875,'koko-eating-bananas','Koko Eating Bananas','M',30,'Binary search speed in [1, max(piles)]. Feasible if sum(ceil(p/s)) <= h. Find the smallest feasible.'),
P(1011,'capacity-to-ship-packages-within-d-days','Capacity To Ship Packages Within D Days','M',30,'Binary search capacity in [max(w), sum(w)]. Greedy: count days needed by filling each day until it overflows.')]),
meal('18:50','19:30','Dinner'),
redo('19:30','21:30'),
notes('21:30','22:15',['Write the 4 templates (two pointers, sliding window, prefix+dict, binary search on answer) from memory.']),
sleep('Tomorrow: maths, stacks, greedy, first DP, and your first mini-mock.')]},

{n:4,date:'2026-12-04',dl:'Fri 4 Dec',title:'Maths, stack, matrix, greedy, first DP + mini-mock',topics:'digits · gcd · sieve · stack · matrix · greedy · 1D DP',
goal:'Fill the remaining gaps that show up in easy and medium questions, then test yourself under time pressure for the first time.',
blocks:[
wake(),
B('06:45','07:15','review','Morning recall',['2 problems from Day 3 redo list (prefer sliding window). 15 min each.']),
B('07:15','07:45','learn','Learn: maths toolkit',[
'Digits: <code>while n: d = n % 10; n //= 10</code>.','<code>math.gcd(a, b)</code>, lcm = a*b // gcd. Prime check up to √n. Sieve of Eratosthenes.','Modulo: <code>MOD = 10**9 + 7</code>, take <code>% MOD</code> after every add/multiply.']),
meal('07:45','08:05','Breakfast'),
B('08:05','09:50','solve','Set A — maths',['~12–18 min each.'],[
P(1281,'subtract-the-product-and-sum-of-digits-of-an-integer','Subtract the Product and Sum of Digits of an Integer','E',10,'Digit loop with %10 and //10. Keep product and sum.'),
P(258,'add-digits','Add Digits','E',10,'Repeat digit sum until < 10. Bonus: 0 if n==0 else 1 + (n-1) % 9.'),
P(7,'reverse-integer','Reverse Integer','M',15,'Reverse str(abs(x)), restore the sign, return 0 if outside [-2³¹, 2³¹-1].'),
P(202,'happy-number','Happy Number','E',15,'Repeat sum of squared digits. Keep a set; seeing a number again means a loop → False.'),
P(1979,'find-greatest-common-divisor-of-array','Find Greatest Common Divisor of Array','E',8,'math.gcd(min(nums), max(nums)).'),
P(204,'count-primes','Count Primes','M',20,'Sieve: mark multiples of each prime from p*p. Count unmarked numbers below n.'),
P(172,'factorial-trailing-zeroes','Factorial Trailing Zeroes','M',15,'Count factors of 5: n//5 + n//25 + n//125 + …',true)]),
brk('09:50','10:05'),
B('10:05','10:35','learn','Learn: stack',['Python list as stack: <code>st.append(x)</code>, <code>st.pop()</code>, top is <code>st[-1]</code>, empty check <code>if st:</code>.','Bracket matching. Monotonic stack: keep a stack of indices with decreasing values; pop while the current value is bigger → that’s the "next greater" for the popped ones.']),
B('10:35','12:20','solve','Set B — stack',['~15–30 min each.'],[
P(20,'valid-parentheses','Valid Parentheses','E',15,'Push opening brackets. On a closing one, the top must be its partner. Stack must be empty at the end.'),
P(682,'baseball-game','Baseball Game','E',12,'Follow the 4 rules with a stack of scores. Answer = sum(stack).'),
P(1047,'remove-all-adjacent-duplicates-in-string','Remove All Adjacent Duplicates In String','E',12,'If stack top equals c, pop; else push. Join the stack.'),
P(496,'next-greater-element-i','Next Greater Element I','E',20,'Monotonic stack over nums2 to build a dict value → next greater. Then look up nums1.'),
P(739,'daily-temperatures','Daily Temperatures','M',30,'Stack of indices. While today is warmer than stack top: ans[top] = i - top, pop. Push i.'),
P(155,'min-stack','Min Stack','M',20,'Store (value, min so far) pairs so getMin is the top’s second item.',true)]),
B('12:20','13:00','solve','Set C — matrix (quick)',['Grids appear often in Infosys easy questions.'],[
P(1572,'matrix-diagonal-sum','Matrix Diagonal Sum','E',10,'Sum m[i][i] + m[i][n-1-i]; subtract the centre once if n is odd.'),
P(867,'transpose-matrix','Transpose Matrix','E',10,'res[j][i] = m[i][j]. Note: result shape is cols × rows.'),
P(54,'spiral-matrix','Spiral Matrix','M',25,'Four borders top, bottom, left, right. Walk one side, shrink that border, repeat while top<=bottom and left<=right.')]),
meal('13:00','13:45','Lunch + walk'),
nap('13:45','14:05'),
B('14:05','14:35','learn','Learn: greedy',['Sort first, then make the locally best choice at each step.','Before trusting a greedy idea, test it on 2–3 small examples by hand — try to break it.']),
B('14:35','16:20','solve','Set D — greedy',['~15–30 min each.'],[
P(455,'assign-cookies','Assign Cookies','E',15,'Sort both. Give each child the smallest cookie that satisfies them (two pointers).'),
P(860,'lemonade-change','Lemonade Change','E',15,'Count $5 and $10 notes. For $20, prefer giving 10+5 over 5+5+5.'),
P(55,'jump-game','Jump Game','M',25,'Track farthest reachable index. If i > farthest at any point → False.'),
P(435,'non-overlapping-intervals','Non-overlapping Intervals','M',30,'Sort by END. Keep an interval if its start >= last kept end; otherwise count it as removed.'),
P(134,'gas-station','Gas Station','M',30,'If total gas < total cost → -1. Else walk with a tank; whenever it goes negative, start = i+1 and reset tank.',true)]),
brk('16:20','16:35'),
B('16:35','17:20','learn','Learn: 1D dynamic programming',['Ask: "what is the answer for the first i items, using answers for smaller i?" Write that line (the recurrence) on paper <b>before</b> coding.','Steps: define dp[i] → base cases → recurrence → loop → answer. Template in Toolkit.']),
B('17:20','18:50','solve','Set E — first DP',['~15–25 min each. Write dp[i] = … on paper first.'],[
P(70,'climbing-stairs','Climbing Stairs','E',15,'dp[i] = dp[i-1] + dp[i-2], dp[1]=1, dp[2]=2.'),
P(746,'min-cost-climbing-stairs','Min Cost Climbing Stairs','E',20,'dp[i] = cost[i] + min(dp[i-1], dp[i-2]). Answer = min of the last two.'),
P(1137,'n-th-tribonacci-number','N-th Tribonacci Number','E',10,'Like Fibonacci with three previous terms.'),
P(198,'house-robber','House Robber','M',25,'dp[i] = max(dp[i-1], dp[i-2] + nums[i]) — skip this house or rob it.')]),
meal('18:50','19:30','Dinner'),
B('19:30','21:00','mock','MINI-MOCK — 90 minutes, timer on, no hints',['Phone in another room. Write each as a <b>full stdin program</b> in your own editor first. Invent the input format: line 1 = n (and k), line 2 = the array.','Follow the Exam tab’s steps: read both, input code first, brute force first, then optimise. Only after 90 min, check on LeetCode.'],[
P(1732,'find-the-highest-altitude','Find the Highest Altitude','E',20,'Running sum starting at 0; answer = max of all running values (including 0).'),
P(1423,'maximum-points-you-can-obtain-from-cards','Maximum Points You Can Obtain from Cards','M',60,'Taking k from the ends = total − (minimum sum of a window of size n−k in the middle). Fixed sliding window.')]),
B('21:00','21:45','review','Review mini-mock + redo',['What went wrong — input? pattern? edge case? time? Write it in Mistakes.','Re-code anything you missed. Then the top 2 of your redo list.']),
notes('21:45','22:15',['Write your top 5 mistakes so far on a separate page: this becomes tomorrow’s cheat sheet.']),
sleep('Tomorrow is two full exam simulations.')]},

{n:5,date:'2026-12-05',dl:'Sat 5 Dec',title:'Two full exam simulations',topics:'2 × 3-hour mocks · review · final redo · cheat sheet',
goal:'Practice the exam itself: the order you attack problems, brute force for partial marks, and staying calm when stuck. Hints for mock problems are hidden — open them only during review.',
blocks:[
wake('Light day for the brain before mocks: don’t open new tutorials.'),
B('06:45','07:30','review','Warm-up',['3 easy problems from your redo list, 15 min each, full stdin programs.']),
meal('07:30','08:00','Breakfast'),
B('08:00','08:15','rest','Set up like the real exam',['Phone in another room. One browser window. 3-hour timer.','Treat the three problems below as Q1/Q2/Q3. Don’t open them until the timer starts.']),
B('08:15','11:15','mock','MOCK 1 — 180 minutes',['Follow the Exam tab’s minute plan exactly: read all 3 (0–15), easiest first (15–60), second (63–125), brute force on the hardest (125–165), fix failing cases (165–180).','Q3 is meant to be hard. An O(n²) solution or a brute force counts.'],[
P(1189,'maximum-number-of-balloons','Maximum Number of Balloons','E',30,'Counter(text). Answer = min(b, a, l//2, o//2, n).'),
P(438,'find-all-anagrams-in-a-string','Find All Anagrams in a String','M',60,'Fixed window of len(p). Keep a count of window letters; compare with Counter(p) as you slide.'),
P(300,'longest-increasing-subsequence','Longest Increasing Subsequence','M',60,'O(n²) DP: dp[i] = 1 + max(dp[j]) for j < i with a[j] < a[i]. Answer = max(dp). (Faster O(n log n) exists — not needed.)')]),
B('11:15','11:45','rest','Break + snack',['Walk. Don’t check solutions yet.']),
B('11:45','13:00','review','Review Mock 1',['For each problem: what did you do in the first 10 minutes? Was the order right?','Read a good solution for anything not fully solved. Close it. Re-code it from memory.','Add every miss to the Redo list.']),
meal('13:00','13:45','Lunch + walk'),
nap('13:45','14:05'),
B('14:05','17:05','mock','MOCK 2 — 180 minutes',['Same rules. This time, write all three as full stdin programs before testing on LeetCode.'],[
P(1700,'number-of-students-unable-to-eat-lunch','Number of Students Unable to Eat Lunch','E',30,'Count students who want 0 and 1. Go through sandwiches in order; stop when no student wants the top one. Remaining count = answer.'),
P(525,'contiguous-array','Contiguous Array','M',60,'Treat 0 as −1. Longest subarray with sum 0: dict of first index of each prefix sum, start {0: −1}.'),
P(322,'coin-change','Coin Change','M',60,'dp[x] = min(dp[x − c] + 1) over coins c; dp[0] = 0; unreachable = infinity → return −1.')]),
brk('17:05','17:20'),
B('17:20','18:30','review','Review Mock 2',['Same review as Mock 1. Compare: did you do better at the order and brute force than in the morning?']),
meal('18:30','19:15','Dinner'),
B('19:15','20:45','review','Final redo round',['Everything still on the Redo list. 15 min max each. Clean solves only count.']),
B('20:45','21:30','review','Write your one-page cheat sheet',['The stdin template.','The pattern-trigger table (short version).','The constraint → speed table.','Your top 5 personal mistakes.','The exam minute plan in 5 lines.']),
B('21:30','22:00','rest','Prepare for tomorrow',['Re-read your exam email: time, link, login, ID, language rules, system check.','Laptop charged, charger and phone hotspot ready.','Clothes and water bottle out.']),
B('22:00','22:00','rest','Sleep at 22:00',['8 hours tonight. Solving more problems tonight won’t help as much as sleeping well.'])]}
];

const TPL=[
['Read all input (Python) — works for any line layout',`import sys

def solve(n, arr):
    # your logic here
    return sum(arr)

def main():
    data = sys.stdin.read().split()
    idx = 0
    n = int(data[idx]); idx += 1
    arr = list(map(int, data[idx:idx + n])); idx += n
    print(solve(n, arr))

main()`],
['Multiple test cases (Python)',`import sys
data = sys.stdin.read().split()
idx = 0
t = int(data[idx]); idx += 1
out = []
for _ in range(t):
    n = int(data[idx]); idx += 1
    arr = list(map(int, data[idx:idx + n])); idx += n
    out.append(str(max(arr)))   # replace with your answer
print(" ".join(out))           # or "\\n".join(out) style: one per line`],
['Read a grid / strings (Python)',`import sys
data = sys.stdin.read().split()
r, c = int(data[0]), int(data[1])
nums = list(map(int, data[2:2 + r * c]))
grid = [nums[i * c:(i + 1) * c] for i in range(r)]

# a line of text with spaces: use input() instead
# s = input().strip()`],
['C++ input template',`#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    long long ans = 0;
    for (auto x : a) ans += x;
    cout << ans;
    return 0;
}`],
['Java input template',`import java.util.*;
import java.io.*;
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StreamTokenizer st = new StreamTokenizer(br);
        st.nextToken(); int n = (int) st.nval;
        long[] a = new long[n];
        for (int i = 0; i < n; i++) { st.nextToken(); a[i] = (long) st.nval; }
        long ans = 0;
        for (long x : a) ans += x;
        System.out.println(ans);
    }
}`],
['Counting and the complement trick',`from collections import Counter, defaultdict
cnt = Counter(arr)              # cnt[x] = how many times x appears
groups = defaultdict(list)      # groups[key].append(item)

def two_sum(nums, target):
    seen = {}
    for i, x in enumerate(nums):
        if target - x in seen:
            return [seen[target - x], i]
        seen[x] = i`],
['Two pointers (sorted array)',`l, r = 0, len(a) - 1
while l < r:
    s = a[l] + a[r]
    if s == target:
        break
    elif s < target:
        l += 1
    else:
        r -= 1`],
['Sliding window (variable size)',`left = 0
best = 0
window = 0
for right in range(len(a)):
    window += a[right]            # add the new element
    while window > LIMIT:         # window broke the rule
        window -= a[left]
        left += 1
    best = max(best, right - left + 1)`],
['Prefix sums + count subarrays with sum k',`p = [0]
for x in a:
    p.append(p[-1] + x)
# sum of a[l..r] = p[r + 1] - p[l]

count = {0: 1}
pref = ans = 0
for x in a:
    pref += x
    ans += count.get(pref - k, 0)
    count[pref] = count.get(pref, 0) + 1`],
['Kadane (maximum subarray sum)',`cur = best = a[0]
for x in a[1:]:
    cur = max(x, cur + x)
    best = max(best, cur)`],
['Binary search on the answer',`def feasible(x):
    # can we do it with value x? (e.g. days needed <= D)
    return True

lo, hi = LOW, HIGH
while lo < hi:
    mid = (lo + hi) // 2
    if feasible(mid):
        hi = mid          # mid works, try smaller
    else:
        lo = mid + 1      # mid fails, go bigger
answer = lo`],
['Monotonic stack (next greater element)',`ans = [-1] * n
st = []                      # indices, values decreasing
for i in range(n):
    while st and a[i] > a[st[-1]]:
        ans[st.pop()] = a[i]
    st.append(i)`],
['Maths: digits, gcd, sieve, modulo',`import math
def digit_sum(n):
    s = 0
    while n:
        s += n % 10
        n //= 10
    return s

g = math.gcd(12, 18)
MOD = 10**9 + 7

def sieve(n):
    is_p = [True] * (n + 1)
    is_p[0] = is_p[1] = False
    for p in range(2, int(n ** 0.5) + 1):
        if is_p[p]:
            for m in range(p * p, n + 1, p):
                is_p[m] = False
    return is_p`],
['1D DP',`# dp[i] = best answer using the first i items
dp = [0] * (n + 1)
dp[0] = 0                    # base case
for i in range(1, n + 1):
    take = a[i - 1] + (dp[i - 2] if i >= 2 else 0)
    skip = dp[i - 1]
    dp[i] = max(take, skip)
print(dp[n])`],
['Sorting tricks',`a.sort()                                  # ascending
a.sort(reverse=True)                      # descending
pairs.sort(key=lambda p: (p[0], -p[1]))   # by first asc, second desc
intervals.sort(key=lambda iv: iv[0])
merged = []
for s, e in intervals:
    if merged and s <= merged[-1][1]:
        merged[-1][1] = max(merged[-1][1], e)
    else:
        merged.append([s, e])`]
];

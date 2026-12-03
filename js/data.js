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
{n:1,lab:'Tonight',date:'2026-12-03',dl:'Thu 3 Dec',title:'Python basics + reading input',topics:'the Python you need · stdin input · first 6 problems',
goal:'By midnight you can read any input and write a loop that solves a simple problem. That is half of the easy exam question already.',
blocks:[
B('20:45','21:30','learn','Learn: the only Python you need (type it, don’t just read it)',[
'Open Toolkit → <b>Python primer</b>. Open an online editor (programiz.com Python compiler).',
'<span class="mn">20:45–21:00</span> Blocks 1–2: reading input and printing. Run them with your own numbers.',
'<span class="mn">21:00–21:15</span> Blocks 3–4: <code>for</code> loops and <code>if / elif / else</code>.',
'<span class="mn">21:15–21:30</span> Blocks 5–8: <code>sum max min sort</code>, nested loops, strings, counting with a dict.']),
B('21:30','21:40','learn','Write the input template from memory',['Close everything. Write the 4-line input template twice on a blank file. Run it on a sample you type.']),
B('21:40','23:30','solve','First problems — HackerRank warm-ups',['~20 min each. Every one starts with the input template. Stuck 20 min? Open the hint.','Paste any broken code to Claude and ask what’s wrong.'],[
H('simple-array-sum','Simple Array Sum',15,'Input template, then print(sum(arr)).'),
H('plus-minus','Plus Minus',20,'Loop with if/elif/else to count positive, negative, zero. Print count/n with f"{x:.6f}".'),
H('mini-max-sum','Mini-Max Sum',20,'arr.sort(). Min = sum(arr[:4]), max = sum(arr[1:]).'),
H('birthday-cake-candles','Birthday Cake Candles',15,'m = max(arr); print(arr.count(m)).'),
H('compare-the-triplets','Compare the Triplets',20,'First 3 numbers are a, next 3 are b. Loop i in range(3), compare a[i] and b[i], count points.'),
H('diagonal-difference','Diagonal Difference',25,'n, then n*n numbers. Element (i, j) is at data[1 + i*n + j]. Sum both diagonals, print abs(difference).')]),
B('23:30','23:45','review','Write down your mistakes',['Every error you hit tonight (wrong index, forgot int(), wrong print format) goes in your notebook.']),
B('23:45','23:59','rest','Sleep by midnight',['Sleep is when today’s practice sticks. Phone away.'])]},

{n:2,lab:'Fri',date:'2026-12-04',dl:'Fri 4 Dec',title:'The patterns easy questions use',topics:'arrays · strings · counting with dict · sorting · running totals · mini-mock',
goal:'Learn the 4 patterns behind most easy questions: loop over an array, loop over a string, count with a dict, keep a running total. Then test yourself.',
blocks:[
B('07:00','07:15','rest','Wake up',['Water, phone in another room, open this page.']),
B('07:15','07:45','review','Morning recall',['Re-solve 2 of last night’s problems from a blank file, no hints, 15 min each.']),
B('07:45','08:05','rest','Breakfast',['Away from the screen.']),
B('08:05','08:35','learn','Learn: looping over arrays',['<code>for i in range(n)</code> when you need the index, <code>for x in arr</code> when you only need the value.','Keep a counter or a best-so-far variable, update it inside the loop, print it after.']),
B('08:35','10:35','solve','Set A — arrays',['~20 min each.'],[
P(1480,'running-sum-of-1d-array','Running Sum of 1d Array','E',15,'for i in range(1, n): nums[i] += nums[i-1].'),
P(1929,'concatenation-of-array','Concatenation of Array','E',10,'Return nums + nums.'),
P(1672,'richest-customer-wealth','Richest Customer Wealth','E',15,'Answer = max of sum(row) over all rows.'),
P(1431,'kids-with-the-greatest-number-of-candies','Kids With the Greatest Number of Candies','E',20,'m = max(candies). Kid i gets True if candies[i] + extra >= m.'),
P(1365,'how-many-numbers-are-smaller-than-the-current-number','How Many Numbers Are Smaller Than the Current Number','E',20,'Brute force: two nested loops, count nums[j] < nums[i]. n is small so it passes.')]),
B('10:35','10:50','rest','Break',['Walk, water.']),
B('10:50','11:20','learn','Learn: strings',['<code>s[::-1]</code> reverses. <code>for ch in s</code> walks characters. <code>ch.isalnum()</code>, <code>s.lower()</code>, <code>s.split()</code>.']),
B('11:20','13:20','solve','Set B — strings',['~20 min each.'],[
P(412,'fizz-buzz','Fizz Buzz','E',15,'Check % 15 first, then % 3, then % 5.'),
P(9,'palindrome-number','Palindrome Number','E',10,'str(x) == str(x)[::-1].'),
P(344,'reverse-string','Reverse String','E',15,'Two indices l=0, r=n-1: swap and move inward.'),
P(125,'valid-palindrome','Valid Palindrome','E',20,'Keep only ch.isalnum() characters, lowercase, compare with reverse.'),
P(58,'length-of-last-word','Length of Last Word','E',10,'len(s.split()[-1]).'),
P(1108,'defanging-an-ip-address','Defanging an IP Address','E',10,'s.replace(".", "[.]").')]),
B('13:20','14:05','rest','Lunch + walk',['Away from the screen.']),
B('14:05','14:25','rest','Optional power nap',['20 minutes, alarm set.']),
B('14:25','14:55','learn','Learn: counting with a dict, and sorting',['<code>freq[x] = freq.get(x, 0) + 1</code> counts anything. <code>arr.sort()</code> or <code>sorted(arr)</code> sorts.','Two Sum: first write the nested-loop brute force, then try the dict version.']),
B('14:55','17:25','solve','Set C — counting and sorting',['~18 min each.'],[
P(217,'contains-duplicate','Contains Duplicate','E',10,'len(set(nums)) < len(nums).'),
P(242,'valid-anagram','Valid Anagram','E',15,'sorted(s) == sorted(t).'),
P(387,'first-unique-character-in-a-string','First Unique Character in a String','E',20,'Count with a dict, then return the first index whose count is 1.'),
P(1512,'number-of-good-pairs','Number of Good Pairs','E',15,'Brute force: two loops, count i < j with nums[i] == nums[j].'),
P(169,'majority-element','Majority Element','E',15,'Count with a dict; return the key with the biggest count.'),
P(1,'two-sum','Two Sum','E',20,'Brute force first: two loops, return [i, j] when nums[i] + nums[j] == target.'),
P(1051,'height-checker','Height Checker','E',15,'Compare heights with sorted(heights) and count positions that differ.'),
P(383,'ransom-note','Ransom Note','E',15,'For each letter in the note, its count in the magazine must be at least as big.',true)]),
B('17:25','17:40','rest','Break',['Walk, water.']),
B('17:40','18:10','learn','Learn: running totals',['Keep a variable that changes as you walk: running sum, smallest so far, sum of the last k items.']),
B('18:10','19:40','solve','Set D — running totals',['~20 min each.'],[
P(1732,'find-the-highest-altitude','Find the Highest Altitude','E',15,'Start at 0, add each gain, track the max (including 0).'),
P(121,'best-time-to-buy-and-sell-stock','Best Time to Buy and Sell Stock','E',20,'Track lowest price so far; best = max(best, price - lowest).'),
P(724,'find-pivot-index','Find Pivot Index','E',25,'total = sum(nums). Walk with a left sum; pivot when left == total - left - nums[i].'),
P(643,'maximum-average-subarray-i','Maximum Average Subarray I','E',25,'Sum of first k. Slide: add nums[i], subtract nums[i-k]. Track the max, divide by k at the end.')]),
B('19:40','20:20','rest','Dinner',['Away from the screen.']),
B('20:20','21:50','mock','MINI-MOCK — 90 minutes, timer on, no hints',['Write both as full programs with the input template first. Invent the input: line 1 = n, line 2 = the numbers.','Brute force is allowed and encouraged. Check on LeetCode only after the timer ends.'],[
P(1295,'find-numbers-with-even-number-of-digits','Find Numbers with Even Number of Digits','E',30,'For each x: len(str(x)) % 2 == 0 → count it.'),
P(1460,'make-two-arrays-equal-by-reversing-subarrays','Make Two Arrays Equal by Reversing Subarrays','E',30,'Any order can be reached by reversals, so just check sorted(target) == sorted(arr).')]),
B('21:50','22:30','review','Redo block',['Every problem you needed a hint for today: blank file, solve again, 15 min max each.']),
B('22:30','23:00','rest','Notes → sleep at 23:00',['Write today’s 4 patterns in your notebook with a 2-line example each.'])]},

{n:3,lab:'Sat',date:'2026-12-05',dl:'Sat 5 Dec',title:'Full mock + brute-force practice',topics:'3-hour mock · brute force for partial marks · mini-mock · cheat sheet',
goal:'Practise the exam itself, and learn to grab partial marks with brute force on problems you can’t fully solve. Hints for mock problems stay hidden until review.',
blocks:[
B('07:00','07:15','rest','Wake up',['Water, phone in another room.']),
B('07:15','08:00','review','Warm-up',['3 problems from your redo list, 15 min each, full programs with the input template.']),
B('08:00','08:20','rest','Breakfast',['Light.']),
B('08:20','08:35','rest','Set up like the real exam',['One browser window, 3-hour timer, phone in another room. Don’t open the problems until the timer starts.']),
B('08:35','11:35','mock','MOCK — 180 minutes',['Follow the Exam tab: read all 3, easiest first, input code first, brute force first.','Goal: Q1 and Q2 fully solved, anything working on Q3.'],[
P(1189,'maximum-number-of-balloons','Maximum Number of Balloons','E',40,'Count letters with a dict. Answer = min(b, a, l//2, o//2, n).'),
P(1700,'number-of-students-unable-to-eat-lunch','Number of Students Unable to Eat Lunch','E',50,'Simulate with a list: if the front student wants the top sandwich, both leave; else move the student to the back. Stop when nobody in the queue wants the top one.'),
P(438,'find-all-anagrams-in-a-string','Find All Anagrams in a String','M',60,'Brute force: for every start i, check sorted(s[i:i+len(p)]) == sorted(p). Slow but passes small tests.')]),
B('11:35','12:00','rest','Break + snack',['Walk. Don’t check solutions yet.']),
B('12:00','13:15','review','Review the mock',['For each problem: did the input work first time? Did you start with the easiest?','Read a good solution for anything unsolved, close it, re-code it. Add misses to the redo list.']),
B('13:15','14:00','rest','Lunch + walk',['Away from the screen.']),
B('14:00','16:00','solve','Brute-force practice: partial marks on medium problems',['These are mediums. Don’t look for the clever answer: write the nested-loop version and submit. Getting some test cases right is the skill.'],[
P(53,'maximum-subarray','Maximum Subarray','M',25,'Brute force: for each i, keep a running sum over j from i to the end; track the max.'),
P(11,'container-with-most-water','Container With Most Water','M',25,'Brute force: two loops, area = min(h[i], h[j]) * (j - i); track the max.'),
P(560,'subarray-sum-equals-k','Subarray Sum Equals K','M',30,'Brute force: for each i, running sum over j; count when it equals k.'),
P(3,'longest-substring-without-repeating-characters','Longest Substring Without Repeating Characters','M',35,'Brute force: for each start i, extend j while characters stay unique (use a set); track the longest.')]),
B('16:00','16:15','rest','Break',['Walk, water.']),
B('16:15','17:45','mock','MINI-MOCK 2 — 90 minutes',['Same rules as last night. Full programs, input template first.'],[
P(1464,'maximum-product-of-two-elements-in-an-array','Maximum Product of Two Elements in an Array','E',30,'Sort; answer = (a[-1] - 1) * (a[-2] - 1).'),
P(1913,'maximum-product-difference-between-two-pairs','Maximum Product Difference Between Two Pairs','E',30,'Sort; answer = a[-1]*a[-2] - a[0]*a[1].')]),
B('17:45','18:30','review','Review + redo',['What went wrong? Fix it, then 2 items from your redo list.']),
B('18:30','19:15','rest','Dinner',['Away from the screen.']),
B('19:15','20:30','review','Final redo round',['Everything left on the Redo list. Clean solves only.']),
B('20:30','21:15','review','Write a one-page cheat sheet',['The input template.','The 4 patterns with a 2-line example each.','Your top 5 mistakes.','The exam plan: easiest first, input first, brute force first.']),
B('21:15','21:45','rest','Prepare for tomorrow',['Re-read your exam email: time, link, ID, rules, system check.','Laptop charged, phone hotspot ready.']),
B('22:00','22:00','rest','Sleep at 22:00',['8 hours. Rested beats one more problem.'])]}
];

const TPL=[
['Python primer — everything an easy question needs',`# 1. Read input (copy this every time)
import sys
data = sys.stdin.read().split()
n = int(data[0])
arr = list(map(int, data[1:1+n]))

# 2. Print
print(x)            # one value
print(*arr)         # a list on one line: 1 2 3

# 3. Loops
for i in range(n):  # i = 0, 1, ..., n-1
    print(arr[i])
for x in arr:       # each value
    print(x)

# 4. If
if x > 0:
    pos += 1
elif x < 0:
    neg += 1
else:
    zero += 1

# 5. Useful built-ins
total = sum(arr); big = max(arr); small = min(arr); size = len(arr)
arr.sort()          # sort ascending
x % 2 == 0          # even check
x // 2              # integer division

# 6. Nested loop: brute force over all pairs
count = 0
for i in range(n):
    for j in range(i + 1, n):
        if arr[i] + arr[j] == k:
            count += 1

# 7. Strings
s = data[0]
rev = s[::-1]       # reverse
for ch in s:        # each character
    pass
s.count('a')        # how many 'a'

# 8. Count anything with a dict
freq = {}
for x in arr:
    freq[x] = freq.get(x, 0) + 1`],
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

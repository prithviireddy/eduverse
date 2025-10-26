const questions = [
  {
    id: 0,
    title: "Two Sum",
    difficulty: "easy",
    tags: ["Array", "HashMap"],
    platform: "LeetCode",
    icon: "/icons/leetcode.png",
    description: "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.",
    constraints: [
      "2 <= nums.length <= 10^4",
      "-10^9 <= nums[i] <= 10^9"
    ],
    examples: [
      {
        input: "nums = [2,7,11,15], target = 9",
        output: "[0,1]",
        explanation: "Because nums[0] + nums[1] == 9."
      }
    ],
    testCases: [
      { input: [[2,7,11,15], 9], expected: [0,1] },
      { input: [[3,2,4], 6], expected: [1,2] }
    ],
    starterCode: {
      javascript: `function solve(nums, target) {\n  // write your JS solution here and return [i, j]\n}`,
      python: `def solve(nums, target):\n    pass`,
      java: `public class Solution { public static int[] solve(int[] nums, int target) { return new int[]{0,0}; } }`,
      cpp: `#include <vector>\nusing namespace std;\nvector<int> solve(vector<int> nums, int target) { return {0,0}; }`
    }
  },
  {
    id: 1,
    title: "Valid Parentheses",
    difficulty: "easy",
    tags: ["Stack", "String"],
    platform: "LeetCode",
    icon: "/icons/leetcode.png",
    description: "Given a string containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.",
    constraints: [
      "1 <= s.length <= 10^4",
      "s consists of parentheses only '()[]{}'."
    ],
    examples: [
      { input: "s = '()'", output: "true", explanation: "String is balanced." },
      { input: "s = '(]'", output: "false", explanation: "Mismatch between brackets." }
    ],
    testCases: [
      { input: ["()"], expected: true },
      { input: ["([)]"], expected: false }
    ],
    starterCode: {
      javascript: `function solve(s) {\n  // return true if valid, else false\n}`,
      python: `def solve(s: str) -> bool:\n    pass`,
      java: `class Solution { public static boolean solve(String s) { return false; } }`,
      cpp: `#include <string>\nusing namespace std;\nbool solve(string s) { return false; }`
    }
  },
  {
    id: 2,
    title: "Climbing Stairs",
    difficulty: "easy",
    tags: ["DP"],
    platform: "LeetCode",
    icon: "/icons/leetcode.png",
    description: "You are climbing a staircase. It takes n steps to reach the top. Each time you can climb 1 or 2 steps. Return how many distinct ways you can climb to the top.",
    constraints: [
      "1 <= n <= 45"
    ],
    examples: [
      { input: "n = 2", output: "2", explanation: "1+1 or 2" },
      { input: "n = 3", output: "3", explanation: "1+1+1, 1+2, 2+1" }
    ],
    testCases: [
      { input: [2], expected: 2 },
      { input: [3], expected: 3 }
    ],
    starterCode: {
      javascript: `function solve(n) {\n  // return number of ways\n}`,
      python: `def solve(n: int) -> int:\n    pass`,
      java: `class Solution { public static int solve(int n) { return 0; } }`,
      cpp: `int solve(int n) { return 0; }`
    }
  },
  {
    id: 3,
    title: "Longest Common Subsequence",
    difficulty: "medium",
    tags: ["DP", "String"],
    platform: "LeetCode",
    icon: "/icons/leetcode.png",
    description: "Given two strings text1 and text2, return the length of their longest common subsequence.",
    constraints: [
      "1 <= text1.length, text2.length <= 1000",
      "text1 and text2 consist of lowercase English characters."
    ],
    examples: [
      { input: "text1 = 'abcde', text2 = 'ace'", output: "3", explanation: "LCS is 'ace'." }
    ],
    testCases: [
      { input: ["abcde","ace"], expected: 3 },
      { input: ["abc","abc"], expected: 3 }
    ],
    starterCode: {
      javascript: `function solve(text1, text2) {\n  // return length of LCS\n}`,
      python: `def solve(text1: str, text2: str) -> int:\n    pass`,
      java: `class Solution { public static int solve(String text1, String text2) { return 0; } }`,
      cpp: `#include <string>\nusing namespace std;\nint solve(string text1, string text2) { return 0; }`
    }
  },
  {
    id: 4,
    title: "Maximum Subarray",
    difficulty: "medium",
    tags: ["Array", "DP"],
    platform: "LeetCode",
    icon: "/icons/leetcode.png",
    description: "Find the contiguous subarray with the largest sum and return its sum.",
    constraints: [
      "1 <= nums.length <= 10^5",
      "-10^4 <= nums[i] <= 10^4"
    ],
    examples: [
      { input: "nums = [-2,1,-3,4,-1,2,1,-5,4]", output: "6", explanation: "[4,-1,2,1] has the largest sum = 6" }
    ],
    testCases: [
      { input: [[-2,1,-3,4,-1,2,1,-5,4]], expected: 6 },
      { input: [[1]], expected: 1 }
    ],
    starterCode: {
      javascript: `function solve(nums) {\n  // return max subarray sum\n}`,
      python: `def solve(nums: list) -> int:\n    pass`,
      java: `class Solution { public static int solve(int[] nums) { return 0; } }`,
      cpp: `#include <vector>\nusing namespace std;\nint solve(vector<int> nums) { return 0; }`
    }
  },
  {
    id: 5,
    title: "Coin Change",
    difficulty: "medium",
    tags: ["DP"],
    platform: "LeetCode",
    icon: "/icons/leetcode.png",
    description: "Given coins of different denominations and an amount, return the fewest coins needed to make up that amount. If not possible, return -1.",
    constraints: [
      "1 <= coins.length <= 12",
      "1 <= amount <= 10^4"
    ],
    examples: [
      { input: "coins = [1,2,5], amount = 11", output: "3", explanation: "5+5+1" }
    ],
    testCases: [
      { input: [[1,2,5],11], expected: 3 },
      { input: [[2],3], expected: -1 }
    ],
    starterCode: {
      javascript: `function solve(coins, amount) {\n  // return fewest coins or -1\n}`,
      python: `def solve(coins: list, amount: int) -> int:\n    pass`,
      java: `class Solution { public static int solve(int[] coins, int amount) { return 0; } }`,
      cpp: `#include <vector>\nusing namespace std;\nint solve(vector<int> coins, int amount) { return 0; }`
    }
  },
  {
    id: 6,
    title: "Balanced Brackets",
    difficulty: "easy",
    tags: ["Stack", "String"],
    platform: "HackerRank",
    icon: "/icons/hackerrank.png",
    description: "Given a string containing brackets, determine if the brackets are balanced.",
    constraints: [
      "1 <= s.length <= 1000"
    ],
    examples: [
      { input: "s = '{[()]}'", output: "YES", explanation: "Brackets are balanced." }
    ],
    testCases: [
      { input: ["{[()]}"], expected: "YES" },
      { input: ["{[(])}"], expected: "NO" }
    ],
    starterCode: {
      javascript: `function solve(s) {\n  // return YES or NO\n}`,
      python: `def solve(s: str) -> str:\n    pass`,
      java: `class Solution { public static String solve(String s) { return "NO"; } }`,
      cpp: `#include <string>\nusing namespace std;\nstring solve(string s) { return "NO"; }`
    }
  },
  {
    id: 7,
    title: "Minimum Swaps to Sort",
    difficulty: "medium",
    tags: ["Array", "Greedy"],
    platform: "HackerRank",
    icon: "/icons/hackerrank.png",
    description: "Given an unordered array, determine the minimum number of swaps required to sort the array.",
    constraints: [
      "1 <= n <= 10^5"
    ],
    examples: [
      { input: "arr = [4,3,1,2]", output: "3", explanation: "Swap operations: [4,3,1,2] → [1,3,4,2] → [1,2,4,3] → [1,2,3,4]" }
    ],
    testCases: [
      { input: [[4,3,1,2]], expected: 3 },
      { input: [[2,3,4,1,5]], expected: 3 }
    ],
    starterCode: {
      javascript: `function solve(arr) {\n  // return minimum swaps\n}`,
      python: `def solve(arr: list) -> int:\n    pass`,
      java: `class Solution { public static int solve(int[] arr) { return 0; } }`,
      cpp: `#include <vector>\nusing namespace std;\nint solve(vector<int> arr) { return 0; }`
    }
  },
  {
    id: 8,
    title: "Sherlock and Anagrams",
    difficulty: "medium",
    tags: ["HashMap", "String"],
    platform: "HackerRank",
    icon: "/icons/hackerrank.png",
    description: "Given a string, find the number of unordered pairs of substrings that are anagrams of each other.",
    constraints: [
      "1 <= |s| <= 100"
    ],
    examples: [
      { input: "s = 'abba'", output: "4", explanation: "Substrings 'a','a', 'ab','ba', 'b','b', 'abb','bba'" }
    ],
    testCases: [
      { input: ["abba"], expected: 4 },
      { input: ["abcd"], expected: 0 }
    ],
    starterCode: {
      javascript: `function solve(s) {\n  // return count of anagram pairs\n}`,
      python: `def solve(s: str) -> int:\n    pass`,
      java: `class Solution { public static int solve(String s) { return 0; } }`,
      cpp: `#include <string>\nusing namespace std;\nint solve(string s) { return 0; }`
    }
  },
  {
    id: 9,
    title: "New Year Chaos",
    difficulty: "medium",
    tags: ["Array", "Greedy"],
    platform: "HackerRank",
    icon: "/icons/hackerrank.png",
    description: "It’s New Year’s Day and people are in a queue. Each person can bribe the person in front to swap positions. Find the minimum number of bribes or print 'Too chaotic' if not possible.",
    constraints: [
      "1 <= n <= 10^5"
    ],
    examples: [
      { input: "q = [2,1,5,3,4]", output: "3", explanation: "3 bribes occurred." }
    ],
    testCases: [
      { input: [[2,1,5,3,4]], expected: 3 },
      { input: [[2,5,1,3,4]], expected: "Too chaotic" }
    ],
    starterCode: {
      javascript: `function solve(q) {\n  // return number of bribes or 'Too chaotic'\n}`,
      python: `def solve(q: list) -> int | str:\n    pass`,
      java: `class Solution { public static Object solve(int[] q) { return 0; } }`,
      cpp: `#include <vector>\nusing namespace std;\nstring solve(vector<int> q) { return ""; }`
    }
  },
  {
    id: 10,
    title: "A. Theatre Square",
    difficulty: "easy",
    tags: ["Math"],
    platform: "Codeforces",
    icon: "/icons/codeforces.png",
    description: "Theatre Square has a rectangular shape of n × m. Find the minimum number of a × a tiles needed to cover it.",
    constraints: [
      "1 <= n, m, a <= 10^9"
    ],
    examples: [
      { input: "n=6, m=6, a=4", output: "4", explanation: "Two tiles along each side." }
    ],
    testCases: [
      { input: [6,6,4], expected: 4 },
      { input: [1,1,1], expected: 1 }
    ],
    starterCode: {
      javascript: `function solve(n,m,a) {\n  // return number of tiles\n}`,
      python: `def solve(n:int,m:int,a:int)->int:\n    pass`,
      java: `class Solution { public static long solve(long n,long m,long a) { return 0; } }`,
      cpp: `long long solve(long long n,long long m,long long a) { return 0; }`
    }
  },
  {
    id: 11,
    title: "A. Way Too Long Words",
    difficulty: "easy",
    tags: ["String"],
    platform: "Codeforces",
    icon: "/icons/codeforces.png",
    description: "If the word's length is strictly more than 10 characters, replace middle with its length (e.g., 'localization' → 'l10n').",
    constraints: [
      "1 <= |s| <= 100"
    ],
    examples: [
      { input: "s = 'localization'", output: "l10n", explanation: "Length between first and last is 10." }
    ],
    testCases: [
      { input: ["localization"], expected: "l10n" },
      { input: ["word"], expected: "word" }
    ],
    starterCode: {
      javascript: `function solve(s) {\n  // return converted word\n}`,
      python: `def solve(s:str)->str:\n    pass`,
      java: `class Solution { public static String solve(String s) { return ""; } }`,
      cpp: `#include <string>\nusing namespace std;\nstring solve(string s) { return ""; }`
    }
  },
  {
    id: 12,
    title: "A. Next Round",
    difficulty: "easy",
    tags: ["Array"],
    platform: "Codeforces",
    icon: "/icons/codeforces.png",
    description: "Find the number of participants who advance to the next round based on their scores.",
    constraints: [
      "1 <= n <= 50"
    ],
    examples: [
      { input: "n=8, k=5, scores=[10,9,8,7,7,7,5,5]", output: "6" }
    ],
    testCases: [
      { input: [8,5,[10,9,8,7,7,7,5,5]], expected: 6 },
      { input: [4,2,[0,0,0,0]], expected: 0 }
    ],
    starterCode: {
      javascript: `function solve(n,k,scores) {\n  // return count of advancing participants\n}`,
      python: `def solve(n:int,k:int,scores:list)->int:\n    pass`,
      java: `class Solution { public static int solve(int n,int k,int[] scores) { return 0; } }`,
      cpp: `int solve(int n,int k,vector<int> scores) { return 0; }`
    }
  },
  {
    id: 13,
    title: "C. Longest Regular Bracket Sequence",
    difficulty: "hard",
    tags: ["Stack", "String"],
    platform: "Codeforces",
    icon: "/icons/codeforces.png",
    description: "Given a string consisting of '(' and ')', find the length of the longest regular bracket subsequence and its count.",
    constraints: [
      "1 <= n <= 10^6"
    ],
    examples: [
      { input: "s = '(()())'", output: "6 1", explanation: "Whole string is valid, count=1" }
    ],
    testCases: [
      { input: ["(()())"], expected: [6,1] },
      { input: [")))((("], expected: [0,1] }
    ],
    starterCode: {
      javascript: `function solve(s) {\n  // return [length,count]\n}`,
      python: `def solve(s:str)->tuple:\n    pass`,
      java: `class Solution { public static int[] solve(String s) { return new int[]{0,0}; } }`,
      cpp: `#include <string>\nusing namespace std;\nvector<int> solve(string s) { return {0,0}; }`
    }
  },
  {
    id: 14,
    title: "D. Xenia and Bit Operations",
    difficulty: "hard",
    tags: ["Segment Tree", "Bit Manipulation"],
    platform: "Codeforces",
    icon: "/icons/codeforces.png",
    description: "You are given an array of size 2^n. Build a segment tree where levels alternate between OR and XOR. After q updates, print the value of the root.",
    constraints: [
      "1 <= n <= 17",
      "1 <= q <= 10^5"
    ],
    examples: [
      { input: "n=2, q=1, arr=[1,6,3,5], update=[1,4]", output: "1" }
    ],
    testCases: [
      { input: [2,1,[1,6,3,5],[1,4]], expected: 1 }
    ],
    starterCode: {
      javascript: `function solve(n,q,arr,updates) {\n  // implement segment tree\n}`,
      python: `def solve(n:int,q:int,arr:list,updates:list)->int:\n    pass`,
      java: `class Solution { public static int solve(int n,int q,int[] arr,int[][] updates) { return 0; } }`,
      cpp: `int solve(int n,int q,vector<int> arr,vector<vector<int>> updates) { return 0; }`
    }
  },
  {
    id: 15,
    title: "Merge Intervals",
    difficulty: "medium",
    tags: ["Array", "Sorting"],
    platform: "LeetCode",
    icon: "/icons/leetcode.png",
    description: "Merge all overlapping intervals in a list.",
    constraints: ["1 <= intervals.length <= 10^4", "0 <= starti <= endi <= 10^4"],
    examples: [{ input: "intervals = [[1,3],[2,6],[8,10]]", output: "[[1,6],[8,10]]" }],
    testCases: [
      { input: [[[1,3],[2,6],[8,10]]], expected: [[1,6],[8,10]] },
      { input: [[[1,4],[4,5]]], expected: [[1,5]] }
    ],
    starterCode: {
      javascript: `function solve(intervals){}`,
      python: `def solve(intervals:list)->list: pass`,
      java: `class Solution{ public static int[][] solve(int[][] intervals){ return new int[][]{}; } }`,
      cpp: `vector<vector<int>> solve(vector<vector<int>> intervals){ return {}; }`
    }
  },
  {
    id: 16,
    title: "Sock Merchant",
    difficulty: "easy",
    tags: ["Counting", "HashMap"],
    platform: "HackerRank",
    icon: "/icons/hackerrank.png",
    description: "Count the number of matching pairs of socks.",
    constraints: ["1 <= n <= 100", "1 <= ar[i] <= 100"],
    examples: [{ input: "n=7, ar=[1,2,1,2,1,3,2]", output: "2" }],
    testCases: [
      { input: [7,[1,2,1,2,1,3,2]], expected: 2 },
      { input: [9,[10,20,20,10,10,30,50,10,20]], expected: 3 }
    ],
    starterCode: {
      javascript: `function solve(n, ar){}`,
      python: `def solve(n:int,ar:list)->int: pass`,
      java: `class Solution{ public static int solve(int n,int[] ar){ return 0; } }`,
      cpp: `int solve(int n, vector<int> ar){ return 0; }`
    }
  },
  {
    id: 17,
    title: "Way Too Long Words",
    difficulty: "easy",
    tags: ["Implementation", "Strings"],
    platform: "Codeforces",
    icon: "/icons/codeforces.png",
    description: "If word length > 10, replace with first letter, number of omitted, last letter.",
    constraints: ["1 <= n <= 100", "1 <= |word| <= 100"],
    examples: [{ input: "word = 'localization'", output: "l10n" }],
    testCases: [
      { input: ["word", "localization"], expected: "l10n" },
      { input: ["word", "apple"], expected: "apple" }
    ],
    starterCode: {
      javascript: `function solve(word){}`,
      python: `def solve(word:str)->str: pass`,
      java: `class Solution{ public static String solve(String word){ return ""; } }`,
      cpp: `string solve(string word){ return ""; }`
    }
  },
  {
    id: 18,
    title: "Climbing Stairs",
    difficulty: "easy",
    tags: ["DP"],
    platform: "LeetCode",
    icon: "/icons/leetcode.png",
    description: "Each step can be 1 or 2. Count distinct ways to climb n steps.",
    constraints: ["1 <= n <= 45"],
    examples: [{ input: "n=3", output: "3" }],
    testCases: [
      { input: [2], expected: 2 },
      { input: [3], expected: 3 }
    ],
    starterCode: {
      javascript: `function solve(n){}`,
      python: `def solve(n:int)->int: pass`,
      java: `class Solution{ public static int solve(int n){ return 0; } }`,
      cpp: `int solve(int n){ return 0; }`
    }
  },
  {
    id: 19,
    title: "Sherlock and Anagrams",
    difficulty: "medium",
    tags: ["HashMap", "String"],
    platform: "HackerRank",
    icon: "/icons/hackerrank.png",
    description: "Count unordered pairs of substrings that are anagrams.",
    constraints: ["1 <= |s| <= 100"],
    examples: [{ input: "s=abba", output: "4" }],
    testCases: [
      { input: ["abba"], expected: 4 },
      { input: ["abcd"], expected: 0 }
    ],
    starterCode: {
      javascript: `function solve(s){}`,
      python: `def solve(s:str)->int: pass`,
      java: `class Solution{ public static int solve(String s){ return 0; } }`,
      cpp: `int solve(string s){ return 0; }`
    }
  },
  {
    id: 20,
    title: "Next Permutation",
    difficulty: "medium",
    tags: ["Array"],
    platform: "LeetCode",
    icon: "/icons/leetcode.png",
    description: "Rearrange numbers to the next lexicographically greater permutation.",
    constraints: ["1 <= nums.length <= 100"],
    examples: [{ input: "nums=[1,2,3]", output: "[1,3,2]" }],
    testCases: [
      { input: [[1,2,3]], expected: [1,3,2] },
      { input: [[3,2,1]], expected: [1,2,3] }
    ],
    starterCode: {
      javascript: `function solve(nums){}`,
      python: `def solve(nums:list)->list: pass`,
      java: `class Solution{ public static int[] solve(int[] nums){ return new int[]{}; } }`,
      cpp: `vector<int> solve(vector<int> nums){ return {}; }`
    }
  },
  {
    id: 21,
    title: "Petya and Strings",
    difficulty: "easy",
    tags: ["Implementation", "String"],
    platform: "Codeforces",
    icon: "/icons/codeforces.png",
    description: "Compare two strings ignoring case. Print -1, 0, or 1.",
    constraints: ["1 <= |s| <= 100"],
    examples: [{ input: "s1=aaa, s2=aaa", output: "0" }],
    testCases: [
      { input: ["aaa","bbb"], expected: -1 },
      { input: ["abc","AbC"], expected: 0 }
    ],
    starterCode: {
      javascript: `function solve(s1,s2){}`,
      python: `def solve(s1:str,s2:str)->int: pass`,
      java: `class Solution{ public static int solve(String s1,String s2){ return 0; } }`,
      cpp: `int solve(string s1,string s2){ return 0; }`
    }
  },
  {
    id: 22,
    title: "Edit Distance",
    difficulty: "hard",
    tags: ["DP", "String"],
    platform: "LeetCode",
    icon: "/icons/leetcode.png",
    description: "Find minimum operations to convert word1 into word2.",
    constraints: ["0 <= |word1|,|word2| <= 500"],
    examples: [{ input: "word1=horse, word2=ros", output: "3" }],
    testCases: [
      { input: ["horse","ros"], expected: 3 },
      { input: ["intention","execution"], expected: 5 }
    ],
    starterCode: {
      javascript: `function solve(w1,w2){}`,
      python: `def solve(w1:str,w2:str)->int: pass`,
      java: `class Solution{ public static int solve(String w1,String w2){ return 0; } }`,
      cpp: `int solve(string w1,string w2){ return 0; }`
    }
  },
  {
    id: 23,
    title: "Angry Professor",
    difficulty: "easy",
    tags: ["Implementation"],
    platform: "HackerRank",
    icon: "/icons/hackerrank.png",
    description: "Class is cancelled if fewer than k students arrive on time.",
    constraints: ["1 <= n <= 1000"],
    examples: [{ input: "n=4, k=3, arr=[-1,-3,4,2]", output: "YES" }],
    testCases: [
      { input: [4,3,[-1,-3,4,2]], expected: "YES" },
      { input: [4,2,[0,-1,2,1]], expected: "NO" }
    ],
    starterCode: {
      javascript: `function solve(n,k,arr){}`,
      python: `def solve(n:int,k:int,arr:list)->str: pass`,
      java: `class Solution{ public static String solve(int n,int k,int[] arr){ return ""; } }`,
      cpp: `string solve(int n,int k,vector<int> arr){ return ""; }`
    }
  },
  {
    id: 24,
    title: "Beautiful Matrix",
    difficulty: "easy",
    tags: ["Implementation"],
    platform: "Codeforces",
    icon: "/icons/codeforces.png",
    description: "Move the single 1 in a 5x5 matrix to center with swaps.",
    constraints: ["matrix size = 5x5"],
    examples: [{ input: "matrix with 1 at (1,2)", output: "2" }],
    testCases: [
      { input: [[0,0,0,0,0],[0,0,0,0,0],[0,0,1,0,0],[0,0,0,0,0],[0,0,0,0,0]], expected: 0 }
    ],
    starterCode: {
      javascript: `function solve(matrix){}`,
      python: `def solve(matrix:list)->int: pass`,
      java: `class Solution{ public static int solve(int[][] matrix){ return 0; } }`,
      cpp: `int solve(vector<vector<int>> matrix){ return 0; }`
    }
  },
  {
    id: 25,
    title: "Median of Two Sorted Arrays",
    difficulty: "hard",
    tags: ["Binary Search", "Array"],
    platform: "LeetCode",
    icon: "/icons/leetcode.png",
    description: "Find the median of two sorted arrays in O(log(m+n)).",
    constraints: ["0 <= m,n <= 1000"],
    examples: [{ input: "nums1=[1,3], nums2=[2]", output: "2.0" }],
    testCases: [
      { input: [[1,3],[2]], expected: 2.0 },
      { input: [[1,2],[3,4]], expected: 2.5 }
    ],
    starterCode: {
      javascript: `function solve(a,b){}`,
      python: `def solve(a:list,b:list)->float: pass`,
      java: `class Solution{ public static double solve(int[] a,int[] b){ return 0; } }`,
      cpp: `double solve(vector<int> a,vector<int> b){ return 0; }`
    }
  },
  {
    id: 26,
    title: "Two Strings",
    difficulty: "easy",
    tags: ["String", "Hashing"],
    platform: "HackerRank",
    icon: "/icons/hackerrank.png",
    description: "Given two strings, determine if they share a common substring. A single character counts as a substring.",
    constraints: [
      "1 <= |s1|, |s2| <= 10^5",
      "Strings contain only lowercase English letters"
    ],
    examples: [
      { input: "s1=hello, s2=world", output: "YES", explanation: "'o' is common." },
      { input: "s1=hi, s2=world", output: "NO" }
    ],
    testCases: [
      { input: ["hello","world"], expected: "YES" },
      { input: ["hi","world"], expected: "NO" }
    ],
    starterCode: {
      javascript: `function solve(s1,s2){}`,
      python: `def solve(s1:str,s2:str)->str: pass`,
      java: `class Solution{ public static String solve(String s1,String s2){ return ""; } }`,
      cpp: `string solve(string s1,string s2){ return ""; }`
    }
  },
  {
    id: 27,
    title: "Young Physicist",
    difficulty: "easy",
    tags: ["Implementation", "Math"],
    platform: "Codeforces",
    icon: "/icons/codeforces.png",
    description: "Given n vectors with x, y, z components, check if they sum to (0,0,0).",
    constraints: ["1 <= n <= 100", "-100 <= xi, yi, zi <= 100"],
    examples: [
      { input: "n=3, vectors=[[4,1,7],[-2,4,-1],[-2,-5,-6]]", output: "YES" }
    ],
    testCases: [
      { input: [3, [[4,1,7],[-2,4,-1],[-2,-5,-6]]], expected: "YES" },
      { input: [3, [[3,-1,7],[-5,2,-4],[2,-1,-3]]], expected: "NO" }
    ],
    starterCode: {
      javascript: `function solve(n,vectors){}`,
      python: `def solve(n:int,vectors:list)->str: pass`,
      java: `class Solution{ public static String solve(int n,int[][] vectors){ return ""; } }`,
      cpp: `string solve(int n, vector<vector<int>> vectors){ return ""; }`
    }
  }
];

module.exports = questions;

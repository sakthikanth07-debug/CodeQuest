export const DSA_CATEGORIES = [
    "Arrays",
    "Strings",
    "Hashing",
    "Two Pointers",
    "Binary Search",
    "Sorting",
    "Recursion",
    "Linked Lists",
    "Stacks and Queues",
    "Trees",
    "Sliding Window",
    "Basic Dynamic Programming"
];

const rawProblems = [
    // ========================
    // 1. Arrays (30)
    // ========================
    {
        title: "Two Sum",
        slug: "two-sum",
        category: "Arrays",
        difficulty: "Easy",
        description: "Find indices of the two numbers in an array that add up to a given target."
    },
    {
        title: "Remove Duplicates from Sorted Array",
        slug: "remove-duplicates-from-sorted-array",
        category: "Arrays",
        difficulty: "Easy",
        description: "Remove duplicate values in-place from a sorted array and return the unique length."
    },
    {
        title: "Remove Element",
        slug: "remove-element",
        category: "Arrays",
        difficulty: "Easy",
        description: "Remove all occurrences of a target value in-place and return the remaining count."
    },
    {
        title: "Plus One",
        slug: "plus-one",
        category: "Arrays",
        difficulty: "Easy",
        description: "Increment a large integer represented as an array of digits by one."
    },
    {
        title: "Merge Sorted Array",
        slug: "merge-sorted-array",
        category: "Arrays",
        difficulty: "Easy",
        description: "Merge two sorted integer arrays into the first array in non-decreasing order."
    },
    {
        title: "Pascal's Triangle",
        slug: "pascals-triangle",
        category: "Arrays",
        difficulty: "Easy",
        description: "Generate the first numRows of Pascal's triangle."
    },
    {
        title: "Best Time to Buy and Sell Stock",
        slug: "best-time-to-buy-and-sell-stock",
        category: "Arrays",
        difficulty: "Easy",
        description: "Maximize profit by choosing a single day to buy and a future day to sell a stock."
    },
    {
        title: "Majority Element",
        slug: "majority-element",
        category: "Arrays",
        difficulty: "Easy",
        description: "Find the element that appears more than floor(n / 2) times in the array."
    },
    {
        title: "Contains Duplicate",
        slug: "contains-duplicate",
        category: "Arrays",
        difficulty: "Easy",
        description: "Determine whether any value appears at least twice in an integer array."
    },
    {
        title: "Missing Number",
        slug: "missing-number",
        category: "Arrays",
        difficulty: "Easy",
        description: "Find the only number in the range [0, n] that is missing from the array."
    },
    {
        title: "Move Zeroes",
        slug: "move-zeroes",
        category: "Arrays",
        difficulty: "Easy",
        description: "Move all zeroes to the end of the array while preserving the order of non-zero elements."
    },
    {
        title: "Max Consecutive Ones",
        slug: "max-consecutive-ones",
        category: "Arrays",
        difficulty: "Easy",
        description: "Find the maximum number of consecutive 1s in a binary array."
    },
    {
        title: "Third Maximum Number",
        slug: "third-maximum-number",
        category: "Arrays",
        difficulty: "Easy",
        description: "Return the third distinct maximum number in an array, or the maximum if fewer than three exist."
    },
    {
        title: "Find All Numbers Disappeared in an Array",
        slug: "find-all-numbers-disappeared-in-an-array",
        category: "Arrays",
        difficulty: "Easy",
        description: "Return all integers in [1, n] that do not appear in the input array."
    },
    {
        title: "Reshape the Matrix",
        slug: "reshape-the-matrix",
        category: "Arrays",
        difficulty: "Easy",
        description: "Reshape a 2D matrix into new dimensions while keeping row-traversing order."
    },
    {
        title: "Can Place Flowers",
        slug: "can-place-flowers",
        category: "Arrays",
        difficulty: "Easy",
        description: "Check whether n new flowers can be planted in a flowerbed without adjacent flowers."
    },
    {
        title: "Running Sum of 1d Array",
        slug: "running-sum-of-1d-array",
        category: "Arrays",
        difficulty: "Easy",
        description: "Compute the prefix running sum for every index of a 1D integer array."
    },
    {
        title: "Richest Customer Wealth",
        slug: "richest-customer-wealth",
        category: "Arrays",
        difficulty: "Easy",
        description: "Find the maximum total wealth among all customers across their bank accounts."
    },
    {
        title: "Kids With the Greatest Number of Candies",
        slug: "kids-with-the-greatest-number-of-candies",
        category: "Arrays",
        difficulty: "Easy",
        description: "Determine which kids can reach the greatest candy count after receiving extra candies."
    },
    {
        title: "Shuffle the Array",
        slug: "shuffle-the-array",
        category: "Arrays",
        difficulty: "Easy",
        description: "Interleave the first n elements with the last n elements of a 2n-length array."
    },
    {
        title: "Build Array from Permutation",
        slug: "build-array-from-permutation",
        category: "Arrays",
        difficulty: "Easy",
        description: "Construct a zero-based permutation array where ans[i] = nums[nums[i]]."
    },
    {
        title: "Concatenation of Array",
        slug: "concatenation-of-array",
        category: "Arrays",
        difficulty: "Easy",
        description: "Create a new array formed by concatenating the given array with itself."
    },
    {
        title: "Maximum Subarray",
        slug: "maximum-subarray",
        category: "Arrays",
        difficulty: "Medium",
        description: "Find the contiguous subarray with the largest sum using Kadane's algorithm."
    },
    {
        title: "Product of Array Except Self",
        slug: "product-of-array-except-self",
        category: "Arrays",
        difficulty: "Medium",
        description: "Return an array where each element is the product of all other elements without division."
    },
    {
        title: "Rotate Array",
        slug: "rotate-array",
        category: "Arrays",
        difficulty: "Medium",
        description: "Rotate the elements of an array to the right by k steps in-place."
    },
    {
        title: "Spiral Matrix",
        slug: "spiral-matrix",
        category: "Arrays",
        difficulty: "Medium",
        description: "Return all elements of an m x n matrix in clockwise spiral order."
    },
    {
        title: "Set Matrix Zeroes",
        slug: "set-matrix-zeroes",
        category: "Arrays",
        difficulty: "Medium",
        description: "Set an element's entire row and column to 0 in-place whenever the element is 0."
    },
    {
        title: "Rotate Image",
        slug: "rotate-image",
        category: "Arrays",
        difficulty: "Medium",
        description: "Rotate an n x n 2D matrix by 90 degrees clockwise in-place."
    },
    {
        title: "Best Time to Buy and Sell Stock II",
        slug: "best-time-to-buy-and-sell-stock-ii",
        category: "Arrays",
        difficulty: "Medium",
        description: "Maximize stock trading profit with multiple buy and sell transactions allowed."
    },
    {
        title: "Subarray Sum Equals K",
        slug: "subarray-sum-equals-k",
        category: "Arrays",
        difficulty: "Medium",
        description: "Count the total number of contiguous subarrays whose sum equals k."
    },

    // ========================
    // 2. Strings (18)
    // ========================
    {
        title: "Roman to Integer",
        slug: "roman-to-integer",
        category: "Strings",
        difficulty: "Easy",
        description: "Convert a Roman numeral string into its corresponding integer value."
    },
    {
        title: "Longest Common Prefix",
        slug: "longest-common-prefix",
        category: "Strings",
        difficulty: "Easy",
        description: "Find the longest common prefix string shared across an array of strings."
    },
    {
        title: "Find the Index of the First Occurrence in a String",
        slug: "find-the-index-of-the-first-occurrence-in-a-string",
        category: "Strings",
        difficulty: "Easy",
        description: "Return the starting index of the first occurrence of needle in haystack, or -1."
    },
    {
        title: "Length of Last Word",
        slug: "length-of-last-word",
        category: "Strings",
        difficulty: "Easy",
        description: "Return the length of the last space-separated word in a string."
    },
    {
        title: "Add Binary",
        slug: "add-binary",
        category: "Strings",
        difficulty: "Easy",
        description: "Add two binary strings and return their sum as a binary string."
    },
    {
        title: "Reverse String",
        slug: "reverse-string",
        category: "Strings",
        difficulty: "Easy",
        description: "Reverse an array of characters in-place with O(1) extra memory."
    },
    {
        title: "First Unique Character in a String",
        slug: "first-unique-character-in-a-string",
        category: "Strings",
        difficulty: "Easy",
        description: "Find the index of the first non-repeating character in a string."
    },
    {
        title: "Detect Capital",
        slug: "detect-capital",
        category: "Strings",
        difficulty: "Easy",
        description: "Verify whether uppercase letters in a word follow valid capitalization rules."
    },
    {
        title: "Reverse Words in a String III",
        slug: "reverse-words-in-a-string-iii",
        category: "Strings",
        difficulty: "Easy",
        description: "Reverse the characters of each word in a sentence while preserving word order."
    },
    {
        title: "To Lower Case",
        slug: "to-lower-case",
        category: "Strings",
        difficulty: "Easy",
        description: "Convert every uppercase letter in a string to its lowercase equivalent."
    },
    {
        title: "Defanging an IP Address",
        slug: "defanging-an-ip-address",
        category: "Strings",
        difficulty: "Easy",
        description: "Replace every period '.' in an IPv4 address string with '[.]'."
    },
    {
        title: "Jewels and Stones",
        slug: "jewels-and-stones",
        category: "Strings",
        difficulty: "Easy",
        description: "Count how many characters in stones also appear in the jewels string."
    },
    {
        title: "Goal Parser Interpretation",
        slug: "goal-parser-interpretation",
        category: "Strings",
        difficulty: "Easy",
        description: "Interpret command tokens 'G', '()', and '(al)' into the resulting string."
    },
    {
        title: "Check if the Sentence Is Pangram",
        slug: "check-if-the-sentence-is-pangram",
        category: "Strings",
        difficulty: "Easy",
        description: "Check whether a lowercase sentence contains every letter of the English alphabet."
    },
    {
        title: "Reverse Words in a String",
        slug: "reverse-words-in-a-string",
        category: "Strings",
        difficulty: "Medium",
        description: "Reverse the order of words in a string while trimming extra spaces."
    },
    {
        title: "String to Integer (atoi)",
        slug: "string-to-integer-atoi",
        category: "Strings",
        difficulty: "Medium",
        description: "Parse a string into a clamped 32-bit signed integer following atoi rules."
    },
    {
        title: "Zigzag Conversion",
        slug: "zigzag-conversion",
        category: "Strings",
        difficulty: "Medium",
        description: "Write a string in a zigzag pattern across rows and read it line by line."
    },
    {
        title: "Longest Palindromic Substring",
        slug: "longest-palindromic-substring",
        category: "Strings",
        difficulty: "Medium",
        description: "Find the longest contiguous substring that reads the same forwards and backwards."
    },

    // ========================
    // 3. Hashing (18)
    // ========================
    {
        title: "Valid Anagram",
        slug: "valid-anagram",
        category: "Hashing",
        difficulty: "Easy",
        description: "Determine whether two strings contain the exact same characters with identical frequencies."
    },
    {
        title: "Ransom Note",
        slug: "ransom-note",
        category: "Hashing",
        difficulty: "Easy",
        description: "Check if a ransom note can be constructed using letters from a magazine string."
    },
    {
        title: "Isomorphic Strings",
        slug: "isomorphic-strings",
        category: "Hashing",
        difficulty: "Easy",
        description: "Verify whether characters in one string have a one-to-one mapping to another string."
    },
    {
        title: "Word Pattern",
        slug: "word-pattern",
        category: "Hashing",
        difficulty: "Easy",
        description: "Check if a string of space-separated words follows a bijection with a character pattern."
    },
    {
        title: "Contains Duplicate II",
        slug: "contains-duplicate-ii",
        category: "Hashing",
        difficulty: "Easy",
        description: "Determine if duplicate numbers exist within index distance k."
    },
    {
        title: "Happy Number",
        slug: "happy-number",
        category: "Hashing",
        difficulty: "Easy",
        description: "Detect if repeatedly summing squared digits reaches 1 without entering a cycle."
    },
    {
        title: "Intersection of Two Arrays",
        slug: "intersection-of-two-arrays",
        category: "Hashing",
        difficulty: "Easy",
        description: "Return an array of unique elements present in both input arrays."
    },
    {
        title: "Intersection of Two Arrays II",
        slug: "intersection-of-two-arrays-ii",
        category: "Hashing",
        difficulty: "Easy",
        description: "Return the intersection of two arrays including matching duplicate counts."
    },
    {
        title: "Find the Difference",
        slug: "find-the-difference",
        category: "Hashing",
        difficulty: "Easy",
        description: "Find the single extra letter added to a shuffled copy of string s."
    },
    {
        title: "Uncommon Words from Two Sentences",
        slug: "uncommon-words-from-two-sentences",
        category: "Hashing",
        difficulty: "Easy",
        description: "Find all words that appear exactly once in one sentence and not at all in the other."
    },
    {
        title: "Unique Number of Occurrences",
        slug: "unique-number-of-occurrences",
        category: "Hashing",
        difficulty: "Easy",
        description: "Check whether the frequency of every distinct value in the array is unique."
    },
    {
        title: "Two Out of Three",
        slug: "two-out-of-three",
        category: "Hashing",
        difficulty: "Easy",
        description: "Return distinct integers that appear in at least two out of three given arrays."
    },
    {
        title: "Check if All Characters Have Equal Number of Occurrences",
        slug: "check-if-all-characters-have-equal-number-of-occurrences",
        category: "Hashing",
        difficulty: "Easy",
        description: "Verify if every character present in a string occurs the exact same number of times."
    },
    {
        title: "Number of Good Pairs",
        slug: "number-of-good-pairs",
        category: "Hashing",
        difficulty: "Easy",
        description: "Count index pairs (i, j) with i < j where nums[i] equals nums[j]."
    },
    {
        title: "Group Anagrams",
        slug: "group-anagrams",
        category: "Hashing",
        difficulty: "Medium",
        description: "Group an array of strings together so that anagrams share the same bucket."
    },
    {
        title: "Top K Frequent Elements",
        slug: "top-k-frequent-elements",
        category: "Hashing",
        difficulty: "Medium",
        description: "Return the k most frequently occurring integers in an array."
    },
    {
        title: "Longest Consecutive Sequence",
        slug: "longest-consecutive-sequence",
        category: "Hashing",
        difficulty: "Medium",
        description: "Find the length of the longest sequence of consecutive integers in O(n) time."
    },
    {
        title: "Valid Sudoku",
        slug: "valid-sudoku",
        category: "Hashing",
        difficulty: "Medium",
        description: "Validate that filled cells on a 9x9 Sudoku board obey row, column, and box uniqueness."
    },

    // ========================
    // 4. Two Pointers (16)
    // ========================
    {
        title: "Valid Palindrome",
        slug: "valid-palindrome",
        category: "Two Pointers",
        difficulty: "Easy",
        description: "Check whether a phrase is a palindrome after ignoring non-alphanumeric characters and case."
    },
    {
        title: "Valid Palindrome II",
        slug: "valid-palindrome-ii",
        category: "Two Pointers",
        difficulty: "Easy",
        description: "Determine whether a string can become a palindrome by deleting at most one character."
    },
    {
        title: "Is Subsequence",
        slug: "is-subsequence",
        category: "Two Pointers",
        difficulty: "Easy",
        description: "Check if string s can be formed from string t by deleting characters without reordering."
    },
    {
        title: "Reverse Vowels of a String",
        slug: "reverse-vowels-of-a-string",
        category: "Two Pointers",
        difficulty: "Easy",
        description: "Reverse only the vowels in a string while keeping all consonants in place."
    },
    {
        title: "Squares of a Sorted Array",
        slug: "squares-of-a-sorted-array",
        category: "Two Pointers",
        difficulty: "Easy",
        description: "Return a sorted array of the squares of each integer from a sorted array."
    },
    {
        title: "Merge Strings Alternately",
        slug: "merge-strings-alternately",
        category: "Two Pointers",
        difficulty: "Easy",
        description: "Merge two strings by alternating characters starting with the first string."
    },
    {
        title: "Sort Array By Parity",
        slug: "sort-array-by-parity",
        category: "Two Pointers",
        difficulty: "Easy",
        description: "Reorder an integer array so all even numbers precede all odd numbers."
    },
    {
        title: "Reverse Only Letters",
        slug: "reverse-only-letters",
        category: "Two Pointers",
        difficulty: "Easy",
        description: "Reverse all English letters in a string while leaving non-letter symbols untouched."
    },
    {
        title: "Remove Duplicates from Sorted Array II",
        slug: "remove-duplicates-from-sorted-array-ii",
        category: "Two Pointers",
        difficulty: "Medium",
        description: "Modify a sorted array in-place so each unique element appears at most twice."
    },
    {
        title: "Two Sum II - Input Array Is Sorted",
        slug: "two-sum-ii-input-array-is-sorted",
        category: "Two Pointers",
        difficulty: "Medium",
        description: "Find 1-based indices of two numbers in a sorted array that sum to the target."
    },
    {
        title: "3Sum",
        slug: "3sum",
        category: "Two Pointers",
        difficulty: "Medium",
        description: "Find all unique triplets in an array that sum up to zero."
    },
    {
        title: "3Sum Closest",
        slug: "3sum-closest",
        category: "Two Pointers",
        difficulty: "Medium",
        description: "Find three integers in an array whose sum is closest to a given target."
    },
    {
        title: "Container With Most Water",
        slug: "container-with-most-water",
        category: "Two Pointers",
        difficulty: "Medium",
        description: "Find two vertical lines that together with the x-axis hold the maximum water."
    },
    {
        title: "Sort Colors",
        slug: "sort-colors",
        category: "Two Pointers",
        difficulty: "Medium",
        description: "Sort an array of 0s, 1s, and 2s in-place using the Dutch National Flag algorithm."
    },
    {
        title: "Partition Labels",
        slug: "partition-labels",
        category: "Two Pointers",
        difficulty: "Medium",
        description: "Split a string into as many parts as possible so each letter appears in at most one part."
    },
    {
        title: "Boats to Save People",
        slug: "boats-to-save-people",
        category: "Two Pointers",
        difficulty: "Medium",
        description: "Compute the minimum number of two-person boats needed to carry everyone under a weight limit."
    },

    // ========================
    // 5. Binary Search (15)
    // ========================
    {
        title: "Binary Search",
        slug: "binary-search",
        category: "Binary Search",
        difficulty: "Easy",
        description: "Search for a target value in a sorted integer array in O(log n) time."
    },
    {
        title: "Search Insert Position",
        slug: "search-insert-position",
        category: "Binary Search",
        difficulty: "Easy",
        description: "Return the index of target in a sorted array or where it would be inserted."
    },
    {
        title: "Sqrt(x)",
        slug: "sqrtx",
        category: "Binary Search",
        difficulty: "Easy",
        description: "Compute and return the truncated integer square root of a non-negative integer."
    },
    {
        title: "First Bad Version",
        slug: "first-bad-version",
        category: "Binary Search",
        difficulty: "Easy",
        description: "Find the earliest bad version among n releases while minimizing API calls."
    },
    {
        title: "Guess Number Higher or Lower",
        slug: "guess-number-higher-or-lower",
        category: "Binary Search",
        difficulty: "Easy",
        description: "Locate a hidden number between 1 and n using higher/lower feedback."
    },
    {
        title: "Valid Perfect Square",
        slug: "valid-perfect-square",
        category: "Binary Search",
        difficulty: "Easy",
        description: "Check if a positive integer is a perfect square without using built-in sqrt."
    },
    {
        title: "Arranging Coins",
        slug: "arranging-coins",
        category: "Binary Search",
        difficulty: "Easy",
        description: "Find the total number of complete staircase rows buildable with n coins."
    },
    {
        title: "Find Smallest Letter Greater Than Target",
        slug: "find-smallest-letter-greater-than-target",
        category: "Binary Search",
        difficulty: "Easy",
        description: "Find the smallest character in a sorted list strictly greater than target."
    },
    {
        title: "Count Negative Numbers in a Sorted Matrix",
        slug: "count-negative-numbers-in-a-sorted-matrix",
        category: "Binary Search",
        difficulty: "Easy",
        description: "Count negative values in a matrix sorted in non-increasing row and column order."
    },
    {
        title: "Find First and Last Position of Element in Sorted Array",
        slug: "find-first-and-last-position-of-element-in-sorted-array",
        category: "Binary Search",
        difficulty: "Medium",
        description: "Find the starting and ending index of a target value in a sorted array."
    },
    {
        title: "Search in Rotated Sorted Array",
        slug: "search-in-rotated-sorted-array",
        category: "Binary Search",
        difficulty: "Medium",
        description: "Locate a target value inside a distinct rotated sorted array in O(log n) time."
    },
    {
        title: "Find Minimum in Rotated Sorted Array",
        slug: "find-minimum-in-rotated-sorted-array",
        category: "Binary Search",
        difficulty: "Medium",
        description: "Find the minimum element in a rotated sorted array with unique values."
    },
    {
        title: "Find Peak Element",
        slug: "find-peak-element",
        category: "Binary Search",
        difficulty: "Medium",
        description: "Find any peak index strictly greater than its neighbors in O(log n) time."
    },
    {
        title: "Search a 2D Matrix",
        slug: "search-a-2d-matrix",
        category: "Binary Search",
        difficulty: "Medium",
        description: "Search for a target integer inside a row-and-column ordered 2D matrix."
    },
    {
        title: "Koko Eating Bananas",
        slug: "koko-eating-bananas",
        category: "Binary Search",
        difficulty: "Medium",
        description: "Binary search the minimum integer eating speed to finish all banana piles in h hours."
    },

    // ========================
    // 6. Sorting (12)
    // ========================
    {
        title: "Height Checker",
        slug: "height-checker",
        category: "Sorting",
        difficulty: "Easy",
        description: "Count how many students are standing out of non-decreasing height order."
    },
    {
        title: "Relative Sort Array",
        slug: "relative-sort-array",
        category: "Sorting",
        difficulty: "Easy",
        description: "Sort arr1 so relative order matches arr2, placing remaining items ascending at the end."
    },
    {
        title: "Minimum Absolute Difference",
        slug: "minimum-absolute-difference",
        category: "Sorting",
        difficulty: "Easy",
        description: "Find all ascending pairs with the minimum absolute difference between elements."
    },
    {
        title: "Maximum Product of Three Numbers",
        slug: "maximum-product-of-three-numbers",
        category: "Sorting",
        difficulty: "Easy",
        description: "Compute the largest product obtainable from any three numbers in an array."
    },
    {
        title: "Average Salary Excluding the Minimum and Maximum Salary",
        slug: "average-salary-excluding-the-minimum-and-maximum-salary",
        category: "Sorting",
        difficulty: "Easy",
        description: "Calculate the average salary after excluding the lowest and highest values."
    },
    {
        title: "Sort Integers by The Number of 1 Bits",
        slug: "sort-integers-by-the-number-of-1-bits",
        category: "Sorting",
        difficulty: "Easy",
        description: "Sort integers by ascending popcount, breaking ties by numeric value."
    },
    {
        title: "Sort Array by Increasing Frequency",
        slug: "sort-array-by-increasing-frequency",
        category: "Sorting",
        difficulty: "Easy",
        description: "Sort integers by increasing frequency and decreasing value on ties."
    },
    {
        title: "How Many Numbers Are Smaller Than the Current Number",
        slug: "how-many-numbers-are-smaller-than-the-current-number",
        category: "Sorting",
        difficulty: "Easy",
        description: "For each number in the array, count how many other elements are smaller than it."
    },
    {
        title: "Merge Intervals",
        slug: "merge-intervals",
        category: "Sorting",
        difficulty: "Medium",
        description: "Merge all overlapping intervals into mutually disjoint intervals."
    },
    {
        title: "Insert Interval",
        slug: "insert-interval",
        category: "Sorting",
        difficulty: "Medium",
        description: "Insert a new interval into a sorted list of non-overlapping intervals and merge overlaps."
    },
    {
        title: "Kth Largest Element in an Array",
        slug: "kth-largest-element-in-an-array",
        category: "Sorting",
        difficulty: "Medium",
        description: "Find the kth largest element in an unsorted integer array."
    },
    {
        title: "Largest Number",
        slug: "largest-number",
        category: "Sorting",
        difficulty: "Medium",
        description: "Arrange non-negative integers so their concatenation forms the largest number."
    },

    // ========================
    // 7. Recursion (12)
    // ========================
    {
        title: "Fibonacci Number",
        slug: "fibonacci-number",
        category: "Recursion",
        difficulty: "Easy",
        description: "Compute the nth Fibonacci number F(n) given F(0) = 0 and F(1) = 1."
    },
    {
        title: "Power of Two",
        slug: "power-of-two",
        category: "Recursion",
        difficulty: "Easy",
        description: "Determine whether a given integer is a power of two."
    },
    {
        title: "Power of Three",
        slug: "power-of-three",
        category: "Recursion",
        difficulty: "Easy",
        description: "Determine whether a given integer is a power of three."
    },
    {
        title: "Power of Four",
        slug: "power-of-four",
        category: "Recursion",
        difficulty: "Easy",
        description: "Determine whether a given integer is a power of four."
    },
    {
        title: "Pascal's Triangle II",
        slug: "pascals-triangle-ii",
        category: "Recursion",
        difficulty: "Easy",
        description: "Return the 0-indexed rowIndex-th row of Pascal's triangle."
    },
    {
        title: "Add Digits",
        slug: "add-digits",
        category: "Recursion",
        difficulty: "Easy",
        description: "Repeatedly add all digits of an integer until a single-digit result remains."
    },
    {
        title: "Sum of All Subset XOR Totals",
        slug: "sum-of-all-subset-xor-totals",
        category: "Recursion",
        difficulty: "Easy",
        description: "Return the sum of XOR totals across every subset of an array."
    },
    {
        title: "Pow(x, n)",
        slug: "powx-n",
        category: "Recursion",
        difficulty: "Medium",
        description: "Implement recursive binary exponentiation to compute x raised to the power n."
    },
    {
        title: "Subsets",
        slug: "subsets",
        category: "Recursion",
        difficulty: "Medium",
        description: "Generate the power set of all distinct subsets from an array of unique integers."
    },
    {
        title: "Permutations",
        slug: "permutations",
        category: "Recursion",
        difficulty: "Medium",
        description: "Return all possible permutations of an array of distinct integers."
    },
    {
        title: "Combination Sum",
        slug: "combination-sum",
        category: "Recursion",
        difficulty: "Medium",
        description: "Find all unique combinations of candidates that sum to target with unlimited reuse."
    },
    {
        title: "Generate Parentheses",
        slug: "generate-parentheses",
        category: "Recursion",
        difficulty: "Medium",
        description: "Generate all combinations of n pairs of well-formed parentheses using backtracking."
    },

    // ========================
    // 8. Linked Lists (16)
    // ========================
    {
        title: "Merge Two Sorted Lists",
        slug: "merge-two-sorted-lists",
        category: "Linked Lists",
        difficulty: "Easy",
        description: "Merge two sorted singly linked lists into one sorted linked list."
    },
    {
        title: "Remove Duplicates from Sorted List",
        slug: "remove-duplicates-from-sorted-list",
        category: "Linked Lists",
        difficulty: "Easy",
        description: "Delete duplicate nodes from a sorted linked list so every value appears once."
    },
    {
        title: "Linked List Cycle",
        slug: "linked-list-cycle",
        category: "Linked Lists",
        difficulty: "Easy",
        description: "Detect whether a singly linked list contains a cycle using fast and slow pointers."
    },
    {
        title: "Intersection of Two Linked Lists",
        slug: "intersection-of-two-linked-lists",
        category: "Linked Lists",
        difficulty: "Easy",
        description: "Find the node where two singly linked lists intersect, or null if disjoint."
    },
    {
        title: "Remove Linked List Elements",
        slug: "remove-linked-list-elements",
        category: "Linked Lists",
        difficulty: "Easy",
        description: "Remove all nodes from a linked list that match a given integer value."
    },
    {
        title: "Reverse Linked List",
        slug: "reverse-linked-list",
        category: "Linked Lists",
        difficulty: "Easy",
        description: "Reverse a singly linked list iteratively or recursively and return the new head."
    },
    {
        title: "Palindrome Linked List",
        slug: "palindrome-linked-list",
        category: "Linked Lists",
        difficulty: "Easy",
        description: "Check whether the node values of a singly linked list form a palindrome."
    },
    {
        title: "Middle of the Linked List",
        slug: "middle-of-the-linked-list",
        category: "Linked Lists",
        difficulty: "Easy",
        description: "Return the middle node (or second middle node) of a singly linked list."
    },
    {
        title: "Convert Binary Number in a Linked List to Integer",
        slug: "convert-binary-number-in-a-linked-list-to-integer",
        category: "Linked Lists",
        difficulty: "Easy",
        description: "Convert a binary number stored in linked list nodes into its decimal value."
    },
    {
        title: "Delete Node in a Linked List",
        slug: "delete-node-in-a-linked-list",
        category: "Linked Lists",
        difficulty: "Medium",
        description: "Delete a non-tail node from a singly linked list given direct access only to that node."
    },
    {
        title: "Add Two Numbers",
        slug: "add-two-numbers",
        category: "Linked Lists",
        difficulty: "Medium",
        description: "Add two non-negative integers stored in reverse digit order as linked lists."
    },
    {
        title: "Remove Nth Node From End of List",
        slug: "remove-nth-node-from-end-of-list",
        category: "Linked Lists",
        difficulty: "Medium",
        description: "Remove the nth node from the end of a linked list in one pass."
    },
    {
        title: "Swap Nodes in Pairs",
        slug: "swap-nodes-in-pairs",
        category: "Linked Lists",
        difficulty: "Medium",
        description: "Swap every two adjacent nodes in a linked list without modifying node values."
    },
    {
        title: "Linked List Cycle II",
        slug: "linked-list-cycle-ii",
        category: "Linked Lists",
        difficulty: "Medium",
        description: "Find the entry node where a cycle begins in a linked list, or return null."
    },
    {
        title: "Reorder List",
        slug: "reorder-list",
        category: "Linked Lists",
        difficulty: "Medium",
        description: "Reorder a linked list from L0->L1->...->Ln into L0->Ln->L1->Ln-1..."
    },
    {
        title: "Odd Even Linked List",
        slug: "odd-even-linked-list",
        category: "Linked Lists",
        difficulty: "Medium",
        description: "Group all odd-indexed nodes followed by all even-indexed nodes in O(1) space."
    },

    // ========================
    // 9. Stacks and Queues (16)
    // ========================
    {
        title: "Valid Parentheses",
        slug: "valid-parentheses",
        category: "Stacks and Queues",
        difficulty: "Easy",
        description: "Check whether brackets '()', '{}', and '[]' are properly opened and closed."
    },
    {
        title: "Implement Stack using Queues",
        slug: "implement-stack-using-queues",
        category: "Stacks and Queues",
        difficulty: "Easy",
        description: "Implement a LIFO stack supporting push, pop, top, and empty using queues."
    },
    {
        title: "Implement Queue using Stacks",
        slug: "implement-queue-using-stacks",
        category: "Stacks and Queues",
        difficulty: "Easy",
        description: "Implement a FIFO queue supporting push, pop, peek, and empty using two stacks."
    },
    {
        title: "Next Greater Element I",
        slug: "next-greater-element-i",
        category: "Stacks and Queues",
        difficulty: "Easy",
        description: "Find the next greater element to the right in nums2 for each item in nums1."
    },
    {
        title: "Baseball Game",
        slug: "baseball-game",
        category: "Stacks and Queues",
        difficulty: "Easy",
        description: "Track and sum game scores using a stack to process '+', 'D', and 'C' operations."
    },
    {
        title: "Backspace String Compare",
        slug: "backspace-string-compare",
        category: "Stacks and Queues",
        difficulty: "Easy",
        description: "Compare two strings after applying '#' backspace deletions."
    },
    {
        title: "Remove All Adjacent Duplicates In String",
        slug: "remove-all-adjacent-duplicates-in-string",
        category: "Stacks and Queues",
        difficulty: "Easy",
        description: "Repeatedly remove adjacent equal character pairs until none remain."
    },
    {
        title: "Number of Recent Calls",
        slug: "number-of-recent-calls",
        category: "Stacks and Queues",
        difficulty: "Easy",
        description: "Count requests received within the trailing 3000-millisecond window using a queue."
    },
    {
        title: "Make The String Great",
        slug: "make-the-string-great",
        category: "Stacks and Queues",
        difficulty: "Easy",
        description: "Remove adjacent pairs of matching lowercase and uppercase letters using a stack."
    },
    {
        title: "Crawler Log Folder",
        slug: "crawler-log-folder",
        category: "Stacks and Queues",
        difficulty: "Easy",
        description: "Track folder depth after executing '../', './', and directory navigation logs."
    },
    {
        title: "Min Stack",
        slug: "min-stack",
        category: "Stacks and Queues",
        difficulty: "Medium",
        description: "Design a stack that retrieves the minimum element in O(1) constant time."
    },
    {
        title: "Evaluate Reverse Polish Notation",
        slug: "evaluate-reverse-polish-notation",
        category: "Stacks and Queues",
        difficulty: "Medium",
        description: "Evaluate an arithmetic expression written in postfix (Reverse Polish) notation."
    },
    {
        title: "Daily Temperatures",
        slug: "daily-temperatures",
        category: "Stacks and Queues",
        difficulty: "Medium",
        description: "Compute days to wait for a warmer temperature using a monotonic stack."
    },
    {
        title: "Next Greater Element II",
        slug: "next-greater-element-ii",
        category: "Stacks and Queues",
        difficulty: "Medium",
        description: "Find the next greater element for every position in a circular integer array."
    },
    {
        title: "Simplify Path",
        slug: "simplify-path",
        category: "Stacks and Queues",
        difficulty: "Medium",
        description: "Convert an absolute Unix file path into its simplified canonical form."
    },
    {
        title: "Design Circular Queue",
        slug: "design-circular-queue",
        category: "Stacks and Queues",
        difficulty: "Medium",
        description: "Implement a fixed-capacity circular ring buffer queue with O(1) operations."
    },

    // ========================
    // 10. Trees (18)
    // ========================
    {
        title: "Binary Tree Inorder Traversal",
        slug: "binary-tree-inorder-traversal",
        category: "Trees",
        difficulty: "Easy",
        description: "Return the inorder (left, root, right) traversal of a binary tree's values."
    },
    {
        title: "Same Tree",
        slug: "same-tree",
        category: "Trees",
        difficulty: "Easy",
        description: "Check whether two binary trees are structurally identical with equal node values."
    },
    {
        title: "Symmetric Tree",
        slug: "symmetric-tree",
        category: "Trees",
        difficulty: "Easy",
        description: "Verify whether a binary tree is a mirror image of itself around its root."
    },
    {
        title: "Maximum Depth of Binary Tree",
        slug: "maximum-depth-of-binary-tree",
        category: "Trees",
        difficulty: "Easy",
        description: "Find the number of nodes along the longest path from root down to a leaf."
    },
    {
        title: "Convert Sorted Array to Binary Search Tree",
        slug: "convert-sorted-array-to-binary-search-tree",
        category: "Trees",
        difficulty: "Easy",
        description: "Build a height-balanced binary search tree from an ascending sorted array."
    },
    {
        title: "Balanced Binary Tree",
        slug: "balanced-binary-tree",
        category: "Trees",
        difficulty: "Easy",
        description: "Check if every node's left and right subtree heights differ by at most one."
    },
    {
        title: "Minimum Depth of Binary Tree",
        slug: "minimum-depth-of-binary-tree",
        category: "Trees",
        difficulty: "Easy",
        description: "Find the shortest root-to-leaf path length in a binary tree."
    },
    {
        title: "Path Sum",
        slug: "path-sum",
        category: "Trees",
        difficulty: "Easy",
        description: "Determine if the tree has a root-to-leaf path whose values sum to targetSum."
    },
    {
        title: "Binary Tree Preorder Traversal",
        slug: "binary-tree-preorder-traversal",
        category: "Trees",
        difficulty: "Easy",
        description: "Return the preorder (root, left, right) traversal of a binary tree."
    },
    {
        title: "Binary Tree Postorder Traversal",
        slug: "binary-tree-postorder-traversal",
        category: "Trees",
        difficulty: "Easy",
        description: "Return the postorder (left, right, root) traversal of a binary tree."
    },
    {
        title: "Invert Binary Tree",
        slug: "invert-binary-tree",
        category: "Trees",
        difficulty: "Easy",
        description: "Swap the left and right children of every node in a binary tree."
    },
    {
        title: "Diameter of Binary Tree",
        slug: "diameter-of-binary-tree",
        category: "Trees",
        difficulty: "Easy",
        description: "Compute the length (in edges) of the longest path between any two tree nodes."
    },
    {
        title: "Subtree of Another Tree",
        slug: "subtree-of-another-tree",
        category: "Trees",
        difficulty: "Easy",
        description: "Check whether subRoot matches any subtree of root in structure and values."
    },
    {
        title: "Merge Two Binary Trees",
        slug: "merge-two-binary-trees",
        category: "Trees",
        difficulty: "Easy",
        description: "Overlay two binary trees by summing overlapping node values."
    },
    {
        title: "Binary Tree Level Order Traversal",
        slug: "binary-tree-level-order-traversal",
        category: "Trees",
        difficulty: "Medium",
        description: "Traverse a binary tree breadth-first and group node values level by level."
    },
    {
        title: "Validate Binary Search Tree",
        slug: "validate-binary-search-tree",
        category: "Trees",
        difficulty: "Medium",
        description: "Verify whether a binary tree satisfies valid BST ordering constraints at every node."
    },
    {
        title: "Lowest Common Ancestor of a Binary Search Tree",
        slug: "lowest-common-ancestor-of-a-binary-search-tree",
        category: "Trees",
        difficulty: "Medium",
        description: "Find the lowest common ancestor node of two given nodes in a BST."
    },
    {
        title: "Kth Smallest Element in a BST",
        slug: "kth-smallest-element-in-a-bst",
        category: "Trees",
        difficulty: "Medium",
        description: "Return the kth smallest value in a binary search tree using inorder traversal."
    },

    // ========================
    // 11. Sliding Window (12)
    // ========================
    {
        title: "Maximum Average Subarray I",
        slug: "maximum-average-subarray-i",
        category: "Sliding Window",
        difficulty: "Easy",
        description: "Find the contiguous subarray of fixed length k that has the maximum average."
    },
    {
        title: "Longest Harmonious Subsequence",
        slug: "longest-harmonious-subsequence",
        category: "Sliding Window",
        difficulty: "Easy",
        description: "Find the longest subsequence whose max and min values differ by exactly 1."
    },
    {
        title: "Minimum Difference Between Highest and Lowest of K Scores",
        slug: "minimum-difference-between-highest-and-lowest-of-k-scores",
        category: "Sliding Window",
        difficulty: "Easy",
        description: "Pick k student scores to minimize the difference between the highest and lowest."
    },
    {
        title: "Defuse the Bomb",
        slug: "defuse-the-bomb",
        category: "Sliding Window",
        difficulty: "Easy",
        description: "Replace each circular array element with the sum of the next or previous k elements."
    },
    {
        title: "Substrings of Size Three with Distinct Characters",
        slug: "substrings-of-size-three-with-distinct-characters",
        category: "Sliding Window",
        difficulty: "Easy",
        description: "Count length-3 substrings containing three pairwise distinct characters."
    },
    {
        title: "Minimum Recolors to Get K Consecutive Black Blocks",
        slug: "minimum-recolors-to-get-k-consecutive-black-blocks",
        category: "Sliding Window",
        difficulty: "Easy",
        description: "Find the minimum white-to-black recolors needed to obtain k consecutive 'B's."
    },
    {
        title: "Longest Substring Without Repeating Characters",
        slug: "longest-substring-without-repeating-characters",
        category: "Sliding Window",
        difficulty: "Medium",
        description: "Find the length of the longest substring with all unique characters."
    },
    {
        title: "Minimum Size Subarray Sum",
        slug: "minimum-size-subarray-sum",
        category: "Sliding Window",
        difficulty: "Medium",
        description: "Find the minimal length of a contiguous subarray with sum at least target."
    },
    {
        title: "Fruit Into Baskets",
        slug: "fruit-into-baskets",
        category: "Sliding Window",
        difficulty: "Medium",
        description: "Find the longest contiguous subarray containing at most two distinct fruit types."
    },
    {
        title: "Max Consecutive Ones III",
        slug: "max-consecutive-ones-iii",
        category: "Sliding Window",
        difficulty: "Medium",
        description: "Find the longest subarray of 1s obtainable by flipping at most k zeroes."
    },
    {
        title: "Longest Repeating Character Replacement",
        slug: "longest-repeating-character-replacement",
        category: "Sliding Window",
        difficulty: "Medium",
        description: "Find the longest uniform-letter substring possible with at most k character replacements."
    },
    {
        title: "Permutation in String",
        slug: "permutation-in-string",
        category: "Sliding Window",
        difficulty: "Medium",
        description: "Check whether s2 contains a contiguous substring that is a permutation of s1."
    },

    // ========================
    // 12. Basic Dynamic Programming (17)
    // ========================
    {
        title: "Climbing Stairs",
        slug: "climbing-stairs",
        category: "Basic Dynamic Programming",
        difficulty: "Easy",
        description: "Count distinct ways to climb n stairs taking 1 or 2 steps at a time."
    },
    {
        title: "Min Cost Climbing Stairs",
        slug: "min-cost-climbing-stairs",
        category: "Basic Dynamic Programming",
        difficulty: "Easy",
        description: "Find the minimum total step cost to reach the top of the staircase."
    },
    {
        title: "N-th Tribonacci Number",
        slug: "n-th-tribonacci-number",
        category: "Basic Dynamic Programming",
        difficulty: "Easy",
        description: "Compute the nth Tribonacci number where each term is the sum of the previous three."
    },
    {
        title: "Counting Bits",
        slug: "counting-bits",
        category: "Basic Dynamic Programming",
        difficulty: "Easy",
        description: "Compute the number of 1 bits for every integer from 0 to n using DP."
    },
    {
        title: "Divisor Game",
        slug: "divisor-game",
        category: "Basic Dynamic Programming",
        difficulty: "Easy",
        description: "Determine if the first player wins the divisor subtraction game with optimal play."
    },
    {
        title: "Get Maximum in Generated Array",
        slug: "get-maximum-in-generated-array",
        category: "Basic Dynamic Programming",
        difficulty: "Easy",
        description: "Build the array using recurrence rules for even/odd indices and return its maximum."
    },
    {
        title: "House Robber",
        slug: "house-robber",
        category: "Basic Dynamic Programming",
        difficulty: "Medium",
        description: "Maximize loot along a street without robbing two adjacent houses."
    },
    {
        title: "House Robber II",
        slug: "house-robber-ii",
        category: "Basic Dynamic Programming",
        difficulty: "Medium",
        description: "Maximize loot when houses are arranged in a circle so first and last are adjacent."
    },
    {
        title: "Coin Change",
        slug: "coin-change",
        category: "Basic Dynamic Programming",
        difficulty: "Medium",
        description: "Find the fewest coins needed to make up a given target amount."
    },
    {
        title: "Longest Increasing Subsequence",
        slug: "longest-increasing-subsequence",
        category: "Basic Dynamic Programming",
        difficulty: "Medium",
        description: "Compute the length of the longest strictly increasing subsequence in an array."
    },
    {
        title: "Unique Paths",
        slug: "unique-paths",
        category: "Basic Dynamic Programming",
        difficulty: "Medium",
        description: "Count distinct grid paths from top-left to bottom-right moving only right or down."
    },
    {
        title: "Minimum Path Sum",
        slug: "minimum-path-sum",
        category: "Basic Dynamic Programming",
        difficulty: "Medium",
        description: "Find a path from top-left to bottom-right minimizing the sum of grid cell values."
    },
    {
        title: "Jump Game",
        slug: "jump-game",
        category: "Basic Dynamic Programming",
        difficulty: "Medium",
        description: "Determine whether you can reach the last index given maximum jump lengths."
    },
    {
        title: "Decode Ways",
        slug: "decode-ways",
        category: "Basic Dynamic Programming",
        difficulty: "Medium",
        description: "Count total ways to decode a digit string into letters A-Z (1-26)."
    },
    {
        title: "Word Break",
        slug: "word-break",
        category: "Basic Dynamic Programming",
        difficulty: "Medium",
        description: "Check whether a string can be segmented into a sequence of dictionary words."
    },
    {
        title: "Partition Equal Subset Sum",
        slug: "partition-equal-subset-sum",
        category: "Basic Dynamic Programming",
        difficulty: "Medium",
        description: "Determine if an array can be partitioned into two subsets with equal sums."
    },
    {
        title: "Longest Common Subsequence",
        slug: "longest-common-subsequence",
        category: "Basic Dynamic Programming",
        difficulty: "Medium",
        description: "Find the length of the longest subsequence shared by two input strings."
    }
];

export const DSA_PROBLEMS = rawProblems.map((problem, index) => ({
    ...problem,
    leetcodeUrl: `https://leetcode.com/problems/${problem.slug}/`,
    order: index + 1
}));

export default DSA_PROBLEMS;

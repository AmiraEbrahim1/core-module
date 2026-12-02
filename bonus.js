// LeetCode 1539. Kth Missing Positive Number
// https://leetcode.com/problems/kth-missing-positive-number/
// Binary search: missing numbers before arr[i] = arr[i] - (i + 1)
// Time: O(log n), Space: O(1)

/**
 * @param {number[]} arr
 * @param {number} k
 * @return {number}
 */
var findKthPositive = function (arr, k) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    const missing = arr[mid] - (mid + 1);
    if (missing < k) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  // left = count of array numbers that come before the kth missing number
  return left + k;
};

// Quick check
console.log(findKthPositive([2, 3, 4, 7, 11], 5)); // 9
console.log(findKthPositive([1, 2, 3, 4], 2)); // 6

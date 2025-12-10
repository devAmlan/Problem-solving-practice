// 	Largest Element in an Array

// complexity O(N)

// SOLUTION 1

// function findLargestElement(arr) {
//   let max = -Infinity;
//   for (let num of arr) {
//     if (num > max) {
//       max = num;
//     }
//   }
//   return max;
// }

// console.log(findLargestElement([1, 4, 5, 6, 2, 4, 2]));

// SOLUTION 2

// function findLargestElement(arr) {
//   let max = arr[0];

//   for (let i = 1; i < arr.length; i++) {
//     if (arr[i] > max) {
//       max = arr[i];
//     }
//   }

//   return max;
// }

// console.log(findLargestElement([1, 4, 5, 6, 2, 4, 2]));

// smallest number in the array

// function findSmallestElement(arr) {
//   let min = Infinity;
//   for (let ele of arr) {
//     if (ele < min) {
//       min = ele;
//     }
//   }

//   return min;
// }

// console.log(findSmallestElement([1, 4, 5, 6, 2, 4, 2]));

// Second Largest in the array

// function findSecondLargestElement(arr) {
//   let max = arr[0];
// }

//check if the array is sorted or not

// brute force method

// function isSorted(arr) {
//   for (let i = 0; i < arr.length; i++) {
//     for (let j = i + 1; j < arr.length; j++) {
//       if (arr[j] < arr[i]) return false;
//     }
//   }

//   return true;
// }

// console.log(isSorted([1, 4, 5, 2, 4]));
// console.log(isSorted([1, 2, 3, 4]));

// function isSorted(arr) {
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] > arr[i + 1]) return false;
//   }
//   return true;
// }

// console.log(isSorted([1, 2, 5, 5, 6]));

// function isSorted(arr, index = 0) {
//   if (index === arr.length - 1) return true; // base case

//   if (arr[index] > arr[index + 1]) return false;
//   return isSorted(arr, index + 1);
// }

// console.log(isSorted([1, 2, 5, 5, 6]));

// REMOVE DUPLICATE FROM A SORTED ARRAY

// function removeDuplicate(arr) {
//   let result = [];
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] !== arr[i + 1]) {
//       result.push(arr[i]);
//     }
//   }

//   return result;
// }

// console.log(removeDuplicate([1, 2, 2, 4, 4, 5, 5, 5, 6]));

// 2 POINTER PATTERN

// Reverse an array using two pointers

// function reverseArray(arr) {
//   let i = 0;
//   let j = arr.length - 1;

//   while (i < j) {
//     [arr[i], arr[j]] = [arr[j], arr[i]];
//     i++;
//     j--;
//   }
//   return arr;
// }

// Find missing number in an array

// function findMissingNumber(arr) {
//   let n = arr.length + 1;

//   for (let i = 1; i <= n; i++) {
//     let found = false;
//     for (let j = 0; j < arr.length; j++) {
//       if (arr[j] === i) {
//         found = true;
//         break;
//       }
//     }
//     if (!found) return i;
//   }
// }

// console.log(findMissingNumber([1, 3, 4, 6]));

// optimised

// function findMissingNumber(arr) {
//   let map = new Map();

//   for (let num of arr) {
//     map.set(num, true);
//   }

//   for (let i = 1; i <= arr.length + 1; i++) {
//     if (!map.has(i)) return i;
//   }
// }

// console.log(findMissingNumber([1, 2, 4, 5]));

// [1,2,4,5] -> n sum - sum of element in array

// function findMissingNumber(arr) {
//   let n = arr.length + 1;
//   let total = (n * (n + 1)) / 2;

//   let sum = 0;
//   for (let element of arr) {
//     sum += element;
//   }

//   return total - sum;
// }

// console.log(findMissingNumber([1, 2, 4, 5]));

// figure out if the array don't have any missing number what you will return

// 2 sum bruteforce
// function twoSumBruteForce(arr, target) {
//   for (let i = 0; i < arr.length; i++) {
//     for (let j = 1; j < arr.length; j++) {
//       if (arr[i] + arr[j] === target) {
//         return [i, j];
//       }
//     }
//   }
//   return [];
// }

// console.log(twoSumBruteForce([2, 7, 11, 15], 9));

// 2 sum using hash map

// create a map , add elements {element:true} , needed = target - element if(needed exist) => return

// function twoSum(arr, target) {
//   const map = new Map();

//   for (let i = 0; i < arr.length; i++) {
//     const needed = target - arr[i];
//     if (map.has(needed)) {
//       return [arr.get];
//     }
//     map.set(arr[i], i);
//   }
// }

// 2 sum using recursion

// function twoSum(arr, target, i = 0, j = 1) {
//   if (i === arr.length - 1) return;
//   if (arr[i] + arr[j] === target) {
//     return [i, j];
//   }
//   return twoSum(arr, target, i, j);
// }

function majorityElement(arr) {
  for (let i = 0; i < arr.length; i++) {
    let count = 0;
    for (let j = 0; j < arr.length; j++) {
      if (arr[j] === arr[i]) {
        count++;
      }
    }
    if (count > arr.length / 2) {
      return arr[i];
    }
  }
  return -1;
}

console.log(majorityElement([7, 0, 0, 1, 7, 7, 2, 7, 7]));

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

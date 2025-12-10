// Largest Element in an Array

// brute force approach

// function findLargestElement(arr) {
//   const sortedArray = arr.sort((a, b) => a - b);
//   return sortedArray[sortedArray.length - 1];
// }

// console.log(findLargestElement([1, 6, 7, 3, 7]));

// optimised

// function findLargestElement(arr) {
//   let max = -Infinity;
//   for (element of arr) {
//     if (element > max) {
//       max = element;
//     }
//   }

//   return max;
// }

// console.log(findLargestElement([1, 6, 7, 3, 7]));

// using recursion

// function findLargestElement(arr, index = 0, max = -Infinity) {
//   if (index === arr.length - 1) return max;

//   if (arr[index] > max) max = arr[index];

//   return findLargestElement(arr, index + 1, max);
// }

// console.log(findLargestElement([1, 6, 7, 3, 7]));

// find second largest element in array

// function findSecondLargest(arr) {
//   let max = -Infinity;
//   let secondMax = -Infinity;

//   for (element of arr) {
//     if (element > max) {
//       secondMax = max;
//       max = element;
//     } else if (element > secondMax && element < max) {
//       secondMax = element;
//     }
//   }

//   return secondMax === -Infinity ? null : secondMax; // to handle no element case
// }

// console.log(findSecondLargest([1, 6, 7, 3, 7]));

// check if the array is sorted or not

// brute force

// function isSorted(arr) {
//   for (let i = 0; i < arr.length - 1; i++) {
//     for (let j = i + 1; j < arr.length - 1; j++) {
//       if (arr[j] < arr[i]) return false;
//     }
//   }

//   return true;
// }

// optimised

// function isSorted(arr) {
//   for (let i = 0; i < arr.length - 1; i++) {
//     if (arr[i + 1] < arr[i]) return false;
//   }

//   return true;
// }

// console.log(isSorted([1, 2, 3, 4, 5]));
// console.log(isSorted([1, 6, 7, 3, 7]));

// Remove duplicates from Sorted array

// function removeDuplicate(arr) {
//   let i = 0;
//   for (let j = 1; j < arr.length - 1; j++) {
//     if (arr[j] !== arr[i]) {
//       i++;
//       arr[i] = arr[j];
//     }
//   }
//   return {
//     count: i + 1,
//   };
// }

// console.log(removeDuplicate([1, 2, 2, 2, 3, 3, 4, 4, 5]));

// // Move Zeros to end -> 2 pointer
// // [3,0,0,5,0,3,2]

// function moveZeroToEnd(arr) {
//   let i = 0;
//   for (let j = 0; j < arr.length - 1; j++) {
//     // move the i when you found non zero and then swap. The trick is to move non zero to left

//     if (arr[j] !== 0) {
//       [arr[i], arr[j]] = [arr[j], arr[i]];
//       i++;
//     }
//   }
// }

// [1, 2, 2, 2, 3, 3, 4, 4, 5]
// [1,2,3,4,5]

// Remove duplicates from Sorted array

// Largest Element in an Array

// brute force - sort once then return the last index element
// function getLargestElement(arr) {
//   const sorted = arr.sort((a, b) => a - b);

//   return sorted[arr.length - 1];
// }

// console.log(getLargestElement([1, 2, 3, 4, 5]));

// function getLargestElement(arr) {
//   let max = -Infinity;

//   for (ele of arr) {
//     if (ele > max) {
//       max = ele;
//     }
//   }

//   return max;
// }

// console.log(getLargestElement([1, 5, 3, 6, 4, 5]));

// Second Largest Element in an Array without sorting

// function findSecondLargest(arr) {
//   let max = -Infinity;
//   let secondMax = -Infinity;
//   for (element of arr) {
//     if (element > max) {
//       secondMax = max;
//       max = element;
//     } else if (element > secondMax && element < max) {
//       secondMax = element;
//     }
//   }
//   return secondMax === -Infinity ? null : secondMax;
// }

// console.log(findSecondLargest([1, 5, 3, 6, 4, 5]));

// Left Rotate an Array by One Place
// brute force
// store 1st index element and assign to element to the last index after moving the array to left using loop

// function rotateArray(arr) {
//   let temp = arr[0];
//   for (let i = 0; i < arr.length - 1; i++) {
//     arr[i] = arr[i + 1];
//   }
//   arr[arr.length - 1] = temp;

//   return arr;
// }

// console.log(rotateArray([1, 5, 3, 6, 4, 5]));

// function rotateArray(arr) {
//   arr.push(arr.shift());
//   return arr;
// }

// console.log(rotateArray([1, 5, 3, 6, 4, 5]));

// 	Left rotate an array by D places

// function leftRotateArray(arr, place) {
//   const rightArray = arr.slice(0, place);
//   const leftArray = arr.slice(place);
//   return [...leftArray, ...rightArray];
// }

// console.log(leftRotateArray([1, 5, 3, 6, 4, 5], 3));

// Remove duplicates from Sorted array

// brute force method
// [1,1,3,3,4,4,4,5]
// function removeDuplicate(arr) {
//   let result = [];
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] !== arr[i + 1]) {
//       result.push(arr[i]);
//     }
//   }

//   return result;
// }

// console.log(removeDuplicate([1, 1, 3, 3, 4, 4, 4, 5]));

// [1,2,4,5,6,7,8] | 4
// [2,4,5,6,7,8,1]
// [4,5,6,7,8,1,2]
// [5,6,7,8,1,2,4]
// [6,7,8,1,2,4,5]

// left rotate an array till k position
// function leftRotateArray(arr, k) {
//   const left = arr.slice(0, k);
//   const right = arr.slice(k);
//   return [...right, ...left];
// }

// console.log(leftRotateArray([1, 2, 4, 5, 6, 7, 8], 4));

// function moveZeroToEnd(arr) {
//   let i = 0;
//   for (let j = 0; j < arr.length; j++) {
//     if (arr[j] !== 0) {
//       [arr[j], arr[i]] = [arr[i], arr[j]];
//       i++;
//     }
//   }
//   return arr;
// }

// console.log(moveZeroToEnd([1, 0, 4, 0, 6, 7, 8, 0, 10, 0]));

// linear search

// function getTargetElement(arr, target) {
//   for (let index = 0; index < arr.length; index++) {
//     if (arr[index] === target) {
//       return index;
//     }
//   }
//   return -1;
// }

// console.log(getTargetElement([1, 3, 4, 5, 2, 8], 5));

// type 2 using for of

// function getTargetElement(arr, target) {
//   let index = 0;
//   for (let element of arr) {
//     if (element === target) index;
//     index++;
//   }
//   return index;
// }

// console.log(getTargetElement([1, 3, 4, 5, 2, 8], 5));

// use of indexOf()

// function getTargetElement(arr, target) {
//   return arr.indexOf(target);
// }
// console.log(getTargetElement([1, 3, 4, 5, 2, 8], 5));

// using recursion

// function getTargetElement(arr, target, index = 0) {
//   if (index === arr.length) return -1; // base
//   if (arr[index] === target) {
//     return index;
//   }
//   return getTargetElement(arr, target, index + 1);
// }

// console.log(getTargetElement([1, 3, 4, 5, 2, 8], 5));

// Linear Search

// brute force O(N)

// function searchItem(arr, target) {
//   for (let i = 0; i < arr.length - 1; i++) {
//     if (arr[i] === target) return i;
//   }
//   return -1;
// }

// console.log(searchItem([1, 3, 4, 5, 6, 7, 9], 7));

// using recursion
// function searchItem(arr, target, index = 0) {
//   if (index === arr.length) return -1;
//   if (arr[index] === target) return index;
//   return searchItem(arr, target, index + 1);
// }

// console.log(searchItem([1, 3, 4, 5, 6, 7, 9], 7));

// Left rotate an array by k places

// function leftRotateArray(arr) {
//   arr.push(arr.shift());
//   return arr;
// }

// function leftRotateArray(arr, k) {
//   const leftArray = arr.slice(0, k);
//   const rightArray = arr.slice(k, arr.length);
//   return [...rightArray, ...leftArray];
// }

// console.log(leftRotateArray([1, 3, 4, 5, 6, 7, 9], 3));

// function leftRotateArray(arr, k) {
//   // rotate 1st array , rotate 2nd array and now rotate the whole array
//   for (let i = 0; i < arr.length; i++) {}
// }

// Remove duplicates from Sorted array

// function removeDuplicate(arr) {
//   const result = [];
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] !== arr[i + 1]) {
//       result.push(arr[i]);
//     }
//   }
//   return result;
// }

// function removeDuplicate(arr) {
//   let i = 0;
//   for (let j = 1; j < arr.length - 1; j++) {
//     if (arr[j] !== arr[i]) {
//       i++;
//       arr[i] = arr[j];
//     }
//   }
//   return arr;
// }

// console.log(removeDuplicate([1, 3, 3, 4, 4, 5, 5, 6, 7, 9]));

// Largest Element in an Array

// function largestElementArray(arr) {
//   let max = -Infinity;
//   for (let element of arr) {
//     if (element > max) {
//       max = element;
//     }
//   }
//   return max;
// }

// console.log(largestElementArray([1, 4, 3, 2, 5, 8, 2, 3]));

// function largestElementArray(arr, start = 0, end = arr.length) {
//   let max = -Infinity;
//   if (start) return largestElementArray(arr, start + 1, end - 1);
// }

// console.log(largestElementArray([1, 4, 3, 2, 5, 8, 2, 3]));

// Second Largest Element in an Array without sorting
// function secondLargestElementArray(arr) {
//   let max = -Infinity;
//   let secondMax = -Infinity;

//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] > max) {
//       secondMax = max;
//       max = arr[i];
//     } else if (arr[i] > secondMax && arr[i] < max) {
//       secondMax = arr[i];
//     }
//   }

//   return secondMax;
// }

console.log(secondLargestElementArray([1, 4, 3, 2, 5, 8, 2, 3]));

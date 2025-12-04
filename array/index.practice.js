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

function findSecondLargest(arr) {
  let max = -Infinity;
  let secondMax = -Infinity;

  for (element of arr) {
    if (element > max) {
      secondMax = max;
      max = element;
    } else if (element > secondMax && element < max) {
      secondMax = element;
    }
  }

  return secondMax === -Infinity ? null : secondMax; // to handle no element case
}

console.log(findSecondLargest([1, 6, 7, 3, 7]));

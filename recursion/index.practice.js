// factorial of n using recursion
// function factorialFunction(num) {
//   if (num === 1) return 1;

//   return num * factorialFunction(num - 1);
// }

// console.log(factorialFunction(5));

// 	Sum of first N numbers

// function sumOfFirstN(num) {
//   if (num === 0) return 0;
//   return num + sumOfFirstN(num - 1);
// }

// console.log(sumOfFirstN(5));

// reverse and array using recursion

// function reverseArray(arr, start = 0, end = arr.length - 1) {
//   if (start >= end) return arr;

//   [arr[start], arr[end]] = [arr[end], arr[start]]; // swap
//   return reverseArray(arr, start + 1, end - 1);
// }

// console.log(reverseArray([1, 2, 3, 4]));

// Check if a string is palindrome or not

function checkPalidrome(str, start = 0, end = str.length - 1) {
  if (start >= end) return true;
  if (str[start] !== str[end]) return false;
  return checkPalidrome(str, start + 1, end - 1);
}

console.log(checkPalidrome("bob"));

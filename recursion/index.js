// print name n times with recursion

// function printName(num, str) {
//   if (num === 0) return; // base case

//   console.log(str); // before
//   printName(num - 1, str); // call
// }

// printName(5, "amlan");

// print n to 1 using recursion

// function printNtoOne(num) {
//   if (num === 0) return;
//   console.log(num);
//   printNtoOne(num - 1);
// }

// printNtoOne(5);

// print 1 to n using recursion

// solution 1

// function printOnetoN(num) {
//   if (num === 0) return;

//   printOnetoN(num - 1);
//   console.log(num);
// }

// printOnetoN(5);

// solution 2

// function printOnetoN(num, index = 1) {
//   if (num === 0) return;

//   console.log(index);
//   printOnetoN(num - 1, index + 1);
// }

// printOnetoN(5);

// sum of 1st N numbers -> logic n + sum(n-1)

// function sumFirstNnumbers(num) {
//   if (num === 0) return 0;
//   return num + sumFirstNnumbers(num - 1);
// }
// console.log(sumFirstNnumbers(5));

// reverse and array using recursion

// function reverseArray(arr, start = 0, end = arr.length - 1) {
//   if (start >= end) return arr; // base case

//   //    [a,b] = [b,a] swap

//   [arr[start], arr[end]] = [arr[end], arr[start]];

//   return reverseArray(arr, start + 1, end - 1);
// }

// console.log(reverseArray([1, 3, 4, 5, 6]));

// check if a string is palindrome or not using recursion
// pop -> pop

// function isPalindrome(str, start = 0, end = str.length - 1) {
//   if (start >= end) return true;
//   if (str[start] !== str[end]) return false;
//   return isPalindrome(str, start + 1, end - 1);
// }

// console.log(isPalindrome("pop"));

// reverse a string using recursion

// const reverseString = (
//   str,
//   start = 0,
//   end = str.length - 1,
//   arr = Array.from(str)
// ) => {
//   if (start >= end) return arr.join("");
//   [arr[start], arr[end]] = [arr[end], arr[start]];

//   return reverseString(str, start + 1, end - 1, arr);
// };

// console.log(reverseString("amlan"));

// questions medium

// Check if Two Strings Are Anagram
// Example
// Input: "listen", "silent"
// Output: true

// const checkAnagram = (strOne, strTwo) => {
//   if (strOne.length !== strTwo.length) return false;

//   const map = new Map();
//   for (let char of strOne) {
//     map.set(char, (map.get(char) || 0) + 1);
//   }

//   for (let char of strTwo) {
//     if (!map.has(char)) return false;
//     map.set(char, map.get(char) - 1);
//     if (map.get(char) === 0) map.delete(char);
//   }

//   return map.size === 0;
// };

// console.log(checkAnagram("listen", "silent"));

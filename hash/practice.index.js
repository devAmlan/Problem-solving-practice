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

// count frequency of array elements

// using object

// function countFrequency(arr) {
//   const obj = {};
//   for (element of arr) {
//     if (!obj[element]) {
//       obj[element] = 1;
//     } else {
//       obj[element]++;
//     }
//   }

//   return obj;
// }

// console.log(countFrequency([1, 3, 4, 5, 2, 4, 4]));

// using map

// function countFrequency(arr) {
//   const map = new Map();
//   for (element of arr) {
//     map.set(element, (map.get(element) || 0) + 1);
//   }

//   return map;
// }

// console.log(countFrequency([1, 3, 4, 5, 2, 4, 4]));

// find highest and lowest frequency element

function findHighestAndLowestFreq(arr) {
  let highestFreq = -Infinity;
  let lowestFreq = Infinity;
  let highestFreqEle = [];
  let lowestFreqEle = [];

  const map = new Map();

  for (let element of arr) {
    map.set(element, (map.get(element) || 0) + 1);
  }

  for (let [key, value] of map) {
    if (value > highestFreq) {
      highestFreq = value;
      highestFreqEle = [key];
    } else if (value === highestFreq) {
      highestFreqEle.push(key);
    }

    if (value < lowestFreq) {
      lowestFreq = value;
      lowestFreqEle = [key];
    } else if (value === lowestFreq) {
      lowestFreqEle.push(key);
    }
  }

  return {
    highestFreq,
    lowestFreq,
    highestFreqEle,
    lowestFreqEle,
  };
}

console.log(findHighestAndLowestFreq([1, 1, 1, 1, 2, 3, 4, 5, 2, 3, 4]));

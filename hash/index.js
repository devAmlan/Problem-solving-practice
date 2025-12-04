// find frequency of each element in an array
// [1,3,4,2,1,5] = {1:2,3:1,4:1,5:1}

// using object

// const findFrequency = (arr) => {
//   const freq = {};
//   // can use for of for loop
//   for (let i = 0; i < arr.length; i++) {
//     if (freq[arr[i]] === undefined) {
//       freq[arr[i]] = 1;
//     } else {
//       freq[arr[i]]++;
//     }
//   }

//   return freq;
// };

// console.log(findFrequency([1, 3, 4, 2, 1, 5]));

// using object but a shortcut

// const findFrequency = (arr) => {
//   const freq = {};

//   for (let num of arr) {
//     freq[num] = (freq[num] || 0) + 1;
//   }

//   return freq;
// };

// console.log(findFrequency([1, 3, 4, 2, 1, 5]));

// find frequency using map

// const findFrequencyWithMap = (arr) => {
//   const map = new Map();

//   for (let item of arr) {
//     if (map.has(item)) {
//       map.set(item, map.get(item) + 1);
//       // increment
//     } else {
//       map.set(item, 1);
//       // add 1 as frequency
//     }
//   }

//   return map;
// };

// console.log(findFrequencyWithMap([1, 3, 4, 2, 1, 5]));

// Find the highest/lowest frequency element

// const findHighestLowestFreq = (arr) => {
//   const map = new Map();
//   // find frequency first, use map for this

//   let maxFreq = -Infinity;
//   let minFreq = Infinity;
//   let maxEles = [];
//   let minEles = [];

//   for (let item of arr) {
//     map.set(item, (map.get(item) || 0) + 1);
//   }

//   for (let [key, value] of map) {
//     if (value > maxFreq) {
//       maxFreq = value;
//       maxEles = [key];
//     } else if (value === maxFreq) {
//       maxEles.push(key);
//     }

//     if (value < minFreq) {
//       minFreq = value;
//       minEles = [key];
//     } else if (value === minFreq) {
//       minEles.push(key);
//     }
//   }

//   return { maxFreq, minFreq, maxEles, minEles };
// };

// console.log(findHighestLowestFreq([1, 3, 3, 2, 4, 5]));

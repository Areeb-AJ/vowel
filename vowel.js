function checkVowels(str) {
  let vowels = "aeiouAEIOU"; // all vowels
  let found = [];

  for (let char of str) {
    if (vowels.includes(char)) {
      found.push(char);
    }
  }

  return found.length > 0 ? found : "No vowels found";
}

console.log(checkVowels("Hello")); // ["e", "o"]
console.log(checkVowels("sky"));   // "No vowels found"

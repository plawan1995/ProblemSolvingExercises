function isPalindrome(word) {
    return word === word.split("").reverse().join("");
};
let result1 = isPalindrome("madam");
let result2 = isPalindrome("hello");
console.log(result1);
console.log(result2);


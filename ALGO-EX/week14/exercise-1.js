function isEvenNumber(number) {
    if (number % 2 === 0) {
        return true;
    } else {
        return false;
    }
    return isEvenNumber(number);
};
let result1 = isEvenNumber(4);
let result2 = isEvenNumber(7);
console.log(result1);
console.log(result2);

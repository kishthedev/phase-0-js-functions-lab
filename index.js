function calculateTax(amount) {
    return (10 * amount) / 100
}

function convertToUpperCase(text) {
    return text.toUpperCase()
}

function findMaximum(num1, num2) {
    if(num1 > num2) {
        return num1
    }else {
        return num2
    }
}

function isPalindrome(word) {
    const reversedWord = word.split('').toReversed().join('')
    if(word === reversedWord) {
        return true
    }else {
        return false
    }
}

function calculateDiscountedPrice(originalPrice, discountPercentage) {
    let discountAmount = discountPercentage * originalPrice / 100
    return originalPrice - discountAmount
}



// This is required for the test to function properly  
module.exports = { calculateTax, convertToUpperCase, findMaximum, isPalindrome, calculateDiscountedPrice };
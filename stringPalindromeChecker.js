//string is palindrome or not
const str = "aba"
const str2 = "soham"

function palindromeStringChecker(strToCheck) {
    let s = strToCheck.split("").reverse().join("")
    return s === strToCheck ? true : false
}

const result = palindromeStringChecker(str)
const result2 = palindromeStringChecker(str2)

result === true ? console.log(`The string ${str} is palindrome`) : console.log(`The string ${str} is not palindrome`)
result2 === true ? console.log(`The string ${str2} is palindrome`) : console.log(`The string ${str2} is not palindrome`)
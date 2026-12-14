const min = 123257;
const max = 647015;

const areAdjacentsAreEqual = (string) => {
  for (let i = 0; i < string.length - 1; i++) {
    if (string[i] === string[i + 1]) return true;
  }
  return false;
};

const areDigitsAreDouble = (str) => {
  const repeatingDigits = [];
  for (let i = 0; i < str.length; i++) {
    repeatingDigits.push(
      str[i] === str[i - 1] &&
        str[i] !== str[i - 2] &&
        str[i] !== str[i + 1] &&
        str[i] !== str[i + 2],
    );
  }
  return repeatingDigits.some((x) => x);
};

const isPasswordValid = (string) => {
  if (string.length !== 6) return false;
  for (let j = 0; j < string.length - 1; j++) {
    if (Number(string[j]) > Number(string[j + 1])) return false;
  }
  return true;
};

const countValidPasswords = (min, max) => {
  let count = 0;
  for (let i = min; i < max; i++) {
    const str = String(i);
    if (isPasswordValid(str) && areDigitsAreDouble(str)) {
      count++;
    }
  }
  return count;
};

console.log(countValidPasswords(min, max));

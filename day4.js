const min = 123257;
const max = 647015;

const hasAdjacentsAreEqual = (string) => {
  for (let i = 0; i < string.length - 1; i++) {
    if (string[i] === string[i + 1]) return true;
  }
  return false;
};

const hasExactDoubleDigits = (password) => {
  for (let i = 0; i < password.length - 1; i++) {
    const isPair = password[i] === password[i + 1];
    const isDifferentBefore = password[i] !== password[i - 1];
    const isDifferentAfter = password[i] !== password[i + 2];

    if (isPair && isDifferentBefore && isDifferentAfter) {
      return true;
    }
  }
  return false;
};

const isNonDecreasing = (password) => {
  if (password.length !== 6) return false;
  for (let j = 0; j < password.length - 1; j++) {
    if (Number(password[j]) > Number(password[j + 1])) return false;
  }
  return true;
};

const countValidPasswords = (min, max) => {
  let count = 0;
  for (let i = min; i < max; i++) {
    const password = String(i);
    if (isNonDecreasing(password) && hasExactDoubleDigits(password)) {
      count++;
    }
  }
  return count;
};

console.log(countValidPasswords(min, max));

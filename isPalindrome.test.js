const { isPalindrome } = require('./isPalindrome');

test('detects simple palindrome', () => {
  expect(isPalindrome('radar')).toBe(true);
});

test('detects non-palindrome', () => {
  expect(isPalindrome('apple')).toBe(false);
});

test('is case-insensitive', () => {
  expect(isPalindrome('Radar')).toBe(true);
});

test('ignores spaces', () => {
  expect(isPalindrome('taco cat')).toBe(true);
});

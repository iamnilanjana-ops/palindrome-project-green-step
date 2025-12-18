function isPalindrome(word) {
  const cleaned = word.toLowerCase().replace(/\s+/g, '');
  return cleaned === cleaned.split('').reverse().join('');
}

module.exports = { isPalindrome };

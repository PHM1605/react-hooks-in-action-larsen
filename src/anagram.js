// source: a string
export function getAnagrams(source) {
  if (source.length < 2) {
    return [...source];
  }
  const anagrams = [];
  const letters = [...source] // e.g. [c,a,l,l]
  letters.forEach((letter, i) => {
    const without = [...letters]
    without.splice(i, 1); // erase character at position "i" e.g. if "a" letter index "1" => "without" is "cll"
    // get anagrams of "cll" => append each with "a"
    getAnagrams(without).forEach(anagram => {
      anagrams.push(letter + anagram);
    })
  })
  return anagrams;
}

export function getDistinct(anagrams) {
  return [...new Set(anagrams)] // convert from [call, call, allc, ...] => [call, allc, ...]
}
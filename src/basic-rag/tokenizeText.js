const STOP_WORDS = new Set([
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'but', 'by', 'for', 
  'if', 'in', 'into', 'is', 'it', 'no', 'not', 'of', 'on', 'or', 
  'such', 'that', 'the', 'their', 'then', 'there', 'these', 'they', 
  'this', 'to', 'was', 'will', 'with'
]);

 export async function tokenizeForBM25(text, removeStopWords = true) {
  if (!text) return [];

  // 1. Lowercase & strip accents/diacritics (e.g., "café" -> "cafe")
  const normalized = text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

  // 2. Extract Unicode letters and numbers (ignores punctuation)
  const tokens = normalized.match(/[\p{L}\p{N}]+/gu) || [];

  // 3. Filter out stop words and single-character noise (optional)
  if (!removeStopWords) return tokens;
  return tokens.filter(token => !STOP_WORDS.has(token) && token.length > 1);
}

// Example:
// tokenizeForBM25("Running fast in Café's, 2026!");
// Output: ['running', 'fast', 'cafes', '2026']

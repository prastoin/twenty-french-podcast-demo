export const parseKeywords = (value: string | undefined): string[] =>
  (value ?? '')
    .split(',')
    .map((keyword) => keyword.trim())
    .filter((keyword) => keyword.length > 0);

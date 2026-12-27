/**
 * Makes spelling differences disappear before comparing, so «المانيا» finds
 * «ألمانيا», «منحه» finds «منحة» and "turkiye" finds "Türkiye".
 * Used on both the cards and the typed words.
 */
export const searchable = (text: string): string =>
  text
    .toLowerCase()
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ؤ/g, 'و')
    .replace(/[ئى]/g, 'ي')
    .replace(/ة/g, 'ه')
    .normalize('NFD')
    .replace(/[\p{M}\u0640]/gu, '') // accents, vowel marks and stretching
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();

/** What Arabic joins to the front of a word: «الهندسة»، «والطب»، «للبكالوريوس». */
const joined = ['', 'ال', 'و', 'وال', 'ب', 'بال', 'ل', 'لل'];

/**
 * Every typed word has to begin a word of the text, in any order. Beginnings
 * only, so «طب» doesn't match «تطبيقية». `text` is already searchable.
 */
export function matchesSearch(text: string, typed: string): boolean {
  const words = searchable(typed).split(' ');
  return words.every((word) => joined.some((front) => ` ${text}`.includes(` ${front}${word}`)));
}

/** Other names people type for a country. */
export const alsoCalled: Record<string, string> = {
  'تركيا': 'Turkey',
  'المملكة المتحدة': 'بريطانيا انجلترا UK Britain England',
  'كوريا الجنوبية': 'Korea',
  'هولندا': 'Holland',
  'هنغاريا': 'المجر',
};

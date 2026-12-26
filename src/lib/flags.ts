import type { Lang } from './i18n';

/**
 * Two-letter codes for the images in public/flags. Images, not emoji, because
 * Windows shows flag emoji as plain letters. A new country needs its SVG there.
 */
export const flagCodes: Record<string, string> = {
  ألمانيا: 'de',
  'المملكة المتحدة': 'gb',
  ماليزيا: 'my',
  تركيا: 'tr',
  فرنسا: 'fr',
  اليابان: 'jp',
  سويسرا: 'ch',
  'الولايات المتحدة': 'us',
  كندا: 'ca',
  روسيا: 'ru',
  رومانيا: 'ro',
  هولندا: 'nl',
  هنغاريا: 'hu',
  أيرلندا: 'ie',
  إيطاليا: 'it',
  إندونيسيا: 'id',
  قطر: 'qa',
  أستراليا: 'au',
  بروناي: 'bn',
  فيتنام: 'vn',
  'كوريا الجنوبية': 'kr',
  كازاخستان: 'kz',
  الهند: 'in',
  العراق: 'iq',
  الصين: 'cn',
  'المملكة العربية السعودية': 'sa',
  السعودية: 'sa',
  الكويت: 'kw',
  نيوزيلندا: 'nz',
  الإمارات: 'ae',
  'الإمارات العربية المتحدة': 'ae',
};

/**
 * English names for the countries used in scholarship entries. Content stores
 * the Arabic name as the canonical value, so this keeps the English site's
 * labels and filters readable without duplicating content.
 *
 * Add a row here whenever a scholarship introduces a new country — an unmapped
 * country falls back to its Arabic name rather than breaking.
 */
export const countryNamesEn: Record<string, string> = {
  ألمانيا: 'Germany',
  'المملكة المتحدة': 'United Kingdom',
  ماليزيا: 'Malaysia',
  تركيا: 'Türkiye',
  فرنسا: 'France',
  اليابان: 'Japan',
  سويسرا: 'Switzerland',
  'الولايات المتحدة': 'United States',
  كندا: 'Canada',
  روسيا: 'Russia',
  رومانيا: 'Romania',
  هولندا: 'Netherlands',
  هنغاريا: 'Hungary',
  أيرلندا: 'Ireland',
  إيطاليا: 'Italy',
  إندونيسيا: 'Indonesia',
  قطر: 'Qatar',
  أستراليا: 'Australia',
  بروناي: 'Brunei',
  فيتنام: 'Vietnam',
  'كوريا الجنوبية': 'South Korea',
  كازاخستان: 'Kazakhstan',
  الهند: 'India',
  العراق: 'Iraq',
  الصين: 'China',
  'المملكة العربية السعودية': 'Saudi Arabia',
  السعودية: 'Saudi Arabia',
  الكويت: 'Kuwait',
  نيوزيلندا: 'New Zealand',
  الإمارات: 'United Arab Emirates',
  'الإمارات العربية المتحدة': 'United Arab Emirates',
  'دول متعددة (وفق معايير البنك الإسلامي للتنمية)': 'Multiple countries (per IsDB criteria)',
};

/** Undefined for entries that aren't one country, such as a bank's program. */
export function flagCode(country: string): string | undefined {
  return flagCodes[country];
}

/** Display name for a country in the given language. */
export function countryName(country: string, lang: Lang): string {
  if (lang === 'ar') return country;
  return countryNamesEn[country] ?? country;
}

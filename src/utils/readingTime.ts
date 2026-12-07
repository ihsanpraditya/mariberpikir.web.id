/**
 * Menghitung estimasi waktu baca (menit) di build time.
 * Menggunakan kecepatan 180 kata per menit karena teks esai berat.
 */
export function calculateReadingTime(rawText: string): number {
  const cleanText = rawText
    .replace(/---[\s\S]*?---/, '')
    .replace(/import\s+.*?;?\n/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#*_`>\[\]()]/g, ' ')
    .trim();

  const wordCount = cleanText ? cleanText.split(/\s+/).length : 0;
  return Math.max(1, Math.ceil(wordCount / 180));
}

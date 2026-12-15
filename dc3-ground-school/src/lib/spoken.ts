/** Say aviation abbreviations the way a pilot would (used to prepare the recorded narration). */
export function spokenText(t: string): string {
  return t
    .replace(/(\d)\s?°\s?C\b/g, '$1 degrees Celsius')
    .replace(/\bin\.\s?Hg\b/g, 'inches of mercury')
    .replace(/\bpsi\b/gi, 'P S I')
    .replace(/\bRPM\b/g, 'R P M')
    .replace(/\bCHT\b/g, 'C H T')
    .replace(/\bBHP\b/g, 'brake horsepower')
    .replace(/\bKIAS\b/g, 'knots indicated')
    .replace(/\bgal\b\.?/g, 'gallons')
    .replace(/\blb\b\.?/g, 'pounds')
    .replace(/\bMP\b/g, 'manifold pressure')
    .replace(/\bF\/O\b/g, 'First Officer');
}

/**
 * Real-world print size estimate. QR codes are commonly printed at 300 DPI,
 * so we use that to translate a pixel size into centimetres for the
 * "too small to scan" warning (the widely-cited reliable minimum is 2x2cm).
 */
const PRINT_DPI = 300;
const CM_PER_INCH = 2.54;
export const MIN_RECOMMENDED_CM = 2;

export function pixelsToCm(px: number): number {
  return (px / PRINT_DPI) * CM_PER_INCH;
}

export function isBelowMinPrintSize(px: number): boolean {
  return pixelsToCm(px) < MIN_RECOMMENDED_CM;
}

import { IesFile } from '../models/ies.models';

/**
 * Checks whether the IES file uses absolute photometry (lumensPerLamp === -1).
 * @param iesFile - The parsed IES file data, or null if no file is loaded.
 * @returns True if lumensPerLamp is -1, indicating absolute photometry.
 */
export function isAbsolutePhotometry(iesFile: IesFile | null): boolean {
  return iesFile?.photometricParams.lumensPerLamp === -1;
}

/**
 * Calculates total lumens from photometric parameters.
 * Uses lumensPerLamp * numberOfLamps. Returns null for absolute photometry (-1).
 * @param iesFile - The parsed IES file data, or null if no file is loaded.
 * @returns The total luminous flux in lumens, or null if not available.
 */
export function calculateTotalLumens(iesFile: IesFile | null): number | null {
  if (!iesFile) return null;
  if (isAbsolutePhotometry(iesFile)) return null;
  return iesFile.photometricParams.lumensPerLamp * iesFile.photometricParams.numberOfLamps;
}

/**
 * Calculates luminous efficacy (lumens per watt).
 * Returns null if total lumens cannot be determined or watts is zero.
 * @param iesFile - The parsed IES file data, or null if no file is loaded.
 * @returns The efficacy in lm/W, or null if not calculable.
 */
export function calculateEfficacy(iesFile: IesFile | null): number | null {
  if (!iesFile) return null;
  const lumens = calculateTotalLumens(iesFile);
  if (lumens === null) return null;
  const watts = iesFile.ballastData.inputWatts;
  return watts > 0 ? lumens / watts : null;
}

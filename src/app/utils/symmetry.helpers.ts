import { IesFile, SymmetryResult } from '../models/ies.models';
import { findAngleIndex } from './candela.helpers';

/**
 * Calculates axial symmetry between a C-plane and its opposite (angle + 180°).
 * Uses RMS similarity to compare candela distributions. If no opposite plane
 * exists in the data, symmetry is assumed by default.
 * @param iesFile - The parsed IES file data, or null if no file is loaded.
 * @param selectedAngle - The currently selected horizontal angle in degrees.
 * @returns A SymmetryResult indicating whether symmetry was detected and a description.
 */
export function calculateSymmetry(iesFile: IesFile | null, selectedAngle: number): SymmetryResult {
  if (!iesFile) {
    return { detected: false, description: 'No file loaded.' };
  }

  const oppositeAngle = (selectedAngle + 180) % 360;
  const idx = findAngleIndex(iesFile.horizontalAngles, selectedAngle);
  const oppIdx = findAngleIndex(iesFile.horizontalAngles, oppositeAngle);

  if (idx < 0 || oppIdx < 0) {
    return {
      detected: true,
      description: 'No opposite plane available. Assuming quarter symmetry by default.',
    };
  }

  const data1 = iesFile.candelaValues[idx];
  const data2 = iesFile.candelaValues[oppIdx];

  let sumSquaredDiff = 0;
  let sumSquared = 0;
  for (let i = 0; i < data1.length; i++) {
    sumSquaredDiff += (data1[i] - data2[i]) ** 2;
    sumSquared += data1[i] ** 2;
  }

  const similarity = sumSquared > 0 ? 1 - Math.sqrt(sumSquaredDiff) / Math.sqrt(sumSquared) : 1;
  const detected = similarity > 0.95;

  return {
    detected,
    description: detected
      ? `Axial Symmetry Detected. The distribution along C ${selectedAngle}\u00B0 shows strong correlation with C ${oppositeAngle}\u00B0, indicating standard symmetrical downlight behavior typical for this fixture category.`
      : `No strong axial symmetry detected between C ${selectedAngle}\u00B0 and C ${oppositeAngle}\u00B0. The distribution may be asymmetric.`,
  };
}

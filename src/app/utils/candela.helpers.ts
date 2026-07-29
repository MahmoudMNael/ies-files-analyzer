import { IesFile } from '../models/ies.models';

/**
 * Finds the index of a target angle within an angle array.
 * @param angles - Array of angle values to search through.
 * @param target - The angle value to find.
 * @returns The index of the target angle, or -1 if not found.
 */
export function findAngleIndex(angles: number[], target: number): number {
  return angles.indexOf(target);
}

/**
 * Retrieves the candela data for the active horizontal (C-plane) angle.
 * @param iesFile - The parsed IES file data, or null if no file is loaded.
 * @param selectedAngle - The currently selected horizontal angle in degrees.
 * @returns An array of candela values for the selected C-plane, or an empty array if unavailable.
 */
export function getActiveCandelaData(iesFile: IesFile | null, selectedAngle: number): number[] {
  if (!iesFile) return [];
  const idx = findAngleIndex(iesFile.horizontalAngles, selectedAngle);
  return idx >= 0 ? iesFile.candelaValues[idx] : [];
}

/**
 * Retrieves the candela data for the opposite horizontal angle (selectedAngle + 180°).
 * @param iesFile - The parsed IES file data, or null if no file is loaded.
 * @param selectedAngle - The currently selected horizontal angle in degrees.
 * @returns An array of candela values for the opposite C-plane, or an empty array if unavailable.
 */
export function getOppositeCandelaData(iesFile: IesFile | null, selectedAngle: number): number[] {
  if (!iesFile) return [];
  const idx = findAngleIndex(iesFile.horizontalAngles, selectedAngle);
  if (idx < 0) return [];
  const oppositeAngle = (selectedAngle + 180) % 360;
  const oppIdx = findAngleIndex(iesFile.horizontalAngles, oppositeAngle);
  return oppIdx >= 0 ? iesFile.candelaValues[oppIdx] : [];
}

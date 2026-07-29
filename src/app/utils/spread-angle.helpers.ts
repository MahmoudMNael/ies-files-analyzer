import { SpreadAngle } from '../models/ies.models';

/**
 * Linearly interpolates the angle at which candela crosses a given threshold
 * between two known data points.
 * @param angle1 - The lower angle of the interpolation interval.
 * @param candela1 - The candela value at angle1.
 * @param angle2 - The upper angle of the interpolation interval.
 * @param candela2 - The candela value at angle2.
 * @param threshold - The candela threshold to find the crossing angle for.
 * @returns The interpolated angle where candela equals the threshold.
 */
export function interpolateCrossingAngle(
  angle1: number,
  candela1: number,
  angle2: number,
  candela2: number,
  threshold: number,
): number {
  const range = candela2 - candela1;
  if (range === 0) return angle1;
  const t = (threshold - candela1) / range;
  return angle1 + t * (angle2 - angle1);
}

/**
 * Finds the angle to the left of the peak where candela drops below the threshold.
 * Walks from peakIndex toward index 0.
 * @param verticalAngles - Array of vertical angles in degrees.
 * @param candela - Array of candela values corresponding to verticalAngles.
 * @param peakIndex - The index of the peak candela value.
 * @param threshold - The candela threshold (e.g., 50% or 10% of peak).
 * @returns The absolute angle in degrees where the left crossing occurs.
 */
export function findLeftCrossing(
  verticalAngles: number[],
  candela: number[],
  peakIndex: number,
  threshold: number,
): number {
  for (let i = peakIndex; i > 0; i--) {
    if (candela[i] >= threshold && candela[i - 1] < threshold) {
      return interpolateCrossingAngle(
        verticalAngles[i - 1],
        candela[i - 1],
        verticalAngles[i],
        candela[i],
        threshold,
      );
    }
  }
  if (candela[0] >= threshold) return verticalAngles[0];
  return 0;
}

/**
 * Finds the angle to the right of the peak where candela drops below the threshold.
 * Walks from peakIndex toward the last index.
 * @param verticalAngles - Array of vertical angles in degrees.
 * @param candela - Array of candela values corresponding to verticalAngles.
 * @param peakIndex - The index of the peak candela value.
 * @param threshold - The candela threshold (e.g., 50% or 10% of peak).
 * @returns The absolute angle in degrees where the right crossing occurs.
 */
export function findRightCrossing(
  verticalAngles: number[],
  candela: number[],
  peakIndex: number,
  threshold: number,
): number {
  for (let i = peakIndex; i < candela.length - 1; i++) {
    if (candela[i] >= threshold && candela[i + 1] < threshold) {
      return interpolateCrossingAngle(
        verticalAngles[i],
        candela[i],
        verticalAngles[i + 1],
        candela[i + 1],
        threshold,
      );
    }
  }
  const lastIndex = candela.length - 1;
  if (candela[lastIndex] >= threshold) return verticalAngles[lastIndex];
  return verticalAngles[lastIndex];
}

/**
 * Calculates the full spread angle (beam or field) by finding left and right crossings.
 * When symmetry is detected, both sides use the right crossing value to keep them equal.
 * @param verticalAngles - Array of vertical angles in degrees.
 * @param candela - Array of candela values corresponding to verticalAngles.
 * @param threshold - The candela threshold to measure against.
 * @param isSymmetric - If true, left and right angles are set equal using the right crossing.
 * @returns A SpreadAngle object with left, right, and total angles in degrees.
 */
export function calculateSpreadAngle(
  verticalAngles: number[],
  candela: number[],
  threshold: number,
  isSymmetric: boolean,
): SpreadAngle {
  const peakCandela = Math.max(...candela);
  const peakIndex = candela.indexOf(peakCandela);

  if (isSymmetric) {
    const right = findRightCrossing(verticalAngles, candela, peakIndex, threshold);
    return {
      left: Math.round(right * 10) / 10,
      right: Math.round(right * 10) / 10,
      total: Math.round(right * 2 * 10) / 10,
    };
  }

  const left = findLeftCrossing(verticalAngles, candela, peakIndex, threshold);
  const right = findRightCrossing(verticalAngles, candela, peakIndex, threshold);

  return {
    left: Math.round(left * 10) / 10,
    right: Math.round(right * 10) / 10,
    total: Math.round((left + right) * 10) / 10,
  };
}

import { IesFile, ActiveCPlaneMetrics, SpreadAngle } from '../models/ies.models';
import { findAngleIndex } from './candela.helpers';
import { calculateSpreadAngle } from './spread-angle.helpers';

/**
 * Calculates all C-plane metrics for a given horizontal angle:
 * peak candela, peak angle, beam angle (50%), and field angle (10%).
 * @param iesFile - The parsed IES file data, or null if no file is loaded.
 * @param selectedAngle - The currently selected horizontal angle in degrees.
 * @param isSymmetric - If true, beam and field angles use symmetric left/right values.
 * @returns An ActiveCPlaneMetrics object with all calculated metrics.
 */
export function calculateMetrics(
  iesFile: IesFile | null,
  selectedAngle: number,
  isSymmetric: boolean,
): ActiveCPlaneMetrics {
  const emptySpread: SpreadAngle = { left: 0, right: 0, total: 0 };
  const empty = {
    selectedAngle,
    peakCandela: 0,
    peakAngle: 0,
    beamAngle: emptySpread,
    fieldAngle: emptySpread,
  };
  if (!iesFile) return empty;

  const idx = findAngleIndex(iesFile.horizontalAngles, selectedAngle);
  if (idx < 0) return empty;

  const data = iesFile.candelaValues[idx];
  if (!data || data.length === 0) return empty;

  const peakCandela = Math.max(...data);
  const peakIndex = data.indexOf(peakCandela);
  const peakAngle = iesFile.verticalAngles[peakIndex] ?? 0;
  const halfPeak = peakCandela / 2;
  const tenPercentPeak = peakCandela * 0.1;

  const beamAngle = calculateSpreadAngle(iesFile.verticalAngles, data, halfPeak, isSymmetric);
  const fieldAngle = calculateSpreadAngle(iesFile.verticalAngles, data, tenPercentPeak, isSymmetric);

  return { selectedAngle, peakCandela, peakAngle, beamAngle, fieldAngle };
}

import { Injectable } from '@angular/core';
import {
  IesFile,
  IesMetadata,
  IesPhotometricParams,
  IesBallastData,
} from '../models/ies.models';

/**
 * Service responsible for parsing IES (Illuminating Engineering Society) photometric files.
 * Extracts metadata, photometric parameters, ballast data, angle arrays, and candela matrices.
 */
@Injectable({ providedIn: 'root' })
export class IesParserService {
  /**
   * Parses the raw text content of an IES file into a structured IesFile object.
   * Handles the [KEYWORD] metadata format, TILT line, photometric parameters,
   * ballast data, vertical/horizontal angle arrays, and candela value matrix.
   * @param content - The raw text content of the .ies file.
   * @returns A fully parsed IesFile object containing all extracted data.
   */
  parse(content: string): IesFile {
    const lines = content.split(/\r?\n/).filter((line) => line.trim() !== '');
    let lineIndex = 0;

    if (lines[lineIndex].startsWith('IESNA')) {
      lineIndex++;
    }

    const metadata: IesMetadata = {};
    while (lineIndex < lines.length) {
      const line = lines[lineIndex].trim();
      const keywordMatch = line.match(/^\[([^\]]+)\]\s*(.*)$/);
      if (keywordMatch) {
        const key = keywordMatch[1];
        const value = keywordMatch[2].trim();
        metadata[key] = value;
        lineIndex++;
      } else {
        break;
      }
    }

    while (lineIndex < lines.length && !lines[lineIndex].startsWith('TILT=')) {
      lineIndex++;
    }
    lineIndex++;

    const photometricLine = lines[lineIndex++].trim().split(/\s+/);
    const photometricParams: IesPhotometricParams = {
      numberOfLamps: parseInt(photometricLine[0], 10),
      lumensPerLamp: parseFloat(photometricLine[1]),
      candelaMultiplier: parseFloat(photometricLine[2]),
      verticalAngleCount: parseInt(photometricLine[3], 10),
      horizontalAngleCount: parseInt(photometricLine[4], 10),
      photometricType: parseInt(photometricLine[5], 10),
      unitsType: parseInt(photometricLine[6], 10),
      width: parseFloat(photometricLine[7]),
      length: parseFloat(photometricLine[8]),
      height: parseFloat(photometricLine[9]),
    };

    const ballastLine = lines[lineIndex++].trim().split(/\s+/);
    const ballastData: IesBallastData = {
      ballastFactor: parseFloat(ballastLine[0]),
      ballastLampFactor: parseFloat(ballastLine[1]),
      inputWatts: parseFloat(ballastLine[2]),
    };

    const verticalAngles: number[] = [];
    while (
      verticalAngles.length < photometricParams.verticalAngleCount &&
      lineIndex < lines.length
    ) {
      const tokens = lines[lineIndex++].trim().split(/\s+/);
      for (const token of tokens) {
        if (verticalAngles.length < photometricParams.verticalAngleCount) {
          verticalAngles.push(parseFloat(token));
        }
      }
    }

    const horizontalAngles: number[] = [];
    while (
      horizontalAngles.length < photometricParams.horizontalAngleCount &&
      lineIndex < lines.length
    ) {
      const tokens = lines[lineIndex++].trim().split(/\s+/);
      for (const token of tokens) {
        if (horizontalAngles.length < photometricParams.horizontalAngleCount) {
          horizontalAngles.push(parseFloat(token));
        }
      }
    }

    const candelaValues: number[][] = [];
    const totalValues =
      photometricParams.verticalAngleCount *
      photometricParams.horizontalAngleCount;
    const allCandela: number[] = [];
    while (allCandela.length < totalValues && lineIndex < lines.length) {
      const tokens = lines[lineIndex++].trim().split(/\s+/);
      for (const token of tokens) {
        if (allCandela.length < totalValues) {
          allCandela.push(
            parseFloat(token) * photometricParams.candelaMultiplier,
          );
        }
      }
    }

    for (let h = 0; h < photometricParams.horizontalAngleCount; h++) {
      const start = h * photometricParams.verticalAngleCount;
      candelaValues.push(allCandela.slice(start, start + photometricParams.verticalAngleCount));
    }

    return {
      metadata,
      photometricParams,
      ballastData,
      verticalAngles,
      horizontalAngles,
      candelaValues,
    };
  }
}

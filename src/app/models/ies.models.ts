export interface IesMetadata {
  [key: string]: string;
}

export interface IesPhotometricParams {
  numberOfLamps: number;
  lumensPerLamp: number;
  candelaMultiplier: number;
  verticalAngleCount: number;
  horizontalAngleCount: number;
  photometricType: number;
  unitsType: number;
  width: number;
  length: number;
  height: number;
}

export interface IesBallastData {
  ballastFactor: number;
  ballastLampFactor: number;
  inputWatts: number;
}

export interface IesFile {
  metadata: IesMetadata;
  photometricParams: IesPhotometricParams;
  ballastData: IesBallastData;
  verticalAngles: number[];
  horizontalAngles: number[];
  candelaValues: number[][];
}

export interface SpreadAngle {
  left: number;
  right: number;
  total: number;
}

export interface ActiveCPlaneMetrics {
  selectedAngle: number;
  peakCandela: number;
  peakAngle: number;
  beamAngle: SpreadAngle;
  fieldAngle: SpreadAngle;
}

export interface SymmetryResult {
  detected: boolean;
  description: string;
}

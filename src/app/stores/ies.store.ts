import { computed } from '@angular/core';
import { signalStore, withState, withComputed, withMethods, patchState } from '@ngrx/signals';
import { IesFile, ActiveCPlaneMetrics, SymmetryResult } from '../models/ies.models';
import {
  getActiveCandelaData,
  getOppositeCandelaData,
} from '../utils/candela.helpers';
import { calculateMetrics } from '../utils/metrics.helpers';
import { calculateSymmetry } from '../utils/symmetry.helpers';

interface IesState {
  iesFile: IesFile | null;
  selectedHorizontalAngle: number;
}

const initialState: IesState = {
  iesFile: null,
  selectedHorizontalAngle: 0,
};

export const IesStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withMethods((store) => ({
    loadFile(iesFile: IesFile): void {
      patchState(store, { iesFile, selectedHorizontalAngle: iesFile.horizontalAngles[0] ?? 0 });
    },
    selectAngle(angle: number): void {
      patchState(store, { selectedHorizontalAngle: angle });
    },
    reset(): void {
      patchState(store, initialState);
    },
  })),
  withComputed((store) => ({
    availableHorizontalAngles: computed(() => {
      const file = store.iesFile();
      return file ? file.horizontalAngles : [];
    }),

    activeCPlaneIndex: computed(() => {
      const file = store.iesFile();
      if (!file) return -1;
      return file.horizontalAngles.indexOf(store.selectedHorizontalAngle());
    }),

    activeCandelaData: computed(() =>
      getActiveCandelaData(store.iesFile(), store.selectedHorizontalAngle()),
    ),

    oppositeCandelaData: computed(() =>
      getOppositeCandelaData(store.iesFile(), store.selectedHorizontalAngle()),
    ),

    symmetry: computed((): SymmetryResult =>
      calculateSymmetry(store.iesFile(), store.selectedHorizontalAngle()),
    ),

    metrics: computed((): ActiveCPlaneMetrics => {
      const sym = calculateSymmetry(store.iesFile(), store.selectedHorizontalAngle());
      return calculateMetrics(store.iesFile(), store.selectedHorizontalAngle(), sym.detected);
    }),
  })),
);

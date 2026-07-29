import { Component, ChangeDetectionStrategy, inject, computed } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { IesStore } from '../../stores/ies.store';

@Component({
  selector: 'app-candela-matrix',
  imports: [DecimalPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './candela-matrix.component.html',
  styleUrl: './candela-matrix.component.css',
})
export class CandelaMatrixComponent {
  private readonly store = inject(IesStore);

  protected readonly horizontalAngles = computed(() => this.store.iesFile()?.horizontalAngles ?? []);
  protected readonly verticalAngles = computed(() => this.store.iesFile()?.verticalAngles ?? []);
  protected readonly selectedHorizontalIndex = this.store.activeCPlaneIndex;

  protected readonly matrixRows = computed(() => {
    const file = this.store.iesFile();
    if (!file) return [];
    return file.verticalAngles.map((va, vi) => ({
      verticalAngle: va,
      values: file.horizontalAngles.map((ha, hi) => ({
        horizontalAngle: ha,
        value: file.candelaValues[hi]?.[vi] ?? 0,
      })),
    }));
  });
}

import { Component, ChangeDetectionStrategy, inject, computed } from '@angular/core';
import { IesStore } from '../../stores/ies.store';
import {
  calculatePolarPath,
  calculateGridCircles,
  calculateRadialLines,
  calculateChartMaxCandela,
} from '../../utils/polar-chart.helpers';

interface GridCircle {
  r: number;
  label: string;
}

interface RadialLine {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  label: string;
  labelX: number;
  labelY: number;
}

@Component({
  selector: 'app-polar-chart',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './polar-chart.component.html',
})
export class PolarChartComponent {
  private readonly store = inject(IesStore);

  private readonly _chartSize = 300;
  private readonly _padding = 40;

  protected readonly selectedAngle = this.store.selectedHorizontalAngle;
  protected readonly activeCandela = this.store.activeCandelaData;
  protected readonly oppositeCandela = this.store.oppositeCandelaData;
  protected readonly showSymmetric = computed(() => this.store.symmetry().detected);
  protected readonly verticalAngles = computed(() => this.store.iesFile()?.verticalAngles ?? []);

  protected readonly viewBox = computed(() => {
    const size = this._chartSize + this._padding * 2;
    return `0 0 ${size} ${size}`;
  });

  protected readonly cx = computed(() => this._chartSize / 2 + this._padding);
  protected readonly cy = computed(() => this._chartSize / 2 + this._padding);

  protected readonly maxCandela = computed(() => calculateChartMaxCandela(this.activeCandela()));

  protected readonly gridCircles = computed((): GridCircle[] =>
    calculateGridCircles(this.maxCandela(), this._chartSize / 2),
  );

  protected readonly radialLines = computed((): RadialLine[] =>
    calculateRadialLines(this._chartSize / 2, this.cx(), this.cy()),
  );

  protected readonly primaryPath = computed(() =>
    calculatePolarPath(this.verticalAngles(), this.activeCandela(), this.maxCandela(), this._chartSize / 2, this.cx(), this.cy()),
  );

  protected readonly symmetricPath = computed(() =>
    calculatePolarPath(this.verticalAngles(), this.oppositeCandela(), this.maxCandela(), this._chartSize / 2, this.cx(), this.cy()),
  );

  protected readonly primaryFillPath = this.primaryPath;
  protected readonly symmetricFillPath = this.symmetricPath;

  protected readonly oppositeAngle = computed(() => (this.selectedAngle() + 180) % 360);
}

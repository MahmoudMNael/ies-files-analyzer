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
  labelX: number;
  labelY: number;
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
  private readonly _bottomSpace = 24;

  protected readonly selectedAngle = this.store.selectedHorizontalAngle;
  protected readonly activeCandela = this.store.activeCandelaData;
  protected readonly oppositeCandela = this.store.oppositeCandelaData;
  protected readonly showSymmetric = computed(() => this.store.symmetry().detected);
  protected readonly verticalAngles = computed(() => this.store.iesFile()?.verticalAngles ?? []);

  protected readonly viewBox = computed(() => {
    const w = this._chartSize + this._padding * 2;
    const h = this._chartSize + this._padding * 2 + this._bottomSpace;
    return `0 0 ${w} ${h}`;
  });

  protected readonly cx = computed(() => this._chartSize / 2 + this._padding);
  protected readonly cy = computed(() => this._chartSize / 2 + this._padding);

  protected readonly maxCandela = computed(() => calculateChartMaxCandela(this.activeCandela()));

  protected readonly gridCircles = computed((): GridCircle[] => {
    const circles = calculateGridCircles(this.maxCandela(), this._chartSize / 2);
    const bottomY = this.cy() + this._chartSize / 2;
    const labelY = bottomY + this._bottomSpace - 4;
    return circles.map((c) => ({
      r: c.r,
      label: c.label,
      labelX: this.cx() + c.r,
      labelY,
    }));
  });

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

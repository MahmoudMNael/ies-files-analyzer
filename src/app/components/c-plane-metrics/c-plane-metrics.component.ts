import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { IesStore } from '../../stores/ies.store';

@Component({
  selector: 'app-c-plane-metrics',
  imports: [DecimalPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './c-plane-metrics.component.html',
  styleUrl: './c-plane-metrics.component.css',
})
export class CPlaneMetricsComponent {
  private readonly store = inject(IesStore);

  protected readonly m = this.store.metrics;
}

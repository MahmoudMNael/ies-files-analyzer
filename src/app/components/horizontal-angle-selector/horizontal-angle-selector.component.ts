import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { IesStore } from '../../stores/ies.store';

@Component({
  selector: 'app-horizontal-angle-selector',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './horizontal-angle-selector.component.html',
  styleUrl: './horizontal-angle-selector.component.css',
})
export class HorizontalAngleSelectorComponent {
  private readonly store = inject(IesStore);

  protected readonly angles = this.store.availableHorizontalAngles;
  protected readonly selectedAngle = this.store.selectedHorizontalAngle;

  selectAngle(angle: number): void {
    this.store.selectAngle(angle);
  }
}

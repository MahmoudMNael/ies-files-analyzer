import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { IesStore } from '../../stores/ies.store';

@Component({
  selector: 'app-symmetry-interpretation',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './symmetry-interpretation.component.html',
  styleUrl: './symmetry-interpretation.component.css',
})
export class SymmetryInterpretationComponent {
  private readonly store = inject(IesStore);

  protected readonly result = this.store.symmetry;
}

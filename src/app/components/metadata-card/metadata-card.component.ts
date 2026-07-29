import { Component, ChangeDetectionStrategy, inject, computed } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { IesStore } from '../../stores/ies.store';
import { calculateTotalLumens, calculateEfficacy } from '../../utils/lumens.helpers';

@Component({
  selector: 'app-metadata-card',
  imports: [DecimalPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './metadata-card.component.html',
  styleUrl: './metadata-card.component.css',
})
export class MetadataCardComponent {
  private readonly store = inject(IesStore);

  protected readonly iesFile = this.store.iesFile;
  protected readonly totalLumens = computed(() => calculateTotalLumens(this.store.iesFile()));
  protected readonly efficacy = computed(() => calculateEfficacy(this.store.iesFile()));
}

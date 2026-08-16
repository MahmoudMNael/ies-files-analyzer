import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { CPlaneMetricsComponent } from '../c-plane-metrics/c-plane-metrics.component';
import { CandelaMatrixComponent } from '../candela-matrix/candela-matrix.component';
import { ExportButtonComponent } from '../export-button/export-button.component';
import { FileUploadComponent } from '../file-upload/file-upload.component';
import { HorizontalAngleSelectorComponent } from '../horizontal-angle-selector/horizontal-angle-selector.component';
import { MetadataCardComponent } from '../metadata-card/metadata-card.component';
import { PolarChartComponent } from '../polar-chart/polar-chart.component';
import { SymmetryInterpretationComponent } from '../symmetry-interpretation/symmetry-interpretation.component';
import { IesStore } from '../../stores/ies.store';

@Component({
  selector: 'app-analyzer-workbench',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    FileUploadComponent,
    MetadataCardComponent,
    HorizontalAngleSelectorComponent,
    CPlaneMetricsComponent,
    SymmetryInterpretationComponent,
    PolarChartComponent,
    CandelaMatrixComponent,
    ExportButtonComponent,
  ],
  template: `
    <div class="space-y-6">
      @if (!compact() || !hasFile()) {
        <app-file-upload [compact]="compact()" />
      }

      @if (hasFile()) {
        @if (!compact()) {
          <app-metadata-card />
        }

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div class="lg:col-span-1 space-y-6">
            <app-horizontal-angle-selector />
            <app-c-plane-metrics />
            @if (!compact()) {
              <app-symmetry-interpretation />
            }
          </div>

          <div class="lg:col-span-2">
            <app-polar-chart />
          </div>
        </div>

        @if (!compact()) {
          <app-candela-matrix />
          <app-export-button />
        }
      }
    </div>
  `,
})
export class AnalyzerWorkbenchComponent {
  readonly compact = input(false);

  private readonly store = inject(IesStore);

  protected readonly hasFile = computed(() => this.store.iesFile() !== null);
}

import { Component, computed, inject } from '@angular/core';
import { CPlaneMetricsComponent } from './components/c-plane-metrics/c-plane-metrics.component';
import { CandelaMatrixComponent } from './components/candela-matrix/candela-matrix.component';
import { FileUploadComponent } from './components/file-upload/file-upload.component';
import { HorizontalAngleSelectorComponent } from './components/horizontal-angle-selector/horizontal-angle-selector.component';
import { MetadataCardComponent } from './components/metadata-card/metadata-card.component';
import { PolarChartComponent } from './components/polar-chart/polar-chart.component';
import { SymmetryInterpretationComponent } from './components/symmetry-interpretation/symmetry-interpretation.component';
import { ExportButtonComponent } from './components/export-button/export-button.component';
import { IesStore } from './stores/ies.store';

@Component({
  selector: 'app-root',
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
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class App {
  private readonly store = inject(IesStore);

  protected readonly hasFile = computed(() => this.store.iesFile() !== null);
}

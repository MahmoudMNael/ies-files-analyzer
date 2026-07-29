import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { PdfExportService } from './pdf-export.service';

@Component({
  selector: 'app-export-button',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './export-button.component.html',
  styleUrl: './export-button.component.css',
})
export class ExportButtonComponent {
  private readonly pdfExport = inject(PdfExportService);

  protected isExporting = false;

  async onExport(): Promise<void> {
    this.isExporting = true;
    try {
      await this.pdfExport.exportPdf();
    } finally {
      this.isExporting = false;
    }
  }
}

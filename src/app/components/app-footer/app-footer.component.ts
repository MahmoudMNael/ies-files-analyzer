import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { IesStore } from '../../stores/ies.store';

@Component({
  selector: 'app-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app-footer.component.html',
  styleUrl: './app-footer.component.css',
})
export class AppFooterComponent {
  private readonly store = inject(IesStore);

  resetWorkbench(): void {
    this.store.reset();
  }

  exportChart(): void {
    const svgEl = document.querySelector('svg[role="img"]');
    if (!svgEl) return;
    const svgData = new XMLSerializer().serializeToString(svgEl);
    const blob = new Blob([svgData], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'polar-chart.svg';
    a.click();
    URL.revokeObjectURL(url);
  }
}

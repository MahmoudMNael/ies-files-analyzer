import { ChangeDetectionStrategy, Component } from '@angular/core';
import { AnalyzerWorkbenchComponent } from '../../components/analyzer-workbench/analyzer-workbench.component';

@Component({
  selector: 'app-embed-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AnalyzerWorkbenchComponent],
  template: `
    <div class="bg-white">
      <main class="px-4 py-4">
        <div class="max-w-5xl mx-auto">
          <app-analyzer-workbench [compact]="true" />
        </div>
      </main>
    </div>
  `,
})
export class EmbedPageComponent {}

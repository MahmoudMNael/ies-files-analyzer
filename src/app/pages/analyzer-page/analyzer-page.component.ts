import { ChangeDetectionStrategy, Component } from '@angular/core';
import { AnalyzerWorkbenchComponent } from '../../components/analyzer-workbench/analyzer-workbench.component';

@Component({
  selector: 'app-analyzer-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AnalyzerWorkbenchComponent],
  template: `
    <div class="min-h-screen flex flex-col bg-white">
      <header class="px-6 py-4">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
            <svg class="w-5 h-5 text-red-800" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
              />
            </svg>
          </div>
          <div>
            <h1 class="text-xl font-bold text-gray-900">IES Horizontal Distribution Analyzer</h1>
            <p class="text-sm text-gray-500">
              Inspect candela distribution along a single horizontal angle
            </p>
          </div>
        </div>
      </header>

      <main class="flex-1 px-6 pb-6">
        <div class="max-w-5xl mx-auto">
          <app-analyzer-workbench />
        </div>
      </main>
    </div>
  `,
})
export class AnalyzerPageComponent {}

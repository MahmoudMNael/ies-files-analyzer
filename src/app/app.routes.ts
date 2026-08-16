import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/analyzer-page/analyzer-page.component').then((m) => m.AnalyzerPageComponent),
  },
  {
    path: 'embed',
    loadComponent: () =>
      import('./pages/embed-page/embed-page.component').then((m) => m.EmbedPageComponent),
  },
];

# IesAnalyzer

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.2.10.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Embed in an iframe

The compact analyzer is at `/embed` (no app header). It starts with file upload only. After a file is chosen, upload is hidden and the iframe shows C-plane selection, active metrics, and the polar curve. Metadata, symmetry, candela matrix, and export are omitted. Any parent origin can display it; files stay inside the iframe.

```html
<iframe
  src="https://YOUR_HOST/embed"
  title="IES Horizontal Distribution Analyzer"
  width="100%"
  height="960"
  loading="lazy"
  referrerpolicy="strict-origin-when-cross-origin"
  sandbox="allow-scripts allow-same-origin allow-forms allow-downloads"
></iframe>
```

Local development:

```html
<iframe
  src="http://localhost:4200/embed"
  title="IES Horizontal Distribution Analyzer"
  width="100%"
  height="960"
  sandbox="allow-scripts allow-same-origin allow-forms allow-downloads"
></iframe>
```

- `title` is required for accessibility.
- `sandbox` is optional extra lockdown. `allow-scripts` is required for Angular to run; `allow-same-origin` keeps the iframe on its real origin; `allow-forms` supports the file input; `allow-downloads` supports PDF/PNG export.
- Parent and iframe must use the same protocol (HTTPS→HTTPS). An HTTPS parent cannot load an HTTP iframe.
- Do not send `X-Frame-Options: DENY` / `SAMEORIGIN` or CSP `frame-ancestors 'none'` on the analyzer host, or the iframe will be blocked. To restrict who may embed later, set `Content-Security-Policy: frame-ancestors https://trusted-parent.example` on the analyzer origin.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

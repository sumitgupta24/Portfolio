# Validation record

Validated locally on Windows with Node.js 22.19.0 and npm 10.9.3.

| Check                                               | Result                                                              |
| --------------------------------------------------- | ------------------------------------------------------------------- |
| TypeScript and production build (`npm run build`)   | Passed                                                              |
| ESLint (`npm run lint`)                             | Passed                                                              |
| Prettier (`npm run format:check`)                   | Passed                                                              |
| Desktop, tablet, and mobile Playwright suite        | 30 passed                                                           |
| axe WCAG 2/2.1 A and AA rules                       | No violations reported in both themes at the three tested viewports |
| `/Portfolio/` production build and asset smoke test | Passed                                                              |

The browser suite verifies actual navigation, keyboard controls, role dates, project filtering, archive expansion, successful and blocked clipboard access, PDF/image responses, and horizontal overflow. Theme tests cover the dark default when the device prefers light, keyboard switching, persistence across reloads, blocked storage, and accessibility in both themes. Full-page screenshots were reviewed for desktop and mobile. The tests use the Chromium engine, including mobile emulation; physical devices and other engines are not covered by this record. Automated accessibility auditing does not establish complete WCAG conformance.

The first audit found preview-label contrast and visible/accessibility-name mismatches. These were corrected before the passing run. The mobile résumé test now locates the download independently of whether the navigation drawer is open.

Both root-domain and GitHub Pages subpath builds were checked. Live deployment and external demo uptime are outside the local validation. The existing résumé file remains unchanged.

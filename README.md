# snarOS

An independent operating system engineering project developed from scratch.

🌐 **Official Website:** [https://snaros.com/](https://snaros.com/)

# snarOS website and engineering handbook

Extract the entire archive to one folder. Open index.html in a browser. Keep the files together. No build step, server or package installation is required.

## Editing

- index.html contains the shared navigation, homepage, lab, 100 implementation chapters, architecture/build/verification guides, and original 36 historical learning chapters. Search for id="phase-4" to edit the keyboard chapter.
- styles.css controls the main design, shared navbar, themes and responsive layout.
- handbook.css controls chapter layout, contents and reading progress.
- data.js defines the source-pinned current phase snapshot, evidence links, journal, architecture, and future tracks. Update it only after checking the actual kernel source revision and CI result.
- phase-details.js is retained as an unused historical archive of the original 26-chapter curriculum; it is no longer loaded into the current roadmap.
- app.js runs the roadmap, phase dialogs, theme, mobile navigation, export and kernel lab.
- handbook.js manages chapter routing, search, reading progress and calculators. Keep data.js, app.js and handbook.js in that order. Dynamic content uses DOM nodes and textContent, not raw HTML insertion.
- favicon.svg supplies the browser icon.
- robots.txt and sitemap.xml use https://snaros.com/ from the original project. Change both before deploying to a different domain.

## Publishing

Place the files at the root of your static host, with index.html as the entry page. README.md can stay local. Test #home, #handbook, #implementation-phase-100, #phase-4 and #roadmap after deployment. Handbook chapters share one page, so the sitemap lists the root URL.

## Evidence

The homepage console is illustrative. The Phase 100 snapshot records 17 historical i686 phases and 83 active x86-64 phases, with the source revision, documented implementation and successful CI linked. Early phase numbering is reconstructed from commit chronology. The handbook begins with the current 100-phase implementation, including detailed engineering excerpts from pinned source documents and historical commit links for phases 1–15. The original 36 learning sections are retained after the current handbook in a labeled archive. Update both data.js and the implementation chapter content in index.html at the next verified checkpoint. The progress bar measures the current-architecture share, not overall OS completion. No production or real-hardware qualification is implied. Update the snapshot and static homepage after a new source/CI checkpoint is established.

## Donations

`donate.html` is a standalone support page using the shared site theme. `donate.css` styles the page; `donate.js` handles amount selection, payment availability, theme and mobile navigation. The Donate link appears in the shared homepage/handbook navigation and the sitemap includes the donation URL.

Payment collection is intentionally disabled until the verified hosted checkout URLs are entered in the `CHECKOUT` mapping in donate.js and their exact verified HTTPS origins are added to `ALLOWED_CHECKOUT_ORIGINS`. Never allow arbitrary domains or use a URL supplied by a visitor. Embedded frames cannot initiate checkout. Each fixed denomination needs its own matching provider-generated HTTPS payment link. The custom link must support a customer-entered amount at checkout. Test the recipient, amount, success/failure behavior and applicable compliance requirements before enabling any link. Never commit bank credentials, private API keys or webhook secrets. This static website does not verify payment completion, issue tax receipts or maintain donation totals. Do not claim a donation succeeded unless verified through the payment provider.

## Website security

Both HTML pages use a restrictive meta Content Security Policy, no-referrer policy, no inline executable scripts/styles or external runtime dependencies. The JSON-LD block is covered by its exact CSP hash; update that hash if editing the block. Dynamic source links are restricted to the official kernel repository. Run `python3 scripts/website-security-check.py` and `node --check app.js` (also `donate.js`, `handbook.js`, and `data.js`) before publishing. The GitHub Pages platform controls HTTP response headers and TLS. See SECURITY.md for the scope and remaining account-level controls.

### Future Desktop Experience
Open the highlighted footer link to enter the immersive browser simulator. The simulator is a design concept, not a kernel release. It fills the viewport and supports native fullscreen (viewport fallback), window snapping, three virtual workspaces, an application catalog, and locally persisted virtual files and app data. The 28 proposed concept apps include 15 system/core apps and 13 optional apps installable from Depot. No host storage, external network, actual permissions, actual updates or OS execution are performed. The browser's local storage contains only concept data; clearing site storage removes it. The system architecture explorer remains on the same page below the desktop.

Development: `future-model.js` contains the bounded virtual file model and catalog, `future-apps.js` holds advanced app renderers, `future-desktop.js` manages the shell, and `future-desktop.css` styles the immersive environment. Run `node scripts/future-model-test.cjs`, `python3 scripts/website-security-check.py` and (with Chrome + ChromeDriver) `python3 scripts/future-browser-test.py`.

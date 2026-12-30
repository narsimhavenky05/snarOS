# snarOS

An independent operating system engineering project developed from scratch.

🌐 **Official Website:** [https://snaros.com/](https://snaros.com/)

# snarOS website and engineering handbook

Extract the entire archive to one folder. Open index.html in a browser. Keep the files together. No build step, server or package installation is required.

## Editing

- index.html contains the shared navigation, homepage, lab, 45 implementation chapters, architecture/build/verification guides, and original 36 historical learning chapters. Search for id="phase-4" to edit the keyboard chapter.
- styles.css controls the main design, shared navbar, themes and responsive layout.
- handbook.css controls chapter layout, contents and reading progress.
- data.js defines the source-pinned current phase snapshot, evidence links, journal, architecture, and future tracks. Update it only after checking the actual kernel source revision and CI result.
- phase-details.js is retained as an unused historical archive of the original 26-chapter curriculum; it is no longer loaded into the current roadmap.
- app.js runs the roadmap, phase dialogs, theme, mobile navigation, export and kernel lab.
- handbook.js manages chapter routing, search, reading progress and calculators. Keep data.js, app.js and handbook.js in that order.
- favicon.svg supplies the browser icon.
- robots.txt and sitemap.xml use https://snaros.com/ from the original project. Change both before deploying to a different domain.

## Publishing

Place the files at the root of your static host, with index.html as the entry page. README.md can stay local. Test #home, #handbook, #phase-4 and #roadmap after deployment. Handbook chapters share one page, so the sitemap lists the root URL.

## Evidence

The homepage console is illustrative. The Phase 45 snapshot records 17 historical i686 phases and 28 active x86-64 phases, with the source revision, documented implementation and successful CI linked. Early phase numbering is reconstructed from commit chronology. The handbook begins with the current 45-phase implementation, including detailed engineering excerpts from pinned source documents and historical commit links for phases 1–15. The original 36 learning sections are retained after the current handbook in a labeled archive. Update both data.js and the implementation chapter content in index.html at the next verified checkpoint. The progress bar measures the current-architecture share, not overall OS completion. No production or real-hardware qualification is implied. Update the snapshot and static homepage after a new source/CI checkpoint is established.

## Donations

`donate.html` is a standalone support page using the shared site theme. `donate.css` styles the page; `donate.js` handles amount selection, payment availability, theme and mobile navigation. The Donate link appears in the shared homepage/handbook navigation and the sitemap includes the donation URL.

Payment collection is intentionally disabled until the verified hosted checkout URLs are entered in the `CHECKOUT` mapping in donate.js. Each fixed denomination needs its own matching provider-generated HTTPS payment link. The custom link must support a customer-entered amount at checkout. Test the recipient, amount, success/failure behavior and applicable compliance requirements before enabling any link. Never commit bank credentials, private API keys or webhook secrets. This static website does not verify payment completion, issue tax receipts or maintain donation totals. Do not claim a donation succeeded unless verified through the payment provider.

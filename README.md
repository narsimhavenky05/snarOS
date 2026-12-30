# snarOS

An independent operating system engineering project developed from scratch.

🌐 **Official Website:** [https://snaros.com/](https://snaros.com/)

# snarOS website and engineering handbook

Extract the entire archive to one folder. Open index.html in a browser. Keep the files together. No build step, server or package installation is required.

## Editing

- index.html contains the shared navigation, homepage, lab and all 36 handbook chapters. Search for id="phase-4" to edit the keyboard chapter.
- styles.css controls the main design, shared navbar, themes and responsive layout.
- handbook.css controls chapter layout, contents and reading progress.
- data.js defines the project metadata, engineering tasks, phase labels, journal and architecture. Add a public repository URL here when available.
- phase-details.js holds technical profiles, historical notes and reported task indexes. Each index starts at zero. Update these indexes when reordering tasks in data.js.
- app.js runs the roadmap, phase dialogs, theme, mobile navigation, export and kernel lab.
- handbook.js manages chapter routing, search, reading progress and calculators. Keep the four script references in their existing order.
- favicon.svg supplies the browser icon.
- robots.txt and sitemap.xml use https://snaros.com/ from the original project. Change both before deploying to a different domain.

## Publishing

Place the files at the root of your static host, with index.html as the entry page. README.md can stay local. Test #home, #handbook, #phase-4 and #roadmap after deployment. Handbook chapters share one page, so the sitemap lists the root URL.

## Evidence

The homepage console is illustrative. Historical task percentages come from manually recorded reports. The handbook distinguishes reviewed source, simulated hardware tests and planned work. A source edit does not automatically update the handbook or roadmap. Update both when a new result is established.

## Donations

`donate.html` is a standalone support page using the shared site theme. `donate.css` styles the page; `donate.js` handles amount selection, payment availability, theme and mobile navigation. The Donate link appears in the shared homepage/handbook navigation and the sitemap includes the donation URL.

Payment collection is intentionally disabled until the verified hosted checkout URLs are entered in the `CHECKOUT` mapping in donate.js. Each fixed denomination needs its own matching provider-generated HTTPS payment link. The custom link must support a customer-entered amount at checkout. Test the recipient, amount, success/failure behavior and applicable compliance requirements before enabling any link. Never commit bank credentials, private API keys or webhook secrets. This static website does not verify payment completion, issue tax receipts or maintain donation totals. Do not claim a donation succeeded unless verified through the payment provider.

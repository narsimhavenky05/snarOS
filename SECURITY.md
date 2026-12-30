# Security policy — snarOS website

The public website is a static GitHub Pages project. The website is separate from the experimental operating system kernel. Neither its security checks nor the kernel's regression suite are a production security certification.

## Reporting
Please report a suspected website security vulnerability privately through the repository's GitHub security reporting feature if enabled. Do not publish credentials, personal data, or exploit details in a public issue. If private reporting is unavailable, use a minimal issue asking for a private contact channel without vulnerability details.

## Implemented controls
- Restrictive meta Content Security Policy on the homepage/handbook and donation page: same-origin scripts/styles, no inline executable scripts or style attributes, no objects, frames, background network calls, base elements, or native form submissions. The JSON-LD structured data uses an exact SHA-256 CSP hash.
- DOM text rendering and a source-link allowlist for the official kernel repository; no HTML interpretation of search input or phase data.
- No-referrer policy and explicit no-opener/no-referrer on new-window links.
- Donations fail closed: only explicitly approved HTTPS checkout origins and configured links may be used; embedded contexts cannot initiate checkout. Payment collection remains disabled. Do not accept banking credentials on GitHub Pages.
- No external runtime JavaScript dependencies. A regression audit checks public HTML, JavaScript syntax, policy, and common secret patterns (including the historical ZIP archive).

## Hosting and account controls
GitHub Pages does not expose arbitrary custom HTTP response headers through the website repository. The meta CSP cannot enforce frame-ancestors or HTTP-only protections such as HSTS, X-Frame-Options, Permissions-Policy, or X-Content-Type-Options. To enforce those headers, use a separately configured supported edge/hosting layer. The embedded checkout guard is not complete clickjacking protection.

Repository owners should enable Enforce HTTPS in Pages settings; verify the custom domain at the GitHub account level; review DNS/registrar access and avoid wildcard records; enable account 2FA/passkeys and secret scanning/push protection if available; review collaborators and GitHub App permissions; and use a protected main branch with reviewed changes and required checks where supported.

The automated audit cannot establish the absence of all credentials, vulnerabilities, infrastructure misconfiguration, past compromise, or denial-of-service risk. Revoke/rotate any exposed credential rather than relying on file deletion.


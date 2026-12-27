# Security policy

## Supported versions

The first regular public release is 1.0.0 (27 December 2026), for Gecko 153.x, based on 0.1.94.37. The preceding 0.1.94.36 functionality passed isolated Windows testing in both supported clients; 0.1.94.37 also passed targeted source/browser and isolated Linux native installation and icon smoke checks. Version 1.0.0 adds Settings-only consent validation and documentation changes with targeted synthetic browser regression testing. The exact 1.0.0 XPI also passed isolated offline Linux upgrade and targeted native Light/Dark consent UI checks in both clients; these do not replace fresh Windows, native assistive-technology or full application acceptance. Public support scope is limited to the declared compatibility range.

Modernbird uses a privileged Experiment API with broad application and profile access for native features; review the exact corresponding source and verify the XPI checksum before installation. Back up the profile before installation or upgrade. Modernbird does not collect personal data for or transmit it to its developer and includes no telemetry, analytics, advertising or tracking. Online Logos is optional and separate from native remote-content restrictions. Icons must not be treated as proof of sender identity.

## Reporting a vulnerability

Report vulnerabilities privately to [dev@ylcn.uk](mailto:dev@ylcn.uk). If enabled on the official public repository, GitHub private vulnerability reporting is an alternative: Security and quality → Report a vulnerability (see [GitHub reporting instructions](https://docs.github.com/en/code-security/how-tos/report-and-fix-vulnerabilities/report-privately)). Do not post security details publicly. Do not publish exploit details or mailbox data in a public issue. Include the version, client/build, OS, affected feature, a minimal synthetic reproduction and expected versus actual behavior. Do not send credentials, production profiles, real mail or personal information.

The maintainer should acknowledge and triage reports privately, reproduce with isolated profiles, evaluate scope and data impact, prepare the smallest remediation, verify the exact affected scenario in both supported clients and coordinate disclosure after a fix is available. No guaranteed response-time or bounty is offered.

For ordinary non-security issues, use the official GitHub Issues section with a sanitised report, or contact [dev@ylcn.uk](mailto:dev@ylcn.uk). Privacy requests can also be sent to that address; see [PRIVACY.md](PRIVACY.md). The maintainer should enable and verify [private vulnerability reporting](https://docs.github.com/en/code-security/how-tos/report-and-fix-vulnerabilities/configure-vulnerability-reporting/configure-for-a-repository) on GitHub before advertising that alternative.

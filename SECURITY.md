# Security policy

## Supported versions

Modernbird 1.0.1 declares Thunderbird 153.x–162.x compatibility and Betterbird 153.x support. Comprehensive isolated Windows native acceptance passed in Thunderbird 153.9.0 ESR, Thunderbird 162.0 and Betterbird 153.9.0; intermediate Thunderbird 154–161 releases received native smoke testing. The 1.0.0 release received targeted isolated Linux verification; no new 1.0.1 Linux/macOS acceptance was performed. Native assistive-technology testing and separate interactive owner visual acceptance were not performed. Support is limited to the declared compatibility range. See the [v1.0.1 release](https://github.com/Glct26/Modernbird/releases/tag/v1.0.1) and [CHANGELOG.md](CHANGELOG.md) for verification and limitations.

Modernbird uses a privileged Experiment API with broad application and profile access for native features; review the exact corresponding source and verify the XPI checksum before installation. Back up the profile before installation or upgrade. Modernbird does not collect personal data for or transmit it to its developer and includes no telemetry, analytics, advertising or tracking. Online Logos is optional and separate from native remote-content restrictions. Icons must not be treated as proof of sender identity.

## Reporting a vulnerability

Report vulnerabilities privately using **Report a security vulnerability** in the GitHub New issue menu, or by emailing [dev@ylcn.uk](mailto:dev@ylcn.uk). See the [GitHub reporting instructions](https://docs.github.com/en/code-security/how-tos/report-and-fix-vulnerabilities/report-privately). Do not post security details publicly. Do not publish exploit details or mailbox data in a public issue. Include the version, client/build, OS, affected feature, a minimal synthetic reproduction and expected versus actual behavior. Do not send credentials, production profiles, real mail or personal information.

Reports are handled privately. The review process includes reproduction with isolated profiles, assessment of the affected scope and data impact, targeted remediation and verification in the supported clients where applicable. Disclosure is coordinated with the reporter after a fix is available. No response time is guaranteed and no bounty is offered.

For ordinary non-security issues, use the official GitHub Issues section with a sanitised report, or contact [dev@ylcn.uk](mailto:dev@ylcn.uk). Privacy requests can also be sent to that address; see [PRIVACY.md](PRIVACY.md).

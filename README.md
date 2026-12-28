# Modernbird

Modernbird is an independent appearance and workflow add-on for Thunderbird and Betterbird. It offers coordinated Light and Dark themes, Ready-made and Custom palettes, message-list and reader improvements, Calendar, Tasks, Address Book and Compose styling, local avatars, optional online domain icons, optional message excerpts, conversation summaries and user-initiated quick actions.

**Version:** 1.0.1 — compatibility maintenance release.

**GitHub release tag:** v1.0.1. Releases use MAJOR.MINOR.PATCH.

## Compatibility and limitations

The manifest declares Thunderbird 153.0 through 162.* compatibility; Betterbird 153.x remains supported. Version 1.0.1 changes only the manifest version and maximum Gecko compatibility version. Comprehensive isolated Windows native acceptance passed in Thunderbird 153.9.0 ESR, Thunderbird 162.0 and Betterbird 153.9.0. Intermediate-version native smoke tests passed in Thunderbird 154.0, 155.0.1, 156.0.1, 157.0.1, 158.0.1, 159.0, 160.0 and 161.0. Acceptance covered themes and customisation, native message actions, settings persistence, consent and revocation, synthetic IMAP operations and offline handling. Earlier Linux verification supports unchanged 1.0.0 functionality; no new Linux or macOS 1.0.1 acceptance was performed. Native OS forced colours, screen-reader speech, production keyboard activation of custom-notification Delete and sleep/wake have not been established. Separate interactive owner visual acceptance was not performed. Not every patch release, OS, accessibility configuration or combination of extensions has been tested. Cards View is recommended; Table View is supported. Native commands and data remain under the client's control.


Conversation count buttons follow the active theme. In supported native Cards View conversation roots, a separate compact expand/collapse button beside the date uses the native thread operations. The existing count/list popup and click-to-open-latest behavior remain available. Keyboard Enter/Space and independent thread expansion/collapse passed targeted isolated Linux testing in both clients. Unsupported views and forced-colours mode retain native controls; forced-colours CSS/guard tests passed in synthetic fixtures, not in native OS high-contrast mode.

Junk-marked Cards View messages use the same theme-aware card geometry, read/unread presentation and configured card height. Sender avatars, when enabled, show initials derived only from the native display text. The full native sender and red spam indicator remain visible and native spam commands remain functional. Junk cards do not initiate contact-photo or online-logo lookups, MIME preview reads, excerpts, Quick Actions or extension conversation controls. Native Table View and forced-colours fallback remain unchanged.

Messages in a native Junk-flagged folder, including server-classified messages without a native junk score, also use initials only when avatars are enabled. Modernbird does not look up or reuse company logos or local contact photos for those messages and does not show Modernbird message-list excerpts or initiate their MIME preview reads. The folder is identified by the native flag rather than its name. In supported Cards View, the original red native spam control is also visible for messages without a native junk score in a Junk-flagged folder. A verified primary click invokes the application's native Not Spam command for that message, including on server-classified messages. Native classification, account settings and movement are unchanged: if the client leaves a message in a Local Junk folder after Not Spam, Modernbird does not force it into Inbox. Outside native Junk folders, Table View and forced-colours fallback, native controls are unchanged.

## Install

1. Obtain the approved XPI and SHA256SUMS.txt from the same official GitHub release, tag v1.0.1.
2. Verify its SHA-256, open the client’s Add-ons Manager, select Install Add-on From File, and choose the XPI.
3. Read the permission warning. Modernbird uses a privileged Experiment API, not a sandboxed theme. It can have broad access to the mail client and profile. Back up the profile before upgrading and install only a trusted, verified build.

The add-on identifier is unchanged, so an upgrade retains applicable preferences. GitHub XPI updates are manual; no custom update URL is present. Online Logos starts off on new installations. A previous saved provider choice is retained, but a current valid consent record, the native authorization checkpoint and all required optional permissions are needed for outgoing requests. Upgrading from 0.1.94.35 or earlier, or restarting after an unexpected termination without a valid checkpoint, requires fresh explicit confirmation. Optional MIME downloads and local contact photos start off. Missing provider or subdomain consent is identified next to the exact checkbox when saving a changed unapproved logo configuration. Other settings may still be saved while an unchanged logo selection is inactive. Active saved consent is shown by checked, disabled indicators; those indicators never count as fresh acknowledgement. Inactive Online Logos and dependent preview/excerpt controls use progressive disclosure. Before new logo approval, the single essential disclosure appears next to the acknowledgement controls; after approval, the compact saved indicators remain and the same disclosure returns to Privacy & data access. Help links open the relevant section of the existing six-section privacy panel rather than repeating explanations. Privileged-access disclosure is always visible. Pending logo configuration and consent requirements are combined into one notice. Consent covering an unsaved configuration is explicitly pending, not active; deactivation is pending until Save. Field validation, permission cleanup failures and revocation guidance remain distinct and accessible.

## Privacy and safety

Read [PRIVACY.md](PRIVACY.md). Modernbird does not collect personal data for or transmit it to its developer, and contains no telemetry, analytics, advertising or tracking. The Experiment API supports native styling, Quick Actions, notifications, conversation tools and local contact photos; the broad access warning is real. Storage and messagesRead support local preferences and optional MIME reads. Separate permissions and consent govern opt-in external logo requests. Online Logos remains optional. Google and DuckDuckGo endpoint-specific usage rights, cache/display restrictions and provider-side retention are not yet confirmed; users must not assume access is authorised simply because a URL responds. This feature does not require a third-party lookup if kept off. Logos are decorative and do not authenticate senders. Native message remote-content protections and security indicators remain independent. Modernbird does not send mail automatically. Custom notification Delete uses a verified single-message move to that account's Trash, not permanent deletion.

## Source and reproducible build

Obtain the exact preferred editable source from the official GitHub release tag **v1.0.1**, either through the tag Source code (zip/tar.gz) or the identical 23-file **Modernbird-1.0.1-Public-Source.zip**. The release assets are the XPI, public source ZIP and SHA256SUMS.txt, with the release notes. Source and binary must be made available together.

From the extracted source/tag tree, using Python 3.10+:

    python3 tools/build_xpi.py --output dist/Modernbird-1.0.1.xpi

On Windows PowerShell:

    Get-FileHash -Algorithm SHA256 -LiteralPath .\dist\Modernbird-1.0.1.xpi

The deterministic builder packages an exact list of 13 runtime files plus the unmodified licence, licensing scope and attribution notice. No npm dependencies or third-party executables are required for the build. The published 1.0.0 XPI is not a substitute for the 1.0.1 release. The 1.0.1 release XPI preserves all 13 runtime members of the acceptance-tested archive byte-for-byte; only the bundled LICENSING.md corresponding-source reference was corrected before publication. All 16 packaged members match this source snapshot. The exact corresponding source is the [v1.0.1 tag](https://github.com/Glct26/Modernbird/tree/v1.0.1) and the 1.0.1 source ZIP supplied alongside the XPI at the [official release](https://github.com/Glct26/Modernbird/releases/tag/v1.0.1). ZIP compression implementation/version can affect the full archive hash; verify distributed XPI against its published checksum and source member bytes against the tagged source independently.

## Contact

For project questions, privacy requests and private security reports, contact [dev@ylcn.uk](mailto:dev@ylcn.uk). Use the official GitHub Issues section for non-sensitive issues only. See [PRIVACY.md](PRIVACY.md) and [SECURITY.md](SECURITY.md) for private reporting; never post personal data, credentials or live mailbox contents publicly.

## Security and licensing

See [SECURITY.md](SECURITY.md), [LICENSE](LICENSE), [LICENSING.md](LICENSING.md) and [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md). Modernbird project-owned material is available under MPL-2.0 to the extent that the project holds rights. The included Public Suffix List-derived material retains its upstream MPL-2.0 notices. Third-party services, trademarks and retrieved icons are not licensed by Modernbird.

Modernbird is provided as is, without warranty (see MPL-2.0). Back up your profile before installation or upgrade. Modernbird is not affiliated with or endorsed by Mozilla, Thunderbird, Betterbird, Google, DuckDuckGo or brands used to describe theme inspiration.

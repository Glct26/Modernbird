![Modernbird](assets/modernbird-banner.png)

Modernbird is an independent, open-source add-on for Thunderbird and Betterbird. It started as a few CSS changes I made for my own use and gradually grew into a more complete set of appearance and workflow customisations.

If you find Modernbird useful and would like to support its development, you can buy me a coffee.

<a href="https://www.buymeacoffee.com/glct26"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" width="160"></a>

**Current version:** 1.0.1

[Download](../../releases/latest) · [Changelog](CHANGELOG.md) · [Privacy Policy](PRIVACY.md) · [Report an Issue](../../issues)

## Features

### Mail interface

- Coordinated Light and Dark themes across the mail interface.
- Adjustable message card height from 70 to 105 pixels.
- Two-row and three-row message card layouts.
- Configurable message date and time display.
- Sender-name-only display.
- Account labels in Unified Folders, with short address, full address, display name or colour-only options.
- Optional message excerpts.
- Sender avatars with initials, local contact photos or online domain logos.
- Customised reading pane and icon-only or icon-and-text action buttons.

#### Dark appearance

![Dark mail interface](assets/screenshots/mail-dark.png)

#### Light appearance

![Light mail interface](assets/screenshots/mail-light.png)

### Themes and customisation

Choose from **22 Light and 22 Dark themes**, or build your own theme with **35 individually customisable colour settings**.

![Theme gallery](assets/screenshots/theme-gallery.png)

Customisable colours include:

- **Folders and navigation:** sidebar background, folder selection, text, icons, separators and keyboard focus.
- **Message list:** background, unread messages, hover and selection states, text and avatar colours.
- **Reading pane:** background and header text.
- **Calendar and Tasks:** selection colours.
- **Shared controls:** accent colours, primary buttons, button borders, input fields, dividers and focus indicators.
- **Application-specific buttons:** separate primary action colours for Compose, Calendar and Contacts.
- **Notifications:** background, accent, text and action button colours.

The settings page includes live previews for Inbox, Table View, Reading Pane, Compose, Calendar, Event Editor, Tasks, Address Book and New Mail Alerts.

![Theme customisation and live previews](assets/screenshots/themes-customisation.png)

### Sender avatars and logos

- Initials generated from sender names.
- Optional photos from local address books.
- Optional online domain logos using Google or DuckDuckGo.
- Configurable provider order and optional subdomain lookup.
- Automatic initials fallback when no suitable image is available.

Online Logos and local contact photos are disabled by default. Online Logos requires explicit consent and optional permissions.

Messages in native Spam/Junk folders use initials only when avatars are enabled. Modernbird does not request or reuse online logos or local contact photos for these messages.

Logos are decorative and do not verify sender identity.

### Conversations

- Conversation summaries and message lists.
- Expand and collapse individual conversation threads.
- Open the full conversation using the application's supported conversation functionality.
- Optional inclusion of saved draft replies.
- Theme-aware conversation controls.

![Conversation view](assets/screenshots/conversations.png)

### Quick Actions

Configurable actions appear when hovering over or focusing a supported message card:

- Mark as read or unread
- Reply
- Reply all
- Forward
- Archive
- Report as spam
- Delete

![Message card Quick Actions](assets/screenshots/quick-actions.png)

In supported Cards View, messages in native Spam/Junk folders display the red spam indicator. Clicking it invokes the application's native Not Spam command.

### Calendar and Tasks

Coordinated styling for calendar views, date selection, event and task editors, navigation and calendar controls.

![Calendar](assets/screenshots/calendar.png)

### Compose and Address Book

Theme-aware styling for the Compose window, message headers, toolbars, controls and Address Book.

![Compose window](assets/screenshots/compose.png)

### Notifications

- Choice between Modernbird and native application alert appearance.
- Theme-aware notification styling.
- Optional message previews.
- Optional IMAP retrieval of missing notification previews.
- User-initiated message actions.

System notifications and alert duration remain under the application's control.

![New mail notifications](assets/screenshots/notifications.png)

## Installation

1. Open the [latest release](../../releases/latest).
2. Download `Modernbird-1.0.1.xpi` from the Assets section.
3. Open Thunderbird or Betterbird.
4. Open **Add-ons and Themes**.
5. Open the settings menu and select **Install Add-on From File**.
6. Select the downloaded XPI file.
7. Review the permission warning before confirming installation.

Existing users can install 1.0.1 over 1.0.0; the extension ID and saved preferences are retained. Backing up your mail profile and verifying the published SHA-256 checksum before installation or upgrade is recommended.

Modernbird does not include a custom automatic update service. GitHub releases are installed manually.

## Settings

Open **Add-ons and Themes**, find Modernbird and open its preferences.

The settings page provides controls for:

- Ready-made and custom themes
- Individual colour overrides
- Message appearance and card layouts
- Sender avatars, contact photos and online logos
- New mail alerts and notification previews
- Sender names and account labels
- Message excerpts and conversations
- Quick Actions
- Privacy and data access

Theme and appearance settings are saved separately using **Save theme** and **Save appearance settings**.

![Modernbird settings](assets/screenshots/settings.png)

Cards View is recommended for the complete message-card experience. Table View is also supported, with some limitations.

## Compatibility

| Application | Supported version range |
| --- | --- |
| Thunderbird | 153.x–162.x |
| Betterbird | 153.x |

Comprehensive isolated Windows native acceptance for 1.0.1 passed in Thunderbird 162.0, Thunderbird 153.9.0 ESR and Betterbird 153.9.0. Additional Windows native smoke tests passed in Thunderbird 154.0, 155.0.1, 156.0.1, 157.0.1, 158.0.1, 159.0, 160.0 and 161.0. Earlier 1.0.0 builds received isolated Linux verification; no new 1.0.1 Linux/macOS acceptance was performed. Not every operating system, application build, accessibility configuration or combination of installed add-ons has been fully verified.

Some features depend on native application settings, supported views and available message metadata. Unsupported views retain native controls where applicable.

Spam classification and message movement remain under the application's control. The Not Spam action does not force messages into Inbox if the native application leaves them in a local Junk folder.

For detailed verification history and known limitations, see the [release notes](../../releases) and [CHANGELOG.md](CHANGELOG.md).

## Permissions and privacy

Modernbird uses a privileged Experiment API to customise the native application interface and provide features unavailable through standard add-on APIs.

**This gives Modernbird broad access to the mail application and its profile.** The full source code is available for inspection, and SHA-256 checksums are provided with each release.

| Permission | Purpose |
| --- | --- |
| Privileged Experiment API | Native interface styling, message actions, conversations, notifications and local contact photos |
| Storage | Store theme preferences, add-on settings and consent records locally |
| Messages Read | Optional reading of message content for missing excerpts |
| Sensitive data upload (optional) | Native permission required for authorised Online Logos requests |
| Google and DuckDuckGo site access (optional) | Retrieve domain logos from the selected provider |

Modernbird contains no telemetry, analytics, advertising or tracking. It does not collect personal data for or transmit it to its developer.

Online Logos is disabled by default. When explicitly enabled, selected providers receive eligible domains, your IP address and request timing. Full email addresses, message subjects, message bodies and attachments are not sent in logo requests.

Provider-side retention and endpoint-specific usage rights have not been confirmed. See the full privacy policy for details.

Optional MIME excerpt retrieval and missing-notification IMAP preview retrieval are disabled by default. Enabling these features can result in additional reads from your own mail server.

Native mail security and remote-content settings remain separate from Modernbird's optional logo functionality.

Read the full [Privacy Policy](PRIVACY.md) and [Security Policy](SECURITY.md) for further information.

## Source code and build

The editable source code is available in the `source/` directory. The exact corresponding source for 1.0.1 is available at [tag v1.0.1](https://github.com/Glct26/Modernbird/tree/v1.0.1) and in the Public Source ZIP from the [official release](https://github.com/Glct26/Modernbird/releases/tag/v1.0.1).

To build Modernbird locally, use Python 3.10 or later:

```sh
python3 tools/build_xpi.py --output dist/Modernbird-1.0.1.xpi
```

No npm dependencies or external build tools are required.

The distributed XPI can be verified against `SHA256SUMS.txt` provided with the release. ZIP compression implementations may affect the resulting archive checksum.

## Feedback

Bug reports and suggestions are welcome through [GitHub Issues](../../issues).

When reporting a problem, include the Modernbird version, Thunderbird or Betterbird version, operating system and steps to reproduce it.

For privacy or security concerns, contact dev (at) ylcn.uk privately.

Please do not include real email addresses, credentials, personal information or private mailbox contents in public issues.

## License

Modernbird's original project material is licensed under the Mozilla Public License 2.0 (MPL-2.0), subject to third-party licensing and attribution requirements.

- [License](LICENSE)
- [Licensing information](LICENSING.md)
- [Third-party notices](THIRD-PARTY-NOTICES.md)

Modernbird is an independent project and is not affiliated with or endorsed by Mozilla, Thunderbird, Betterbird or the companies whose services or visual styles are referenced.

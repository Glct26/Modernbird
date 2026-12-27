# Third-party notices

## Public Suffix List (PSL) — MPL-2.0

- Project: Public Suffix List contributors.
- Upstream: https://publicsuffix.org/list/
- Pinned source: https://github.com/publicsuffix/list/blob/12c041cdee5e0c1f58bbb79e9b5bb8866d556023/public_suffix_list.dat
- Exact original source is included at `third-party/publicsuffix/public_suffix_list.dat`.
- Snapshot SHA-256: `4354ae7182c0999108c563b45831db34692a7deb5c1721cff458be0be115eb0e`.
- Embedded locations: `source/logos.js` and `source/experiment.js`, between the ICANN boundary comments. Each includes 1,438 top-level rules and 5,515 remaining ICANN rules, including wildcard and exception rules. The ICANN section is transformed into ASCII IDNA labels and sets; the PRIVATE section is not embedded. All 6,953 rules in each copy match the pinned snapshot.
- License: Mozilla Public License 2.0. See https://www.mozilla.org/MPL/2.0/ and the included LICENSE text. Preserve upstream notices and modifications. The editable files containing the MPL-covered PSL material and the pinned input must remain available to recipients of an executable release; do not replace them with only compiled/minified data. See MPL sections 3.1–3.4 and the Mozilla FAQ: https://www.mozilla.org/en-US/MPL/2.0/FAQ/.

## Host and external services

The extension refers to native application interfaces and assets via Thunderbird/Betterbird chrome resources; the host client binaries are not bundled. No external JavaScript library, dependency tree, provider-logo collection or executable from another project is bundled in the verified runtime. The listed PSL material is the identified bundled third-party data; third-party trademark and service rights remain separate.

The Modernbird bird/envelope SVG is a project-specific original design. Historical decorative action, conversation, settings and contact/calendar icon paths with unresolved authorship were replaced with newly authored local vector geometry for 0.1.94.37. The host's referenced chrome:// resources remain part of the host client, not bundled assets. The project does not grant rights in third-party artwork or trademarks or claim endorsement.

Message Excerpts for Thunderbird (MPL-2.0) and Auto Profile Picture informed technical research into the documented mail APIs and caching concepts. The implementation is independent; project history records that source files and code from those add-ons were not copied. Relevant API documentation: https://webextension-api.thunderbird.net/en/esr-mv2/messages.html and https://webextension-api.thunderbird.net/en/esr-mv2/messengerUtilities.html. No code from those add-ons is redistributed as a dependency.

Google and DuckDuckGo are optional external runtime services, not code dependencies. Their service terms, caching and logo rights remain separate from the project's software license. Favicon.im is not implemented in 1.0.0. The MPL does not authorise use of any remote service or third-party artwork.

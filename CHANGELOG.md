# Changelog
## [v0.0.2] - 2026/11/7

- Added a language switcher (header) and translations: Simplified Chinese / Putonghua (`/zh-CN`), Traditional Chinese / Taiwan Guoyu (`/zh-TW`) and Vietnamese (`/vi`). English stays at `/`.
- All copy now lives in typed dictionaries under `src/i18n/dictionaries/`; `en.ts` is the source and the build fails if a translation is missing a key.
- Species and place names are localized; Latin names, port codes, the BFAR license and the "DMG Marine" brand are not.
- Chinese pages load Noto Serif/Sans SC or TC; Vietnamese subsets added for Playfair Display, Montserrat and JetBrains Mono.
- Page metadata renamed from "DM Golden" to "DMG Marine", with hreflang alternates for every language.

## [v0.0.1] - 2026/11/7

- Initial build and upload to github and netlify.
- TODO: Fix quote function to send to email.


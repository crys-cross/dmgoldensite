# Changelog
## [v0.1.0] - 2026/12/31

- New logo, a realistic eel with four shells, in the header, browser tab and phone home screen icon. It now shows in full color in the hero on every screen size. The site now says "DM Golden" instead of "DMG Marine" in every language.
- Fixed the header running off the screen on tablets. Phones and tablets now have a menu, and header buttons and product filters are easier to tap.
- Hero text is easier to read, with deeper water behind it.
- Calmer look: removed the gold specks, scale texture, depth gauge, blinking dots, card numbers and card arrows. Flatter buttons, softer shadows, and gold foil only in the hero headline.
- Added a switch to pause animation. The choice is remembered. Animation now starts on even if the device asks for reduced motion.

## [v0.0.2] - 2026/11/7

- Added a language switcher (header) and translations: Simplified Chinese / Putonghua (`/zh-CN`), Traditional Chinese / Taiwan Guoyu (`/zh-TW`) and Vietnamese (`/vi`). English stays at `/`.
- All copy now lives in typed dictionaries under `src/i18n/dictionaries/`; `en.ts` is the source and the build fails if a translation is missing a key.
- Species and place names are localized; Latin names, port codes, the BFAR license and the "DMG Marine" brand are not.
- Chinese pages load Noto Serif/Sans SC or TC; Vietnamese subsets added for Playfair Display, Montserrat and JetBrains Mono.
- Page metadata renamed from "DM Golden" to "DMG Marine", with hreflang alternates for every language.

## [v0.0.1] - 2026/11/7

- Initial build and upload to github and netlify.
- TODO: Fix quote function to send to email.


<p align="center"><img src="branding/banner.png" alt="VocabXO. Learn Words. Make Moves. Win Smarter." width="860"></p>

# VocabXO

Tic-Tac-Toe where every square costs you an English word. Made for Bangla speakers by Arafat Biswas.

**[Play in your browser](https://arafathaquebiswas.github.io/VocabXO/)** · [Downloads](https://github.com/arafathaquebiswas/VocabXO/releases/latest)

![Version](https://img.shields.io/badge/version-1.1.0-DD4B25) ![Words](https://img.shields.io/badge/words-7%2C314-0B8577) ![Code licence](https://img.shields.io/badge/code-all%20rights%20reserved-1B2A33) ![Word data licence](https://img.shields.io/badge/word%20data-CC%20BY--SA%204.0-F2B134)

Pick a square and answer a question. A right answer places your mark. A wrong one shows the meaning, and your rival moves.

<p align="center"><img src="docs/img/ask.png" width="200" alt="A question"> <img src="docs/img/explain.png" width="200" alt="The explanation after a wrong answer"> <img src="docs/img/win.png" width="200" alt="A won match"> <img src="docs/img/bangla.png" width="200" alt="Bangla and the dark theme"></p>

## What is in it

- **Twelve modes:** classic, English to Bangla, Bangla to English, synonyms, antonyms, spelling, sentences, listening, mixed, daily, practice and timed.
- **Three boards:** 3×3, 4×4 and 5×5, against three computer strengths or a friend on the same device.
- **7,314 words** with Bangla meanings, definitions, pronunciation and examples. Games that count ask only the 2,381 whose Bangla comes from a published open dictionary. The other 4,933 are marked “Not checked” and appear only in practice and in the dictionary. See [how they were made and checked](docs/VOCABULARY.md).
- **Learning:** spaced reviews, questions that follow your level, weak-word practice, saved words, daily goals, streaks and reports.
- **Rewards:** XP, coins, badges, board and mark designs, daily and weekly goals. Nothing is sold.
- **English and Bangla**, light and dark, larger text, phone to desktop, touch, mouse and keyboard.
- **Offline**, with no account, advertisements or analytics.
- **Online matches and cloud backup** are written and tested against a local emulator. They stay hidden until a server is connected.

## Where to get it

| Platform | Download | Built | Run |
|---|---|:-:|---|
| Play online (WebGL) | [Play](https://arafathaquebiswas.github.io/VocabXO/#play) | ✓ | Chrome |
| Android APK | [Download](https://github.com/arafathaquebiswas/VocabXO/releases/download/v1.1.0/VocabXO-1.1.0-android.apk) | ✓ | Android 14 and 16 emulators |
| Windows 64-bit | [Download](https://github.com/arafathaquebiswas/VocabXO/releases/download/v1.1.0/VocabXO-1.1.0-windows-x64.zip) | ✓ | Under Wine only, no real PC yet |
| macOS, Apple Silicon and Intel | [Download](https://github.com/arafathaquebiswas/VocabXO/releases/download/v1.1.0/VocabXO-1.1.0-macos-universal.zip) | ✓ | Apple M2, and Intel through Rosetta |
| Linux 64-bit | [Download](https://github.com/arafathaquebiswas/VocabXO/releases/download/v1.1.0/VocabXO-1.1.0-linux-x64.tar.gz) | ✓ | In a virtual machine only, no real PC yet |
| Google Play | Not released yet | ✓ | – |
| Apple App Store | Not released yet | No | – |
| itch.io, Game Jolt, Unity Play | Not released yet | ✓ | – |

"Built" means that the file exists and was inspected. "Run" means that the game was started and played there. Details are in the [test report](docs/TESTING.md).

## Install

- **Android:** open the APK and allow your browser or file app to install it.
- **Windows:** unpack the zip and run `VocabXO.exe`. Windows may say that it protected your PC, because the file has no paid certificate. Choose *More info*, then *Run anyway*.
- **macOS:** unpack the zip and open VocabXO. The app is not notarised, so macOS blocks it once. Allow it in *System Settings > Privacy & Security*.
- **Linux:** unpack the archive and run `./VocabXO.x86_64`.

Keys: `1`–`4` answer, `1`–`9` choose a square on the 3×3 board, arrows and `Enter` move around, `Esc` pauses.

[Words](docs/VOCABULARY.md) · [Tests](docs/TESTING.md) · [Changelog](CHANGELOG.md) · [Security](SECURITY.md)

## Limits and plans

- The word list has 7,314 entries. The goal is 10,000.
- 4,933 Bangla meanings were prepared with AI help and wait for a check by a person. Even the other 2,381 can contain mistakes from their sources. Reports are very welcome.
- Ranked results are worked out again by the rules of the database, so a changed app cannot invent points. The rules cannot see whether a person or a program answers the questions, or whether one person plays with two accounts.
- There is no iPhone version yet. It needs Xcode and an Apple Developer membership.
- Next: a check of the words by Bangla teachers, more words, online play, then iPhone.

## Licence

The code, name, logo and icon are © 2027 Arafat Biswas, [all rights reserved](LICENSE). You may play the game free of charge. The source code is not public; this repository holds the releases, the website, the word list and its documents. The word list is CC BY-SA 4.0 and the fonts are under the SIL Open Font License. Sources are listed in [docs/VOCABULARY.md](docs/VOCABULARY.md).

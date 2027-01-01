# Test report for version 1.0.0

1 January 2027, on a MacBook with an Apple M2 and 8 GB of memory, macOS 26. These are results for the published files. The APK and AAB carry the owner's signature.

## Platforms

| Platform | Built | Run and played | Not tested |
|---|---|---|---|
| Android APK | Yes, 31 MB, ARM64 and ARMv7, signed (v2 and v3) | The signed file on an Android 14 emulator: fresh install, offline start, match, Back button, dictionary, restart. Speech, Bangla, search and rotation were tested on the build before the last word update | Any real phone. Android 7 to 13, 15 and 16 |
| Android AAB | Yes, 31 MB, signed | Signature verified. 16 KB memory pages and API 36 checked | Google Play |
| WebGL | Yes, 7 MB | Chrome, desktop and phone size, on its own and inside the website: match, mouse, number keys, progress kept after reload | Firefox, Safari, Edge, a real phone |
| macOS | Yes, 41 MB zip, universal | The packed app starts and stays open as Apple Silicon and, through Rosetta, as Intel. Full play was tested in the Dev build of the same code | A real Intel Mac, other macOS versions |
| Windows 64 | Yes, 33 MB zip | No | Everything except the contents of the package |
| Linux 64 | Yes, 30 MB archive | No | Everything except the contents of the package |
| iOS | No. Xcode is not installed | No | Everything |

## Automatic tests

| Test | Result |
|---|---|
| Unit tests | 116 passed, 0 failed |
| Questions inside those tests | Every possible question of each kind has one right answer, for example 6,253 English to Bangla |
| Unchecked words | In 300 questions for each mode and level, no mode except practice asked an unchecked word, and every level and topic still had enough questions |
| All modes | 67 games: every mode, three boards, computer and friend, with restarts and a timeout. 0 errors |
| Data sent | The signed Android app used no network data in its first 40 seconds online, while other apps on the emulator did |
| Memory during that run | Stays between 17 and 24 MB of managed memory, no steady growth in three of four runs |
| Screens | 26 pictures at each of 9 sizes, 360×640 to 1920×1200, both languages, both themes, larger text. No error and no button outside the screen. Repeated at 4 sizes after the last word update. A selection was checked by eye |
| Online rules | 39 passed, 0 failed, on a local emulator |
| Online matches | Private room, ranked search and a player leaving: passed between two running copies, on a local emulator |
| Packages | Refuses a build that contains the test driver. Confirmed with such a build |

## Measured on Android (emulator)
First start about 2.8 seconds, 204 MB of memory. Real low-cost phones have not been measured.

## Found and fixed in this round
- Black screen on the Android emulator with Vulkan. Android now uses OpenGL ES 3.
- The Android Back button and number keys stopped working after an answer.
- The first answer looked selected on touch screens.
- A light strip stayed above dialogs on phones with a camera cut-out.
- Wrong or unsuitable definitions of common words, such as “dog” and “big”.

## Before calling a platform supported
Play one match on a real Android phone (an old, cheap one if possible), a Windows PC and a Linux PC, then update this table, the README and the website.

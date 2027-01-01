# Test report for version 1.1.0

1 January 2027, on a MacBook with an Apple M2 and 8 GB of memory, macOS 26. These are results for the published files. The APK and AAB carry the owner's signature. No real phone, Windows PC or Linux PC has been used yet: those platforms ran in emulators and virtual machines.

## Platforms

| Platform | Built | Run and played | Not tested |
|---|---|---|---|
| Android APK | Yes, 29 MB, ARM64 and ARMv7, signed (v2 and v3) | The signed file on Android 14 and Android 16 emulators: start, match, Back button. On Android 14 also the update from 1.0.0, which kept coins and streak. Speech, search and rotation were tested on the build before the last word update | Any real phone. Android 7 to 13, and 15 |
| Android AAB | Yes, 29 MB, signed | Installed through bundletool on the Android 14 emulator and a move played. Signature, 16 KB memory pages and API 36 checked | Google Play |
| WebGL | Yes, 7 MB | Chrome, desktop and phone size, inside the website: match, mouse, keys, progress kept after reload and after the update from 1.0.0 | Firefox, Safari, Edge, a real phone |
| macOS | Yes, 41 MB zip, universal | The packed app starts as Apple Silicon and, through Rosetta, as Intel. Full play was tested in the test build of the same code | A real Intel Mac, other macOS versions |
| Windows 64 | Yes, 33 MB zip | Under Wine 10 in a virtual machine: start, a move in a match, three starts in a row | A real Windows PC, sound and speech |
| Linux 64 | Yes, 26 MB archive | Ubuntu 22.04 in a virtual machine without a graphics card: start, question, speech command, answer, progress kept after a restart | A real Linux PC, a real graphics card, sound |
| iOS | No. Xcode is not installed | No | Everything |

## Automatic tests

| Test | Result |
|---|---|
| Unit tests | 116 passed, 0 failed |
| Questions inside those tests | Every possible question of each kind has one right answer |
| Unchecked words | In 300 questions for each mode and level, no mode except practice asked an unchecked word, and every level and topic still had enough questions |
| All modes | 67 games: every mode, three boards, computer and friend, with restarts and a timeout. 0 errors |
| Memory during that run | Stays between 15 and 21 MB of managed memory |
| Screens | 26 pictures at each of 4 sizes, both languages, both themes, larger text. No error and no button outside the screen. A selection was checked by eye |
| Online rules | 127 passed, 0 failed, on a local emulator |
| Online matches | Private room, ranked search and a player leaving: passed between two running copies, on a local emulator |
| Packages | Refuses a build that contains the test driver |

## Measured on Android (emulator)
185 MB of memory, 193 MB before. The words are ready about one second after the start on Android 14, and 3.2 seconds on Android 16 with software graphics. At rest, the home page uses about half the processor time of the match page. Real low-cost phones have not been measured.

## Network use on Android
One earlier emulator run counted 3 MB against the app's user. Two repeats counted 0 bytes, so the cause is not proven. The likely source was a library inside the app that asks Google Play services for an emoji font. Version 1.1.0 removes it and has no internet permission, so the app itself cannot open a connection.

## Found and fixed in this round
- The Linux package stopped at start inside Unity's Mono compiler in both x86-64 test environments. Whether a real PC would do the same is not known. Linux is now compiled to native code, which runs there.
- Starting programs through .NET is not possible in such a build, so speech on Linux uses another way.
- The Linux archive carried macOS file attributes, which made `tar` print warnings.
- Under Wine with Apple's Rosetta, the game closes at the second start with an error from Rosetta itself. Version 1.0.0 closes too. The same file runs under QEMU, so this is a limit of that test environment.

## Before calling a platform supported
Play one match on a real Android phone (an old, cheap one if possible), a Windows PC and a Linux PC, then update this table, the README and the website.

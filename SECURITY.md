# Security

Please report a security problem privately: on GitHub, open the **Security** tab and choose **Report a vulnerability**. Do not open a public issue for it. Only the newest version receives fixes.

- The offline game sends nothing to us and needs no account.
- Online play uses Firebase. Server rules decide what each player may read and write, and they are tested before a release.
- Signing keys and passwords are never published. Official files come only from the releases page here; compare them with `SHA256SUMS`. The Android app is signed with the certificate whose SHA-256 is `02:14:15:F6:09:44:4A:11:EB:A6:3F:8F:D7:16:AB:DF:1D:A1:78:FD:65:B3:EE:91:99:A5:E9:87:E5:5E:51:9E`.
- Ranked ratings are calculated on the players' devices, and the database checks every result against the recorded match. It cannot prove that an answer was honest.

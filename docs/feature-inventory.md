# Quantum Redoubt feature inventory

What the app does today, one line each, with the spec or code that says so. The website
draws only on this list. Tick a line once the owner has confirmed it; strike or correct a
line that is wrong.

Read against the app repository's `main` at `23bcf2c` (2026-12-14 UTC). Paths are in that
repository. The rename to Quantum Redoubt (PR #1957) is in progress, so the code still says
EFV in places; this list uses the new names (`QRD-1…`, `QRD-MASTER-1…`, `qrd`, `.qrd`).

Marks: **(opt-in)** off by default. **(Windows)** Windows only. **(built, not active)** in the
code but switched off until the first release. **(PLANNED)** not built.

## The product

- [ ] **What it is**: a desktop app that keeps files encrypted in vaults on your own disk, in standard formats that other tools open, with one app password for every vault. — `README.md`, `CLAUDE.md` § Design Values
- [ ] **Status**: version 0.2.0, not released; formats may still change before the first release. — `README.md`, `CHANGELOG.md`
- [ ] **License**: MIT or Apache-2.0. — `Cargo.toml`
- [ ] **No audit**: no paid security audit; relies on open specs, test vectors and an independent decoder. — project decision
- [ ] **Release platform**: Windows x86-64, a per-machine NSIS installer (UAC prompt) that needs WebView2. — `apps/tauri/src-tauri/tauri.conf.json`, `docs/release-checklist.md`
- [ ] **Other desktops**: Linux and macOS build from source only, without the Windows-only features. — `README.md` § Prerequisites
- [ ] **Mobile**: not a product (an Android project exists, unbuilt). (PLANNED) — `apps/tauri/src-tauri/gen/android`
- [ ] **Installer signing**: no Authenticode certificate at first, so SmartScreen warns on a manual install. — `docs/plans/app-updates.md` D9
- [ ] **Network use**: no telemetry found; the only outbound request is the update check, which you choose (daily or only when asked) and which goes to the GitHub release page. — `apps/tauri/src/lib/updates/updateWords.ts`, `tauri.conf.json` CSP
- [ ] **Signed updates (built, not active)**: an update installs only if Ed25519 (minisign) and SLH-DSA-SHAKE-256s signatures both verify and it is newer, after you click Install; release keys are made at the first release. (Windows) — `apps/tauri/src-tauri/src/updater/`, `docs/plans/pq-update-signing.md`

## App password and the key box

- [ ] **One password, every vault**: the app password opens a key box holding a random app key, which opens every vault. — `docs/design/auth-model.md`, `key-box.md`
- [ ] **Argon2id tuned per device**: a new key box is tuned to about 1 second on the device (up to 256 MiB, never below Standard). — `key-box.md` § The cost
- [ ] **Key strength presets**: Strong (RFC 9106 option 1), Standard (default, option 2), Minimum (OWASP), Custom; Test and Tune for this device. — `auth-model.md`
- [ ] **Bounded cost record**: a planted cost file can neither weaken the box nor make an unlock run for hours. — `key-box.md` (`KeyBoxCost`)
- [ ] **Generated app password**: `QRD-MASTER-1…`, 256 random bits, skips Argon2id. — `crypto-formats.md` § Key strings
- [ ] **Password change swaps the app key** by default, re-wrapping every vault in one crash-safe commit; keeping the key is a choice Strict refuses. — `auth-model.md`
- [ ] **Crash-safe key writes** through one journaled commit. — `vault-storage.md` (`root_commit`)
- [ ] **Box copies beside every vault** repair a lost or damaged box. — `auth-model.md`
- [ ] **Paced wrong guesses**: 2 seconds per wrong factor, app-wide, logged. — `apps/tauri/src-tauri/src/auth/failed_factor.rs`
- [ ] **Offline recipe** for the key box with standard tools and test vectors. — `key-box.md`, `test-vectors.md`

## Other ways in

- [ ] **App recovery phrase**: 24 BIP-39 words open the same box; "Forgot password?" uses it. — `auth-model.md` § Recovery seeds
- [ ] **Spare keys**: `AGE-SECRET-KEY-PQ-1…` strings that recover like a phrase; up to 16 ways in. — `auth-model.md`
- [ ] **Security keys** (opt-in, Windows): FIDO2 hmac-secret with PIN or fingerprint checked; can unlock and recover. — `auth-model.md` § Security keys
- [ ] **Windows Hello** (opt-in, Windows): unlock on this PC; never recovery. — `auth-model.md`
- [ ] **Automatic unlock** (opt-in, Windows): Credential Manager opens the app at launch; Strict vaults refuse it; never recovery. — `commands/automatic_unlock.rs`
- [ ] **Quick unlock** (opt-in, Windows): Hello reopens after a lock until the app closes; nothing on disk. — `commands/quick_unlock.rs`
- [ ] **Password paired with security keys, this PC's TPM, Windows Hello, or a key file** (opt-in): the password alone then opens nothing; the TPM, Hello and key-file pairings need a recovering way in first and are never recovery. — `threat-model.md`, `auth-model.md`
- [ ] **Secure-desktop password entry** (opt-in, Windows): typed on a separate desktop, straight to Rust. — `docs/plans/secure-desktop.md`
- [ ] **Confirm by re-entry**: every new secret is typed or pasted back, never a checkbox. — `auth-model.md`
- [ ] **Ways to keep a secret**: copy, copy numbered, print (no QR), or an encrypted age backup file; refused inside the app's own folders. — `secret-keeping.md`
- [ ] **Recovery reminders** (opt-in): test your phrase every 3, 6 or 12 months. — `auth-model.md`
- [ ] **Recovery offered, never forced**: declining is explicit and logged. — `recovery-offered-not-forced.md`

## Vaults: re-entry and own passwords

- [ ] **Per-vault re-entry**: a vault can ask for the password every time, or stay open until lock. — `auth-model.md`
- [ ] **Own-password vaults**: a vault with its own password and box that nothing app-level opens. — `auth-model.md`
- [ ] **Vault recovery phrase and up to 2 spare keys**, independent of the app password. — `auth-model.md`

## Locking

- [ ] **Five lock triggers**: Lock (Ctrl+Shift+L), auto-lock, window close, crash, factory reset; each logged. — `auth-model.md` § Lock model
- [ ] **Lock when away** (opt-in): when you leave the app, or after 1–60 minutes away; Windows lock or sleep also locks. — `auto_lock.rs`
- [ ] **Lockdown**: one switch: password only, every vault asks, every copy asks, 30 s clipboard, auto-lock at most a minute away; off takes the password. — `docs/plans/lockdown.md`
- [ ] **"Something leaked" guide**: replaces the factor, swaps the app key, rotates every vault. — `commands/something_leaked.rs`
- [ ] **Delete vault / factory reset** take the app password (and the vault's name). — `commands/factory_reset.rs`

## Security profiles, keys you can see, the log

- [ ] **Flexible / Balanced / Strict** per vault, Balanced by default, fine-tunable; enforced in Rust. — `security-profile.md`
- [ ] **Strict**: password every time and before any secret leaves; no sudo; deletes working copies at lock; refuses downgrades, Hello and automatic unlock; auto-lock ≤5 min; 1-minute clipboard. Security keys with PIN still allowed. — `auth/security_profile.rs`
- [ ] **Screen-capture exclusion** (opt-in per vault). — `security_profile.rs`
- [ ] **File password in one click** (configurable to ask). — `power-user-mode.md`
- [ ] **Raw database keys** (SQLCipher statement or hex) and a file's `age` recipe from Advanced, after the app password. — `power-user-mode.md`
- [ ] **Key policy**: per kind, don't ask / key window / always ask; OpenPGP secret keys, credential exports and share identities always ask. — `power-user-mode.md`
- [ ] **Sudo mode (key window)**: 5 minutes by default (1–30), ends at lock or sleep; never covers password changes, recovery changes, deletes. — `power-user-mode.md`
- [ ] **Tamper-evident key policy**: an edited or deleted policy makes everything ask. — `power-user-mode.md`
- [ ] **Clipboard**: secrets hidden from clipboard history and cleared after 1 minute by default (30 s–10 min). — `power-user-mode.md`
- [ ] **Security log** per vault: failed unlocks, secrets copied, exports, weakened settings, rotations, locks; never holds a secret, path or file name; cannot be edited from the app. — `security-log.md`
- [ ] **Sealed events** for locked vaults, folded in at next unlock; **burst warnings**; **unlock summary**; **JSON export**. — `security-log.md`
- [ ] **Activity log** (Strict or opt-in): opens, renames, decrypts by file id. — `security-log.md`

## Hardening

- [ ] **Keys sealed in memory between uses**, wiping allocator. — `hardening.md`, `heap-residue.md`
- [ ] **Process and thread DACLs** (Windows release): measured, memory reads denied. — `hardening.md`
- [ ] **WebView2 privacy**: autofill, password save and SmartScreen off; `WEBVIEW2_*` ignored. (Windows) — `hardening.md`
- [ ] **The page has no file access**; strict CSP; every dialog is Rust's. — `threat-model.md`
- [ ] **Hostile error text quoted**, never shown as the app's words. — `untrusted-error-payloads.md`
- [ ] **AI-agent explainer** at first unlock. — `README.md`

## Key exchange

- [ ] **Standard**: ML-KEM-768 + X25519 (age's `mlkem768x25519`) for the key box, recovery files and log seals. — `keys-and-formats.md`
- [ ] **High** (opt-in): ML-KEM-1024 + X448 for those three; shares and key groups stay Standard. — `key-box.md`
- [ ] **ML-KEM-1024 + P-384** option. (PLANNED) — `docs/plans/mlkem1024p384-opt-in.md`

## Stored formats

- [ ] **Default: age with its scrypt recipient**, passphrase = the file's `QRD-1…` key; stock `age -d` opens it. — `crypto-formats.md`
- [ ] **Top tier**: age scrypt, age post-quantum, AES Crypt v3; files move freely among them. — `enums.rs`
- [ ] **Per vault default, "Add with…" per add.** — `crypto-formats.md`
- [ ] **Keep native**: MSO (agile), ODF, ZIP (AES-256), 7z, OpenPGP stored in their own encryption, opening in their own programs. — `native_type.rs`
- [ ] **Stored files named by format** (`data.age`, `data.aes`, `data.docx`…). — `vault-storage.md`
- [ ] **No accidental downgrade**: confirm, log, refused in Strict; tier counts the weakest recipient. — `crypto-formats.md`, `recipient_tier.rs`
- [ ] **Classic age (X25519) retired**: old files open; any rewrite stores the default. — `retire-classic-recipients.md`
- [ ] **Round-trip check** for PDF, MSO, ODF, ZIP, 7z, OpenPGP before commit. — `crypto-formats.md`
- [ ] **Tamper check**: stored bytes checked against a BLAKE3 hash before decrypting. — `payload-integrity.md`
- [ ] **Per-file key**: `QRD-1…`, 256 CSPRNG bits, Bech32m with checksum, 63 characters. — `crypto-formats.md` § Key strings
- [ ] **Rotate a file's key** as a new version. — `commands/versioning.rs`

## Bringing old files in

- [ ] **Outside age** (scrypt, X25519, post-quantum) and **AES Crypt v0–v3**: opened, proven whole, re-keyed under a fresh key; v0–v2 come in as v3. — `container_import.rs`
- [ ] **Keep for the team** (opt-in, age and AES Crypt): original bytes kept so other recipients can still open them. — `crypto-formats.md`
- [ ] **age to `ssh-ed25519`**: opened with your OpenSSH key, always re-keyed; `ssh-rsa` refused. — `ssh_identity.rs`
- [ ] **Batch re-key** of many outside age files with one key. — `commands/container_batch.rs`
- [ ] **MSO (agile, 2007) and ODF**: Upgrade native, Preserve or Strip; 2007 upgrades to agile. — `native-format-fidelity.md`
- [ ] **Office 97–2003**: Preserve (default) or Strip; Excel XOR Preserve only. — `preservation-wrap.md`
- [ ] **Legacy ODF profiles**: Upgrade native to the current profile (LibreOffice 24.8+). — `native-format-fidelity.md`
- [ ] **PDF**: Preserve or Strip; no PDF encryption written; asks before stripping a signed PDF. — `native-format-fidelity.md`
- [ ] **ZIP (AES or ZipCrypto) and 7z**: Upgrade native (AES-256 ZIP), Preserve or Strip. — `proven_import.rs`
- [ ] **OpenPGP**: password messages Upgrade native, Preserve or Strip; messages to your own key opened with it. — `openpgp_receive.rs`
- [ ] **Add as it is (locked)** for encryption the app can't open. — `preservation-wrap.md`
- [ ] **Update a preserved file from a re-saved copy.** — `commands/resaved_copy.rs`
- [ ] **Plain files** in no native format get a wrap sheet. — `docs/plans/keep-format-picker.md`
- [ ] **Original password history**: kept per file, copyable, forgettable (app password). — `preservation-wrap.md`, `commands/credentials.rs`
- [ ] **Duplicate check on add.** — `docs/accessibility.md`

## Everyday use

- [ ] **Three places**: Vault, Working copies, Recycle Bin (Ctrl+1–3). — `docs/accessibility.md`
- [ ] **Add** (Ctrl+O), **drag and drop** (as one archive). — `drop_add.rs`
- [ ] **Add as one archive**: ZIP, tar or 7z, optional compression; open, unpack, edit members. — `commands/package_*.rs`
- [ ] **Folders** (encrypted folder list, merged across devices), **tags and collections**, **search** (text or regex, all folders, inside archives), sort, group, row details. — various
- [ ] **Location bar** (Ctrl+L), **Go to palette** (Ctrl+K), Back/Forward, **bookmarks**. — `location-bar.md`
- [ ] **File Info**, **versions** (decrypt, copy password, revert, purge any version). — `version-lifecycle.md`
- [ ] **Working copies** open in your usual apps; edits save back as a new version. — `vault-storage.md`
- [ ] **Working-copy cleanup at lock**: Leave (default), Delete or Re-encrypt. — `security_profile.rs`
- [ ] **No working folder in a cloud-synced folder** unless you allow it. — `cloud_sync.rs`
- [ ] **Decrypt out** (bulk decrypts past 50 in 10 min ask), **Copy age command**, **Open in terminal**. — `commands/decrypt.rs`
- [ ] **Recycle Bin** (auto-empty optional), **Shred** (opt-in). — `routes/settings/recycle-bin`
- [ ] **Health page**: mismatched content, what this PC keeps (BitLocker, pagefile, index, thumbnails), folder layout. — `routes/settings/health`
- [ ] **Rebuild database** from sidecars; **recovery caveats** offer Recover anyway / Skip / Cancel. — `vault-storage.md` § 6
- [ ] **Multiple windows** (Ctrl+N), **menu bar** (F10), **jump list**. — `multi-window.md`, `menu-bar.md`
- [ ] **Keyboard first**: shortcut list (? or F1), F6 regions, type-ahead; NVDA the main screen reader target. — `docs/accessibility.md`
- [ ] **Simple mode**: advanced settings hidden by default, nothing gated; **setting-source labels**; **notifications** All or Problems only. — `CLAUDE.md` § Simple mode
- [ ] **Light theme only**. — `docs/accessibility.md`
- [ ] **Smallest window 320×480.** — `tauri.conf.json`

## Storage, libraries, settings

- [ ] **Vault**: its own id, keys, settings; **library**: a folder with its key box, vaults, settings. — `libraries.md`
- [ ] **Multiple libraries** (opt-in), several unlocked at once, move a library, not-connected detection, bring in, forget, delete. — `libraries.md`
- [ ] **Sidecars win over caches**; sidecars bound to their place; a copied vault opens and rebuilds. — `vault-storage.md`
- [ ] **Sharding** 1–3 levels, changeable. — `vault-storage.md` § 5b
- [ ] **Move the key store or data store** to another drive (advanced); vault won't open without it; lock screen names the drive; moved store proven, locating it takes the typed password; refused inside a cloud-synced folder. — `vault-storage.md` § 5, `commands/store_move.rs`
- [ ] **Saved settings sets** (up to 64), restore via preview, export/import `.json` with no secrets. — `saved-settings.md`

## Backup and restore

- [ ] **Backup sets**: encrypted copies, byte for byte, to another drive, network share or cloud folder; no new key. — `routes/settings/backup`, `formats/backup-sets.md`
- [ ] **Keep keys apart** (recommended, opt-in): keys to a second place. — `backup-recovery.md` D2
- [ ] **Snapshots** with signed manifests, changes only. — `backup-sets.md`
- [ ] **Schedule**: hourly, daily (default), weekly, manual; runs while the app is open and unlocked. — `backup_scheduler.rs`
- [ ] **Retention**: latest only, 7/30/90 days, 1 year thinned (default), forever; less backed up takes the password. — `backup/prefs.rs`
- [ ] **Brake**: prune pauses after a run replaced over half the files (≥100), a clock jump, or a long gap. — `backup/retention.rs`
- [ ] **Pins** (Keep this backup), auto-pinned at a key rotation. — `commands/backup_snapshots.rs`
- [ ] **Daily check** (1/30 a day), Check now, **monthly test restore** of 5 files. — `daily_check.rs`, `backup_test_restore.rs`
- [ ] **Online-only cloud copies** checked only if you allow downloads. — `BackupOnlineOnlyRow.svelte`
- [ ] **Exclusions**, remove from backups, re-create a set, split across small drives, emergency copy from a failing disk, install backup, printable recovery card. — `commands/backup_*.rs`
- [ ] **Restore**: whole vault (old one set aside), folder, one file or version, deleted files; preview counts first; repair damaged files from backup; restore at first launch. — `backup_restore.rs`, `fileRestore.ts`
- [ ] **Damage never propagates**: a file failing its own hash never replaces a good copy. — `backup-recovery.md` D22

## Sync between devices

- [ ] **No built-in sync**; a library in a third-party sync folder is handled: conflict copies resolved or listed, folder list merged, a key change made apart merged. — `vault-storage.md` § 5c
- [ ] **Item-count warning** for synced libraries. — `libraryLocation.ts`

## Sharing

- [ ] **Shares**: one age file holding a ZIP (or tar, 7z) and manifest; stock `age` and unzip open it; `.qrd` is the claimed file type. — `crypto-formats.md` § Share files
- [ ] **Password shares**: fresh 260-bit password, never stored, also as a QR code. **Key shares**: `age1pq1…` keys. — `crypto-formats.md`
- [ ] **Other seals**: armored age, OpenPGP (password or PQ keys only), AES Crypt v3, password 7z with hidden names; one-file-each PDF/MSO/ODF/AES Crypt. — `crypto-formats.md`, `share/single.rs`
- [ ] **A share never carries** a file's key, id or path; padded size. — `crypto-formats.md`
- [ ] **Retired share targets**: classic age, SSH and classic OpenPGP keys. — `retire-classic-recipients.md`
- [ ] **Signed shares** (opt-in): ML-DSA-65+Ed25519 OpenPGP and/or Ed25519. — `share/signing.rs`
- [ ] **Share friction**: never one click; an unchecked key takes the password. — `CLAUDE.md`
- [ ] **Vault share address** for receiving. — `crypto-formats.md`
- [ ] **Copy or move to another vault** with fresh keys, no plaintext on disk. — `copy_to_vault.rs`
- [ ] **Export as OpenPGP** to a password or PQ keys. — `openpgp_export.rs`
- [ ] **Key groups** (opt-in): one PQ age identity opens every file in the group; rotatable. — `commands/key_groups.rs`
- [ ] **Own OpenPGP keys**: make v6 post-quantum keys, import, expire, revoke, export. — `openpgp_own_keys.rs`
- [ ] **SSH keys**: import Ed25519 and export; no generation. — `ssh_own_keys.rs`

## Exports and opening without the app

- [ ] **Credential export**: KDBX 4 (default), Bitwarden JSON or Proton Pass; one kind per file; typed password every time; fresh 256-bit passphrase to the clipboard; read back and checked. — `crypto-formats.md` § Credential export files
- [ ] **Shard package**: one file's ciphertext + metadata + `RECOVERY.txt`. — `formats/shard-packages.md`
- [ ] **CLI (`qrd`)**: format detection, open a file, a shard package or a share, export a whole vault, print the recipe, verify backup sets; secrets from the terminal only. — `apps/cli/src/main.rs`
- [ ] **Python recovery script**: no app code; opens the box from password or phrase and exports a file, vault, backup, share, shard, key groups, settings, credential exports, security log. — `scripts/recover_without_efv.py`
- [ ] **Stock tools**: age 1.3.0+ (or older age with `age-plugin-pq`), AES Crypt, Office, LibreOffice, 7-Zip, GnuPG. — `recover-without-efv.md`
- [ ] **Test vectors and outside readers**: known answers for every derivation and format; KeePassXC, LibreOffice and the official AES Crypt program checked. — `test-vectors.md`, `independent-reader-gates.md`

## Honest limits

- [ ] Software or an AI agent running as you can do anything you can while unlocked; with defaults it can copy every file password (logged, not stopped).
- [ ] Re-entry is a gate, not separate encryption (except own-password vaults).
- [ ] Working copies are plaintext; Windows keeps traces (index, thumbnails, pagefile); Delete unlinks, doesn't overwrite.
- [ ] Keyloggers see a typed password unless the secure desktop is on.
- [ ] A weak password falls to offline guessing at the Argon2id cost.
- [ ] Administrators can read process memory.
- [ ] Anyone who can write your files can delete vaults or logs, or roll the folder back.
- [ ] Windows Hello and TPM pairings rest on RSA-2048 (not post-quantum).
- [ ] Old copies of the key box keep old reach after a password change.
- [ ] File counts, sizes, dates and formats are visible; library names are readable before unlock.
- [ ] No deniability or duress passwords.
- [ ] Hardening is Windows-only.
- [ ] No PDF encryption at rest; preserved files have no search or preview; Excel XOR and 7z preserve proofs are weak.
- [ ] Bitwarden and Proton Pass imports not run live (KeePassXC was).
- [ ] Backups run only while the app is open and unlocked; a cloud backup without keys apart holds the key box.
- [ ] Shred is best effort on SSDs and synced copies.
- [ ] The CLI and script skip the app's policies (by design).

## Not built

Ideas (`docs/ideas/`): scoped agent access, archive folders, Cobblestone-256, containers,
device link, empty vault, whole-vault duplicate finder, organizer agent, photo metadata
removal, remote storage, SSH interconnect, Syncthing, zstd, multi-user/server.
Plans: Reader app, find vaults on device, typed notes, mounted filesystem, accessibility
settings, ML-KEM-1024 + P-384, security keys on other OSes, mobile windows, dark theme,
phone-density restyle.

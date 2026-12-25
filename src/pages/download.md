---
title: Download
description: Download Sankasi OS 0.1.0 Alpha 14, pre-release v0.1.0-alpha.14. An early alpha to try in a virtual machine or on a spare machine.
---

# Download

<div className="sk-note">

**Early alpha: not for daily use.** Things will break, and an update may need a reinstall. Try it in a virtual machine or on a spare machine, never on a computer whose data you need.

</div>

## Sankasi OS 0.1.0 Alpha 14

Released on DATE-TBD (set by website-release.sh). Read the [release notes](https://github.com/Sankasi/sankasi-os/releases/tag/v0.1.0-alpha.14) for what works and the known issues, or see every [release](/releases) so far.

| File | Size | What it is |
| --- | --- | --- |
| [`sankasi-os-0.1.0-alpha.14-amd64.iso`](https://github.com/Sankasi/sankasi-os/releases/download/v0.1.0-alpha.14/sankasi-os-0.1.0-alpha.14-amd64.iso) | SIZE-TBD MiB (BYTES-TBD bytes) | Installer ISO for 64-bit PCs (UEFI and legacy BIOS) |
| [`SHA256SUMS`](https://github.com/Sankasi/sankasi-os/releases/download/v0.1.0-alpha.14/SHA256SUMS) | | Checksums of the release files |
| [`SHA256SUMS.asc`](https://github.com/Sankasi/sankasi-os/releases/download/v0.1.0-alpha.14/SHA256SUMS.asc) | | Signature of the checksums |
| [`sankasi-os-0.1.0-alpha.14-debs-amd64.tar`](https://github.com/Sankasi/sankasi-os/releases/download/v0.1.0-alpha.14/sankasi-os-0.1.0-alpha.14-debs-amd64.tar) | TARSIZE-TBD MiB | All `.deb` packages of this release (amd64, Debian 13, trixie) |

SHA256 of the ISO:

```text
SHA256-TBD (set by website-release.sh)
```

<div style={{display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap"}}>

<a className="button button--primary button--lg" href="https://github.com/Sankasi/sankasi-os/releases/download/v0.1.0-alpha.14/sankasi-os-0.1.0-alpha.14-amd64.iso">Download the ISO (SIZE-TBD MiB)</a>

<a href="https://github.com/Sankasi/sankasi-os/releases/tag/v0.1.0-alpha.14"><img src="https://img.shields.io/github/v/release/Sankasi/sankasi-os?label=release" alt="release" height="20" /></a>

<a href="https://github.com/Sankasi/sankasi-os/releases"><img src="https://img.shields.io/github/downloads/Sankasi/sankasi-os/total?label=downloads" alt="downloads" height="20" /></a>

</div>

## Check the download

The checksums are signed with the Sankasi OS Archive Signing Key:

```text
Sankasi OS Archive Signing Key <archive@sankasi.com>
239F 60F8 91F1 D094 3F8D  4119 3FF8 7004 080E 7061
```

On Linux, with the ISO, `SHA256SUMS` and `SHA256SUMS.asc` in one folder:

```bash
curl -fsSLO https://sankasi.com/keys/sankasi-archive-keyring.asc
gpg --import sankasi-archive-keyring.asc
gpg --verify SHA256SUMS.asc SHA256SUMS
sha256sum -c SHA256SUMS --ignore-missing
```

`gpg --verify` must say **Good signature from "Sankasi OS Archive Signing Key"** and show the fingerprint above, and `sha256sum` must print `sankasi-os-0.1.0-alpha.14-amd64.iso: OK`. If either check fails, do not use the file.

To check only the checksum on macOS, run `shasum -a 256 sankasi-os-0.1.0-alpha.14-amd64.iso`; on Windows, run `certutil -hashfile sankasi-os-0.1.0-alpha.14-amd64.iso SHA256`. Compare the result with the SHA256 above.

## Try it

- **In a virtual machine:** create a 64-bit Linux VM with UEFI firmware, 4 GB of memory and a 32 GB disk, attach the ISO and start it.
- **On a spare machine:** make a USB stick as shown below, then boot from it.

The installer starts on its own. The [install guide](/docs/install) has the steps.

## Make the USB stick

You need a USB stick of 4 GB or more. **Writing erases everything on the stick.** balenaEtcher and Rufus are free programs made by other people; they are not part of Sankasi OS.

1. Download the ISO above and [check it](#check-the-download).
2. Install a writing program: <a href="https://etcher.balena.io/" target="_blank" rel="noopener noreferrer">balenaEtcher</a> (Windows, Mac and Linux; recommended), or on Windows <a href="https://rufus.ie/en/" target="_blank" rel="noopener noreferrer">Rufus</a>.
3. Write the ISO to the stick. In balenaEtcher: Flash from file, choose the ISO, Select target, choose the stick, Flash. In Rufus: choose the stick and the ISO, press START, and when Rufus asks how to write it choose **DD Image mode** (not ISO Image mode); that writes the ISO the same way our own tests do.

Then restart the computer with the stick in and pick it from the boot menu (F12, F9, Esc or Del on most PCs).

## Tested hardware

| Hardware | Status |
| --- | --- |
| ASUS Zenbook S14 UX5406AA (Intel Core Ultra 9 386H) | Main test laptop for this alpha; installs from a USB stick in UEFI mode |
| Laptop with Intel UHD 620 graphics | Test machine; the compositor fell back to CPU drawing on some builds |
| Desktop PC with an NVIDIA RTX 2060 | Runs; the compositor may fall back to CPU drawing |
| Dell Latitude 7300 (Intel UHD 620) | Installed with an early December build; not tried again with alpha.14 |

## Update from alpha.13

alpha.13 cannot update by itself. If your alpha.13 desktop starts and its apps are there, follow the steps in the release notes once; the same steps work from a text console (Ctrl+Alt+F3) if alpha.13 ended on a black screen after automatic login. If alpha.13 has no Dock, Settings or Store, install alpha.14 from the ISO. From alpha.14 on, updates come through the Store or `sudo apt update && sudo apt full-upgrade`. See [Install](/docs/install#stay-up-to-date).

## Help and feedback

- Ask questions and tell us how it runs on your machine on [Discord](https://discord.gg/kv3cA8s4N).
- Report bugs on [GitHub](https://github.com/Sankasi/sankasi-os/issues). Include your hardware and the output of `sankasi-logs`.

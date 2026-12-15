---
title: Download
description: Download Sankasi OS 0.1.0 Alpha 10, pre-release v0.1.0-alpha.10. An early alpha to try in a virtual machine or on a spare machine.
---

# Download

<div className="sk-note">

**Early alpha: not for daily use.** Things will break, and an update may need a reinstall. Try it in a virtual machine or on a spare machine, never on a computer whose data you need.

</div>

## Sankasi OS 0.1.0 Alpha 10

Released on 15 December 2026. Read the [release notes](https://github.com/Sankasi/sankasi-os/releases/tag/v0.1.0-alpha.10) for what works and the known issues, or see every [release](/releases) so far.

| File | Size | What it is |
| --- | --- | --- |
| [`sankasi-os-0.1.0-alpha.10-amd64.iso`](https://github.com/Sankasi/sankasi-os/releases/download/v0.1.0-alpha.10/sankasi-os-0.1.0-alpha.10-amd64.iso) | 1441 MiB (1,511,313,408 bytes) | Installer ISO for 64-bit PCs (UEFI and legacy BIOS) |
| [`SHA256SUMS`](https://github.com/Sankasi/sankasi-os/releases/download/v0.1.0-alpha.10/SHA256SUMS) | | Checksums of the release files |
| [`SHA256SUMS.asc`](https://github.com/Sankasi/sankasi-os/releases/download/v0.1.0-alpha.10/SHA256SUMS.asc) | | Signature of the checksums |
| [`sankasi-os-0.1.0-alpha.10-debs-amd64.tar`](https://github.com/Sankasi/sankasi-os/releases/download/v0.1.0-alpha.10/sankasi-os-0.1.0-alpha.10-debs-amd64.tar) | 428 MiB | All `.deb` packages of this release (amd64, Debian 13, trixie) |

SHA256 of the ISO:

```text
e9cb3faa049e524eb783e89e797341e5b0dd4208eb5f57ec1cff4dbe56310d51
```

<div style={{display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap"}}>

<a className="button button--primary button--lg" href="https://github.com/Sankasi/sankasi-os/releases/download/v0.1.0-alpha.10/sankasi-os-0.1.0-alpha.10-amd64.iso">Download the ISO (1441 MiB)</a>

<a href="https://github.com/Sankasi/sankasi-os/releases/tag/v0.1.0-alpha.10"><img src="https://img.shields.io/github/v/release/Sankasi/sankasi-os?label=release" alt="release" height="20" /></a>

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

`gpg --verify` must say **Good signature from "Sankasi OS Archive Signing Key"** and show the fingerprint above, and `sha256sum` must print `sankasi-os-0.1.0-alpha.10-amd64.iso: OK`. If either check fails, do not use the file.

To check only the checksum on macOS, run `shasum -a 256 sankasi-os-0.1.0-alpha.10-amd64.iso`; on Windows, run `certutil -hashfile sankasi-os-0.1.0-alpha.10-amd64.iso SHA256`. Compare the result with the SHA256 above.

## Try it

- **In a virtual machine:** create a 64-bit Linux VM with UEFI firmware, 4 GB of memory and a 32 GB disk, attach the ISO and start it.
- **On a spare machine:** write the ISO to a USB stick of 2 GB or more with a tool such as balenaEtcher, or `dd` on Linux, then boot from the stick.

The installer starts on its own. The [install guide](/docs/install) has the steps.

## Tested hardware

| Hardware | Status |
| --- | --- |
| Dell Latitude 7300 (Intel UHD 620) | Installs and runs |
| Desktop PC with an NVIDIA RTX 2060 | Installs and runs; the compositor may fall back to CPU drawing |

## Help and feedback

- Ask questions and tell us how it runs on your machine on [Discord](https://discord.gg/kv3cA8s4N).
- Report bugs on [GitHub](https://github.com/Sankasi/sankasi-os/issues). Include your hardware and the output of `sankasi-logs`.
- Build it yourself from the [source code](https://github.com/Sankasi/sankasi-os).

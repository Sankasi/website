---
slug: check-iso-download-sha256-gpg
title: "How to check an ISO download with SHA256 and GPG"
description: "Check the Sankasi OS ISO before you install it: compare the SHA256 checksum on Linux, macOS or Windows, and verify the GPG signature."
date: 2026-12-31
tags: [alpha]
---

Before you install an operating system, make sure the file you downloaded is the file that was published. This guide shows how to check a Sankasi OS ISO with a SHA256 checksum and a GPG signature. It takes a few minutes.

Sankasi OS is an **early alpha**, not ready for daily use. A good check tells you the file is genuine. It does not tell you the system is ready for your main computer.

{/* truncate */}

## What the two checks do

- A **SHA256 checksum** is a long fingerprint of a file. If even one byte of your copy differs, the fingerprint differs. This catches broken or altered downloads.
- A **GPG signature** shows that the list of checksums was signed with the project's key. This matters because someone who could swap the ISO might also swap the checksum next to it.

The checksum is quick. Doing both is better.

## What you need

The examples use Sankasi OS 0.1.0 Alpha 17, released on 31 December 2026. A newer release may be out when you read this, so take the file names and values from the [download page](/download).

Download these three files into one folder:

- `sankasi-os-0.1.0-alpha.17-amd64.iso`, the installer (about 1.9 GB)
- `SHA256SUMS`, the list of checksums
- `SHA256SUMS.asc`, the signature of that list

## Verify the signature and checksum on Linux

Open a terminal in that folder. First, get the public key and import it:

```bash
curl -fsSLO https://sankasi.com/keys/sankasi-archive-keyring.asc
gpg --import sankasi-archive-keyring.asc
```

Then verify the signature, and after that the checksum:

```bash
gpg --verify SHA256SUMS.asc SHA256SUMS
sha256sum -c SHA256SUMS --ignore-missing
```

The first command must say **Good signature from "Sankasi OS Archive Signing Key"** and show this fingerprint:

```text
239F 60F8 91F1 D094 3F8D  4119 3FF8 7004 080E 7061
```

GPG may also warn that the key is not certified with a trusted signature. That means you have not marked the key as trusted on your computer, so compare the whole fingerprint yourself.

The second command must print `sankasi-os-0.1.0-alpha.17-amd64.iso: OK`. The `--ignore-missing` option skips listed files that you did not download.

## Check the checksum on macOS

In Terminal, go to the folder and run:

```bash
shasum -a 256 sankasi-os-0.1.0-alpha.17-amd64.iso
```

Compare the result with the SHA256 value shown on the [download page](/download).

## Check the checksum on Windows

Open Command Prompt in the folder and run:

```bat
certutil -hashfile sankasi-os-0.1.0-alpha.17-amd64.iso SHA256
```

Compare the result with the value on the download page. Capital and small letters do not matter.

The macOS and Windows commands check only the checksum, not the signature.

## If a check fails

Do not use the file. Delete it and download it again from the [download page](/download). Check that the ISO and `SHA256SUMS` come from the same release, because each release has its own values.

If it still fails, [report it on GitHub](https://github.com/Sankasi/sankasi-os/issues) or ask on [Discord](https://discord.gg/kv3cA8s4N).

## Next: try it safely

Start in a virtual machine or on a spare machine whose data you do not need. Alpha 17 has known problems: for example, a wallpaper change or the first app start can cause a short stop, and with two monitors on two graphics chips only one works. The [release notes](https://github.com/Sankasi/sankasi-os/releases/tag/v0.1.0-alpha.17) have the full list.

The [install guide](/docs/install) has the next steps, and [how to try it safely](/blog/try-sankasi-os) walks through a virtual machine.

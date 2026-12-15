---
sidebar_position: 2
title: Install
---

# Install

:::warning[Early alpha]

Sankasi OS 0.1.0 Alpha 1 is an early alpha, not for daily use. Try it in a virtual machine or on a spare machine.

:::

## Get the ISO

Download `sankasi-os-0.1.0-alpha.10-amd64.iso` from the [Download](/download) page and check it there with `SHA256SUMS` and its signature.

## Start the installer

1. **Virtual machine:** create a 64-bit Linux VM with UEFI firmware, at least 4 GB of memory and a 32 GB disk, and attach the ISO as its CD/DVD drive. **Spare machine:** write the ISO to a USB stick of 2 GB or more (balenaEtcher, or `sudo dd if=sankasi-os-0.1.0-alpha.10-amd64.iso of=/dev/sdX bs=4M status=progress` on Linux, where `/dev/sdX` is the stick), then boot from it.
2. The installer starts on its own. Choose the language, the disk, the time zone and Wi-Fi, and create your account.
3. Restart when it is done and remove the ISO or the stick.

Questions and reports are welcome on [Discord](https://discord.gg/kv3cA8s4N) and [GitHub](https://github.com/Sankasi/sankasi-os/issues).

## What to expect

Sankasi OS installs on real laptops today, but it is early development software. It is not ready for daily use. Install it only on a machine whose data you have backed up, or on a spare machine.

## Hardware tested so far

| Hardware | Status |
| --- | --- |
| Dell Latitude 7300 (Intel UHD 620) | Installs and runs |
| Desktop PC with an NVIDIA RTX 2060 | Installs and runs; the compositor may fall back to CPU drawing |

Other hardware has not been tested yet. This list will grow as more machines are tried.

## Stay up to date

Watch the [Download](/download) page, follow the project on [GitHub](https://github.com/Sankasi), or join [Discord](https://discord.gg/kv3cA8s4N).

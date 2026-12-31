---
sidebar_position: 2
title: Install
description: "Install the Sankasi OS early alpha in a virtual machine or on a spare PC: what you need, how to start the installer and the hardware tested so far."
---

# Install

:::warning[Early alpha]

Sankasi OS 0.1.0 Alpha 17 is an early alpha, not for daily use. Try it in a virtual machine or on a spare machine.

:::

## Get the ISO

Download `sankasi-os-0.1.0-alpha.17-amd64.iso` from the [Download](/download) page and check it there with `SHA256SUMS` and its signature.

## Start the installer

1. **Virtual machine:** create a 64-bit Linux VM with UEFI firmware, at least 4 GB of memory and a 32 GB disk, and attach the ISO as its CD/DVD drive. **Spare machine:** write the ISO to a USB stick of 4 GB or more (see [Try it](/download#try-it): balenaEtcher or Rufus, or `sudo dd if=sankasi-os-0.1.0-alpha.17-amd64.iso of=/dev/sdX bs=4M status=progress` on Linux, where `/dev/sdX` is the stick), then boot from it.
2. The installer starts on its own. Choose the language, the disk, the time zone and Wi-Fi, and create your account.
3. Restart when it is done and remove the ISO or the stick.

Questions and reports are welcome on [Discord](https://discord.gg/kv3cA8s4N) and [GitHub](https://github.com/Sankasi/sankasi-os/issues).

## What to expect

Sankasi OS installs on real laptops today, but it is early development software. It is not ready for daily use. Install it only on a machine whose data you have backed up, or on a spare machine.

## Hardware tested so far

| Hardware | Status |
| --- | --- |
| ASUS Zenbook S14 UX5406AA (Intel Core Ultra 9 386H, 2880x1800 OLED) | Main test laptop for alpha.14; installs from a USB stick in UEFI mode |
| Laptop with Intel UHD 620 graphics | Test machine for alpha.14; on some builds the compositor fell back to CPU drawing |
| Desktop PC with an NVIDIA RTX 2060 (4K, 144 Hz) | Runs; the compositor may fall back to CPU drawing |
| Desktop PC with AMD graphics | Used to build and test; not an install report |

Other hardware has not been tested yet. Tell us how it runs on yours. This list will grow as more machines are tried.

## Stay up to date

Installed systems get updates from signed files that are published with each release. Open the **Store** and check the Updates tab, or run in Terminal:

```bash
sudo apt update && sudo apt full-upgrade
```

The update source is `https://apt.sankasi.com/`.

**Coming from alpha.13?** Its update source was a placeholder, so alpha.13 cannot update by itself. If your alpha.13 desktop starts and its apps are there, follow the [steps in the release notes](https://github.com/Sankasi/sankasi-os/releases/tag/v0.1.0-alpha.14) once. The same steps work from a text console (Ctrl+Alt+F3), so they also help if alpha.13 ended on a black screen after automatic login; if it has no Dock, Settings or Store, install alpha.14 from the ISO instead.

Watch the [Download](/download) page, follow the project on [GitHub](https://github.com/Sankasi), or join [Discord](https://discord.gg/kv3cA8s4N).

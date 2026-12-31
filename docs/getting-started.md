---
sidebar_position: 3
title: Getting Started
slug: /getting-started
description: "Getting started with the Sankasi OS alpha: download and verify the ISO, install in a virtual machine or from USB, log in, set up and update."
---

# Getting Started

This guide walks you through downloading Sankasi OS, verifying the image, installing it in a virtual machine or on a USB stick, logging in for the first time, completing the Welcome setup, and keeping your system up to date.

:::warning[Early alpha]

Sankasi OS 0.1.0 Alpha 17 is early development software. Try it in a virtual machine or on a spare machine whose data you have backed up.

:::

## Download the ISO

Download `sankasi-os-0.1.0-alpha.17-amd64.iso` from the [Download](/download) page.

## Verify the download

On the [Download](/download) page you will also find `SHA256SUMS` and its GPG signature. Verify the checksum matches:

```bash
sha256sum -c SHA256SUMS --ignore-missing
```

Optionally verify the signature:

```bash
gpg --verify SHA256SUMS.asc SHA256SUMS
```

If the checksum or signature does not match, delete the ISO and download it again.

## Install in a virtual machine

1. Create a new 64-bit Linux VM with **UEFI firmware**, at least **4 GB RAM** and a **32 GB disk**.
2. Attach the ISO as the CD/DVD drive and boot from it.
3. The installer starts automatically. Follow the steps below.

### Recommended VM settings

| Setting | Value |
| --- | --- |
| Firmware | UEFI |
| Memory | 4 GB or more |
| Disk | 32 GB or more |
| Graphics | VirtIO-GPU or VMware SVGA |
| Network | NAT or bridged |

## Install from a USB stick

1. Write the ISO to a USB stick of at least **4 GB**:

   ```bash
   # Linux/macOS — replace /dev/sdX with your stick
   sudo dd if=sankasi-os-0.1.0-alpha.17-amd64.iso of=/dev/sdX bs=4M status=progress conv=fsync
   ```

   Or use [balenaEtcher](https://etcher.io/) for a graphical option on any platform.

2. Boot the target machine from the USB stick. You may need to disable Secure Boot or change the boot order in your firmware settings.
3. The installer starts automatically.

## Run the installer

The installer guides you through four screens:

![Installer welcome screen](/img/screens/installer-welcome.webp)

1. **Language** — choose your preferred language.
2. **Installation type** — erase the entire disk or install alongside another operating system.
3. **Account** — enter your full name, username, password and computer name.
4. **Review** — confirm your choices and start the installation.

When the installer finishes, restart the machine and remove the ISO or USB stick.

## First login

After rebooting, the greeter shows your user account. Enter your password and press Enter to log in.

![Desktop after first login](/img/screens/getting-started-desktop.png)

You land on the desktop with the top bar, launcher and core apps ready to use.

## Complete the Welcome app

The Welcome app opens automatically on first login. It walks you through initial setup in seven steps:

1. **Language** — confirm or change the display language.
2. **Keyboard** — select your keyboard layout.
3. **Appearance** — choose light or dark mode.
4. **Wallpaper** — pick a desktop background.
5. **Accessibility** — enable screen reader, high contrast or text scaling.
6. **Privacy** — review telemetry and location settings.
7. **Wi-Fi** — connect to a wireless network.

![Welcome language step](/img/screens/getting-started-welcome-language.png)

When you reach the final screen, click **Done** to close Welcome and start using Sankasi OS.

![Welcome complete](/img/screens/getting-started-welcome-done.png)

You can reopen Welcome at any time from the launcher to revisit these steps.

## Keep your system up to date

Open **Terminal** and run:

```bash
sudo apt update && sudo apt full-upgrade
```

Or open the **Store** app and check the Updates tab for available updates. (Systems installed from alpha.13 need a one-time change of the update source first; see [Install](./install.md#stay-up-to-date).)

We recommend checking for updates regularly during the alpha period, as fixes and improvements ship frequently.

## Next steps

- [Apps](/docs/apps/files): explore Files, Settings, Terminal and other core apps.
- [Troubleshooting](/docs/troubleshooting): solutions for common issues.
- [How to help](/docs/contributing): test it and tell us what you find.
- [FAQ](/docs/faq): short answers to common questions.

Questions and reports are welcome on [Discord](https://discord.gg/kv3cA8s4N) and [GitHub](https://github.com/Sankasi/sankasi-os/issues).
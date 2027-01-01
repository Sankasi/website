---
sidebar_position: 3
title: Troubleshooting
description: "Troubleshooting the Sankasi OS early alpha: tested hardware, known problems, Wi-Fi, graphics fallback, clock sync and how to report a bug."
---

# Troubleshooting

Sankasi OS is early alpha software. This page covers known hardware behaviour, common issues and how to report bugs with useful diagnostics.

## Tested hardware

Tested with Alpha 17:

| Hardware | Status | Notes |
| --- | --- | --- |
| ASUS laptop with Intel Panther Lake graphics | Runs | Main test laptop, 2880x1800 at 120 Hz |
| Desktop PC with NVIDIA GeForce RTX 4080 SUPER and Intel UHD Graphics 770 | Runs | With two monitors on two graphics chips only one works |
| Dell Latitude 7300 with Intel UHD Graphics 620 | Installer starts | Started from the installer, not installed. Screen, sound, Wi-Fi and touchpad were found |
| Virtual machines | Installs and runs | UEFI, UEFI with Secure Boot, and legacy BIOS |

The first two were updated to Alpha 17, not installed from its installer. No AMD graphics card was tested with Alpha 17. If you try Sankasi OS on a different machine, please share your results on [Discord](https://discord.gg/kv3cA8s4N) or as a [GitHub issue](https://github.com/Sankasi/sankasi-os/issues).

## Known problems in Alpha 17

- **Backups:** the Backups page in Settings speaks of automatic copies, but none are made yet. Keep your own copies of important files.
- **Chrome:** scrolling stays below 120 pictures a second, and screen sharing is not ready yet.
- **Short stops:** changing the wallpaper, or starting the first app after you log in, can make the desktop stop for a moment.
- **Two monitors on two different graphics chips:** only one of them works.
- **Two monitors of different size:** moving windows is slow on the second one.
- **Unplugging the main monitor** while a second one runs: its windows stay on it until you plug it in again.
- **Windows side by side** are not in yet.
- **PDF files** open in Chrome instead of Document Viewer when Chrome is installed.
- **Printing** to a real printer is not tested yet. Use Print to PDF for now.
- **Maps** shows the map and offline areas only. Place search and directions are not available yet.
- **Chrome in a virtual machine** can show an empty strip at the right or bottom after you leave full screen. Press Ctrl+R in Chrome to redraw it.
- **Adding a user** in Settings asks for your password twice. Type it both times.
- **Graphics:** four of our graphics checks failed with this release.

The [release notes](https://github.com/Sankasi/sankasi-os/releases/tag/v0.1.0-alpha.17) say what is new, and [Releases](/releases) lists every version.

## Wi-Fi

Wi-Fi should connect during installation and after first boot. If it does not:

1. Open **Settings → Network** and check that Wi-Fi is enabled.
2. Try toggling Wi-Fi off and on again.
3. Reboot and check whether the adapter appears in Settings. Some adapters need a cold boot rather than a warm restart.
4. If the adapter is not listed at all, collect the output of `lspci -nnk | grep -i net` and `dmesg | grep -i firmware` and include them in your bug report (see [How to report a bug](#how-to-report-a-bug)).

## Graphics fallback

On some NVIDIA cards the desktop cannot use the graphics card yet and draws with the processor. Windows then move slowly and the processor is busy.

To check whether you are affected:

```bash
echo $XDG_SESSION_TYPE   # should print "wayland"
loginctl show-session $(loginctl | grep seat0 | awk '{print $1}') -p Type
```

If performance is acceptable, no action is needed — the fallback is fully functional. If it is not, try switching to an X11 session from the greeter, or add `nouveau.modeset=0` to the kernel command line and install the proprietary NVIDIA driver once one is packaged for Sankasi OS.

## Time synchronisation

An incorrect system clock can cause TLS certificate errors, failed package updates and wrong timestamps in logs. After installing or if you suspect clock drift:

```bash
timedatectl status
```

Check that **System clock synchronized** says `yes` and **NTP service** says `active`. If NTP is inactive:

```bash
sudo timedatectl set-ntp true
```

If the clock is still wrong after enabling NTP, verify network connectivity and check `journalctl -u systemd-timesyncd` for errors. Dual-boot systems with Windows may reset the hardware clock to local time; set `Local RTC` to `no` in `timedatectl` output and configure Windows to use UTC instead.

## How to report a bug

Good bug reports get fixed faster. Include as much of the following as you can:

### Logs

Collect these before rebooting, because some buffers are cleared on restart:

```bash
# System journal since last boot
journalctl -b > journal.txt

# Desktop logs
cat ~/.local/state/greeter.log 2>/dev/null > greeter.log
journalctl --user -b > user-journal.txt

# Hardware info
lspci -nnk > lspci.txt
lsusb > lsusb.txt
```

Attach the files to your report. Redact any personal information (hostnames, usernames, IP addresses) before sharing.

### Where to report

- **[GitHub Issues](https://github.com/Sankasi/sankasi-os/issues)** — best for specific bugs, crashes and feature requests. Search existing issues first to avoid duplicates.
- **[Discord](https://discord.gg/kv3cA8s4N)** — best for questions, installation help and quick triage. The `#bugs` channel is monitored by contributors.

### What to include

- Sankasi OS version (`cat /etc/os-release | grep VERSION`)
- Hardware model and GPU (`lspci | grep -i vga`)
- Steps to reproduce the issue
- Expected vs actual behaviour
- Any error messages or screenshots

:::tip[Screenshots]

Use the built-in screenshot tool (Print Screen key) to capture the screen. Crop out any visible usernames, home directory paths or other personal identifiers before attaching.

:::
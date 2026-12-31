---
sidebar_position: 3
title: Troubleshooting
description: "Troubleshooting the Sankasi OS early alpha: tested hardware, known problems, Wi-Fi, graphics fallback, clock sync and how to report a bug."
---

# Troubleshooting

Sankasi OS is early alpha software. This page covers known hardware behaviour, common issues and how to report bugs with useful diagnostics.

## Tested hardware

| Hardware | Status | Notes |
| --- | --- | --- |
| ASUS Zenbook S14 UX5406AA (Intel Core Ultra 9 386H) | Installs and runs | Main test laptop for alpha.14; sound needs the firmware that ships in the image |
| Laptop with Intel UHD 620 graphics | Runs | Test machine; on some builds the compositor fell back to CPU drawing |
| Desktop PC with NVIDIA RTX 2060 | Installs and runs | The compositor may fall back to CPU drawing; see [Graphics fallback](#graphics-fallback) below |

Other hardware has not been tested yet. If you try Sankasi OS on a different machine, please share your results on [Discord](https://discord.gg/kv3cA8s4N) or as a [GitHub issue](https://github.com/Sankasi/sankasi-os/issues).

## Known problems in Alpha 14

We plan to fix these in the coming alphas.

- **Dock:** turning Dock hiding on or off reacts slowly: it can take 12 to 15 seconds before the Dock hides or comes back.
- **All-windows view:** if you hold Super for a moment the shortcut sheet can appear on top of it.
- **Printing does not work yet:** the print window opens but says that the print service is unavailable. Planned for the next alpha.
- **Screen sharing in Chrome** is not ready yet: sharing a window or the screen can fail.
- **Settings > Updates** shows an example update that is not real. Use the Store's Updates tab or `apt`.
- **Terminal:** dragging the empty title area opens a new tab instead of moving the window; the Tab key's suggestions can stay on the screen after Enter.
- **Top bar menus:** the menus in the top bar (File, Edit, View) do not always open (seen on one laptop, cause not known yet).
- **Green window button:** it maximises the window. Full screen is on Alt+click on the green button and on Super+F, and is not polished yet; a better full screen comes with the next alpha.
- **Maps** shows the map and offline areas only: place search and directions are not available yet (the app says so).
- **Chrome:** at display scale 1.25 a Chrome window can fail to appear. If it does, set the scale back to 1x or 1.5x.
- **Files:** dropping a file on a folder can say it worked without copying; the list can open scrolled half way down; the right-click menu is long.
- **Apps:** Ctrl+Q does not close the window in some apps; the Store's Discover page has an empty area and cut-off categories; some app windows have an unpainted dark band at the bottom on an AMD test machine.
- **Speed at fractional display scales** (1.25, 1.5, 1.75) on a 2880x1800 laptop: animations can stutter; typing in Text redraws too much of the screen.
- **Intel PCs:** the desktop can fall back to CPU drawing (slower); the screen-sharing consent panel can be black.
- **NVIDIA:** the compositor may fall back to CPU drawing.
- **Power:** on some laptops a still desktop still wakes the processor too often.
- **Keyring:** with automatic login the keyring asks for its password the first time an app needs it.
- **Wi-Fi:** slow on the MediaTek MT7925 (Wi-Fi 7) card.
- **Not tested:** legacy BIOS boot on real hardware. The update from alpha.13 was rehearsed in a virtual machine, not on a real PC.
- The installer was started on one real laptop (Dell, Intel UHD 620 graphics) before this release. Complete installs were tested in virtual machines only.

## Wi-Fi

Wi-Fi should connect during installation and after first boot. If it does not:

1. Open **Settings → Network** and check that Wi-Fi is enabled.
2. Try toggling Wi-Fi off and on again.
3. Reboot and check whether the adapter appears in Settings. Some adapters need a cold boot rather than a warm restart.
4. If the adapter is not listed at all, collect the output of `lspci -nnk | grep -i net` and `dmesg | grep -i firmware` and include them in your bug report (see [How to report a bug](#how-to-report-a-bug)).

## Graphics fallback

On some NVIDIA GPUs the Wayland compositor cannot use hardware acceleration and falls back to CPU drawing. Symptoms include sluggish window movement and high CPU usage by the compositor process.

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

# Display server and compositor logs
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
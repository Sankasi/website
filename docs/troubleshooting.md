---
sidebar_position: 3
title: Troubleshooting
---

# Troubleshooting

Sankasi OS is early alpha software. This page covers known hardware behaviour, common issues and how to report bugs with useful diagnostics.

## Tested hardware

| Hardware | Status | Notes |
| --- | --- | --- |
| ASUS Zenbook S14 UX5406AA (Intel Core Ultra 9 386H) | Installs and runs | Main test laptop for alpha.14; sound needs the firmware that ships in the image |
| Laptop with Intel UHD 620 graphics | Runs | Test machine; on some builds the compositor fell back to CPU drawing |
| Desktop PC with NVIDIA RTX 2060 | Installs and runs | The compositor may fall back to CPU drawing; see [Graphics fallback](#graphics-fallback) below |
| Dell Latitude 7300 (Intel UHD 620) | Installed with an early December build | Not tried again with alpha.14; Wi-Fi, graphics and audio were not re-checked |

Other hardware has not been tested yet. If you try Sankasi OS on a different machine, please share your results on [Discord](https://discord.gg/kv3cA8s4N) or as a [GitHub issue](https://github.com/Sankasi/sankasi-os/issues).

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
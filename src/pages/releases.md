---
title: Releases
slug: /releases
description: Every Sankasi OS release so far, newest first.
---

# Releases

Every Sankasi OS release so far, newest first. Every release is a pre-release: an early alpha, not for daily use.

## Sankasi OS 0.1.0 Alpha 17

31 December 2026 - [release notes](https://github.com/Sankasi/sankasi-os/releases/tag/v0.1.0-alpha.17) - [download the ISO](https://github.com/Sankasi/sankasi-os/releases/download/v0.1.0-alpha.17/sankasi-os-0.1.0-alpha.17-amd64.iso)

- The Dock rests: while nothing happens on it, it draws no pictures.
- Scrolling in Text, Photos and System Monitor gives a picture for every wheel step.
- On a laptop with a USB audio device the desktop no longer stops every second.
- Firefox has one title row; the Remmina icon shows correctly in the tray; Bluetooth rests when nothing changes.
- A closing window leaves no black pieces behind; Terminal letters have their normal size again.
- Please try: clear-glass Dock, one-panel app menu, calmer wallpaper change, better Search, print window fit. The release notes list them.
- Known: Chrome scrolls below 120 pictures a second; a wallpaper change or the first app start can make a short stop; two monitors on two graphics chips: only one works; side by side windows are not in; four graphics checks failed.

## Sankasi OS 0.1.0 Alpha 16

29 December 2026 - [release notes](https://github.com/Sankasi/sankasi-os/releases/tag/v0.1.0-alpha.16) - [download the ISO](https://github.com/Sankasi/sankasi-os/releases/download/v0.1.0-alpha.16/sankasi-os-0.1.0-alpha.16-amd64.iso)

- Windows, the launcher, menus and top bar panels share one frosted glass look, also in full screen
- System Monitor has new graphs: thin bright lines on black with a faint green grid
- Menus open more smoothly on 120 Hz screens
- Files starts lighter: it no longer searches the home folder the moment it opens
- Remote desktop shows one mouse pointer and scales the whole desktop into the window


## Sankasi OS 0.1.0 Alpha 15

25 December 2026 - [release notes](https://github.com/Sankasi/sankasi-os/releases/tag/v0.1.0-alpha.15) - [download the ISO](https://github.com/Sankasi/sankasi-os/releases/download/v0.1.0-alpha.15/sankasi-os-0.1.0-alpha.15-amd64.iso)

- Terminal has a new look: the dark Slate colours, a Mac-style title row and tabs like Chrome's.
- The logo in the top bar opens and closes the app launcher. The old system menu is gone; its actions are in the launcher.
- The menus in the top bar are rebuilt: a menu stays open after a click, can have submenus and ticks, and opens its own panel.
- 49 nature photos join the wallpaper collection (Settings > Wallpaper > Nature); the author and licence of every photo are in Settings > Legal.
- A new start screen: a small logo and a thin progress line, nothing else.
- The menu under the app's name in the top bar opens its own panel.
- The login box now shows every time you start, and clicking a person's name on the login screen selects that person.
- Switch User is hidden until it works. To change the person, log out and sign in as the other one: that works.
- Two-finger scrolling on the touchpad moves pages at Mac speed in Chrome and Files (it was far too fast). In Files the mouse wheel now moves 3 rows a notch.
- New installs start with the Sankasi picture and change the wallpaper every 30 minutes; switch it off in Settings > Wallpaper.
- The Mac shortcut set is now the default (Command is the Super key). If you chose the Windows set before, you keep it, and Settings lets you change it. A notice tells you once.
- Hindi, Tamil and the other Indian keyboard layouts are in Settings and the top bar.
- Command+Delete in Files moves only the selected file to Trash (it could select and trash everything above it before).
- In the Mac set, Command+Delete deletes to the start of the line only in a text field; everywhere else it is a plain Delete.
- Files follows the shortcut set: in the Windows set Enter opens and F2 renames; in the Mac set Return renames and Command+O or Command+Down open. Several selected items all open, and Files asks first above ten.
- Closing or quitting an app now always lets it ask about unsaved changes.
- Settings > Updates shows the real update status and the last check; the made-up update card is gone.
- Printing: "Print to PDF" is the first choice and saves a PDF in Documents. It needs no print service.
- The print service (CUPS) is installed, so a real printer can be added. (Printing to a real printer is not tested yet.)
- USB Maker (Linux): a small program that writes the installer to a USB stick in three steps. It comes from the Store and the apt repository, not on the ISO.
- Your screen lock is stronger.

## Sankasi OS 0.1.0 Alpha 14

25 December 2026 - [release notes](https://github.com/Sankasi/sankasi-os/releases/tag/v0.1.0-alpha.14) - [download the ISO](https://github.com/Sankasi/sankasi-os/releases/download/v0.1.0-alpha.14/sankasi-os-0.1.0-alpha.14-amd64.iso)

- Glossy Dock with real 3D icons, a Downloads stack and the genie effect
- Shell and apps drawn on the graphics card, scale changes take effect at once
- Installer starts on more laptops, silent start
- Signed updates from apt.sankasi.com
- Early alpha: use a VM or a spare laptop


## Sankasi OS 0.1.0 Alpha 13

18 December 2026 - [release notes](https://github.com/Sankasi/sankasi-os/releases/tag/v0.1.0-alpha.13) - [download the ISO](https://github.com/Sankasi/sankasi-os/releases/download/v0.1.0-alpha.13/sankasi-os-0.1.0-alpha.13-amd64.iso)

- Installs on real laptops
- A graphical installer with disk, time zone and Wi-Fi setup
- A login screen with Wi-Fi
- Its own Rust Wayland compositor, with frosted-glass windows, animations and hover effects
- A top bar with launcher, notifications, calendar and quick settings


## Sankasi OS 0.1.0 Alpha 12

17 December 2026 - [release notes](https://github.com/Sankasi/sankasi-os/releases/tag/v0.1.0-alpha.12) - [download the ISO](https://github.com/Sankasi/sankasi-os/releases/download/v0.1.0-alpha.12/sankasi-os-0.1.0-alpha.12-amd64.iso)

- New macOS-style lock and login screen with your wallpaper, a large clock and a clean password field
- Menus, popovers, Control Centre and window bodies are now solid Light/Dark - no more see-through glass
- Terminal redesigned like macOS: solid body, one title bar, no tab strip for a single window
- Settings gains macOS panes: Lock Screen, Wallpaper, Notifications, Focus, Privacy, Screen Time, Mouse, Keyboard, Storage, Wi-Fi and the General sub-pages
- Top-bar fixes: crisp Files, Calendar and Claude icons, badges inside the bar, reliable window resize and Wi-Fi DNS that survives unplugging Ethernet


## Sankasi OS 0.1.0 Alpha 11

16 December 2026 - [release notes](https://github.com/Sankasi/sankasi-os/releases/tag/v0.1.0-alpha.11) - [download the ISO](https://github.com/Sankasi/sankasi-os/releases/download/v0.1.0-alpha.11/sankasi-os-0.1.0-alpha.11-amd64.iso)

- Top-bar apps can be pinned, reordered and removed like a macOS Dock (right-click, long-press or drag)
- Real app menus from Chrome, Electron apps and others appear in the top bar
- Hover zoom on top-bar app icons, plus a scrolling launcher with every app
- Touch works in X11 apps such as Electron chat apps, and the volume/brightness display no longer blinks
- New macOS-style Settings pages for Bluetooth, Battery and Displays


## Sankasi OS 0.1.0 Alpha 10

15 December 2026 - [release notes](https://github.com/Sankasi/sankasi-os/releases/tag/v0.1.0-alpha.10) - [download the ISO](https://github.com/Sankasi/sankasi-os/releases/download/v0.1.0-alpha.10/sankasi-os-0.1.0-alpha.10-amd64.iso)

- Security: no keystrokes or key codes are written to system logs any more
- Wi-Fi status stays accurate after updates (no false "no internet")
- macOS-style tray: solid battery and speaker icons
- ASUS ROG Flow Z13 support: correct brightness and volume keys, MT7925 Wi-Fi firmware, newer kernel
- Lower idle CPU: Files, volume, location and network polling removed


## Sankasi OS 0.1.0 Alpha 9

13 December 2026 - [release notes](https://github.com/Sankasi/sankasi-os/releases/tag/v0.1.0-alpha.9) - [download the ISO](https://github.com/Sankasi/sankasi-os/releases/download/v0.1.0-alpha.9/sankasi-os-0.1.0-alpha.9-amd64.iso)

- New lock screen: whole clock with a soft shadow, frosted name pills, white active avatar, Log Out always visible
- App Store opens straight into its page: no more blank window on first launch
- Clearer Liquid Glass: lighter, more colourful bar, windows and sidebars, same look on every GPU
- Terminal text is readable on its frosted card; Alt-Tab thumbnails keep each window shape
- Launcher names wrap to two lines; Files and Settings fixes across sidebar, footer and scrolling


## Sankasi OS 0.1.0 Alpha 8

11 December 2026 - [release notes](https://github.com/Sankasi/sankasi-os/releases/tag/v0.1.0-alpha.8) - [download the ISO](https://github.com/Sankasi/sankasi-os/releases/download/v0.1.0-alpha.8/sankasi-os-0.1.0-alpha.8-amd64.iso)

- Top bar app icons back to their proper size, no more overlap
- 12-hour clock (AM/PM) is now the default everywhere
- The launcher is properly frosted glass, even without a GPU
- Files metadata is readable again and the sidebar icons are flat and small
- Control Centre fits 720p screens and scrolls instead of clipping


## Sankasi OS 0.1.0 Alpha 7

11 December 2026 - [release notes](https://github.com/Sankasi/sankasi-os/releases/tag/v0.1.0-alpha.7) - [download the ISO](https://github.com/Sankasi/sankasi-os/releases/download/v0.1.0-alpha.7/sankasi-os-0.1.0-alpha.7-amd64.iso)

- Installs on real laptops
- A graphical installer with disk, time zone and Wi-Fi setup
- A login screen with Wi-Fi
- Its own Rust Wayland compositor, with frosted-glass windows, animations and hover effects
- A top bar with launcher, notifications, calendar and quick settings


## Sankasi OS 0.1.0 Alpha 6

10 December 2026 - [release notes](https://github.com/Sankasi/sankasi-os/releases/tag/v0.1.0-alpha.6) - [download the ISO](https://github.com/Sankasi/sankasi-os/releases/download/v0.1.0-alpha.6/sankasi-os-0.1.0-alpha.6-amd64.iso)

- Installs on real laptops
- A graphical installer with disk, time zone and Wi-Fi setup
- A login screen with Wi-Fi
- Its own Rust Wayland compositor, with frosted-glass windows, animations and hover effects
- A top bar with launcher, notifications, calendar and quick settings


## Sankasi OS 0.1.0 Alpha 5

9 December 2026 - [release notes](https://github.com/Sankasi/sankasi-os/releases/tag/v0.1.0-alpha.5) - [download the ISO](https://github.com/Sankasi/sankasi-os/releases/download/v0.1.0-alpha.5/sankasi-os-0.1.0-alpha.5-amd64.iso)

- New 4K wave wallpapers, bright by default
- Liquid Glass blur for the top bar and window frames
- Glass windows for Settings, Files, Store, Calendar, Music and more
- Laptop flicker fixed: only one compositor runs after login


## Sankasi OS 0.1.0 Alpha 4

8 December 2026 - [release notes](https://github.com/Sankasi/sankasi-os/releases/tag/v0.1.0-alpha.4) - [download the ISO](https://github.com/Sankasi/sankasi-os/releases/download/v0.1.0-alpha.4/sankasi-os-0.1.0-alpha.4-amd64.iso)

- Installs on real laptops
- A graphical installer with disk, time zone and Wi-Fi setup
- A login screen with Wi-Fi
- Its own Rust Wayland compositor, with frosted-glass windows, animations and hover effects
- A top bar with launcher, notifications, calendar and quick settings


## Sankasi OS 0.1.0 Alpha 3

7 December 2026 - [release notes](https://github.com/Sankasi/sankasi-os/releases/tag/v0.1.0-alpha.3) - [download the ISO](https://github.com/Sankasi/sankasi-os/releases/download/v0.1.0-alpha.3/sankasi-os-0.1.0-alpha.3-amd64.iso)

- Fixed a desktop flicker on some laptops
- Calmer top bar, lock screen and user picker
- Clearer Welcome setup: readable steps, privacy and keyboard previews
- Installer: safer disk selection, readable text and a visible time zone
- Settings, App Store, Terminal and Clock polish


## Sankasi OS 0.1.0 Alpha 2

6 December 2026 - [release notes](https://github.com/Sankasi/sankasi-os/releases/tag/v0.1.0-alpha.2) - [download the ISO](https://github.com/Sankasi/sankasi-os/releases/download/v0.1.0-alpha.2/sankasi-os-0.1.0-alpha.2-amd64.iso)

- Menus and popovers open and close cleanly again
- The launcher closes as soon as you open an app
- Settings: Users and Network pages no longer overlap
- Text Editor: Ctrl+N clears an unchanged document
- Calendar grid now works with screen readers


## Sankasi OS 0.1.0 Alpha 1

5 December 2026 - [release notes](https://github.com/Sankasi/sankasi-os/releases/tag/v0.1.0-alpha.1) - [download the ISO](https://github.com/Sankasi/sankasi-os/releases/download/v0.1.0-alpha.1/sankasi-os-0.1.0-alpha.1-amd64.iso)

- First public alpha: a calm Wayland desktop with frosted-glass windows
- Simple installer, light and dark themes, Wi-Fi at login
- Own apps: Files, Music, Photos, Store, Terminal, Settings and more
- Apache-2.0, Debian 13 base


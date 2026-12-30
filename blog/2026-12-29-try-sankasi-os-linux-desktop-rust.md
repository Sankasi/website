---
slug: try-sankasi-os-linux-desktop-written-in-rust
title: "Sankasi OS: try a new Linux desktop written in Rust"
description: "What Sankasi OS is, what is new in Alpha 16, and how to try this early Linux desktop, written mostly in Rust, safely in a virtual machine."
date: 2026-12-29
tags: [linux, rust, alpha]
---

Sankasi OS is a new Linux-based desktop operating system with its own compositor, shell and core apps, written mostly in Rust. It is an **early alpha**: interesting to try, not ready for daily use. This post explains what it is and how to try it without risking your main computer.

{/* truncate */}

## What is Sankasi OS?

Sankasi OS is built on a Debian 13 base. The desktop on top is its own: the Wayland compositor, the shell and the core apps are made for Sankasi OS rather than assembled from an existing desktop environment. The aim is a calm, familiar desktop with one clear way to do each thing.

The apps include [Files](/docs/apps/files), [Settings](/docs/apps/settings), an [App Store](/docs/apps/store), [Terminal](/docs/apps/terminal), a [Text Editor](/docs/apps/text-editor), [Calendar](/docs/apps/calendar), [Photos](/docs/apps/photos), [Music](/docs/apps/music) and [System Monitor](/docs/apps/system-monitor). You can see how it looks on the [screenshots page](/screenshots).

It is made by Qiaben Healthcare Solutions Pvt. Ltd. The alpha releases are free to download and try. The source code of Sankasi OS is developed privately; the [FAQ](/docs/faq) and [licences page](/docs/licences) explain what is published and under which licences.

## What is new in Alpha 16

Alpha 16 was released on 29 December 2026:

- Windows, the launcher, menus and top bar panels share one frosted glass look, also in full screen.
- System Monitor has new graphs.
- Menus open more smoothly on 120 Hz screens.
- Files no longer searches your home folder the moment it opens.
- Remote desktop shows one mouse pointer and scales the whole desktop into the window.

Every earlier version is on the [releases page](/releases).

## Before you start: it is an alpha

Things will break, and an update may need a reinstall. Never install it on a computer whose data you need. Hardware testing so far is limited to a few machines, and on some graphics hardware, including NVIDIA cards and some Intel graphics, the compositor can fall back to drawing on the processor, which is slower.

Read the known issues in the [Alpha 16 release notes](https://github.com/Sankasi/sankasi-os/releases/tag/v0.1.0-alpha.16) before you install.

## How to try it in a virtual machine

A virtual machine is the easiest and safest way to look around.

1. Get the ISO from the [download page](/download). The Alpha 16 ISO is about 1.9 GB, for 64-bit PCs.
2. Check the file against the published SHA256 checksum. The download page shows how, including how to verify the signature.
3. Create a new 64-bit Linux virtual machine with **UEFI firmware**, at least **4 GB of memory** and a **32 GB disk**. For graphics, choose VirtIO-GPU or VMware SVGA if your virtual machine software offers it.
4. Attach the ISO as the CD/DVD drive and start the machine. The installer opens on its own.
5. Choose your language, disk and time zone, create your account, then restart and remove the ISO.

If you would rather use a spare laptop, the [install guide](/docs/install) covers writing the ISO to a USB stick and lists the hardware tried so far. Back up anything on that machine first.

## What to look at

Fifteen minutes is enough to form a first impression:

- Restart the machine twice. Does it come back to the desktop or login screen each time?
- Open the launcher and a few menus. Can you read every word on your wallpaper?
- Make a few apps full screen and go back.
- Open a folder with many photos in Files and see how long the pictures take to appear.

## Tell us what happens

Reports from other hardware are what an early alpha needs most. Ask questions on [Discord](https://discord.gg/kv3cA8s4N) or [report a bug on GitHub](https://github.com/Sankasi/sankasi-os/issues), with your hardware or virtual machine settings and the steps that led to the problem. Remove private details from logs and screenshots before you share them. The [how to help page](/docs/contributing) has more.

---
sidebar_position: 5
title: FAQ
description: Answers about Sankasi OS, a Linux-based desktop operating system in early development. Who makes it, what it runs on, how to download, install and update it.
---

# FAQ

## What is Sankasi OS?

A calm, simple desktop operating system. It is Linux-based, with its own compositor, shell and core apps, written mostly in Rust.

## Who makes it?

Qiaben Healthcare Solutions Pvt. Ltd., a company in Coimbatore, Tamil Nadu, India. See [Company](/company).

## Can I use it today?

Not for everyday work. Sankasi OS installs and runs on real laptops, but it is in early development and not ready for daily use.

## Where can I download it?

The newest pre-release, Sankasi OS 0.1.0 Alpha 17, is on the [Download](/download) page. It is an early alpha: try it in a virtual machine or on a spare machine.

## Is it free?

The alpha releases are free to download and try.

## Is the source code public?

No. Sankasi OS is developed privately. The installer images, packages and release notes are public on [GitHub](https://github.com/Sankasi/sankasi-os/releases). Releases up to 0.1.0 Alpha 13 were published under the Apache License 2.0. The Debian packages in Sankasi OS keep their own licences, and our changes to other projects are published where their licences ask for it.

## What hardware does it run on?

So far it has been tried on a recent Intel laptop (ASUS Zenbook S14), an older Intel UHD 620 laptop, a desktop with an NVIDIA RTX 2060 and an AMD test machine. See [Install](./install.md#hardware-tested-so-far).

## How can I help?

See [How to help](./contributing.md).

## How do I update?

Use the Store's Updates tab, or `sudo apt update && sudo apt full-upgrade` in Terminal. Updates come from `https://apt.sankasi.com/` as signed files. Systems installed from alpha.13 need a one-time change of the update source; see [Install](./install.md#stay-up-to-date).

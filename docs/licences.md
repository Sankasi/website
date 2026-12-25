---
sidebar_position: 4
title: Licences
---

# Licences

## Sankasi OS

© 2026 Qiaben Healthcare Solutions Pvt. Ltd. The alpha releases are free to download and try. The source code is not public.

Releases up to 0.1.0 Alpha 13 were published under the [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0), and that licence still applies to them.

## Software from others

Sankasi OS includes software and assets from other projects. Each keeps its own licence:

- **Debian packages.** Sankasi OS is built on Debian. The licence of each installed package is in `/usr/share/doc/<package>/copyright`, and its source is available from [Debian](https://www.debian.org/distrib/packages).
- **Linux graphics driver changes.** Our patches to the `xe` driver are published under GPL-2.0 in [third-party/linux-xe](https://github.com/Sankasi/sankasi-os/tree/main/third-party/linux-xe). They are used by the package `sankasi-xe-ggtt-dkms`.
- **KDE protocol files.** Published under LGPL-2.1 or later in [third-party/kde-protocols](https://github.com/Sankasi/sankasi-os/tree/main/third-party/kde-protocols).
- **Smithay and wayland-backend.** MIT licence.
- **Fonts.** Inter and Noto Sans: SIL Open Font License 1.1. DejaVu Sans Mono: DejaVu licence.
- **Icons and flags.** Fluent UI System Icons and flag-icons: MIT licence.

The full list of notices is in [NOTICE](https://github.com/Sankasi/sankasi-os/blob/main/NOTICE).

## This website

The website is licensed under the [Apache License 2.0](https://github.com/Sankasi/website/blob/main/LICENSE).

The Sankasi name and logo are not covered by any of these licences; see the [trademark policy](./trademark.md).

Questions about licences: [hello@sankasi.com](mailto:hello@sankasi.com).

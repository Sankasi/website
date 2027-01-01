---
sidebar_position: 29
title: System Monitor
slug: /apps/system-monitor
description: "System Monitor in Sankasi OS: watch CPU, memory, disk, network and GPU use, end processes and control systemd services."
---

# System Monitor

System Monitor shows live CPU, memory, disk and network usage with a list of running processes. It helps you find resource-heavy applications and keep an eye on system health.

## Key tasks

- **Processes tab:** lists running processes with name, PID, CPU, memory and, optionally, power. Click a column heading to sort by it.
- **Performance tab:** shows graphs for CPU, memory, disk and network over the last 60 seconds. The graphs update once a second.
- **End a process:** select a process and click End Process, or press Delete, then confirm. This asks the process to quit. If it is still running after 3 seconds, the button changes to Force Quit, which stops it immediately.
- **Search processes:** type in the search bar to filter the list by name or PID.
- **Energy tab:** lists apps with their average power use and session time. It needs a battery; on other machines it says no battery sensor was detected.
- **GPU tab:** shows each graphics device with its utilisation, video memory and frequency, and the processes using it.
- **Disk and Network tabs:** show a live graph with the current rate, and running totals. The Network tab has a Log scale option.
- **Services tab:** lists systemd services with their state. Use the Start, Stop and Restart buttons on a row to control one.

## Keyboard shortcuts

| Shortcut | Action |
| --- | --- |
| Ctrl+F | Search processes |
| Ctrl+1 / 2 / 3 / 4 | Switch to Processes / Performance / Energy / GPU |
| Up / Down | Move through the process list |
| Page Up / Page Down | Move a page at a time |
| Home / End | Jump to the first / last process |
| Delete | End the selected process |
| Enter | Open the End Process menu for the selected process |
| Esc | Close a dialog or menu, or clear the search |

## Permissions

Ending a process that belongs to another user needs administrator approval, which System Monitor asks for with a polkit prompt. Ending a critical system process, such as the desktop itself, shows a warning that names what will stop working first. Watching usage needs no special permissions.

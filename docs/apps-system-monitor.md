---
sidebar_position: 29
title: System Monitor
slug: /apps/system-monitor
---

# System Monitor

System Monitor shows real-time CPU, memory, disk and network usage with per-process details. It helps you identify resource-heavy applications and monitor system health.

## Key tasks

- **Overview:** the main dashboard shows live graphs for CPU, memory, swap, disk I/O and network throughput. Each graph updates every second.
- **Processes tab:** lists all running processes sorted by CPU or memory usage. Click a column header to sort. Select a process to see its full command line, open files, threads and resource history.
- **End a process:** select a process and click End Process (or press Delete) to send SIGTERM. Use Force Stop to send SIGKILL if the process does not respond.
- **Resources tab:** shows detailed CPU core utilisation, memory breakdown (used, cached, buffers, free), swap usage and per-interface network statistics.
- **File systems tab:** lists mounted file systems with total size, used space, available space and mount point. Click a row to highlight it in Files.
- **Search processes:** type in the search bar to filter the process list by name, PID or command line.
- **Preferences:** adjust update interval, graph colours and default sort order in Preferences.

## Keyboard shortcuts

| Shortcut | Action |
| --- | --- |
| Ctrl+F | Focus search bar |
| Delete | End selected process |
| F9 | Toggle force-stop confirmation |
| 1 / 2 / 3 | Switch to Processes / Resources / File Systems |
| Ctrl+R | Refresh immediately |
| Space | Pause / resume live updates |

## Permissions

Ending another user's processes or system services requires administrator privileges. System Monitor prompts for authentication via polkit when needed. Read-only monitoring requires no special permissions.
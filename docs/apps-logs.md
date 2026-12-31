---
sidebar_position: 28
title: Logs
slug: /apps/logs
description: "Logs in Sankasi OS: read journald system and app logs, filter by level, time or app, search, follow live and export to .txt or .json."
---

# Logs

Logs displays system and application log messages from journald in a searchable, filterable interface. It helps you diagnose problems and monitor your apps and services.

## Key tasks

- **Browse logs:** scroll through the log entries, newest first. Each entry shows the time, level, source and message. Click a column heading to sort by it, and click an entry to see its full message.
- **Filter by level:** open the Level menu and choose a threshold, such as "Error & above" or "Warning & above", to show only messages at that level or more severe. "All levels" shows everything.
- **Search:** type in the search field to filter log entries by their message text.
- **Filter by time:** open the time-range menu and choose Last 5 min, Last 15 min, Last hour, Last 24 h or Last 7 days, or choose Custom to enter a start and end date.
- **Filter by app:** open the app menu and choose an app to see only its logs. "All Apps" shows everything.
- **Export:** click Export, enter a file name, choose .txt or .json, and click Save to save the entries you are viewing.
- **Follow live:** turn on Follow to keep the newest entries in view as new messages arrive. The button reads "Following" while it is on.
- **Copy:** select an entry and click Copy message, or press Ctrl+C, to copy its message.

## Keyboard shortcuts

| Shortcut | Action |
| --- | --- |
| / or Ctrl+F | Focus the search field |
| Ctrl+E | Export logs |
| Ctrl+R | Try again after a journal error |
| Up / Down arrow | Select the previous / next entry |
| Page Up / Page Down | Move up / down by a page |
| Ctrl+C | Copy the selected message |
| Tab / Shift+Tab | Move between controls |
| Escape | Close the entry details |

## Permissions

Some log entries need extra permission to read. When Logs shows "System logs require permission", click "Unlock System Logs" and approve the authentication prompt, or click "Show User Journal Only" to see just your own entries.

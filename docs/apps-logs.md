---
sidebar_position: 28
title: Logs
slug: /apps/logs
---

# Logs

Logs displays system and application log messages from journald in a searchable, filterable interface. It helps you diagnose problems, monitor services and review boot history.

## Key tasks

- **Browse logs:** scroll through log entries in chronological order. Each entry shows timestamp, priority icon, sender name and message.
- **Filter by priority:** click the priority buttons (Emergency, Alert, Critical, Error, Warning, Notice, Info, Debug) to show only messages at or above that level.
- **Search:** type in the search bar to filter log messages by text. Searches match against the full message, sender and unit name.
- **Filter by time:** use the time-range selector to view logs from the current boot, previous boot, today, yesterday or a custom range.
- **Filter by unit:** type a systemd unit name (e.g. `sankasi-compositor`, `NetworkManager`) in the Unit field to see only that service's logs.
- **Export:** click Export to save the currently visible log entries as plain text or JSON.
- **Follow live:** toggle Follow mode to auto-scroll as new messages arrive, like `journalctl -f`.

## Keyboard shortcuts

| Shortcut | Action |
| --- | --- |
| Ctrl+F | Focus search bar |
| Escape | Clear search / filters |
| F | Toggle follow mode |
| Ctrl+E | Export logs |
| Home / End | Jump to oldest / newest entry |
| Page Up / Page Down | Scroll by page |
| 1–8 | Set minimum priority level |

## Permissions

Some log entries require elevated privileges to read. If entries appear greyed out or missing, click "Authenticate" in the toolbar to grant access via polkit. Authentication lasts for the current session.
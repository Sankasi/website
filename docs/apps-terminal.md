---
sidebar_position: 13
title: Terminal
slug: /apps/terminal
description: "Terminal in Sankasi OS: run commands, manage packages, use tabs and profiles, copy and paste, and search scrollback, with keyboard shortcuts."
---

# Terminal

Terminal is the command-line interface for Sankasi OS. It gives you direct access to the shell, system tools and any text-based program.

## Key tasks

- **Run commands:** type a command and press Enter to execute it. Output appears below.
- **Navigate:** use `cd` to change directories, `ls` to list contents, `pwd` to show the current path.
- **Edit files:** open files with `nano` or any other installed editor.
- **Manage packages:** install software with `sudo apt install <package>`, update with `sudo apt update && sudo apt upgrade`.
- **Tabs:** open multiple shells in one window. Click the + button or press Ctrl+T or Ctrl+Shift+T for a new tab; Ctrl+Shift+W closes the current tab.
- **Copy and paste:** select text, then press Ctrl+Shift+C (or Ctrl+C) to copy it. Press Ctrl+Shift+V or Ctrl+V to paste. Ctrl+C with nothing selected sends an interrupt signal to the running command.
- **Zoom:** Ctrl++ increases font size, Ctrl+- decreases it, Ctrl+0 resets to default.
- **Search scrollback:** Ctrl+Shift+F opens the search bar to find text in the terminal history.

## Keyboard shortcuts

| Shortcut | Action |
| --- | --- |
| Ctrl+T or Ctrl+Shift+T | New tab |
| Ctrl+Shift+W | Close tab |
| Ctrl+Tab | Next tab |
| Ctrl+Shift+[ | Previous tab |
| Ctrl+Shift+] | Next tab |
| Ctrl+Shift+C or Ctrl+C | Copy selection (Ctrl+C with nothing selected is an interrupt) |
| Ctrl+Shift+V or Ctrl+V | Paste |
| Ctrl+Shift+F | Search scrollback |
| Ctrl++ | Increase font size |
| Ctrl+- | Decrease font size |
| Ctrl+0 | Reset font size |
| F11 | Toggle fullscreen |

## Profiles

Terminal supports multiple profiles with different colours, fonts, cursor styles and shells. Right-click the terminal, choose Preferences and open the Profiles tab to switch, add or remove profiles.
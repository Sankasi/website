---
sidebar_position: 14
title: Text Editor
slug: /apps/text-editor
---

# Text Editor

Text Editor is a lightweight editor for plain text files, code and configuration. It opens instantly, handles large files and supports syntax highlighting for common languages.

## Key tasks

- **Open files:** drag a file onto the window, use File → Open, or pass a path on the command line (`text-editor /path/to/file`).
- **Create new files:** File → New or Ctrl+N opens a blank document. Save with Ctrl+S and choose a name and location.
- **Edit text:** standard cut, copy, paste and undo/redo. Line numbers appear in the gutter when enabled.
- **Find and replace:** Ctrl+F opens the search bar; Ctrl+H adds a replace field. Supports regular expressions.
- **Syntax highlighting:** detected automatically from the file extension. Override it from the status bar if needed.
- **Go to line:** Ctrl+G jumps to a specific line number.
- **Word wrap:** toggle from the menu or press Alt+Z to wrap long lines without inserting line breaks.
- **Encoding:** UTF-8 by default. Change encoding from File → Save As if the file uses a different charset.

## Keyboard shortcuts

| Shortcut | Action |
| --- | --- |
| Ctrl+N | New file |
| Ctrl+O | Open file |
| Ctrl+S | Save |
| Ctrl+Shift+S | Save as |
| Ctrl+W | Close tab |
| Ctrl+Z | Undo |
| Ctrl+Shift+Z | Redo |
| Ctrl+C | Copy |
| Ctrl+X | Cut |
| Ctrl+V | Paste |
| Ctrl+A | Select all |
| Ctrl+F | Find |
| Ctrl+H | Find and replace |
| Ctrl+G | Go to line |
| Alt+Z | Toggle word wrap |
| Ctrl++ | Increase font size |
| Ctrl+- | Decrease font size |
| Ctrl+0 | Reset font size |

## Tabs

Text Editor supports multiple files in one window. Ctrl+T opens a new tab; Ctrl+Tab cycles through open tabs. Unsaved changes are indicated with a dot on the tab.
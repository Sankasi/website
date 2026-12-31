---
sidebar_position: 14
title: Text Editor
slug: /apps/text-editor
description: "Text Editor in Sankasi OS: edit plain text and code with find and replace, split view, line numbers and encoding options. Keyboard shortcuts."
---

# Text Editor

Text Editor is a lightweight editor for plain text files, code and configuration. It opens a file from the command line or a file chooser and finds and replaces text.

## Key tasks

- **Open files:** use File → Open (Ctrl+O) to pick a file, choose one from File → Open Recent, or pass a path on the command line (`sankasi-text /path/to/file`). Save your changes first: Ctrl+O asks you to save before opening another file.
- **Create new files:** Ctrl+N opens a new window with a blank document. Press Ctrl+S and enter a name and location to save it.
- **Edit text:** standard cut, copy, paste and undo/redo. Tab inserts four spaces; Shift+Tab removes up to four.
- **Find and replace:** Ctrl+F opens the find bar; Ctrl+H adds a replace field with Replace All. Both are also in the Edit menu in the top bar.
- **Go to line:** Ctrl+G (or Edit → Go to Line) asks for a line number under the text; press Enter to go there, Esc to cancel.
- **Word wrap:** turn Word Wrap on or off from the View menu in the top bar. The status bar shows "Wrap: On" or "Wrap: Off".
- **Line numbers:** shown by default. Toggle them from the View menu or press Ctrl+Shift+L.
- **Split view:** View → Split Right shows two panes side by side; View → Unsplit closes the second.
- **Encoding:** the status bar shows the encoding and line ending. Click the encoding to cycle between UTF-8, UTF-16LE and ISO-8859-1, and click the line ending to switch between LF and CRLF. New documents use UTF-8.
- **Print:** Ctrl+P opens the print window, but printing does not work yet: it says the print service is unavailable. Planned for the next alpha.
- **Unsaved changes:** a dot in the window title shows unsaved changes. Closing the window asks whether to save.

## Keyboard shortcuts

| Shortcut | Action |
| --- | --- |
| Ctrl+N | New window |
| Ctrl+O | Open file |
| Ctrl+S | Save |
| Ctrl+Shift+S | Save as |
| Ctrl+P | Open the print window (printing does not work yet) |
| Ctrl+W or Ctrl+Q | Close window |
| Ctrl+Z | Undo |
| Ctrl+Shift+Z or Ctrl+Y | Redo |
| Ctrl+C | Copy |
| Ctrl+X | Cut |
| Ctrl+V | Paste |
| Ctrl+A | Select all |
| Ctrl+F | Find |
| Ctrl+H | Find and replace |
| Ctrl+G | Go to line |
| Ctrl+Shift+L | Show or hide line numbers |
| Ctrl+Home | Go to the start of the document |
| Ctrl+End | Go to the end of the document |

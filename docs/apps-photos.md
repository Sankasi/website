---
sidebar_position: 24
title: Photos
slug: /apps/photos
description: "Photos in Sankasi OS: a picture library with albums, favourites, slideshow, import and 30-day recovery of deleted pictures."
---

# Photos

Photos organises your pictures into a visual library with albums, favourites and a slideshow. It shows pictures from your Pictures folder, and pictures you import.

## Key tasks

- **Browse:** scroll through your pictures in the Library, grouped by date. Double-click a thumbnail to open it in Image Viewer.
- **Albums:** choose Albums in the sidebar and click + to create one. To put pictures in an album, right-click them and choose Move to Album. Rename an album with F2 or its right-click menu.
- **Favourites:** select a picture and press F, or right-click it and choose Favourite. The Favourites section collects them.
- **Edit:** select a picture and press E, or right-click and choose Edit.
- **Slideshow:** click the Slideshow button in the toolbar.
- **Import:** click Import Photos and choose pictures from any folder or drive. They are copied into `~/Pictures/Photos`, in a folder for the month. The Imports section lists them.
- **Delete:** select pictures and press Delete to move them to Recently Deleted. They stay there for 30 days. Restore them from the right-click menu, or choose Delete Permanently (Shift+Delete) to remove them for good.
- **Share:** select pictures and click Share in the toolbar, then choose an app or Files.
- **Select several:** Ctrl+click, or press and hold a thumbnail.

## Keyboard shortcuts

| Shortcut | Action |
| --- | --- |
| Ctrl+A | Select all |
| F | Toggle favourite |
| E | Edit |
| Delete | Move to Recently Deleted |
| Shift+Delete | Delete permanently (in Recently Deleted) |
| Ctrl+N | New album |
| F2 | Rename the selected album |
| Ctrl+Shift+S | Share |
| Esc | Close the open dialog or leave selection mode |

## Storage

Photos keeps your albums and favourites in `~/.local/share/sankasi/photos/` and thumbnails in `~/.cache/sankasi/photos/`. Original files stay where they are; only imported pictures are copied.

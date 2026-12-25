// Real screenshots of Sankasi OS (build of 24 Dec 2026, a fresh demo user, neutral sample files).
// Files live in static/img/screens/<id>.webp with <id>-thumb.webp previews. Light versions end in -light.

export type ScreenGroup = 'Desktop' | 'Apps and settings' | 'Login and installation' | 'Light look';

export type Screen = {
  id: string;
  title: string;
  alt: string;
  width: number;
  height: number;
  thumbWidth: number;
  group: ScreenGroup;
};

const s = (
  id: string,
  title: string,
  alt: string,
  width: number,
  height: number,
  group: ScreenGroup,
  thumbWidth = 640,
): Screen => ({id, title, alt, width, height, group, thumbWidth});

export const screens: Record<string, Screen> = Object.fromEntries(
  [
    s('desktop', 'Sankasi desktop', 'The Sankasi OS desktop in the dark look: black top bar, flowing blue, teal, violet and pink wallpaper, and the Dock with Files, Terminal, Settings, App Store, Chrome, Downloads and Trash.', 1600, 900, 'Desktop'),
    s('launcher', 'App launcher', 'The app launcher open at the top left of the desktop, with a search field, a grid of apps and the user name, quick links and power buttons along the bottom.', 1600, 900, 'Desktop'),
    s('launcher-detail', 'App launcher detail', 'Close-up of the app launcher: search field, grid of apps from App Store to YouTube, and the row with Asha, quick links, lock, sleep and power.', 800, 779, 'Desktop'),
    s('control-centre', 'Control Centre', 'The Control Centre opened from the top bar: Wi-Fi, Bluetooth, Airplane Mode, Do Not Disturb, Night Light, Dark Mode, Displays, Output, brightness and sound sliders and the user row.', 1600, 900, 'Desktop'),
    s('calendar', 'Calendar panel', 'The calendar panel opened from the clock in the top bar, showing December 2026 and the events still to come today.', 1600, 900, 'Desktop'),
    s('notifications', 'Notifications', 'A notification banner at the top right of the desktop: Yoga class, starts in 10 minutes at the community hall.', 1600, 900, 'Desktop'),
    s('downloads-fan', 'Downloads fan', 'The Downloads stack opened from the Dock as a fan: five recent files with names and previews and an Open in Files button.', 1600, 900, 'Desktop'),
    s('side-by-side', 'Two windows side by side', 'Files and Text Editor snapped to the left and right halves of the screen with the Super and arrow keys.', 1600, 900, 'Desktop'),
    s('files-list', 'Files, list view', 'The Files app in the Documents folder in list view, with the sidebar of favourites, locations and tools.', 1600, 900, 'Apps and settings'),
    s('files-icons', 'Files, icon view', 'The Files app in icon view, showing twelve holiday photos with small previews.', 1600, 900, 'Apps and settings'),
    s('terminal', 'Terminal', 'The Terminal in the Documents folder listing files and showing a text file.', 1600, 900, 'Apps and settings'),
    s('text', 'Text Editor', 'The Text Editor showing a short garden plan with line numbers and a status line.', 1600, 900, 'Apps and settings'),
    s('photos', 'Photos', 'The Photos app, Library view, with holiday photos grouped by day.', 1600, 900, 'Apps and settings'),
    s('store', 'App Store', 'The App Store showing the Discover page with a featured browser and Editors\' Choice apps.', 1600, 688, 'Apps and settings'),
    s('settings-appearance', 'Appearance settings', 'Settings, Appearance page: light, dark and auto modes, icon tiles, window appearance, accent colours and icon style.', 1600, 900, 'Apps and settings'),
    s('settings-wallpaper', 'Wallpaper settings', 'Settings, Wallpaper page with a preview, the displays list and a row of dynamic wallpapers.', 1600, 900, 'Apps and settings'),
    s('settings-display', 'Display settings', 'Settings, Displays page with the monitor, refresh rate, resolution choices, brightness and Night Light.', 1600, 900, 'Apps and settings'),
    s('settings-sound', 'Sound settings', 'Settings, Sound page with volume, output devices, microphone and sound effects.', 1600, 900, 'Apps and settings'),
    s('settings-battery', 'Battery settings', 'Settings, Battery page with charge level, battery health, cycle count and power profiles.', 1600, 900, 'Apps and settings'),
    s('settings-about', 'About this computer', 'Settings, About page: Sankasi OS by Qiaben Healthcare Solutions Pvt. Ltd., with processor, graphics, memory, storage, kernel and uptime.', 1600, 900, 'Apps and settings'),
    s('greeter', 'Login screen', 'The Sankasi OS login screen with the date and time, the user Asha with an owl avatar, a password field and Sleep, Restart and Shut Down buttons.', 1600, 900, 'Login and installation'),
    s('installer-welcome', 'Installer, language', 'The first screen of the Sankasi OS installer: choose your language.', 960, 720, 'Login and installation'),
    s('installer-disk', 'Installer, choose a disk', 'The installer asking where to install: an internal SSD that holds Windows 11 and a USB flash drive, with an option to encrypt the disk.', 960, 720, 'Login and installation'),
    s('installer-type', 'Installation type', 'The installer asking how to install: alongside the existing system, erase the disk, or manual partitioning.', 960, 720, 'Login and installation'),
    s('installer-alongside', 'Install alongside another system', 'The installer splitting disk space between an existing Windows 11 and Sankasi OS with a slider.', 960, 720, 'Login and installation'),
    s('installer-account', 'Account setup', 'The installer screen for creating your account: full name, username, password and shell.', 960, 720, 'Login and installation'),
    s('installer-summary', 'Review and install', 'The installer summary of the disk, installation type, account and language before it starts.', 960, 720, 'Login and installation'),
    s('installer-progress', 'Installing', 'The installer copying the system to the disk, 42 percent done.', 960, 720, 'Login and installation'),
    s('desktop-light', 'Sankasi desktop, light look', 'The Sankasi OS desktop in the light look: pale wallpaper with blue, teal, violet and pink waves, black top bar and the Dock.', 1600, 900, 'Light look'),
    s('launcher-light', 'App launcher, light look', 'The app launcher in the light look, open at the top left of the desktop.', 1600, 900, 'Light look'),
    s('control-centre-light', 'Control Centre, light look', 'The Control Centre in the light look with the connection switches, brightness and sound sliders.', 1600, 900, 'Light look'),
    s('calendar-light', 'Calendar panel, light look', 'The calendar panel in the light look, with the events of the day.', 1600, 900, 'Light look'),
    s('notifications-light', 'Notifications, light look', 'A notification banner in the light look at the top right of the desktop.', 1600, 900, 'Light look'),
    s('downloads-fan-light', 'Downloads fan, light look', 'The Downloads fan in the light look: recent files with names and previews above the Dock.', 1600, 900, 'Light look'),
    s('side-by-side-light', 'Two windows side by side, light look', 'Files and Text Editor side by side in the light look.', 1600, 900, 'Light look'),
    s('files-list-light', 'Files, list view, light look', 'The Files app in list view in the light look.', 1600, 900, 'Light look'),
    s('files-icons-light', 'Files, icon view, light look', 'The Files app in icon view in the light look, showing holiday photos.', 1600, 900, 'Light look'),
    s('terminal-light', 'Terminal, light look', 'The Terminal in the light look.', 1600, 900, 'Light look'),
    s('text-light', 'Text Editor, light look', 'The Text Editor in the light look.', 1600, 900, 'Light look'),
    s('photos-light', 'Photos, light look', 'The Photos library in the light look.', 1600, 900, 'Light look'),
    s('settings-appearance-light', 'Appearance settings, light look', 'Settings, Appearance page in the light look.', 1600, 900, 'Light look'),
    s('settings-wallpaper-light', 'Wallpaper settings, light look', 'Settings, Wallpaper page in the light look.', 1600, 900, 'Light look'),
    s('settings-display-light', 'Display settings, light look', 'Settings, Displays page in the light look.', 1600, 900, 'Light look'),
    s('settings-sound-light', 'Sound settings, light look', 'Settings, Sound page in the light look.', 1600, 900, 'Light look'),
    s('settings-battery-light', 'Battery settings, light look', 'Settings, Battery page in the light look.', 1600, 900, 'Light look'),
    s('settings-about-light', 'About this computer, light look', 'Settings, About page in the light look.', 1600, 900, 'Light look'),
  ].map((x) => [x.id, x]),
);

export const groups: ScreenGroup[] = ['Desktop', 'Apps and settings', 'Login and installation', 'Light look'];

export const galleryOrder: string[] = [
  'desktop',
  'launcher',
  'control-centre',
  'calendar',
  'notifications',
  'downloads-fan',
  'side-by-side',
  'files-list',
  'files-icons',
  'terminal',
  'text',
  'photos',
  'store',
  'settings-appearance',
  'settings-wallpaper',
  'settings-display',
  'settings-sound',
  'settings-battery',
  'settings-about',
  'greeter',
  'installer-welcome',
  'installer-disk',
  'installer-type',
  'installer-alongside',
  'installer-account',
  'installer-summary',
  'installer-progress',
  'desktop-light',
  'launcher-light',
  'control-centre-light',
  'calendar-light',
  'notifications-light',
  'downloads-fan-light',
  'side-by-side-light',
  'files-list-light',
  'files-icons-light',
  'terminal-light',
  'text-light',
  'photos-light',
  'settings-appearance-light',
  'settings-wallpaper-light',
  'settings-display-light',
  'settings-sound-light',
  'settings-battery-light',
  'settings-about-light',
];

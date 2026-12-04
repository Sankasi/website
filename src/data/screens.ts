// Real screenshots of Sankasi OS (early development builds).
// Files live in static/img/screens/<id>.webp with <id>-thumb.webp previews.

export type ScreenGroup = 'Desktop' | 'Apps and settings' | 'Login and installation';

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
    s('desktop', 'Sankasi desktop', 'The Sankasi OS desktop with the top bar over a soft blue, teal and violet wallpaper.', 1600, 900, 'Desktop'),
    s('launcher', 'App launcher', 'The Sankasi OS app launcher open on the desktop, with a search field, an app grid and recent apps.', 1600, 900, 'Desktop'),
    s('launcher-detail', 'App launcher detail', 'Close-up of the app launcher: search field, app grid and a row of recent apps.', 600, 374, 'Desktop', 400),
    s('calendar', 'Calendar panel', 'The calendar panel opened from the clock in the top bar, showing December with week numbers.', 1600, 900, 'Desktop'),
    s('notifications', 'Notification centre', 'The notification centre open on the right of the desktop.', 1600, 900, 'Desktop'),
    s('notifications-detail', 'Notification centre detail', 'Close-up of the notification centre with Do Not Disturb, grouped notifications and an updates card.', 420, 772, 'Desktop', 400),
    s('store', 'App Store', 'The App Store showing popular apps and categories to browse.', 1600, 376, 'Apps and settings'),
    s('settings-appearance', 'Appearance settings', 'Settings, Appearance page: dark, light and auto modes, accent colours and text size.', 1600, 907, 'Apps and settings'),
    s('settings-wallpaper', 'Wallpaper settings', 'Settings, Wallpaper page with a preview and a choice of wallpapers.', 1600, 907, 'Apps and settings'),
    s('settings-display', 'Display settings', 'Settings, Display page with monitor arrangement, resolution and refresh rate.', 1600, 911, 'Apps and settings'),
    s('settings-power', 'Power settings', 'Settings, Power page with power modes, screen blank and lock timings.', 1600, 907, 'Apps and settings'),
    s('settings-sound', 'Sound settings', 'Settings, Sound page with volume, sound effects and output devices.', 1600, 907, 'Apps and settings'),
    s('greeter', 'Login screen', 'The Sankasi OS login screen with a clock, a user avatar and a password field.', 1600, 900, 'Login and installation'),
    s('installer-welcome', 'Installer welcome', 'The first screen of the Sankasi OS installer: Welcome to Sankasi OS.', 1600, 900, 'Login and installation'),
    s('installer-type', 'Installation choices', 'The installer asking how to install: alongside another system, erase the disk, or manual partitioning.', 1280, 800, 'Login and installation'),
    s('installer-alongside', 'Install alongside another system', 'The installer splitting disk space between an existing system and Sankasi OS.', 1280, 800, 'Login and installation'),
    s('installer-account', 'Account setup', 'The installer screen for creating your user account.', 1600, 900, 'Login and installation'),
  ].map((x) => [x.id, x]),
);

export const groups: ScreenGroup[] = ['Desktop', 'Apps and settings', 'Login and installation'];

export const galleryOrder: string[] = [
  'desktop',
  'launcher',
  'calendar',
  'notifications',
  'store',
  'settings-appearance',
  'settings-wallpaper',
  'settings-display',
  'settings-power',
  'settings-sound',
  'greeter',
  'installer-welcome',
  'installer-type',
  'installer-alongside',
  'installer-account',
];

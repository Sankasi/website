---
sidebar_position: 27
title: Weather
slug: /apps/weather
description: "Weather in Sankasi OS: current conditions, hourly and 10-day forecasts for saved cities, using Open-Meteo with no account or key."
---

# Weather

Weather shows current conditions and forecasts for the cities you save. Forecasts come from Open-Meteo, which needs no account or key.

## Key tasks

- **Current conditions:** the main view shows the temperature, a conditions icon, a short description, the day's high and low, and the wind speed.
- **Hourly forecast:** scroll sideways through the next 24 hours, with the temperature and a conditions icon for each hour.
- **Daily forecast:** the 10-day list shows each day's conditions, high and low. Click a day to see its chance of precipitation and wind.
- **Add locations:** type a city name in the search bar in the sidebar and press Enter. The first match is added. Search uses Open-Meteo's city search, so it needs an internet connection; if no city is found, or the search cannot be reached, Weather says so.
- **Manage locations:** drag a city to reorder it. Swipe it to the left, or click its trash icon, to remove it.
- **Units:** switch between Metric (°C, km/h) and Imperial (°F, mph) with the control at the top right.

## Keyboard shortcuts

| Shortcut | Action |
| --- | --- |
| Ctrl+F | Search for a city |
| Ctrl+R | Refresh the forecast |
| Ctrl+, | Open Weather Settings |
| Left / Right | Move between hours in the hourly forecast |
| Up / Down | Move between days in the daily forecast |
| Esc | Close Settings or stop searching |

## Data sources

Weather fetches data from Open-Meteo by default. While the window is open, the forecast refreshes every 30 minutes. If the data is more than 2 hours old, an "Updated ... ago" note appears under the current conditions.

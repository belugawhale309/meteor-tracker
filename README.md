# Geminids over Chennai: live meteor tracker

**Live app:** https://belugawhale309.github.io/meteor-tracker/

**Data sources** (retrieved 13 Dec 2026, UTC):
[NASA JPL Horizons](https://ssd.jpl.nasa.gov/horizons/) (Sun and Moon positions) ·
[NASA: 2026 Geminids guide](https://www.nasa.gov/blogs/watch-the-skies/2026/12/08/dark-skies-dazzling-streaks-your-guide-to-the-2026-geminids/) (peak night, about 50/h, best around 3 a.m.) ·
[NASA Science: Geminids](https://science.nasa.gov/solar-system/meteors-meteorites/geminids/) (150/h under perfect conditions, 35 km/s) ·
[NASA HEASARC: Bright Star Catalogue](https://heasarc.gsfc.nasa.gov/W3Browse/star-catalog/bsc5p.html) (constellation stars) ·
[IMO working list](https://www.imo.net/files/data/vmdb/vmdbrad.txt) (radiant coordinates) ·
[Open-Meteo](https://open-meteo.com/) (cloud forecast, not NASA)

A phone-first web app for the **Geminid meteor shower, 13–15 December 2026** (ஜெமினிட் விண்கல் மழை), as seen from Chennai and nearby dark sites. It shows what's happening in the sky right now, tells you when to leave and when to look, and rings alarms on your iPhone.

## What it does

| | |
|---|---|
| **Sources on top** | Links to NASA JPL Horizons, NASA, NASA Science, IMO and Open-Meteo sit under the title, each saying what it backs up and when it was retrieved. |
| **Live sky** | A sky chart showing the radiant (in Gemini, near Castor) and the Moon. It updates every second. |
| **Meteors per hour** | NASA's published rate for your sky, scaled by how high the radiant is. No number is shown where NASA gives none. |
| **Night plan** | Times for leaving, starting to watch, the radiant at its highest, the best hour and dawn. There's a plan for each night (Sun 13 → Mon 14, Mon 14 → Tue 15). |
| **Your location** | It asks for location permission when you open it and follows you as you travel. |
| **Where to look** | Gemini and eight neighbouring constellations, each with its live height, compass direction and distance from the radiant. Star positions come from the Yale Bright Star Catalogue at NASA HEASARC. |
| **AR sky view** | Works on iPhone (Safari) and Android (Chrome). Point the phone at the sky to see 1,010 real naked-eye stars in their catalogue colours, Gemini and the neighbouring constellations, the radiant, the Moon and the horizon over the live camera. An arrow points to the radiant when it is off-screen, and a slider corrects any remaining compass error. |
| **Meet the Geminids** | A short guide to the shower and its parent asteroid 3200 Phaethon, using NASA facts and three NASA-published photos, each with its caption, credit and source link. |
| **Red night-vision mode** | The floating eye button, which also works inside the AR view, turns the whole screen red-only, so your eyes stay adapted to the dark. It is drawn as a full-screen red layer that keeps only the red light of everything beneath it, including the camera. It never blocks taps, and the app remembers your choice. Turn your phone's brightness down too. |
| **Cinematic design** | Built in the *Cinematic Interstellar* style from the Cosmos UI skills, with nebula colours (lilac, pink, cyan). It has three layers of depth: the real stars above you, slow nebula light, and the NASA meteor photo up front. A sticky menu of seven numbered chapters highlights where you are, and you scroll normally. Glass panels fall back to solid ones without blur support or with high-contrast settings. Motion stops when reduced motion is on, and the title shrinks so a place name never breaks mid-word. |
| **Title follows the place** | The heading and browser tab read “Geminids over Kovalam”, “Geminids over Chennai” and so on. For GPS positions, the place name comes from OpenStreetMap Nominatim. |
| **Preset sites** | Marina, Kovalam (ECR), south of Mahabalipuram, Pulicat, and Yelagiri hills. |
| **Cloud forecast** | Average and best-hour cloud cover for 22:00–05:00 at your spot, from Open-Meteo. |
| **Alarms** | Calendar alerts, Clock-app times you can copy, and a page that rings while it's open. |

## Using it on iPhone

1. Open the live link in **Safari**. Allow location ("While Using App").
2. Optional: Share → **Add to Home Screen** to open it full-screen like an app.
3. Set alarms in whichever of these ways suits you:
   - **Add Chennai plan to Calendar** or **Add my current plan**, then tap **Add All**. These alerts work while the phone is locked, but they're silent when the ring/silent switch is on silent.
   - **Copy alarm times** and set them in the **Clock** app. Clock alarms are the only ones that ring through silent mode.
   - **Arm in-page alarms** keeps the screen awake and beeps at each key moment. Safari has to stay open in front.

**AR sky view:** tap **Open AR sky view**, then allow Camera and Motion & Orientation (Android: allow camera, and motion sensors if Chrome asks). Hold the phone upright and point it at the sky. If the drawn stars sit beside the real ones, drag **Compass correction** until they line up. If the compass reports poor accuracy, the app asks you to wave the phone in a figure-8.

### How the compass is kept steady

The overlay used to jump because it trusted the raw compass every frame. Now:

- **iPhone:** the gyroscope drives motion, which is smooth but has no idea where north is. The compass (`webkitCompassHeading`) only slowly corrects that north offset, and readings from an uncalibrated compass are ignored.
- **Android:** the app uses the north-referenced `deviceorientationabsolute` stream and falls back to the relative stream only if that stream stays silent. Before, it mixed the two streams, which made the overlay jump.
- The orientation is smoothed frame to frame.

In a simulated test with ±12° of compass noise, the drift while the phone was held still dropped from 24° to 3.5°. That test ran on a simulated phone, not a real one.

If location is off, turn it on in Settings → Privacy & Security → Location Services → Safari Websites → While Using.

## Files

| File | Purpose |
|---|---|
| `index.html` | The whole app: layout, styles and logic. No build step. |
| `ephemeris.js` | NASA/JPL Horizons Sun and Moon tables. Generated by `build-ephemeris.py`. |
| `stars.js` | Bright-star positions and the star field from NASA HEASARC. Generated by `build-stars.py`. |
| `img/` | The three NASA photos, resized for phones. |
| `astro.js` | Interpolates the Horizons tables, places the IMO radiant, converts positions to your location, and holds NASA's published figures. |
| `geminids-chennai.ics` | A ready-made calendar for both nights (south of Mahabalipuram, 60 min travel). |
| `build-ics.js` | Rebuilds the `.ics` file: `node build-ics.js` |
| `stamp.js` | Adds version tags to the script links after `astro.js` or `ephemeris.js` changes: `node stamp.js` |

## Run locally

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

Browsers only allow location on `https://` pages or on `localhost`.

## Deploy

GitHub Pages serves the repository root from the branch chosen in **Settings → Pages → Deploy from a branch**. A push to that branch goes live in about a minute.

## Where every number comes from

Nothing in the app is invented. Each input comes from a named source:

| What | Source |
|---|---|
| Sun and Moon positions, moonset, darkness (Sun 18° below the horizon), dawn, Moon phase | **NASA/JPL Horizons** ephemeris, Chennai, 5-minute steps for both nights (`ephemeris.js`, rebuilt by `python3 build-ephemeris.py`). The app matches Horizons' own elevations to within 0.003°. |
| Peak night (13–14 Dec), active dates (4–17 Dec), about 50/h under clear dark skies (closer to 60 when truly dark), best time around 3 a.m. | [NASA Watch the Skies, 8 Dec 2026](https://www.nasa.gov/blogs/watch-the-skies/2026/12/08/dark-skies-dazzling-streaks-your-guide-to-the-2026-geminids/) |
| 150/h under perfect conditions, 35 km/s, parent asteroid 3200 Phaethon | [NASA Science: Geminids](https://science.nasa.gov/solar-system/meteors-meteorites/geminids/) |
| Radiant RA 112.3°, Dec +32.5° at solar longitude 262.00°, drift +1.02° / −0.07° per degree | [IMO working list](https://www.imo.net/files/data/vmdb/vmdbrad.txt). NASA names only "the constellation Gemini". |
| Constellation star positions and the star field | [Yale Bright Star Catalogue, 5th revised ed., at NASA HEASARC](https://heasarc.gsfc.nasa.gov/W3Browse/star-catalog/bsc5p.html): 27 named stars in 9 constellations plus all 1,010 stars brighter than magnitude 4.6, with their B−V colour index (`stars.js`, rebuilt by `python3 build-stars.py`, which needs `pip install astropy`). Stick-figure lines are for orientation only. |
| Photos | NASA Science Geminids page (2014 composite, NASA/MSFC/Danielle Moser; Phaethon radar, Arecibo Observatory/NASA/NSF) and NASA's 2026 Geminids guide (NASA/Bill Dunford). They are stored in `img/` with their credits shown under each one. NASA's image library has no other Geminid photos, and ESA's image search was unavailable. |
| Place name in the title | [OpenStreetMap Nominatim](https://nominatim.openstreetmap.org/) reverse geocoding, only for GPS positions. Not NASA. Asked again only after a move of 2 km or more. |
| Cloud forecast | [Open-Meteo](https://open-meteo.com/). Not NASA, which does not forecast weather. It only triggers warnings and never changes the rate. |

The only calculations in the app are geometry: sidereal time (IAU 1982), conversion to altitude and azimuth for your location, and the standard sin(radiant altitude) scaling of NASA's rate. Where NASA gives no number (suburban or city skies, the night after the peak), the app shows none.

## Limits

- AR alignment depends on the phone's compass and an assumed camera field of view of about 65°. It's approximate, especially near cars or metal.
- Web pages can't schedule true background alarms on iOS, which is why the app offers the three kinds of alarm above.
- The cloud forecast comes from Open-Meteo's free API and needs internet. Everything else is computed on the phone.
- The NASA data covers 13 Dec 17:30 IST to 15 Dec 07:30 IST only.

## Sources

- [NASA/JPL Horizons](https://ssd.jpl.nasa.gov/horizons/): Sun and Moon ephemeris ([API](https://ssd-api.jpl.nasa.gov/doc/horizons.html))
- [NASA Watch the Skies: Your guide to the 2026 Geminids](https://www.nasa.gov/blogs/watch-the-skies/2026/12/08/dark-skies-dazzling-streaks-your-guide-to-the-2026-geminids/)
- [NASA Science: Geminids](https://science.nasa.gov/solar-system/meteors-meteorites/geminids/)
- [International Meteor Organization: working list of visual meteor showers](https://www.imo.net/files/data/vmdb/vmdbrad.txt)
- [NASA HEASARC: Yale Bright Star Catalogue (bsc5p)](https://heasarc.gsfc.nasa.gov/W3Browse/star-catalog/bsc5p.html)
- [Open-Meteo](https://open-meteo.com/) for cloud forecasts (not NASA)

Earlier versions also used EarthSky and Star Walk peak-time estimates. Those were removed when the app switched to NASA-only figures.

## License

[MIT](LICENSE) © 2026 belugawhale309

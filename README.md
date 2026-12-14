# Geminids over locations Globally: live meteor tracker

**Live app:** https://belugawhale309.github.io/meteor-tracker/

**Data sources** (retrieved 13 Dec 2026, UTC):
[NASA JPL Horizons](https://ssd.jpl.nasa.gov/horizons/) (Sun and Moon positions) ·
[NASA: 2026 Geminids guide](https://www.nasa.gov/blogs/watch-the-skies/2026/12/08/dark-skies-dazzling-streaks-your-guide-to-the-2026-geminids/) (peak night, about 50/h, best around 3 a.m.) ·
[NASA Science: Geminids](https://science.nasa.gov/solar-system/meteors-meteorites/geminids/) (150/h under perfect conditions, 35 km/s) ·
[NASA HEASARC: Bright Star Catalogue](https://heasarc.gsfc.nasa.gov/W3Browse/star-catalog/bsc5p.html) (constellation stars) ·
[IMO working list](https://www.imo.net/files/data/vmdb/vmdbrad.txt) (radiant coordinates) ·
[Open-Meteo](https://open-meteo.com/) (cloud forecast, not NASA)

A phone-first web app for the **Geminid meteor shower, 13–15 December 2026** (ஜெமினிட் விண்கல் மழை), built for Chennai and nearby dark sites, and it works anywhere in the world in your local time zone. It shows what's happening in the sky right now, tells you when to leave and when to look, and rings alarms on your iPhone.

## Screenshots

> **How to read these.** Every screenshot is the real app, not a mock-up. They were captured on an iPhone-sized screen (390 × 844) with the clock fixed at **02:30 IST on 14 Dec 2026**, the peak night, at the site south of Mahabalipuram. Every number on screen was computed from the sources below, not typed in. Each caption says where its numbers come from.

<table>
<tr>
<td width="33%" valign="top"><img src="docs/screenshots/01-tonight.jpg" alt="Chapter 01 Tonight: NASA meteor photo, title, sources, verdict and live numbers"><br><b>01 · Tonight.</b> NASA meteor photo (NASA/Bill Dunford), source links, the verdict and live numbers. <b>47 meteors/h</b> = NASA's 50/h × sin(69° radiant height). The 69° comes from the IMO radiant converted to your location.</td>
<td width="33%" valign="top"><img src="docs/screenshots/02-sky-chart.jpg" alt="Round sky chart with real stars, Gemini, the radiant and constellation names"><br><b>Sky chart.</b> Your sky now, with the horizon at the edge and overhead in the centre. The stars are real (NASA HEASARC catalogue, coloured by their B−V colour index), plus Gemini's figure and the radiant.</td>
<td width="33%" valign="top"><img src="docs/screenshots/03-where-to-look.jpg" alt="Chapter 02 Where to look: constellations with live height and direction"><br><b>02 · Where to look.</b> Gemini and its neighbours, each with its live height, direction and distance from the radiant. Positions come from the NASA HEASARC star catalogue.</td>
</tr>
<tr>
<td valign="top"><img src="docs/screenshots/04-plan.jpg" alt="Chapter 03 night plan with leave, start, radiant highest, best viewing and dawn"><br><b>03 · Night plan.</b> Moonset, full darkness and dawn come from NASA JPL Horizons. The radiant's highest point is calculated. "Best viewing around 3 a.m." is NASA's advice.</td>
<td valign="top"><img src="docs/screenshots/05-forecast.jpg" alt="Hour-by-hour bars of meteors per hour"><br><b>Hour-by-hour forecast.</b> NASA's 50/h × sin(radiant height), shown only while the sky is fully dark. The current half-hour is highlighted.</td>
<td valign="top"><img src="docs/screenshots/06-alarms.jpg" alt="Chapter 04 Alarms: calendar, Clock-app times and in-page alarm"><br><b>04 · Alarms.</b> Calendar alerts, Clock-app times to copy (the only alarms that ring through silent mode), and an in-page alarm.</td>
</tr>
<tr>
<td valign="top"><img src="docs/screenshots/10-ar-sky-view.jpg" alt="AR sky view with Gemini, Castor, Pollux, the radiant ring and compass correction"><br><b>AR sky view.</b> Real stars, Gemini's figure, the radiant and the horizon over the camera. In this capture the camera image is replaced by black and the phone's orientation is simulated, because a test browser has no real sky or compass.</td>
<td valign="top"><img src="docs/screenshots/11-ar-night-vision.jpg" alt="AR sky view in red night-vision mode"><br><b>AR in red night-vision mode.</b> The eye button turns everything red-only, including the camera, so your eyes stay adapted to the dark.</td>
<td valign="top"><img src="docs/screenshots/12-night-vision.jpg" alt="Main page in red night-vision mode"><br><b>Night-vision mode on the page.</b> Every chapter stays usable in red.</td>
</tr>
<tr>
<td valign="top"><img src="docs/screenshots/07-story.jpg" alt="Chapter 05 Meet the Geminids with NASA facts"><br><b>05 · The story.</b> 3200 Phaethon, 35 km/s, active dates and rates, each quoted from NASA and credited.</td>
<td valign="top"><img src="docs/screenshots/08-nasa-photos.jpg" alt="NASA photos with captions, credits and source notes"><br><b>NASA photos.</b> Each photo carries NASA's own caption, its credit and a source link. Where the photo itself disagrees with the caption (a 2010 date stamp, a Perseid-season camera date), a note says so.</td>
<td valign="top"><img src="docs/screenshots/09-sources.jpg" alt="Chapter 07 Where every number comes from"><br><b>07 · Sources.</b> Every input and its source, with links. Sources that aren't NASA (IMO, Open-Meteo, OpenStreetMap) are labelled as such.</td>
</tr>
</table>

<img src="docs/screenshots/13-desktop.jpg" alt="Desktop layout: full-width NASA photo, title, live numbers and the sky chart">

**Desktop.** The same app at 1440 px wide: a full-width photo, the live numbers and the sky chart side by side.

## What it does

| | |
|---|---|
| **Sources on top** | Links to NASA JPL Horizons, NASA, NASA Science, IMO and Open-Meteo sit under the title, each saying what it backs up and when it was retrieved. |
| **Live sky** | A sky chart showing the radiant (in Gemini, near Castor) and the Moon. It updates every second. |
| **Meteors per hour** | NASA's published rate for your sky, scaled by how high the radiant is. No number is shown where NASA gives none. |
| **Night plan** | Times for leaving, starting to watch, the radiant at its highest, NASA's best time (3 a.m. local) and dawn. There's a plan for each night (13 → 14 and 14 → 15 Dec, 18:00–06:30 local). |
| **Works worldwide, in local time** | Every time is shown in the place's own time zone, with familiar labels where they exist: IST, EST/CST/PST, GMT, CET, JST, AEDT, NZDT; otherwise GMT±h. Preset sites use IST; GPS uses your phone's time zone. **Without location access**, the phone's time zone picks the zone's principal city from the IANA time zone database (Chicago for US Central, Paris for France, Tokyo for Japan). A notice then reads "Approximate: Chicago time zone. Allow location for your exact spot", with a **Use my location** button. Phones set to India keep the Mahabalipuram default. |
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

## Using it on your phone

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
| `ephemeris.js` | NASA/JPL Horizons Sun and Moon tables (from Earth's centre, with the Moon's distance). Generated by `build-ephemeris.py`. |
| `stars.js` | Bright-star positions and the star field from NASA HEASARC. Generated by `build-stars.py`. |
| `tzcities.js` | Time-zone principal cities from the IANA tz database. Generated by `build-tzcities.py`. |
| `img/` | The three NASA photos, resized for phones. |
| `docs/screenshots/` | README screenshots of the real app (about 0.9 MB in total). |
| `astro.js` | Interpolates the Horizons tables, places the IMO radiant, converts positions to your location, and holds NASA's published figures. |
| `geminids-chennai.ics` | A ready-made calendar for both nights (south of Mahabalipuram, 60 min travel). |
| `build-ics.js` | Rebuilds the `.ics` file: `node build-ics.js` |
| `stamp.js` | Adds version tags to the script links after `astro.js`, `ephemeris.js`, `stars.js` or `tzcities.js` changes: `node stamp.js` |

## Run locally

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

Browsers only allow location on `https://` pages or on `localhost`.

## Deploy

GitHub Pages publishes the repository root from **`main`** (Settings → Pages → Deploy from a branch). A merge or push to `main` goes live in about a minute.

To refresh the README screenshots, run the app locally and capture it with Playwright at 390 × 844 with the clock fixed. The images are in `docs/screenshots/`.

## Where every number comes from

Nothing in the app is invented. Each input comes from a named source:

| What | Source |
|---|---|
| Sun and Moon positions, moonset, darkness (Sun 18° below the horizon), dawn, Moon phase | **NASA/JPL Horizons** ephemeris: positions from Earth's centre plus the Moon's distance, every 5 minutes from 13 Dec 00:00 to 16 Dec 00:00 UTC, which covers both nights in every time zone (`ephemeris.js`, rebuilt by `python3 build-ephemeris.py`). The app shifts the Moon to your exact spot (up to 0.9° of parallax) and converts both bodies to your sky. Checked against Horizons' own figures for Chennai, London, New York, Sydney and Honolulu: within 0.005° everywhere. |
| Peak night (13–14 Dec), active dates (4–17 Dec), about 50/h under clear dark skies (closer to 60 when truly dark), best time around 3 a.m. | [NASA Watch the Skies, 8 Dec 2026](https://www.nasa.gov/blogs/watch-the-skies/2026/12/08/dark-skies-dazzling-streaks-your-guide-to-the-2026-geminids/) |
| 150/h under perfect conditions, 35 km/s, parent asteroid 3200 Phaethon | [NASA Science: Geminids](https://science.nasa.gov/solar-system/meteors-meteorites/geminids/) |
| Radiant RA 112.3°, Dec +32.5° at solar longitude 262.00°, drift +1.02° / −0.07° per degree | [IMO working list](https://www.imo.net/files/data/vmdb/vmdbrad.txt). NASA names only "the constellation Gemini". |
| Constellation star positions and the star field | [Yale Bright Star Catalogue, 5th revised ed., at NASA HEASARC](https://heasarc.gsfc.nasa.gov/W3Browse/star-catalog/bsc5p.html): 27 named stars in 9 constellations plus all 1,010 stars brighter than magnitude 4.6, with their B−V colour index (`stars.js`, rebuilt by `python3 build-stars.py`, which needs `pip install astropy`). Stick-figure lines are for orientation only. |
| Photos | NASA Science Geminids page (2014 composite, NASA/MSFC/Danielle Moser; Phaethon radar, Arecibo Observatory/NASA/NSF) and NASA's 2026 Geminids guide (NASA/Bill Dunford). They are stored in `img/` with their credits shown under each one. NASA's image library has no other Geminid photos, and ESA's image search was unavailable. |
| City used without location access | [IANA time zone database](https://www.iana.org/time-zones) (tzdb 2026f, `zone1970.tab` and `backward`): each zone's principal city and coordinates, including old alias names such as Asia/Calcutta and US/Central (`tzcities.js`, rebuilt by `python3 build-tzcities.py`). |
| Place name in the title | [OpenStreetMap Nominatim](https://nominatim.openstreetmap.org/) reverse geocoding, only for GPS positions. Not NASA. Asked again only after a move of 2 km or more. |
| Cloud forecast | [Open-Meteo](https://open-meteo.com/). Not NASA, which does not forecast weather. It only triggers warnings and never changes the rate. |

The only calculations in the app are geometry: sidereal time (IAU 1982), conversion to altitude and azimuth for your location, and the standard sin(radiant altitude) scaling of NASA's rate. Where NASA gives no number (suburban or city skies, the night after the peak), the app shows none.

## Limits

- AR alignment depends on the phone's compass and an assumed camera field of view of about 65°. It's approximate, especially near cars or metal.
- Web pages can't schedule true background alarms on iOS, which is why the app offers the three kinds of alarm above.
- The cloud forecast comes from Open-Meteo's free API and needs internet. Everything else is computed on the phone.
- The NASA data covers 13 Dec 00:00 to 16 Dec 00:00 UTC, which is both viewing nights in every time zone. Outside that window the app says so.
- GPS positions use your phone's time zone, so if the phone is set to a different zone from where you stand, the times follow the phone.
- Without location access the city is only approximate: darkness and radiant times can differ by up to about an hour across a large time zone.
- Zone labels come from the browser's built-in time-zone names, so some browsers may show GMT±h instead of an abbreviation.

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

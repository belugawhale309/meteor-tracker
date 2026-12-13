# Geminids over Chennai: live meteor tracker

**Live app:** https://belugawhale309.github.io/meteor-tracker/

A phone-first web app for the **Geminid meteor shower, 13–15 December 2026** (ஜெமினிட் விண்கல் மழை), as seen from Chennai and nearby dark sites. It shows what's happening in the sky right now, tells you when to leave and when to look, and rings alarms on your iPhone.

## What it does

| | |
|---|---|
| **Live sky** | A sky chart showing the radiant (in Gemini, near Castor) and the Moon. It updates every second. |
| **Meteors per hour** | A live estimate that accounts for radiant height, the shower's activity curve, sky darkness, twilight, moonlight and forecast cloud. |
| **Night plan** | Times for leaving, starting to watch, the radiant at its highest, the best hour and dawn. There's a plan for each night (Sun 13 → Mon 14, Mon 14 → Tue 15). |
| **Your location** | It asks for location permission when you open it and follows you as you travel. It also estimates sky darkness from your distance to Chennai. |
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

If location is off, turn it on in Settings → Privacy & Security → Location Services → Safari Websites → While Using.

## Files

| File | Purpose |
|---|---|
| `index.html` | The whole app: layout, styles and logic. No build step. |
| `astro.js` | Positions of the Sun, Moon and radiant, and the Geminid activity model. It's shared by the page and the calendar script. |
| `geminids-chennai.ics` | A ready-made calendar for both nights (south of Mahabalipuram, 60 min travel). |
| `build-ics.js` | Rebuilds the `.ics` file: `node build-ics.js` |

## Run locally

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

Browsers only allow location on `https://` pages or on `localhost`.

## Deploy

GitHub Pages serves the repository root from the branch chosen in **Settings → Pages → Deploy from a branch**. A push to that branch goes live in about a minute.

## How the numbers are made

- **Positions:** low-precision formulas, good to about 0.01° for the Sun and about 0.3° for the Moon. The times they give are within a minute or two.
- **Activity (ZHR):** peak forecasts for 2026 disagree. EarthSky gives 05:44 UT on 14 Dec, and the IMO, as quoted by Star Walk, gives about 14:00 UT. The model therefore holds ZHR 150 from 03:00 to 14:00 UT on 14 Dec. Before that it rises slowly (0.39 dex/day); after it, it falls faster (0.65 dex/day).
- **Visible rate:** ZHR × sin(radiant altitude) ÷ 2.6^(6.5 − limiting magnitude), reduced for twilight and moonlight, then for forecast cloud.
- **Sky darkness from location:** a rough guess. Under 15 km from central Chennai counts as city (mag 3.5), under 35 km as suburb (4.5), under 120 km as dark coast (5.5), and anything further as dark hills (6.3). You can override it in the app.

Treat the rates as a guide. Real counts vary with your eyes, the horizon around you and haze.

## Limits

- Web pages can't schedule true background alarms on iOS, which is why the app offers the three kinds of alarm above.
- The cloud forecast comes from Open-Meteo's free API and needs internet. Everything else is computed on the phone.
- The dates and the radiant model are set for the 2026 shower only.

## Sources

- [EarthSky: Geminid meteor shower guide](https://earthsky.org/astronomy-essentials/everything-you-need-to-know-geminid-meteor-shower/)
- [Star Walk: Geminids 2026](https://starwalk.space/en/news/geminid-meteor-shower)
- [NASA: Your guide to the 2026 Geminids](https://www.nasa.gov/blogs/watch-the-skies/2026/12/08/dark-skies-dazzling-streaks-your-guide-to-the-2026-geminids/)
- [Open-Meteo](https://open-meteo.com/) for cloud forecasts

## License

[MIT](LICENSE) © 2026 belugawhale309

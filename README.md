# meteor-tracker

Live tracker for the **Geminid meteor shower over Chennai, 13–15 December 2026** (ஜெமினிட் விண்கல் மழை).

- `index.html`: the app. It shows the live radiant position, the Moon, the expected meteors per hour (adjusted for sky darkness and forecast cloud), a timed plan for each night, and alarms.
- `astro.js`: low-precision Sun, Moon and radiant positions, plus the Geminid activity model.
- `geminids-chennai.ics`: calendar events with alerts for both nights. Rebuild with `node build-ics.js`.

## iPhone alarms
1. Open the app in Safari and tap **Add Chennai plan to Calendar** to get alerts that work while the phone is locked.
2. Set Clock-app alarms at the times the app lists. These are the only alarms that ring through silent mode.
3. Tap **Arm in-page alarms** to keep the screen awake with the page ringing at each key moment.

Run it locally with `python3 -m http.server`, or serve the repo with GitHub Pages.

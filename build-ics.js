// Builds geminids-chennai.ics: both nights, site south of Mahabalipuram (ECR), 60 min travel.
// Run: node build-ics.js
const fs = require('fs');
const A = require('./astro.js');
const SITE = { name: 'South of Mahabalipuram\\, ECR', lat: 12.56, lon: 80.178, lm: 5.5 };
const NIGHTS = [Date.UTC(2026, 11, 13, 12, 30), Date.UTC(2026, 11, 14, 12, 30)];
const z = (t) => new Date(t).toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
const out = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//meteor-tracker//Geminids 2026//EN', 'CALSCALE:GREGORIAN', 'X-WR-CALNAME:Geminids 2026'];
NIGHTS.forEach((start, i) => {
  const n = A.night(start, SITE.lat, SITE.lon, SITE.lm);
  const evs = [
    ['leave', n.usable.t - 36e5, 30, 'Leave for the dark site', 'About an hour down ECR so you are settled when the radiant clears 30 degrees.', ['-PT15M', 'PT0M']],
    ['watch', n.usable.t, Math.round((n.lastDark.t - n.usable.t) / 60000), 'Watch the Geminids', `Prime window until dawn twilight. Radiant highest at ${new Date(n.transit.t + 5.5 * 36e5).toISOString().slice(11, 16)} IST. Look 45 degrees away from Gemini.`, ['-PT60M', 'PT0M']],
    ['best', n.best.t, 60, 'Geminids best hour', `About ${Math.round(n.best.rate)} meteors/hour expected under a dark clear sky.`, ['-PT10M', 'PT0M']],
  ];
  for (const [id, t, mins, title, desc, alarms] of evs) {
    out.push('BEGIN:VEVENT', `UID:geminids2026-${i}-${id}@meteor-tracker`, `DTSTAMP:${z(Date.UTC(2026, 11, 13, 12))}`,
      `DTSTART:${z(t)}`, `DTEND:${z(t + mins * 60000)}`, `SUMMARY:${title}`, `DESCRIPTION:${desc.replace(/,/g, '\\,')}`,
      `LOCATION:${SITE.name}`, `GEO:${SITE.lat};${SITE.lon}`);
    for (const a of alarms) out.push('BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${title}`, `TRIGGER:${a}`, 'END:VALARM');
    out.push('END:VEVENT');
  }
});
out.push('END:VCALENDAR');
fs.writeFileSync('geminids-chennai.ics', out.join('\r\n') + '\r\n');
console.log('wrote geminids-chennai.ics');

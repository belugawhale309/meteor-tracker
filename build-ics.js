// Builds geminids-chennai.ics for both nights at the site south of Mahabalipuram (ECR), 60 min travel.
// Times come from NASA/JPL Horizons (darkness, moonset, dawn), the IMO radiant, and NASA's "around 3 a.m." advice.
// Run: node build-ics.js
const fs = require('fs');
const A = require('./astro.js');
const SITE = { name: 'South of Mahabalipuram\\, ECR', lat: 12.56, lon: 80.178 };
const NIGHTS = [Date.UTC(2026, 11, 13, 12, 30), Date.UTC(2026, 11, 14, 12, 30)];
const z = (t) => new Date(t).toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
const ist = (t) => new Date(t + 5.5 * 36e5).toISOString().slice(11, 16);
const out = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//meteor-tracker//Geminids 2026//EN', 'CALSCALE:GREGORIAN', 'X-WR-CALNAME:Geminids 2026'];
NIGHTS.forEach((night, i) => {
  const n = A.night(night, SITE.lat, SITE.lon);
  const rate = i === 0 ? 'NASA: about 50 meteors/hour under clear dark skies on the peak night.' : 'Night after NASA\'s peak night; NASA gives no rate.';
  const evs = [
    ['leave', n.start.t - 36e5, 30, 'Leave for the dark site', 'About an hour down ECR so you arrive when it is dark and the Moon has set.', ['-PT15M', 'PT0M']],
    ['watch', n.start.t, Math.round((n.lastDark.t - n.start.t) / 60000), 'Watch the Geminids',
      `Dark and Moon down until dawn twilight at ${ist(n.lastDark.t)} IST (NASA JPL Horizons). Radiant highest at ${ist(n.transit.t)} IST. ${rate}`, ['-PT60M', 'PT0M']],
    ['best', night + 9 * 36e5, 60, 'Geminids: best viewing (NASA ~3 a.m.)', 'NASA: Best viewing around 3 a.m. local time.', ['-PT10M', 'PT0M']],
  ];
  for (const [id, t, mins, title, desc, alarms] of evs) {
    out.push('BEGIN:VEVENT', `UID:geminids2026-${i}-${id}@meteor-tracker`, `DTSTAMP:${z(Date.UTC(2026, 11, 13, 21))}`,
      `DTSTART:${z(t)}`, `DTEND:${z(t + mins * 60000)}`, `SUMMARY:${title}`, `DESCRIPTION:${desc.replace(/,/g, '\\,')}`,
      `LOCATION:${SITE.name}`, `GEO:${SITE.lat};${SITE.lon}`);
    for (const a of alarms) out.push('BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${title}`, `TRIGGER:${a}`, 'END:VALARM');
    out.push('END:VEVENT');
  }
});
out.push('END:VCALENDAR');
fs.writeFileSync('geminids-chennai.ics', out.join('\r\n') + '\r\n');
console.log('wrote geminids-chennai.ics');

/* Calculation core for the Geminid tracker. Every input has a named source:
 *  - Sun and Moon: NASA/JPL Horizons tables in ephemeris.js (see build-ephemeris.py), 5-minute steps.
 *  - Geminid radiant: IMO working list of visual meteor showers (imo.net/files/data/vmdb/vmdbrad.txt):
 *      GEM  max sollong 262.00  RA 112.3  Dec +32.5  drift +1.02 / -0.07 deg per deg of sollong (J2000)
 *    NASA gives the radiant only as "the constellation Gemini", so IMO is the source for coordinates.
 *  - Rates, peak night and best time: NASA (see NASA below). No other rate model is used.
 * The only computation here is geometry: sidereal time (IAU 1982 GMST) and the equatorial to horizon
 * conversion, so a position can be found for any observer location. */
(function (root) {
  const EPHEM = root.EPHEM || (typeof require !== 'undefined' ? require('./ephemeris.js') : null);
  const R = Math.PI / 180;
  const sin = (d) => Math.sin(d * R), cos = (d) => Math.cos(d * R);
  const norm = (d) => ((d % 360) + 360) % 360;
  const T0 = Date.parse(EPHEM.start), STEP = EPHEM.stepMin * 60000, N = EPHEM.sun.length;
  const T1 = T0 + (N - 1) * STEP;

  const NASA = {
    peakNight: 'Night of 13 Dec into the morning of 14 Dec',
    active: '4–17 Dec 2026',
    rateDark: 50,      // "About 50 meteors per hour under clear, dark skies" (NASA Watch the Skies, 8 Dec 2026)
    rateDarkMax: 60,   // "Truly dark skies can deliver closer to one a minute at the peak" (same)
    ratePerfect: 150,  // "150 Geminids meteors can be seen per hour under perfect conditions" (science.nasa.gov/…/geminids)
    bestLocal: 3,      // "Best viewing: Around 3 a.m. local time" (blog)
    speedKms: 35,      // "22 miles (35 kilometers) per second" (science.nasa.gov)
    parent: '3200 Phaethon',
  };
  const IMO = { sollongMax: 262.0, ra: 112.3, dec: 32.5, dRa: 1.02, dDec: -0.07 };

  const inRange = (t) => t >= T0 && t <= T1;
  function interp(rows, t, col, angle) {
    const x = Math.min(Math.max((t - T0) / STEP, 0), N - 1);
    const i = Math.min(Math.floor(x), N - 2), f = x - i;
    let a = rows[i][col], b = rows[i + 1][col];
    if (angle && Math.abs(b - a) > 180) b += a > b ? 360 : -360;
    return angle ? norm(a + (b - a) * f) : a + (b - a) * f;
  }
  function sollong(t) {
    const x = Math.min(Math.max((t - T0) / STEP, 0), N - 1);
    const i = Math.min(Math.floor(x), N - 2), f = x - i, L = EPHEM.sollong;
    return L[i] + (L[i + 1] - L[i]) * f + (t < T0 ? (t - T0) : t > T1 ? (t - T1) : 0) / 864e5 * 0.98565;
  }

  // IAU 1982 Greenwich mean sidereal time, then local.
  const lst = (t, lon) => norm(280.46061837 + 360.98564736629 * (t / 864e5 + 2440587.5 - 2451545.0) + lon);
  function altAz(ra, dec, lat, lon, t) {
    const H = norm(lst(t, lon) - ra);
    const alt = Math.asin(sin(lat) * sin(dec) + cos(lat) * cos(dec) * cos(H)) / R;
    const az = norm(Math.atan2(-cos(dec) * sin(H), sin(dec) * cos(lat) - cos(dec) * sin(lat) * cos(H)) / R);
    return { alt, az };
  }

  // J2000 position to the equinox of date with the standard annual precession rates.
  function precess(ra, dec, t) {
    const yrs = (t - Date.UTC(2000, 0, 1, 12)) / (365.25 * 864e5);
    return {
      ra: ra + yrs * (3.075 + 1.336 * sin(ra) * Math.tan(dec * R)) * 15 / 3600,
      dec: dec + yrs * 20.04 * cos(ra) / 3600,
    };
  }

  // IMO radiant (J2000) at time t, moved to the equinox of date.
  function radiant(t) {
    const dl = sollong(t) - IMO.sollongMax;
    return precess(IMO.ra + IMO.dRa * dl, IMO.dec + IMO.dDec * dl, t);
  }

  /* Bright stars and constellations around the radiant, from the Yale Bright Star Catalogue at
   * NASA HEASARC (stars.js). Each constellation gets its stars' positions plus a centre for labelling. */
  const STARS = root.STARS || (typeof require !== 'undefined' ? require('./stars.js') : null);
  const sep = (a, b) => Math.acos(Math.min(1, sin(a.alt) * sin(b.alt) + cos(a.alt) * cos(b.alt) * cos(a.az - b.az))) / R;
  function constellations(t, lat, lon) {
    if (!STARS) return [];
    const rad = (() => { const r = radiant(t); return altAz(r.ra, r.dec, lat, lon, t); })();
    const pos = {};
    for (const s of STARS.stars) { const p = precess(s.ra, s.dec, t); pos[s.name] = { ...s, ...altAz(p.ra, p.dec, lat, lon, t) }; }
    return STARS.constellations.map((c) => {
      const st = c.stars.map((n) => pos[n]);
      let x = 0, y = 0, z = 0;
      for (const p of st) { x += cos(p.alt) * Math.sin(p.az * R); y += cos(p.alt) * Math.cos(p.az * R); z += sin(p.alt); }
      const centre = { alt: Math.atan2(z, Math.hypot(x, y)) / R, az: norm(Math.atan2(x, y) / R) };
      return { name: c.name, stars: st, lines: c.lines.map(([a, b]) => [pos[a], pos[b]]), centre, fromRadiant: sep(centre, rad) };
    });
  }

  // Time of IMO's predicted maximum (sollong 262.00) using the Horizons Sun.
  const peakTime = (() => {
    const L = EPHEM.sollong;
    for (let i = 1; i < L.length; i++) if (L[i] >= IMO.sollongMax) {
      const f = (IMO.sollongMax - L[i - 1]) / (L[i] - L[i - 1]);
      return T0 + (i - 1 + f) * STEP;
    }
    return null;
  })();

  /* Moon as seen from the observer rather than Earth's centre (parallax up to ~1°):
   * subtract the observer's position (WGS84 ellipsoid, sea level) from the Moon's geocentric vector. */
  function topocentric(ra, dec, distKm, lat, lon, t) {
    const f = 1 / 298.257223563, a = 6378.137, e2 = f * (2 - f);
    const N = a / Math.sqrt(1 - e2 * sin(lat) ** 2);
    const th = lst(t, lon);
    const ox = N * cos(lat) * cos(th), oy = N * cos(lat) * sin(th), oz = N * (1 - e2) * sin(lat);
    const x = distKm * cos(dec) * cos(ra) - ox, y = distKm * cos(dec) * sin(ra) - oy, z = distKm * sin(dec) - oz;
    return { ra: norm(Math.atan2(y, x) / R), dec: Math.atan2(z, Math.hypot(x, y)) / R };
  }

  function sky(t, lat, lon) {
    const ok = inRange(t);
    const S = EPHEM.sun, M = EPHEM.moon;
    const sun = altAz(interp(S, t, 0, true), interp(S, t, 1), lat, lon, t);
    const mt = topocentric(interp(M, t, 0, true), interp(M, t, 1), interp(M, t, 3), lat, lon, t);
    const moon = altAz(mt.ra, mt.dec, lat, lon, t);
    moon.illum = interp(M, t, 2) / 100;
    const r = radiant(t);
    const rad = altAz(r.ra, r.dec, lat, lon, t);
    // Astronomical darkness: Sun more than 18 degrees below the horizon (standard definition).
    return { t, ok, sun, moon, radiant: rad, dark: sun.alt < -18 };
  }

  /* Expected meteors per hour for a NASA headline figure: that figure scaled by sin(radiant altitude),
   * the standard geometric correction (a radiant at 30 degrees shows half the meteors of one overhead).
   * Returns null when NASA gives no number for these conditions. */
  function rate(s, nasaRate) {
    if (nasaRate == null || !s.dark || s.radiant.alt <= 0) return nasaRate == null ? null : 0;
    return nasaRate * sin(s.radiant.alt);
  }

  // Scan a night minute by minute; key moments come straight from the data.
  function night(startUtcMs, lat, lon) {
    const pts = [];
    for (let t = startUtcMs; t <= startUtcMs + 12.5 * 36e5; t += 60000) pts.push(sky(t, lat, lon));
    const dark = pts.filter((p) => p.dark);
    const moonset = pts.find((p, i) => i > 0 && pts[i - 1].moon.alt > 0 && p.moon.alt <= 0);
    const firstDark = dark[0], lastDark = dark[dark.length - 1];
    const transit = pts.reduce((a, b) => (b.radiant.alt > a.radiant.alt ? b : a));
    const start = moonset && moonset.t > firstDark.t ? moonset : firstDark; // dark and Moon down
    const hourly = pts.filter((_, i) => i % 30 === 0);
    return { pts, hourly, firstDark, lastDark, moonset, transit, start };
  }

  const api = { sky, night, rate, radiant, constellations, precess, topocentric, altAz, sollong, peakTime, NASA, IMO, T0, T1, EPHEM };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Astro = api;
})(typeof window !== 'undefined' ? window : globalThis);

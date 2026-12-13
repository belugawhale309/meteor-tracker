/* Low-precision astronomy for the Geminid tracker.
 * Accuracy: Sun ~0.01°, Moon ~0.3°, times ~1–2 min. Plenty for planning a night out.
 * Works in the browser (window.Astro) and in Node (module.exports). */
(function (root) {
  const R = Math.PI / 180;
  const sin = (d) => Math.sin(d * R), cos = (d) => Math.cos(d * R);
  const norm = (d) => ((d % 360) + 360) % 360;

  const daysJ2000 = (t) => t / 86400000 + 2440587.5 - 2451545.0;
  const lst = (t, lon) => norm(280.46061837 + 360.98564736629 * daysJ2000(t) + lon);

  function altAz(ra, dec, lat, lon, t) {
    const H = norm(lst(t, lon) - ra);
    const alt = Math.asin(sin(lat) * sin(dec) + cos(lat) * cos(dec) * cos(H)) / R;
    const az = norm(Math.atan2(-cos(dec) * sin(H), sin(dec) * cos(lat) - cos(dec) * sin(lat) * cos(H)) / R);
    return { alt, az };
  }

  function eclToEq(lam, beta, eps) {
    const ra = norm(Math.atan2(sin(lam) * cos(eps) - Math.tan(beta * R) * sin(eps), cos(lam)) / R);
    const dec = Math.asin(sin(beta) * cos(eps) + cos(beta) * sin(eps) * sin(lam)) / R;
    return { ra, dec };
  }

  function sun(t) {
    const d = daysJ2000(t);
    const g = norm(357.528 + 0.9856003 * d);
    const lam = norm(280.46 + 0.9856474 * d + 1.915 * sin(g) + 0.02 * sin(2 * g));
    return { lam, ...eclToEq(lam, 0, 23.439 - 4e-7 * d) };
  }

  function moon(t) {
    const T = daysJ2000(t) / 36525;
    const lam = norm(218.32 + 481267.881 * T
      + 6.29 * sin(135.0 + 477198.87 * T) - 1.27 * sin(259.3 - 413335.36 * T)
      + 0.66 * sin(235.7 + 890534.22 * T) + 0.21 * sin(269.9 + 954397.74 * T)
      - 0.19 * sin(357.5 + 35999.05 * T) - 0.11 * sin(186.5 + 966404.03 * T));
    const beta = 5.13 * sin(93.3 + 483202.02 * T) + 0.28 * sin(228.2 + 960400.89 * T)
      - 0.28 * sin(318.3 + 6003.15 * T) - 0.17 * sin(217.6 - 407332.21 * T);
    const hp = 0.9508 + 0.0518 * cos(135.0 + 477198.87 * T) + 0.0095 * cos(259.3 - 413335.36 * T)
      + 0.0078 * cos(235.7 + 890534.22 * T) + 0.0028 * cos(269.9 + 954397.74 * T);
    return { lam, beta, hp, ...eclToEq(lam, beta, 23.439) };
  }

  /* Geminid model.
   * Peak predictions for 2026 disagree (EarthSky: 05:44 UT, IMO via Star Walk: ~14:00 UT, both 14 Dec).
   * We treat 03:00–14:00 UT on 14 Dec as a ZHR-150 plateau, rising slowly before (0.39 dex/day)
   * and falling fast after (0.65 dex/day), the shower's known asymmetric profile. */
  const PEAK_START = Date.UTC(2026, 11, 14, 3, 0);
  const PEAK_END = Date.UTC(2026, 11, 14, 14, 0);
  const ZHR_MAX = 150, POP_INDEX = 2.6;

  function zhr(t) {
    if (t < PEAK_START) return ZHR_MAX * Math.pow(10, -0.39 * (PEAK_START - t) / 864e5);
    if (t > PEAK_END) return ZHR_MAX * Math.pow(10, -0.65 * (t - PEAK_END) / 864e5);
    return ZHR_MAX;
  }

  function radiant(t) {
    const days = (t - Date.UTC(2026, 11, 14, 0)) / 864e5;
    return { ra: 112.3 + 1.0 * days, dec: 32.5 - 0.15 * days };
  }

  /* Everything about the sky at one moment for one observer. lm = limiting magnitude. */
  function sky(t, lat, lon, lm) {
    const s = sun(t), m = moon(t), r = radiant(t);
    const sunH = altAz(s.ra, s.dec, lat, lon, t);
    const mH = altAz(m.ra, m.dec, lat, lon, t);
    mH.alt -= m.hp * cos(mH.alt); // topocentric parallax
    const radH = altAz(r.ra, r.dec, lat, lon, t);
    const elong = Math.acos(cos(m.beta) * cos(m.lam - s.lam)) / R;
    const illum = (1 - cos(elong)) / 2;
    // Twilight and moonlight eat faint meteors: knock the limiting magnitude down.
    let eff = lm;
    if (sunH.alt > -18) eff -= Math.min(6, (sunH.alt + 18) * 0.5);
    if (mH.alt > 0) eff -= illum * 1.5 * sin(Math.max(mH.alt, 5));
    const z = zhr(t);
    const rate = radH.alt <= 0 || sunH.alt > -6 ? 0
      : z * sin(radH.alt) / Math.pow(POP_INDEX, 6.5 - eff);
    return { t, sun: sunH, moon: { ...mH, illum }, radiant: radH, zhr: z, rate, dark: sunH.alt < -18 };
  }

  /* Scan one night (18:00 IST to 06:30 IST next day) minute by minute and pull out the key moments. */
  function night(startUtcMs, lat, lon, lm) {
    const pts = [];
    for (let t = startUtcMs; t <= startUtcMs + 12.5 * 36e5; t += 60000) pts.push(sky(t, lat, lon, lm));
    const dark = pts.filter((p) => p.dark);
    const firstDark = dark[0], lastDark = dark[dark.length - 1];
    const usable = pts.find((p) => p.dark && p.radiant.alt >= 30);
    const transit = pts.reduce((a, b) => (b.radiant.alt > a.radiant.alt ? b : a));
    const best = dark.reduce((a, b) => (b.rate > a.rate ? b : a), dark[0]);
    const moonset = pts.find((p, i) => i > 0 && pts[i - 1].moon.alt > 0 && p.moon.alt <= 0);
    const hourly = [];
    for (let i = 0; i < pts.length; i += 30) hourly.push(pts[i]);
    return { pts, hourly, firstDark, lastDark, usable, transit, best, moonset };
  }

  const api = { sky, night, sun, moon, zhr, radiant, altAz, PEAK_START, PEAK_END, ZHR_MAX };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Astro = api;
})(typeof window !== 'undefined' ? window : globalThis);

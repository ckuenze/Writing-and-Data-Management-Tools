// Generates the made-up "fun" practice datasets for the data visualization lab.
// Run:  node make_fun_data.js
// Writes one CSV per dataset next to this script and embeds the same CSV text into ../index.html
// (between the FUNDATA markers) so the tool can load them offline. Seeded, so output is reproducible.
'use strict';
const fs = require('fs'), path = require('path');

function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function makeRng(seed) {
  const r = mulberry32(seed);
  const norm = () => { const u = 1 - r(), v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
  const pick = (arr) => arr[Math.floor(r() * arr.length)];
  return { r, norm, pick };
}
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const id = (n) => 'SIM-' + String(n).padStart(3, '0');
const toCsv = (rows) => rows.map((r) => r.map((c) => { const s = String(c); return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; }).join(',')).join('\n') + '\n';

const D = {};

// 1. Morning beverage and grip strength (group comparison, second factor, one data-entry error)
(function () {
  const { r, norm } = makeRng(101);
  const rows = [['ID', 'Beverage', 'Sex', 'Dominant_hand', 'Grip_strength_kg', 'Reaction_time_ms', 'Jitteriness_0to10']];
  const bev = [['Triple espresso', 2.0, -22, 7.5], ['Green tea', 0.8, -8, 3.5], ['Decaf (placebo)', 0, 0, 1.5], ['Pickle juice', 0.2, 2, 2.5]];
  let n = 1;
  bev.forEach(([name, dGrip, dRt, jit]) => {
    for (let i = 0; i < 15; i++) {
      const sex = r() < 0.5 ? 'F' : 'M', hand = r() < 0.88 ? 'Right' : 'Left';
      let grip = (sex === 'M' ? 46 : 30) + dGrip + norm() * (sex === 'M' ? 6.5 : 4.5);
      // espresso speeds reaction time more in people who rate themselves jittery
      const j = clamp(Math.round(jit + norm() * 1.6), 0, 10);
      const rt = 285 + dRt - (name === 'Triple espresso' ? (j - 7) * 3 : 0) + norm() * 22 + (sex === 'M' ? -6 : 6);
      let gripTxt = grip.toFixed(1);
      if (n === 23) gripTxt = '412';      // data-entry error on purpose: 41.2 typed without the decimal point
      if (n === 41) gripTxt = '-999';     // missing-value code
      rows.push([id(n), name, sex, hand, gripTxt, n === 8 ? 'NA' : rt.toFixed(0), j]);
      n++;
    }
  });
  D.beverage = rows;
})();

// 2. Rehab playlist and IKDC after ACL reconstruction (long format, 4 visits, dropouts, ceiling effect)
(function () {
  const { r, norm } = makeRng(202);
  const rows = [['ID', 'Rehab_playlist', 'Sex', 'Months_post_op', 'IKDC_score', 'KOOS_QOL']];
  const lists = [['Yacht rock', 0], ['Death metal', 4], ['Lo-fi beats', 0], ['Silence', -2]];
  const months = [3, 6, 9, 12], base = [55, 70, 79, 85];
  let n = 1;
  lists.forEach(([name, early]) => {
    for (let i = 0; i < 12; i++) {
      const sex = r() < 0.5 ? 'F' : 'M', person = norm() * 8, slope = norm() * 2.5, drop = r() < 0.18 ? 2 + Math.floor(r() * 2) : 99;
      months.forEach((m, k) => {
        if (k >= drop) return;                       // dropouts: no row after the last visit attended
        const boost = k === 0 ? early : k === 1 ? early / 2 : 0;   // death metal helps early, then everyone converges
        const ik = clamp(base[k] + person + slope * k + boost + norm() * 4.5, 0, 100);
        const qol = clamp(ik - 18 + norm() * 9, 0, 100);
        rows.push([id(n), name, sex, m, ik.toFixed(1), (n % 17 === 0 && k === 2) ? '' : qol.toFixed(0)]);
      });
      n++;
    }
  });
  D.playlist = rows;
})();

// 3. Pets, daily steps and VO2max (correlation, slopes by group, age as a moderator)
(function () {
  const { r, norm } = makeRng(303);
  const rows = [['ID', 'Pet', 'Sex', 'Age_yr', 'Daily_steps_thousands', 'VO2max_mL_kg_min', 'Resting_HR_bpm']];
  const pets = [['Dog', 10500, 2600], ['Cat', 7000, 2300], ['Goldfish', 6800, 2400], ['Pet rock', 5200, 2000]];
  let n = 1;
  pets.forEach(([pet, mu, sd]) => {
    for (let i = 0; i < 20; i++) {
      const sex = r() < 0.5 ? 'Female' : 'Male', age = Math.round(20 + r() * 45);
      const steps = Math.max(1200, mu + norm() * sd);
      // steps matter more for VO2max as people get older (moderation by age)
      const vo2 = (sex === 'Male' ? 44 : 38) - 0.28 * (age - 40) + (steps - 7500) / 1000 * (0.7 + 0.055 * (age - 40)) + norm() * 3.2;
      const hr = 92 - 0.55 * vo2 + norm() * 5;
      rows.push([id(n), pet, sex, age, (steps / 1000).toFixed(2), n === 50 ? 'NA' : vo2.toFixed(1), hr.toFixed(0)]);
      n++;
    }
  });
  D.pets = rows;
})();

// 4. Superhero pose and jump height (paired pre/post, wide; confidence changes, performance does not)
(function () {
  const { r, norm } = makeRng(404);
  const rows = [['ID', 'Pose', 'Sex', 'CMJ_pre_cm', 'CMJ_post_cm', 'Confidence_pre_0to10', 'Confidence_post_0to10']];
  const poses = [['Superhero pose', 0.1, 1.8], ['Slouching', -0.2, -0.7], ['Scrolling phone', 0, -0.4]];
  let n = 1;
  poses.forEach(([pose, dJ, dC]) => {
    for (let i = 0; i < 12; i++) {
      const sex = r() < 0.5 ? 'F' : 'M', pre = (sex === 'M' ? 38 : 29) + norm() * 4.5, post = pre + dJ + norm() * 1.4;
      const cpre = clamp(Math.round(5.5 + norm() * 1.6), 0, 10), cpost = clamp(Math.round(cpre + dC + norm() * 0.9), 0, 10);
      rows.push([id(n), pose, sex, pre.toFixed(1), n === 30 ? '' : post.toFixed(1), cpre, cpost]);
      n++;
    }
  });
  D.pose = rows;
})();

// 5. 40-yard dash: timing gates vs coach stopwatch vs coach eyeball (agreement / Bland–Altman)
(function () {
  const { r, norm, pick } = makeRng(505);
  const rows = [['ID', 'Position', 'Dash_timing_gates_s', 'Dash_stopwatch_s', 'Dash_coach_eyeball_s']];
  const pos = [['Wide receiver', 4.55, 0.12], ['Linebacker', 4.75, 0.14], ['Offensive line', 5.25, 0.18], ['Kicker', 5.0, 0.22]];
  for (let n = 1; n <= 44; n++) {
    const p = pos[(n - 1) % 4], gates = p[1] + norm() * p[2];
    const sw = gates - 0.16 + norm() * 0.07;                         // hand timing reads fast (reaction delay at the start)
    const eye = 4.9 + (gates - 4.9) * 0.55 - 0.05 + norm() * 0.17;    // "vibes": pulls everyone toward the middle
    rows.push([id(n), p[0], gates.toFixed(2), sw.toFixed(2), eye.toFixed(2)]);
  }
  D.dash = rows;
})();

// 6. Minutes late to the 8 a.m. lab (skewed distributions, zeros, counts)
(function () {
  const { r, norm } = makeRng(606);
  const rows = [['ID', 'Year_in_program', 'Hours_sleep', 'Coffee_cups', 'Snooze_presses', 'Distance_to_lab_km', 'Minutes_late']];
  const years = ['Year 1', 'Year 2', 'Year 3+'];
  for (let n = 1; n <= 90; n++) {
    const yr = years[(n - 1) % 3], sleep = clamp(6.6 + norm() * 1.1 + (yr === 'Year 3+' ? -0.5 : 0), 3.5, 9.5);
    let snooze = 0; const lam = Math.max(0.3, 3.2 - (sleep - 6) * 0.9); let L = Math.exp(-lam), p = 1; do { snooze++; p *= r(); } while (p > L); snooze--;
    const km = Math.exp(0.6 + norm() * 0.7), cups = clamp(Math.round(1.4 + norm() * 1.1 + (yr === 'Year 3+' ? 0.8 : 0)), 0, 6);
    const lateRaw = Math.exp(1.0 + 0.22 * snooze + 0.08 * km + norm() * 0.65) - 3;
    const late = n === 13 ? 94 : (r() < 0.2 ? 0 : Math.max(0, Math.min(60, Math.round(lateRaw))));   // SIM-013 slept through the fire alarm
    rows.push([id(n), yr, sleep.toFixed(1), cups, snooze, km.toFixed(1), n === 77 ? 'missing' : late]);
  }
  D.late = rows;
})();

// 7. Pre-game meal x game time and 20 m sprint (two-factor crossing interaction)
(function () {
  const { r, norm } = makeRng(707);
  const rows = [['ID', 'Pregame_meal', 'Game_time', 'Sex', 'Sprint_20m_s', 'Stomach_happiness_0to10']];
  const eff = { 'Pancakes': { Morning: -0.13, Evening: 0.08 }, 'Pizza': { Morning: 0.12, Evening: -0.11 }, 'Kale smoothie': { Morning: 0.0, Evening: 0.01 } };
  const happy = { 'Pancakes': 8, 'Pizza': 7, 'Kale smoothie': 4 };
  let n = 1;
  Object.keys(eff).forEach((meal) => ['Morning', 'Evening'].forEach((gt) => {
    for (let i = 0; i < 12; i++) {
      const sex = r() < 0.5 ? 'F' : 'M', t = (sex === 'M' ? 3.1 : 3.3) + eff[meal][gt] + norm() * 0.1;
      rows.push([id(n), meal, gt, sex, t.toFixed(2), clamp(Math.round(happy[meal] + norm() * 1.5), 0, 10)]);
      n++;
    }
  }));
  D.meal = rows;
})();

// 8. Drop-landing vertical ground reaction force in sneakers, socks or an inflatable dinosaur costume (waveforms, long format)
(function () {
  const { r, norm } = makeRng(808);
  const rows = [['ID', 'Landing_gear', 'Percent_of_landing', 'vGRF_body_weights']];
  // [label, impact peak (BW), time of peak (fraction of landing), peak width, tail-strike bump]
  const gear = [['Sneakers', 3.1, 0.13, 0.055, 0], ['Socks', 4.0, 0.10, 0.04, 0], ['Inflatable dinosaur costume', 2.3, 0.19, 0.08, 0.35]];
  let n = 1;
  gear.forEach(([name, peak, tp, wd, tail]) => {
    for (let i = 0; i < 10; i++) {
      const amp = 1 + norm() * 0.12, sh = norm() * 0.012, settle = 1 + norm() * 0.04, ph = r() * 6.28, pid = n++;
      for (let p = 0; p <= 100; p += 2) {
        const u = p / 100;
        let f = settle * (1 - Math.exp(-u / 0.12)) + (peak * amp - 1) * Math.exp(-0.5 * Math.pow((u - tp - sh) / wd, 2));
        f += tail * Math.exp(-0.5 * Math.pow((u - 0.62) / 0.05, 2));       // the dinosaur tail hits the floor
        f += 0.03 * Math.sin(14 * u + ph);
        rows.push([id(pid), name, p, Math.max(0, f).toFixed(2)]);
      }
    }
  });
  D.landing = rows;
})();

const FILES = {
  beverage: '01_morning_beverage_grip_strength.csv',
  playlist: '02_rehab_playlist_IKDC_long_format.csv',
  pets: '03_pets_steps_VO2max.csv',
  pose: '04_superhero_pose_jump_pre_post.csv',
  dash: '05_40yd_dash_gates_vs_stopwatch_vs_eyeball.csv',
  late: '06_minutes_late_to_8am_lab.csv',
  meal: '07_pregame_meal_by_game_time_sprint.csv',
  landing: '08_landing_force_dinosaur_costume_waveforms_long.csv'
};
const embed = {};
Object.keys(FILES).forEach((k) => { const csv = toCsv(D[k]); fs.writeFileSync(path.join(__dirname, FILES[k]), csv); embed[k] = csv; console.log(FILES[k], D[k].length - 1, 'rows'); });

const html = path.join(__dirname, '..', 'index.html');
let src = fs.readFileSync(html, 'utf8');
const re = /\/\*FUNDATA-START\*\/[\s\S]*?\/\*FUNDATA-END\*\//;
if (!re.test(src)) throw new Error('FUNDATA markers not found in index.html');
src = src.replace(re, () => '/*FUNDATA-START*/' + JSON.stringify(embed) + '/*FUNDATA-END*/');
fs.writeFileSync(html, src);
console.log('Embedded', Object.keys(embed).length, 'datasets in index.html');

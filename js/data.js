// Starting league: the NWCAA's 13 founding schools with women's ice hockey, in the
// 2030 season after women's athletic departments formed their own association.
// Schools, colors and conferences are the commissioner's founding list (the
// NWCAA Dynasty hub's js/directory.js, Dec. 2026): Big Ten 4, Northeast
// Conference 6, Big East 2, Conference-USA 1 (Minnesota Duluth). Realign in the
// offseason, or before the first game from each team page.
//
// Ratings: OFF (offense), MID (two-way play and special teams) and DEF (defense
// and goaltending), 40-99, stored internally as off / pit / def. Schools that
// were in AAU Hockey keep its women's ratings (2025-26: Wisconsin won its second
// straight title). The others are estimates of each program's usual level:
// Minnesota Duluth 86, Colgate 84, UConn 78, Northeastern 72, Boston College 68,
// Long Island 55, Delaware (a new program) 45.

import { DEFAULT_LOGOS } from './logo-import.js?v=20261214234818';
import { foundingChanges, playsHere } from './founding.js?v=20261214234818';
// For the tests: the same module instance the app uses.
export { setFounding } from './founding.js?v=20261214234818';

export const START_YEAR = 2030;

// The NWCAA's conferences. Pac-10, Big Ten and WAC logos are the ones the
// owner picked for the AAU apps (linked); the rest are drawn for this
// dynasty (img/conf/, tools/nwcaa_conf_logos.py).
export const CONF_LOGO_LINKS = {
  wac: 'https://content.sportslogos.net/logos/153/4669/full/western_athletic_conference_logo_primary_19922010.png',
  bigten: 'https://content.sportslogos.net/logos/153/4661/full/big_ten_conference_logo_primary_20115933.png',
  pac10: 'https://content.sportslogos.net/logos/153/4945/full/pacific-10_conference_logo_wordmark_1995_sportslogosnet-1134.png',
};
const L = f => CONF_LOGO_LINKS[f] || `img/conf/${f}.svg`;
export const CONFERENCES = {
  "Pac-10": { abbr: "PAC", color: "#00539F", altColor: "#FFB81C", logo: L('pac10') },
  "Big 12": { abbr: "B12", color: "#C8102E", altColor: "#FFFFFF", logo: L('big12') },
  "SEC": { abbr: "SEC", color: "#0B2240", altColor: "#C99700", logo: L('sec') },
  "Big Ten": { abbr: "B1G", color: "#0088CE", altColor: "#FFFFFF", logo: L('bigten') },
  "ACC": { abbr: "ACC", color: "#013CA6", altColor: "#FFFFFF", logo: L('acc') },
  "Big East": { abbr: "BE", color: "#C4003E", altColor: "#FFFFFF", logo: L('bigeast') },
  "Northeast Conference": { abbr: "NEC", color: "#2E7D32", altColor: "#FFFFFF", logo: L('nec') },
  "Conference-USA": { abbr: "CUSA", color: "#6B2C91", altColor: "#FFFFFF", logo: L('cusa') },
  "WAC": { abbr: "WAC", color: "#008080", altColor: "#FFFFFF", logo: L('wac') },
};

// [school, conference, abbr, mascot, color, altColor, OVR]
// OVR is split into three ratings a few points apart (see seedTeams).
const T = [
  ["Ohio State", "Big Ten", "OSU", "Buckeyes", "#BB0000", "#666666", 91],
  ["Wisconsin", "Big Ten", "WIS", "Badgers", "#C5050C", "#FFFFFF", 94],
  ["Minnesota", "Big Ten", "MINN", "Golden Gophers", "#7A0019", "#FFCC33", 85],
  ["Penn State", "Big Ten", "PSU", "Nittany Lions", "#041E42", "#FFFFFF", 87],
  ["Boston College", "Big East", "BC", "Eagles", "#98002E", "#BC9B6A", 68],
  ["UConn", "Big East", "CONN", "Huskies", "#000E2F", "#FFFFFF", 78],
  ["Princeton", "Northeast Conference", "PRIN", "Tigers", "#E77500", "#000000", 76],
  ["Harvard", "Northeast Conference", "HARV", "Crimson", "#A51C30", "#FFFFFF", 66],
  ["Northeastern", "Northeast Conference", "NEU", "Huskies", "#C8102E", "#000000", 72],
  ["Colgate", "Northeast Conference", "COLG", "Raiders", "#821019", "#FFFFFF", 84],
  ["Delaware", "Northeast Conference", "DEL", "Blue Hens", "#00539F", "#FFD200", 45],
  ["Minnesota Duluth", "Conference-USA", "UMD", "Bulldogs", "#7A0019", "#FFCC33", 86],
  ["Long Island", "Northeast Conference", "LIU", "Sharks", "#69B3E7", "#FFC72C", 55],
];

// Home rinks: [rink, city]. Every one can be edited on the team page.
export const SITES = {
  "Ohio State": ["OSU Ice Rink", "Columbus, Ohio"],
  "Wisconsin": ["LaBahn Arena", "Madison, Wis."],
  "Minnesota": ["Ridder Arena", "Minneapolis, Minn."],
  "Penn State": ["Pegula Ice Arena", "University Park, Pa."],
  "Boston College": ["Kelley Rink", "Chestnut Hill, Mass."],
  "UConn": ["Toscano Family Ice Forum", "Storrs, Conn."],
  "Princeton": ["Hobey Baker Memorial Rink", "Princeton, N.J."],
  "Harvard": ["Bright-Landry Hockey Center", "Cambridge, Mass."],
  "Northeastern": ["Matthews Arena", "Boston, Mass."],
  "Colgate": ["Class of 1965 Arena", "Hamilton, N.Y."],
  "Delaware": ["Fred Rust Ice Arena", "Newark, Del."],
  "Minnesota Duluth": ["AMSOIL Arena", "Duluth, Minn."],
  "Long Island": ["Northwell Health Ice Center", "Long Island, New York"],
};

// Names the logo lists may know a school by.
export const LOGO_ALIASES = { 'UConn': 'Connecticut', 'Long Island': 'LIU', 'Hawaii': "Hawai'i" };

// Head coaches: AAU Hockey's women's list, and for the other schools each
// program's head coach as of 2025-26 (general knowledge).
// Not found, so the job starts open (hire on the Coaches page):
// Delaware, Long Island. By 2030 some will have moved on; rename
// anyone on the Coaches page.
export const COACHES = {
  "Ohio State": "Nadine Muzerall",
  "Wisconsin": "Mark Johnson",
  "Minnesota": "Brad Frost",
  "Penn State": "Jeff Kampersal",
  "Boston College": "Katie Crowley",
  "UConn": "Chris MacKenzie",
  "Princeton": "Cara Morey",
  "Harvard": "Laura Bellamy",
  "Northeastern": "Dave Flint",
  "Colgate": "Greg Fargo",
  "Minnesota Duluth": "Laura Schuler",
};

function hashName(s) { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; return h; }

export function makeTeam({ school, conference, abbr, mascot = '', coach = '', coachId = null, color = '#555555', altColor = '#dddddd', off = 65, pit = 65, def = 65, stadium, city, men = false }) {
  const known = (men && MEN_SITES[school]) || SITES[school] || [];
  return {
    school, conference, abbr: abbr || school.replace(/[^A-Za-z ]/g, '').split(/\s+/).map(w => w[0]).join('').slice(0, 4).toUpperCase(),
    mascot, coach, coachId, color, altColor, off, pit, def, base: { off, pit, def }, logoOverride: null,
    stadium: stadium || known[0] || '', city: city || known[1] || '',
  };
}

// Gives a team its home rink from SITES if it has none yet (older saves).
export function fillSite(t) {
  if (t.stadium !== undefined && t.city !== undefined) return;
  const known = SITES[t.school] || [];
  t.stadium ??= known[0] || '';
  t.city ??= known[1] || '';
}

// OVR → OFF / MID / DEF: each team leans a little one way (a high-scoring
// offense, a strong two-way team, a stingy defense and goalie), keeping the
// same OVR.
export function splitOvr(school, ovr) {
  const h = hashName(school);
  const a = (h % 7) - 3, b = ((h >>> 4) % 5) - 2;
  const off = ovr + a, pit = ovr + b, def = Math.round(ovr - (0.4 * a + 0.3 * b) / 0.3);
  const c = x => Math.max(40, Math.min(99, x));
  return { off: c(off), pit: c(pit), def: c(def) };
}

// One league: every NWCAA sport is a women's sport. `side` stays 'women' so
// the code matches the AAU apps.
export const SIDES = {
  women: { label: "Women's", name: 'NWCAA Ice Hockey' },
  men: { label: "Women's", name: 'NWCAA Ice Hockey' },
};
export const sideOf = () => 'women';

// A school the commissioner adds on NWCAA Dynasty's Membership page starts
// at this rating in each category.
export const NEW_SCHOOL_RATING = 60;

// The starting teams: T, with the commissioner's founding-list changes from
// NWCAA Dynasty on top (js/founding.js): schools moved, restyled, added
// (at NEW_SCHOOL_RATING) or taken out (no conference, or not playing this
// sport).
export function seedTeams() {
  const teams = {};
  for (const [school, conference, abbr, mascot, color, altColor, ovr] of T) {
    teams[school] = makeTeam({ school, conference, abbr, mascot, coach: COACHES[school] || '', color, altColor, ...splitOvr(school, ovr) });
    // The AAU Dynasty's logos win over the automatic logo lists.
    teams[school].logoOverride = DEFAULT_LOGOS[school] || null;
  }
  for (const [school, x] of Object.entries(foundingChanges().schools)) {
    if (!playsHere(x)) { delete teams[school]; continue; }
    const t = teams[school] ||= makeTeam({ school, conference: x.conference, coach: '', off: NEW_SCHOOL_RATING, pit: NEW_SCHOOL_RATING, def: NEW_SCHOOL_RATING });
    t.conference = x.conference;
    for (const k of ['abbr', 'mascot', 'color', 'altColor']) if (x[k]) t[k] = x[k];
    if (x.city && !SITES[school]) t.city = x.city;
    if (x.logo) t.logoOverride = x.logo;
    else t.logoOverride ??= DEFAULT_LOGOS[school] || null;
  }
  return teams;
}
// The conferences: data.js's, with the founding list's new or restyled ones.
export function conferencesFor() {
  const out = JSON.parse(JSON.stringify(CONFERENCES));
  for (const [c, x] of Object.entries(foundingChanges().conferences)) out[c] = { ...(out[c] || {}), abbr: x.abbr || out[c]?.abbr || c.slice(0, 4).toUpperCase(), color: x.color || out[c]?.color || '#5b2a86', altColor: x.altColor || out[c]?.altColor || '#ffffff', ...(x.logo ? { logo: x.logo } : {}) };
  return out;
}

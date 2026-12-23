// The Travelling Student
// You draw a tour through the stops with your finger. When you finish, the page shows the
// shortest tour on the same map and compares yours with a robot that always goes to the
// nearest stop.

// All stops are real köfte restaurants. The first one of a level is the start.
const YENISEHIR = { name: "Yenişehir", lat: 40.268269, lon: 29.65889 };
const IZNIK = { name: "İznik", lat: 40.427411, lon: 29.71948 };
const ORHANGAZI = { name: "Orhangazi", lat: 40.499839, lon: 29.31597 };
const GEMLIK = { name: "Gemlik", lat: 40.422903, lon: 29.165205 };
const OVAAKCA = { name: "Ovaakça", lat: 40.2884, lon: 29.0549 };
const MUDANYA = { name: "Mudanya", lat: 40.370438, lon: 28.894792 };
const GORUKLE = { name: "Görükle", lat: 40.223354, lon: 28.850478 };
const KARACABEY = { name: "Karacabey", lat: 40.198918, lon: 28.422237 };
const OZLUCE = { name: "Özlüce", lat: 40.214516, lon: 28.906431 };
const YUNUSELI = { name: "Yunuseli", lat: 40.240192, lon: 29.014616 };
const HEYKEL = { name: "Heykel", lat: 40.1830914, lon: 29.0664335 };
const ULUDAG = { name: "Uludağ", lat: 40.136951, lon: 29.105995 };
const KESTEL = { name: "Kestel", lat: 40.206966, lon: 29.212176 };

const LEVELS = [
  { map: BURSA_MAP, stops: [YENISEHIR, IZNIK, GEMLIK, MUDANYA, KESTEL] },
  { map: BURSA_MAP, stops: [YENISEHIR, IZNIK, ORHANGAZI, GEMLIK, MUDANYA, GORUKLE, KARACABEY, KESTEL] },
  {
    map: BURSA_MAP,
    stops: [
      YENISEHIR, IZNIK, ORHANGAZI, GEMLIK, OVAAKCA, MUDANYA, GORUKLE,
      KARACABEY, OZLUCE, YUNUSELI, HEYKEL, ULUDAG, KESTEL,
    ],
  },
  // The first three levels can be solved by going around in a circle, this one cannot.
  // It starts at the restaurant next to our campus.
  {
    map: WEST_MAP,
    stops: [
      { name: "Şekerpınar", lat: 40.8662, lon: 29.378 },
      { name: "Afyon", lat: 38.796337, lon: 30.393769 },
      { name: "Akşehir", lat: 38.3022803, lon: 31.6478855 },
      { name: "Ankara", lat: 39.861618, lon: 32.680815 },
      { name: "Bigadiç", lat: 39.3778449, lon: 27.9567321 },
      { name: "Bozüyük", lat: 39.908973, lon: 30.019356 },
      { name: "Bursa", lat: 40.214516, lon: 28.906431 },
      { name: "Didim", lat: 37.3818, lon: 27.29 },
      { name: "İzmir", lat: 38.40167, lon: 27.118631 },
      { name: "Karasu", lat: 41.0955, lon: 30.7149 },
      { name: "Keçiborlu", lat: 37.913, lon: 30.3074 },
      { name: "Konya", lat: 37.860087, lon: 32.54277 },
      { name: "M. Ereğlisi", lat: 41.0032502, lon: 27.8102983 },
      { name: "Nazilli", lat: 37.898374, lon: 28.2779665 },
      { name: "Salihli", lat: 38.4886, lon: 28.1447 },
      { name: "Serik", lat: 36.8695031, lon: 31.021674 },
      { name: "Seydikemer", lat: 36.639944, lon: 29.337746 },
      { name: "Tavas", lat: 37.6361876, lon: 29.2161576 },
      { name: "Ula", lat: 37.0145, lon: 28.4676 },
      { name: "Uşak", lat: 38.675087, lon: 29.391057 },
    ],
  },
];

const TEXT = {
  en: {
    title: "The Travelling <s>Salesman</s> Student",
    level: (n) => `${n} stops`,
    hint: "Start from the red dot and draw a line through all the stops. Try to keep it short.",
    left: (n) => (n === 1 ? "1 stop left" : `${n} stops left`),
    undo: "Undo",
    restart: "Start over",
    searching: "Your phone is looking for the shortest tour...",
    perfect: "You found the shortest tour!",
    close: "That was close!",
    longer: "There is a shorter tour",
    you: "You",
    shortest: "Shortest",
    robot: "Robot",
    robotRule: "always goes to the nearest stop",
    perfectInfo: (n) => `There are ${n} different tours and you found the best one.`,
    longerInfo: (km, percent) => `The blue line is the shortest tour. Yours is ${km} km longer (${percent}%).`,
    phone: (time) => `Your phone found it in ${time} with the method on our poster.`,
    everyOrder: "Trying every order would take 65 years.",
    ms: "ms",
    s: "seconds",
    code: "Show us this code and we will put you on the scoreboard:",
    retry: "Try again",
    next: (n) => `Next: ${n} stops`,
    first: "Back to 5 stops",
  },
  tr: {
    title: "Gezgin <s>Satıcı</s> Öğrenci",
    level: (n) => `${n} durak`,
    hint: "Kırmızı noktadan başla, parmağınla bütün duraklardan geç. Yolu kısa tutmaya çalış.",
    left: (n) => `${n} durak kaldı`,
    undo: "Geri al",
    restart: "Baştan",
    searching: "Telefonun en kısa turu arıyor...",
    perfect: "En kısa turu buldun!",
    close: "Çok yaklaştın!",
    longer: "Daha kısası var",
    you: "Sen",
    shortest: "En kısa",
    robot: "Robot",
    robotRule: "hep en yakın durağa gidiyor",
    perfectInfo: (n) => `${n} farklı tur var ve sen en kısasını buldun.`,
    longerInfo: (km, percent) => `Mavi çizgi en kısa tur. Sen ${km} km fazla gittin (%${percent}).`,
    phone: (time) => `Telefonun onu posterimizdeki yöntemle ${time} buldu.`,
    everyOrder: "Bütün sıraları denese 65 yıl sürerdi.",
    ms: "milisaniyede",
    s: "saniyede",
    code: "Bu kodu bize göster, seni skor tablosuna yazalım:",
    retry: "Tekrar dene",
    next: (n) => `Sıradaki: ${n} durak`,
    first: "5 durağa dön",
  },
};

const COLOR = {
  ink: "#14181d",
  blue: "#004890",
  red: "#d8232a",
  brown: "#8a4a26",
  grey: "#8d9aa6",
  sea: "#cfe2ef",
  land: "#fbfaf6",
  neighbour: "#e3e9ea",
  coast: "#9db8cb",
};

const $ = (id) => document.getElementById(id);
const pause = (ms) => new Promise((done) => setTimeout(done, ms));

// some browsers do not allow localStorage, the game has to work there too
const memory = {
  get(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  },
  set(key, value) {
    try { localStorage.setItem(key, value); } catch { /* not important */ }
  },
};

let lang = memory.get("student-lang") || (/^tr/i.test(navigator.language) ? "tr" : "en");
let level = 0;
let stops = []; // the stops of this level
let dist = []; // dist[i][j] = km between stop i and stop j
let path = [0]; // the stops in the order you visited them
let state = "playing"; // "playing", then "searching", then "finished"
let game = 0; // counts the games, so an old search knows that it is too late
let dragging = false;
let pointer = null; // where your finger is now
let startedAt = 0;
let seconds = 0;
let result = null;

// ---------- distances and tours ----------

// straight line between two places on the globe, in km (haversine formula)
function distance(a, b) {
  const rad = Math.PI / 180;
  const h =
    Math.sin(((b.lat - a.lat) * rad) / 2) ** 2 +
    Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(((b.lon - a.lon) * rad) / 2) ** 2;
  return 2 * 6371.0088 * Math.asin(Math.sqrt(h));
}

function pathLength(order) {
  let km = 0;
  for (let i = 1; i < order.length; i++) km += dist[order[i - 1]][order[i]];
  return km;
}
const tourLength = (order) => pathLength(order) + dist[order[order.length - 1]][order[0]];

// (n - 1)! / 2 different tours
function countTours(n) {
  let f = 1;
  for (let i = 2; i < n; i++) f *= i;
  return f / 2;
}

// Held-Karp, the method on our poster. For every set of visited stops and every last stop
// we write down one number: the length of the shortest way to get there. A set is an
// integer, bit j is 1 when stop j + 1 was visited. With 20 stops this is a table of
// 10 million numbers, so we stop for a moment now and then to keep the page alive.
async function heldKarp(d) {
  const n = d.length - 1;
  const sets = 1 << n;
  const best = new Float32Array(sets * n).fill(Infinity);
  let time = 0;

  for (let j = 0; j < n; j++) best[(1 << j) * n + j] = d[0][j + 1];

  for (let first = 1; first < sets; first += 16384) {
    const begin = performance.now();
    const end = Math.min(sets, first + 16384);
    for (let set = first; set < end; set++) {
      for (let j = 0; j < n; j++) {
        if (!(set & (1 << j))) continue;
        const km = best[set * n + j];
        const row = d[j + 1];
        for (let k = 0; k < n; k++) {
          if (set & (1 << k)) continue;
          const bigger = (set | (1 << k)) * n + k;
          if (km + row[k + 1] < best[bigger]) best[bigger] = km + row[k + 1];
        }
      }
    }
    time += performance.now() - begin;
    if (end < sets) await pause(0);
  }

  // read the tour backwards from the table
  const tour = [];
  let set = sets - 1;
  let next = 0; // the stop after the one we are looking for, first it is the start
  while (set) {
    let last = -1;
    let shortest = Infinity;
    for (let j = 0; j < n; j++) {
      if (!(set & (1 << j))) continue;
      const km = best[set * n + j] + d[j + 1][next];
      if (km < shortest) {
        shortest = km;
        last = j;
      }
    }
    tour.unshift(last + 1);
    set ^= 1 << last;
    next = last + 1;
  }
  return { tour: [0, ...tour], time: Math.max(1, time) };
}

// the robot: always go to the nearest stop that is left
function robotTour() {
  const left = stops.map((_, i) => i).slice(1);
  const tour = [0];
  while (left.length) {
    const here = tour[tour.length - 1];
    left.sort((a, b) => dist[here][a] - dist[here][b]);
    tour.push(left.shift());
  }
  return tour;
}

// ---------- drawing ----------

let view = null; // size of the map and the position of every stop on it
const pen = document.createElement("canvas").getContext("2d"); // only to measure names

const line = (list) => list.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join("");
const throughStops = (order) => line(order.map((i) => view.points[i]));

function makeView() {
  const { width, height } = $("map").getBoundingClientRect();
  if (width < 50 || height < 50) return null;
  const lons = stops.map((s) => s.lon), lats = stops.map((s) => s.lat);
  const west = Math.min(...lons), east = Math.max(...lons);
  const south = Math.min(...lats), north = Math.max(...lats);
  const midLon = (west + east) / 2, midLat = (south + north) / 2;
  const squeeze = Math.cos((midLat * Math.PI) / 180); // a degree of longitude is shorter
  const sizeX = (east - west) * squeeze, sizeY = north - south;

  // a wide area on a tall screen: turn the map, then north is on the right
  // (but never when you have finished, it must not turn under your tour)
  const fit = (w, h) => Math.min((width - 84) / w, (height - 66) / h);
  const playing = state === "playing";
  const turned = playing || !view ? fit(sizeY, sizeX) > 1.2 * fit(sizeX, sizeY) : view.turned;
  const scale = turned ? fit(sizeY + 0.05, sizeX) : fit(sizeX, sizeY);
  const toScreen = ([lon, lat]) => {
    const x = (lon - midLon) * squeeze * scale, y = (lat - midLat) * scale;
    return turned ? [width / 2 + y, height / 2 + x] : [width / 2 + x, height / 2 - y];
  };
  const points = stops.map((s) => toScreen([s.lon, s.lat]));
  spreadOut(points, playing ? 33 : 15);
  return { width, height, turned, toScreen, points, names: placeNames(points, width, height) };
}

// some stops in Bursa are very close, push them apart so that a finger can hit them
function spreadOut(points, gap) {
  for (let round = 0; round < 60; round++) {
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        const a = points[i], b = points[j];
        const dx = b[0] - a[0], dy = b[1] - a[1];
        const d = Math.hypot(dx, dy) || 1;
        const push = (gap - d) / 2;
        if (push <= 0) continue;
        a[0] -= (dx / d) * push;
        a[1] -= (dy / d) * push;
        b[0] += (dx / d) * push;
        b[1] += (dy / d) * push;
      }
    }
  }
}

// writes every name on the side of its stop where it covers the least
function placeNames(points, width, height) {
  pen.font = "600 14px Barlow, sans-serif";
  const boxes = stops.map((stop, i) => {
    const [x, y] = points[i];
    const w = pen.measureText(stop.name).width + 4, h = 16;
    return [
      { x: x + 15, y: y - 8, w, h, anchor: "start", textX: x + 17, textY: y + 5 },
      { x: x - 15 - w, y: y - 8, w, h, anchor: "end", textX: x - 17, textY: y + 5 },
      { x: x - w / 2, y: y - 32, w, h, anchor: "middle", textX: x, textY: y - 19 },
      { x: x - w / 2, y: y + 15, w, h, anchor: "middle", textX: x, textY: y + 28 },
    ];
  });
  const covered = (a, b) =>
    Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x)) *
    Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y));
  const side = stops.map(() => 0);
  const cost = (i, k) => {
    const box = boxes[i][k];
    let c = k;
    c += 50 * (Math.max(0, 3 - box.x) + Math.max(0, box.x + box.w + 3 - width));
    c += 50 * (Math.max(0, 3 - box.y) + Math.max(0, box.y + box.h + 3 - height));
    for (let j = 0; j < stops.length; j++) {
      if (j === i) continue;
      const [x, y] = points[j];
      c += 4 * covered(box, { x: x - 15, y: y - 15, w: 30, h: 30 }) + 2 * covered(box, boxes[j][side[j]]);
    }
    return c;
  };
  for (let round = 0; round < 8; round++) {
    for (let i = 0; i < stops.length; i++) {
      for (let k = 0; k < 4; k++) if (cost(i, k) < cost(i, side[i])) side[i] = k;
    }
  }
  return side.map((k, i) => boxes[i][k]);
}

// the map under the stops, only drawn again when the size or the level changes
function drawGround() {
  view = makeView();
  if (!view) return;
  const { land, neighbours, lakes } = LEVELS[level].map;
  const area = (list, fill, edge) =>
    list.map((p) => `<path d="${line(p.map(view.toScreen))}Z" fill="${fill}" stroke="${edge}" stroke-width="1.5"/>`).join("");
  const [x, y] = view.turned ? [view.width - 34, 26] : [view.width - 24, 28];
  $("ground").innerHTML =
    area(neighbours, COLOR.neighbour, COLOR.neighbour) +
    area(land, COLOR.land, COLOR.coast) +
    area(lakes, COLOR.sea, COLOR.coast) +
    `<path transform="translate(${x} ${y}) rotate(${view.turned ? 90 : 0})" d="M0-15L8 9L0 4L-8 9Z" fill="${COLOR.ink}"/>` +
    `<text x="${view.turned ? x - 20 : x}" y="${view.turned ? y + 6 : y + 25}" text-anchor="middle" font-size="15" font-weight="600">N</text>`;
  $("names").innerHTML = stops
    .map((stop, i) => {
      const name = view.names[i];
      return `<text x="${name.textX}" y="${name.textY}" text-anchor="${name.anchor}">${stop.name}</text>`;
    })
    .join("");
  drawTour();
}

function drawTour() {
  if (!view) return;
  const closed = state !== "playing";
  let lines = "";
  if (state === "finished") {
    lines += `<path id="best" d="${throughStops(result.best)}Z" fill="none" stroke="${COLOR.blue}" stroke-width="13" stroke-linejoin="round" opacity="0.5"/>`;
  }
  lines += `<path d="${throughStops(path)}${closed ? "Z" : ""}" fill="none" stroke="${COLOR.red}" stroke-width="${closed ? 4 : 5}" stroke-linejoin="round" stroke-linecap="round"/>`;
  if (dragging && pointer) {
    const [x, y] = view.points[path[path.length - 1]];
    lines += `<line x1="${x}" y1="${y}" x2="${pointer[0]}" y2="${pointer[1]}" stroke="${COLOR.red}" stroke-width="4" stroke-dasharray="2 8" stroke-linecap="round"/>`;
  }
  $("lines").innerHTML = lines;

  $("stops").innerHTML = view.points
    .map(([x, y], i) => {
      if (i === 0) return `<circle cx="${x}" cy="${y}" r="${closed ? 10 : 14}" fill="${COLOR.red}" stroke="#fff" stroke-width="${closed ? 3 : 4}"/>`;
      if (closed) return `<circle cx="${x}" cy="${y}" r="6" fill="#fff" stroke="${COLOR.ink}" stroke-width="2.5"/>`;
      const turn = path.indexOf(i);
      const ring = `<circle cx="${x}" cy="${y}" r="13" fill="#fff" stroke="${turn < 0 ? COLOR.grey : COLOR.red}" stroke-width="2.5"/>`;
      return turn < 0
        ? ring + `<ellipse cx="${x}" cy="${y}" rx="7.5" ry="5.5" fill="${COLOR.brown}"/>`
        : ring + `<text x="${x}" y="${y + 5.5}" text-anchor="middle" font-size="16" font-weight="700" fill="${COLOR.red}">${turn}</text>`;
    })
    .join("");
  drawBottomBar();
}

const number = (value, digits = 0) =>
  value.toLocaleString(lang === "tr" ? "tr-TR" : "en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits });
const kmText = (value) => number(value, value < 1000 ? 1 : 0) + " km";

function drawBottomBar() {
  const t = TEXT[lang];
  const eaten = path.length - 1;
  const left = stops.length - path.length;
  const playing = state === "playing";
  $("km").textContent = number(playing ? pathLength(path) : tourLength(path)) + " km";
  $("km").hidden = !eaten;
  $("message").textContent = !playing ? t.searching : eaten ? t.left(left) : t.hint;
  $("undo").textContent = t.undo;
  $("restart").textContent = t.restart;
  $("undo").hidden = $("restart").hidden = !eaten || !playing;

  // the student gets full while you play
  const full = eaten / (stops.length - 1);
  $("student").innerHTML = `
    <circle cx="22" cy="7" r="6.5" fill="${COLOR.blue}"/>
    <path d="M13 16Q22 11 31 16L38 28Q41 40 34 46H10Q3 40 6 28Z" fill="${COLOR.blue}"/>
    <path d="M15 45V54M29 45V54" stroke="${COLOR.blue}" stroke-width="6" stroke-linecap="round"/>
    <clipPath id="belly"><circle cx="22" cy="31" r="12"/></clipPath>
    <circle cx="22" cy="31" r="12" fill="#fff"/>
    <rect x="8" y="${43 - 24 * full}" width="28" height="26" fill="${COLOR.brown}" clip-path="url(#belly)"/>`;
}

function showTexts() {
  const t = TEXT[lang];
  document.documentElement.lang = lang;
  $("title").innerHTML = t.title;
  $("lang").textContent = lang === "tr" ? "EN" : "TR";
  $("levels").innerHTML = LEVELS.map(
    (l, i) => `<button type="button" aria-pressed="${i === level}">${t.level(l.stops.length)}</button>`
  ).join("");
  [...$("levels").children].forEach((button, i) => {
    button.onclick = () => newGame(i);
  });
}

// the result stands next to the map, never on top of it
function showResult() {
  const t = TEXT[lang];
  const { yours, shortest, robot, time } = result;
  const extra = yours - shortest;
  const perfect = extra < 0.05;
  const percent = (100 * extra) / shortest;
  const last = level === LEVELS.length - 1;
  const timeText = time < 1000 ? `${number(time)} ${t.ms}` : `${number(time / 1000, 1)} ${t.s}`;

  $("result").innerHTML = `
    <h2>${perfect ? t.perfect : percent < 5 ? t.close : t.longer}</h2>
    <dl>
      <div style="--color:${COLOR.red}"><dt>${t.you}</dt><dd>${kmText(yours)}</dd></div>
      <div style="--color:${COLOR.blue}"><dt>${t.shortest}</dt><dd>${kmText(shortest)}</dd></div>
      <div style="--color:${COLOR.grey}"><dt>${t.robot}</dt><dd>${kmText(robot)}</dd><small>${t.robotRule}</small></div>
    </dl>
    <p>${perfect ? t.perfectInfo(number(countTours(stops.length))) : t.longerInfo(number(extra, extra < 100 ? 1 : 0), number(percent, percent < 10 ? 1 : 0))}
      ${t.phone(timeText)}${last ? " " + t.everyOrder : ""}</p>
    ${last ? `<div id="code"><span>${t.code}</span><b>${makeCode(yours, seconds)}</b></div>` : ""}
    <div class="buttons">
      <button type="button" id="retry">${t.retry}</button>
      <button type="button" id="next">${last ? t.first : t.next(LEVELS[level + 1].stops.length)}</button>
    </div>`;
  $("result").hidden = false;
  $("retry").onclick = () => newGame(level);
  $("next").onclick = () => newGame(last ? 0 : level + 1);
}

// ---------- playing ----------

function newGame(newLevel) {
  game++;
  level = newLevel;
  stops = LEVELS[level].stops;
  dist = stops.map((a) => stops.map((b) => distance(a, b)));
  path = [0];
  state = "playing";
  dragging = false;
  pointer = null;
  result = null;
  document.body.className = "";
  $("result").hidden = true;
  showTexts();
  drawGround();
}

function visit(i) {
  if (state !== "playing" || path.includes(i)) return;
  if (path.length === 1) startedAt = Date.now();
  path.push(i);
  if (navigator.vibrate) navigator.vibrate(12);
  if (path.length === stops.length) finish();
}

async function finish() {
  const thisGame = game;
  seconds = (Date.now() - startedAt) / 1000;
  state = "searching";
  dragging = false;
  drawTour();
  await pause(30); // let the browser draw your tour first
  const { tour, time } = await heldKarp(dist);
  if (game !== thisGame) return; // you already started a new game

  result = { yours: tourLength(path), shortest: tourLength(tour), robot: tourLength(robotTour()), best: tour, time };
  state = "finished";
  document.body.className = "finished";
  showResult();
  drawGround();
  await drawSlowly($("best"), [$("retry"), $("next")]);
}

// the shortest tour is drawn in front of you, only then you can go on
async function drawSlowly(line, buttons) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const ms = 1600;
  const length = line.getTotalLength();
  buttons.forEach((button) => { button.disabled = true; });
  line.animate([{ strokeDasharray: `0 ${length}` }, { strokeDasharray: `${length} 0` }], { duration: ms, easing: "ease-in-out" });
  await pause(ms);
  buttons.forEach((button) => { button.disabled = false; });
}

const position = (event) => {
  const box = $("map").getBoundingClientRect();
  return [event.clientX - box.left, event.clientY - box.top];
};

// the nearest stop that is not visited yet and closer than "reach" pixels, or -1
function stopAt(p, reach) {
  let found = -1;
  view.points.forEach(([x, y], i) => {
    const d = Math.hypot(x - p[0], y - p[1]);
    if (d < reach && !path.includes(i)) {
      reach = d;
      found = i;
    }
  });
  return found;
}

$("map").addEventListener("pointerdown", (event) => {
  if (state !== "playing") return;
  try { $("map").setPointerCapture(event.pointerId); } catch { /* old browser */ }
  dragging = true;
  pointer = position(event);
  const i = stopAt(pointer, 28);
  if (i >= 0) visit(i);
  drawTour();
});

$("map").addEventListener("pointermove", (event) => {
  if (!dragging) return;
  // a fast finger jumps over stops, so check the points in between too
  const a = pointer, b = position(event);
  const steps = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 6));
  for (let k = 1; k <= steps && dragging; k++) {
    const i = stopAt([a[0] + ((b[0] - a[0]) * k) / steps, a[1] + ((b[1] - a[1]) * k) / steps], 13);
    if (i >= 0) visit(i);
  }
  pointer = b;
  if (dragging) drawTour();
});

for (const type of ["pointerup", "pointercancel"]) {
  $("map").addEventListener(type, () => {
    if (!dragging) return;
    dragging = false;
    drawTour();
  });
}

$("undo").onclick = () => {
  if (path.length > 1) path.pop();
  drawTour();
};
$("restart").onclick = () => newGame(level);
$("lang").onclick = () => {
  lang = lang === "tr" ? "en" : "tr";
  memory.set("student-lang", lang);
  showTexts();
  if (state === "finished") showResult();
  drawGround();
};

// draw again when the screen turns or changes its size
new ResizeObserver(() => {
  const { width, height } = $("map").getBoundingClientRect();
  if (!view || width !== view.width || height !== view.height) drawGround();
}).observe($("map"));

newGame(0);
document.fonts.ready.then(drawGround); // the names have another width in the real font

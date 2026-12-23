// Scoreboard for the poster stand. We open it on our own laptop and type the code that a
// visitor shows us. The list is saved in this browser only, so always use the same laptop.

const TEXT = {
  en: {
    title: "Who can find the shortest tour?",
    intro: "20 stops in the west of Türkiye. The shortest tour is 2,437 km.",
    top: "Top 10",
    empty: "No scores yet. Scan the QR code and be the first one.",
    join: "How to join",
    how: "Scan the QR code, finish the 20 stops and show us your score code.",
    code: "Score code",
    name: "Name",
    add: "Add",
    wrongCode: "This code is not right. Please check the letters.",
    noName: "Please write a name.",
    used: "This code is already on the board.",
    added: (name, km, place) => `${name} is number ${place} with ${km} km.`,
    sure: "Delete?",
    remove: (name) => `Delete ${name}`,
  },
  tr: {
    title: "En kısa turu kim bulacak?",
    intro: "Türkiye'nin batısında 20 durak. En kısa tur 2.437 km.",
    top: "İlk 10",
    empty: "Henüz skor yok. QR kodu okut, ilk sen ol.",
    join: "Nasıl katılırım?",
    how: "QR kodu okut, 20 durağı bitir ve çıkan skor kodunu bize göster.",
    code: "Skor kodu",
    name: "İsim",
    add: "Ekle",
    wrongCode: "Bu kod doğru değil. Harfleri bir daha kontrol et.",
    noName: "Bir isim yaz.",
    used: "Bu kod zaten tabloda var.",
    added: (name, km, place) => `${name} ${km} km ile ${place}. sırada.`,
    sure: "Silinsin mi?",
    remove: (name) => `Sil: ${name}`,
  },
};

const SHORTEST = 2437; // km, a code with less than this cannot be real
const $ = (id) => document.getElementById(id);

const memory = {
  get(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  },
  set(key, value) {
    try { localStorage.setItem(key, value); } catch { /* the list is gone after closing the page */ }
  },
};

let lang = memory.get("student-lang") || (/^tr/i.test(navigator.language) ? "tr" : "en");
let scores = JSON.parse(memory.get("student-scores") || "[]");
let asking = 0; // id of the score we want to delete, the button asks once

const better = (a, b) => a.km - b.km || a.seconds - b.seconds;
const kmText = (km) => km.toLocaleString(lang === "tr" ? "tr-TR" : "en-US");
const timeText = (s) => {
  const text = Math.floor(s / 60) + ":" + (s % 60).toFixed(1).padStart(4, "0");
  return lang === "tr" ? text.replace(".", ",") : text;
};

function save() {
  scores.sort(better);
  memory.set("student-scores", JSON.stringify(scores));
}

function drawList() {
  const t = TEXT[lang];
  $("empty").hidden = scores.length > 0;
  $("list").replaceChildren(
    ...scores.slice(0, 10).map((score, i) => {
      const item = document.createElement("li");
      const cell = (tag, className, text) => {
        const e = document.createElement(tag);
        e.className = className;
        e.textContent = text;
        item.append(e);
        return e;
      };
      cell("b", "", i + 1);
      cell("span", "", score.name);
      cell("span", "km", kmText(score.km) + " km");
      cell("span", "time", timeText(score.seconds));
      const button = cell("button", "", asking === score.id ? t.sure : "×");
      button.type = "button";
      button.setAttribute("aria-label", t.remove(score.name));
      button.onclick = () => {
        if (asking === score.id) {
          scores = scores.filter((s) => s.id !== score.id);
          asking = 0;
          save();
        } else {
          asking = score.id;
        }
        drawList();
      };
      return item;
    })
  );
}

function showTexts() {
  const t = TEXT[lang];
  document.documentElement.lang = lang;
  $("lang").textContent = lang === "tr" ? "EN" : "TR";
  $("title").textContent = t.title;
  $("intro").textContent = t.intro;
  $("top").textContent = t.top;
  $("empty").textContent = t.empty;
  $("join").textContent = t.join;
  $("how").textContent = t.how;
  $("code-label").textContent = t.code;
  $("name-label").textContent = t.name;
  $("add").textContent = t.add;
  $("message").textContent = "";
}

$("form").addEventListener("submit", (event) => {
  event.preventDefault();
  const t = TEXT[lang];
  const score = readCode($("code").value);
  const name = $("name").value.trim();
  const say = (text) => { $("message").textContent = text; };

  if (!score || score.km < SHORTEST) return say(t.wrongCode);
  if (!name) return say(t.noName);
  // two people can have the same code (same tour, same time), but then the names differ
  if (scores.some((s) => s.code === score.code && s.name === name)) return say(t.used);

  const id = Date.now();
  scores.push({ ...score, name, id });
  save();
  drawList();
  say(t.added(name, kmText(score.km), scores.findIndex((s) => s.id === id) + 1));
  $("form").reset();
  $("code").focus();
});

$("lang").onclick = () => {
  lang = lang === "tr" ? "en" : "tr";
  memory.set("student-lang", lang);
  showTexts();
  drawList();
};

// QR code of the game, which is in the same folder as this page
const game = new URL("./", location.href).href;
$("address").textContent = game.replace(/^https?:\/\//, "").replace(/\/$/, "");
if (window.QRCode) new QRCode($("qr"), { text: game, width: 540, height: 540, correctLevel: QRCode.CorrectLevel.M });
else $("qr").hidden = true;

showTexts();
drawList();

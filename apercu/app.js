"use strict";

const params = new URLSearchParams(location.search);
const root = document.documentElement;
if (params.get("telephone") === "1" || matchMedia("(display-mode: standalone)").matches || navigator.standalone) root.classList.add("device");

// ---------- Langue : français par défaut, anglais avec ?lang=en ----------
const LANG = params.get("lang") === "en" ? "en" : "fr";
const I18N = {
  fr: {
    locale: "fr-FR", h12: false, in: "dans", now: "en cours", done: ["faite", "faites"], yesterday: "d'hier",
    add: "Ajoute une tâche", addTo: "Ajouter une tâche dans", newTask: "Nouvelle tâche", editTask: "Modifier la tâche",
    never: "Jamais", daily: "Chaque jour", days: "Jours choisis", none: "Aucun", noTime: "Aucune",
    standard: "Majoritaire", hanafi: "Hanafite", auto: "Auto", light: "Clair", dark: "Sombre",
    weekdays: ["L", "M", "M", "J", "V", "S", "D"], weekdaysLong: ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"],
    phrases: ["Commence la journée en douceur.", "Qu’aimerais-tu avancer avant Asr ?", "Encore du temps devant toi.", "Un moment pour ta soirée ?", "Prépare demain sereinement."],
    tasks: ["Lire 10 minutes", "Rendez-vous médical", "Répondre aux e-mails", "Réserver le garage", "Appeler maman", "Courses pour le dîner", "Dîner en famille", "Préparer les affaires de demain"],
    settings: "Réglages", method: "Méthode", adjust: "Ajuster les heures", privacy: "Confidentialité", licences: "Licences",
    methods: [["ISNA (Amérique du Nord)", "Canada, États-Unis"], ["Moonsighting Committee", "Royaume-Uni"], ["Habous (Maroc)", "Maroc"], ["Ligue islamique mondiale", "Algérie"], ["Université de Karachi", "Pakistan"], ["Umm al-Qura", "Arabie saoudite"], ["Tunisie (18° / 18°)", "Tunisie"]],
    methodsShort: ["ISNA", "Moonsighting", "Habous", "Ligue islamique", "Karachi", "Umm al-Qura", "Tunisie"],
    sunrise: "Lever du soleil", calc: "calcul", less: "Une minute de moins", more: "Une minute de plus",
    adjusted: (n) => `${n} ajustées`, adjustHelp: (c) => `${c ? `Pour ${c}. ` : ""}Si ta mosquée affiche une heure différente, ajuste minute par minute.`,
    reportSubject: "Wakto : signaler un problème",
  },
  en: {
    locale: "en-US", h12: true, in: "in", now: "in progress", done: ["done", "done"], yesterday: "from yesterday",
    add: "Add a task", addTo: "Add a task to", newTask: "New task", editTask: "Edit task",
    never: "Never", daily: "Every day", days: "Chosen days", none: "None", noTime: "None",
    standard: "Standard", hanafi: "Hanafi", auto: "Auto", light: "Light", dark: "Dark",
    weekdays: ["M", "T", "W", "T", "F", "S", "S"], weekdaysLong: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    phrases: ["Start your day gently.", "What would you like to move forward before Asr?", "There is still time ahead of you.", "A moment for your evening?", "Get ready for tomorrow, calmly."],
    tasks: ["Read for 10 minutes", "Doctor's appointment", "Reply to emails", "Book the car service", "Call mom", "Groceries for dinner", "Family dinner", "Pack for tomorrow"],
    settings: "Settings", method: "Method", adjust: "Adjust times", privacy: "Privacy", licences: "Licenses",
    methods: [["ISNA (North America)", "Canada, United States"], ["Moonsighting Committee", "United Kingdom"], ["Habous (Morocco)", "Morocco"], ["Muslim World League", "Algeria"], ["University of Karachi", "Pakistan"], ["Umm al-Qura", "Saudi Arabia"], ["Tunisia (18° / 18°)", "Tunisia"]],
    methodsShort: ["ISNA", "Moonsighting", "Habous", "Muslim World League", "Karachi", "Umm al-Qura", "Tunisia"],
    sunrise: "Sunrise", calc: "calculated", less: "One minute less", more: "One minute more",
    adjusted: (n) => `${n} adjusted`, adjustHelp: (c) => `${c ? `For ${c}. ` : ""}If your mosque shows a different time, adjust it minute by minute.`,
    reportSubject: "Wakto: report a problem",
    cityBanner: "Set your city to show prayer times.", useLocation: "Use my location", chooseCity: "Choose a city",
    cancel: "Cancel", title: "Title", titlePh: "E.g. Call mom", block: "Prayer block", timeOpt: "Time (optional)", time: "Time", clear: "Remove time",
    repeat: "Repeat", delete: "Delete task", city: "City", example: "Preview: the times shown are examples, not your city's.",
    prayerTimes: "Prayer times", methodAuto: "Chosen for Canada. ", methodNote: "Your mosque has the final say: compare once with its times.",
    asr: "Asr time", reminder: "Reminder before the next prayer", theme: "Appearance",
    saved: "Your tasks are saved on your phone. No account needed.", cities: "City list: GeoNames (CC BY 4.0).",
    report: "Report a problem", contact: "Contact us",
    methodHelp: "Chosen automatically for Canada. If you pick another one, Wakto keeps it even when you travel.", reset: "Reset all",
    privacyNote: "In this preview, nothing you type is saved or sent. The privacy policy will open here in the app.",
    licencesNote: "Font: Outfit (SIL Open Font License 1.1). The full list will open here in the app.",
    deleteQ: "This task repeats. What do you want to delete?", thisTime: "This time only", allSeries: "The whole series",
  },
};
const L = I18N[LANG];
const $ = (id) => document.getElementById(id);
const all = (sel) => [...document.querySelectorAll(sel)];
if (LANG === "en") {
  root.lang = "en";
  document.title = "Wakto · Interactive preview";
  all("[data-i18n]").forEach((el) => { el.textContent = L[el.dataset.i18n]; });
  all("[data-i18n-ph]").forEach((el) => { el.placeholder = L[el.dataset.i18nPh]; });
  all("[data-i18n-aria]").forEach((el) => { el.setAttribute("aria-label", L[el.dataset.i18nAria]); });
}

// ---------- Données d'exemple : heures de Montréal, 19 décembre, méthode ISNA ----------
const NAMES = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];
const CALC = { fajr: 360, sunrise: 450, dhuhr: 712, asr: 835, maghrib: 973, isha: 1063 };
const KEYS = ["fajr", "dhuhr", "asr", "maghrib", "isha"];
const adjust = { fajr: 0, sunrise: 0, dhuhr: 0, asr: 0, maghrib: 0, isha: 0 };
const settings = { city: "Montréal", method: 0, asr: "standard", reminder: 15, theme: "auto" };
const opened = new Set();
let lastCurrent = null;

const minutesNow = () => { const d = new Date(); return d.getHours() * 60 + d.getMinutes(); };
const prayerTime = (i) => CALC[KEYS[i]] + adjust[KEYS[i]];
function currentIndex(now) {
  if (now < prayerTime(0)) return 4; // avant Fajr : encore Isha de la veille
  let cur = 0;
  KEYS.forEach((_, i) => { if (prayerTime(i) <= now) cur = i; });
  return cur;
}

let nextId = 1;
const task = (block, label, extra = {}) => ({ id: nextId++, block, label, done: false, at: "", repeat: "none", days: [], carried: false, ...extra });
const start = minutesNow();
let tasks = [
  task(0, L.tasks[0], { done: true, repeat: "daily" }),
  task(1, L.tasks[1], { at: "12:30", done: start >= 750 || start < CALC.fajr }),
  task(1, L.tasks[2]),
  task(1, L.tasks[3], { carried: true }),
  task(2, L.tasks[4], { at: "14:30" }),
  task(2, L.tasks[5]),
  task(3, L.tasks[6]),
  task(4, L.tasks[7]),
];

// ---------- Textes ----------
const pad = (n) => String(n).padStart(2, "0");
const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
function clock(min, suffix = true) {
  const h = Math.floor(min / 60), m = pad(min % 60);
  return L.h12 ? `${h % 12 || 12}:${m}${suffix ? (h < 12 ? " AM" : " PM") : ""}` : `${pad(h)}:${m}`;
}
const fromInput = (hhmm) => { const [h, m] = hhmm.split(":").map(Number); return clock(h * 60 + m); };
function delayText(min) {
  const h = Math.floor(min / 60), m = min % 60;
  return h ? `${h} h${m ? ` ${pad(m)}` : ""}` : `${m} min`;
}
const doneText = (done, total) => `${done} / ${total} ${L.done[total > 1 ? 1 : 0]}`;
const signed = (n) => `${n > 0 ? "+" : n < 0 ? "−" : ""}${Math.abs(n)} min`;

const svg = (w, h, d, sw = 1.8) => `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const ICON = {
  plus: svg(20, 20, "M10 3.5v13M3.5 10h13"), minus: svg(20, 20, "M4 10h12"), check: svg(12, 12, "M2.5 6.5l2.2 2.2L9.5 3.8"),
  down: svg(10, 7, "M1.5 1.5L5 5l3.5-3.5", 1.3), up: svg(10, 7, "M1.5 5.5L5 2l3.5 3.5", 1.3), tick: svg(16, 12, "M1.5 6.5l4 4 9-9"),
};

// Remplace le contenu sans perdre le focus du clavier
function paint(el, html) {
  const key = el.contains(document.activeElement) ? document.activeElement.dataset.key : null;
  el.innerHTML = html;
  if (key) el.querySelector(`[data-key="${key}"]`)?.focus({ preventScroll: true });
}

// ---------- Écran principal ----------
function taskRow(x) {
  const extra = x.at ? `<span class="t13 num">· ${fromInput(x.at)}</span>` : x.carried && !x.done ? `<span class="t13">${L.yesterday}</span>` : "";
  return `<li>
    <button type="button" class="ck hit" data-toggle="${x.id}" data-key="t${x.id}" aria-pressed="${x.done}" aria-label="${esc(x.label)}">${x.done ? ICON.check : ""}</button>
    <button type="button" class="task hit" data-edit="${x.id}" data-key="e${x.id}"><span class="lab"><span class="name${x.done ? " done" : ""}">${esc(x.label)}</span>${extra}</span><span class="chev" aria-hidden="true"></span></button>
  </li>`;
}

function blockHtml(i, cur) {
  const list = tasks.filter((x) => x.block === i).sort((a, b) => (a.at && b.at ? a.at.localeCompare(b.at) : a.at ? -1 : b.at ? 1 : a.id - b.id));
  const time = cur === null ? "" : clock(prayerTime(i));
  const count = list.length ? doneText(list.filter((x) => x.done).length, list.length) : "";
  const rows = `<ul>${list.map(taskRow).join("")}</ul>`;
  const add = `<button type="button" class="add hit" data-add="${i}" data-key="a${i}">${ICON.plus}${L.add}</button>`;
  const plus = `<button type="button" class="plus hit" data-add="${i}" data-key="a${i}" aria-label="${L.addTo} ${NAMES[i]}">${ICON.plus}</button>`;

  if (cur !== null && i < cur) {
    if (!opened.has(i)) return `<div class="past num"><button type="button" class="fold hit" data-fold="${i}" data-key="f${i}" aria-expanded="false"><span><b>${NAMES[i]}</b> · ${time}</span><span class="r">${count} ${ICON.down}</span></button>${plus}</div>`;
    return `<section class="card"><div class="head"><button type="button" class="fold hit" data-fold="${i}" data-key="f${i}" aria-expanded="true"><b>${NAMES[i]}</b><span class="r t13 num">${time}${count ? ` · ${count}` : ""} ${ICON.up}</span></button>${list.length ? plus : ""}</div>${list.length ? rows : `<div class="empty">${add}</div>`}</section>`;
  }
  const hero = i === cur;
  return `<section class="card${hero ? " hero" : ""}"><div class="head"><h2>${NAMES[i]}</h2><span class="r"><span class="m t13 num">${hero ? `${L.now} · ` : ""}${time}</span>${list.length ? plus : ""}</span></div>${list.length ? rows : `<div class="empty"><p>${L.phrases[i]}</p>${add}</div>`}</section>`;
}

function render() {
  const now = minutesNow();
  const cur = settings.city ? currentIndex(now) : null; // sans ville : aucune heure, aucun ciel
  if (cur !== lastCurrent) { opened.clear(); lastCurrent = cur; }

  $("status-time").textContent = clock(now, false);
  $("today").textContent = new Date().toLocaleDateString(L.locale, { weekday: "long", day: "numeric", month: "long" });
  root.classList.toggle("no-city", cur === null);
  $("banner").hidden = cur !== null;
  $("next-wrap").hidden = cur === null;
  all(".sky").forEach((el, i) => el.classList.toggle("on", i === cur));
  $("word").textContent = cur === null ? "" : NAMES[cur];
  $("word").style.color = `var(--s${cur}w)`;
  $("blocks").classList.toggle("first", cur === 0);

  if (cur !== null) {
    const next = (cur + 1) % 5;
    let delay = prayerTime(next) - now;
    if (delay <= 0) delay += 1440;
    $("next").textContent = `${NAMES[next]} ${L.in} ${delayText(delay)} · ${clock(prayerTime(next))}`;
  }
  paint($("blocks"), NAMES.map((_, i) => blockHtml(i, cur)).join(""));
  $("counter").textContent = doneText(tasks.filter((x) => x.done).length, tasks.length);
  $("counter").hidden = !tasks.length;
  all("#logo circle").forEach((el, i) => {
    const list = tasks.filter((x) => x.block === i);
    el.classList.toggle("full", list.length > 0 && list.every((x) => x.done));
  });
  tintBrowser(cur);
}

// La barre du navigateur prend la couleur du haut de l'écran
function tintBrowser(cur) {
  const css = getComputedStyle(root);
  document.querySelector('meta[name="theme-color"]').content = css.getPropertyValue(cur === null ? "--bg" : `--s${cur}a`).trim();
}

$("blocks").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  const { toggle, edit, add, fold } = b.dataset;
  if (toggle) { const x = tasks.find((t) => t.id === Number(toggle)); x.done = !x.done; render(); }
  else if (edit) openTask(tasks.find((t) => t.id === Number(edit)), 0, b);
  else if (add) openTask(null, Number(add), b);
  else if (fold) { const i = Number(fold); if (!opened.delete(i)) opened.add(i); render(); }
});

// ---------- Feuilles ----------
let backTo = null;
function openSheet(el, from) {
  backTo = from?.dataset.key ? `[data-key="${from.dataset.key}"]` : from?.id ? `#${from.id}` : null;
  el.inert = false; el.classList.add("open"); $("scrim").classList.add("open");
}
function closeAsk() { $("ask").inert = true; $("ask").classList.remove("open"); $("ask-scrim").classList.remove("open"); }
function closeAll() {
  closeAsk();
  all(".sheet").forEach((el) => { el.inert = true; el.classList.remove("open"); });
  $("scrim").classList.remove("open");
  if (backTo) document.querySelector(backTo)?.focus({ preventScroll: true });
  backTo = null;
}
all("[data-close]").forEach((b) => b.addEventListener("click", closeAll));
$("scrim").addEventListener("click", closeAll);
$("ask-scrim").addEventListener("click", closeAsk);
$("ask-cancel").addEventListener("click", closeAsk);
document.addEventListener("keydown", (e) => { if (e.key === "Escape") { if ($("ask").classList.contains("open")) closeAsk(); else closeAll(); } });

const segment = (el, options, value) => paint(el, options.map(([v, label]) => `<button type="button" data-v="${v}" data-key="${el.id}-${v}" aria-pressed="${v === value}">${label}</button>`).join(""));
function onPick(el, fn) { el.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) fn(b.dataset.v); }); }

// ---------- Tâche ----------
let editing = null;
let draft = {};
function renderTask() {
  segment($("f-blocks"), NAMES.map((n, i) => [i, n]), draft.block);
  segment($("f-repeat"), [["none", L.never], ["daily", L.daily], ["days", L.days]], draft.repeat);
  const show = draft.repeat === "days";
  $("f-days").hidden = !show;
  $("f-days-text").hidden = !show || !draft.days.length;
  paint($("f-days"), L.weekdays.map((d, i) => `<button type="button" data-v="${i}" data-key="d${i}" aria-pressed="${draft.days.includes(i)}" aria-label="${L.weekdaysLong[i]}">${d}</button>`).join(""));
  const text = new Intl.ListFormat(L.locale, { type: "conjunction" }).format(draft.days.map((i) => L.weekdaysLong[i]));
  $("f-days-text").textContent = `${text.charAt(0).toUpperCase()}${text.slice(1)}.`;
  $("f-time-text").textContent = $("f-time").value ? fromInput($("f-time").value) : L.noTime;
  $("f-time-clear").hidden = !$("f-time").value;
  $("task-ok").disabled = !$("f-title").value.trim();
}
function openTask(x, block, from) {
  editing = x;
  draft = x ? { block: x.block, repeat: x.repeat, days: [...x.days] } : { block, repeat: "none", days: [] };
  $("task-title").textContent = x ? L.editTask : L.newTask;
  $("f-title").value = x ? x.label : "";
  $("f-time").value = x ? x.at : "";
  $("f-delete").hidden = !x;
  renderTask();
  openSheet($("task-sheet"), from);
  $("task-sheet").querySelector(".body").scrollTop = 0;
  if (!x) $("f-title").focus({ preventScroll: true });
}
onPick($("f-blocks"), (v) => { draft.block = Number(v); renderTask(); });
onPick($("f-repeat"), (v) => { draft.repeat = v; renderTask(); });
onPick($("f-days"), (v) => {
  const i = Number(v);
  draft.days = draft.days.includes(i) ? draft.days.filter((d) => d !== i) : [...draft.days, i].sort();
  renderTask();
});
$("f-title").addEventListener("input", renderTask);
$("f-time").addEventListener("input", renderTask);
$("f-time").addEventListener("click", () => { try { $("f-time").showPicker(); } catch { /* le navigateur ouvre son propre sélecteur */ } });
$("f-time-clear").addEventListener("click", () => { $("f-time").value = ""; renderTask(); });
$("task-sheet").addEventListener("submit", (e) => {
  e.preventDefault();
  const label = $("f-title").value.trim();
  if (!label) return;
  const repeat = draft.repeat === "days" && !draft.days.length ? "none" : draft.repeat;
  const data = { label, block: draft.block, at: $("f-time").value, repeat, days: repeat === "days" ? draft.days : [] };
  if (editing) Object.assign(editing, data); else tasks.push(task(data.block, label, data));
  if (lastCurrent !== null && data.block < lastCurrent) opened.add(data.block); // sinon la tâche resterait cachée dans un bloc replié
  render(); closeAll();
});
function removeTask() { tasks = tasks.filter((t) => t !== editing); render(); closeAll(); }
$("f-delete").addEventListener("click", () => {
  if (editing.repeat === "none") { removeTask(); return; }
  $("ask").inert = false; $("ask").classList.add("open"); $("ask-scrim").classList.add("open");
  $("ask-cancel").focus({ preventScroll: true });
});
// L'aperçu montre un seul jour : les deux choix retirent la tâche d'aujourd'hui
all("[data-del]").forEach((b) => b.addEventListener("click", removeTask));

// ---------- Réglages ----------
const ROWS = [["fajr", "Fajr"], ["sunrise", L.sunrise], ["dhuhr", "Dhuhr"], ["asr", "Asr"], ["maghrib", "Maghrib"], ["isha", "Isha"]];
const MAX_ADJUST = 30;
function renderSettings() {
  $("s-method").textContent = L.methodsShort[settings.method];
  $("method-auto").hidden = settings.method !== 0; // une méthode choisie à la main n'est plus « choisie pour le Canada »
  const moved = ROWS.filter(([k]) => adjust[k]);
  $("s-adjust").textContent = !moved.length ? L.none : moved.length === 1 ? `${moved[0][1]} ${signed(adjust[moved[0][0]])}` : L.adjusted(moved.length);
  segment($("s-asr"), [["standard", L.standard], ["hanafi", L.hanafi]], settings.asr);
  segment($("s-reminder"), [[0, L.none], [10, "10 min"], [15, "15 min"], [30, "30 min"]], settings.reminder);
  segment($("s-theme"), [["auto", L.auto], ["light", L.light], ["dark", L.dark]], settings.theme);
  paint($("methods"), L.methods.map(([name, where], i) => `<button type="button" class="it" data-v="${i}" data-key="m${i}" aria-pressed="${i === settings.method}"><span>${name}<small>${where}</small></span>${i === settings.method ? ICON.tick : ""}</button>`).join(""));
  $("adjust-help").textContent = L.adjustHelp(settings.city);
  paint($("adjusts"), ROWS.map(([k, name]) => {
    const n = adjust[k];
    const sub = n ? `${clock(CALC[k])} → ${clock(CALC[k] + n)}` : `${L.calc} ${clock(CALC[k])}`;
    return `<div class="it"><span>${name}<small class="num">${sub}</small></span><span class="step"><button type="button" data-k="${k}" data-n="-1" data-key="${k}-" aria-label="${name} : ${L.less}"${n <= -MAX_ADJUST ? " disabled" : ""}>${ICON.minus}</button><span class="num${n ? " strong" : ""}">${signed(n)}</span><button type="button" data-k="${k}" data-n="1" data-key="${k}+" aria-label="${name} : ${L.more}"${n >= MAX_ADJUST ? " disabled" : ""}>${ICON.plus}</button></span></div>`;
  }).join(""));
}
function showView(view) {
  all("[data-view]").forEach((el) => { el.hidden = el.dataset.view !== view; });
  $("set-title").textContent = view === "main" ? L.settings : L[view];
  $("set-back").hidden = view === "main";
  $("set-ok").hidden = view !== "main";
}
function openSettings(from) {
  $("s-city").value = settings.city;
  renderSettings(); showView("main"); openSheet($("settings-sheet"), from);
  document.querySelector('[data-view="main"]').scrollTop = 0;
}
$("open-settings").addEventListener("click", () => openSettings($("open-settings")));
$("banner-city").addEventListener("click", () => { openSettings($("open-settings")); $("s-city").focus({ preventScroll: true }); });
all("[data-go]").forEach((b) => b.addEventListener("click", () => { showView(b.dataset.go); $("set-back").focus({ preventScroll: true }); }));
$("set-back").addEventListener("click", () => { showView("main"); $("set-ok").focus({ preventScroll: true }); });
$("s-city").addEventListener("input", () => { settings.city = $("s-city").value.trim(); renderSettings(); render(); });
// La position est simulée. Dans l'app, ce lien déclenche la demande d'autorisation du téléphone.
all("[data-locate]").forEach((b) => b.addEventListener("click", () => { settings.city = "Montréal"; $("s-city").value = settings.city; renderSettings(); render(); }));
// La méthode, Asr et le rappel sont mémorisés, mais les heures restent des exemples
onPick($("methods"), (v) => { settings.method = Number(v); renderSettings(); });
onPick($("s-asr"), (v) => { settings.asr = v; renderSettings(); });
onPick($("s-reminder"), (v) => { settings.reminder = Number(v); renderSettings(); });
$("adjusts").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { adjust[b.dataset.k] += Number(b.dataset.n); renderSettings(); render(); } });
$("adjust-reset").addEventListener("click", () => { ROWS.forEach(([k]) => { adjust[k] = 0; }); renderSettings(); render(); });
onPick($("s-theme"), (v) => {
  settings.theme = v;
  if (v === "auto") root.removeAttribute("data-theme"); else root.dataset.theme = v;
  renderSettings();
});
$("s-report").href = `mailto:contact@wakto.app?subject=${encodeURIComponent(L.reportSubject)}`;

// ---------- Étoiles d'Isha (sombre) ----------
$("stars").innerHTML = [[40, 60, 1], [90, 40, 0.8], [150, 75, 0.9], [210, 35, 0.75], [270, 62, 1.05], [320, 30, 0.8], [28, 178, 0.75], [300, 110, 0.9], [205, 182, 0.7], [240, 95, 0.8], [120, 22, 0.7]].map(([x, y, k], n) => {
  const a = 3.2 * k, b = 0.6 * k, c = 0.5 * k;
  return `<path style="animation-delay:-${(n * 0.73) % 3.2}s;animation-duration:${2.6 + (n % 4) * 0.6}s;transform-origin:${x}px ${y}px" d="M${x} ${y - a}C${x + c} ${y - b} ${x + b} ${y - c} ${x + a} ${y}C${x + b} ${y + c} ${x + c} ${y + b} ${x} ${y + a}C${x - c} ${y + b} ${x - b} ${y + c} ${x - a} ${y}C${x - b} ${y - c} ${x - c} ${y - b} ${x} ${y - a}Z"/>`;
}).join("");

// ---------- Démarrage ----------
new MutationObserver(() => tintBrowser(lastCurrent)).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => tintBrowser(lastCurrent));
setInterval(render, 30000);
render();

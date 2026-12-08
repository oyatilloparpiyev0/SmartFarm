const STORAGE_KEY = "smartfarm_state_v1";

const DEFAULT_STATE = {
  theme: "dark",
  selectedFieldIdx: 0,
  selectedMonth: 3, // Mart
  cropCategory: "all",
  cropSearch: "",
  yieldYear: "2026",
  fertArea: 10,
  machFilter: "all",
  advisoryTopic: "all",
  weatherRegion: "fargona",

  farmer: {
    name: "Azizbek Karimov",
    farmName: '"Baraka Agro Klaster" FK',
    region: "Farg'ona viloyati, Quva tumani",
    phone: "+998 90 123 45 67",
    inn: "308492104",
    sensors: "24 ta IoT tugun"
  },

  fields: [
    { id: 1, name: "Dala #1", crop: "Kuzgi bug'doy", area: 45, moisture: 68, nitrogen: 74, temp: 19.4, status: "optimal" },
    { id: 2, name: "Dala #2", crop: "Paxta", area: 40, moisture: 52, nitrogen: 66, temp: 22.1, status: "sug'orish kerak" },
    { id: 3, name: "Dala #3", crop: "Makkajo'xori", area: 20, moisture: 71, nitrogen: 80, temp: 21.0, status: "optimal" },
    { id: 4, name: "Dala #4", crop: "Pomidor", area: 15, moisture: 76, nitrogen: 78, temp: 23.5, status: "optimal" }
  ],

  crops: [
    { id: 1, name: "Kuzgi bug'doy", category: "don", days: 240, water: "O'rtacha", yield: "54 s/ga", icon: "fa-wheat-awn", desc: "Yuqori oqsilga ega saralangan bug'doy navi, qurg'oqchilikka bardoshli." },
    { id: 2, name: "Paxta (S-6524)", category: "texnik", days: 145, water: "Tomchilatib", yield: "42 s/ga", icon: "fa-cloud", desc: "Ertagi pishar tola sifati yuqori bo'lgan sanoatbop ekin." },
    { id: 3, name: "Makkajo'xori", category: "don", days: 120, water: "Me'yoriy", yield: "78 s/ga", icon: "fa-seedling", desc: "Don va silos uchun yuqori mahsuldor duragay ekin." },
    { id: 4, name: "Pomidor (Issiqxona/Dala)", category: "sabzavot", days: 95, water: "Tomchilatib", yield: "310 s/ga", icon: "fa-apple-whole", desc: "Tezpishar, transportirovka va qayta ishlashga mos nav." },
    { id: 5, name: "Kartoshka", category: "sabzavot", days: 100, water: "Me'yoriy", yield: "220 s/ga", icon: "fa-circle", desc: "Yumshoq va unumdor tuproqlarda yuqori hosil beruvchi ildizmeva." },
    { id: 6, name: "Loviya va mosh", category: "poliz", days: 75, water: "Kam", yield: "24 s/ga", icon: "fa-spa", desc: "Tuproqni azot bilan boyituvchi va suvni tejovchi ekin." }
  ],

  calendarTasks: [
    { id: 1, month: 3, title: "Erta bahorgi ekinlar uchun yer tayyorlash va boronalash", crop: "Paxta / Sabzavot", done: true },
    { id: 2, month: 3, title: "Kuzgi bug'doyni birinchi azotli oziqlantirish", crop: "Kuzgi bug'doy", done: false },
    { id: 3, month: 4, title: "Paxta chigitini optimal haroratda ekish", crop: "Paxta", done: false },
    { id: 4, month: 4, title: "Tomchilatib sug'orish tizimi bosimini tekshirish", crop: "Barcha dalalar", done: false },
    { id: 5, month: 5, title: "Makkajo'xori qator oralarini kultivatsiya qilish", crop: "Makkajo'xori", done: false },
    { id: 6, month: 6, title: "G'alla o'rim-yig'im texnikasini shay holatga keltirish", crop: "Kuzgi bug'doy", done: false }
  ],

  irrigationPlans: [
    { id: 1, field: "Dala #1 — Bug'doy", method: "Yomg'irlatib", volume: "320 m³/ga", schedule: "Har 5 kunda, 05:30", active: true },
    { id: 2, field: "Dala #2 — Paxta", method: "Tomchilatib", volume: "240 m³/ga", schedule: "Har 3 kunda, 06:00", active: true },
    { id: 3, field: "Dala #3 — Makkajo'xori", method: "Egatlab (lazerli)", volume: "390 m³/ga", schedule: "Har 6 kunda, 05:00", active: false },
    { id: 4, field: "Dala #4 — Pomidor", method: "Tomchilatib + Fertigatsiya", volume: "180 m³/ga", schedule: "Kunora, 06:30", active: true }
  ],

  weatherByRegion: {
    fargona: {
      label: "Farg'ona vodiysi",
      temp: 22,
      condition: "Quyoshli va biroz bulutli",
      icon: "fa-sun",
      humidity: "46%",
      wind: "11 km/s",
      rainProb: "10%",
      advice: "Kunduzgi harorat qulay. Sug'orishni ertalab 05:00–07:30 oralig'ida o'tkazish tavsiya etiladi.",
      forecast: [
        { day: "Bugun", icon: "fa-sun", t: "22°/11°", rain: "10%" },
        { day: "Chor", icon: "fa-cloud-sun", t: "24°/12°", rain: "15%" },
        { day: "Pay", icon: "fa-cloud-sun", t: "21°/10°", rain: "25%" },
        { day: "Jum", icon: "fa-cloud-rain", t: "18°/9°", rain: "65%" },
        { day: "Shan", icon: "fa-cloud", t: "19°/10°", rain: "30%" },
        { day: "Yak", icon: "fa-sun", t: "23°/11°", rain: "5%" },
        { day: "Dush", icon: "fa-sun", t: "25°/13°", rain: "5%" }
      ]
    },
    toshkent: {
      label: "Toshkent viloyati",
      temp: 20,
      condition: "O'zgaruvchan bulutli",
      icon: "fa-cloud-sun",
      humidity: "52%",
      wind: "14 km/s",
      rainProb: "20%",
      advice: "Shamol tezligi o'rtacha. Bargdan oziqlantirishni shamol tinch paytda bajaring.",
      forecast: [
        { day: "Bugun", icon: "fa-cloud-sun", t: "20°/10°", rain: "20%" },
        { day: "Chor", icon: "fa-sun", t: "22°/11°", rain: "10%" },
        { day: "Pay", icon: "fa-cloud-rain", t: "17°/8°", rain: "70%" },
        { day: "Jum", icon: "fa-cloud-rain", t: "16°/8°", rain: "55%" },
        { day: "Shan", icon: "fa-cloud-sun", t: "19°/9°", rain: "15%" },
        { day: "Yak", icon: "fa-sun", t: "22°/11°", rain: "5%" },
        { day: "Dush", icon: "fa-sun", t: "23°/12°", rain: "10%" }
      ]
    },
    samarqand: {
      label: "Samarqand viloyati",
      temp: 21,
      condition: "Musaffo havo",
      icon: "fa-sun",
      humidity: "42%",
      wind: "12 km/s",
      rainProb: "5%",
      advice: "Tuproq namligini sensorlar orqali nazorat qiling, bug'lanish o'rtacha darajada.",
      forecast: [
        { day: "Bugun", icon: "fa-sun", t: "21°/9°", rain: "5%" },
        { day: "Chor", icon: "fa-sun", t: "23°/10°", rain: "5%" },
        { day: "Pay", icon: "fa-cloud-sun", t: "20°/9°", rain: "20%" },
        { day: "Jum", icon: "fa-cloud-sun", t: "18°/8°", rain: "25%" },
        { day: "Shan", icon: "fa-sun", t: "21°/9°", rain: "10%" },
        { day: "Yak", icon: "fa-sun", t: "24°/11°", rain: "5%" },
        { day: "Dush", icon: "fa-sun", t: "25°/12°", rain: "5%" }
      ]
    },
    buxoro: {
      label: "Buxoro viloyati",
      temp: 25,
      condition: "Quruq va quyoshli",
      icon: "fa-sun",
      humidity: "34%",
      wind: "15 km/s",
      rainProb: "5%",
      advice: "Bug'lanish yuqori — tomchilatib sug'orish intervalini qisqartirish tavsiya etiladi.",
      forecast: [
        { day: "Bugun", icon: "fa-sun", t: "25°/12°", rain: "5%" },
        { day: "Chor", icon: "fa-sun", t: "26°/13°", rain: "5%" },
        { day: "Pay", icon: "fa-cloud-sun", t: "24°/12°", rain: "10%" },
        { day: "Jum", icon: "fa-cloud-sun", t: "22°/11°", rain: "15%" },
        { day: "Shan", icon: "fa-sun", t: "24°/11°", rain: "5%" },
        { day: "Yak", icon: "fa-sun", t: "27°/13°", rain: "0%" },
        { day: "Dush", icon: "fa-sun", t: "28°/14°", rain: "0%" }
      ]
    },
    xorazm: {
      label: "Xorazm viloyati",
      temp: 21,
      condition: "Biroz shamolli",
      icon: "fa-wind",
      humidity: "48%",
      wind: "17 km/s",
      rainProb: "15%",
      advice: "Sho'r yuvish va namlikni saqlash choralarini ko'ring.",
      forecast: [
        { day: "Bugun", icon: "fa-wind", t: "21°/10°", rain: "15%" },
        { day: "Chor", icon: "fa-cloud-sun", t: "22°/11°", rain: "10%" },
        { day: "Pay", icon: "fa-cloud-sun", t: "19°/9°", rain: "25%" },
        { day: "Jum", icon: "fa-cloud-rain", t: "17°/8°", rain: "50%" },
        { day: "Shan", icon: "fa-cloud-sun", t: "20°/9°", rain: "15%" },
        { day: "Yak", icon: "fa-sun", t: "23°/10°", rain: "5%" },
        { day: "Dush", icon: "fa-sun", t: "24°/11°", rain: "5%" }
      ]
    }
  },

  yieldByYear: {
    "2026": [
      { crop: "Kuzgi bug'doy", area: 45, target: 52, actual: 55.4 },
      { crop: "Paxta", area: 40, target: 39, actual: 41.2 },
      { crop: "Makkajo'xori", area: 20, target: 74, actual: 79.0 },
      { crop: "Pomidor", area: 15, target: 290, actual: 312.0 }
    ],
    "2025": [
      { crop: "Kuzgi bug'doy", area: 45, target: 50, actual: 49.2 },
      { crop: "Paxta", area: 40, target: 38, actual: 37.5 },
      { crop: "Makkajo'xori", area: 20, target: 70, actual: 72.4 },
      { crop: "Pomidor", area: 12, target: 275, actual: 284.0 }
    ],
    "2024": [
      { crop: "Kuzgi bug'doy", area: 42, target: 48, actual: 46.8 },
      { crop: "Paxta", area: 38, target: 36, actual: 35.9 },
      { crop: "Makkajo'xori", area: 18, target: 68, actual: 66.5 },
      { crop: "Pomidor", area: 10, target: 260, actual: 258.0 }
    ]
  },

  fertilizers: [
    { id: 1, name: "Karbamid (N 46%)", type: "Azotli mineral", ratePerHa: 180, unit: "kg", desc: "Vegetativ o'sish va yashil massa shakllanishini tezlashtiradi." },
    { id: 2, name: "Ammofos (N12:P52)", type: "Fosforli kompleks", ratePerHa: 140, unit: "kg", desc: "Ildiz tizimini mustahkamlaydi va hosil tugunlarini ko'paytiradi." },
    { id: 3, name: "Kaliy sulfat (K2O 50%)", type: "Kalliyli o'g'it", ratePerHa: 110, unit: "kg", desc: "Qurg'oqchilik, kasallik va yotib qolishga chidamlilikni oshiradi." },
    { id: 4, name: "Bio-gumus (Organik)", type: "Organik o'g'it", ratePerHa: 2500, unit: "kg", desc: "Tuproq gumus qatlamini tiklaydi va mikroflorani faollashtiradi." }
  ],

  machinery: [
    { id: 1, name: "John Deere 8R 340", role: "Og'ir traktor", status: "available", fuel: "84%", field: "Tayyor" },
    { id: 2, name: "CLAAS Lexion 6900", role: "Don kombayni", status: "active", fuel: "67%", field: "Dala #1" },
    { id: 3, name: "Horsch Leeb 6 LT", role: "Purkagich", status: "available", fuel: "91%", field: "Tayyor" },
    { id: 4, name: "DJI Agras T40", role: "Agro-dron", status: "maintenance", fuel: "50%", field: "Servis markazi" }
  ],

  advisories: [
    { id: 1, title: "Tomchilatib sug'orishda 35% gacha suv tejalishi", topic: "suv", tag: "Suv tejash", body: "Namlik sensorlari ko'rsatkichiga asoslangan lokal sug'orish ildiz zonasini ortiqcha zaxlatmasdan namlaydi." },
    { id: 2, title: "Tuproq pH va gumus balansini saqlash", topic: "tuproq", tag: "Tuproq", body: "Har mavsum oxirida tuproq tahlilini o'tkazing va organik o'g'itlar bilan mikrobiologik faollikni qo'llab-quvvatlang." },
    { id: 3, title: "Integratsiyalashgan zararkunanda nazorati (IPM)", topic: "himoya", tag: "O'simlik himoyasi", body: "Kimyoviy ishlovdan oldin feromon tutqichlar va monitoring ma'lumotlariga tayanib, faqat zarur uchastkalarga ishlov bering." },
    { id: 4, title: "Azotli o'g'itlarni bo'lib qo'llash samarasi", topic: "tuproq", tag: "Tuproq", body: "Azotni bir yo'la emas, o'sish fazalariga bo'lib berish yuvilib ketishini kamaytiradi va hosildorlikni oshiradi." }
  ],

  savedEstimates: []
};

const MONTHS_UZ = [
  "Yan", "Fev", "Mar", "Apr", "May", "Iyun",
  "Iyul", "Avg", "Sen", "Okt", "Noy", "Dek"
];

const MONTHS_FULL_UZ = [
  "Yanvar", "Fevral", "Mart", "Aprel", "May", "Iyun",
  "Iyul", "Avgust", "Sentyabr", "Oktyabr", "Noyabr", "Dekabr"
];

let state = loadState();
let charts = {};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(DEFAULT_STATE),
      ...parsed,
      farmer: { ...DEFAULT_STATE.farmer, ...(parsed.farmer || {}) },
      fields: Array.isArray(parsed.fields) && parsed.fields.length ? parsed.fields : structuredClone(DEFAULT_STATE.fields),
      calendarTasks: Array.isArray(parsed.calendarTasks) ? parsed.calendarTasks : structuredClone(DEFAULT_STATE.calendarTasks),
      irrigationPlans: Array.isArray(parsed.irrigationPlans) ? parsed.irrigationPlans : structuredClone(DEFAULT_STATE.irrigationPlans),
      savedEstimates: Array.isArray(parsed.savedEstimates) ? parsed.savedEstimates : []
    };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function showToast(message, type = "success") {
  const container = document.getElementById("toastContainer");
  const toast = document.createElement("div");
  toast.className = "toast";
  const icon = type === "warn" ? "fa-triangle-exclamation" : "fa-circle-check";
  toast.innerHTML = `<i class="fa-solid ${icon}" style="color: var(--primary);"></i><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(8px)";
    setTimeout(() => toast.remove(), 220);
  }, 2800);
}

function formatUZS(num) {
  return `${Math.round(Number(num) || 0).toLocaleString("uz-UZ").replace(/,/g, " ")} so'm`;
}

// Mavzu (Dark / Light)
function applyTheme() {
  document.documentElement.setAttribute("data-theme", state.theme);
  const icon = document.getElementById("themeIcon");
  if (icon) {
    icon.className = state.theme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
  }
}

// Hero va Telemetriya
function renderHeroAndTelemetry() {
  const totalHa = state.fields.reduce((sum, f) => sum + Number(f.area || 0), 0);
  document.getElementById("heroTotalArea").textContent = `${totalHa} ga`;
  document.getElementById("cabinetTotalHa").textContent = `${totalHa} gektar`;

  const select = document.getElementById("quickFieldSelect");
  select.innerHTML = state.fields
    .map((f, idx) => `<option value="${idx}" ${idx === state.selectedFieldIdx ? "selected" : ""}>${f.name} — ${f.crop} (${f.area} ga)</option>`)
    .join("");

  const field = state.fields[state.selectedFieldIdx] || state.fields[0];
  if (!field) return;

  document.getElementById("activeFieldTitle").textContent = `${field.name} — ${field.crop}`;
  document.getElementById("soilMoistureVal").textContent = `${field.moisture}%`;
  document.getElementById("soilMoistureBar").style.width = `${Math.min(100, Math.max(5, field.moisture))}%`;

  document.getElementById("nitrogenVal").textContent = `${field.nitrogen}%`;
  document.getElementById("nitrogenBar").style.width = `${Math.min(100, Math.max(5, field.nitrogen))}%`;

  document.getElementById("soilTempVal").textContent = `${field.temp}°C`;
  document.getElementById("soilTempBar").style.width = `${Math.min(100, Math.max(10, field.temp * 2.5))}%`;

  const badge = document.getElementById("fieldHealthBadge");
  if (field.moisture < 58) {
    badge.textContent = "Sug'orish tavsiya etiladi";
    badge.className = "status-pill status-warn";
  } else {
    badge.textContent = "Optimal holat";
    badge.className = "status-pill status-good";
  }
}

// 1. Fermerlar kabineti
function renderCabinet() {
  const f = state.farmer;
  const initials = f.name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");

  document.getElementById("farmerAvatar").textContent = initials || "SF";
  document.getElementById("headerFarmerName").textContent = f.name.split(" ")[0] || "Kabinet";
  document.getElementById("cabinetFarmerName").textContent = f.name;
  document.getElementById("cabinetFarmName").textContent = f.farmName;
  document.getElementById("cabinetRegion").textContent = f.region;
  document.getElementById("cabinetPhone").textContent = f.phone;
  document.getElementById("cabinetInn").textContent = f.inn;
  document.getElementById("cabinetSensors").textContent = f.sensors;
  document.getElementById("fieldsCountBadge").textContent = `${state.fields.length} ta dala`;

  const tbody = document.getElementById("fieldsTableBody");
  tbody.innerHTML = state.fields
    .map((field, idx) => {
      const pillClass = field.moisture < 58 ? "status-warn" : "status-good";
      const statusLabel = field.moisture < 58 ? "Namlik past" : "Yaxshi";
      return `
        <tr>
          <td><strong>${field.name}</strong></td>
          <td>${field.crop}</td>
          <td>${field.area} ga</td>
          <td>${field.moisture}%</td>
          <td><span class="status-pill ${pillClass}">${statusLabel}</span></td>
          <td>
            <div class="table-actions">
              <button type="button" class="btn btn-secondary btn-sm" onclick="selectFieldTelemetry(${idx})">Ko'rish</button>
              <button type="button" class="btn btn-danger btn-sm" onclick="deleteField(${field.id})"><i class="fa-solid fa-trash"></i></button>
            </div>
          </td>
        </tr>
      `;
    })
    .join("");
}

window.selectFieldTelemetry = function (idx) {
  state.selectedFieldIdx = idx;
  saveState();
  renderHeroAndTelemetry();
  document.getElementById("top").scrollIntoView({ behavior: "smooth" });
  showToast(`${state.fields[idx].name} telemetriyasi tanlandi`);
};

window.deleteField = function (id) {
  if (state.fields.length <= 1) {
    showToast("Kamida 1 ta dala qolishi kerak", "warn");
    return;
  }
  state.fields = state.fields.filter((f) => f.id !== id);
  state.selectedFieldIdx = 0;
  saveState();
  renderHeroAndTelemetry();
  renderCabinet();
  showToast("Dala o'chirildi");
};

// 2. Ekinlar katalogi
function renderCrops() {
  const grid = document.getElementById("cropsGrid");
  const filtered = state.crops.filter((c) => {
    const matchCat = state.cropCategory === "all" || c.category === state.cropCategory;
    const matchSearch =
      c.name.toLowerCase().includes(state.cropSearch.toLowerCase()) ||
      c.desc.toLowerCase().includes(state.cropSearch.toLowerCase());
    return matchCat && matchSearch;
  });

  if (!filtered.length) {
    grid.innerHTML = `<div class="glass-card"><p class="muted-text">Qidiruv bo'yicha ekin topilmadi.</p></div>`;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (crop) => `
      <article class="glass-card item-card">
        <div>
          <div class="item-card-top">
            <div class="item-icon"><i class="fa-solid ${crop.icon}"></i></div>
            <span class="status-pill status-good">${crop.yield}</span>
          </div>
          <h3 style="margin-top: 12px;">${crop.name}</h3>
          <p class="muted-text">${crop.desc}</p>
        </div>

        <div class="item-meta-grid">
          <div><span>Vegetatsiya</span><strong>${crop.days} kun</strong></div>
          <div><span>Sug'orish</span><strong>${crop.water}</strong></div>
        </div>

        <div class="card-footer-actions">
          <button type="button" class="btn btn-primary btn-sm" onclick="useCropInCalculator('${crop.name}')">
            <i class="fa-solid fa-calculator"></i>
            Xarajat hisoblash
          </button>
          <button type="button" class="btn btn-secondary btn-sm" onclick="openCropDetailModal(${crop.id})">
            Batafsil
          </button>
        </div>
      </article>
    `
    )
    .join("");
}

window.openCropDetailModal = function (id) {
  const crop = state.crops.find((c) => c.id === id);
  if (!crop) return;
  openModal(
    crop.name,
    `
      <p style="margin-bottom: 12px;">${crop.desc}</p>
      <div class="detail-row"><span>Kategoriyasi:</span><strong>${crop.category.toUpperCase()}</strong></div>
      <div class="detail-row"><span>Pishib yetilish davri:</span><strong>${crop.days} kun</strong></div>
      <div class="detail-row"><span>Suv talabi:</span><strong>${crop.water}</strong></div>
      <div class="detail-row"><span>Kutilayotgan hosildorlik:</span><strong>${crop.yield}</strong></div>
    `
  );
};

window.useCropInCalculator = function (cropName) {
  const select = document.getElementById("calcCropSelect");
  const lower = cropName.toLowerCase();
  if (lower.includes("paxta")) select.value = "cotton";
  else if (lower.includes("makka")) select.value = "corn";
  else if (lower.includes("pomidor")) select.value = "tomato";
  else select.value = "wheat";

  recalculateCosts();
  document.getElementById("cost-calculator").scrollIntoView({ behavior: "smooth" });
  showToast(`${cropName} kalkulyatorga yuklandi`);
};

// 3. Ekin ekish taqvimi
function renderCalendar() {
  const monthsBar = document.getElementById("monthsBar");
  monthsBar.innerHTML = MONTHS_UZ.map((m, i) => {
    const monthNum = i + 1;
    return `<button type="button" class="month-btn ${state.selectedMonth === monthNum ? "active" : ""}" onclick="selectMonth(${monthNum})">${m}</button>`;
  }).join("");

  document.getElementById("selectedMonthTitle").textContent = `${MONTHS_FULL_UZ[state.selectedMonth - 1]} oyi agro-taqvimi`;

  const tasks = state.calendarTasks.filter((t) => t.month === state.selectedMonth);
  const listEl = document.getElementById("monthTasksList");

  if (!tasks.length) {
    listEl.innerHTML = `<p class="muted-text">Bu oy uchun hali vazifa kiritilmagan. Yangi vazifa qo'shishingiz mumkin.</p>`;
  } else {
    listEl.innerHTML = tasks
      .map(
        (t) => `
        <div class="task-row ${t.done ? "done" : ""}">
          <div class="task-left">
            <input type="checkbox" class="task-check" ${t.done ? "checked" : ""} onchange="toggleCalendarTask(${t.id})" />
            <div>
              <strong>${t.title}</strong>
              <div class="muted-text">${t.crop}</div>
            </div>
          </div>
          <button type="button" class="btn btn-danger btn-sm" onclick="deleteCalendarTask(${t.id})">
            <i class="fa-solid fa-trash"></i>
          </button>
        </div>
      `
      )
      .join("");
  }

  const matrixEl = document.getElementById("seasonMatrix");
  const seasons = [
    { label: "Kuzgi g'alla va yer tayyorlash", range: "Sen — Noy", pct: 85 },
    { label: "Bahorgi ekish va urug'lash", range: "Mar — May", pct: 70 },
    { label: "Vegetatsiya va sug'orish", range: "May — Avg", pct: 90 },
    { label: "Yig'im-terim mavsumi", range: "Iyun — Okt", pct: 65 }
  ];
  matrixEl.innerHTML = seasons
    .map(
      (s) => `
      <div class="season-item">
        <div class="season-item-head">
          <strong>${s.label}</strong>
          <span class="muted-text">${s.range}</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width: ${s.pct}%;"></div>
        </div>
      </div>
    `
    )
    .join("");
}

window.selectMonth = function (m) {
  state.selectedMonth = m;
  saveState();
  renderCalendar();
};

window.toggleCalendarTask = function (id) {
  const item = state.calendarTasks.find((t) => t.id === id);
  if (item) {
    item.done = !item.done;
    saveState();
    renderCalendar();
    showToast("Vazifa holati yangilandi");
  }
};

window.deleteCalendarTask = function (id) {
  state.calendarTasks = state.calendarTasks.filter((t) => t.id !== id);
  saveState();
  renderCalendar();
  showToast("Vazifa o'chirildi");
};

// 4. Sug'orish rejalari
function renderIrrigation() {
  const grid = document.getElementById("irrigationGrid");
  grid.innerHTML = state.irrigationPlans
    .map(
      (p) => `
      <article class="glass-card item-card">
        <div>
          <div class="item-card-top">
            <div class="item-icon"><i class="fa-solid fa-water"></i></div>
            <span class="status-pill ${p.active ? "status-good" : "status-warn"}">
              ${p.active ? "Faol" : "To'xtatilgan"}
            </span>
          </div>
          <h3 style="margin-top: 12px;">${p.field}</h3>
          <p class="muted-text">Usul: ${p.method}</p>
        </div>

        <div class="item-meta-grid">
          <div><span>Me'yor</span><strong>${p.volume}</strong></div>
          <div><span>Jadval</span><strong>${p.schedule}</strong></div>
        </div>

        <div class="card-footer-actions">
          <button type="button" class="btn btn-primary btn-sm" onclick="toggleIrrigationPlan(${p.id})">
            <i class="fa-solid fa-power-off"></i>
            ${p.active ? "To'xtatish" : "Ishga tushirish"}
          </button>
          <button type="button" class="btn btn-danger btn-sm" onclick="deleteIrrigationPlan(${p.id})">
            <i class="fa-solid fa-trash"></i>
          </button>
        </div>
      </article>
    `
    )
    .join("");
}

window.toggleIrrigationPlan = function (id) {
  const plan = state.irrigationPlans.find((p) => p.id === id);
  if (plan) {
    plan.active = !plan.active;
    saveState();
    renderIrrigation();
    showToast(`${plan.field} sug'orish rejimi o'zgartirildi`);
  }
};

window.deleteIrrigationPlan = function (id) {
  state.irrigationPlans = state.irrigationPlans.filter((p) => p.id !== id);
  saveState();
  renderIrrigation();
  showToast("Sug'orish rejasi o'chirildi");
};

// 5. Ob-havo
function renderWeather() {
  const w = state.weatherByRegion[state.weatherRegion] || state.weatherByRegion.fargona;
  document.getElementById("weatherRegionSelect").value = state.weatherRegion;

  document.getElementById("weatherCurrentCard").innerHTML = `
    <span class="panel-tag">${w.label}</span>
    <h3 style="margin-top: 4px;">${w.condition}</h3>
    <div class="weather-main-temp">
      <strong>+${w.temp}°C</strong>
      <i class="fa-solid ${w.icon}"></i>
    </div>
    <div class="weather-metrics">
      <div class="weather-metric-box"><span>Namlik</span><strong>${w.humidity}</strong></div>
      <div class="weather-metric-box"><span>Shamol</span><strong>${w.wind}</strong></div>
      <div class="weather-metric-box"><span>Yog'in ehtimoli</span><strong>${w.rainProb}</strong></div>
    </div>
    <div class="cabinet-note">
      <i class="fa-solid fa-lightbulb"></i>
      <span>${w.advice}</span>
    </div>
  `;

  document.getElementById("weatherForecastGrid").innerHTML = w.forecast
    .map(
      (f) => `
      <div class="forecast-day">
        <strong>${f.day}</strong>
        <i class="fa-solid ${f.icon}"></i>
        <span>${f.t}</span>
        <small class="muted-text">Yog'in: ${f.rain}</small>
      </div>
    `
    )
    .join("");
}

// 6. Hosildorlik statistikasi
function renderYieldStats() {
  const rows = state.yieldByYear[state.yieldYear] || state.yieldByYear["2026"];
  document.getElementById("yieldTableTitle").textContent = `${state.yieldYear}-yil hosildorlik hisoboti`;

  const totalArea = rows.reduce((s, r) => s + r.area, 0);
  const totalTons = rows.reduce((s, r) => s + (r.area * r.actual) / 10, 0);
  const avgPct = Math.round(
    rows.reduce((s, r) => s + (r.actual / r.target) * 100, 0) / rows.length
  );
  const bestCrop = [...rows].sort((a, b) => b.actual - a.actual)[0];

  document.getElementById("yieldKpiRow").innerHTML = `
    <div class="kpi-card"><strong>${totalArea} ga</strong><span>Qamrab olingan maydon</span></div>
    <div class="kpi-card"><strong>${totalTons.toFixed(1)} t</strong><span>Jami yalpi hosil</span></div>
    <div class="kpi-card"><strong>${avgPct}%</strong><span>Reja bajarilishi</span></div>
    <div class="kpi-card"><strong>${bestCrop.crop}</strong><span>Eng yuqori ko'rsatkich (${bestCrop.actual} s/ga)</span></div>
  `;

  document.getElementById("yieldTableBody").innerHTML = rows
    .map((r) => {
      const tons = ((r.area * r.actual) / 10).toFixed(1);
      const pct = Math.round((r.actual / r.target) * 100);
      return `
        <tr>
          <td><strong>${r.crop}</strong></td>
          <td>${r.area} ga</td>
          <td>${r.target} s/ga</td>
          <td>${r.actual} s/ga</td>
          <td>${tons} t</td>
          <td><span class="status-pill ${pct >= 100 ? "status-good" : "status-warn"}">${pct}%</span></td>
        </tr>
      `;
    })
    .join("");
}

// 7. O'g'itlar
function renderFertilizers() {
  const area = Math.max(1, Number(state.fertArea) || 10);
  document.getElementById("fertAreaInput").value = area;

  document.getElementById("fertilizersGrid").innerHTML = state.fertilizers
    .map((f) => {
      const needed = (f.ratePerHa * area).toLocaleString("uz-UZ").replace(/,/g, " ");
      return `
        <article class="glass-card item-card">
          <div>
            <div class="item-card-top">
              <div class="item-icon"><i class="fa-solid fa-flask-vial"></i></div>
              <span class="status-pill status-info">${f.type}</span>
            </div>
            <h3 style="margin-top: 12px;">${f.name}</h3>
            <p class="muted-text">${f.desc}</p>
          </div>
          <div class="item-meta-grid">
            <div><span>Me'yor (1 ga)</span><strong>${f.ratePerHa} ${f.unit}</strong></div>
            <div><span>${area} ga uchun</span><strong>${needed} ${f.unit}</strong></div>
          </div>
          <div class="card-footer-actions">
            <button type="button" class="btn btn-secondary btn-sm" onclick="applyFertToCalc(${f.ratePerHa})">
              Kalkulyatorga o'tkazish
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

window.applyFertToCalc = function (rate) {
  const currentFert = Number(document.getElementById("calcFertCost").value) || 0;
  document.getElementById("calcFertCost").value = currentFert + rate * 4500;
  recalculateCosts();
  document.getElementById("cost-calculator").scrollIntoView({ behavior: "smooth" });
  showToast("O'g'it xarajati kalkulyatorga qo'shildi");
};

// 8. Texnikalar
function renderMachinery() {
  const filtered = state.machinery.filter((m) =>
    state.machFilter === "all" ? true : m.status === state.machFilter
  );

  document.getElementById("machineryGrid").innerHTML = filtered
    .map((m) => {
      const statusMap = {
        available: { text: "Bo'sh", cls: "status-good" },
        active: { text: "Ishda", cls: "status-info" },
        maintenance: { text: "Servisda", cls: "status-warn" }
      };
      const st = statusMap[m.status] || statusMap.available;
      return `
        <article class="glass-card item-card">
          <div>
            <div class="item-card-top">
              <div class="item-icon"><i class="fa-solid fa-tractor"></i></div>
              <span class="status-pill ${st.cls}">${st.text}</span>
            </div>
            <h3 style="margin-top: 12px;">${m.name}</h3>
            <p class="muted-text">${m.role}</p>
          </div>
          <div class="item-meta-grid">
            <div><span>Yoqilg'i / Quvvat</span><strong>${m.fuel}</strong></div>
            <div><span>Biriktirilgan joy</span><strong>${m.field}</strong></div>
          </div>
          <div class="card-footer-actions">
            <button type="button" class="btn btn-primary btn-sm" onclick="cycleMachineryStatus(${m.id})">
              Holatini almashtirish
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

window.cycleMachineryStatus = function (id) {
  const order = ["available", "active", "maintenance"];
  const m = state.machinery.find((x) => x.id === id);
  if (!m) return;
  const next = order[(order.indexOf(m.status) + 1) % order.length];
  m.status = next;
  m.field = next === "active" ? "Dala #2" : next === "maintenance" ? "Texnik ko'rik" : "Baza";
  saveState();
  renderMachinery();
  showToast(`${m.name} holati yangilandi`);
};

// 9. Maslahatlar
function renderAdvisories() {
  const filtered = state.advisories.filter((a) =>
    state.advisoryTopic === "all" ? true : a.topic === state.advisoryTopic
  );

  document.getElementById("advisoryGrid").innerHTML = filtered
    .map(
      (a) => `
      <article class="glass-card item-card">
        <div>
          <span class="status-pill status-good">${a.tag}</span>
          <h3 style="margin-top: 12px;">${a.title}</h3>
          <p class="muted-text" style="margin-top: 6px;">${a.body}</p>
        </div>
        <div class="card-footer-actions">
          <button type="button" class="btn btn-secondary btn-sm" onclick="openAdvisoryModal(${a.id})">
            To'liq o'qish
          </button>
        </div>
      </article>
    `
    )
    .join("");
}

window.openAdvisoryModal = function (id) {
  const item = state.advisories.find((a) => a.id === id);
  if (!item) return;
  openModal(item.title, `<p>${item.body}</p><p class="muted-text" style="margin-top: 12px;">Tavsiya yo'nalishi: ${item.tag}</p>`);
};

// 10. Grafik va diagrammalar (Chart.js)
function initCharts() {
  const textColor = state.theme === "dark" ? "#9ab5a7" : "#4d6b5d";
  const gridColor = "rgba(148, 163, 184, 0.14)";

  Object.values(charts).forEach((ch) => ch && ch.destroy());

  charts.yieldTrend = new Chart(document.getElementById("yieldTrendChart"), {
    type: "line",
    data: {
      labels: ["Apr", "May", "Iyun", "Iyul", "Avg", "Sen"],
      datasets: [
        {
          label: "2026-yil (s/ga)",
          data: [38, 44, 53, 61, 68, 74],
          borderColor: "#10b981",
          backgroundColor: "rgba(16, 185, 129, 0.16)",
          fill: true,
          tension: 0.35
        },
        {
          label: "2025-yil (s/ga)",
          data: [35, 41, 48, 56, 62, 67],
          borderColor: "#38bdf8",
          borderDash: [5, 5],
          tension: 0.35
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { labels: { color: textColor } } },
      scales: {
        x: { ticks: { color: textColor }, grid: { color: gridColor } },
        y: { ticks: { color: textColor }, grid: { color: gridColor } }
      }
    }
  });

  charts.waterUsage = new Chart(document.getElementById("waterUsageChart"), {
    type: "bar",
    data: {
      labels: ["Dala #1", "Dala #2", "Dala #3", "Dala #4"],
      datasets: [
        {
          label: "Sarflangan suv (ming m³)",
          data: [14.4, 9.6, 7.8, 2.7],
          backgroundColor: ["#10b981", "#38bdf8", "#f59e0b", "#34d399"],
          borderRadius: 8
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { labels: { color: textColor } } },
      scales: {
        x: { ticks: { color: textColor }, grid: { color: gridColor } },
        y: { ticks: { color: textColor }, grid: { color: gridColor } }
      }
    }
  });

  charts.costBreakdown = new Chart(document.getElementById("costBreakdownChart"), {
    type: "doughnut",
    data: {
      labels: ["Urug'lik", "O'g'it va himoya", "Sug'orish", "Texnika va mehnat"],
      datasets: [
        {
          data: [22, 32, 18, 28],
          backgroundColor: ["#10b981", "#f59e0b", "#38bdf8", "#8b5cf6"],
          borderWidth: 0
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { position: "bottom", labels: { color: textColor } } }
    }
  });

  charts.soilRadar = new Chart(document.getElementById("soilRadarChart"), {
    type: "radar",
    data: {
      labels: ["Namlik", "Azot (N)", "Fosfor (P)", "Kaliy (K)", "Gumus"],
      datasets: [
        {
          label: "Dala #1",
          data: [68, 74, 65, 70, 72],
          borderColor: "#10b981",
          backgroundColor: "rgba(16, 185, 129, 0.2)"
        },
        {
          label: "Dala #2",
          data: [52, 66, 60, 64, 68],
          borderColor: "#38bdf8",
          backgroundColor: "rgba(56, 189, 248, 0.2)"
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { labels: { color: textColor } } },
      scales: {
        r: {
          ticks: { color: textColor, backdropColor: "transparent" },
          grid: { color: gridColor },
          pointLabels: { color: textColor }
        }
      }
    }
  });
}

// 11. Xarajat kalkulyatori
function recalculateCosts() {
  const select = document.getElementById("calcCropSelect");
  const opt = select.options[select.selectedIndex];
  const revPerHa = Number(opt?.dataset.yieldPrice || 3500000);

  const area = Math.max(0.5, Number(document.getElementById("calcAreaInput").value) || 1);
  const seed = Math.max(0, Number(document.getElementById("calcSeedCost").value) || 0);
  const fert = Math.max(0, Number(document.getElementById("calcFertCost").value) || 0);
  const water = Math.max(0, Number(document.getElementById("calcWaterCost").value) || 0);
  const mach = Math.max(0, Number(document.getElementById("calcMachCost").value) || 0);

  const perHa = seed + fert + water + mach;
  const totalExpense = perHa * area;
  const estRevenue = revPerHa * area;
  const estProfit = estRevenue - totalExpense;
  const roi = totalExpense > 0 ? ((estProfit / totalExpense) * 100).toFixed(1) : "0.0";

  document.getElementById("calcTotalExpense").textContent = formatUZS(totalExpense);
  document.getElementById("calcPerHa").textContent = formatUZS(perHa);
  document.getElementById("calcEstRevenue").textContent = formatUZS(estRevenue);

  const profitEl = document.getElementById("calcEstProfit");
  profitEl.textContent = `${estProfit >= 0 ? "+" : ""}${formatUZS(estProfit)}`;
  profitEl.style.color = estProfit >= 0 ? "#34d399" : "#f87171";

  document.getElementById("calcRoi").textContent = `${roi}%`;

  return {
    cropName: opt.textContent,
    area,
    totalExpense,
    estProfit
  };
}

function renderSavedEstimates() {
  const list = document.getElementById("savedEstimatesList");
  document.getElementById("savedEstimatesCount").textContent = state.savedEstimates.length;

  if (!state.savedEstimates.length) {
    list.innerHTML = `<p class="muted-text">Hali smeta saqlanmagan.</p>`;
    return;
  }

  list.innerHTML = state.savedEstimates
    .map(
      (item, idx) => `
      <div class="saved-estimate-item">
        <div>
          <strong>${item.cropName}</strong> (${item.area} ga)
          <div class="muted-text">${formatUZS(item.totalExpense)}</div>
        </div>
        <button type="button" class="btn btn-danger btn-sm" onclick="deleteSavedEstimate(${idx})">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>
    `
    )
    .join("");
}

window.deleteSavedEstimate = function (idx) {
  state.savedEstimates.splice(idx, 1);
  saveState();
  renderSavedEstimates();
  showToast("Smeta o'chirildi");
};

// Modal boshqaruvi
function openModal(title, htmlContent) {
  document.getElementById("modalTitle").textContent = title;
  document.getElementById("modalBody").innerHTML = htmlContent;
  document.getElementById("modalBackdrop").classList.add("open");
  document.getElementById("modalBackdrop").setAttribute("aria-hidden", "false");
}

function closeModal() {
  document.getElementById("modalBackdrop").classList.remove("open");
  document.getElementById("modalBackdrop").setAttribute("aria-hidden", "true");
}

// Hodisalar (Event Listeners)
function bindEvents() {
  // Mobil menyu
  const burger = document.getElementById("burgerBtn");
  const nav = document.getElementById("mainNav");
  burger.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      nav.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
    })
  );

  // Mavzu almashtirish
  document.getElementById("themeToggleBtn").addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveState();
    applyTheme();
    initCharts();
    showToast(state.theme === "dark" ? "Tungi rejim yoqildi" : "Kunduzgi rejim yoqildi");
  });

  // Hero telemetriya
  document.getElementById("quickFieldSelect").addEventListener("change", (e) => {
    state.selectedFieldIdx = Number(e.target.value);
    saveState();
    renderHeroAndTelemetry();
  });

  document.getElementById("quickIrrigateBtn").addEventListener("click", () => {
    const f = state.fields[state.selectedFieldIdx];
    if (!f) return;
    f.moisture = Math.min(92, Number(f.moisture) + 12);
    saveState();
    renderHeroAndTelemetry();
    renderCabinet();
    showToast(`${f.name} uchun sug'orish boshlandi (+12% namlik)`);
  });

  document.getElementById("heroSyncBtn").addEventListener("click", () => {
    state.fields.forEach((f) => {
      const delta = Math.floor(Math.random() * 5) - 2;
      f.moisture = Math.min(90, Math.max(40, f.moisture + delta));
    });
    saveState();
    renderHeroAndTelemetry();
    renderCabinet();
    showToast("IoT sensor ma'lumotlari sinxronlandi");
  });

  // Kabinet: Profilni tahrirlash
  document.getElementById("editFarmerProfileBtn").addEventListener("click", () => {
    const f = state.farmer;
    openModal(
      "Fermer profilini tahrirlash",
      `
        <form id="profileEditForm" class="form-group" style="gap: 12px;">
          <div class="form-group"><label>F.I.O.</label><input type="text" id="editName" class="input-control" value="${f.name}" required /></div>
          <div class="form-group"><label>Xo'jalik nomi</label><input type="text" id="editFarm" class="input-control" value="${f.farmName}" required /></div>
          <div class="form-group"><label>Hudud</label><input type="text" id="editRegion" class="input-control" value="${f.region}" required /></div>
          <div class="form-group"><label>Telefon</label><input type="text" id="editPhone" class="input-control" value="${f.phone}" required /></div>
          <button type="submit" class="btn btn-primary" style="margin-top: 6px;">Saqlash</button>
        </form>
      `
    );

    document.getElementById("profileEditForm").addEventListener("submit", (e) => {
      e.preventDefault();
      state.farmer.name = document.getElementById("editName").value.trim();
      state.farmer.farmName = document.getElementById("editFarm").value.trim();
      state.farmer.region = document.getElementById("editRegion").value.trim();
      state.farmer.phone = document.getElementById("editPhone").value.trim();
      saveState();
      renderCabinet();
      closeModal();
      showToast("Fermer profili yangilandi");
    });
  });

  document.getElementById("openCabinetModalBtn").addEventListener("click", () => {
    document.getElementById("farmer-cabinet").scrollIntoView({ behavior: "smooth" });
  });

  // Kabinet: Yangi dala qo'shish
  document.getElementById("addFieldBtn").addEventListener("click", () => {
    openModal(
      "Yangi dala qo'shish",
      `
        <form id="addFieldForm" class="form-group" style="gap: 12px;">
          <div class="form-group"><label>Dala nomi</label><input type="text" id="newFieldName" class="input-control" placeholder="Masalan: Dala #5" required /></div>
          <div class="form-group"><label>Ekin turi</label><input type="text" id="newFieldCrop" class="input-control" placeholder="Masalan: Kungaboqar" required /></div>
          <div class="form-group"><label>Maydon (ga)</label><input type="number" id="newFieldArea" class="input-control" min="0.5" step="0.5" value="12" required /></div>
          <div class="form-group"><label>Tuproq namligi (%)</label><input type="number" id="newFieldMoist" class="input-control" min="10" max="100" value="65" required /></div>
          <button type="submit" class="btn btn-primary" style="margin-top: 6px;">Qo'shish</button>
        </form>
      `
    );

    document.getElementById("addFieldForm").addEventListener("submit", (e) => {
      e.preventDefault();
      state.fields.push({
        id: Date.now(),
        name: document.getElementById("newFieldName").value.trim(),
        crop: document.getElementById("newFieldCrop").value.trim(),
        area: Number(document.getElementById("newFieldArea").value),
        moisture: Number(document.getElementById("newFieldMoist").value),
        nitrogen: 72,
        temp: 20.5,
        status: "optimal"
      });
      saveState();
      renderHeroAndTelemetry();
      renderCabinet();
      closeModal();
      showToast("Yangi dala qo'shildi");
    });
  });

  // Katalog filtrlari
  document.getElementById("cropSearchInput").addEventListener("input", (e) => {
    state.cropSearch = e.target.value;
    renderCrops();
  });

  document.querySelectorAll("#cropCategoryChips .chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#cropCategoryChips .chip").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.cropCategory = btn.dataset.category;
      renderCrops();
    });
  });

  // Taqvim vazifa qo'shish
  document.getElementById("openAddTaskModalBtn").addEventListener("click", () => {
    openModal(
      "Agro-taqvimga vazifa qo'shish",
      `
        <form id="addTaskForm" class="form-group" style="gap: 12px;">
          <div class="form-group">
            <label>Oy</label>
            <select id="newTaskMonth" class="input-control">
              ${MONTHS_FULL_UZ.map((m, idx) => `<option value="${idx + 1}" ${idx + 1 === state.selectedMonth ? "selected" : ""}>${m}</option>`).join("")}
            </select>
          </div>
          <div class="form-group"><label>Vazifa nomi</label><input type="text" id="newTaskTitle" class="input-control" placeholder="Masalan: Mineral o'g'it solish" required /></div>
          <div class="form-group"><label>Ekin / Dala</label><input type="text" id="newTaskCrop" class="input-control" value="Barcha dalalar" required /></div>
          <button type="submit" class="btn btn-primary" style="margin-top: 6px;">Saqlash</button>
        </form>
      `
    );

    document.getElementById("addTaskForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const month = Number(document.getElementById("newTaskMonth").value);
      state.calendarTasks.push({
        id: Date.now(),
        month,
        title: document.getElementById("newTaskTitle").value.trim(),
        crop: document.getElementById("newTaskCrop").value.trim(),
        done: false
      });
      state.selectedMonth = month;
      saveState();
      renderCalendar();
      closeModal();
      showToast("Taqvimga yangi vazifa qo'shildi");
    });
  });

  // Sug'orish tugmalari
  document.getElementById("autoOptimizeWaterBtn").addEventListener("click", () => {
    state.irrigationPlans.forEach((p) => {
      p.active = true;
    });
    saveState();
    renderIrrigation();
    showToast("AI sug'orish jadvali optimal holatga keltirildi");
  });

  document.getElementById("openAddIrrigationModalBtn").addEventListener("click", () => {
    openModal(
      "Yangi sug'orish rejasi",
      `
        <form id="addIrrForm" class="form-group" style="gap: 12px;">
          <div class="form-group"><label>Dala / Uchastka</label><input type="text" id="irrField" class="input-control" placeholder="Masalan: Dala #2 — Paxta" required /></div>
          <div class="form-group"><label>Sug'orish usuli</label><input type="text" id="irrMethod" class="input-control" value="Tomchilatib" required /></div>
          <div class="form-group"><label>Suv me'yori</label><input type="text" id="irrVol" class="input-control" value="250 m³/ga" required /></div>
          <div class="form-group"><label>Vaqt va davriylik</label><input type="text" id="irrSched" class="input-control" value="Har 4 kunda, 06:00" required /></div>
          <button type="submit" class="btn btn-primary" style="margin-top: 6px;">Rejani qo'shish</button>
        </form>
      `
    );

    document.getElementById("addIrrForm").addEventListener("submit", (e) => {
      e.preventDefault();
      state.irrigationPlans.push({
        id: Date.now(),
        field: document.getElementById("irrField").value.trim(),
        method: document.getElementById("irrMethod").value.trim(),
        volume: document.getElementById("irrVol").value.trim(),
        schedule: document.getElementById("irrSched").value.trim(),
        active: true
      });
      saveState();
      renderIrrigation();
      closeModal();
      showToast("Yangi sug'orish rejasi qo'shildi");
    });
  });

  // Ob-havo
  document.getElementById("weatherRegionSelect").addEventListener("change", (e) => {
    state.weatherRegion = e.target.value;
    saveState();
    renderWeather();
  });

  document.getElementById("refreshWeatherBtn").addEventListener("click", () => {
    renderWeather();
    showToast("Ob-havo ma'lumotlari yangilandi");
  });

  // Hosildorlik yillari
  document.querySelectorAll("#yieldYearChips .chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#yieldYearChips .chip").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.yieldYear = btn.dataset.year;
      saveState();
      renderYieldStats();
    });
  });

  document.getElementById("exportYieldReportBtn").addEventListener("click", () => {
    const rows = state.yieldByYear[state.yieldYear] || [];
    const lines = rows
      .map((r) => `<li><strong>${r.crop}:</strong> ${r.area} ga — ${r.actual} s/ga (Reja: ${r.target} s/ga)</li>`)
      .join("");
    openModal(`${state.yieldYear}-yil hosildorlik hisoboti`, `<ul style="padding-left: 18px; display: flex; flex-direction: column; gap: 8px;">${lines}</ul>`);
  });

  // O'g'itlar maydon inputi
  document.getElementById("fertAreaInput").addEventListener("input", (e) => {
    state.fertArea = Math.max(1, Number(e.target.value) || 1);
    saveState();
    renderFertilizers();
  });

  // Texnika filtrlari
  document.querySelectorAll("#machineryFilterChips .chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#machineryFilterChips .chip").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.machFilter = btn.dataset.machFilter;
      renderMachinery();
    });
  });

  // Maslahatlar filtrlari
  document.querySelectorAll("#advisoryTopicChips .chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#advisoryTopicChips .chip").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.advisoryTopic = btn.dataset.topic;
      renderAdvisories();
    });
  });

  // Grafiklarni yangilash
  document.getElementById("randomizeChartsBtn").addEventListener("click", () => {
    if (charts.yieldTrend) {
      charts.yieldTrend.data.datasets[0].data = [38, 44, 53, 61, 68, 74].map(
        (v) => v + Math.floor(Math.random() * 7) - 3
      );
      charts.yieldTrend.update();
    }
    showToast("Grafik simulyatsiyasi yangilandi");
  });

  // Xarajat kalkulyatori
  ["calcCropSelect", "calcAreaInput", "calcSeedCost", "calcFertCost", "calcWaterCost", "calcMachCost"].forEach(
    (id) => {
      document.getElementById(id).addEventListener("input", recalculateCosts);
      document.getElementById(id).addEventListener("change", recalculateCosts);
    }
  );

  document.getElementById("costCalculatorForm").addEventListener("submit", (e) => {
    e.preventDefault();
    recalculateCosts();
    showToast("Xarajatlar hisob-kitobi yangilandi");
  });

  document.getElementById("resetCalcBtn").addEventListener("click", () => {
    document.getElementById("calcCropSelect").value = "wheat";
    document.getElementById("calcAreaInput").value = 25;
    document.getElementById("calcSeedCost").value = 950000;
    document.getElementById("calcFertCost").value = 1400000;
    document.getElementById("calcWaterCost").value = 780000;
    document.getElementById("calcMachCost").value = 1250000;
    recalculateCosts();
    showToast("Standart qiymatlar tiklandi");
  });

  document.getElementById("saveEstimateBtn").addEventListener("click", () => {
    const summary = recalculateCosts();
    state.savedEstimates.unshift({
      cropName: summary.cropName,
      area: summary.area,
      totalExpense: summary.totalExpense
    });
    if (state.savedEstimates.length > 8) state.savedEstimates.pop();
    saveState();
    renderSavedEstimates();
    showToast("Smeta saqlandi");
  });

  // Modal yopish
  document.getElementById("closeModalBtn").addEventListener("click", closeModal);
  document.getElementById("modalBackdrop").addEventListener("click", (e) => {
    if (e.target.id === "modalBackdrop") closeModal();
  });

  // Yuqoriga qaytish va yil
  document.getElementById("backToTopBtn").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  document.getElementById("currentYear").textContent = new Date().getFullYear();
}

document.addEventListener("DOMContentLoaded", () => {
  applyTheme();
  renderHeroAndTelemetry();
  renderCabinet();
  renderCrops();
  renderCalendar();
  renderIrrigation();
  renderWeather();
  renderYieldStats();
  renderFertilizers();
  renderMachinery();
  renderAdvisories();
  recalculateCosts();
  renderSavedEstimates();
  initCharts();
  bindEvents();
});
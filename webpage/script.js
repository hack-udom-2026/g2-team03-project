// JavaScript: สิ่งที่เกิดขึ้นตอนกด

// สลับแท็บ
const tabs = document.querySelectorAll(".tab");
const pages = document.querySelectorAll(".page");
tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => t.classList.remove("active"));
    pages.forEach((p) => p.classList.remove("active"));
    tab.classList.add("active");
    document.getElementById(tab.dataset.tab).classList.add("active");
  });
});

// ระบบตรวจสอบยา (ดึงข้อมูลยาจาก API)
let medicines = [];

fetch("/api/medicines")
  .then((res) => res.json())
  .then((data) => (medicines = data));

const medNameResult = document.getElementById("medNameResult");
document.getElementById("medSearchBtn").addEventListener("click", () => {
  const word = document.getElementById("medName").value.trim().toLowerCase();
  if (!word) {
    medNameResult.textContent = "พิมพ์ชื่อยาก่อนกดค้นหา";
    return;
  }
  if (medicines.length === 0) {
    medNameResult.textContent = "กำลังโหลดข้อมูลยา ลองกดค้นหาใหม่อีกครั้ง";
    return;
  }
  const med = medicines.find((m) => {
    const n = m.name.toLowerCase();
    return n.includes(word) || word.includes(n);
  });
  medNameResult.innerHTML = med
    ? "<strong>" + med.name + "</strong><br>สรรพคุณ: " + med.use + "<br>วิธีใช้: " + med.how
    : "ไม่พบข้อมูลยานี้";
  addHistory("med", med ? "ค้นชื่อยา พบ " + med.name : "ค้นชื่อยา " + word + " ไม่พบข้อมูล");
});

// ระบบตรวจสอบอาการขั้นวิกฤต
const symptoms = [
  { name: "เจ็บแน่นหน้าอกรุนแรง", critical: true },
  { name: "หายใจลำบาก หอบเฮือก", critical: true },
  { name: "หมดสติ ไม่รู้สึกตัว", critical: true },
  { name: "ชักกระตุก", critical: true },
  { name: "เลือดออกมาก ห้ามเลือดไม่อยู่", critical: true },
  { name: "พูดไม่ชัด อ่อนแรงครึ่งตัว", critical: true },
  { name: "มีไข้", critical: false },
  { name: "ปวดหัว", critical: false },
  { name: "คัดจมูก น้ำมูกไหล", critical: false },
  { name: "ท้องเสีย ปวดท้องเล็กน้อย", critical: false },
];

const symptomList = document.getElementById("symptomList");
symptoms.forEach((s, i) => {
  const label = document.createElement("label");
  const box = document.createElement("input");
  box.type = "checkbox";
  box.value = i;
  label.appendChild(box);
  label.appendChild(document.createTextNode(" " + s.name));
  symptomList.appendChild(label);
});

const erResult = document.getElementById("erResult");
document.getElementById("checkBtn").addEventListener("click", () => {
  const checked = [...symptomList.querySelectorAll("input:checked")].map((b) => symptoms[Number(b.value)]);
  if (checked.length === 0) {
    erResult.textContent = "กรุณาเลือกอาการก่อน";
    erResult.className = "";
    return;
  }
  if (checked.some((s) => s.critical)) {
    erResult.textContent = "อาการขั้นวิกฤต! โทร 1669 หรือไปห้องฉุกเฉินทันที";
    erResult.className = "danger";
  } else {
    erResult.textContent = "ยังไม่ถึงขั้นวิกฤต พักผ่อนและสังเกตอาการ ถ้าแย่ลงให้ไปพบแพทย์";
    erResult.className = "safe";
  }
  addHistory(
    "er",
    "ตรวจอาการ: " + checked.map((s) => s.name).join(", ") + " → " +
      (checked.some((s) => s.critical) ? "อาการขั้นวิกฤต ต้องโทร 1669" : "ยังไม่ถึงขั้นวิกฤต")
  );
});

// ระบบหาโรงพยาบาลใกล้ฉัน (ค้นสดจากแผนที่ OpenStreetMap)
const hospList = document.getElementById("hospList");
const hospNote = document.getElementById("hospNote");

function renderHospitals(items, where) {
  hospList.innerHTML = "";
  if (items.length === 0) {
    hospNote.textContent = "ไม่พบโรงพยาบาลหรือคลินิกแถวนั้น ลองพิมพ์ชื่ออำเภอหรือจังหวัดที่ใหญ่ขึ้น";
    hospNote.className = "warn";
    return;
  }
  hospNote.textContent = "พบ " + items.length + " แห่ง รอบ" + where + " เรียงจากใกล้ไปไกล";
  hospNote.className = "info";
  items.forEach((h) => {
    const li = document.createElement("li");
    const mapUrl = "https://www.google.com/maps/dir/?api=1&destination=" + h.lat + "," + h.lng;
    const dist = h.km < 1 ? Math.round(h.km * 1000) + " ม." : h.km.toFixed(1) + " กม.";
    li.innerHTML =
      "<strong>" + h.name + "</strong> <span class='chip chip-hosp'>" + h.type + "</span><br>" +
      "<span>ห่างประมาณ " + dist + "</span><br>" +
      "<a href='" + mapUrl + "' target='_blank' rel='noopener'>เปิดเส้นทางใน Google Maps</a>";
    hospList.appendChild(li);
  });
}

async function loadHospitals(url, label) {
  hospNote.textContent = "กำลังค้นหาจากแผนที่ OpenStreetMap อาจใช้เวลาสักครู่...";
  hospNote.className = "info";
  hospList.innerHTML = "";
  try {
    const res = await fetch(url);
    const data = await res.json();
    if (!res.ok) {
      hospNote.textContent = data.error || "ค้นหาไม่สำเร็จ ลองใหม่อีกครั้ง";
      hospNote.className = "warn";
      addHistory("hosp", "หาโรงพยาบาลที่ " + label + " ไม่สำเร็จ");
      return;
    }
    renderHospitals(data.items, data.place || "ตำแหน่งของคุณ");
    addHistory("hosp", "หาโรงพยาบาลที่ " + label + " พบ " + data.items.length + " แห่ง");
  } catch (err) {
    hospNote.textContent = "เชื่อมต่อแผนที่ไม่ได้ ลองใหม่อีกครั้ง";
    hospNote.className = "warn";
  }
}

document.getElementById("findHospBtn").addEventListener("click", () => {
  const addr = document.getElementById("myAddress").value.trim();
  if (!addr) {
    hospNote.textContent = "กรุณากรอกที่อยู่ของคุณก่อน";
    hospNote.className = "warn";
    return;
  }
  loadHospitals("/api/hospitals/search?q=" + encodeURIComponent(addr), addr);
});

document.getElementById("gpsHospBtn").addEventListener("click", () => {
  if (!navigator.geolocation) {
    hospNote.textContent = "เบราว์เซอร์นี้ใช้ตำแหน่ง GPS ไม่ได้ ลองพิมพ์ที่อยู่แทน";
    hospNote.className = "warn";
    return;
  }
  hospNote.textContent = "กำลังหาตำแหน่งของคุณ...";
  hospNote.className = "info";
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const lat = pos.coords.latitude;
      const lng = pos.coords.longitude;
      loadHospitals("/api/hospitals/near?lat=" + lat + "&lng=" + lng, "ตำแหน่งของฉัน");
    },
    () => {
      hospNote.textContent = "ไม่ได้รับอนุญาตให้ใช้ตำแหน่ง ลองพิมพ์ที่อยู่แทน";
      hospNote.className = "warn";
    },
    { timeout: 10000 }
  );
});

// ระบบประวัติการค้นหา (เก็บในหน้าเว็บ หายเมื่อรีเฟรช)
const historyList = document.getElementById("historyList");
const historyData = [];
const historyLabels = { med: "ยา", er: "อาการ", hosp: "โรงพยาบาล" };

function addHistory(type, text) {
  historyData.unshift({
    type: type,
    text: text,
    time: new Date().toLocaleTimeString("th-TH", { hour: "2-digit", minute: "2-digit" }),
  });
  renderHistory();
}

function renderHistory() {
  historyList.innerHTML = "";
  if (historyData.length === 0) {
    const li = document.createElement("li");
    li.className = "empty";
    li.textContent = "ยังไม่มีประวัติ ลองใช้ระบบตรวจยา ตรวจอาการ หรือหาโรงพยาบาลดู";
    historyList.appendChild(li);
    return;
  }
  historyData.forEach((h) => {
    const li = document.createElement("li");
    li.innerHTML =
      "<span class='chip chip-" + h.type + "'>" + historyLabels[h.type] +
      "</span> " + h.text + " <span class='time'>" + h.time + " น.</span>";
    historyList.appendChild(li);
  });
}

document.getElementById("clearHistoryBtn").addEventListener("click", () => {
  historyData.length = 0;
  renderHistory();
});

renderHistory();

// ปุ่มประวัติมุมบนซ้าย (แถบข้างแบบ ChatGPT)
const historyBtn = document.getElementById("historyBtn");
const historyPanel = document.getElementById("historyPanel");
const historyOverlay = document.getElementById("historyOverlay");

function setHistoryOpen(open) {
  historyPanel.classList.toggle("open", open);
  historyOverlay.classList.toggle("open", open);
}

historyBtn.addEventListener("click", () => setHistoryOpen(true));
document.getElementById("historyCloseBtn").addEventListener("click", () => setHistoryOpen(false));
historyOverlay.addEventListener("click", () => setHistoryOpen(false));

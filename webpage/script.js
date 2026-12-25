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

// ระบบตรวจสอบยา
const medicines = [
  {
    name: "พาราเซตามอล (Paracetamol)",
    color: "ขาว",
    use: "ลดไข้ แก้ปวดหัว ปวดกล้ามเนื้อ ปวดฟัน",
    how: "ผู้ใหญ่ ครั้งละ 1-2 เม็ด (500 มก.) ทุก 4-6 ชั่วโมง ไม่เกินวันละ 8 เม็ด",
  },
  {
    name: "ไอบูโพรเฟน (Ibuprofen)",
    color: "ส้ม",
    use: "แก้ปวด ลดอักเสบ ปวดประจำเดือน",
    how: "ผู้ใหญ่ ครั้งละ 1 เม็ด (400 มก.) วันละ 3 ครั้ง กินหลังอาหารทันที ไม่เกินวันละ 1,200 มก.",
  },
  {
    name: "อะม็อกซีซิลลิน (Amoxicillin)",
    color: "เหลือง",
    use: "ยาปฏิชีวนะ รักษาการติดเชื้อแบคทีเรีย",
    how: "กินตามแพทย์สั่งทุก 8 ชั่วโมง กินให้ครบห้ามหยุดเองแม้อาการดีขึ้น",
  },
  {
    name: "คลอร์เฟนิรามีน (Chlorpheniramine)",
    color: "ฟ้า",
    use: "แก้อาการแพ้ คัน น้ำมูกไหล",
    how: "ผู้ใหญ่ ครั้งละ 1 เม็ด (4 มก.) วันละ 3-4 ครั้ง ทำให้ง่วง ไม่ควรขับรถหลังกิน",
  },
  {
    name: "แอนตาซิด (Antacid)",
    color: "ขาว",
    use: "แก้แสบท้อง จุกเสียดแน่น กรดไหลย้อน",
    how: "เคี้ยวหรืออมละลายหลังอาหาร หรือเมื่อมีอาการ วันละ 3-4 ครั้ง",
  },
  {
    name: "บิสาโคดีล (Bisacodyl)",
    color: "ขาว",
    use: "ยาระบาย ช่วยให้ขับถ่าย",
    how: "กินก่อนนอน 1-2 เม็ด ไม่ควรใช้ต่อเนื่องเกิน 1 สัปดาห์",
  },
];

const colorGroups = [
  { name: "ขาว", rgb: [245, 245, 245] },
  { name: "เหลือง", rgb: [250, 215, 100] },
  { name: "ส้ม", rgb: [235, 140, 60] },
  { name: "แดง", rgb: [200, 40, 40] },
  { name: "ชมพู", rgb: [235, 130, 170] },
  { name: "ฟ้า", rgb: [120, 180, 235] },
  { name: "เขียว", rgb: [80, 180, 100] },
  { name: "น้ำตาล", rgb: [140, 100, 60] },
];

const medPreview = document.getElementById("medPreview");
const medResult = document.getElementById("medResult");

function nearestColorName(rgb) {
  let best = colorGroups[0];
  let bestDist = Infinity;
  colorGroups.forEach((g) => {
    const d =
      (g.rgb[0] - rgb[0]) ** 2 + (g.rgb[1] - rgb[1]) ** 2 + (g.rgb[2] - rgb[2]) ** 2;
    if (d < bestDist) {
      bestDist = d;
      best = g;
    }
  });
  return best.name;
}

function averageCenterColor(img) {
  const size = 50;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  ctx.drawImage(img, 0, 0, size, size);
  const data = ctx.getImageData(0, 0, size, size).data;
  let r = 0;
  let g = 0;
  let b = 0;
  let n = 0;
  for (let y = 12; y < 38; y++) {
    for (let x = 12; x < 38; x++) {
      const i = (y * size + x) * 4;
      r += data[i];
      g += data[i + 1];
      b += data[i + 2];
      n++;
    }
  }
  return [r / n, g / n, b / n];
}

function analyzeMedPhoto() {
  const rgb = averageCenterColor(medPreview);
  const colorName = nearestColorName(rgb);
  const candidates = medicines.filter((m) => m.color === colorName);
  if (candidates.length === 0) {
    medResult.innerHTML =
      "ตรวจพบสี" + colorName + " แต่ยังไม่มีข้อมูลยาสีนี้ ลองพิมพ์ชื่อยาแทน";
    return;
  }
  let html = "สีที่ตรวจพบ: " + colorName + "<br>ยาที่เป็นไปได้:";
  candidates.forEach((m) => {
    html +=
      "<br><br><strong>" + m.name + "</strong><br>สรรพคุณ: " + m.use + "<br>วิธีใช้: " + m.how;
  });
  medResult.innerHTML = html;
}

["medCamera", "medPhoto"].forEach((id) => {
  const input = document.getElementById(id);
  input.addEventListener("change", () => {
    const file = input.files[0];
    if (!file) return;
    medPreview.src = URL.createObjectURL(file);
    medPreview.hidden = false;
  });
});
medPreview.addEventListener("load", analyzeMedPhoto);

const medModes = document.querySelectorAll(".medMode");
const medViews = document.querySelectorAll(".medView");
medModes.forEach((btn) => {
  btn.addEventListener("click", () => {
    medModes.forEach((b) => b.classList.remove("active"));
    medViews.forEach((v) => v.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(btn.id === "modePhoto" ? "medPhotoView" : "medNameView").classList.add("active");
  });
});

const medNameResult = document.getElementById("medNameResult");
document.getElementById("medSearchBtn").addEventListener("click", () => {
  const word = document.getElementById("medName").value.trim().toLowerCase();
  if (!word) {
    medNameResult.textContent = "พิมพ์ชื่อยาก่อนกดค้นหา";
    return;
  }
  const med = medicines.find((m) => {
    const n = m.name.toLowerCase();
    return n.includes(word) || word.includes(n);
  });
  medNameResult.innerHTML = med
    ? "<strong>" + med.name + "</strong><br>สรรพคุณ: " + med.use + "<br>วิธีใช้: " + med.how
    : "ไม่พบข้อมูลยานี้";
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
});

// ระบบหาโรงพยาบาลใกล้ฉัน (ครอบคลุมทั่วประเทศ)
const hospitals = [
  { name: "โรงพยาบาลศิริราช", address: "2 ถนนวังหลัง เขตบางกอกน้อย กรุงเทพมหานคร", areas: ["กรุงเทพ", "กทม", "บางกอกน้อย", "บางกอกใหญ่", "ธนบุรี", "วังหลัง"] },
  { name: "โรงพยาบาลราชวิถี", address: "2 ถนนพญาไท เขตราชเทวี กรุงเทพมหานคร", areas: ["กรุงเทพ", "กทม", "ราชเทวี", "พญาไท", "เพชรบุรี", "ดินแดง"] },
  { name: "โรงพยาบาลตำรวจ", address: "492 ถนนราชดำริ เขตปทุมวัน กรุงเทพมหานคร", areas: ["กรุงเทพ", "กทม", "ปทุมวัน", "ราชดำริ", "ลุมพินี", "สีลม", "ห้วยขวาง"] },
  { name: "โรงพยาบาลวชิระพยาบาล", address: "68 ถนนสามเสน เขตดุสิต กรุงเทพมหานคร", areas: ["กรุงเทพ", "กทม", "ดุสิต", "สามเสน", "อนุสาวรีย์ชัย"] },
  { name: "โรงพยาบาลนนทบุรี", address: "อำเภอเมือง จังหวัดนนทบุรี", areas: ["นนทบุรี", "ปากเกร็ด", "บางบัวทอง"] },
  { name: "โรงพยาบาลปทุมธานี", address: "อำเภอเมือง จังหวัดปทุมธานี", areas: ["ปทุมธานี", "รังสิต", "ธัญบุรี", "คลองหลวง"] },
  { name: "โรงพยาบาลสมุทรปราการ", address: "อำเภอเมือง จังหวัดสมุทรปราการ", areas: ["สมุทรปราการ", "บางพลี"] },
  { name: "โรงพยาบาลพระปฐมเจดีย์", address: "อำเภอเมือง จังหวัดนครปฐม", areas: ["นครปฐม", "นครชัยศรี"] },
  { name: "โรงพยาบาลราชบุรี", address: "อำเภอเมือง จังหวัดราชบุรี", areas: ["ราชบุรี", "บ้านโป่ง", "โพธาราม"] },
  { name: "โรงพยาบาลกาญจนบุรี", address: "อำเภอเมือง จังหวัดกาญจนบุรี", areas: ["กาญจนบุรี", "ท่ามะกลอ", "ท่าม่วง"] },
  { name: "โรงพยาบาลสุพรรณบุรี", address: "อำเภอเมือง จังหวัดสุพรรณบุรี", areas: ["สุพรรณบุรี"] },
  { name: "โรงพยาบาลนครสวรรค์", address: "อำเภอเมือง จังหวัดนครสวรรค์", areas: ["นครสวรรค์", "ชุมแสง"] },
  { name: "โรงพยาบาลชัยนาท", address: "อำเภอเมือง จังหวัดชัยนาท", areas: ["ชัยนาท"] },
  { name: "โรงพยาบาลสิงห์บุรี", address: "อำเภอเมือง จังหวัดสิงห์บุรี", areas: ["สิงห์บุรี"] },
  { name: "โรงพยาบาลอ่างทอง", address: "อำเภอเมือง จังหวัดอ่างทอง", areas: ["อ่างทอง"] },
  { name: "โรงพยาบาลอุทัยธานี", address: "อำเภอเมือง จังหวัดอุทัยธานี", areas: ["อุทัยธานี"] },
  { name: "โรงพยาบาลพระนครศรีอยุธยา", address: "อำเภอเมือง จังหวัดพระนครศรีอยุธยา", areas: ["อยุธยา", "พระนครศรีอยุธยา", "วังน้อย", "บางปะหัน"] },
  { name: "โรงพยาบาลสระบุรี", address: "อำเภอเมือง จังหวัดสระบุรี", areas: ["สระบุรี", "แก่งคอย"] },
  { name: "โรงพยาบาลลพบุรี", address: "อำเภอเมือง จังหวัดลพบุรี", areas: ["ลพบุรี", "ชัยบาดาล"] },
  { name: "โรงพยาบาลชลบุรี", address: "อำเภอเมือง จังหวัดชลบุรี", areas: ["ชลบุรี", "บ้านสวน", "บางละมุง", "พัทยา", "พนัสนิคม"] },
  { name: "โรงพยาบาลระยอง", address: "อำเภอเมือง จังหวัดระยอง", areas: ["ระยอง", "บ้านฉาง", "แกลง"] },
  { name: "โรงพยาบาลจันทบุรี", address: "อำเภอเมือง จังหวัดจันทบุรี", areas: ["จันทบุรี", "ท่าใหม่"] },
  { name: "โรงพยาบาลตราด", address: "อำเภอเมือง จังหวัดตราด", areas: ["ตราด", "คลองใหญ่"] },
  { name: "โรงพยาบาลศรีโสธร", address: "อำเภอเมือง จังหวัดฉะเชิงเทรา", areas: ["ฉะเชิงเทรา", "บางปะกง", "แปลงยาว"] },
  { name: "โรงพยาบาลปราจีนบุรี", address: "อำเภอเมือง จังหวัดปราจีนบุรี", areas: ["ปราจีนบุรี", "กบินทร์"] },
  { name: "โรงพยาบาลนครนายก", address: "อำเภอเมือง จังหวัดนครนายก", areas: ["นครนายก"] },
  { name: "โรงพยาบาลสระแก้ว", address: "อำเภอเมือง จังหวัดสระแก้ว", areas: ["สระแก้ว", "อรัญประเทศ", "วัฒนานคร"] },
  { name: "โรงพยาบาลสมุทรสาคร", address: "อำเภอเมือง จังหวัดสมุทรสาคร", areas: ["สมุทรสาคร", "กระทุ่มแบน"] },
  { name: "โรงพยาบาลสมุทรสงคราม", address: "อำเภอเมือง จังหวัดสมุทรสงคราม", areas: ["สมุทรสงคราม", "อัมพวา", "แม่กลอง"] },
  { name: "โรงพยาบาลเพชรบุรี", address: "อำเภอเมือง จังหวัดเพชรบุรี", areas: ["เพชรบุรี", "ชะอำ", "ท่ายาง"] },
  { name: "โรงพยาบาลประจวบคีรีขันธ์", address: "อำเภอเมือง จังหวัดประจวบคีรีขันธ์", areas: ["ประจวบ", "หัวหิน", "ปรานบุรี", "กุยบุรี"] },
  { name: "โรงพยาบาลมหาราช เชียงใหม่", address: "ถนนศรีวิชัย อำเภอเมือง จังหวัดเชียงใหม่", areas: ["เชียงใหม่", "แม่ริม", "สันทราย", "หางดง", "สารภี"] },
  { name: "โรงพยาบาลเชียงรายประชาสุข", address: "อำเภอเมือง จังหวัดเชียงราย", areas: ["เชียงราย", "แม่สาย", "เชียงของ"] },
  { name: "โรงพยาบาลลำปาง", address: "อำเภอเมือง จังหวัดลำปาง", areas: ["ลำปาง", "เถิน"] },
  { name: "โรงพยาบาลลำพูน", address: "อำเภอเมือง จังหวัดลำพูน", areas: ["ลำพูน", "ป่าซาง"] },
  { name: "โรงพยาบาลพะเยา", address: "อำเภอเมือง จังหวัดพะเยา", areas: ["พะเยา", "ดอกคำใต้"] },
  { name: "โรงพยาบาลน่าน", address: "อำเภอเมือง จังหวัดน่าน", areas: ["น่าน"] },
  { name: "โรงพยาบาลแพร่", address: "อำเภอเมือง จังหวัดแพร่", areas: ["แพร่", "สอง", "เด่นชัย"] },
  { name: "โรงพยาบาลแม่ฮ่องสอน", address: "อำเภอเมือง จังหวัดแม่ฮ่องสอน", areas: ["แม่ฮ่องสอน", "ปาย", "แม่สะเรียง"] },
  { name: "โรงพยาบาลพุทธชินราช", address: "อำเภอเมือง จังหวัดพิษณุโลก", areas: ["พิษณุโลก", "บางกระทุ่ม"] },
  { name: "โรงพยาบาลสุโขทัย", address: "อำเภอเมือง จังหวัดสุโขทัย", areas: ["สุโขทัย", "ศรีสัชนาลัย"] },
  { name: "โรงพยาบาลตาก", address: "อำเภอเมือง จังหวัดตาก", areas: ["ตาก", "แม่สอด"] },
  { name: "โรงพยาบาลอุตรดิตถ์", address: "อำเภอเมือง จังหวัดอุตรดิตถ์", areas: ["อุตรดิตถ์"] },
  { name: "โรงพยาบาลกำแพงเพชร", address: "อำเภอเมือง จังหวัดกำแพงเพชร", areas: ["กำแพงเพชร"] },
  { name: "โรงพยาบาลพิจิตร", address: "อำเภอเมือง จังหวัดพิจิตร", areas: ["พิจิตร", "สามง่าม"] },
  { name: "โรงพยาบาลเพชรบูรณ์", address: "อำเภอเมือง จังหวัดเพชรบูรณ์", areas: ["เพชรบูรณ์", "หล่มสัก", "วิเชียรบุรี"] },
  { name: "โรงพยาบาลศรีนครินทร์", address: "อำเภอเมือง จังหวัดขอนแก่น", areas: ["ขอนแก่น", "บ้านไผ่", "ชลบถวิบูล"] },
  { name: "โรงพยาบาลมหาราช นครราชสีมา", address: "อำเภอเมือง จังหวัดนครราชสีมา", areas: ["นครราชสีมา", "โคราช", "ด่านขุนทด", "ปักธงชัย"] },
  { name: "โรงพยาบาลอุดรธานี", address: "อำเภอเมือง จังหวัดอุดรธานี", areas: ["อุดรธานี", "กุมภวาปี"] },
  { name: "โรงพยาบาลบุรีรัมย์", address: "อำเภอเมือง จังหวัดบุรีรัมย์", areas: ["บุรีรัมย์", "นางรอง"] },
  { name: "โรงพยาบาลสุรินทร์", address: "อำเภอเมือง จังหวัดสุรินทร์", areas: ["สุรินทร์"] },
  { name: "โรงพยาบาลศรีสะเกษ", address: "อำเภอเมือง จังหวัดศรีสะเกษ", areas: ["ศรีสะเกษ"] },
  { name: "โรงพยาบาลสรรพสิทธิประสงค์", address: "อำเภอเมือง จังหวัดอุบลราชธานี", areas: ["อุบลราชธานี", "อุบล", "เดชอุดม", "ม่วงสามสิบ"] },
  { name: "โรงพยาบาลชัยภูมิ", address: "อำเภอเมือง จังหวัดชัยภูมิ", areas: ["ชัยภูมิ"] },
  { name: "โรงพยาบาลร้อยเอ็ด", address: "อำเภอเมือง จังหวัดร้อยเอ็ด", areas: ["ร้อยเอ็ด"] },
  { name: "โรงพยาบาลมหาสารคาม", address: "อำเภอเมือง จังหวัดมหาสารคาม", areas: ["มหาสารคาม"] },
  { name: "โรงพยาบาลกาฬสินธุ์", address: "อำเภอเมือง จังหวัดกาฬสินธุ์", areas: ["กาฬสินธุ์"] },
  { name: "โรงพยาบาลสกลนคร", address: "อำเภอเมือง จังหวัดสกลนคร", areas: ["สกลนคร", "สว่างแดนดิน"] },
  { name: "โรงพยาบาลนครพนม", address: "อำเภอเมือง จังหวัดนครพนม", areas: ["นครพนม", "ธาตุพนม"] },
  { name: "โรงพยาบาลหนองคาย", address: "อำเภอเมือง จังหวัดหนองคาย", areas: ["หนองคาย"] },
  { name: "โรงพยาบาลบึงกาฬ", address: "อำเภอเมือง จังหวัดบึงกาฬ", areas: ["บึงกาฬ"] },
  { name: "โรงพยาบาลหนองบัวลำภู", address: "อำเภอเมือง จังหวัดหนองบัวลำภู", areas: ["หนองบัวลำภู"] },
  { name: "โรงพยาบาลเลย", address: "อำเภอเมือง จังหวัดเลย", areas: ["เลย", "ด่านซ้าย"] },
  { name: "โรงพยาบาลมุกดาหาร", address: "อำเภอเมือง จังหวัดมุกดาหาร", areas: ["มุกดาหาร"] },
  { name: "โรงพยาบาลอำนาจเจริญ", address: "อำเภอเมือง จังหวัดอำนาจเจริญ", areas: ["อำนาจเจริญ"] },
  { name: "โรงพยาบาลยโสธร", address: "อำเภอเมือง จังหวัดยโสธร", areas: ["ยโสธร"] },
  { name: "โรงพยาบาลมหาวชิรางคูร", address: "อำเภอหาดใหญ่ จังหวัดสงขลา", areas: ["สงขลา", "หาดใหญ่", "รัตภูมิ"] },
  { name: "โรงพยาบาลสุราษฎร์ธานี", address: "อำเภอเมือง จังหวัดสุราษฎร์ธานี", areas: ["สุราษฎร์ธานี", "เกาะสมุย"] },
  { name: "โรงพยาบาลมหาราช นครศรีธรรมราช", address: "อำเภอเมือง จังหวัดนครศรีธรรมราช", areas: ["นครศรีธรรมราช", "ทุ่งสง"] },
  { name: "โรงพยาบาลภูเก็ต", address: "อำเภอเมือง จังหวัดภูเก็ต", areas: ["ภูเก็ต", "ถลาง", "กะทู้"] },
  { name: "โรงพยาบาลกระบี่", address: "อำเภอเมือง จังหวัดกระบี่", areas: ["กระบี่", "อ่าวนาง"] },
  { name: "โรงพยาบาลพังงา", address: "อำเภอเมือง จังหวัดพังงา", areas: ["พังงา", "ตะกั่วป่า"] },
  { name: "โรงพยาบาลตรัง", address: "อำเภอเมือง จังหวัดตรัง", areas: ["ตรัง"] },
  { name: "โรงพยาบาลพัทลุง", address: "อำเภอเมือง จังหวัดพัทลุง", areas: ["พัทลุง"] },
  { name: "โรงพยาบาลสตูล", address: "อำเภอเมือง จังหวัดสตูล", areas: ["สตูล"] },
  { name: "โรงพยาบาลระนอง", address: "อำเภอเมือง จังหวัดระนอง", areas: ["ระนอง"] },
  { name: "โรงพยาบาลชุมพร", address: "อำเภอเมือง จังหวัดชุมพร", areas: ["ชุมพร"] },
  { name: "โรงพยาบาลปัตตานี", address: "อำเภอเมือง จังหวัดปัตตานี", areas: ["ปัตตานี"] },
  { name: "โรงพยาบาลยะลา", address: "อำเภอเมือง จังหวัดยะลา", areas: ["ยะลา", "เบตง"] },
  { name: "โรงพยาบาลนราธิวาส", address: "อำเภอเมือง จังหวัดนราธิวาส", areas: ["นราธิวาส", "ตากใบ", "สุไหงโก-ลก", "สุไหง"] },
];

const hospList = document.getElementById("hospList");
const hospNote = document.getElementById("hospNote");
document.getElementById("findHospBtn").addEventListener("click", () => {
  const addr = document.getElementById("myAddress").value.trim();
  hospList.innerHTML = "";
  if (!addr) {
    hospNote.textContent = "กรุณากรอกที่อยู่ของคุณก่อน";
    hospNote.className = "warn";
    return;
  }
  const near = hospitals.filter((h) => h.areas.some((a) => addr.includes(a)));
  if (near.length === 0) {
    hospNote.textContent = "ไม่พบโรงพยาบาลในย่านนี้ ลองพิมพ์ชื่อจังหวัด เช่น เชียงใหม่ ขอนแก่น สงขลา";
    hospNote.className = "warn";
    return;
  }
  hospNote.textContent = "พบ " + near.length + " โรงพยาบาลที่ใกล้ที่อยู่ของคุณ";
  hospNote.className = "info";
  near.forEach((h) => {
    const li = document.createElement("li");
    const mapUrl =
      "https://www.google.com/maps/dir/?api=1&origin=" +
      encodeURIComponent(addr) +
      "&destination=" +
      encodeURIComponent(h.name + " " + h.address);
    li.innerHTML =
      "<strong>" + h.name + "</strong><br><span>" + h.address +
      "</span><br><a href='" + mapUrl + "' target='_blank' rel='noopener'>เปิดเส้นทางใน Google Maps</a>";
    hospList.appendChild(li);
  });
});

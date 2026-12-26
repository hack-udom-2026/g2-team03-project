// JavaScript: สิ่งที่เกิดขึ้นตอนกด

// ระบบเปลี่ยนภาษา (ไทย/อังกฤษ ใช้ dictionary, ภาษาอื่นใช้ Google Translate)
const LANG_STORAGE_KEY = "healthcheck-lang";
const OTHER_LANGS = ["ja", "zh-CN", "ko", "ms", "my"];

const enDict = {
  // หน้าต้อนรับ
  "ค้นหาข้อมูลยา ตรวจอาการฉุกเฉิน และค้นหาโรงพยาบาลใกล้คุณได้ในที่เดียว":
    "Search medicine information, check emergency symptoms, and find hospitals near you all in one place",
  "เข้าสู่เว็บไซต์": "Enter Website",
  "⏸ ปิดอนิเมชั่น": "⏸ Pause Animation",
  "▶ เปิดอนิเมชั่น": "▶ Play Animation",
  "ตั้งค่า": "Settings",
  "ภาษา": "Language",
  "อนิเมชั่น": "Animation",
  "การแสดงผลและภาษา": "Display and Language",
  "อนิเมชั่นพื้นหลังและเอฟเฟกต์": "Background Animation and Effects",
  "ขนาดตัวอักษร": "Text Size",
  "เล็ก": "Small",
  "ปกติ": "Normal",
  "ใหญ่": "Large",
  "ข้อมูลและประวัติ": "Data and History",
  "โน้ตสุขภาพเบื้องต้น": "Basic Health Notes",
  "เช่น โรคประจำตัว แพ้ยา หรือข้อควรระวัง":
    "e.g. chronic conditions, drug allergies, or precautions",
  "โน้ตนี้บันทึกไว้ในเบราว์เซอร์ของคุณเท่านั้น":
    "This note is saved only in your browser.",
  "ล้างประวัติการใช้งาน": "Clear Usage History",
  "ยืนยันการล้างประวัติทั้งหมด?": "Clear all history?",
  "ประวัติการค้นหาและประเมินอาการจะถูกลบออกจากเมนูประวัติ":
    "Medicine searches and symptom checks will be removed from History.",
  "ยืนยัน": "Confirm",
  "ยกเลิก": "Cancel",
  "คืนค่าเริ่มต้น": "Reset to Defaults",

  // เมนูหลัก
  "💊 ค้นหายา": "💊 Search Medicine",
  "🚨 ฉุกเฉิน": "🚨 Emergency",
  "🏥 หาโรงพยาบาล": "🏥 Find Hospital",
  "💡 คำแนะนำ": "💡 Advice",

  // หน้าค้นหายา
  "พิมพ์ชื่อยา เพื่อดูสรรพคุณและวิธีใช้": "Type a medicine name to see its uses and directions",
  "พิมพ์ชื่อยา เช่น พาราเซตามอล หรือ paracetamol": "Type a medicine name, e.g. paracetamol",
  "ค้นหา": "Search",
  "ข้อมูลยาอ้างอิงจากสำนักงานคณะกรรมการอาหารและยา กระทรวงสาธารณะสุข (":
    "Medicine information is based on the Thai Food and Drug Administration, Ministry of Public Health (",
  ") เป็นข้อมูลเบื้องต้น โปรดปรึกษาเภสัชกรก่อนใช้ยา":
    "). This is general information; please consult a pharmacist before using any medicine.",

  // หน้าฉุกเฉิน
  "ติ๊กอาการที่มีอยู่ในทั้งสองกล่องได้พร้อมกัน แล้วกดประมวลผล ระบบจะประเมินระดับความฉุกเฉินเป็นสีให้ทันที ถ้ามีอาการวิกฤตแม้แต่ข้อเดียว ให้รีบขอความช่วยเหลือทันที":
    "Tick any symptoms that apply in both boxes, then press Check Now. The system will immediately assess the urgency level by color. If even one critical symptom is present, seek help immediately.",
  "ประมวลผล": "Check Now",
  "คำแนะนำตามลำดับสี": "Color Guide",
  "สีแดง — วิกฤตสูงสุด": "Red — Critical",
  "อาการเป็นอันตรายถึงชีวิต ต้องรีบพบแพทย์ทันทีหรือโทร 1669":
    "Life-threatening symptoms. See a doctor immediately or call 1669.",
  "สีชมพู — วิกฤตปานกลาง/เร่งด่วน": "Pink — Urgent",
  "อาการรุนแรง ควรรีบไปโรงพยาบาลโดยเร็วที่สุด": "Severe symptoms. Go to the hospital as soon as possible.",
  "สีเขียว — ปานกลาง/ไม่เร่งด่วน": "Green — Moderate / Non-urgent",
  "อาการทั่วไป ดูแลตัวเองเบื้องต้นหรือไปคลินิก/พบแพทย์ตามนัด":
    "General symptoms. Self-care first, or visit a clinic / see a doctor as scheduled.",
  "สีขาว — ปกติ/ไม่เป็นอันตราย": "White — Normal / Not dangerous",
  "ยังไม่พบอาการที่เสี่ยงอันตราย สังเกตอาการต่อไป":
    "No dangerous symptoms found yet. Keep observing your symptoms.",

  // อาการ (หน้าฉุกเฉิน)
  "อาการทั่วไป": "General Symptoms",
  "ไข้/ปวดหัว": "Fever / Headache",
  "มีไข้ต่ำๆ ตัวร้อน": "Low-grade fever, feeling hot",
  "ปวดหัว ปวดเมื่อยตามตัว": "Headache, body aches",
  "เวียนศีรษะ หน้ามืดเล็กน้อย (ไม่หมดสติ)": "Dizziness, slight lightheadedness (not fainting)",
  "ทางเดินหายใจทั่วไป": "Common Respiratory Symptoms",
  "คัดจมูก น้ำมูกไหล เจ็บคอ ไอ": "Stuffy nose, runny nose, sore throat, cough",
  "ระบบทางเดินอาหาร": "Digestive System",
  "ท้องเสีย ปวดท้องเล็กน้อย": "Diarrhea, mild abdominal pain",
  "คลื่นไส้ อาเจียนเล็กน้อย": "Nausea, mild vomiting",
  "แสบท้อง ท้องอืด กรดไหลย้อน": "Stomach burning, bloating, acid reflux",
  "ผิวหนัง/กล้ามเนื้อ": "Skin / Muscles",
  "ผื่นคันเล็กน้อย แมลงสัตว์กัดต่อย": "Mild rash or itching, insect bites",
  "ปวดหลัง ปวดข้อ กล้ามเนื้อเคล็ด": "Back pain, joint pain, muscle strain",
  "อาการวิกฤต": "Critical Symptoms",
  "หัวใจและทางเดินหายใจ": "Heart and Breathing",
  "เจ็บแน่นหน้าอกรุนแรง ร้าวไปแขน กราม หรือหลัง":
    "Severe chest pain or tightness spreading to the arm, jaw, or back",
  "หายใจลำบาก หอบเหนื่อยมาก หรือริมฝีปาก/ปลายมือปลายเท้าเขียว":
    "Difficulty breathing, severe shortness of breath, or bluish lips/fingertips/toes",
  "สมองและระบบประสาท": "Brain and Nervous System",
  "หมดสติ ไม่รู้สึกตัว หรือเรียกไม่ตื่น": "Unconscious, unresponsive, or cannot be woken",
  "ชักกระตุก": "Convulsions / seizures",
  "พูดไม่ชัด ปากเบี้ยว อ่อนแรงครึ่งตัว": "Slurred speech, facial droop, weakness on one side",
  "ไข้สูงมากร่วมกับซึม สับสน หรือคอแข็ง": "Very high fever with drowsiness, confusion, or stiff neck",
  "อาการแพ้และพิษ": "Allergy and Poisoning",
  "แพ้อย่างรุนแรง หน้าบวม ปากบวม ผื่นลมพิษขึ้นเร็ว หายใจมีเสียงหวีด":
    "Severe allergic reaction: swollen face or lips, fast-spreading hives, wheezing",
  "ได้รับสารพิษ สารเคมี หรือกินยาเกินขนาด": "Poisoning, chemical exposure, or drug overdose",
  "อุบัติเหตุและบาดเจ็บ": "Accidents and Injuries",
  "บาดเจ็บสาหัส หรือสงสัยกระดูกหักผิดรูป": "Serious injury or suspected deformed fracture",
  "ถูกไฟไหม้ น้ำร้อนลวกเป็นบริเวณกว้าง หรือถูกไฟฟ้าช็อต": "Large burns or scalds, or electric shock",
  "ท้องและการตั้งครรภ์": "Abdominal and Pregnancy",
  "ปวดท้องรุนแรงมาก กดเจ็บ ท้องแข็ง": "Severe abdominal pain, tenderness when pressed, hard abdomen",
  "ตกเลือด หรือมีปัญหาฉุกเฉินในการตั้งครรภ์": "Bleeding or an emergency during pregnancy",

  // หน้าโรงพยาบาล
  "🏥 โรงพยาบาลใกล้ฉัน": "🏥 Hospitals Near Me",
  "พิมพ์ชื่อจังหวัดหรืออำเภอ (รองรับทั้งภาษาไทยและอังกฤษ เช่น ยะลา, เบตง, Yala) ระบบจะค้นหาโรงพยาบาลทั้งหมดในพื้นที่จาก OpenStreetMap หรือกดใช้ตำแหน่งปัจจุบันเพื่อหาโรงพยาบาลที่ใกล้คุณที่สุด":
    "Type a province or district name (supports Thai and English, e.g. Yala, Betong). The system will find all hospitals in the area from OpenStreetMap, or press Use My Current Location to find the nearest hospitals.",
  "เช่น ยะลา, เบตง, Yala, Betong": "e.g. Yala, Betong",
  "ค้นหาโรงพยาบาลในพื้นที่": "Search Hospitals in Area",
  "ใช้ตำแหน่งปัจจุบันของฉัน": "Use My Current Location",
  "ข้อมูลโรงพยาบาลจาก OpenStreetMap ผ่าน Nominatim และ Overpass API (":
    "Hospital data from OpenStreetMap via Nominatim and Overpass API (",
  "โทรฉุกเฉินทั่วประเทศ": "National Emergency Hotline",

  // หน้าคำแนะนำยา
  "💡 คำแนะนำการใช้ยา": "💡 Medicine Advice",
  "คำแนะนำการใช้ยาอย่างปลอดภัยตามกระทรวงสาธารณะสุข":
    "Safe medicine use advice from the Ministry of Public Health",
  "สิ่งที่ห้ามกินร่วมกับยา": "Things Not to Take with Medicine",
  "การเก็บรักษายา": "Storing Medicine",
  "วิธีสังเกตยาเสื่อมสภาพ": "How to Spot Spoiled Medicine",
  "ข้อควรจำเวลากินยา": "Medicine Timing Tips",
  "ห้ามเด็ดขาด": "Strictly Avoid",
  "ควรเว้นระยะห่าง": "Space Apart",
  "ควรระวัง": "Use Caution",
  "ควรปฏิบัติ": "Do",
  "พาราเซตามอล + เครื่องดื่มแอลกอฮอล์": "Paracetamol + Alcoholic Drinks",
  "เสี่ยงตับอักเสบและตับพิการ โดยเฉพาะคนที่ดื่มสุราเป็นประจำ":
    "Risk of hepatitis and liver damage, especially in regular drinkers.",
  "ยาแก้แพ้ ยาแก้หวัด ยานอนหลับ + เครื่องดื่มแอลกอฮอล์":
    "Antihistamines, Cold Medicine, Sleeping Pills + Alcoholic Drinks",
  "ง่วงซึมหนักขึ้น ความดันต่ำ เสี่ยงอุบัติเหตุ ห้ามดื่มพร้อมกันเด็ดขาด":
    "Causes heavy drowsiness, low blood pressure, and accident risk. Never take them with alcohol.",
  "ยาปฏิชีวนะกลุ่มเตตราซัยคลิน ซิโพรฟลอกซาซิน + นม นมบำรุง ยาแคลเซียม ยาเหล็ก":
    "Tetracycline / Ciprofloxacin Antibiotics + Milk, Formula, Calcium or Iron Supplements",
  "แคลเซียมและเหล็กจับตัวกับยา ทำให้ร่างกายดูดซึมยาได้น้อยลง ควรเว้นห่างกันอย่างน้อย 2 ชั่วโมง":
    "Calcium and iron bind with the medicine and reduce absorption. Separate them by at least 2 hours.",
  "ยาละลายลิ่มเลือด (วาร์ฟาริน) + ผักใบเขียวเข้ม สมุนไพร ไม้กายใบ โสม":
    "Blood Thinners (Warfarin) + Dark Leafy Greens, Herbs, Ginkgo, Ginseng",
  "ฤทธิ์ยาเปลี่ยนไป เสี่ยงเลือดออกผิดปกติหรือลิ่มเลือดอุดตัน":
    "The medicine's effect changes, risking unusual bleeding or blood clots.",
  "ยาลดความดันบางชนิด + น้ำส้มโอ (เกรปฟรุต)": "Some Blood Pressure Medicines + Grapefruit Juice",
  "ระดับยาในเลือดสูงขึ้นผิดปกติ ความดันต่ำเกินไป เวียนหัวเป็นลมได้":
    "Medicine levels in the blood can rise abnormally, causing very low blood pressure, dizziness, or fainting.",
  "ยาแก้ปวดกลุ่มแอสไพริน ไอบูโพรเฟน": "Aspirin and Ibuprofen Painkillers",
  "ต้องกินหลังอาหารทันที และไม่ควรกินคู่กันเอง เพราะเสี่ยงเลือดออกในกระเพาะอาหาร":
    "Take immediately after food and do not take them together, as they can cause stomach bleeding.",
  "เก็บในที่แห้ง เย็น พ้นแสงแดดและความร้อน": "Store in a dry, cool place away from sunlight and heat",
  "อย่าเก็บยาไว้ในรถยนต์ ความร้อนทำให้ยาเสียคุณภาพ":
    "Do not keep medicine in a car; heat can damage it.",
  "ห้ามเก็บยาในห้องน้ำ": "Do Not Store Medicine in the Bathroom",
  "ความชื้นสูงทำให้ยาเสื่อมคุณภาพเร็วขึ้น": "High humidity makes medicine spoil faster.",
  "ห้ามแช่ยาในตู้เย็น เว้นแต่ฉลากระบุ": "Do Not Refrigerate Unless the Label Says So",
  "เช่น อินซูลิน หรือยาหยอดตาบางชนิดที่เปิดใช้แล้ว":
    "For example, insulin or some opened eye drops.",
  "เก็บในกล่องเดิมพร้อมฉลาก": "Keep in the Original Box with the Label",
  "ห้ามเปลี่ยนยาไปใส่ขวดอื่น เพราะอาจจำผิดและกินผิด":
    "Do not move medicine to another container, as you may confuse it and take the wrong one.",
  "เก็บให้พ้นมือเด็ก และปิดฝาให้แน่นทุกครั้ง":
    "Keep out of Reach of Children and Close Tightly",
  "เด็กอาจหยิบยาไปกินเล่นเพราะคิดว่าเป็นลูกอม":
    "Children may mistake medicine for candy and eat it.",
  "ยาที่เปลี่ยนสี มีกลิ่นแปลก หรือเม็ดแตกบุบ":
    "Medicine That Changed Color, Smells Odd, or Is Cracked",
  "ให้หยุดใช้ทันที ไม่ควรกินยาที่สภาพเปลี่ยนไปจากเดิม":
    "Stop using it immediately. Do not take medicine that looks different from before.",
  "ตรวจวันหมดอายุก่อนกินทุกครั้ง": "Check the Expiry Date Before Every Dose",
  "ดูวันหมดอายุบนฉลากก่อนกินทุกครั้ง ยาหมดอายุแล้วต้องหยุดใช้":
    "Check the expiry date on the label before taking it. Stop using expired medicine.",
  "ยาหมดอายุ ห้ามทิ้งลงถังขยะหรือเทลงท่อน้ำ":
    "Do Not Throw Expired Medicine in the Trash or Drain",
  "นำไปทิ้งที่ร้านขายยาหรือโรงพยาบาลที่มีจุดรับคืนยา":
    "Take it to a pharmacy or hospital with a medicine return point.",
  "กินยาตรงเวลา": "Take Medicine on Time",
  "\"ก่อนอาหาร\" คือ 15-30 นาทีก่อนมื้ออาหาร, \"หลังอาหาร\" คือ ทันทีถึง 15 นาทีหลังมื้อ, \"พร้อมอาหาร\" คือ ระหว่างมื้ออาหาร":
    "\"Before meals\" means 15–30 minutes before eating; \"after meals\" means immediately to 15 minutes after eating; \"with meals\" means during a meal.",
  "กินยาด้วยน้ำเปล่า 1 แก้ว": "Take Medicine with a Glass of Water",
  "ห้ามใช้นม ชา กาแฟ หรือน้ำอัดลม เพราะอาจเปลี่ยนฤทธิ์ยา":
    "Do not use milk, tea, coffee, or soda, as they can change how the medicine works.",
  "กินยาให้ครบตามแพทย์สั่ง": "Finish the Full Course as Prescribed",
  "โดยเฉพาะยาปฏิชีวนะ แม้อาการดีขึ้นก็ห้ามหยุดเอง เพราะเชื้ออาจดื้อยา":
    "Especially antibiotics: do not stop on your own even if you feel better, because the infection may become resistant.",
  "ถ้าลืมกินยา": "If You Forget a Dose",
  "กินทันทีที่นึกได้ แต่ถ้าใกล้มื้อถัดไปแล้วให้ข้ามมื้อที่ลืม ห้ามกินเพิ่มเป็น 2 เท่า":
    "Take it as soon as you remember, but if it is almost time for the next dose, skip the missed dose. Never double the dose.",
  "ห้ามใช้ยาของคนอื่น หรือแบ่งยาให้กัน":
    "Do Not Use Someone Else's Medicine or Share Yours",
  "แม้อาการจะคล้ายกัน แต่โรคอาจไม่เหมือนกัน":
    "Even if symptoms seem similar, the conditions may be different.",
  "ซื้อยากินเองได้ไม่เกิน 5-7 วัน": "Over-the-Counter Self-Treatment for No More Than 5–7 Days",
  "ถ้าอาการไม่ดีขึ้น ให้หยุดและไปพบแพทย์": "If symptoms do not improve, stop and see a doctor.",
  "ถ้ากินยาแล้วมีผื่นขึ้นชุดใหญ่ หน้าบวม หอบ หายใจลำบาก ให้หยุดยาและไปโรงพยาบาลทันที หรือโทร 1669":
    "If you get a widespread rash, facial swelling, wheezing, or difficulty breathing after taking medicine, stop the medicine and go to the hospital immediately, or call 1669.",
  "คำแนะนำนี้อ้างอิงแนวปฏิบัติของสำนักงานคณะกรรมการอาหารและยา กระทรวงสาธารณะสุข (":
    "This advice follows guidelines from the Thai Food and Drug Administration, Ministry of Public Health (",
  ") ก่อนใช้ยาทุกชนิดโปรดปรึกษาแพทย์หรือเภสัชกร":
    "). Please consult a doctor or pharmacist before using any medicine.",

  // ประวัติการค้นหา
  "ประวัติการค้นหา": "Search History",
  "บันทึกการใช้งานรอบนี้ไว้ดูย้อนหลัง ข้อมูลนี้จะหายไปเมื่อคุณออกจากเว็บไซต์เพื่อความปลอดภัย":
    "Usage from this session is saved for review and will disappear when you leave the website for your safety.",
  "ล้างประวัติ": "Clear History",
  "ยังไม่มีประวัติ ลองใช้ระบบตรวจยา ตรวจอาการ หรือหาโรงพยาบาลดู":
    "No history yet. Try checking medicine, symptoms, or hospitals.",
  "ยา": "Medicine",
  "อาการ": "Symptoms",
  "โรงพยาบาล": "Hospital",
  " น.": "",

  // ข้อความจาก JavaScript
  "พิมพ์ชื่อยาก่อนกดค้นหา": "Please type a medicine name before searching",
  "กำลังโหลดข้อมูลยา ลองกดค้นหาใหม่อีกครั้ง":
    "Medicine data is still loading. Please press Search again.",
  "ไม่พบข้อมูลยานี้": "No information found for this medicine",
  "สรรพคุณ: ": "Uses: ",
  "วิธีใช้: ": "How to use: ",
  "ค้นชื่อยา พบ ": "Medicine search: found ",
  "ค้นชื่อยา ": "Medicine search: ",
  " ไม่พบข้อมูล": " not found",
  "ยังไม่พบอาการที่เสี่ยงอันตราย": "No dangerous symptoms found yet",
  "สังเกตอาการต่อไป ถ้าต้องการประเมิน โปรดติ๊กอาการด้านบนอย่างน้อย 1 ข้อแล้วกดประมวลผล":
    "Keep observing your symptoms. To evaluate, please tick at least 1 symptom above and press Check Now.",
  "วิกฤตสูงสุด — อาการอันตรายถึงชีวิต": "Critical — Life-threatening symptoms",
  "โทร 1669 หรือรีบไปห้องฉุกเฉินทันที (อาการ: {0})":
    "Call 1669 or go to the emergency room immediately (Symptoms: {0})",
  "โทร 1669 ทันที": "Call 1669 Now",
  "หาโรงพยาบาลใกล้ฉัน": "Find Hospitals Near Me",
  "เร่งด่วน — อาการรุนแรง": "Urgent — Severe symptoms",
  "ควรรีบไปโรงพยาบาลโดยเร็วที่สุด (อาการ: {0})":
    "Go to the hospital as soon as possible (Symptoms: {0})",
  "โทร 1669": "Call 1669",
  "ปานกลาง — ยังไม่ถึงขั้นฉุกเฉิน": "Moderate — Not an emergency",
  "พักผ่อน ดื่มน้ำ และสังเกตอาการ ถ้าไม่ดีขึ้นใน 2-3 วันหรืออาการรุนแรงขึ้น ให้ไปพบแพทย์ที่คลินิกหรือโรงพยาบาลใกล้บ้าน (อาการ: {0})":
    "Rest, drink water, and watch your symptoms. If you do not improve within 2–3 days or symptoms get worse, see a doctor at a clinic or nearby hospital (Symptoms: {0})",
  "ดูคำแนะนำใช้ยา": "View Medicine Advice",
  "ตรวจอาการ: {0} → {1}": "Symptom check: {0} → {1}",
  "กรุณาพิมพ์ชื่อจังหวัดหรืออำเภอก่อน เช่น ยะลา, เบตง, Yala":
    "Please type a province or district name first, e.g. Yala, Betong",
  "กำลังค้นหาพื้นที่ {0} ...": "Searching area {0} ...",
  "พบพื้นที่ {0} กำลังค้นหาโรงพยาบาลในพื้นที่ ...":
    "Found {0}. Searching for hospitals in this area ...",
  "ไม่พบข้อมูลโรงพยาบาลใน{0} จาก OpenStreetMap":
    "No hospital data found in {0} on OpenStreetMap",
  "พบ {0} โรงพยาบาลใน{1} (เรียงจากใกล้จุดกึ่งกลางพื้นที่ออกไป)":
    "Found {0} hospitals in {1} (sorted from the center of the area)",
  "กำลังค้นหาโรงพยาบาลรอบ {0} ในรัศมี 20 กม. ...":
    "Searching for hospitals around {0} within 20 km ...",
  "ไม่พบในรัศมี 20 กม. กำลังขยายค้นหาเป็น 30 กม. ...":
    "None found within 20 km. Expanding search to 30 km ...",
  "ไม่พบโรงพยาบาลใกล้ {0} ลองพิมพ์ชื่อจังหวัดหรืออำเภออื่น":
    "No hospitals found near {0}. Try another province or district.",
  "พบ {0} โรงพยาบาลในรัศมี {1} กม. รอบ {2} (เรียงจากใกล้ไปไกล)":
    "Found {0} hospitals within {1} km around {2} (sorted from nearest to farthest)",
  "ไม่พบพื้นที่ชื่อนี้ในประเทศไทย ลองพิมพ์ชื่อจังหวัดหรืออำเภออีกครั้ง เช่น ยะลา, เบตง, Yala":
    "Area not found in Thailand. Try typing a province or district again, e.g. Yala, Betong",
  "เชื่อมต่อ OpenStreetMap ไม่สำเร็จ ลองกดค้นหาใหม่อีกครั้ง":
    "Could not connect to OpenStreetMap. Please press Search again.",
  "หาโรงพยาบาลที่ {0} พบ {1} แห่ง": "Hospital search at {0}: found {1} places",
  "กำลังขออนุญาตและระบุตำแหน่งของคุณ ...":
    "Requesting permission and finding your location ...",
  "ระบุตำแหน่งได้แล้ว กำลังค้นหาโรงพยาบาลในรัศมี 10 กม. ...":
    "Location found. Searching for hospitals within 10 km ...",
  "ไม่พบในรัศมี 10 กม. กำลังขยายค้นหาเป็น 30 กม. ...":
    "None found within 10 km. Expanding search to 30 km ...",
  "ไม่พบโรงพยาบาลใกล้ตำแหน่งของคุณ ลองพิมพ์ชื่อจังหวัดหรืออำเภอแทน":
    "No hospitals found near your location. Try typing a province or district instead.",
  "พบ {0} โรงพยาบาลในรัศมี {1} กม. จากตำแหน่งของคุณ (เรียงจากใกล้ไปไกล)":
    "Found {0} hospitals within {1} km of your location (sorted from nearest to farthest)",
  "เชื่อมต่อ OpenStreetMap ไม่สำเร็จ ลองกดใหม่อีกครั้ง":
    "Could not connect to OpenStreetMap. Please try again.",
  "ใช้ตำแหน่งปัจจุบัน พบ {0} โรงพยาบาลใกล้คุณ":
    "Current location: found {0} hospitals near you",
  "ไม่ได้รับอนุญาตให้ใช้ตำแหน่งของคุณ กรุณากดอนุญาตในเบราว์เซอร์ หรือพิมพ์ชื่อจังหวัด/อำเภอแทน":
    "Location permission denied. Please allow it in your browser or type a province/district instead.",
  "หาตำแหน่งของคุณไม่สำเร็จ ลองอีกครั้ง หรือพิมพ์ชื่อจังหวัด/อำเภอแทน":
    "Could not find your location. Try again or type a province/district instead.",
  "เบราว์เซอร์นี้ไม่รองรับการใช้ตำแหน่ง กรุณาพิมพ์ชื่อจังหวัดหรืออำเภอแทน":
    "This browser does not support location. Please type a province or district instead.",
  "ห่างจากคุณประมาณ {0} กม.": "About {0} km from you",
  "ไม่มีข้อมูลที่อยู่": "No address information",
  "เปิดเส้นทางใน Google Maps": "Open route in Google Maps",
};

let uiLang = "th";
let currentLang = "th";

function t(th, ...args) {
  let s = currentLang === "en" && Object.prototype.hasOwnProperty.call(enDict, th) ? enDict[th] : th;
  return s.replace(/\{(\d+)\}/g, (m, i) => (args[i] !== undefined ? args[i] : m));
}

const textNodes = [];
const placeholderEls = [];
const originalTexts = new WeakMap();
const originalPlaceholders = new WeakMap();

function initStaticI18n() {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    const parent = node.parentElement;
    if (!parent) continue;
    if (/^(SCRIPT|STYLE|NOSCRIPT)$/.test(parent.tagName)) continue;
    if (parent.closest(".notranslate")) continue;
    originalTexts.set(node, node.nodeValue);
    textNodes.push(node);
  }
  document.querySelectorAll("input[placeholder], textarea[placeholder]").forEach((el) => {
    originalPlaceholders.set(el, el.getAttribute("placeholder"));
    placeholderEls.push(el);
  });
}

function applyStaticLanguage(lang) {
  currentLang = lang === "en" ? "en" : "th";
  textNodes.forEach((node) => {
    const orig = originalTexts.get(node);
    if (orig === undefined) return;
    const core = orig.trim();
    if (!core) {
      node.nodeValue = orig;
      return;
    }
    const start = orig.indexOf(core);
    const lead = orig.slice(0, start);
    const trail = orig.slice(start + core.length);
    node.nodeValue = lead + t(core) + trail;
  });
  placeholderEls.forEach((el) => {
    const orig = originalPlaceholders.get(el);
    if (orig === undefined) return;
    el.setAttribute("placeholder", t(orig));
  });
}

function setGoogleLang(code) {
  document.cookie = "googtrans=/th/" + code + "; path=/";
}

function clearGoogleLang() {
  document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
  document.cookie =
    "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=" + location.hostname;
}

function loadGoogleTranslate() {
  if (document.getElementById("googleTranslateScript")) return;
  window.googleTranslateElementInit = function () {
    new window.google.translate.TranslateElement(
      {
        pageLanguage: "th",
        includedLanguages: "en,ja,zh-CN,ko,ms,my",
        autoDisplay: false,
      },
      "google_translate_element"
    );
  };
  const script = document.createElement("script");
  script.id = "googleTranslateScript";
  script.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
  document.body.appendChild(script);
}

function initLanguage() {
  const saved = localStorage.getItem(LANG_STORAGE_KEY) || "th";
  const langSelect = document.getElementById("langSelect");
  langSelect.value = saved;
  initStaticI18n();
  if (saved === "th" || saved === "en") {
    clearGoogleLang();
    uiLang = saved;
    applyStaticLanguage(saved);
  } else {
    uiLang = saved;
    setGoogleLang(saved);
    loadGoogleTranslate();
  }
  langSelect.addEventListener("change", () => {
    const lang = langSelect.value;
    localStorage.setItem(LANG_STORAGE_KEY, lang);
    const googleActive = OTHER_LANGS.includes(uiLang);
    if (lang === "th" || lang === "en") {
      clearGoogleLang();
      if (googleActive) {
        location.reload();
        return;
      }
      uiLang = lang;
      applyStaticLanguage(lang);
    } else {
      setGoogleLang(lang);
      location.reload();
    }
  });
}

// หน้าต้อนรับก่อนเข้าสู่เว็บไซต์
document.getElementById("enterBtn").addEventListener("click", () => {
  const welcome = document.getElementById("welcome");
  welcome.classList.add("leave");
  document.body.classList.add("entered");
  setTimeout(() => welcome.classList.add("hidden"), 500);
});

// ตั้งค่า: อนิเมชั่น ขนาดตัวอักษร โน้ตสุขภาพ ประวัติ
const ANIM_STORAGE_KEY = "healthcheck-anim";
const FONT_STORAGE_KEY = "healthcheck-font";
const NOTE_STORAGE_KEY = "healthcheck-note";

const animToggle = document.getElementById("animToggle");
const fontSizeRange = document.getElementById("fontSizeRange");
const healthNote = document.getElementById("healthNote");
const FONT_ORDER = ["small", "normal", "large"];

function applyAnimPref(on) {
  document.body.classList.toggle("no-anim", !on);
  animToggle.checked = on;
}

function applyFontPref(size) {
  const key = FONT_ORDER.includes(size) ? size : "normal";
  document.body.dataset.fontSize = key;
  const idx = FONT_ORDER.indexOf(key);
  fontSizeRange.value = String(idx);
  fontSizeRange.style.setProperty("--fill", idx * 50 + "%");
  document.querySelectorAll(".fontSliderLabels span, .fontSliderPercents span").forEach((el) => {
    el.classList.toggle("active", el.dataset.size === key);
  });
}

animToggle.addEventListener("change", () => {
  applyAnimPref(animToggle.checked);
  localStorage.setItem(ANIM_STORAGE_KEY, animToggle.checked ? "on" : "off");
});

fontSizeRange.addEventListener("input", () => {
  const size = FONT_ORDER[Number(fontSizeRange.value)];
  applyFontPref(size);
  localStorage.setItem(FONT_STORAGE_KEY, size);
});

healthNote.addEventListener("input", () => {
  localStorage.setItem(NOTE_STORAGE_KEY, healthNote.value);
});

function initSettings() {
  applyAnimPref(localStorage.getItem(ANIM_STORAGE_KEY) !== "off");
  applyFontPref(localStorage.getItem(FONT_STORAGE_KEY) || "normal");
  healthNote.value = localStorage.getItem(NOTE_STORAGE_KEY) || "";
}

// หน้าตั้งค่า
const settingsBtn = document.getElementById("settingsBtn");
const settingsModal = document.getElementById("settingsModal");
const settingsOverlay = document.getElementById("settingsOverlay");
const clearConfirm = document.getElementById("clearConfirm");

function setSettingsOpen(open) {
  settingsModal.classList.toggle("open", open);
  settingsOverlay.classList.toggle("open", open);
  if (!open) clearConfirm.classList.remove("open");
}

settingsBtn.addEventListener("click", () => setSettingsOpen(true));
document.getElementById("settingsCloseBtn").addEventListener("click", () => setSettingsOpen(false));
settingsOverlay.addEventListener("click", () => setSettingsOpen(false));

document.getElementById("clearHistorySettingsBtn").addEventListener("click", () => {
  clearConfirm.classList.toggle("open");
});
document.getElementById("cancelClearBtn").addEventListener("click", () => {
  clearConfirm.classList.remove("open");
});
document.getElementById("confirmClearBtn").addEventListener("click", () => {
  historyData.length = 0;
  renderHistory();
  clearConfirm.classList.remove("open");
});

document.getElementById("resetSettingsBtn").addEventListener("click", () => {
  localStorage.removeItem(ANIM_STORAGE_KEY);
  localStorage.removeItem(FONT_STORAGE_KEY);
  localStorage.removeItem(NOTE_STORAGE_KEY);
  applyAnimPref(true);
  applyFontPref("normal");
  healthNote.value = "";
  clearGoogleLang();
  const langSelect = document.getElementById("langSelect");
  if (uiLang !== "th") {
    localStorage.setItem(LANG_STORAGE_KEY, "th");
    location.reload();
    return;
  }
  langSelect.value = "th";
  applyStaticLanguage("th");
});

// สลับแท็บ
const tabs = document.querySelectorAll(".tab");
const pages = document.querySelectorAll(".page");

function openTab(name) {
  tabs.forEach((t) => t.classList.toggle("active", t.dataset.tab === name));
  pages.forEach((p) => p.classList.toggle("active", p.id === name));
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => openTab(tab.dataset.tab));
});

// แท็บย่อยในหน้าคำแนะนำใช้ยา
const subtabs = document.querySelectorAll(".subtab");
const adviceGroups = document.querySelectorAll(".adviceGroup");
subtabs.forEach((st) => {
  st.addEventListener("click", () => {
    subtabs.forEach((s) => s.classList.remove("active"));
    adviceGroups.forEach((g) => g.classList.remove("active"));
    st.classList.add("active");
    document.getElementById("sub-" + st.dataset.sub).classList.add("active");
  });
});

// ระบบตรวจสอบยา (ดึงข้อมูลยาจาก API)
let medicines = [];

const medColorMap = {
  ขาว: ["#ffffff", "#cbd5e1"],
  แดง: ["#ef4444", "#b91c1c"],
  ฟ้า: ["#38bdf8", "#0284c7"],
  ดำ: ["#334155", "#0f172a"],
  ใส: ["#dbeafe", "#93c5fd"],
  ม่วง: ["#8b5cf6", "#6d28d9"],
  น้ำตาล: ["#b45309", "#78350f"],
  ส้ม: ["#fb923c", "#ea580c"],
  ชมพู: ["#f472b6", "#db2777"],
  เหลือง: ["#facc15", "#ca8a04"],
  เขียว: ["#22c55e", "#15803d"],
};

function medSvg(med) {
  const colors = medColorMap[med.color] || ["#ffffff", "#cbd5e1"];
  const fill = colors[0];
  const stroke = colors[1];
  const name = med.name;
  let art = "";

  if (name.includes("พลาสเตอร์")) {
    art =
      '<rect x="24" y="46" width="112" height="68" rx="22" fill="#f1d6bd" stroke="#d9b99b" stroke-width="3"/>' +
      '<rect x="52" y="56" width="56" height="48" rx="12" fill="#ffffff" opacity="0.9" stroke="#e2c7ae" stroke-width="2"/>' +
      '<circle cx="64" cy="70" r="2.5" fill="#e2c7ae"/><circle cx="80" cy="70" r="2.5" fill="#e2c7ae"/>' +
      '<circle cx="96" cy="70" r="2.5" fill="#e2c7ae"/><circle cx="64" cy="90" r="2.5" fill="#e2c7ae"/>' +
      '<circle cx="80" cy="90" r="2.5" fill="#e2c7ae"/><circle cx="96" cy="90" r="2.5" fill="#e2c7ae"/>';
  } else if (name.includes("ยาดม")) {
    art =
      '<rect x="56" y="18" width="48" height="24" rx="8" fill="#94a3b8"/>' +
      '<rect x="48" y="42" width="64" height="96" rx="20" fill="#ffffff" stroke="#cbd5e1" stroke-width="3"/>' +
      '<rect x="48" y="68" width="64" height="38" fill="' + fill + '" opacity="0.8"/>' +
      '<rect x="56" y="52" width="20" height="8" rx="4" fill="#e2e8f0"/>';
  } else if (name.includes("ผง") || name.includes("เกลือแร่")) {
    art =
      '<rect x="38" y="30" width="84" height="102" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="3"/>' +
      '<rect x="38" y="30" width="84" height="16" rx="8" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>' +
      '<rect x="50" y="62" width="60" height="46" rx="10" fill="#f1f5f9" stroke="#e2e8f0" stroke-width="2"/>' +
      '<path d="M62 78 h36 M62 90 h24" stroke="' + stroke + '" stroke-width="4" stroke-linecap="round"/>';
  } else if (/ทา|ขี้ผึ้ง|คาลาไมน์|โพวิโดน|เจนเชี่ยน|หิด|กลาก/.test(name)) {
    art =
      '<rect x="62" y="16" width="36" height="22" rx="6" fill="#94a3b8"/>' +
      '<path d="M58 42 h44 l10 90 q-32 10 -64 0 z" fill="#ffffff" stroke="#cbd5e1" stroke-width="3"/>' +
      '<rect x="57" y="58" width="46" height="24" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>' +
      '<path d="M72 98 h16 M80 90 v16" stroke="' + stroke + '" stroke-width="3" stroke-linecap="round"/>';
  } else if (/แคปซูล|เหน็บ/.test(name)) {
    art =
      '<rect x="28" y="32" width="104" height="96" rx="18" fill="#e8f5ee" stroke="#bfe0cd" stroke-width="3"/>' +
      '<g transform="rotate(-28 80 80)">' +
      '<rect x="36" y="59" width="88" height="42" rx="21" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"/>' +
      '<path d="M80 59 h23 a21 21 0 0 1 0 42 h-23 z" fill="' + stroke + '" opacity="0.55"/>' +
      '<rect x="54" y="66" width="26" height="7" rx="3.5" fill="#ffffff" opacity="0.55"/></g>';
  } else if (name.includes("ยาอม")) {
    art =
      '<rect x="28" y="32" width="104" height="96" rx="18" fill="#e8f5ee" stroke="#bfe0cd" stroke-width="3"/>' +
      '<circle cx="80" cy="80" r="36" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"/>' +
      '<circle cx="80" cy="80" r="24" fill="none" stroke="' + stroke + '" stroke-width="2" opacity="0.55"/>' +
      '<circle cx="68" cy="67" r="6" fill="#ffffff" opacity="0.7"/>';
  } else if (/ยาเม็ด|ชนิดเม็ด/.test(name)) {
    art =
      '<rect x="28" y="32" width="104" height="96" rx="18" fill="#e8f5ee" stroke="#bfe0cd" stroke-width="3"/>' +
      '<circle cx="80" cy="80" r="35" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"/>' +
      '<line x1="80" y1="58" x2="80" y2="102" stroke="' + stroke + '" stroke-width="3" opacity="0.65"/>' +
      '<circle cx="69" cy="68" r="7" fill="#ffffff" opacity="0.6"/>';
  } else if (/ยาน้ำ|น้ำยา|น้ำเกลือ|แอลกอฮอล์|น้ำมัน|ทิงเจอร์|น้ำดำ|ธาตุน้ำแดง|ล้างตา|ตา/.test(name)) {
    art =
      '<rect x="58" y="18" width="44" height="20" rx="6" fill="#94a3b8"/>' +
      '<rect x="50" y="38" width="60" height="98" rx="16" fill="#ffffff" stroke="#cbd5e1" stroke-width="3"/>' +
      '<rect x="56" y="62" width="48" height="54" rx="10" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>' +
      '<rect x="56" y="62" width="48" height="16" rx="8" fill="#ffffff" opacity="0.85"/>' +
      '<path d="M64 98 h32" stroke="' + stroke + '" stroke-width="3" stroke-linecap="round" opacity="0.6"/>';
  } else {
    art =
      '<rect x="28" y="32" width="104" height="96" rx="18" fill="#e8f5ee" stroke="#bfe0cd" stroke-width="3"/>' +
      '<circle cx="80" cy="80" r="35" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"/>' +
      '<circle cx="69" cy="68" r="7" fill="#ffffff" opacity="0.6"/>';
  }

  return (
    '<svg viewBox="0 0 160 160" role="img" aria-label="ภาพประกอบ' + med.name + '">' + art + "</svg>"
  );
}

fetch("/api/medicines")
  .then((res) => res.json())
  .then((data) => (medicines = data));

const medNameResult = document.getElementById("medNameResult");
document.getElementById("medSearchBtn").addEventListener("click", () => {
  const word = document.getElementById("medName").value.trim().toLowerCase();
  if (!word) {
    medNameResult.textContent = t("พิมพ์ชื่อยาก่อนกดค้นหา");
    return;
  }
  if (medicines.length === 0) {
    medNameResult.textContent = t("กำลังโหลดข้อมูลยา ลองกดค้นหาใหม่อีกครั้ง");
    return;
  }
  const med = medicines.find((m) => {
    const n = m.name.toLowerCase();
    const en = (m.name_en || "").toLowerCase();
    return n.includes(word) || word.includes(n) || (en && (en.includes(word) || word.includes(en)));
  });
  medNameResult.innerHTML = med
    ? '<div class="medResult"><div class="medPic">' + medSvg(med) + '</div><div class="medInfo"><strong>' +
      med.name + "</strong>" + (med.name_en ? '<span class="medEn">' + med.name_en + "</span>" : "") +
      "<p>" + t("สรรพคุณ: ") + med.use + "</p><p>" + t("วิธีใช้: ") + med.how + "</p></div></div>"
    : t("ไม่พบข้อมูลยานี้");
  addHistory(
    "med",
    med ? t("ค้นชื่อยา พบ ") + med.name : t("ค้นชื่อยา ") + word + t(" ไม่พบข้อมูล")
  );
});

document.getElementById("medName").addEventListener("keydown", (e) => {
  if (e.key === "Enter") document.getElementById("medSearchBtn").click();
});

// ระบบตรวจสอบอาการ (แสดงทุกอาการในหน้าเดียว แยกโซนฉุกเฉิน/ทั่วไป)
const symptomZones = [
  {
    title: "อาการทั่วไป",
    critical: false,
    groups: [
      {
        name: "ไข้/ปวดหัว",
        items: ["มีไข้ต่ำๆ ตัวร้อน", "ปวดหัว ปวดเมื่อยตามตัว", "เวียนศีรษะ หน้ามืดเล็กน้อย (ไม่หมดสติ)"],
      },
      {
        name: "ทางเดินหายใจทั่วไป",
        items: ["คัดจมูก น้ำมูกไหล เจ็บคอ ไอ"],
      },
      {
        name: "ระบบทางเดินอาหาร",
        items: ["ท้องเสีย ปวดท้องเล็กน้อย", "คลื่นไส้ อาเจียนเล็กน้อย", "แสบท้อง ท้องอืด กรดไหลย้อน"],
      },
      {
        name: "ผิวหนัง/กล้ามเนื้อ",
        items: ["ผื่นคันเล็กน้อย แมลงสัตว์กัดต่อย", "ปวดหลัง ปวดข้อ กล้ามเนื้อเคล็ด"],
      },
    ],
  },
  {
    title: "อาการวิกฤต",
    critical: true,
    groups: [
      {
        name: "หัวใจและทางเดินหายใจ",
        items: [
          "เจ็บแน่นหน้าอกรุนแรง ร้าวไปแขน กราม หรือหลัง",
          "หายใจลำบาก หอบเหนื่อยมาก หรือริมฝีปาก/ปลายมือปลายเท้าเขียว",
        ],
      },
      {
        name: "สมองและระบบประสาท",
        items: [
          "หมดสติ ไม่รู้สึกตัว หรือเรียกไม่ตื่น",
          "ชักกระตุก",
          "พูดไม่ชัด ปากเบี้ยว อ่อนแรงครึ่งตัว",
          "ไข้สูงมากร่วมกับซึม สับสน หรือคอแข็ง",
        ],
      },
      {
        name: "อาการแพ้และพิษ",
        items: [
          "แพ้อย่างรุนแรง หน้าบวม ปากบวม ผื่นลมพิษขึ้นเร็ว หายใจมีเสียงหวีด",
          "ได้รับสารพิษ สารเคมี หรือกินยาเกินขนาด",
        ],
      },
      {
        name: "อุบัติเหตุและบาดเจ็บ",
        items: [
          "บาดเจ็บสาหัส หรือสงสัยกระดูกหักผิดรูป",
          "ถูกไฟไหม้ น้ำร้อนลวกเป็นบริเวณกว้าง หรือถูกไฟฟ้าช็อต",
        ],
      },
      {
        name: "ท้องและการตั้งครรภ์",
        items: ["ปวดท้องรุนแรงมาก กดเจ็บ ท้องแข็ง", "ตกเลือด หรือมีปัญหาฉุกเฉินในการตั้งครรภ์"],
      },
    ],
  },
];

const symptomList = document.getElementById("symptomList");
const allSymptoms = [];
symptomZones.forEach((z) => {
  const zone = document.createElement("div");
  zone.className = "zone " + (z.critical ? "danger" : "safe");
  const zoneTitle = document.createElement("h3");
  zoneTitle.textContent = z.title;
  zone.appendChild(zoneTitle);
  z.groups.forEach((g) => {
    const group = document.createElement("div");
    group.className = "sgroup";
    const gTitle = document.createElement("h4");
    gTitle.textContent = g.name;
    group.appendChild(gTitle);
    g.items.forEach((item) => {
      const i = allSymptoms.length;
      allSymptoms.push({ name: item, critical: z.critical });
      const label = document.createElement("label");
      const box = document.createElement("input");
      box.type = "checkbox";
      box.value = i;
      label.appendChild(box);
      label.appendChild(document.createTextNode(" " + item));
      group.appendChild(label);
    });
    zone.appendChild(group);
  });
  symptomList.appendChild(zone);
});

const RED_FLAGS = ["เจ็บแน่นหน้าอก", "หายใจลำบาก", "หมดสติ", "แพ้อย่างรุนแรง"];

const erResult = document.getElementById("erResult");
document.getElementById("checkBtn").addEventListener("click", () => {
  const checked = [...symptomList.querySelectorAll("input:checked")].map((b) => allSymptoms[Number(b.value)]);
  if (checked.length === 0) {
    erResult.className = "res-white";
    erResult.innerHTML =
      "<strong>" + t("ยังไม่พบอาการที่เสี่ยงอันตราย") + "</strong>" +
      t("สังเกตอาการต่อไป ถ้าต้องการประเมิน โปรดติ๊กอาการด้านบนอย่างน้อย 1 ข้อแล้วกดประมวลผล");
    return;
  }
  const critical = checked.filter((s) => s.critical);
  const reds = critical.filter((s) => RED_FLAGS.some((f) => s.name.includes(f)));
  const checkedNames = checked.map((s) => t(s.name)).join(", ");
  let cls, title, desc, btns;
  if (reds.length > 0) {
    cls = "res-red";
    title = t("วิกฤตสูงสุด — อาการอันตรายถึงชีวิต");
    desc = t("โทร 1669 หรือรีบไปห้องฉุกเฉินทันที (อาการ: {0})", reds.map((s) => t(s.name)).join(", "));
    btns =
      '<a class="resBtn resBtn-call" href="tel:1669">' + t("โทร 1669 ทันที") + "</a>" +
      '<button class="resBtn resBtn-go" data-goto="hosp">' + t("หาโรงพยาบาลใกล้ฉัน") + "</button>";
  } else if (critical.length > 0) {
    cls = "res-pink";
    title = t("เร่งด่วน — อาการรุนแรง");
    desc = t("ควรรีบไปโรงพยาบาลโดยเร็วที่สุด (อาการ: {0})", critical.map((s) => t(s.name)).join(", "));
    btns =
      '<button class="resBtn resBtn-go" data-goto="hosp">' + t("หาโรงพยาบาลใกล้ฉัน") + "</button>" +
      '<a class="resBtn resBtn-call" href="tel:1669">' + t("โทร 1669") + "</a>";
  } else {
    cls = "res-green";
    title = t("ปานกลาง — ยังไม่ถึงขั้นฉุกเฉิน");
    desc = t(
      "พักผ่อน ดื่มน้ำ และสังเกตอาการ ถ้าไม่ดีขึ้นใน 2-3 วันหรืออาการรุนแรงขึ้น ให้ไปพบแพทย์ที่คลินิกหรือโรงพยาบาลใกล้บ้าน (อาการ: {0})",
      checkedNames
    );
    btns =
      '<button class="resBtn resBtn-go" data-goto="advice">' + t("ดูคำแนะนำใช้ยา") + "</button>";
  }
  erResult.className = cls;
  erResult.innerHTML = "<strong>" + title + "</strong>" + desc + "<br>" + btns;
  erResult.querySelectorAll("[data-goto]").forEach((b) => {
    b.addEventListener("click", () => {
      openTab(b.dataset.goto);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });
  addHistory("er", t("ตรวจอาการ: {0} → {1}", checkedNames, title));
});

// ระบบหาโรงพยาบาลใกล้ฉัน (ดึงข้อมูลจริงจาก OpenStreetMap ไม่ต้องใช้ API Key)
const hospList = document.getElementById("hospList");
const hospNote = document.getElementById("hospNote");
const findHospBtn = document.getElementById("findHospBtn");
const nearMeBtn = document.getElementById("nearMeBtn");

function showHospNote(msg, type) {
  hospNote.textContent = msg;
  hospNote.className = type;
}

function setHospLoading(on, msg) {
  findHospBtn.disabled = on;
  nearMeBtn.disabled = on;
  if (on) showHospNote(msg, "loading");
}

// หาระยะทางแบบเส้นตรงเป็นกิโลเมตร
function distKm(lat1, lon1, lat2, lon2) {
  const rad = Math.PI / 180;
  const dLat = (lat2 - lat1) * rad;
  const dLon = (lon2 - lon1) * rad;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(dLon / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

// ขั้นที่ 1: หาพิกัดและขอบเขตของจังหวัด/อำเภอที่พิมพ์ ด้วย Nominatim
const THAI_RE = /[\u0E00-\u0E7F]/;
let searchLang = "th";

function isAdminArea(r) {
  const cls = r.class || r.category || "";
  const type = r.type || "";
  const addrType = r.addresstype || "";
  if (cls === "boundary" && type === "administrative") return true;
  const adminTypes = ["administrative", "state", "province", "county", "city", "district", "municipality", "region"];
  return adminTypes.includes(type) || adminTypes.includes(addrType);
}

function buildAreaQueries(word) {
  const hasThaiPrefix = /^(จังหวัด|อำเภอ|ตำบล|แขวง|เขต)/.test(word);
  const hasEnAdmin = /\b(province|district|city|county|subdistrict|thailand)\b/i.test(word);
  if (hasThaiPrefix || hasEnAdmin) return [word];
  if (THAI_RE.test(word)) return ["จังหวัด " + word, word, "อำเภอ " + word];
  return [word, word + " Province", word + " District"];
}

function acceptLanguage() {
  if (uiLang === "th") return "th,en";
  if (uiLang === "en") return "en,th";
  return uiLang + ",en,th";
}

async function nominatimSearch(word) {
  const url =
    "https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&countrycodes=th&accept-language=" +
    encodeURIComponent(acceptLanguage()) +
    "&limit=5&q=" +
    encodeURIComponent(word);
  const res = await fetch(url);
  if (!res.ok) throw new Error("net");
  return await res.json();
}

async function findArea(word) {
  const queries = buildAreaQueries(word);
  let point = null;
  for (const q of queries) {
    const list = (await nominatimSearch(q)) || [];
    if (list.length === 0) continue;
    const admin = list.find(isAdminArea);
    if (admin) return { area: admin };
    if (!point || q === word) point = list[0];
  }
  return { point: point };
}

// ขั้นที่ 2: ค้นหาโรงพยาบาล (amenity=hospital) ด้วย Overpass API มีเซิร์ฟเวอร์สำรอง
async function overpass(query) {
  const servers = ["https://overpass-api.de/api/interpreter", "https://overpass.kumi.systems/api/interpreter"];
  for (const s of servers) {
    try {
      const res = await fetch(s, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: "data=" + encodeURIComponent(query),
      });
      if (!res.ok) continue;
      return await res.json();
    } catch (e) {}
  }
  throw new Error("net");
}

function areaQuery(area) {
  const b = area.boundingbox.map(Number); // [ใต้, เหนือ, ตะวันตก, ตะวันออก]
  const box = b[0] + "," + b[2] + "," + b[1] + "," + b[3];
  return '[out:json][timeout:30];(node["amenity"="hospital"](' + box + ');way["amenity"="hospital"](' + box + '););out center;';
}

function aroundQuery(me, radius) {
  const around = "around:" + radius + "," + me.lat + "," + me.lon;
  return '[out:json][timeout:30];(node["amenity"="hospital"](' + around + ');way["amenity"="hospital"](' + around + '););out center;';
}

// รวมผลจาก Overpass เป็นลิสต์โรงพยาบาล (ตัดที่ไม่มีชื่อและชื่อซ้ำ)
function toHospitalList(data) {
  const seen = [];
  const list = [];
  (data.elements || []).forEach((el) => {
    const lat = el.lat !== undefined ? el.lat : el.center && el.center.lat;
    const lon = el.lon !== undefined ? el.lon : el.center && el.center.lon;
    const tags = el.tags || {};
    const base = tags.name || "";
    const baseIsThai = THAI_RE.test(base);
    const nameTh = tags["name:th"] || (baseIsThai ? base : "");
    const nameEn = tags["name:en"] || (base && !baseIsThai ? base : "");
    const key = nameTh || nameEn;
    if (!key || lat === undefined || lon === undefined || seen.includes(key)) return;
    seen.push(key);
    list.push({ name: key, nameTh: nameTh, nameEn: nameEn, lat: lat, lon: lon, tags: tags });
  });
  return list;
}

function hospitalDisplayName(h) {
  const th = h.nameTh;
  const en = h.nameEn;
  if (searchLang === "en") {
    if (th && en && th !== en) return en + " (" + th + ")";
    return en || th || h.name;
  }
  if (th && en && th !== en) return th + " (" + en + ")";
  return th || en || h.name;
}

// ประกอบที่อยู่จากข้อมูลของโรงพยาบาล (บ้านเลขที่ ถนน ตำบล อำเภอ จังหวัด)
function hospAddress(h) {
  const parts = [];
  ["addr:housenumber", "addr:street", "addr:subdistrict", "addr:district", "addr:city", "addr:province"].forEach((k) => {
    const v = h.tags[k];
    if (v && !parts.includes(v)) parts.push(v);
  });
  return parts.join(" ");
}

// แสดงลิสต์โรงพยาบาล เรียงจากใกล้จุดกึ่งกลางพื้นที่ (หรือตำแหน่งของเรา) ออกไป
function renderHospitals(list, center, fromMe, fallbackArea) {
  list.forEach((h) => {
    h.dist = distKm(center.lat, center.lon, h.lat, h.lon);
  });
  list.sort((a, b) => a.dist - b.dist);
  hospList.innerHTML = "";
  list.forEach((h) => {
    const li = document.createElement("li");
    const name = document.createElement("strong");
    name.textContent = hospitalDisplayName(h);
    li.appendChild(name);
    li.appendChild(document.createElement("br"));
    const addr = document.createElement("span");
    addr.textContent = hospAddress(h) || fallbackArea || t("ไม่มีข้อมูลที่อยู่");
    li.appendChild(addr);
    if (fromMe) {
      li.appendChild(document.createElement("br"));
      const dist = document.createElement("span");
      dist.className = "dist";
      dist.textContent = t("ห่างจากคุณประมาณ {0} กม.", h.dist.toFixed(1));
      li.appendChild(dist);
    }
    li.appendChild(document.createElement("br"));
    const link = document.createElement("a");
    link.href =
      "https://www.google.com/maps/dir/?api=1&destination=" + h.lat + "," + h.lon +
      (fromMe ? "&origin=" + center.lat + "," + center.lon : "");
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = t("เปิดเส้นทางใน Google Maps");
    li.appendChild(link);
    hospList.appendChild(li);
  });
}

// ค้นหาจากชื่อจังหวัด/อำเภอที่พิมพ์
async function searchByArea() {
  const word = document.getElementById("myAddress").value.trim();
  hospList.innerHTML = "";
  if (!word) {
    showHospNote(t("กรุณาพิมพ์ชื่อจังหวัดหรืออำเภอก่อน เช่น ยะลา, เบตง, Yala"), "warn");
    return;
  }
  searchLang = THAI_RE.test(word) ? "th" : "en";
  setHospLoading(true, t("กำลังค้นหาพื้นที่ {0} ...", word));
  try {
    const found = await findArea(word);
    if (found.area) {
      const area = found.area;
      const placeName = area.display_name.replace(", ประเทศไทย", "").replace(", Thailand", "");
      setHospLoading(true, t("พบพื้นที่ {0} กำลังค้นหาโรงพยาบาลในพื้นที่ ...", placeName));
      const data = await overpass(areaQuery(area));
      const list = toHospitalList(data);
      if (list.length === 0) {
        showHospNote(t("ไม่พบข้อมูลโรงพยาบาลใน{0} จาก OpenStreetMap", placeName), "warn");
        return;
      }
      renderHospitals(list, { lat: Number(area.lat), lon: Number(area.lon) }, false, placeName);
      showHospNote(
        t("พบ {0} โรงพยาบาลใน{1} (เรียงจากใกล้จุดกึ่งกลางพื้นที่ออกไป)", list.length, placeName),
        "info"
      );
      addHistory("hosp", t("หาโรงพยาบาลที่ {0} พบ {1} แห่ง", word, list.length));
      return;
    }
    if (found.point) {
      const center = { lat: Number(found.point.lat), lon: Number(found.point.lon) };
      const placeName = found.point.display_name.replace(", ประเทศไทย", "").replace(", Thailand", "");
      setHospLoading(true, t("กำลังค้นหาโรงพยาบาลรอบ {0} ในรัศมี 20 กม. ...", placeName));
      let radius = 20000;
      let list = toHospitalList(await overpass(aroundQuery(center, radius)));
      if (list.length === 0) {
        radius = 30000;
        setHospLoading(true, t("ไม่พบในรัศมี 20 กม. กำลังขยายค้นหาเป็น 30 กม. ..."));
        list = toHospitalList(await overpass(aroundQuery(center, radius)));
      }
      if (list.length === 0) {
        showHospNote(t("ไม่พบโรงพยาบาลใกล้ {0} ลองพิมพ์ชื่อจังหวัดหรืออำเภออื่น", placeName), "warn");
        return;
      }
      renderHospitals(list, center, false, placeName);
      showHospNote(
        t("พบ {0} โรงพยาบาลในรัศมี {1} กม. รอบ {2} (เรียงจากใกล้ไปไกล)", list.length, radius / 1000, placeName),
        "info"
      );
      addHistory("hosp", t("หาโรงพยาบาลที่ {0} พบ {1} แห่ง", word, list.length));
      return;
    }
    showHospNote(
      t("ไม่พบพื้นที่ชื่อนี้ในประเทศไทย ลองพิมพ์ชื่อจังหวัดหรืออำเภออีกครั้ง เช่น ยะลา, เบตง, Yala"),
      "warn"
    );
  } catch (e) {
    showHospNote(t("เชื่อมต่อ OpenStreetMap ไม่สำเร็จ ลองกดค้นหาใหม่อีกครั้ง"), "warn");
  } finally {
    setHospLoading(false);
  }
}

// ค้นหาจากตำแหน่งปัจจุบันของผู้ใช้ (Geolocation)
function searchNearMe() {
  if (!navigator.geolocation) {
    showHospNote(t("เบราว์เซอร์นี้ไม่รองรับการใช้ตำแหน่ง กรุณาพิมพ์ชื่อจังหวัดหรืออำเภอแทน"), "warn");
    return;
  }
  hospList.innerHTML = "";
  searchLang = "th";
  setHospLoading(true, t("กำลังขออนุญาตและระบุตำแหน่งของคุณ ..."));
  navigator.geolocation.getCurrentPosition(
    async (pos) => {
      const me = { lat: pos.coords.latitude, lon: pos.coords.longitude };
      setHospLoading(true, t("ระบุตำแหน่งได้แล้ว กำลังค้นหาโรงพยาบาลในรัศมี 10 กม. ..."));
      try {
        let radius = 10000;
        let list = toHospitalList(await overpass(aroundQuery(me, radius)));
        if (list.length === 0) {
          setHospLoading(true, t("ไม่พบในรัศมี 10 กม. กำลังขยายค้นหาเป็น 30 กม. ..."));
          radius = 30000;
          list = toHospitalList(await overpass(aroundQuery(me, radius)));
        }
        if (list.length === 0) {
          showHospNote(t("ไม่พบโรงพยาบาลใกล้ตำแหน่งของคุณ ลองพิมพ์ชื่อจังหวัดหรืออำเภอแทน"), "warn");
          return;
        }
        renderHospitals(list, me, true, null);
        showHospNote(
          t(
            "พบ {0} โรงพยาบาลในรัศมี {1} กม. จากตำแหน่งของคุณ (เรียงจากใกล้ไปไกล)",
            list.length,
            radius / 1000
          ),
          "info"
        );
        addHistory("hosp", t("ใช้ตำแหน่งปัจจุบัน พบ {0} โรงพยาบาลใกล้คุณ", list.length));
      } catch (e) {
        showHospNote(t("เชื่อมต่อ OpenStreetMap ไม่สำเร็จ ลองกดใหม่อีกครั้ง"), "warn");
      } finally {
        setHospLoading(false);
      }
    },
    (err) => {
      setHospLoading(false);
      showHospNote(
        err.code === 1
          ? t("ไม่ได้รับอนุญาตให้ใช้ตำแหน่งของคุณ กรุณากดอนุญาตในเบราว์เซอร์ หรือพิมพ์ชื่อจังหวัด/อำเภอแทน")
          : t("หาตำแหน่งของคุณไม่สำเร็จ ลองอีกครั้ง หรือพิมพ์ชื่อจังหวัด/อำเภอแทน"),
        "warn"
      );
    },
    { timeout: 15000 }
  );
}

findHospBtn.addEventListener("click", searchByArea);
nearMeBtn.addEventListener("click", searchNearMe);
document.getElementById("myAddress").addEventListener("keydown", (e) => {
  if (e.key === "Enter") searchByArea();
});

// ระบบประวัติการค้นหา (เก็บในหน้าเว็บ หายเมื่อรีเฟรช)
const historyList = document.getElementById("historyList");
const historyData = [];
const historyLabels = { med: "ยา", er: "อาการ", hosp: "โรงพยาบาล" };

function addHistory(type, text) {
  historyData.unshift({
    type: type,
    text: text,
    time: new Date().toLocaleTimeString(currentLang === "en" ? "en-US" : "th-TH", {
      hour: "2-digit",
      minute: "2-digit",
    }),
  });
  renderHistory();
}

function renderHistory() {
  historyList.innerHTML = "";
  if (historyData.length === 0) {
    const li = document.createElement("li");
    li.className = "empty";
    li.textContent = t("ยังไม่มีประวัติ ลองใช้ระบบตรวจยา ตรวจอาการ หรือหาโรงพยาบาลดู");
    historyList.appendChild(li);
    return;
  }
  historyData.forEach((h) => {
    const li = document.createElement("li");
    li.innerHTML =
      "<span class='chip chip-" + h.type + "'>" + t(historyLabels[h.type]) +
      "</span> " + h.text + " <span class='time'>" + h.time + t(" น.") + "</span>";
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

document.querySelectorAll(".adviceGrid .card").forEach((card) => {
  const badge = card.querySelector(".badge");
  if (!badge) return;
  if (badge.classList.contains("b-ban")) card.classList.add("card-ban");
  else if (badge.classList.contains("b-gap")) card.classList.add("card-gap");
  else if (badge.classList.contains("b-care")) card.classList.add("card-care");
  else if (badge.classList.contains("b-do")) card.classList.add("card-do");
});

initLanguage();
initSettings();

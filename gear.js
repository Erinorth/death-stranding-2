// คลังข้อมูลการเล่น Death Stranding 2 (ข้อความคงที่)
// แหล่งหลัก: คู่มือ GamingBolt (อาวุธ อุปกรณ์ ยานพาหนะ APAS), Beebom (ตอนและภารกิจ), Game8 (สิ่งก่อสร้าง)
// แท็กอาวุธ: B = ต่อต้าน BT, H = ต่อต้านมนุษย์, M = ต่อต้านหุ่นกล, N = ไม่ถึงตาย, S = เสียงเงียบ
window.GEAR = {
  // [ชื่อ, ประเภท, แท็ก, ปลดล็อกจาก, ใช้ทำอะไร]
  weapons: [
    ["Maser Handgun", "ปืนพก", "HMS", "ติดตัวตั้งแต่เริ่ม", "ปืนพกเสียงเงียบ ใช้ได้ทั้งกับคนและหุ่นกล"],
    ["Assault Rifle [MP] Lv1–2", "ไรเฟิล", "H", "Lv1 ติดตัวตั้งแต่เริ่ม · Lv2 C1 South Distribution Center ระดับ 4", "Lv2 มีเครื่องยิงลูกระเบิดติดมาด้วย"],
    ["Machine Pistol [MP] / SL Machine Pistol", "ปืนพก", "BHS", "Ciudad Nudo del Norte ระดับ 2 / ระดับ 3", "ยิงรัว ใช้กับ BT ได้ รุ่น SL เสียงเงียบ"],
    ["Big-Bore Handgun [MP]", "ปืนพก", "BH", "Ciudad Nudo del Norte ระดับ 4", "ปืนพกลำกล้องใหญ่ แรงต่อนัดสูง"],
    ["SL Tranq Handgun", "ปืนพก", "HNS", "The Lone Commander ระดับ 3", "ปืนพกยาสลบเสียงเงียบ สำหรับสายลอบเร้น"],
    ["Grenade Pistol", "ปืนพก", "BHM", "Western Environmental Observatory ระดับ 1 (หลัง MO 010)", "ยิงลูกระเบิดขนาดเล็ก แรงกระแทกทำให้ BT ชะงักซ้ำได้ ใช้แทนลูกซองช่วงต้นเกม"],
    ["Shotgun [MP] / LW Shotgun Lv1–2", "ลูกซอง", "BHM", "The Musician ระดับ 1 (หลัง MO 011) – 4", "Game8 จัดเป็นอาวุธปราบ BT ที่ดีที่สุด ใช้ได้ทั้งระยะใกล้และกลาง รุ่น Lv2 แม็กเพิ่มจาก 8 เป็น 10 นัดและมีเครื่องยิงลูกระเบิดใต้ลำกล้อง"],
    ["LW Assault Rifle [MP] Lv1–2", "ไรเฟิล", "H", "Former Geophysics Research Lab ระดับ 3 / 4", "รุ่นน้ำหนักเบา แบกของได้มากขึ้น"],
    ["SL-LW Assault Rifle [MP] Lv1–2", "ไรเฟิล", "HS", "The Data Scientist ระดับ 1 / 4", "รุ่นเบาและเสียงเงียบ"],
    ["Machine Gun [MP] Lv1–2", "ปืนกล", "H", "The Pizza Chef ระดับ 1 / 3 (Game8: Lv1 ได้หลัง MO 002 ในรุ่น Deluxe และ Lv2 เก็บได้ในฐาน Armed Survivalists)", "แม่นในระยะไกล Game8 แนะนำสำหรับสู้บอสเพราะยิงจุดอ่อนจากระยะปลอดภัยได้"],
    ["LW Machine Gun [MP] Lv1–2", "ปืนกล", "H", "Southern Environmental Observatory ระดับ 2 / 4", "ปืนกลรุ่นน้ำหนักเบา"],
    ["Heavy Machine Gun", "ปืนกล", "BHM", "เก็บได้ในพื้นที่", "ปืนกลหนักที่หยิบใช้ได้ในแผนที่"],
    ["Tranq Sniper Rifle / LW / SL-LW", "ซุ่มยิง", "HN", "The Lone Commander ระดับ 1 (หลัง SO 101) / 4 / 5", "ยิงยาสลบระยะไกล โดนหัวหรือส่วนที่ไม่มีเกราะนัดเดียวสลบ Game8 จัดเป็นอาวุธต่อสู้มนุษย์ที่ดีที่สุด รุ่นธรรมดาไม่เก็บเสียง มีแค่รุ่น SL-LW ที่เงียบ"],
    ["MP Grenade", "ระเบิดมือ", "BHM", "Western Environmental Observatory ระดับ 1", "ระเบิดมืออเนกประสงค์"],
    ["Blood Grenade Lv1–2", "ระเบิดมือ", "B", "C1 South Distribution Center ระดับ 1 (หลัง MO 004) / 3", "ทิ้งกลุ่มเลือดค้างไว้ทำดาเมจต่อเนื่อง และอาจทำให้บอส BT ชะงักถ้าโยนโดนจุดอ่อน"],
    ["EX Grenade", "ระเบิดมือ", "B", "C1 South Distribution Center ระดับ 2", "ใช้ไล่หรือจัดการ BT"],
    ["EX Capture Grenade", "ระเบิดมือ", "B", "The Metagenomicist ระดับ 1 (หลัง MO 033)", "โยนใส่ Catcher (BT ใหญ่) ที่ HP เหลือสีแดงเพื่อจับไว้ ได้คริสตัลสีขาวไว้เรียก BT ตัวนั้นออกมาช่วยสู้"],
    ["Phantom Gas Grenade", "ระเบิดมือ", "HN", "The Ghost Hunter ระดับ 3", "ระเบิดแก๊ส ทำให้ศัตรูหมดสภาพโดยไม่ถึงตาย"],
    ["Stun Bomb / Remote Stun Bomb", "ระเบิดมือ", "HMN", "The Inventor ระดับ 2 / 3", "ระเบิดช็อต รุ่น Remote จุดระเบิดเองได้"],
    ["Smoke Grenade", "ระเบิดมือ", "N", "The Lone Commander ระดับ 2", "ม่านควันพรางตัว"],
    ["Hologrenade (Decoy / Stealth / BT)", "ระเบิดมือ", "N", "Animal Shelter ระดับ 1 / 2 / 3 (Game8 ว่า Decoy ได้หลัง MO 014)", "โฮโลแกรมหลอกล่อศัตรูหรือพรางตัว"],
    ["Grenade Launcher [MP] / LW", "เครื่องยิง", "BHM", "F5 East Distribution Center ระดับ 1 / 3", "ยิงลูกระเบิดเป็นวงกว้าง"],
    ["RD Grenade Launcher [MP] / LW-RD", "เครื่องยิง", "BHM", "The Fisherman ระดับ 1 (หลัง SO 116) / 3", "ยิงกระสุน MP ใช้ได้ผลกับศัตรูทุกแบบ"],
    ["Quadruple Rocket Launcher / LW Seven-Rocket", "จรวด", "BHM", "F7 North Distribution Center ระดับ 1 / 3", "ยิงจรวดหลายลูกต่อครั้ง เหมาะกับบอส"],
    ["Multirocket Launcher / LW", "จรวด", "BHM", "The Phantom Smith ระดับ 2 / 4", "เครื่องยิงจรวดหลายนัด"],
    ["Rocket Box [MP]", "จรวด", "BHM", "The Ghost Hunter ระดับ 1 (หลัง SO 110)", "เครื่องยิงจรวดหัวรบ MP (GamingBolt ระบุระดับ 2 ส่วน Game8 ระบุหลัง SO 109)"],
    ["Custom Electric Rod", "ระยะประชิด", "HM", "Villa Libre ระดับ 2", "ไม้ช็อตไฟฟ้า"],
    ["Custom High-Voltage Rod", "ระยะประชิด", "HM", "Villa Libre ระดับ 3", "ไม้ช็อตรุ่นไฟแรงขึ้น"],
    ["Custom Twin Rod", "ระยะประชิด", "HM", "Villa Libre ระดับ 4", "ไม้คู่ รุ่นสูงสุดของสายนี้"],
    ["Combat Power Gloves Lv1–2", "ระยะประชิด", "HM", "F2 South Distribution Center ระดับ 2 / 3", "ถุงมือเพิ่มพลังหมัด"],
    ["Battle Guitar", "ระยะประชิด", "BHM", "เนื้อเรื่อง ต้นตอนที่ 14", "ต้องใช้ Chiral Crystal ในการสร้าง"],
    ["Ghost Blade", "ระยะประชิด", "HM", "เก็บจาก Mech ที่ล้มใน MO 022", "ดาบที่ได้จาก Ghost Mech ใช้ฟันหรือขว้าง (Game8)"],
    ["Warrior Assault Rifle", "ไรเฟิล", "HM", "เก็บจากทหารของนีลใน MO 017", "ไรเฟิลที่ได้จากฉากต่อสู้ในโลกของนีล (Game8)"],
    ["Blood Boomerang Lv1–2", "อื่น ๆ", "B", "Northern Environmental Observatory ระดับ 1 · The Aeronautical Engineer ระดับ 2", "บูมเมอแรงสำหรับจัดการ BT"],
    ["Bola Gun / Bola Stun Gun", "อื่น ๆ", "HMNS", "The Government's Base ระดับ 1 (หลัง MO 009) · The Inventor ระดับ 4", "ยิงเชือกโบลารัดศัตรูแบบไม่ถึงตาย แล้วเตะซ้ำให้สลบ"],
    ["Sticky Gun", "อื่น ๆ", "N", "The Bokka ระดับ 2", "ยิงตรึงเป้าหมาย"],
    ["Rubber Pizza", "อื่น ๆ", "HS", "The Pizza Chef ระดับ 2", "พิซซ่ายางขว้างใส่ศัตรู"],
    ["Deployable Shield", "อื่น ๆ", "N", "The Pioneer ระดับ 1", "โล่กางกันกระสุน"],
    ["Chiral Shock Cannon", "ป้อมปืน", "BHM", "The Phantom Smith ระดับ 1", "ป้อมปืน ต้องใช้ Chiral Crystal"],
    ["Floating Sentry Gun", "ป้อมปืน", "HM", "The Aeronautical Engineer ระดับ 1 (หลัง SO 122)", "ขว้างออกไปแล้วลอยค้างกลางอากาศยิงอัตโนมัติ ตรวจจับ BT ไม่ได้"],
    ["Tar Cannon", "ป้อมปืน", "N", "Rainbow Valley ระดับ 1", "ยิงทาร์"],
    ["Dog Mine", "กับดัก", "HM", "The Data Scientist (หลัง Sub Order 106)", "ทุ่นระเบิดที่วิ่งไล่ตามเป้าหมาย"],
    ["Electric Trap", "กับดัก", "HM", "The Architect ระดับ 2", "กับดักไฟฟ้า"]
  ],
  // [ชื่อ, ประเภท, ปลดล็อกจาก, ใช้ทำอะไร]
  equip: [
    ["Ladder", "เครื่องมือ", "ติดตัวตั้งแต่เริ่ม (คู่มือ Steam ว่าสร้างที่เทอร์มินัลได้เมื่อ Ciudad Nudo del Norte ถึง 2 ดาว)", "พาดข้ามช่องว่าง ลำธาร หรือปีนผาเตี้ย"],
    ["Climbing Anchor", "เครื่องมือ", "ติดตัวตั้งแต่เริ่ม (คู่มือ Steam ว่าสร้างที่เทอร์มินัลได้เมื่อ Ciudad Nudo del Norte ถึง 2 ดาว)", "ปักเชือกโรยตัวลงหรือปีนขึ้นหน้าผา"],
    ["PCC Lv1 / Lv2 / Lv3", "เครื่องมือ", "Villa Libre ระดับ 1 · The Dowser ระดับ 1 · Mr. Impossible", "เครื่องสร้างสิ่งก่อสร้าง ยิ่งเลเวลสูงยิ่งสร้างได้หลายแบบ"],
    ["Guidepost", "เครื่องมือ", "Northern Environmental Observatory ระดับ 2", "ป้ายนำทางที่สร้างที่เทอร์มินัลแล้วนำไปปัก (Chiral Crystal 20, Metals 20, Resins 20) นับเป็นหนึ่งในสิ่งก่อสร้างของถ้วย Master Builder"],
    ["Floating Carrier Lv1–2", "อุปกรณ์ขนส่ง", "West Fort Knot (F1) ระดับ 1 (หลัง MO 012) / 3", "แท่นลอยสำหรับลากสินค้าตามตัว"],
    ["Container Repair Spray", "ไอเทม", "Main Order 002 (Game8 ว่ามีตั้งแต่เริ่มเกม)", "ซ่อมกล่องสินค้าที่เสียหาย"],
    ["Canteen Lv2", "ไอเทม", "The Tar Therapist ระดับ 2", "กระติกน้ำ ใช้ฟื้นสแตมินา"],
    ["Blood Bag / High-Capacity Blood Bag", "ไอเทม", "ติดตัวตั้งแต่เริ่ม · The Motherhood ระดับ 3", "ถุงเลือดสำรองของแซม"],
    ["Oxygen Mask", "ไอเทม", "Eastern Environmental Observatory ระดับ 1", "ใช้ในพื้นที่ที่หายใจลำบาก"],
    ["Thermal Pad", "ไอเทม", "The Adventurer ระดับ 2", "ช่วยรับมือพื้นที่หนาวเย็น"],
    ["Transporter Boots", "รองเท้า", "ติดตัวตั้งแต่เริ่ม", "รองเท้าพื้นฐาน"],
    ["Trekking Boots", "รองเท้า", "The Bokka ระดับ 1", "ทนทานและเกาะพื้นดีกว่ารองเท้าพื้นฐาน"],
    ["Combat Boots", "รองเท้า", "F2 South Distribution Center ระดับ 1", "ทนทานที่สุดตาม Game8 เหมาะเป็นรองเท้าหลักสำหรับส่งของระยะไกล"],
    ["Sneaking Boots", "รองเท้า", "The Data Scientist ระดับ 1", "เหมาะกับสายลอบเร้น"],
    ["Absolute Boots", "รองเท้า", "F5 East Distribution Center ระดับ 2", "ทนทานและเตะได้แรงขึ้น"],
    ["Pizza Chef's Boots", "รองเท้า", "The Pizza Chef ระดับ 5", "ได้พร้อมชุด Pizza Chef's Suit เมื่อเชื่อมต่อ The Pizza Chef ครบ 5 ดาว"],
    ["Battle Skeleton Lv1–3", "โครงเสริม", "Western Environmental Observatory ระดับ 1 / 3 / 4", "สายต่อสู้และป้องกันตัว ใช้ช่องเอวทั้งสองฝั่ง แบกได้ราว 100 กก. ที่ Lv3 แต่บูสต์ได้ไม่คล่อง"],
    ["Boost Skeleton Lv1–3", "โครงเสริม", "The Dowser ระดับ 1 / 3 / 4", "เน้นความเร็วและความคล่องตัว คู่มือหลายแหล่งจัดเป็นตัวที่ดีที่สุด (แต่ละแหล่งบอกน้ำหนักบรรทุกเสริมไม่ตรงกัน)"],
    ["Bokka Skeleton Lv1–3", "โครงเสริม", "East Fort Knot (F4) ระดับ 1 (หลัง MO 030) / 3 / 4", "เน้นแบกของหนักและเดินพื้นขรุขระ เพิ่มน้ำหนักบรรทุกได้มากที่สุด · โครงเสริมทุกแบบมีสีทอง (Gold) และเงิน (Silver) ปลดล็อกพร้อมกัน"],
    ["Climbing Power Gloves Lv1–2", "ถุงมือ", "The Adventurer ระดับ 1 (หลัง MO 037) / 3", "ช่วยเรื่องการปีนป่าย และช่วยดูดคริสตัลรอบตัวตอนขับรถ"],
    ["Backpack Cover Lv1–2", "ส่วนเสริมเป้", "The Fisherman ระดับ 2 / 4", "คลุมเป้กันสินค้าจากฝน Timefall"],
    ["Grenade Pouch / Large Grenade Pouch", "ส่วนเสริมเป้", "Main Order 009 · The Ghost Hunter ระดับ 4", "เพิ่มช่องพกระเบิด"],
    ["Spare Ammo Container (Large v1–v2)", "ส่วนเสริมเป้", "Main Order 009 · The Government's Base ระดับ 3 / 4", "พกกระสุนสำรองได้มากขึ้น"],
    ["Back Protector", "ส่วนเสริมเป้", "Main Order 009", "เกราะกันกระสุนจากด้านหลัง"],
    ["Utility Pouch", "ส่วนเสริมเป้", "Northern Environmental Observatory ระดับ 3", "พกถุงเลือดได้อีก 4 ถุงโดยไม่กินที่สินค้า"],
    ["Chiral Antigravity Device", "ส่วนเสริมเป้", "The Government's Base ระดับ 2", "ลดน้ำหนักเป้ ทำให้แบกของได้มากขึ้น"],
    ["Electric Shock Absorber", "ส่วนเสริมเป้", "Western Environmental Observatory ระดับ 2 (Game8 ว่า Smoke Hill Mine 2 ดาว)", "ลดความเสียหายจากไฟฟ้า และแปลงเป็นพลังงานแบตเตอรี่"],
    ["Auto-Resuscitation Device", "ส่วนเสริมเป้", "The Motherhood ระดับ 4", "ฟื้นแซมอัตโนมัติเมื่อหมดสติ ต้องรอชาร์จก่อนใช้ครั้งต่อไป"],
    ["Solar Generator", "ส่วนเสริมเป้", "Rainbow Valley ระดับ 2", "ชาร์จแบตเตอรี่ของแซมด้วยแสงแดด"],
    ["Extra Battery Lv1–4 / Mini Extra Battery", "ส่วนเสริมเป้", "Heartman's Lab ระดับ 1–4 · Rainbow Valley ระดับ 3", "เพิ่มความจุแบตเตอรี่"],
    ["Stabiliser Lv1–3", "ส่วนเสริมเป้", "Eastern Environmental Observatory ระดับ 2–4", "ใช้แบตเตอรี่พ่นแรงช่วยทรงตัว แบตของมันเพิ่มความจุแบตรวม Lv2 ขนาดเล็กลง Lv3 ลดแรงกระแทกเวลากระโดดจากที่สูง"],
    ["Bell", "เครื่องประดับเป้", "Northern Environmental Observatory ระดับ 4", "หนี Gazer และ Watcher ได้ง่ายขึ้น และกันแบตเตอรี่ดับในเขต BT"],
    ["Boxing Kangaroos", "เครื่องประดับเป้", "F2 South Distribution Center ระดับ 4", "เพิ่มความแรงของการโจมตีระยะประชิด"],
    ["Electrobiote", "เครื่องประดับเป้", "Rainbow Valley ระดับ 4", "ทำให้แบตเตอรี่อยู่ได้นานขึ้นเล็กน้อย"],
    ["Porter", "เครื่องประดับเป้", "The Bokka ระดับ 4 (Game8 ว่าได้เมื่อเชื่อม The Bokka)", "แสดงตำแหน่งพอร์เตอร์คนอื่นบนแผนที่"],
    ["Quokka", "เครื่องประดับเป้", "Animal Shelter ระดับ 4", "สัตว์หนีน้อยลง ช่วยจับสัตว์ส่ง Animal Shelter"],
    ["Cryptobiote / Chiral Tea / Love Knot", "เครื่องประดับเป้", "The Chronobiologist ระดับ 1 / 2 / 3", ""],
    ["Camel Hood", "หมวก", "The Pioneer ระดับ 2", "ลดการเสียสแตมินาในที่ร้อน เพิ่มที่บรรทุก และเติมน้ำเมื่อสแตมินาต่ำ"],
    ["Rescue Suit", "ชุด", "The Adventurer ระดับ 4", "ได้เปรียบตอนช่วยสัตว์ แบกของไซซ์ S ที่ไหล่และสะโพกได้"],
    ["Red Mask Lv1–2", "หน้ากาก", "จบเนื้อเรื่อง · Mr. Impossible", "ช่วยหลบเลี่ยง BT"],
    ["Golden Mask Lv2", "หน้ากาก", "Mr. Impossible", "เสริมพลังเรียก BT ของแซม"]
  ],
  // [ชื่อ, ปลดล็อก, วัสดุ, จุดเด่น]
  vehicles: [
    ["Tri-Cruiser", "หลัง Main Order 006 ที่ Former Geophysics Research Lab ระดับ 1", "Metals 220 · Ceramics 160 · Chemicals 10", "รถสามล้อ (สองล้อหน้า) ใส่ชิ้นส่วนเสริมได้ มีคันฟรีจอดอยู่ตามแผนที่"],
    ["Pickup Off-Roader", "ได้คันฟรีจากแคมป์ศัตรูใน Main Order 003 · สร้างเองได้หลัง Main Order 013 และ West Fort Knot (F1) ระดับ 1", "Metals 320 · Ceramics 230 · Chemicals 20", "กระบะบรรทุกหนัก ติดอาวุธได้ (คันฟรีติดอาวุธไม่ได้)"],
    ["Coffin Board", "ส่งมอบให้ The Mechanic ใน Main Order 029", "Metals 260 · Ceramics 200 · Chemicals 30", "เซิร์ฟข้ามน้ำและทาร์ได้ ใช้แบตเตอรี่ในเขตเครือข่าย นอกเขตใช้ Chiral Crystal"],
    ["Floating Carrier", "West Fort Knot (F1) ระดับ 1", "–", "ขี่ได้ แต่ช่วยเรื่องความเร็วได้ไม่มาก"]
  ],
  // [ชื่อ, ใช้กับ, ปลดล็อก, วัสดุ]
  parts: [
    ["Additional Armour", "Tri-Cruiser / Pickup", "Former Geophysics Research Lab ระดับ 2 · The Mechanic ระดับ 2", "Resins 100 · Metals 130"],
    ["Antigravity Unit", "Tri-Cruiser / Pickup", "The Mechanic ระดับ 2", "Resins 130 · Metals 170"],
    ["Battery Unit Lv1 / Lv2", "Tri-Cruiser / Pickup", "West Fort Knot (F1) ระดับ 2 / 4", "Resins 100–150 · Metals 130–180"],
    ["Electrical Defence Unit", "Tri-Cruiser / Pickup", "F6 South Fort Knot ระดับ 3", "Resins 130 · Metals 170"],
    ["Spiked Tyres for Slopes", "Pickup", "F6 South Fort Knot ระดับ 1", "Resins 130 · Metals 170"],
    ["Heavy Machine Gun", "Pickup", "F2 South Distribution Center ระดับ 1", "Resins 130 · Metals 170"],
    ["Sticky Cannon", "Pickup", "F2 South Distribution Center ระดับ 1", "Resins 130 · Metals 170"],
    ["Mortar", "Pickup", "The Mechanic ระดับ 3", "Resins 130 · Metals 170"],
    ["Rocket Launcher", "Pickup", "The Mechanic ระดับ 4", "Resins 130 · Metals 170"],
    ["Chiral Cannon", "Pickup", "F6 South Fort Knot ระดับ 1", "Chiral Crystals 300 · Resins 200 · Metals 250"],
    ["Active Defense System", "Pickup", "F6 South Fort Knot ระดับ 2", "Resins 150 · Metals 180 · Chemicals 20"]
  ],
  // [ชื่อ, ใช้ทำอะไร, วิธีสร้าง, ปลดล็อก] — แหล่ง: Game8 และคู่มือ Steam "100% Achievements Guide" (Master Builder)
  structures: [
    ["Postbox", "ตู้ฝากสินค้า ใช้เก็บและแบ่งปันของกับผู้เล่นอื่น", "PCC Lv1", "–"],
    ["Watchtower", "หอสังเกตการณ์ ส่องหาศัตรูและสินค้าในพื้นที่ (ใช้ Chiral Bandwidth 250)", "PCC Lv1", "–"],
    ["Timefall Shelter", "ที่หลบฝน Timefall", "PCC Lv1", "–"],
    ["Generator", "จุดชาร์จแบตเตอรี่ของรถและอุปกรณ์", "PCC Lv1", "–"],
    ["Bridge", "สะพานข้ามแม่น้ำหรือหุบเหว", "PCC Lv1 (สร้างให้ถึงระดับ 1 ใช้ Metals 600)", "–"],
    ["Deployable Shield", "โล่กางกันกระสุน", "PCC Lv1", "The Pioneer ระดับ 2"],
    ["Chiral Bridge", "สะพานไครัล สร้างข้ามภูมิประเทศซับซ้อน", "PCC Lv2", "SO 105 (The Architect)"],
    ["Safe House", "บ้านพักส่วนตัว ใช้พักผ่อนและเก็บของ", "PCC Lv2 (สร้างให้ถึงระดับ 1 ใช้ Chiral Crystal 300, Resins 960, Special Alloys 960)", "Heartman's Lab ระดับ 1"],
    ["Jump Ramp", "ทางลาดให้รถกระโดดข้ามสิ่งกีดขวาง", "PCC Lv2", "Heartman's Lab ระดับ 1"],
    ["Zip-Line", "รอกสลิง เชื่อมต่อกันเป็นเครือข่ายเดินทางเร็วข้ามภูเขา", "PCC Lv2", "The Dowser ระดับ 1"],
    ["Transponder", "จุดสำหรับ Beach Jump", "PCC Lv2", "–"],
    ["Cargo Catapult", "ยิงสินค้าข้ามระยะไกล", "PCC Lv2", "MO 034"],
    ["Hot Spring Digger", "ขุดบ่อน้ำร้อน", "PCC Lv2", "Hydrologist ที่ Heartman's Lab"],
    ["Ladder", "บันได (สร้างที่เทอร์มินัลแล้วนำไปวาง)", "เทอร์มินัล · Metals 20", "Ciudad Nudo del Norte ระดับ 2"],
    ["Climbing Anchor", "เสาสมอปีนเขา (สร้างที่เทอร์มินัลแล้วนำไปวาง)", "เทอร์มินัล · Resins 15", "Ciudad Nudo del Norte ระดับ 2"],
    ["Guidepost", "ป้ายนำทาง", "เทอร์มินัล · Chiral Crystal 20, Metals 20, Resins 20", "Northern Environmental Observatory ระดับ 2"],
    ["Electric Trap", "กับดักไฟฟ้า", "เทอร์มินัล · Metals 40, Special Alloys 40", "The Architect ระดับ 2"],
    ["ป้าย (Sign)", "ป้ายข้อความหรือ Aid Request ให้ผู้เล่นอื่น", "เมนู Interact", "–"]
  ],
  // ค่าอัปเกรดสิ่งก่อสร้าง — แหล่ง: คู่มือ Steam "Materials Costs for Structures, Repairs and Backpack Equipment"
  // [ชื่อ, Bandwidth, ระดับ 1, ระดับ 2, ระดับ 3] — แต่ละระดับเป็นข้อความวัสดุที่ต้องเติม ("–" = ไม่ต้องใช้วัสดุ)
  structCost: [
    ["Postbox", 200, "–", "Metals 200", "Metals 600"],
    ["Watchtower", 250, "–", "Chiral Crystal 32, Metals 400", "Chiral Crystal 150, Metals 800"],
    ["Bridge", 1000, "Metals 800", "Chiral Crystal 96, Metals 1,600", "Chiral Crystal 500, Metals 2,800"],
    ["Generator", 350, "–", "Metals 400", "Chiral Crystal 100, Metals 400"],
    ["Timefall Shelter", 750, "–", "Chiral Crystal 32, Metals 400", "Chiral Crystal 300, Metals 1,200"],
    ["Safe House", 2500, "Chiral Crystal 300, Special Alloys 2,400", "Chiral Crystal 500, Special Alloys 4,560", "Chiral Crystal 1,000, Special Alloys 6,840"],
    ["Zip-Line", 500, "–", "Chemicals 240, Special Alloys 480", "Chiral Crystal 300, Chemicals 1,440, Special Alloys 1,440"],
    ["Cargo Catapult", 1100, "–", "Resins 320, Chemicals 240", "Resins 960, Chemicals 720"],
    ["Chiral Bridge", 350, "–", "Chiral Crystal 720, Special Alloys 120", "Chiral Crystal 1,440, Resins 240, Special Alloys 240"],
    ["Jump Ramp", 550, "–", "Chiral Crystal 480, Special Alloys 240", "Chiral Crystal 960, Resins 480, Special Alloys 480"]
  ],
  // APAS: [ชื่อกริด, วิธีเพิ่มเกรด]
  grids: [
    ["Porter", "ส่งของสำเร็จ ยิ่งแบกหนักยิ่งได้มาก"],
    ["Combat", "ปราบศัตรูและทำภารกิจสายต่อสู้"],
    ["Stealth", "ส่งของแบบลอบเร้นและเล่นเงียบโดยรวม"],
    ["Servicemanship", "บริการลูกค้าดี มีปฏิสัมพันธ์ และคืนสินค้าที่หาย"],
    ["Bridge Link", "ช่วยผู้เล่นอื่น สร้างและใช้สิ่งก่อสร้างร่วมกัน (ต้องเล่นออนไลน์)"]
  ],
  // [กริด, ชื่อสกิล]
  picks: [
    ["Porter", "Augmented Terrain Scanner"], ["Porter", "Skeleton Auto-Assist"],
    ["Combat", "Improved MP Bullets"], ["Combat", "Aim Assistance"],
    ["Stealth", "Augmented Motion Scanner"], ["Stealth", "Simpler Noise Canceler"],
    ["Servicemanship", "Timefall Generator"]
  ],
  // APAS Enhancement ทั้ง 48 อย่าง แยกตามกริด — แหล่ง: คู่มือ Steam "100% Completion Milestones Guide"
  // ชื่อที่ซ้ำในกริด Bridge Link คือคนละระดับของสกิลเดียวกัน
  apasAll: {
    "Porter": ["Augmented Terrain Scanner", "Sensor Mode Change", "Skeleton Auto-Assist", "Self-Driving Support", "Battery Efficiency Boost", "Improved Floating Carriers", "Super Balance Assistance", "Instant Cargo Binding", "Carrier Handling Boost"],
    "Combat": ["Improved MP Bullets", "Projectile Predictor", "Battery Discharger", "Improved Cannon Cooldown", "Increased MP Firing Rate", "Aim Assistance", "Cargo Grenades", "Improved MP Shells", "Super Aim Assistance", "Super EM Plasma"],
    "Stealth": ["Simpler Noise Canceler", "Odradek Auto-Defense", "Optimized Transfusions", "Proximity Alarm", "Augmented Motion Scanner", "Faster Scanner Recharging", "Enemy Vitals Indicator", "Proximity Scanner", "Improved Electrical Attacks"],
    "Servicemanship": ["Faster Order Preparation", "Weather Analysis Display", "PCC Flood Warnings", "Timefall Generator", "Emergency Vehicle Charger", "Improved Water Filtration", "Swift MULE Postbox Hacking", "Improved Coffin Board", "Construction Speed Boost", "Super Chiralium Extraction", "Chiral Crystal Yield Boost"],
    "Bridge Link": ["Strand Contract Cap Boost", "Auto-Aid Request", "Super Enhancement Switch", "Strand Contract Cap Boost", "Sharing Boost", "Extended Like Window", "Extended Like Window", "Extended Like Window", "Sharing Boost"]
  },
  // สกิลที่ได้จากระดับการเชื่อมต่อของสถานที่ — แหล่ง: PowerPyx (สถานที่ทั้ง 42 แห่ง)
  apasFrom: {
    "Improved Cannon Cooldown": "C1 South Distribution Center ระดับ 5",
    "Odradek Auto-Defense": "The Artist ระดับ 4",
    "Construction Speed Boost": "The Architect ระดับ 3",
    "Chiral Crystal Yield Boost": "The Metagenomicist ระดับ 3",
    "Super Chiralium Extraction": "BPAS ระดับ 1",
    "Super Balance Assistance": "BPAS ระดับ 2",
    "Super Enhancement Switch": "BPAS ระดับ 3",
    "Super Aim Assistance": "BPAS ระดับ 4",
    "Super EM Plasma": "BPAS ระดับ 5"
  },
  episodes: ["Sam", "Lou", "Drawbridge", "Raindrops", "Conflagration", "Chrysalis", "Pod", "Deluge", "Puppets", "Isolation", "Quake", "Fragile", "Die Hard", "Last Stranding", "On the Beach", "Tomorrow", "One Day"],
  // [ประเภท, คำอธิบาย]
  orders: [
    ["Main Order", "ภารกิจหลักที่ขับเคลื่อนเนื้อเรื่อง มีทั้งหมด 49 ภารกิจ (ภาคแรกมี 70)"],
    ["Sub Order", "ภารกิจรองจากสถานที่และ Prepper ต่าง ๆ ช่วยเพิ่มระดับการเชื่อมต่อ"],
    ["Standard Order", "งานส่งของทั่วไปที่รับได้ตามสถานที่ มีทั้งหมด 400 งาน ทำทุกงานให้ได้แรงก์สูงสุดเป็นหนึ่งใน Milestone"],
    ["Aid Request", "คำขอความช่วยเหลือในพื้นที่"]
  ]
};

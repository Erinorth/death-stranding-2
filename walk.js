// Walkthrough 100% — ข้อมูลและตัวติดตามความคืบหน้า
// แหล่ง: Beebom (ภารกิจหลัก 49), PowerPyx (สถานที่ 42 แห่ง, ถ้วยรางวัล 55, โรดแมป)
{
// [เลข, ชื่อไทย, ชื่อในเกม, เคล็ดลับ]
const MO = [
  [1, "กลับบ้านพร้อมลู", "Return Home with Lou", ""],
  [2, "ส่ง Chiral Network Gateway ไปที่ C1", "Deliver the Chiral Network Gateway to C1", "เชื่อม Ciudad Nudo del Norte (C1) แห่งแรก"],
  [3, "ส่ง Remote Medical Unit ไปที่ Villa Libre", "Deliver One or More Remote Medical Units to Villa Libre", "ได้ PCC Lv1 เริ่มสร้างสิ่งก่อสร้างได้ · ระหว่างทางมีรถกระบะฟรีในเต็นท์ใหญ่ท้ายแคมป์ศัตรู"],
  [4, "ชิงเครื่องวัด Chiral Density คืนจากโจร", "Recover All Chiral Density Gauges Stolen by Bandits", "เชื่อม C1 South Distribution Center ได้ Blood Grenade และ Timefall Shelter"],
  [5, "ปราบ BT ใกล้ห้องแล็บ แล้วส่งกระสุน MP ต้นแบบ", "Defeat the BTs Near the Former Geophysics Research Lab and Deliver the Prototype MP Bullets", "ได้กระสุน MP ใช้ยิง BT ได้"],
  [6, "ปราบ BT ยักษ์", "Defeat the Giant BT", "บอสแรก · หลังจบสร้าง Tri-Cruiser ได้ที่ Former Geophysics Research Lab"],
  [7, "ส่งของขวัญให้ลู", "Deliver the Present for Lou", ""],
  [8, "เชื่อม Plate Gate ฝั่งออสเตรเลียเข้าเครือข่าย", "Connect the Australian Plate Gate Terminal to the Chiral Network", "ข้ามสู่ออสเตรเลีย"],
  [9, "ส่ง Chiral Decontaminator ไปที่ The Government's Base", "Deliver the Chiral Decontaminator to the Government's Base", "ปลดล็อก APAS Enhancements และ Bola Gun"],
  [10, "ปลดปล่อย Western Environmental Observatory จากโจร", "Liberate the Western Environmental Observatory from the Brigands", "ภารกิจบุกฐาน ได้ Battle Skeleton และ Grenade Pistol"],
  [11, "ส่งเครื่องรบกวนสัญญาณและบันทึกปริศนาให้ The Musician", "Deliver the Communications Disruptor and the Mysterious Recording to the Musician", "Beebom ใช้ชื่อว่า Destroy the Communications Disruptor…"],
  [12, "สำรวจกระแสทาร์ผิดปกติใกล้ F1", "Investigate the Unusual Tar Currents near F1", "เชื่อม West Fort Knot (F1) · หลังจากนี้จะเริ่มเจอพอร์เตอร์ NPC ให้แลกของ (ถ้วย Porters Make the World Go Round)"],
  [13, "ซ่อมโมโนเรล แล้วส่ง Special Alloys 4,800 ไปที่ F1", "Restore the Monorail and Deliver Special Alloys to F1", "ปลดล็อกการสร้างรถกระบะและเหมือง · ซ่อมโมโนเรลสาย Northwest ช่วงแรก (NW01) ถ้วย Rail Restorer ต้องซ่อมครบทั้งสาย"],
  [14, "ส่งอุปกรณ์ปรับสภาพพื้นที่ไปที่ Rainbow Valley", "Deliver All Terraforming Equipment to Rainbow Valley", ""],
  [15, "ส่งจิงโจ้ทดลองไปที่ Animal Shelter", "Deliver Test Subject Kangaroo to Animal Shelter", "เริ่มจับสัตว์ป่าส่งศูนย์ได้ · PowerPyx ว่า Rainy's Shelter เชื่อมพร้อม Animal Shelter ส่วน GameRant ว่าเรนนี่จะส่งข้อความ SSS มาให้ไปที่พักเดิมของเธอภายหลัง"],
  [16, "ส่งถุงยังชีพไปที่ Northern Environmental Observatory", "Deliver All Aid Packages to Northern Environmental Observatory", ""],
  [17, "หนีออกจากดินแดนประหลาด", "Escape the Strange Realm", "ฉากต่อสู้ในโลกของนีล"],
  [18, "ชิงอาวุธและระเบิดขุดดินคืนจากโจร", "Recover All Weapon Sets and Burrowing Bombs Stolen by the Brigands", ""],
  [19, "ส่ง Necrobiote ไปที่ F2 South Distribution Center", "Deliver Necrobiotes to the F2 South Distribution Center", ""],
  [20, "ส่งถุงยังชีพและชิ้นส่วนเครื่องพิมพ์ไครัลไปที่ F1", "Deliver All Aid Packages and Chiral Printer Parts to F1", ""],
  [21, "ช่วยเพื่อนของ The Dowser จากกลุ่มติดอาวุธ", "Rescue the Dowser's Friend from the Armed Survivalists", "ได้ PCC Lv2 (สร้าง Zip-Line ได้) และ Boost Skeleton"],
  [22, "ตามหาทูมอร์โรว์", "Search for Tomorrow", ""],
  [23, "ส่ง Tar Magnetite ไปที่ Heartman's Lab", "Deliver Tar Magnetite to Heartman's Lab", "ได้ Jump Ramp, Safe House และ Extra Battery"],
  [24, "ส่งยีสต์ชายหาดให้ The Pizza Chef", "Deliver the Beach Yeast to the Pizza Chef", "Sub Order 105 ของ Pizza Chef จะพาไปหา The Architect (ทางเลือก)"],
  [25, "ส่งพิซซ่าร้อน ๆ ให้ The Data Scientist", "Deliver a Piping Hot Pizza to the Data Scientist", "ต้องส่งให้ทันก่อนพิซซ่าเย็น"],
  [26, "ชิงฝัก BB เก่าคืนจากฐานกลุ่มติดอาวุธ", "Recover Old BB Pod from the Armed Survivalists' Base", "ประตู The Motherhood ถามวันเกิดที่กรอกตอนเริ่มเกม (ดูได้ใน Corpus)"],
  [27, "ส่งน้ำยาละลายทาร์ไปที่ DHV Magellan", "Deliver All Tar Dissolvent to the DHV Magellan", ""],
  [28, "ดึงข้อมูลจากโรงผลิตอาวุธ ทำลายทิ้ง แล้วนำข้อมูลกลับยาน", "Extract Data from the Weapons Fabricators and Destroy Them…", "หลังจบจะมีข้อความ SSS พาไปหา The Pioneer (ทางเลือก)"],
  [29, "ชิงโลงศพคืนจากฐานกลุ่มติดอาวุธ", "Recover the Coffin From the Armed Survivalists' Base", "ได้ Coffin Board และกล้อง Instant Camera"],
  [30, "ส่งระบบช่วยชีวิตต้นแบบไปที่ F4", "Deliver All Prototype Life Support Systems to F4", "East Fort Knot ทำให้อัปเกรดถนนเป็น Lv2 ได้"],
  [31, "กลับจากดินแดนประหลาด", "Return from the Strange Realm", "Beebom ใช้ชื่อว่า Escape from the Strange Realm"],
  [32, "ส่ง Cryptobiote สายพันธุ์ต่าง ๆ ให้ The Chronobiologist", "Deliver the Cryptobiote Variants to the Chronobiologist", "ห้ามจุ่มน้ำ · เชื่อม The Chronobiologist · หลังจบรับ Sub Order 109 ไปหา The Ghost Hunter ได้"],
  [33, "ส่งนกอีมูทนฝนให้ The Metagenomicist", "Deliver Timefall-Resistant Emu to the Metagenomicist", "ได้ EX Capture Grenade ใช้จับ BT ใหญ่ (ถ้วย BT's Best Friend)"],
  [34, "ส่งจุลชีพไครัลไปที่ F5 East Distribution Center", "Deliver All Chiral Microbes to the F5 East Distribution Center", "ได้ Cargo Catapult และ Grenade Launcher · Sub Order 116 พาไปหา The Fisherman"],
  [35, "ดึงข้อมูลจากโรงผลิต Ghost Mech ทำลายทิ้ง แล้วนำข้อมูลกลับยาน", "Extract Data from the Ghost Mech Fabricators and Destroy Them…", ""],
  [36, "ข้ามยอดเขาหิมะไปส่งอุกกาบาตให้ The Adventurer", "Cross Treacherous Snowy Peaks to Deliver a Meteorite to the Adventurer", "ภารกิจอันตราย พกเสาสมอปีนและบันได ความหนาวทำให้สแตมินาลดเร็ว (Thermal Pad ได้จาก The Adventurer ระดับ 2 หลังภารกิจนี้)"],
  [37, "ช่วย The Adventurer จากภูเขาหิมะ", "Rescue the Adventurer from the Snowy Mountains", ""],
  [38, "ส่ง Decontaminator และยาระงับประสาทไปที่ Eastern Environmental Observatory", "Deliver the Chiral Decontaminators and Sedatives to the Eastern Environmental Observatory", "ได้ Oxygen Mask · Sub Order 122 พาไปหา The Aeronautical Engineer"],
  [39, "ทำลาย Ghost Mech ยักษ์", "Destroy the Giant Ghost Mech", "บอส Ghost Mech ยักษ์"],
  [40, "เก็บสินค้าตกหล่นทั้งหมด", "Recover all Stranded Cargo", "เชื่อม The Phantom Smith"],
  [41, "ส่งต้นแบบ Chiral Field Controller ไปที่ F6", "Deliver the Chiral Field Controller Prototypes to F6", ""],
  [42, "ส่งชิ้นส่วน Chiral Cyclotron และวัสดุพิเศษไปที่ DHV Magellan", "Deliver Chiral Cyclotron Parts and All Special Materials to the DHV Magellan", ""],
  [43, "ทำลาย Chiral Jammer ทั้งหมด ปกป้อง Southern Environmental Observatory", "Destroy All Chiral Jammers and Eliminate the Threat to the Southern Environmental Observatory", ""],
  [44, "ส่ง Network Stabilizer ไปที่ F7 North Distribution Center", "Deliver the Network Stabilizer to the F7 North Distribution Center", ""],
  [45, "กลับจากดินแดนประหลาด", "Return from the Strange Realm", ""],
  [46, "ส่ง Drawbridge Terminal Unit ไปที่ F8", "Deliver the Drawbridge Terminal Unit to F8", "ต้องเชื่อม Waystation 2 จุดก่อน แล้วสู้บอส Giant Octopus Mech · หลังเชื่อม F8 แล้ว Sub Order 114 ของ The Ghost Hunter จะเปิด (ถ้วย Savior of Terminal Fort Knot)"],
  [47, "ตามหาสิ่งของที่ผูกพันกับฮิกส์", "Find an Item with a Deep Connection to Higgs", ""],
  [48, "ปราบฮิกส์และช่วยทูมอร์โรว์", "Defeat Higgs and Save Tomorrow", "บอสสุดท้าย"],
  [49, "ส่งของขวัญให้ลู", "Deliver the Present for Lou", "จบเนื้อเรื่อง เข้าสู่ตอนที่ 17 เล่นต่ออิสระเพื่อเก็บ 100% · Beebom ใช้ชื่อว่า Return Home with Lou"]
];
const PHASES = [[1, "เม็กซิโก"], [8, "ข้ามสู่ออสเตรเลีย"], [12, "ออสเตรเลียตะวันตก รอบ F1"], [21, "ใจกลางทวีป"], [30, "ตะวันออกและภูเขาหิมะ"], [40, "ช่วงสุดท้าย"]];
// [ชื่อ, ภูมิภาค, วิธีเชื่อม, รางวัล Lv1–5, ทางเลือก]
const FAC = [
  ["Ciudad Nudo del Norte (C1)", "เม็กซิโก", "เนื้อเรื่อง MO 002", ["–", "Machine Pistol [MP]", "SL Machine Pistol [MP]", "Big-Bore Handgun [MP]", "Hologram Norberto Puente, Patch 31"], 0],
  ["Villa Libre", "เม็กซิโก", "เนื้อเรื่อง MO 003", ["PCC Lv1", "Custom Electric Rod", "Custom High-Voltage Rod", "Custom Twin Rod", "Hologram La Madre, Patch 54"], 0],
  ["C1 South Distribution Center", "เม็กซิโก", "เนื้อเรื่อง MO 004", ["Blood Grenade Lv1, Timefall Shelter", "EX Grenade", "Blood Grenade Lv2", "Assault Rifle [MP] Lv2", "Hologram, Patch 25, APAS: Improved Cannon Cooldown"], 0],
  ["Former Geophysics Research Lab", "เม็กซิโก", "เนื้อเรื่อง MO 005", ["MP Bullets", "Armor สำหรับ Tri-Cruiser", "LW Assault Rifle [MP] Lv1", "LW Assault Rifle [MP] Lv2", "Hologram Deadman, Patch 57"], 0],
  ["The Artist", "เม็กซิโก", "ส่งสินค้าตกหล่นรอบภูเขาใกล้ ๆ", ["สี Coyote Brown, Bright Yellow", "สี Navy Blue, Volcano Orange", "สี Desert Pink, Ghost Green", "สี Express Purple, Signal Green, APAS: Odarek Auto-Defense", "สี Sandy Tan, Rose Pink, Hologram, Patch 49"], 1],
  ["The Bokka", "เม็กซิโก", "ส่งสินค้าตกหล่นในทะเลทรายและป่าใกล้ ๆ", ["Trekking Boots", "Sticky Gun", "Patch 9: Porter", "Backpack Accessory: Porter", "Hologram, Patch 42"], 1],
  ["The Government's Base", "ออสเตรเลีย", "เนื้อเรื่อง MO 009", ["Bola Gun", "Chiral Antigravity Device", "Large Spare Ammo Container Lv1", "Large Spare Ammo Container Lv2", "Hologram Old Oz, Patch 32"], 0],
  ["Western Environmental Observatory", "ออสเตรเลีย", "เนื้อเรื่อง MO 010", ["Battle Skeleton Lv1, Grenade Pistol, MP Grenade", "Electric Shock Absorber", "Battle Skeleton Lv2", "Battle Skeleton Lv3", "Hologram, Patch 58"], 0],
  ["The Lone Commander", "ออสเตรเลีย", "Sub Order 100 และ 101", ["Tranq Sniper Rifle", "Smoke Grenade", "SL Tranq Handgun", "LW Tranq Sniper Rifle", "SL-LW Tranq Sniper Rifle, Hologram"], 1],
  ["The Musician", "ออสเตรเลีย", "เนื้อเรื่อง MO 011", ["Shotgun [MP] Lv1", "LW Shotgun [MP] Lv1", "Shotgun [MP] Lv2", "LW Shotgun [MP] Lv2, Licky Stick", "Hologram Gen Hoshino, Patch 37"], 0],
  ["West Fort Knot (F1)", "ออสเตรเลีย", "เนื้อเรื่อง MO 012", ["Floating Carrier Lv1", "Battery Unit Lv1", "Floating Carrier Lv2", "Battery Unit Lv2", "Hologram, Patch 61"], 0],
  ["Rainbow Valley", "ออสเตรเลีย", "เนื้อเรื่อง MO 014", ["Tar Cannon", "Solar Generator", "Mini Extra Battery", "Electrobiote", "Hologram, Patch 33"], 0],
  ["Animal Shelter", "ออสเตรเลีย", "เนื้อเรื่อง MO 015", ["Decoy Hologrenade", "Stealth Hologrenade", "BT Hologrenade", "Quokka", "Hologram, Patch 28"], 0],
  ["Rainy's Shelter", "ออสเตรเลีย", "เชื่อมพร้อม Animal Shelter (MO 015)", ["–", "–", "–", "–", "Hologram Rainy, Patch 68"], 0],
  ["Northern Environmental Observatory", "ออสเตรเลีย", "เนื้อเรื่อง MO 016", ["Porter Suit: Squares, Blood Boomerang", "Guidepost", "Utility Pouch", "Bell", "Hologram, Patch 65"], 0],
  ["F2 South Distribution Center", "ออสเตรเลีย", "เนื้อเรื่อง MO 019", ["Combat Boots, Sticky Cannon, Heavy Machine Gun", "Combat Power Gloves Lv1", "Combat Power Gloves Lv2", "Boxing Kangaroos", "Hologram, Patch 69"], 0],
  ["The Inventor", "ออสเตรเลีย", "ส่งสินค้าตกหล่นริมฝั่งใกล้เกาะ (เดินผ่านทาร์สีเหลือง หรือกระโดดลงจากโมโนเรล)", ["Otter Hood", "Stun Bomb", "Remote Stun Bomb", "Bola Stun Gun", "Hologram, Patch 63"], 1],
  ["The Dowser", "ออสเตรเลีย", "เนื้อเรื่อง MO 021", ["PCC Lv2, Zip-Line, Boost Skeleton Lv1", "Porter Suit: Desert Green", "Boost Skeleton Lv2", "Boost Skeleton Lv3", "Hologram, Patch 34"], 0],
  ["Heartman's Lab", "ออสเตรเลีย", "เนื้อเรื่อง MO 023", ["Extra Battery Lv1, Jump Ramp, Safe House", "Extra Battery Lv2", "Extra Battery Lv3", "Extra Battery Lv4", "Hologram Heartman, Patch 29"], 0],
  ["The Pizza Chef", "ออสเตรเลีย", "เนื้อเรื่อง MO 024", ["Machine Gun [MP] Lv1", "Rubber Pizza, ท่าคาราเต้ Striking", "Machine Gun [MP] Lv2, ท่า Kicking", "Knitted Cap, ท่า Slamming", "Pizza Chef's Suit และ Boots, Hologram"], 0],
  ["The Architect", "ออสเตรเลีย", "Sub Order 105 (จาก Pizza Chef)", ["Chiral Bridge", "Electric Trap", "APAS: Construction Speed Boost", "ช่วยซ่อมสิ่งก่อสร้างให้เรื่อย ๆ", "Hologram, Patch 40"], 1],
  ["The Data Scientist", "ออสเตรเลีย", "เนื้อเรื่อง MO 025", ["Porter Suit: AI Camo, Sneaking Boots, SL-LW Assault Rifle Lv1", "Nousagi Hat", "เพลง", "SL-LW Assault Rifle Lv2", "Hologram, Patch 27"], 0],
  ["The Motherhood", "ออสเตรเลีย", "เนื้อเรื่อง MO 026 (ประตูถามวันเกิดที่กรอกตอนเริ่มเกม)", ["–", "ลายฝัก BB", "High-Capacity Blood Bag", "Auto-Resuscitation Device", "Hologram The Doctor, Patch 38"], 0],
  ["The Pioneer", "ออสเตรเลีย", "หลัง MO 028 ดูของในซากทางเหนือของทางเข้า Motherhood", ["Deployable Shield", "Camel Hood", "ดอกไม้ไฟ (สนับสนุนจาก Magellan)", "Porter Suit: Desert Red", "Hologram, Patch 64"], 1],
  ["The Mechanic", "ออสเตรเลีย", "เนื้อเรื่อง MO 029", ["Coffin Board, Instant Camera", "Antigravity Unit, Additional Armor", "Mortar", "Rocket Launcher", "Hologram, Patch 59"], 0],
  ["East Fort Knot (F4)", "ออสเตรเลีย", "เนื้อเรื่อง MO 030", ["Bokka Skeleton Lv1", "Porter Suit: Snow, ถนน Lv2", "Bokka Skeleton Lv2", "Bokka Skeleton Lv3", "Hologram, Patch 39"], 0],
  ["The Chronobiologist", "ออสเตรเลีย", "เนื้อเรื่อง MO 032 (PowerPyx ระบุ MO 031)", ["Cryptobiote", "Chiral Tea", "Love Knot", "ป้าย Cryptobiote Roulette", "Hologram, Patch 36"], 0],
  ["The Ghost Hunter", "ออสเตรเลีย", "Sub Order 109 แล้ว 110 (รอกลางคืน ขับ Tri-Cruiser) · Lv2–5 ใช้ SO 111–114", ["Porter Suit: Woodland, Rocket Box [MP]", "–", "Phantom Gas Grenade", "Large Grenade Pouch", "Hologram, Patch 47 (ต้องเชื่อมสถานที่อื่นครบก่อน)"], 1],
  ["The Metagenomicist", "ออสเตรเลีย", "เนื้อเรื่อง MO 033", ["EX Capture Grenade", "Chiral Rodent Hat", "APAS: Chiral Crystal Yield Boost", "Chiral Spider Hat", "Hologram, Patch 55"], 0],
  ["F5 East Distribution Center", "ออสเตรเลีย", "เนื้อเรื่อง MO 034", ["Porter Suit: Junji Ito, Grenade Launcher, Cargo Catapult", "Absolute Boots", "LW Grenade Launcher", "Hologram Ludens Duck", "Hologram, Patch 1"], 0],
  ["The Fisherman", "ออสเตรเลีย", "Sub Order 116 · Lv5 ใช้ SO 117", ["RD Grenade Launcher", "Backpack Cover Lv1", "LW-RD Grenade Launcher", "Backpack Cover Lv2", "Hologram, Patch 48"], 1],
  ["The Adventurer", "ออสเตรเลีย", "เนื้อเรื่อง MO 036–037 · Lv2–5 ใช้ SO 118–121", ["Climbing Power Gloves Lv1", "Thermal Pad", "Climbing Power Gloves Lv2", "Porter Suit: Rescue", "Hologram, Patch 35 และ 46"], 0],
  ["Eastern Environmental Observatory", "ออสเตรเลีย", "เนื้อเรื่อง MO 038", ["Oxygen Mask", "Stabilizer Lv1", "Stabilizer Lv2", "Stabilizer Lv3", "Hologram, Patch 43"], 0],
  ["The Aeronautical Engineer", "ออสเตรเลีย", "Sub Order 122", ["Floating Sentry Gun, Cargo Catapult ดีขึ้น", "Blood Boomerang Lv2", "Goggles", "Jump Ramp ดีขึ้น", "Hologram, Patch 62"], 1],
  ["The Phantom Smith", "ออสเตรเลีย", "เนื้อเรื่อง MO 040", ["Chiral Shock Cannon", "Multirocket Launcher", "Santa Hat", "LW Multirocket Launcher", "Hologram, Patch 51"], 0],
  ["The Tar Therapist", "ออสเตรเลีย", "ส่งสินค้าตกหล่นรอบภูเขาใกล้ ๆ", ["Golden Hunters (อาวุธของ Magellan)", "Canteen Lv2", "ป้าย To Another World", "สี Emergency Yellow", "Hologram, Patch 44"], 1],
  ["South Fort Knot (F6)", "ออสเตรเลีย", "เนื้อเรื่อง MO 041", ["Chiral Cannon, Spiked Tires", "Active Defense System", "Electrical Defense Unit", "สี Grass Green", "Hologram, Patch 56"], 0],
  ["Southern Environmental Observatory", "ออสเตรเลีย", "เนื้อเรื่อง MO 043", ["–", "LW Machine Gun Lv1", "สี Blood Red", "LW Machine Gun Lv2", "Hologram, Patch 66"], 0],
  ["F7 North Distribution Center", "ออสเตรเลีย", "เนื้อเรื่อง MO 044", ["Quadruple Rocket Launcher", "Patch 5: Fragile Express", "LW Seven-Rocket Launcher", "สี Rainbow Purple", "Hologram, Patch 60"], 0],
  ["F8 Terminal Fort Knot", "ออสเตรเลีย", "เนื้อเรื่อง MO 046", ["–", "Patch 53", "สี Lightning Blue", "Patch 45", "Hologram, Patch 52"], 0],
  ["BPAS", "ออสเตรเลีย", "ส่งสินค้าตกหล่นรอบภูเขาใกล้ ๆ แล้วจะมีงานส่งโพสต์ขึ้นมา", ["APAS: Super Chiralium Extraction", "Super Balance Assistance", "Super Enhancement Switch", "Super Aim Assistance", "APAS: Super EM Plasma, Hologram"], 1],
  ["Mr. Impossible", "ออสเตรเลีย", "สินค้าตกหล่นในที่เข้าถึงยาก (หน้าผารอบ Tar Lake, ยอดเขาของ Aeronautical Engineer, เกาะเล็กทางตะวันตกของสะพานใกล้ F8) · Lv5 ใช้ SO 124 หลังจบเกม", ["สี Omnireflector", "สี Chiral Gold", "Red Mask Lv2", "Golden Mask Lv2", "Chiral Sculpture, Hologram"], 1]
];
// [ชื่อ, ระดับ P/G/S/B, วิธีได้, ออนไลน์]
const TR = [
  ["Homo Liberans: The Savior of Humanity", "P", "ได้ถ้วยรางวัลอื่นครบทั้งหมด", 1],
  ["\"Lou? Can you hear me? Can you see me?\"", "B", "เนื้อเรื่อง ตอนที่ 1", 0],
  ["\"Time to Start a New Journey\"", "B", "เนื้อเรื่อง ตอนที่ 2", 0],
  ["\"Help us Bring Australia into the Network\"", "B", "เนื้อเรื่อง ตอนที่ 3", 0],
  ["\"We'll Show the World the Hope in Your Rain\"", "B", "เนื้อเรื่อง ตอนที่ 4", 0],
  ["\"Did He Say Nirvana?\"", "B", "เนื้อเรื่อง ตอนที่ 5", 0],
  ["\"To Our Little Family\"", "B", "เนื้อเรื่อง ตอนที่ 6", 0],
  ["\"Sam the Man—In the Dark About Everything\"", "B", "เนื้อเรื่อง ตอนที่ 7", 0],
  ["\"His Name is Neil. Neil Vana\"", "B", "เนื้อเรื่อง ตอนที่ 8", 0],
  ["\"I Don't Break That Easily\"", "B", "เนื้อเรื่อง ตอนที่ 9", 0],
  ["\"You Will Never, Ever Be Alone\"", "B", "เนื้อเรื่อง ตอนที่ 10", 0],
  ["\"Keep Lou Safe…\"", "B", "เนื้อเรื่อง ตอนที่ 11", 0],
  ["\"To Help You Find the Strength to Carry On\"", "B", "เนื้อเรื่อง ตอนที่ 12", 0],
  ["\"To Forsake Our Flesh and Our Freedom\"", "B", "เนื้อเรื่อง ตอนที่ 13", 0],
  ["\"We Have to Get Tomorrow Back\"", "B", "เนื้อเรื่อง ตอนที่ 14", 0],
  ["\"I'll Always Be With You\"", "B", "เนื้อเรื่อง ตอนที่ 15", 0],
  ["\"Death Can't Tear Us Apart\"", "S", "เนื้อเรื่อง ตอนที่ 16 (จบเกม)", 0],
  ["Standard Porter", "B", "ทำ Standard Order สำเร็จ 1 ครั้ง", 0],
  ["Seasoned Porter", "G", "ได้แรงก์ S ใน Standard Order ต่างงานกัน 30 งาน (ส่งของ 10, กู้ของ 10, กำจัดหรือทำลาย 10) ต้องตั้งระดับ Casual ขึ้นไปก่อนรับงาน เซฟทันทีหลังรับงานเผื่อต้องโหลดใหม่ งานกำจัดหรือทำลายใช้ฟิลเตอร์ “Seasoned Porter” ในแท็บ Standard Order", 0],
  ["Helping People to Connect", "B", "ทำ Aid Request สำเร็จ 1 ครั้ง (NPC หรือผู้เล่น)", 0],
  ["Promising Signs", "B", "ปักป้าย Online Aid Request (เมนูป้าย กดลูกศรลง) ถ้าเล่นออฟไลน์ให้ปักใกล้สิ่งก่อสร้างที่อัปเกรดได้", 1],
  ["My First Structure", "B", "สร้างสิ่งก่อสร้างชิ้นแรก", 0],
  ["Master Builder", "B", "สร้างครบ 18 แบบ (ดูตารางในคลังข้อมูล แท็บสิ่งก่อสร้าง) ของที่สร้างจากเทอร์มินัล (บันได เสาสมอ Guidepost กับดักไฟฟ้า) ต้องนำไปวางในโลกด้วยจึงจะนับ เช็กได้ใน Structure Records", 0],
  ["Starting Point", "B", "เชื่อมสถานที่ด้วย Q-pid ครั้งแรก", 0],
  ["Keep on Connecting", "S", "เชื่อมสถานที่ครบทั้ง 42 แห่ง", 0],
  ["Connecting Hearts and Minds", "G", "ระดับการเชื่อมต่อ 5 ดาวครบทั้ง 42 แห่ง ทำเป็นอันรองสุดท้าย หลังจบเนื้อเรื่องและ Sub Order ทั้งหมด (Sub Order เป็นเงื่อนไขปลดล็อกหลายสถานที่) ใช้แท็บ Search ในเมนู Orders หางานที่ส่งไปยังสถานที่ที่ยังไม่เต็ม และใส่ APAS “Faster Order Preparation” ให้ Standard Order กลับมาเร็วขึ้น", 0],
  ["Self-Improvement", "B", "เปิดใช้ APAS Enhancement", 0],
  ["It's Like That", "B", "กดไลก์สิ่งก่อสร้าง (แตะทัชแพดฝั่งขวาใกล้สิ่งก่อสร้าง)", 0],
  ["A Life Well Liked", "B", "ได้ไลก์จากการทำภารกิจรวม 2,400 ขึ้นไป", 0],
  ["A Porter at Peak Popularity", "B", "ได้ไลก์จากการทำภารกิจรวม 50,000 ขึ้นไป", 0],
  ["My First Training Session", "B", "เล่น VR Training จบ 1 โปรแกรม", 0],
  ["A First Glimpse of the SSS", "B", "เปิดเมนู Social Strand Service ครั้งแรก", 0],
  ["Making It Your Own", "B", "ตั้งผนังห้องส่วนตัวเป็นภาพจาก Photo Mode (ห้องที่ไม่ใช่ใน Magellan)", 0],
  ["Creature Comforter", "B", "ส่งสัตว์ป่าที่ไม่ได้อยู่ในภารกิจไปที่ Animal Shelter (หลัง MO 015)", 0],
  ["Rare Specimen Rescuer", "B", "ส่งสัตว์เผือกไปที่ Animal Shelter ง่ายสุดคือจิงโจ้เผือกที่มุมตะวันตกเฉียงใต้ของทะเลทรายแดง (ตะวันตกเฉียงเหนือของ The Data Scientist) เป็นสินค้าไซซ์ XXL ตำแหน่งสัตว์เผือกอื่นดูในแท็บ Milestones", 0],
  ["Road Restorer", "B", "ซ่อมถนน 1 ช่วงด้วย Auto-Paver", 0],
  ["Dig, Dig, Dig!", "B", "ฟื้นฟูเหมือง 3 แห่ง", 0],
  ["Rail Restorer", "B", "ซ่อมโมโนเรลครบ 1 สาย", 0],
  ["Emergency Worker", "B", "ซ่อมสิ่งก่อสร้างที่มีไอคอนค้อนสีเหลือง (มักต้องใช้ Chiral Crystal) แผ่นดินไหวจาก Gate Quake ทำให้สิ่งก่อสร้างเสียหายบ่อยที่สุด", 0],
  ["Spring into Life", "B", "ขุดบ่อน้ำร้อนบ่อแรกด้วย Hot Spring Digger (ได้จาก Hydrologist ที่ Heartman's Lab) ดูแท็บของสะสม", 0],
  ["Written in the Stars", "B", "แช่บ่อน้ำร้อนตอนกลางคืนท้องฟ้าโปร่ง แล้วเลือก \"Look at the Stars\" (กด L1 ค้างแล้วมองฟ้า)", 0],
  ["Porters Make the World Go Round", "B", "หยิบของจากพอร์เตอร์ NPC (เริ่มเจอหลัง MO 012 มักอยู่หน้าศูนย์กระจายสินค้า) แล้ววางของให้เขา ต้องเป็นอุปกรณ์หรืออาวุธ ไม่รับสินค้าส่งทั่วไป", 0],
  ["A Private Show!", "B", "เปิดเพลง \"Horizon Dreamer\" ในห้องบน Magellan แล้วรับชมการแสดงของดอลล์แมน", 0],
  ["So YOU'RE the Pizza Chef!", "B", "ทำ SO 105 ให้จบ แล้วหลัง MO 028 ไปเก็บสินค้าตกหล่น “Pizza Chef's Misanga” ที่แคมป์ศัตรูตะวันออกเฉียงเหนือของ The Pizza Chef หรือทางตะวันออกของ The Data Scientist แล้วนำไปส่ง พกอาวุธไปด้วย", 0],
  ["Showdown at the Tar Lake", "S", "SO 117 ของ The Fisherman (ระดับ 4) ไปเขต BT ในทะเลทรายตะวันออกเฉียงเหนือ จับ Catcher รูปโลมา Delphis ด้วย EX Capture Grenade ตอน HP แดง แล้วใช้ Coffin Board ไปกลาง Tar Lake เรียก Delphis ออกมาเพื่อล่อ Lord of the Tar Lake", 0],
  ["The Headless Riders Unmasked", "B", "SO 109 แล้ว SO 110 ของ The Ghost Hunter ต้องขับ Tri-Cruiser ไปจุดที่กำหนดตอนกลางคืน แล้วเข้าใกล้ Auto-Paver สีแดง จะเข้ามินิเกม ปราบหัวหน้าอัศวินไร้หัวที่เรืองแสงสีฟ้าและลูกสมุน", 0],
  ["Savior of Terminal Fort Knot", "S", "ป้องกัน Voidout ที่ Terminal Fort Knot", 0],
  ["The Scars Left by the Giants", "S", "ไปถึงหลุม F3 Crater (ใช้ Coffin Board หรือ Sub Order 121)", 0],
  ["The Real Story of the Ghost Hunter", "B", "หลังจบเกม เปิด Drawbridge Q-pid แล้วลองส่งของให้ The Ghost Hunter", 0],
  ["BT's Best Friend", "B", "จับ BT ใหญ่ด้วย EX Capture Grenade (หลัง MO 033)", 0],
  ["Conqueror of the Golden CC", "B", "ปราบหนูไครัลสีทองที่ปนอยู่ในฝูง เข้าใกล้แล้วมันจะหายไป ต้องยิงจากระยะไกล ลองหาฝูงใกล้ Animal Shelter หรือ South Edge Mine (สุ่มเกิด)", 0],
  ["A Premier Porter", "S", "Porter Grade 40 ขึ้นไปครบทั้ง 5 สาย ทำเป็นถ้วยสุดท้าย · Porter: ส่งของหนักและใหญ่ · Combat: สู้ Ghost Mech, BT หรือยึดแคมป์ศัตรู · Stealth: เก็บของในเขตศัตรูโดยไม่ถูกเห็น ใช้อาวุธ SL ตัดสายสะดือ BT แฮ็กตู้ MULE แบบเงียบ · Servicemanship: ตอบ Aid Request คืนสินค้าตกหล่น ช่วยซ่อมสิ่งก่อสร้าง · Bridge Link: สร้างและอัปเกรดถนน สิ่งก่อสร้างของผู้เล่นอื่น ป้ายช่วยเหลือ บริจาคของเข้าตู้ร่วม (เล่นออฟไลน์ก็ทำได้ด้วยการเทวัสดุให้ถนนและเหมือง)", 1],
  ["Compulsive Cargo Carrier", "B", "ส่งสินค้าสะสม 500 ชิ้น", 0],
  ["Heavy Lifter", "B", "ส่งสินค้าสะสม 2 ตัน (2,000 กก.)", 0],
  ["Long-Distance Lugger", "B", "เดินทางสะสม 80 กม.", 0]
];
// บ่อน้ำร้อน: [ชื่อ, ที่ตั้ง, ผล, ต้องขุด, รางวัลจาก Hydrologist, แหล่งที่ระบุต่างกัน]
// แหล่ง: GameRant และ Beebom (ทั้งสองแหล่งบอกตำแหน่งต่างกันบางบ่อ)
const HS = [
  ["Miracle Spring", "ด้านนอก The Motherhood (ทางตะวันตก)", "ฟื้นพลังชีวิตและสแตมินา", 0, "–", "Beebom บอกว่าไม่มีผลพิเศษ"],
  ["Heartman's Spring", "ในอาคารสีขาวของ Heartman's Lab", "เพิ่มสแตมินา", 0, "ข้อมูล Hot Spring Digger (PCC Lv2)", ""],
  ["Chiral Spring", "ทางตะวันออกของเหมืองใกล้ F3 Crater (ตะวันออกเฉียงเหนือของ The Dowser)", "เพิ่มน้ำหนักบรรทุก", 1, "Chiral Tea (เพิ่มสแตมินา)", "Beebom: บนสันเขาระหว่าง The Dowser กับ Heartman's Lab"],
  ["Healing Spring", "ทางเหนือของ Animal Shelter", "ฟื้นพลังชีวิตและสแตมินา", 1, "Apples (ฟื้นตัวเร็วขึ้น)", "Beebom: ตะวันตกเฉียงเหนือ ริมหน้าผา และฟื้นแค่สแตมินา"],
  ["Digestive Spring", "ตะวันออกเฉียงเหนือของ The Lone Commander บนหน้าผาเหนือ Tar Lake", "เพิ่มผลของเครื่องดื่มและ Cryptobiote", 1, "Tangerines", ""],
  ["Metallic Spring", "ทางเหนือของ The Aeronautical Engineer", "ซ่อมกล่องสินค้าที่วางไว้ในบ่อ", 1, "Yuzu (ทนหนาว)", "Beebom: ที่ราบบนภูเขา ตะวันตกเฉียงใต้ของ The Chronobiologist"],
  ["Clairvoyant Spring", "บนภูเขาทางตะวันออกของ Eastern Environmental Observatory", "มองเห็นสิ่งของรอบตัวได้ง่ายขึ้น", 1, "Ludens Ducks", ""],
  ["Recharging Spring", "ทางเหนือของ BPAS (ตะวันออกเฉียงเหนือของ The Adventurer)", "ชาร์จแบตเตอรี่ของแซม", 1, "Eucalyptus Leaves (สแตมินาฟื้นเร็วขึ้น)", ""],
  ["Tar Spring", "ทางเหนือของ South Fort Knot (F6)", "BT ตรวจจับแซมได้ยากขึ้น", 1, "Sweet Flag Leaves", "Beebom: ทางใต้ของ The Tar Therapist"]
];
// ทิศของบ่อเทียบกับจุดสังเกตที่ใกล้ที่สุด (ตามคำบรรยายของ GameRant) เรียงตาม HS — C = อยู่ภายในจุดสังเกต
const POS = [["The Motherhood", "W"], ["Heartman's Lab", "C"], ["The Dowser", "NE"], ["Animal Shelter", "N"], ["The Lone Commander", "NE"], ["The Aeronautical Engineer", "N"], ["Eastern Environmental Observatory", "E"], ["BPAS", "N"], ["South Fort Knot (F6)", "N"]];
const DIR = { N: ["เหนือ", -90], NE: ["ตะวันออกเฉียงเหนือ", -45], E: ["ตะวันออก", 0], SE: ["ตะวันออกเฉียงใต้", 45], S: ["ใต้", 90], SW: ["ตะวันตกเฉียงใต้", 135], W: ["ตะวันตก", 180], NW: ["ตะวันตกเฉียงเหนือ", -135], C: ["ภายใน", 0] };
// เหมือง: [ชื่อ, วัสดุ, ขนาด, ที่ตั้ง, ค่าใช้งาน Lv1, สายโมโนเรล, จุดสังเกต, ทิศ] — แหล่ง: PowerPyx, GameRant (เรียงตามลำดับที่ซ่อมได้ในเนื้อเรื่องของ PowerPyx)
const MINES = [
  ["Smoke Hill Mine", "Ceramics", "เล็ก", "เหนือ The Government's Base และตะวันออกของ Western Environmental Observatory · ซ่อมใน Sub Order 104", "800 CC → Ceramics 960", "", "The Government's Base", "N"],
  ["Mine North of F1", "Special Alloys", "ใหญ่", "ชายฝั่งตะวันตก เหนือ West Fort Knot (F1) เล็กน้อย · ซ่อมใน Main Order 013", "2,000 CC → Special Alloys 4,800", " Northwest", "West Fort Knot (F1)", "N"],
  ["Mine North of Tar Lake", "Ceramics", "ใหญ่", "ตะวันออกของ Northern Environmental Observatory · ซ่อมได้ช่วงเจอ The Dowser (MO 021)", "1,600 CC → Ceramics 3,200", " Trans-Crater", "Northern Environmental Observatory", "E"],
  ["Twin Valley Mine", "Chemicals", "เล็ก", "อยู่ในแคมป์ศัตรู ตามถนนไปทางตะวันออกจาก F2 South Distribution Center เลย Auto-Paver 03-04", "1,200 CC → Chemicals 720", "", "F2 South Distribution Center", "E"],
  ["Mine Near F3 Crater", "Resins", "ใหญ่", "ฝั่งตะวันตกของคาบสมุทรยาว ทางตะวันตกของทะเลสาบปล่องภูเขาไฟริมชายฝั่งเหนือ", "1,000 CC → Resins 3,200", " Northwest", "F3 Crater", "W"],
  ["Northeastern Mine", "Metals", "ใหญ่", "ขอบเหนือของโอเอซิสในทะเลทรายตะวันออกเฉียงเหนือ ตะวันตกเฉียงเหนือของ The Motherhood", "1,200 CC → Metals 4,800", " East Coast", "The Motherhood", "NW"],
  ["Savanna Mine", "Special Alloys", "เล็ก", "เกาะเล็กฝั่งตะวันออก ระหว่างทะเลทรายเหนือกับภูเขาใต้ ใกล้ The Ghost Hunter และ East Fort Knot", "900 CC → Special Alloys 2,400", "", "The Ghost Hunter", "NE"],
  ["Mine North of F6", "Resins", "ใหญ่", "ชายฝั่งตะวันออกเฉียงใต้ ตามโมโนเรลลงใต้จาก East Fort Knot หรือเดินลงใต้จาก The Tar Therapist", "1,000 CC → Resins 3,840 (ราคาที่ Lv2)", " East Coast", "The Tar Therapist", "S"],
  ["South Edge Mine", "Metals", "เล็ก", "ใต้ Southern Environmental Observatory หรือตามถนนไปตะวันตกเฉียงใต้จาก South Fort Knot · มักได้ช่วงท้ายเกม", "600 CC → Metals 1,200", "", "Southern Environmental Observatory", "S"]
];
// ถนน: [เลขสาย, จำนวน Auto-Paver, ต้นทาง, ผ่าน, ปลายทาง] — รหัสและจำนวนจากรายการของ Wand (57 จุด) เส้นทางจาก VideoGamer และ GameRant
const ROADS = [
  ["01", 11, "West Fort Knot (F1) ขอบตะวันออกเฉียงใต้", "", "F5 East Distribution Center (ใต้เทือกเขาหิมะ)"],
  ["02", 11, "West Fort Knot (F1) มุมตะวันออกเฉียงเหนือ", "Rainbow Valley, Animal Shelter และแยกไป Northern Environmental Observatory", "F2 South Distribution Center"],
  ["03", 14, "F2 South Distribution Center", "Twin Valley Mine, The Data Scientist, Savanna Mine", "East Fort Knot (F4)"],
  ["04", 5, "จุดแยกที่ Paver 03-08 ใกล้ The Data Scientist", "The Pioneer", "Northeastern Mine"],
  ["05", 7, "East Fort Knot (F4)", "ชายฝั่งตะวันออกเฉียงใต้", "South Fort Knot (F6)"],
  ["06", 6, "South Fort Knot (F6)", "Southern Environmental Observatory", "F7 North Distribution Center"],
  ["07", 3, "สายแยกจาก AUS-06", "ชายฝั่งตะวันตกเฉียงใต้", "Terminal Fort Knot (F8)"]
];
// Paver ที่คู่มือระบุตำแหน่งหรือเงื่อนไขไว้
const PNOTE = { "01-09": "ช่วงตะวันตกของ F5 ปลดล็อกปลายตอนที่ 8", "01-10": "ช่วงตะวันตกของ F5 ปลดล็อกปลายตอนที่ 8", "03-04": "Twin Valley Mine อยู่ถัดจากจุดนี้", "03-08": "ใกล้ The Data Scientist จุดแยกไป AUS‑04" };
const apCodes = ([h, n]) => Array.from({ length: n }, (_, k) => `${h}-${String(k + 1).padStart(2, "0")}`);
const AP_ALL = ROADS.flatMap(apCodes);
// จำนวนวัสดุของ Auto-Paver แต่ละจุด [Chiral Crystal, Metals, Ceramics] — จากหมุดบนแผนที่ Wand (null = NPC สร้างให้แล้ว)
// 02-02 อ่านจากหมุดที่ Wand ตั้งชื่อซ้ำเป็น 02-01
const AP_COST = {"01-01":[600,1500,1600],"01-02":[300,800,320],"01-03":[1000,500,760],"01-04":[1000,1000,640],"01-05":[700,2000,2800],"01-06":[1000,2200,3840],"01-07":[1100,3600,5120],"01-08":[2000,6000,6400],"01-09":[2000,5700,6840],"01-10":[1700,5200,4480],"01-11":[950,2400,3840],"02-01":[750,1600,1920],"02-02":[800,2000,2560],"02-03":[1800,3600,4480],"02-04":[2800,4000,3200],"02-05":[1400,3250,3000],"02-06":[1250,2000,2560],"02-07":[1650,2750,2800],"02-08":[700,1600,1920],"02-09":[1200,2500,2560],"02-10":[1150,2750,2800],"02-11":[500,1000,1520],"03-01":[750,1600,1920],"03-02":[800,2000,2100],"03-03":[1000,2300,2500],"03-04":[300,400,320],"03-05":[400,1600,220],"03-06":[1000,2550,2700],"03-07":[1100,2800,2900],"03-08":[1200,2600,3200],"03-09":[1400,2700,3500],"03-10":[1600,2800,4000],"03-11":[1500,3300,4300],"03-12":[1500,3300,4300],"03-13":[1300,3800,4700],"03-14":[1400,2700,3500],"04-01":[1250,2000,2560],"04-02":[1650,2750,2800],"04-03":[1400,3250,3000],"04-04":[1650,2750,2800],"04-05":[1000,1100,1220],"05-01":[1400,1700,2460],"05-02":[1500,2000,2800],"05-03":[1650,2750,2800],"05-04":null,"05-05":[1650,2800,2800],"05-06":[1700,2400,2800],"05-07":[600,2000,2200],"06-01":[1650,2000,2560],"06-02":[1650,1750,2800],"06-03":[1650,2750,2800],"06-04":[1400,2900,3000],"06-05":[1800,3600,4480],"06-06":[2150,4800,5120],"07-01":[1920,3500,4800],"07-02":[1890,2400,3520],"07-03":[1370,2800,3840]};
const fmt = n => n.toLocaleString("en-US");
// ประมาณการค่าอัปเกรดถนน Lv2 (ไม่ใช่ข้อมูลจริง): 1.5–2 เท่าของค่าสร้าง Lv1 โดย Chemicals แทน Metals
// 1.5 = อัตราส่วนความทนทาน Lv2/Lv1 (2,250/1,500) · 2 = อัตราส่วนค่าอัปเกรด/ค่าสร้างของ Bridge และ Safe House (1.67–2)
const LV2_LO = 1.5, LV2_HI = 2;
const r100 = n => Math.round(n / 100) * 100;
const lv2Txt = t => `Chiral Crystal ${fmt(r100(t[0] * LV2_LO))}–${fmt(r100(t[0] * LV2_HI))} · Chemicals ${fmt(r100(t[1] * LV2_LO))}–${fmt(r100(t[1] * LV2_HI))} · Ceramics ${fmt(r100(t[2] * LV2_LO))}–${fmt(r100(t[2] * LV2_HI))}`;
const apSum = codes => codes.reduce((t, c) => AP_COST[c] ? t.map((v, i) => v + AP_COST[c][i]) : t, [0, 0, 0]);
// ที่ตั้งของ Facility หลัก 14 แห่งในออสเตรเลีย (รายชื่อจาก Wand) เทียบกับจุดสังเกต รวบรวมจากคู่มือเหมือง บ่อน้ำร้อน ถนน และโมโนเรล
// [คำบรรยาย, จุดสังเกตสำหรับเข็มทิศ, ทิศของสถานที่เทียบกับจุดสังเกต] — จุดสังเกตเป็น null เมื่อคู่มือไม่ได้ระบุทิศ
const LOC = {
  // แหล่ง: GameRant (Every Prepper & Facility Location in Australia), คู่มือ Steam (100% Achievements Guide), คู่มือเหมือง บ่อน้ำร้อน ถนน และโมโนเรล
  // [คำบรรยาย, จุดสังเกตสำหรับเข็มทิศ, ทิศของสถานที่เทียบกับจุดสังเกต] — จุดสังเกตเป็น null เมื่อไม่มีทิศที่ยืนยันได้
  "The Artist": ["เม็กซิโก ขึ้นเนินชันทางตะวันตกเฉียงเหนือของ C1 South Distribution Center ที่พักอยู่บนยอดทาง สินค้าตกหล่นของเธอเริ่มเจอหลังไปถึง C1 South Distribution Center", "C1 South Distribution Center", "NW"],
  "Ciudad Nudo del Norte (C1)": ["เม็กซิโก จุดเริ่มต้นและศูนย์กลางของเม็กซิโก (Knot City แห่งแรก) Villa Libre อยู่ทางตะวันตกเฉียงเหนือ ส่วน C1 South Distribution Center อยู่ทางตะวันตกข้ามหุบเขา มีเขต BT ทางตะวันออกเฉียงเหนือและทางใต้", "C1 South Distribution Center", "E"],
  "Villa Libre": ["เม็กซิโก หมู่บ้านห่างไกลของผู้สูงอายุ ทางตะวันตกเฉียงเหนือของ Ciudad Nudo del Norte (C1) มีแคมป์โจรทางตะวันออกเฉียงใต้", "Ciudad Nudo del Norte (C1)", "NW"],
  "C1 South Distribution Center": ["เม็กซิโก ทางตะวันตกของ Ciudad Nudo del Norte ข้ามหุบเขาไป (หลังจาก Villa Libre ให้กลับมาที่ C1 แล้วมุ่งตะวันตก)", "Ciudad Nudo del Norte (C1)", "W"],
  "Former Geophysics Research Lab": ["เม็กซิโก ตะวันตกเฉียงเหนือของ C1 South Distribution Center เป็นจุดสุดท้ายในเม็กซิโกก่อนไป Plate Gate สู่ออสเตรเลีย มีเขต BT ทางเหนือของห้องแล็บ", "C1 South Distribution Center", "NW"],
  "The Bokka": ["เม็กซิโก ตะวันตกเฉียงใต้ของ Ciudad Nudo del Norte (คู่มือ Steam ว่าทางตะวันตกของ C1 และตะวันออกเฉียงใต้ของ Villa Libre) ไปได้หลังเชื่อม C1 South Distribution Center แล้วเจอสินค้าตกหล่นของเขา", "Ciudad Nudo del Norte (C1)", "SW"],
  "The Government's Base": ["ทางตะวันออกเฉียงเหนือของ Plate Gate เล็กน้อย ในออสเตรเลียตะวันตกเฉียงใต้ และทางใต้ของ Smoke Hill Mine เป็นสถานที่แรกที่เชื่อมหลังข้ามมาออสเตรเลีย (MO 009)", "Plate Gate", "NE"],
  "Western Environmental Observatory": ["ตะวันตกเฉียงใต้ของทวีป ทางตะวันตกของ Smoke Hill Mine (เหมืองนี้อยู่ทางเหนือของ The Government's Base)", "Smoke Hill Mine", "W"],
  "The Lone Commander": ["ตะวันออกเฉียงใต้ของ The Government's Base ใกล้ Tar Lake และทางตะวันตกเฉียงใต้ของ Digestive Spring ที่อยู่บนหน้าผาเหนือทะเลสาบ", "The Government's Base", "SE"],
  "The Musician": ["ขอบตะวันตกของปล่องภูเขาไฟขนาดใหญ่ ซึ่งอยู่ทางตะวันออกของเส้นทางช่วงแรกในออสเตรเลีย ไปถึงต่อจาก Western Environmental Observatory ใน MO 011", null, null],
  "West Fort Knot (F1)": ["กลางชายฝั่งตะวันตกของออสเตรเลีย ทางใต้ของ Mine North of F1 จุดเริ่มถนน AUS-01 และ AUS-02 และสถานีต้นทางโมโนเรลสาย Northwest", "Mine North of F1", "S"],
  "The Inventor": ["บนเกาะเล็กนอกชายฝั่งตะวันตก ทางเหนือของ Mine North of F1 เดินข้ามทาร์สีเหลือง หรือกระโดดลงจากโมโนเรลไปถึงได้ สินค้าตกหล่นอยู่บนหาดทางเหนือของเกาะ", "Mine North of F1", "N"],
  "Rainbow Valley": ["ตามแม่น้ำไปทางตะวันออกเฉียงเหนือจาก West Fort Knot เข้าเขตหุบเขาไม่นานก็ถึง ถนน AUS-02 วิ่งผ่าน", "West Fort Knot (F1)", "NE"],
  "Rainy's Shelter": ["ฝั่งตรงข้ามแม่น้ำจาก Rainbow Valley เรนนี่จะส่งข้อความ SSS มาบอกว่ามีคนอยู่ในที่พักเดิมของเธอ", null, null],
  "Animal Shelter": ["ทางเหนือของ Rainbow Valley ใกล้สุดหุบเขาก่อนออกสู่ที่ราบหินสีดำ และทางใต้ของ Healing Spring ถนน AUS-02 ผ่านใกล้ ๆ", "Rainbow Valley", "N"],
  "Northern Environmental Observatory": ["ทางตะวันตกของ Mine North of Tar Lake ถนน AUS-02 มีทางแยกมาที่นี่", "Mine North of Tar Lake", "W"],
  "F2 South Distribution Center": ["ทางตะวันตกของ Northern Environmental Observatory เล็กน้อย ปลายทางถนน AUS-02 ต้นทาง AUS-03 และเป็นสถานีของโมโนเรลสาย Northwest", "Northern Environmental Observatory", "W"],
  "The Dowser": ["ริมชายฝั่งมุมตะวันตกเฉียงเหนือของออสเตรเลีย ทางตะวันตกเฉียงใต้ของ Chiral Spring", "Chiral Spring", "SW"],
  "The Architect": ["ตะวันออกเฉียงเหนือของ Northern Environmental Observatory บนเนินใหญ่ใกล้น้ำตก ใกล้ Twin Valley Mine (คู่มือ Steam ว่าทางตะวันออก)", "Northern Environmental Observatory", "NE"],
  "Heartman's Lab": ["บนเนินริมชายฝั่งเหนือ มองเห็นขอบตะวันตกของเขตทะเลทราย มี Heartman's Spring อยู่ในอาคารสีขาว และเป็นที่อยู่ของ Hydrologist", "Heartman's Spring", "C"],
  "The Pizza Chef": ["ทางใต้ของ Heartman's Lab ฝั่งตรงข้ามของแคมป์ศัตรูขนาดใหญ่", "Heartman's Lab", "S"],
  "The Data Scientist": ["ริมถนน AUS-03 ใกล้ Paver 03-08 จุดแยกไป AUS-04 เป็นจุดสุดท้ายก่อนเข้าทะเลทรายทางตะวันออกเฉียงเหนือ จิงโจ้เผือกอยู่ทางตะวันตกเฉียงเหนือของที่นี่", null, null],
  "The Motherhood": ["กลางพื้นที่สีเขียวใจกลางทะเลทราย ทางตะวันออกเฉียงใต้ของ Northeastern Mine มี Miracle Spring อยู่ด้านนอกฝั่งตะวันตก", "Northeastern Mine", "SE"],
  "The Pioneer": ["ขอบตะวันตกเฉียงเหนือของเขตทะเลทราย ทางตะวันตกของ The Motherhood ริมถนน AUS-04 ที่ไป Northeastern Mine", "The Motherhood", "W"],
  "The Mechanic": ["ขอบตะวันออกของเขตทะเลทราย ทางเหนือของจุดสร้าง Jump Ramp ที่อยู่ตะวันออกของเกาะ Savanna (Aid Request 50)", null, null],
  "East Fort Knot (F4)": ["ทางตะวันออกเฉียงใต้ของ Savanna Mine ปลายทางถนน AUS-03 ต้นทาง AUS-05 และเป็นสถานีโมโนเรลสาย East Coast จากที่นี่เส้นทางเข้าสู่เทือกเขา", "Savanna Mine", "SE"],
  "The Chronobiologist": ["ขอบตะวันตกเฉียงเหนือของเทือกเขา ตะวันออกเฉียงใต้ของ The Pizza Chef ทางใต้ของ The Data Scientist และตะวันตกเฉียงใต้ของ The Ghost Hunter", "The Data Scientist", "S"],
  "The Ghost Hunter": ["เชิงเขาทางตะวันออกเฉียงเหนือของ The Chronobiologist และทางตะวันตกเฉียงใต้ของ Savanna Mine", "The Chronobiologist", "NE"],
  "The Metagenomicist": ["บนขอบตะวันออกเฉียงเหนือของปล่องภูเขาไฟ ฝั่งตะวันตกของเทือกเขา เดินลงใต้จาก The Architect ผ่าน Mine North of Tar Lake จะเจอก่อนลงไปทะเลสาบ", "Mine North of Tar Lake", "S"],
  "The Fisherman": ["ริมฝั่งเหนือของ Tar Lake ฝั่งตะวันตกของเทือกเขา ตะวันตกเฉียงใต้ของ The Metagenomicist เล็กน้อย (คู่มือ Steam ว่าทางตะวันออกของ Rainbow Valley บนขอบปล่องภูเขาไฟ)", "The Metagenomicist", "SW"],
  "F5 East Distribution Center": ["บนขอบตะวันออกเฉียงใต้ของปล่องภูเขาไฟ ตรงกับเชิงเขาฝั่งตะวันตกเฉียงใต้ ใต้เทือกเขาหิมะ ปลายทางของถนน AUS-01 และเป็นสถานีโมโนเรลสาย Trans-Crater", null, null],
  "The Adventurer": ["ขอบใต้สุดของเทือกเขาหิมะ ทางตะวันตกเฉียงใต้ของ Recharging Spring", "Recharging Spring", "SW"],
  "Eastern Environmental Observatory": ["ใต้ยอดเขากลางเทือกเขาเล็กน้อย ฝั่งเหนือ และทางตะวันตกของ Clairvoyant Spring", "Clairvoyant Spring", "W"],
  "The Phantom Smith": ["ทางตะวันออกของ Eastern Environmental Observatory ลงเนินไปเล็กน้อย เป็นจุดแรกของช่วงที่สองในเทือกเขา", "Eastern Environmental Observatory", "E"],
  "The Aeronautical Engineer": ["บนยอดเขาที่ไปถึงยาก ตะวันตกเฉียงเหนือของ Eastern Environmental Observatory ไม่ไกล ควรสร้าง Zip-Line ต่อจากหอสังเกตการณ์ และทางใต้ของ Metallic Spring (ตาม GameRant)", "Eastern Environmental Observatory", "NW"],
  "South Fort Knot (F6)": ["เชิงเขามุมตะวันออกเฉียงใต้ของเทือกเขา ชายฝั่งตะวันออกเฉียงใต้ ทางใต้ของ Mine North of F6 ปลายทาง AUS-05 ต้นทาง AUS-06 และปลายทางโมโนเรลสาย East Coast", "Mine North of F6", "S"],
  "The Tar Therapist": ["ซ่อนอยู่ในกองหินที่เชิงเขาฝั่งตะวันออก เดินลงใต้จาก East Fort Knot จะเจอก่อนถึง Mine North of F6 (Beebom ว่า Tar Spring อยู่ทางใต้ของที่นี่)", "Mine North of F6", "N"],
  "Southern Environmental Observatory": ["ตะวันตกเฉียงใต้ของ South Fort Knot (F6) และทางเหนือของ South Edge Mine ถนน AUS-06 มีทางแยกขึ้นมาที่นี่", "South Fort Knot (F6)", "SW"],
  "F7 North Distribution Center": ["อยู่ทางใต้ของทวีปแม้ชื่อจะเป็น North ทางตะวันตกเฉียงเหนือของ Southern Environmental Observatory ปลายทางของถนน AUS-06", "Southern Environmental Observatory", "NW"],
  "BPAS": ["ในเทือกเขา ตะวันตกเฉียงใต้ของ F7 North Distribution Center (คู่มือ Steam ว่าทางตะวันออกของ The Adventurer) สินค้าตกหล่นของ BPAS อยู่ริมชายฝั่งใต้ใกล้น้ำแข็งลอย", "F7 North Distribution Center", "SW"],
  "Mr. Impossible": ["บนหน้าผาหินทางตะวันตกของโรงงานอาวุธแห่งที่สองใกล้ทะเลสาบทาร์ (คู่มือ Steam ว่าทางตะวันออกของ The Lone Commander) สินค้าตกหล่นเริ่มต้นอยู่ชายฝั่งใต้รอบน้ำแข็งลอย", null, null],
  "F8 Terminal Fort Knot": ["ปลายใต้สุดของแผนที่ ปลายทางของถนน AUS-07 ที่เลียบชายฝั่งตะวันตกเฉียงใต้ และสถานีต้นทางโมโนเรลสาย Trans-Crater ต้องทำ Sub Order ของ The Ghost Hunter ให้ครบเพื่อเข้าที่นี่ได้หลังจบเกม · ทางเข้าเมืองคือ F8 Delivery Depot (Wand อธิบายว่า “The entrance to the F8”) อยู่ใกล้ชายฝั่งใต้ ทางตะวันออกเฉียงใต้ของโรงงาน Ghost Mech ที่ปลายถนนลงใต้", "Ghost Mech Factory", "SE"]
};
// Construction Request ในออสเตรเลีย 19 จุด — แหล่ง: คู่มือ Steam "100% Completion Milestones Guide" (Aid Request ประเภท Structure)
// [เลขในคู่มือ, สิ่งก่อสร้าง, คำขอ, ผู้ขอ, ที่ตั้ง, จุดสังเกต, ทิศจากจุดสังเกต]
const CR = [
  [13, "Generator", "สร้างเครื่องปั่นไฟไว้ป้องกันตัว", "Western Environmental Observatory", "ใกล้หอสังเกตการณ์ เดินลงใต้ไปไม่กี่ก้าว", "Western Environmental Observatory", "S"],
  [16, "Climbing Anchor", "ปักเสาสมอปีนเขา", "The Lone Commander", "ตะวันออกของ The Government's Base บนหน้าผาเล็ก ๆ", "The Government's Base", "E"],
  [20, "Bridge", "สร้างสะพานให้พอร์เตอร์ด้วยกัน", "West Fort Knot (F1)", "ตะวันออกของ West Fort Knot ใกล้มาก", "West Fort Knot (F1)", "E"],
  [30, "Timefall Shelter", "สร้างที่หลบฝนให้สัตว์ป่า", "Animal Shelter", "ตะวันออกของ Animal Shelter ใต้หน้าผา", "Animal Shelter", "E"],
  [34, "Watchtower", "สร้างหอสังเกตการณ์ไว้เฝ้าระวัง", "Northern Environmental Observatory", "ทางตะวันตกของฐานศัตรูที่อยู่ใกล้หอสังเกตการณ์", null, null],
  [36, "Chiral Bridge", "สร้างสะพานไครัล", "The Architect", "ตะวันออกเฉียงใต้ของ The Architect บนทะเลสาบ", "The Architect", "SE"],
  [41, "Zip-Line", "สร้างซิปไลน์ในจุดที่ปลอดภัย", "The Dowser", "ตะวันออกเฉียงใต้ของ The Dowser", "The Dowser", "SE"],
  [44, "Hot Spring Digger", "อยากเห็นเครื่องขุดบ่อน้ำร้อน", "Heartman's Lab", "ตะวันออกเฉียงใต้ของ The Dowser", "The Dowser", "SE"],
  [46, "Ladder", "วางบันได", "The Motherhood", "ใกล้ทางเข้าเทอร์มินัล ฝั่งซ้าย", "The Motherhood", "C"],
  [49, "Ladder", "สร้างบันไดให้หน่อยแล้วจะมีเรื่องดี ๆ เปโกะ!", "The Data Scientist", "ตะวันตกของเทอร์มินัล ห่างไปไม่กี่ก้าว ข้างต้นไม้", "The Data Scientist", "W"],
  [50, "Jump Ramp", "สร้างทางลาดกระโดดเพิ่ม เพื่อรถคันโปรด", "The Mechanic", "ตะวันออกของเกาะ Savanna ทางใต้ของ The Mechanic", "The Mechanic", "S"],
  [56, "Safe House", "สร้างบ้านพัก", "The Metagenomicist", "ตะวันออกของ The Metagenomicist ใกล้เทอร์มินัล", "The Metagenomicist", "E"],
  [75, "Cargo Catapult", "สร้างเครื่องยิงสินค้าให้พอร์เตอร์ใช้", "F7 North Distribution Center", "ทางใต้ของศูนย์", "F7 North Distribution Center", "S"],
  [81, "Bridge", "สร้างสะพานข้ามแม่น้ำ", "พอร์เตอร์ในพื้นที่", "ทางใต้ของ Mine North of F1", "Mine North of F1", "S"],
  [83, "Timefall Shelter", "สร้างที่หลบฝนเผื่อฝนตกกะทันหัน", "พอร์เตอร์ในพื้นที่", "ตะวันออกของ The Inventor", "The Inventor", "E"],
  [84, "Bridge", "สร้างสะพานข้ามแม่น้ำ", "พอร์เตอร์ในพื้นที่", "ตะวันตกเฉียงเหนือของ East Fort Knot (F4)", "East Fort Knot (F4)", "NW"],
  [85, "Timefall Shelter", "สร้างที่หลบฝนเผื่อฝนตกกะทันหัน", "พอร์เตอร์ในพื้นที่", "ทางเหนือของ South Fort Knot (F6)", "South Fort Knot (F6)", "N"],
  [87, "Safe House", "สร้างบ้านพักกันหิมะ Timefall", "พอร์เตอร์ในพื้นที่", "ทางใต้ของ Eastern Environmental Observatory", "Eastern Environmental Observatory", "S"],
  [88, "Safe House", "สร้างบ้านพักริมถนน", "พอร์เตอร์ในพื้นที่", "ตะวันออกของเทอร์มินัล The Data Scientist", "The Data Scientist", "E"]
];
const AID = window.AID || [];
const MAIN = window.MAIN || [], STD = window.STD || [];
// พื้นที่ BT แคมป์ศัตรู จุดน่าสนใจ และพื้นที่อันตราย — ชื่อจากเช็กลิสต์ของ Wand (เม็กซิโกและออสเตรเลีย)
// ข้อมูลเสริมจาก Aid Request (คู่มือ Steam) และ Standard Order (Full Order List)
// BT: [id, ประเทศ, ชื่อ, คำบรรยาย, จุดสังเกต, ทิศ]
const BTA = [
  [0, "MX", "BT Area Northeast of C1", "ตะวันออกเฉียงเหนือของ Ciudad Nudo del Norte (C1)", "Ciudad Nudo del Norte (C1)", "NE"],
  [1, "MX", "BT Area South of C1", "ทางใต้ของ Ciudad Nudo del Norte (C1)", "Ciudad Nudo del Norte (C1)", "S"],
  [2, "AU", "North of the Plate Gate", "ทางเหนือของ Plate Gate ฝั่งออสเตรเลีย", "Plate Gate", "N"],
  [3, "AU", "Near the Government's Base: South", "ทางใต้ของ The Government's Base", "The Government's Base", "S"],
  [4, "AU", "West of the Lone Commander", "ทางตะวันตกของ The Lone Commander", "The Lone Commander", "W"],
  [5, "AU", "East of F1", "ตะวันออกของ West Fort Knot (F1)", "West Fort Knot (F1)", "E"],
  [6, "AU", "Northwest of the Northern Environmental Observatory", "ตะวันตกเฉียงเหนือของหอสังเกตการณ์", "Northern Environmental Observatory", "NW"],
  [7, "AU", "BT Area Northwest of the Pizza Chef", "ตะวันตกเฉียงเหนือของ The Pizza Chef", "The Pizza Chef", "NW"],
  [8, "AU", "BT Area Southwest of the Pizza Chef", "ตะวันตกเฉียงใต้ของ The Pizza Chef · Standard Order ให้ปราบ BT ยักษ์ที่นี่", "The Pizza Chef", "SW"],
  [9, "AU", "BT Area Weapons Factory", "โรงงานอาวุธ · เขต BT ใหญ่ใน SO 106", null, null],
  [10, "AU", "Ghost Mech Factory", "โรงงาน Ghost Mech · ฉากของ MO 035 และ SO 122", null, null],
  [11, "AU", "BT Area at the Ruins of F3", "ซากเมือง F3 ที่ F3 Crater", "F3 Crater", "C"],
  [12, "AU", "Near the Chronobiologist: Southeast", "ตะวันออกเฉียงใต้ของ The Chronobiologist", "The Chronobiologist", "SE"],
  [13, "AU", "South of the Metagenomicist", "ทางใต้ของ The Metagenomicist · Standard Order ให้ทำลาย BT ยักษ์ที่นี่", "The Metagenomicist", "S"],
  [14, "AU", "North of the F5 East Distribution Center", "ทางเหนือของศูนย์ F5 · Standard Order ให้ปราบ BT ยักษ์ที่นี่", "F5 East Distribution Center", "N"],
  [15, "AU", "BT Area Northwest of F4", "ตะวันตกเฉียงเหนือของ East Fort Knot (F4)", "East Fort Knot (F4)", "NW"],
  [16, "AU", "North of F6", "ทางเหนือของ South Fort Knot (F6)", "South Fort Knot (F6)", "N"]
];
// แคมป์ศัตรู: [id, ประเทศ, ฝ่าย, ที่ตั้ง, แหล่งข้อมูล, จุดสังเกต, ทิศ]
const CAMPS = [
  [100, "MX", "Bandits", "ใกล้ Sam's Shelter", "Standard Order 201", null, null],
  [101, "MX", "Bandits", "ตะวันออกเฉียงใต้ของ Villa Libre", "Aid Request 3, Standard Order 202–203", "Villa Libre", "SE"],
  [102, "MX", "Bandits", "ใกล้ The Artist", "Standard Order", "The Artist", null],
  [103, "MX", "Bandits", "ฐานโจรที่ชายแดนเก่า (Old Border)", "Standard Order “Seize the Bandit Base at the Old Border”", null, null],
  [110, "AU", "Brigands", "ทางเหนือของ The Government's Base", "Aid Request 17", "The Government's Base", "N"],
  [111, "AU", "Brigands", "ทางเหนือของ Western Environmental Observatory", "Aid Request 82", "Western Environmental Observatory", "N"],
  [112, "AU", "Brigands", "ตะวันออกเฉียงใต้ของ West Fort Knot (F1)", "จุดน่าสนใจใน Wand", "West Fort Knot (F1)", "SE"],
  [113, "AU", "Brigands", "ทางตะวันตกของ Northern Environmental Observatory", "Standard Order และ Aid Request 34", "Northern Environmental Observatory", "W"],
  [114, "AU", "Bandits", "Twin Valley Mine", "Aid Request 42", null, null],
  [120, "AU", "Armed Survivalists", "ทางตะวันออกของ F2 South Distribution Center (2 จุด)", "Wand", "F2 South Distribution Center", "E"],
  [121, "AU", "Armed Survivalists", "ตะวันตกเฉียงใต้ของ The Motherhood (Standard Order ระบุว่าทางใต้)", "Wand, Standard Order", "The Motherhood", "SW"],
  [122, "AU", "Armed Survivalists", "ตะวันออกเฉียงใต้ของ The Phantom Smith", "Wand, Aid Request 65 และ 80", "The Phantom Smith", "SE"],
  [123, "AU", "Armed Survivalists", "ตะวันออกเฉียงเหนือของ The Pizza Chef ใกล้มาก", "Aid Request 86", "The Pizza Chef", "NE"]
];
// จุดน่าสนใจและพื้นที่อันตราย (ชื่อตามในเกม): [id, ประเทศ, ชื่อ]
const POI = [["MX", "Border Bridges"], ["MX", "Frontier River/Upstream"], ["MX", "Old Crater"], ["MX", "Spider Hill"], ["AU", "AR Base Southeast of the Phantom Smith: Northern Area"], ["AU", "Armed Survivalist Base East"], ["AU", "Austral Ridge"], ["AU", "Brigand Base Southeast of F1: Southern Area"], ["AU", "Brigand Base Southeast of F1: Western Area"], ["AU", "Chiral Soil"], ["AU", "Cloudsea Valley"], ["AU", "F3 Crater (Cather Island)"], ["AU", "Ghost Mech Factory"], ["AU", "Great Falls"], ["AU", "Kunbarra Rocks"], ["AU", "North Edge Ridge"], ["AU", "Orange Coast"], ["AU", "Rainbow Valley Entrance"], ["AU", "Red Mist Cliffs: Western Area"], ["AU", "Ruins of West River Bridge"], ["AU", "South Glacial Coast"], ["AU", "Twin Valley Tunnel"], ["AU", "Weapons Factory: Eastern Area"], ["AU", "Western Environmental Observatory: Garbage Dump"]].map((x, i) => [200 + i, ...x]);
const WARN = [["MX", "Great Canyon Creek"], ["AU", "Brigand Base Southeast of F1: Southwest Area"], ["AU", "Causeway Clay"], ["AU", "Central Highlands: Eastern Area"], ["AU", "Central Highlands: Northern Area"], ["AU", "Central Highlands: Southern Area"], ["AU", "Central Highlands: Southwestern Area"], ["AU", "Central Highlands: Western Area"], ["AU", "Cliffside River"], ["AU", "Firehawk's Valley"], ["AU", "Giant Tar Lake"], ["AU", "Gumtree Terrace"], ["AU", "Icy Mountain Trail"], ["AU", "North Edge Ridge: Southern Area"], ["AU", "North Edge River"], ["AU", "Northern Desert"], ["AU", "Northern Desert: Southern Area"], ["AU", "Northwest Coast"], ["AU", "Pillar Rocks"], ["AU", "Pincer Rivers"], ["AU", "Remains of the Scarlet River"], ["AU", "Scarlet Canyon"], ["AU", "South Edge River"], ["AU", "White River"]].map((x, i) => [300 + i, ...x]);
const MX = ["Ciudad Nudo del Norte (C1)", "Villa Libre", "C1 South Distribution Center", "Former Geophysics Research Lab", "The Bokka", "The Artist"];
const SEASONED = [202, 214, 215, 227, 253, 287, 293, 340, 353, 360, 366, 403, 457, 471, 482, 494, 532]; // งานกำจัด/ทำลาย ตามคู่มือ Steam
const TAGTH = { "Breakable Cargo": "ของแตกง่าย", "Express": "ส่งด่วน", "Hazardous": "อันตราย", "Extremely Hazardous": "อันตรายมาก", "Elimination": "กำจัดศัตรู", "Chilled": "แช่เย็น", "Extremely Chilled": "เย็นจัด", "Keep Flat": "ถือให้ตรง", "Do Not Submerge": "ห้ามจุ่มน้ำ", "Vog Warning": "หมอกควันภูเขาไฟ" };
// Completion Milestones 18 ข้อ — แหล่ง: คู่มือ Steam "100% Completion Milestones Guide"
const ANIMALS = [["Wombat", "วอมแบต"], ["Koala", "โคอาลา"], ["Emu", "อีมู"], ["Lyrebird", "นกไลเออร์เบิร์ด"], ["Platypus", "ตุ่นปากเป็ด"], ["Tasmanian Devil", "แทสเมเนียนเดวิล"], ["Kangaroo", "จิงโจ้"], ["Echidna", "อีคิดนา"], ["Quokka", "ควอกกา"], ["Bilby", "บิลบี้"], ["Dog Mech", "หุ่นหมา Mech (ได้จาก SO 108)"]];
// ตำแหน่งสัตว์เผือก (Rare Specimen Rescuer) — แหล่ง: คู่มือ Steam "100% Achievements Guide"
const ALBINO = { "Kangaroo": "มุมตะวันตกเฉียงใต้ของทะเลทรายแดง ตะวันตกเฉียงเหนือของ The Data Scientist (ไซซ์ XXL)", "Wombat": "ชายหาดหลัง South Fort Knot (F6)", "Emu": "ชายหาดใต้หน้าผาที่ Plate Gate", "Platypus": "ใต้สะพานพังบนถนนที่ลงใต้จาก F7 North Distribution Center", "Quokka": "ใกล้ชายหาดแถว Western Environmental Observatory", "Koala": "เกาะเล็กที่มีประตูโทริอิ ใต้หน้าผาที่ Plate Gate (ใกล้อีมูเผือก)", "Lyrebird": "ยอดเขาที่ Savanna Mine ตั้งอยู่ ผ่านประตูโทริอิหลายบาน", "Tasmanian Devil": "ชายหาดถัดจาก Mine Near F3 Crater", "Echidna": "กลางหน้าผาใกล้ Heartman's Lab", "Bilby": "ชายหาดใกล้ Mine North of F1" };
const BIOTES = ["Cryptobiote", "Electrobiote", "Chlorobiote", "Chronobiote", "Necrobiote"];
// [ชื่อในเกม, คำอธิบาย, ตัวนับ (ฟังก์ชันคืน [ทำแล้ว, ทั้งหมด]) หรือ null ถ้าติ๊กเอง]
const MS = [
  ["Max Level Connections", "ระดับการเชื่อมต่อ 5 ดาวกับสถานที่ทั้ง 42 แห่ง ได้พร้อมถ้วย Connecting Hearts and Minds", () => [FAC.filter((f, i) => stars(i) === 5).length, FAC.length]],
  ["Areas Connected to the Chiral Network", "เชื่อมสถานที่ทั้ง 42 แห่งด้วย Q-pid ได้พร้อมถ้วย Keep on Connecting", () => [FAC.filter((f, i) => stars(i) > 0).length, FAC.length]],
  ["Species of Animal Rescued", "ช่วยสัตว์ครบทุกสายพันธุ์แล้วส่ง Animal Shelter: สัตว์ป่า 10 ชนิดกับหุ่นหมา Mech ใส่ Quokka (Animal Shelter ระดับ 4) หรือชุด Rescue Suit (The Adventurer ระดับ 4) แล้วสัตว์จะไม่หนี สัตว์ขนส่งเป็นของแตกง่าย ตำแหน่งสัตว์เผือกด้านล่างเป็นจุดที่เจอได้แน่นอน (เกิดใหม่หลังจับไปไม่กี่วัน)", () => [st.an.filter(i => i < ANIMALS.length).length, ANIMALS.length], "an"],
  ["Biote Species Eaten", "กิน Biote ครบทุกชนิดอย่างน้อยชนิดละครั้ง", () => [st.bi.filter(i => i < BIOTES.length).length, BIOTES.length], "bi"],
  ["APAS Enhancements Developed", "ได้ APAS Enhancement ครบ 48 อย่าง จากการเพิ่ม Porter Grade ทุกสายและระดับการเชื่อมต่อ รายชื่อทั้งหมดอยู่ในคลังข้อมูล แท็บ APAS", null],
  ["Number of Max Rank Evaluations", "ทำ Standard Order ทั้ง 400 งานให้ได้แรงก์สูงสุด (Story: S, Casual: Legend, Normal: Legend of Legends, Brutal: Legend of Legends of Legends) ระวัง: ถ้าเพิ่มระดับความยากกลางเกมแล้วทำงานในระดับใหม่ ต้องทำทุกงานใหม่ที่ระดับนั้น ติ๊กได้ในแท็บ Standard Order", () => [st.sd.filter(n => STD.some(x => x[0] === n)).length, STD.length]],
  ["Offline Aid Requests Completed", "ทำ Aid Request จาก NPC ครบ 88 รายการ", () => [st.ar.filter(n => n >= 1 && n <= AID.length).length, AID.length]],
  ["Drills Completed at the Firing Range", "เล่น VR Training ครบ 22 โปรแกรมอย่างน้อยครั้งละหนึ่ง (ไม่ต้องได้ S) เข้าได้บน DHV Magellan หรือจากห้องส่วนตัวตอนดูอาวุธ", null],
  ["Nightmares Completed", "เล่น Trapped in a Strange Realm ครบ 3 ด่าน (ฉากของนีลในตอน Conflagration, Deluge และ Quake) ผ่าน VR Training หลังเชื่อม Heartman's Lab", null],
  ["Roads Restored", "สร้างถนนครบทุกช่วงด้วย Auto-Paver", () => [st.ap.filter(c => AP_ALL.includes(c)).length, AP_ALL.length]],
  ["Roads Fully Upgraded", "อัปเกรดถนนทุกช่วงเป็น Lv2 (ปลดล็อกที่ East Fort Knot ระดับ 2) ถนน Lv2 มีหลังคากัน Timefall และรถวิ่งเร็วขึ้น ใช้ Chiral Crystal, Chemicals และ Ceramics", null],
  ["Tracks Restored", "ซ่อมโมโนเรลครบทั้ง 3 สาย", () => [st.tl.filter(c => TL_ALL.includes(c)).length, TL_ALL.length]],
  ["Mines Restored", "ซ่อมเหมืองครบ 9 แห่ง", () => [st.mn.filter(i => i < MINES.length).length, MINES.length]],
  ["Mines Fully Upgraded", "อัปเกรดเหมืองทุกแห่งจนสุด ยิ่งอัปเกรดยิ่งแลกวัสดุได้คุ้ม โดยเฉพาะ Twin Valley Mine เหมือง Chemicals แห่งเดียว ที่อัปเกรดสุดแล้วได้อัตรา 1:1", null],
  ["Hot Springs Dug", "ขุดบ่อน้ำร้อนครบ 9 บ่อ", () => [st.hs.filter(i => i < HS.length).length, HS.length]],
  ["Types of Equipment Unlocked", "ปลดล็อกอุปกรณ์ที่สร้างได้ครบ 95 แบบ ได้พร้อมถ้วย Connecting Hearts and Minds", null],
  ["Types of Vehicle Customizations Fabricated", "สร้างชิ้นส่วนเสริมรถครบ 17 แบบลงบนรถอย่างน้อยครั้งละหนึ่ง", null],
  ["Types of Backpack Customizations Fabricated", "สร้างชิ้นส่วนเสริมเป้ครบ 21 แบบลงบนเป้อย่างน้อยครั้งละหนึ่ง", null]
];
const SUBS = window.SUBS || [];
const ATY = { R: "ตามหาของ", S: "สร้าง", E: "กำจัดศัตรู" };
// ตอนของภารกิจหลัก — จากชื่อหมุดภารกิจในเช็กลิสต์ Order ของ Wand (ฝั่งออสเตรเลีย)
// MO 1–7 อยู่ในเม็กซิโกก่อนตอนที่ 3 · MO 27 อยู่ระหว่าง MO 26 กับ 28 ที่เป็นตอนที่ 7 ทั้งคู่ · MO 31, 45 และ 47–49 ยังไม่มีแหล่งยืนยัน
const MO_EP = (() => {
  const m = {};
  const set = (a, b, ep) => { for (let n = a; n <= b; n++) m[n] = ep };
  set(1, 7, "1–2"); set(8, 14, "3"); set(15, 16, "4"); set(17, 17, "5"); set(18, 23, "6"); set(24, 30, "7"); set(32, 37, "8"); set(38, 43, "9"); set(44, 44, "10"); set(46, 46, "12");
  MAIN.forEach(([n, ep]) => { m[n] = String(ep) });
  return m;
})();
// ปลายทางของภารกิจหลักที่ตรงกับสถานที่ในรายการที่ตั้ง (LOC) หรือชื่อสถานที่ที่ไม่มีข้อมูลที่ตั้ง
const MO_DEST = { 9: "The Government's Base", 10: "Western Environmental Observatory", 11: "The Musician", 12: "West Fort Knot (F1)", 13: "West Fort Knot (F1)", 14: "Rainbow Valley", 15: "Animal Shelter", 16: "Northern Environmental Observatory", 19: "F2 South Distribution Center", 20: "West Fort Knot (F1)", 21: "The Dowser", 23: "Heartman's Lab", 24: "The Pizza Chef", 25: "The Data Scientist", 30: "East Fort Knot (F4)", 32: "The Chronobiologist", 33: "The Metagenomicist", 34: "F5 East Distribution Center", 36: "The Adventurer", 37: "The Adventurer", 38: "Eastern Environmental Observatory", 41: "South Fort Knot (F6)", 43: "Southern Environmental Observatory", 44: "F7 North Distribution Center", 46: "F8 Terminal Fort Knot" };
const PB_N = 20; // จำนวน Post Box ตามเช็กลิสต์ของ Wand
const DK_N = 29; // จำนวน Dock ของ DHV Magellan ในออสเตรเลีย ตามเช็กลิสต์ของ Wand
// โมโนเรล: [ชื่อสาย, ชื่อไทย, สถานี [ชื่อ, รหัสช่วงถัดไป, จำนวน Tracklayer], หมายเหตุ]
// แหล่ง: คู่มือ Steam "100% Completion Milestones Guide" — Tracklayer เรียงตามช่วงระหว่างสถานี
const RAILS = [
  ["Northwest Line", "สายตะวันตกเฉียงเหนือ", [["West Fort Knot (F1)", "NW01", 3], ["Mine North of F1", "NW02", 4], ["F2 South Distribution Center", "NW03", 5], ["Mine Near F3 Crater"]], "ง่ายที่สุด เพราะซ่อมไปบางส่วนแล้วใน Main Order 013 เหมาะกับถ้วย Rail Restorer"],
  ["East Coast Line", "สายชายฝั่งตะวันออก", [["Northeastern Mine", "EC01", 5], ["East Fort Knot (F4)", "EC02", 3], ["Mine North of F6", "EC03", 3], ["South Fort Knot (F6)"]], ""],
  ["Trans-Crater Line", "สายข้ามปล่องภูเขาไฟ", [["Terminal Fort Knot (F8)", "TC01", 5], ["F5 East Distribution Center", "TC02", 5], ["Mine North of Tar Lake"]], ""]
];
const tlCodes = ([, , sts]) => sts.flatMap(([, seg, n]) => seg ? Array.from({ length: n }, (_, k) => `AUS-RAIL-${seg}-0${k + 1}`) : []);
const TL_ALL = RAILS.flatMap(tlCodes);
// จำนวนวัสดุของ Tracklayer แต่ละต้น [Chiral Crystal, Resins, Special Alloys] — จากหมุดบนแผนที่ Wand (null = ซ่อมในภารกิจ MO 013)
const TL_COST = {"NW01-01":null,"NW01-02":null,"NW01-03":null,"NW02-01":[400,640,720],"NW02-02":[100,640,720],"NW02-03":[400,640,720],"NW02-04":[650,640,720],"NW03-01":[400,640,720],"NW03-02":[400,640,720],"NW03-03":[400,640,720],"NW03-04":[400,640,720],"NW03-05":[400,640,720],"EC01-01":[600,1120,1200],"EC01-02":[600,1120,1200],"EC01-03":[600,1120,1200],"EC01-04":[600,1120,1200],"EC01-05":[600,1120,1200],"EC02-01":[600,1120,1200],"EC02-02":[600,1120,1200],"EC02-03":[600,1120,1200],"EC03-01":[600,1120,1200],"EC03-02":[600,1120,1200],"EC03-03":[600,1120,1200],"TC01-01":[800,1440,1560],"TC01-02":[800,1440,1560],"TC01-03":[800,1440,1560],"TC01-04":[800,1440,1560],"TC01-05":[800,1440,1560],"TC02-01":[800,1440,1560],"TC02-02":[800,1440,1560],"TC02-03":[800,1440,1560],"TC02-04":[800,1440,1560],"TC02-05":[800,1440,1560]};
const TL_NOTE = {"NW03-02": "ระวัง: สิ่งมีชีวิตไครัลทำให้แบตเตอรี่ช็อต", "NW03-03": "ระวัง: ใกล้เขต BT"};
const tlSum = codes => codes.reduce((t, c) => { const k = c.replace("AUS-RAIL-", ""); return TL_COST[k] ? t.map((v, i) => v + TL_COST[k][i]) : t }, [0, 0, 0]);
const compass = ([lm, d]) => {
  const [th, deg] = DIR[d], r = d === "C" ? 0 : 22, a = deg * Math.PI / 180, x = 44 + r * Math.cos(a), y = 44 + r * Math.sin(a);
  return `<svg class="cmp" viewBox="0 0 88 88" role="img" aria-label="${esc(d === "C" ? "อยู่ภายใน " + lm : "อยู่ทิศ" + th + "ของ " + lm)}">
<circle cx="44" cy="44" r="36" fill="var(--deep)" stroke="var(--line)" stroke-width="2"/>
<path d="M44 4 l4 9 h-8z" fill="var(--mute)"/><text x="53" y="13" font-size="10" fill="var(--mute)">N</text>
${r ? `<line x1="44" y1="44" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="var(--sand)" stroke-width="2" stroke-dasharray="3 3"/>` : ""}
<rect x="38" y="38" width="12" height="12" rx="2" fill="var(--sand)"/>
<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r ? 7 : 5}" fill="var(--coral)"/>
<path d="M${(x - 4).toFixed(1)} ${(y - 9).toFixed(1)} q-3 -4 0 -8 M${(x + 3).toFixed(1)} ${(y - 9).toFixed(1)} q-3 -4 0 -8" stroke="#fff" stroke-opacity=".7" fill="none" stroke-width="1.5"/>
</svg>`;
};
const TIER = { P: "แพลทินัม", G: "ทอง", S: "เงิน", B: "ทองแดง" };
const KEY = "ds2-walk-v1";
const $ = i => document.getElementById(i);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const load = () => { try { const s = JSON.parse(localStorage.getItem(KEY) || "{}"); return { mo: Array.isArray(s.mo) ? s.mo : [], fac: s.fac && typeof s.fac === "object" ? s.fac : {}, tr: Array.isArray(s.tr) ? s.tr : [], hs: Array.isArray(s.hs) ? s.hs : [], mn: Array.isArray(s.mn) ? s.mn : [], rd: Array.isArray(s.rd) ? s.rd : [], ml: Array.isArray(s.ml) ? s.ml : [], tl: Array.isArray(s.tl) ? s.tl : [], ap: Array.isArray(s.ap) ? s.ap : [], pb: Array.isArray(s.pb) ? s.pb : [], dk: Array.isArray(s.dk) ? s.dk : [], cr: Array.isArray(s.cr) ? s.cr : [], ar: Array.isArray(s.ar) ? s.ar : [], so: Array.isArray(s.so) ? s.so : [], an: Array.isArray(s.an) ? s.an : [], bi: Array.isArray(s.bi) ? s.bi : [], ms: Array.isArray(s.ms) ? s.ms : [], sd: Array.isArray(s.sd) ? s.sd : [], zn: Array.isArray(s.zn) ? s.zn : [] } } catch (e) { return { mo: [], fac: {}, tr: [], hs: [], mn: [], rd: [], ml: [], tl: [], ap: [], pb: [], dk: [], cr: [], ar: [], so: [], an: [], bi: [], ms: [], sd: [], zn: [] } } };
let st = load(), view = "road", flt = "all";
// ย้ายติ๊กงานก่อสร้างแบบเดิม (เก็บเป็นลำดับใน CR) ไปเก็บเป็นเลข Aid Request
if (st.cr.length && !st.ar.length) st = { ...st, ar: st.cr.map(i => CR[i] && CR[i][0]).filter(Boolean) };
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)) } catch (e) { } };
const stars = i => +(st.fac[i] || 0);
const VIEWS = [["road", "เส้นทาง 100%"], ["mo", "ภารกิจหลัก 49"], ["fac", "สถานที่ 42 แห่ง"], ["tr", "ถ้วยรางวัล 55"], ["hs", "ของสะสม: บ่อน้ำร้อน"], ["inf", "เหมือง ถนน โมโนเรล"], ["ar", "Aid Request 88"], ["so", "Sub Order 25"], ["ms", "Milestones 18"], ["sd", "Standard Order 400"], ["zn", "พื้นที่ BT และศัตรู"]];
const sum = () => {
  const conn = FAC.filter((f, i) => stars(i) > 0).length, max = FAC.filter((f, i) => stars(i) === 5).length;
  const items = [["ภารกิจหลัก", st.mo.length, MO.length], ["เชื่อมสถานที่แล้ว", conn, FAC.length], ["5 ดาวแล้ว", max, FAC.length], ["ถ้วยรางวัล", st.tr.length, TR.length], ["บ่อน้ำร้อน", st.hs.length, HS.length], ["Tracklayer", st.tl.filter(c => TL_ALL.includes(c)).length, TL_ALL.length], ["Auto-Paver", st.ap.filter(c => AP_ALL.includes(c)).length, AP_ALL.length], ["Post Box", st.pb.filter(n => n >= 1 && n <= PB_N).length, PB_N], ["Dock", st.dk.filter(n => n >= 1 && n <= DK_N).length, DK_N], ["Aid Request", st.ar.filter(n => n >= 1 && n <= AID.length).length, AID.length], ["งานก่อสร้าง", CR.filter(c => st.ar.includes(c[0])).length, CR.length], ["Sub Order", st.so.filter(n => SUBS.some(x => x[0] === n)).length, SUBS.length], ["Standard Order", st.sd.filter(n => STD.some(x => x[0] === n)).length, STD.length]];
  $("wsum").innerHTML = items.map(([l, n, t]) => `<div><small>${l}</small><strong>${n}<span>/${t}</span></strong><span class="wb"><i style="width:${n / t * 100}%"></i></span></div>`).join("");
};
const chipBar = list => `<div class="wchips">${list.map(([k, l]) => `<button type="button" data-f="${k}" aria-pressed="${k === flt}">${l}</button>`).join("")}</div>`;
const road = () => `
<ol class="acts wroad">
<li><i>1</i><div><h3>เล่นเนื้อเรื่องให้จบ พร้อมเชื่อมทุกสถานที่ที่เจอ</h3>เชื่อมสถานที่ทางเลือกไปด้วยระหว่างทาง เพื่อขยายเครือข่าย ทำให้กลับมาเก็บตกง่ายขึ้นและใช้รถได้ไกลขึ้น แต่ยังไม่ต้องดันทุกที่ให้ถึง 5 ดาว สร้าง Tri-Cruiser กับรถกระบะไว้ใช้ ใช้ DHV Magellan เป็นฐานเคลื่อนที่ และใช้ Coffin Board หลังเชื่อม The Mechanic</div></li>
<li><i>2</i><div><h3>หลังจบเกม (ตอนที่ 17) ดันทุกสถานที่ให้ถึง 5 ดาว</h3>เป็นส่วนที่กินเวลามากที่สุด ไลก์ได้มาจากการส่งของตามภารกิจและสินค้าตกหล่น พอแถบระดับใกล้เต็มราว 80% สถานที่ทางเลือกมักมี Sub Order ใหม่ และจะมีข้อความ SSS แจ้ง ถ้าไม่มีข้อความมา แปลว่าต้องเล่นเนื้อเรื่องต่ออีก</div></li>
<li><i>3</i><div><h3>เก็บถ้วยรางวัลที่เหลือ</h3>บอสทางเลือก, Standard Order แรงก์ S 30 ครั้ง, สัตว์เผือก, ถนน เหมือง โมโนเรล, บ่อน้ำร้อน และยอดสะสมต่าง ๆ ดูได้ในแท็บถ้วยรางวัล</div></li>
</ol>
<div class="wfacts">
<div><b>70–100 ชม.</b>เวลาเก็บแพลทินัมโดยประมาณ</div>
<div><b>3/10</b>ความยาก</div>
<div><b>0</b>ถ้วยที่พลาดแล้วพลาดเลย</div>
<div><b>1 รอบ</b>เล่นรอบเดียวพอ ไม่มี New Game+</div>
</div>
<h3>ข้อควรรู้</h3>
<ul class="wtips">
<li>ระดับความยากมีผลกับถ้วย Seasoned Porter เท่านั้น ต้องเล่นระดับ Casual ขึ้นไป แรงก์ S ที่ได้ในระดับ Story ไม่นับ และภารกิจจะถูกนับตามระดับต่ำสุดที่ตั้งไว้ระหว่างทำภารกิจนั้น</li>
<li>ถ้วยออนไลน์มีแค่ Promising Signs และ A Premier Porter (สาย Bridge Link ต้องเล่นออนไลน์) ไม่ต้องสมัคร PS Plus</li>
<li>ไลก์ไม่ได้ขึ้นกับระดับความยาก</li>
<li>Mr. Impossible ระดับ 5 ใช้ Sub Order 124 หลังจบเกม: เคลียร์แคมป์ศัตรูก่อน ใช้รถบนถนนที่อัปเกรดแล้ว และวนทวนเข็มนาฬิกา (Coffin Board ก่อน แล้วค่อยใช้รถกระบะทางเหนือ) ใช้เวลาราว 35 จาก 50 นาที และไม่จำเป็นต้องทันเวลาก็ได้ระดับ</li>
<li>ภารกิจสุดท้ายของ The Ghost Hunter ต้องเชื่อมสถานที่อื่นให้ครบก่อน</li>
<li><b>ระดับการเชื่อมต่อมีเพดาน:</b> บางสถานที่ดาวจะไม่ขึ้นจนกว่าจะทำ Main Order หรือ Sub Order ที่เกี่ยวข้อง ไลก์ที่ส่งไปไม่หาย จะถูกเก็บไว้และนับให้ทีหลัง จึงควรดันดาวหลังจบเนื้อเรื่องและ Sub Order แล้ว</li>
<li>ส่งของจำนวนมากไปที่เดียว ให้แบ่งส่งหลายรอบ เพราะส่งครั้งเดียวมักขึ้นดาวได้ไม่เกินหนึ่งขั้น</li>
<li><b>อย่าขนสินค้าด้วย DHV Magellan:</b> Main Order และ Sub Order ที่สินค้าเคยขึ้นยานจะไม่ได้แรงก์ S (ได้แรงก์ Magellan แทน) และสินค้าตกหล่นที่ขนด้วยยานจะได้ไลก์น้อยลงมาก ใช้ยานเดินทางตัวเปล่าเท่านั้น</li>
<li>แรงก์สูงสุดตามระดับความยาก: Story = S, Casual = Legend, Normal = Legend of Legends, Brutal = Legend of Legends of Legends, to the wilder = TTW ถ้าเริ่มที่ to the wilder จะเปลี่ยนระดับความยากไม่ได้อีก</li>
<li>สแกนหาสินค้าตกหล่นด้วย Odradek ตลอดทาง เพราะต้องส่งให้ทุกสถานที่เพื่อดันดาวให้เต็ม และคุยกับดอลล์แมนในห้องส่วนตัวเมื่อมีเครื่องหมายตกใจ</li>
<li>ประตู The Motherhood จะถามวันเกิดที่กรอกตอนเริ่มเกม ลืมก็ดูได้ใน Corpus</li>
</ul>`;
const moView = () => {
  let h = `<p class="mute">ชื่อภารกิจบางข้อบอกใบ้เนื้อเรื่อง ชื่อภาษาอังกฤษตรงกับในเกม ตอน เส้นทาง และขนาดสินค้ามาจากคู่มือ Steam “Full Order List” ภารกิจที่ส่งของไปสถานที่ที่รู้ที่ตั้ง จะมีที่ตั้งและเข็มทิศบอกทิศของปลายทางเทียบกับจุดสังเกต ตำแหน่งหมุดภารกิจแม่นยำ 50 จุดดูได้จาก <a href="https://wand.com/en/maps/death-stranding-2-on-the-beach/austrailia">แผนที่ Wand</a> หมวด Order</p><div class="wlist">`;
  MO.forEach(([n, th, en, tip]) => {
    const ph = PHASES.find(p => p[0] === n);
    if (ph) h += `<h3 class="wph">${esc(ph[1])}</h3>`;
    const mr = MAIN.find(x => x[0] === n), ep = MO_EP[n], dest = MO_DEST[n] || (mr && LOC[mr[3]] ? mr[3] : null), loc = dest && LOC[dest], cmp = loc && loc[1] ? compass([loc[1], loc[2]]) : "";
    h += `<label class="wrow${cmp ? " whs" : ""}" for="mo${n}"><input type="checkbox" id="mo${n}" data-mo="${n}" ${st.mo.includes(n) ? "checked" : ""}><span><b>MO ${String(n).padStart(2, "0")}</b> ${esc(th)}${ep ? ` <b class="ton">ตอนที่ ${ep}</b>` : ""}<small>${esc(en)}</small>${mr ? `<small><b>เส้นทาง:</b> ${esc(mr[2])} → ${esc(mr[3])}${mr[4] !== "None" ? ` · สินค้า ${esc(mr[4])}` : ""}</small>` : ""}${loc ? `<small><b>ที่ตั้งปลายทาง:</b> ${esc(loc[0])}</small>` : ""}${tip ? `<em>${esc(tip)}</em>` : ""}</span>${cmp}</label>`;
  });
  return h + `</div>`;
};
const facView = () => {
  const q = ($("wq") || {}).value || "";
  const rows = FAC.map((f, i) => [f, i]).filter(([f, i]) => (flt === "all" || (flt === "opt" && f[4]) || (flt === "left" && stars(i) < 5) || f[1] === flt) && (!q || f.join(" ").toLowerCase().includes(q.toLowerCase())));
  return chipBar([["all", "ทั้งหมด"], ["เม็กซิโก", "เม็กซิโก"], ["ออสเตรเลีย", "ออสเตรเลีย"], ["opt", "ทางเลือก"], ["left", "ยังไม่ถึง 5 ดาว"]]) +
    `<input type="search" id="wq" value="${esc(q)}" placeholder="ค้นหาสถานที่หรือรางวัล" aria-label="ค้นหาสถานที่">` +
    `<p class="mute">สถานที่ทั้ง 42 แห่งมีข้อมูลที่ตั้งครบ รวบรวมจาก GameRant คู่มือ Steam และคู่มือเหมือง บ่อน้ำร้อน ถนน และโมโนเรล เข็มทิศบอกทิศของสถานที่เทียบกับจุดสังเกต ไม่บอกระยะ จุดที่แหล่งข้อมูลระบุไม่ตรงกันจะเขียนไว้ในวงเล็บ ส่วน F8 Delivery Depot ที่อยู่ในรายชื่อ Facility ของ Wand คือทางเข้าของ Terminal Fort Knot (F8) ไม่ใช่สถานที่แยก (<a href="https://wand.com/maps/death-stranding-2-on-the-beach/austrailia?location=zJC87vPnQd">ดูหมุดบน Wand</a>) ดูตำแหน่งแม่นยำได้จาก <a href="https://wand.com/en/maps/death-stranding-2-on-the-beach/austrailia">แผนที่ Wand</a></p><div class="wfac">${rows.length ? rows.map(([[name, reg, how, rw, opt], i]) => `<article><div class="wh"><h3>${esc(name)}</h3><span class="wreg">${esc(reg)}${opt ? " · ทางเลือก" : ""}</span></div><p>${esc(how)}</p>${LOC[name] ? `<div class="floc"><span><b>ที่ตั้ง:</b> ${esc(LOC[name][0])}</span>${LOC[name][1] ? compass([LOC[name][1], LOC[name][2]]) : ""}</div>` : ""}
<div class="wstar" role="group" aria-label="ระดับการเชื่อมต่อ ${esc(name)}">${[0, 1, 2, 3, 4, 5].map(s => `<button type="button" data-fac="${i}" data-s="${s}" aria-pressed="${stars(i) === s}" aria-label="${s === 0 ? "ยังไม่เชื่อม" : s + " ดาว"}">${s === 0 ? "–" : s}</button>`).join("")}</div>
<details><summary>รางวัลแต่ละระดับ</summary><ol>${rw.map((r, k) => `<li class="${stars(i) > k ? "got" : ""}">${esc(r)}</li>`).join("")}</ol></details></article>`).join("") : `<p class="empty">ไม่พบสถานที่ที่ตรงกับเงื่อนไข</p>`}</div>`;
};
const trView = () => {
  const rows = TR.map((t, i) => [t, i]).filter(([t, i]) => flt === "all" || (flt === "left" && !st.tr.includes(i)) || t[1] === flt);
  return chipBar([["all", "ทั้งหมด"], ["left", "ยังไม่ได้"], ["G", "ทอง"], ["S", "เงิน"], ["B", "ทองแดง"]]) +
    `<div class="wlist">${rows.map(([[name, tier, how, on], i]) => `<label class="wrow" for="tr${i}"><input type="checkbox" id="tr${i}" data-tr="${i}" ${st.tr.includes(i) ? "checked" : ""}><span><b class="t${tier}">${TIER[tier]}</b> ${esc(name)}${on ? ` <b class="ton">ออนไลน์</b>` : ""}<small>${esc(how)}</small></span></label>`).join("")}</div>`;
};
const hsView = () => `
<h3>ปลดล็อกการขุดบ่อน้ำร้อน</h3>
<ol class="acts wroad">
<li><i>1</i><div>เชื่อม The Motherhood (MO 026) แล้วแช่ Miracle Spring ที่อยู่ด้านนอก</div></li>
<li><i>2</i><div>ในบ่อ กด □ ค้างอีกครั้งแล้วเลือก “Put Bucket on Head” เพื่อวาร์ปไปบ่อที่ Heartman's Lab (เชื่อมแล้วตั้งแต่ MO 023)</div></li>
<li><i>3</i><div>คุยกับ Hydrologist ที่ Heartman's Lab จะได้ข้อมูล Hot Spring Digger ใน PCC Lv2</div></li>
<li><i>4</i><div>ดูตำแหน่งจุดขุดจาก Aid Request ในแผนที่ แล้วสร้าง Digger ด้วย PCC Lv2 เสียงบี๊บจะดังขึ้นเมื่อมาถูกทาง ขุดเสร็จแล้วกลับไปหา Hydrologist เพื่อรับรางวัล</div></li>
</ol>
<h3>ตำแหน่งบ่อน้ำร้อน</h3>
<p>เข็มทิศแต่ละอันแสดงทิศของบ่อ (จุดสีแดง) เทียบกับสถานที่ใกล้ที่สุด (สี่เหลี่ยมสีทราย) ตามที่คู่มือบรรยายไว้ ไม่ใช่แผนที่ตามสเกล ถ้าต้องการตำแหน่งแม่นยำ เปิด <a href="https://wand.com/en/maps/death-stranding-2-on-the-beach/austrailia">แผนที่แบบโต้ตอบของ Wand</a> แล้วเลือกหมวด Hot Spring (มีหมุดครบ 9 จุด) หรือดูจากหมุด Aid Request ในแผนที่ของเกม</p>
<div class="wlist">${HS.map(([n, loc, fx, dug, rw, alt], i) => `<label class="wrow whs" for="hs${i}"><input type="checkbox" id="hs${i}" data-hs="${i}" ${st.hs.includes(i) ? "checked" : ""}><span><b>${esc(n)}</b>${dug ? "" : ` <b class="ton">มีอยู่แล้ว</b>`}<small>${esc(loc)}</small><em>ผล: ${esc(fx)}${rw !== "–" ? ` · รางวัล: ${esc(rw)}` : ""}</em>${alt ? `<small>อีกแหล่งระบุ: ${esc(alt)}</small>` : ""}</span>${compass(POS[i])}</label>`).join("")}</div>
<h3>ระบบของบ่อน้ำร้อน</h3>
<ul class="wtips">
<li><b>Spring Jump:</b> กด □ ในบ่อเพื่อเปิดแผนที่ แล้ววาร์ปไปบ่ออื่นที่ปลดล็อกแล้ว (ใช้ได้เฉพาะระหว่างบ่อ และพกสินค้าไปไม่ได้)</li>
<li><b>ถ้วย Written in the Stars:</b> แช่บ่อตอนกลางคืนที่ฟ้าโปร่ง (ถ้ามีเมฆ ให้นอนข้ามคืน) กด L1 ค้างเพื่อเข้ามุมมองบุคคลที่หนึ่งแล้วมองท้องฟ้า แต่ละบ่อมีกลุ่มดาวของตัวเอง</li>
<li><b>ถ้วย Spring into Life:</b> ขุดบ่อแรกด้วย Hot Spring Digger</li>
<li>แช่บ่อหลัง 2 ทุ่มตามเวลาในเกม ดอลล์แมนจะร้องเพลง “Ii Yu Da Na”</li>
<li>บ่อทั้ง 9 แห่งอยู่ในออสเตรเลีย และขุดในพื้นที่หิมะตรงกลางแผนที่ไม่ได้</li>
</ul>
<h3>แล้ว Memory Chip ล่ะ</h3>
<p>Memory Chip เป็นของสะสมของ <b>ภาค 1</b> มีทั้งหมด 56 ชิ้น เก็บครบได้ถ้วย Fount of Knowledge ส่วนภาค 2 ไม่มีถ้วยรางวัลเกี่ยวกับ Memory Chip ในรายการ 55 ใบ และเรายังไม่พบคู่มือที่เชื่อถือได้ที่ยืนยันว่ามีของสะสมนี้ จึงยังไม่ใส่รายการตำแหน่งไว้ ของที่ต้องเก็บให้ครบในภาค 2 คือระดับการเชื่อมต่อ 5 ดาวของสถานที่ทั้ง 42 แห่ง</p>`;
const chk = (k, i, title, badge, lines, cmp) => `<label class="wrow${cmp ? " whs" : ""}" for="${k}${i}"><input type="checkbox" id="${k}${i}" data-k="${k}" data-i="${i}" ${st[k].includes(i) ? "checked" : ""}><span><b>${esc(title)}</b>${badge ? ` <b class="ton">${esc(badge)}</b>` : ""}${lines.filter(Boolean).map(([c, t]) => `<${c}>${esc(t)}</${c}>`).join("")}</span>${cmp || ""}</label>`;
const infView = () => `
<p>โครงสร้างพื้นฐานทั้งหมดอยู่ใน<b>ออสเตรเลีย</b> (เม็กซิโกไม่มี) ใช้หลักเดียวกันคือ เทวัสดุลงไปจนครบ แล้วมันจะสร้างตัวเอง ผู้เล่นคนอื่นช่วยเทวัสดุได้เมื่อจุดนั้นอยู่ในเครือข่าย ตำแหน่งแม่นยำดูได้จาก <a href="https://wand.com/en/maps/death-stranding-2-on-the-beach/austrailia">แผนที่ Wand</a> (หมวด Mines, Auto-Pavers, Tracklayer)</p>
<h3>เหมือง 9 แห่ง</h3>
<p class="mute">ซ่อมแล้วเหมืองจะแลก Chiral Crystal (CC) เป็นวัสดุจำนวนมาก อัปเกรดเพิ่มได้อีก 2 ครั้งเพื่อให้ได้วัสดุมากขึ้นและทนขึ้น เหมืองจะเสื่อมจาก Timefall และภัยธรรมชาติ ซ่อมครบ 3 แห่งได้ถ้วย Dig, Dig, Dig! เข็มทิศบอกทิศของเหมืองเทียบกับจุดสังเกต</p>
<div class="wlist">${MINES.map(([n, mat, size, loc, cost, line, lm, d], i) => chk("mn", i, n, `${mat} · ${size}`, [["small", loc], ["em", `ค่าใช้งาน: ${cost}${line ? ` · อยู่บนโมโนเรลสาย${line}` : ""}`]], compass([lm, d]))).join("")}</div>
<h3>วัสดุที่ต้องใช้</h3>
<p class="mute">แต่ละจุดใช้วัสดุไม่เท่ากัน ขึ้นกับความยาวของช่วงถนนหรือราง และจะลดลงถ้าผู้เล่นคนอื่นเทวัสดุไว้ให้แล้ว ยังไม่มีคู่มือที่เผยแพร่ตารางรายจุดเป็นข้อความ ตัวเลขด้านล่างเป็นช่วงและตัวอย่างที่ยืนยันได้ จำนวนรายจุดของ Auto-Paver ทั้ง 57 จุดอยู่ในแผนผังถนนด้านล่าง ดึงมาจากหมุดบน <a href="https://wand.com/en/maps/death-stranding-2-on-the-beach/austrailia">แผนที่ Wand</a> (ขอบคุณ Team Wand) เป็นจำนวนตั้งต้นก่อนมีใครเทวัสดุ จำนวนวัสดุของ Tracklayer ทั้ง 33 ต้นก็อยู่ในแผนผังโมโนเรลเช่นกัน</p>
<div class="wlist">
<div class="wrow" style="grid-template-columns:minmax(0,1fr);cursor:default"><span><b>Auto-Paver (สร้างถนน Lv1)</b><small>ใช้ Chiral Crystal, Metals และ Ceramics</small><small>ช่วงแรก ๆ ราว Metals 200 · Ceramics 200 · Chiral Crystal 300 (Gameranx)</small><small>ทุกจุดรวมกัน (56 จุด ไม่นับ 05-04 ที่ NPC สร้างให้): ${(t => `Chiral Crystal ${fmt(t[0])} · Metals ${fmt(t[1])} · Ceramics ${fmt(t[2])}`)(apSum(AP_ALL))} ดูรายจุดได้ในแผนผังถนนด้านล่าง (ข้อมูลจากหมุดบน Wand)</small><small>จุดที่ใช้มากที่สุดคือ 01-08 (Chiral Crystal 2,000 · Metals 6,000 · Ceramics 6,400) จุดที่ใช้น้อยที่สุดคือ 01-02 และ 03-04 ส่วนใหญ่อยู่ราว Chiral Crystal 1,000–1,700 · Metals 2,000–3,600 · Ceramics 2,500–4,500</small></span></div>
<div class="wrow" style="grid-template-columns:minmax(0,1fr);cursor:default"><span><b>อัปเกรดถนนเป็น Lv2</b><small>ปลดล็อกที่ East Fort Knot (F4) ระดับ 2 เทที่ Auto-Paver เดิม ใช้ Chiral Crystal, Chemicals และ Ceramics ได้หลังคากัน Timefall และวิ่งเร็วขึ้นเล็กน้อย</small><small>จำนวนจริงรายจุดยังไม่มีแหล่งใดเผยแพร่ ดูได้ที่เทอร์มินัลของ Auto-Paver หลังสร้างถนนช่วงนั้นแล้ว เตรียม Chemicals ไว้มาก ๆ เพราะเป็นคอขวด</small><small><b>ประมาณการ (ไม่ใช่ข้อมูลจริง):</b> อัปเกรดหนึ่งจุดใช้ราว 1.5–2 เท่าของค่าสร้าง Lv1 ของจุดนั้น โดยใช้ Chemicals แทน Metals เช่น 03-08 (Lv1: Chiral Crystal 1,200 · Metals 2,600 · Ceramics 3,200) น่าจะใช้ราว ${lv2Txt([1200, 2600, 3200])}</small><small>ทุกจุดรวมกันโดยประมาณ: ${lv2Txt(apSum(AP_ALL))} · ตัวคูณ 1.5 มาจากความทนทานที่เพิ่มขึ้นจาก Lv1 เป็น Lv2 (2,250 ÷ 1,500) และ 2 มาจากสัดส่วนค่าอัปเกรดต่อค่าสร้างของ Bridge และ Safe House ในคู่มือ Steam</small><small>ข้อควรระวัง: ผู้เล่นใน NeoGAF รายงานว่าอัปเกรดชุดหนึ่งใช้วัสดุแต่ละชนิดราว 500 ซึ่งต่ำกว่าประมาณการนี้มาก ค่าจริงจึงอาจน้อยกว่านี้ ใช้ตัวเลขนี้เป็นเพดานสำหรับเตรียมวัสดุ</small><small>ซ่อมถนน: วัสดุ 1 หน่วยซ่อมได้ 240 หน่วยความทนทาน ถนน Lv1 ซ่อมเต็มใช้ราว 1,500 หน่วย Lv2 ราว 2,250 หน่วย เริ่มซ่อมได้เมื่อเหลือต่ำกว่า 90%</small></span></div>
<div class="wrow" style="grid-template-columns:minmax(0,1fr);cursor:default"><span><b>Tracklayer (ซ่อมโมโนเรล)</b><small>ใช้ Chiral Crystal, Resins และ Special Alloys</small><small>สาย Northwest ส่วนใหญ่ต้นละ Chiral Crystal 400 · Resins 640 · Special Alloys 720 (NW01 สามต้นแรกซ่อมในภารกิจ MO 013)</small><small>สาย East Coast ต้นละ Chiral Crystal 600 · Resins 1,120 · Special Alloys 1,200</small><small>สาย Trans-Crater ต้นละ Chiral Crystal 800 · Resins 1,440 · Special Alloys 1,560</small><small>ทุกต้นรวมกัน: ${(t => `Chiral Crystal ${t[0].toLocaleString("en-US")} · Resins ${t[1].toLocaleString("en-US")} · Special Alloys ${t[2].toLocaleString("en-US")}`)(tlSum(TL_ALL))} (ข้อมูลจากหมุดบน Wand)</small></span></div>
<div class="wrow" style="grid-template-columns:minmax(0,1fr);cursor:default"><span><b>รวมทั้งหมด</b><small>ผู้เล่นที่สร้างถนนและโมโนเรลครบทุกสายใช้ Chiral Crystal รวมราว 20,000–30,000 และใช้เวลาเล่นราว 60 ชั่วโมง (บล็อก Splatoonブキ研究所 บน note.com)</small></span></div>
</div>
<ul class="wtips">
<li><b>Ceramics หายากที่สุด:</b> แหล่งหลักคือ Mine North of Tar Lake ควรซ่อมโมโนเรลสาย Trans-Crater ไปที่นั่นก่อน หรือใช้ Smoke Hill Mine</li>
<li><b>Chemicals (สำหรับถนน Lv2):</b> มีเหมืองเดียวคือ Twin Valley Mine ในแคมป์ศัตรูระหว่าง F2 กับ The Data Scientist ต้องเคลียร์แคมป์และใช้ Special Alloys ซ่อม อัปเกรดสุดแล้วแลกได้ 1:1 หรือรับจากสถานที่ระดับ 4 ดาวขึ้นไป</li>
<li><b>Metals และ Special Alloys:</b> หลายสถานที่แจกให้ ถ้าขาด Metals ใช้ Northeastern Mine หรือ South Edge Mine ส่วน Special Alloys ใช้ Mine North of F1 หรือ Savanna Mine</li>
<li><b>Chiral Crystal:</b> เก็บจากบ่อทาร์ เหมือง และปราบ BT ใส่ APAS “Super Chiralium Extraction” (BPAS) และ “Chiral Crystal Yield Boost” (The Metagenomicist) ส่วน Climbing Power Gloves ช่วยดูดคริสตัลรอบตัวตอนขับรถ</li>
<li><b>ขนวัสดุ:</b> สถานที่ระดับ 4 ดาวขึ้นไปแจกวัสดุมากขึ้น ใช้ตู้ส่วนตัวบน DHV Magellan (เก็บได้ถึง 500 ชิ้น) ขนวัสดุจากเม็กซิโกมาออสเตรเลีย และใช้รถกระบะบรรทุก Resins กับ Special Alloys ไปเทที่ Tracklayer</li>
<li><b>ลำดับที่แนะนำ:</b> เชื่อมทุกสถานที่ด้วย Q-pid ก่อน (จุดก่อสร้างนอกเครือข่ายรับวัสดุจากสถานที่ไม่ได้) ดันสถานที่ให้ถึง 4 ดาว สร้างถนนสายหลักจากตะวันตกไปเหนือและตะวันออก ต่อด้วยโมโนเรลไป Tar Lake แล้วจึงทำโมโนเรลและถนนที่เหลือ</li>
</ul>
<h3>ถนน Auto-Paver 7 สาย</h3>
<p class="mute">Auto-Paver คือจุดเทวัสดุ (Chiral Crystal, Metals, Ceramics) ครบแล้วถนนช่วงนั้นสร้างทันที เจอแล้วจะถูกปักบนแผนที่ถาวร สิ่งก่อสร้างที่ขวางแนวถนนจะถูกรื้อ (ได้ไลก์ชดเชย) แถบกลางถนนทำให้รถไม่เสียแบต ถนนเสื่อมจากการใช้งานและ Timefall ซ่อมด้วยวัสดุชุดเดิม สร้างครบ 1 ช่วงได้ถ้วย Road Restorer · หลังเชื่อม East Fort Knot (F4) อัปเกรดถนนเป็น Lv2 ได้</p>
<p class="mute">ทั้งหมด ${AP_ALL.length} จุด ใต้รหัสแต่ละจุดคือวัสดุที่ต้องใช้ (CC = Chiral Crystal, M = Metals, Ce = Ceramics) รหัสบนเครื่อง (เช่น AUS-HIGHWAY-03-08) ตรงกับในแผนผัง หมายเลขเรียงตามแนวถนนจากต้นทางไปปลายทาง จุดที่มีข้อความกำกับคือจุดที่คู่มือระบุตำแหน่งไว้ ส่วนจุดอื่นดูตำแหน่งแม่นยำได้จาก <a href="https://wand.com/en/maps/death-stranding-2-on-the-beach/austrailia">แผนที่ Wand</a> หมวด Auto-Pavers</p>
<div class="rails">${ROADS.map(r => { const [h, n, from, via, to] = r, codes = apCodes(r), done = codes.filter(c => st.ap.includes(c)).length; return `<article class="rail${done === n ? " full" : ""}" data-road="${h}"><div class="wh"><h3>AUS-HIGHWAY-${h}</h3><span class="wreg">สร้างแล้ว <b data-rc>${done}</b>/${n}</span></div>${via ? `<p>ผ่าน ${esc(via)}</p>` : ""}${(t => `<p class="mute">วัสดุรวมทั้งสาย: Chiral Crystal ${fmt(t[0])} · Metals ${fmt(t[1])} · Ceramics ${fmt(t[2])}</p><p class="mute">อัปเกรด Lv2 (ประมาณการ): ${lv2Txt(t)}</p>`)(apSum(codes))}<ol class="rl"><li class="rs"><b>${esc(from)}</b></li><li class="rg"><div>${codes.map(c => `<label class="tl${PNOTE[c] ? " tln" : ""}" for="ap-${c}"><input type="checkbox" id="ap-${c}" data-ap="${c}" ${st.ap.includes(c) ? "checked" : ""}><span>${c}<small class="apc">${AP_COST[c] ? `CC ${fmt(AP_COST[c][0])} · M ${fmt(AP_COST[c][1])} · Ce ${fmt(AP_COST[c][2])}` : "NPC สร้างให้แล้ว"}</small>${PNOTE[c] ? `<small>${esc(PNOTE[c])}</small>` : ""}</span></label>`).join("")}</div></li><li class="rs"><b>${esc(to)}</b></li></ol></article>` }).join("")}</div>
<h3>โมโนเรล 3 สาย</h3>
<p class="mute">ซ่อมด้วย Tracklayer (เสาดำสูงมีไฟสีฟ้าบนยอด มองเห็นได้จากไกล) ทั้งแผนที่มี 33 ต้น เทวัสดุ Chiral Crystal, Resins และ Special Alloys ลงไปจนครบ รางช่วงนั้นจะซ่อมตัวเอง Tracklayer จะไม่ขึ้นบนแผนที่จนกว่าจะเจอ ลองหาตามขอบแผนที่ และเมื่อเจอต้นหนึ่งมักเห็นต้นถัดไปอยู่ไกล ๆ ซ่อมครบ 1 สายได้ถ้วย Rail Restorer ซึ่งต้องซ่อมเหมืองบนเส้นทางด้วย</p>
<p class="mute">แผนผังด้านล่างเรียงสถานีตามแนวราง Tracklayer แต่ละต้นอยู่ในช่วงระหว่างสถานีสองแห่งที่ขนาบอยู่ รหัสบนเสา (เช่น AUS-RAIL-NW02-03) ตรงกับในแผนผัง ใต้รหัสคือวัสดุที่ต้องใช้ (CC = Chiral Crystal, R = Resins, SA = Special Alloys) กดที่รหัสเพื่อติ๊กว่าซ่อมแล้ว ตำแหน่งแม่นยำของแต่ละต้นดูจาก <a href="https://wand.com/en/maps/death-stranding-2-on-the-beach/austrailia">แผนที่ Wand</a> หมวด Tracklayer</p>
<div class="rails">${RAILS.map(r => { const [en, th, sts, note] = r, codes = tlCodes(r), done = codes.filter(c => st.tl.includes(c)).length; return `<article class="rail${done === codes.length ? " full" : ""}"><div class="wh"><h3>${esc(en)}</h3><span class="wreg">${esc(th)} · ซ่อมแล้ว <b data-rc="${esc(en)}">${done}</b>/${codes.length}</span></div>${note ? `<p>${esc(note)}</p>` : ""}${(t => `<p class="mute">วัสดุรวมทั้งสาย: Chiral Crystal ${t[0].toLocaleString("en-US")} · Resins ${t[1].toLocaleString("en-US")} · Special Alloys ${t[2].toLocaleString("en-US")}</p>`)(tlSum(codes))}<ol class="rl">${sts.map(([name, seg, n], j) => `<li class="rs"><b>${esc(name)}</b></li>${seg ? `<li class="rg"><small>ช่วง ${seg}: ${esc(name)} → ${esc(sts[j + 1][0])}</small><div>${Array.from({ length: n }, (_, k) => { const c = `AUS-RAIL-${seg}-0${k + 1}`; return `<label class="tl" for="tl-${c}"><input type="checkbox" id="tl-${c}" data-tl="${c}" ${st.tl.includes(c) ? "checked" : ""}><span>${seg}-0${k + 1}<small class="apc">${(x => x ? `CC ${x[0].toLocaleString("en-US")} · R ${x[1].toLocaleString("en-US")} · SA ${x[2].toLocaleString("en-US")}` : "ซ่อมในภารกิจ MO 013")(TL_COST[`${seg}-0${k + 1}`])}</small>${TL_NOTE[`${seg}-0${k + 1}`] ? `<small>${esc(TL_NOTE[`${seg}-0${k + 1}`])}</small>` : ""}</span></label>` }).join("")}</div></li>` : ""}`).join("")}</ol></article>` }).join("")}</div>
<p class="mute">ทั้ง 3 สายรวมกันมี Tracklayer ${TL_ALL.length} ต้น ซ่อมครบทุกสายเป็นหนึ่งใน Milestone ของการเก็บ 100%</p>
<h3>Construction Request 19 จุด</h3>
<p class="mute">คำขอให้สร้างสิ่งก่อสร้าง (Aid Request ประเภท Structure) ในออสเตรเลีย จุดที่ต้องสร้างจะขึ้นบนแผนที่เมื่อรับคำขอ สร้างด้วย PCC ตามชนิดที่ขอ ทำ Aid Request ครบทั้งหมดเป็นหนึ่งใน Milestone ของการเก็บ 100% เข็มทิศบอกทิศของจุดก่อสร้างเทียบกับจุดสังเกต</p>
<div class="wlist">${CR.map(([no, type, req, from, loc, lm, d]) => chk("ar", no, type, "", [["small", `ผู้ขอ: ${from}`], ["small", `ที่ตั้ง: ${loc}`], ["em", `“${req}” · คำขอที่ ${no} ในคู่มือ`]], lm ? compass([lm, d]) : "")).join("")}</div>
<h3>MULE Post Box 20 ตู้</h3>
<p class="mute">ตู้ไปรษณีย์ของ MULE ที่กระจายอยู่ทั่วออสเตรเลีย เป็นแหล่งวัสดุเสริมอีกทาง ยังไม่มีคู่มือที่บรรยายตำแหน่งรายตู้เป็นข้อความ ใช้ตัวติดตามนี้นับว่าเจอแล้วกี่ตู้ ส่วนตำแหน่งดูได้จาก <a href="https://wand.com/en/maps/death-stranding-2-on-the-beach/austrailia">แผนที่ Wand</a> หมวด Post Box หรือ <a href="https://mapmaster.io/games/death-stranding-2-on-the-beach/guides/Postbox">MapMaster</a> หมายเลขตู้ด้านล่างเป็นแค่ลำดับสำหรับติ๊กนับ ไม่ได้ตรงกับในเกม ตัวติดตามนี้นับเฉพาะออสเตรเลีย ส่วนเม็กซิโกมีอีก 9 ตู้ (MULE Postbox 7 และ Post Box 2) ตามเช็กลิสต์ของ Wand</p>
<article class="rail${st.pb.length >= PB_N ? " full" : ""}" id="pbx"><div class="wh"><h3>Post Box</h3><span class="wreg">เจอแล้ว <b data-rc>${st.pb.filter(n => n >= 1 && n <= PB_N).length}</b>/${PB_N}</span></div><div class="pbg">${Array.from({ length: PB_N }, (_, k) => k + 1).map(n => `<label class="tl" for="pb-${n}"><input type="checkbox" id="pb-${n}" data-pb="${n}" ${st.pb.includes(n) ? "checked" : ""}><span>ตู้ ${n}</span></label>`).join("")}</div></article>
<h3>ท่าจอดยาน DHV Magellan (Dock) 29 จุด</h3>
<p class="mute">Dock คือจุดที่ยาน DHV Magellan แล่นไปจอดได้ตามกระแสทาร์ ใช้เป็นการเดินทางเร็ว ปลดล็อกหลัง Main Order 012 ที่ West Fort Knot (หลังบอส Mech ยักษ์) ไปได้เฉพาะสถานที่ที่ค้นพบแล้วและเชื่อมเข้าเครือข่ายไครัล บนแผนที่ใช้ไอคอนรูปยาน ต้องยืนอยู่บนยานหรือในโรงจอดข้างเทอร์มินัลตอนกดยืนยัน ไม่อย่างนั้นยานจะออกไปโดยไม่มีคุณ หรือจะเรียกยานมารับที่จุดที่ยืนอยู่ก็ได้</p>
<ul class="wtips">
<li>พกสินค้าของภารกิจขึ้นยานได้ แต่เกมจะเตือนก่อนออกเดินทางว่าจะไม่ได้คะแนนส่งของระดับสูง</li>
<li>บางช่วงของเนื้อเรื่องจะใช้ยานเดินทางไม่ได้ จนกว่าจะเล่นต่อไปถึงจุดหนึ่ง</li>
<li>ไม่ใช่ทุกสถานที่ที่มีบ่อทาร์ให้ยานจอด แต่ส่วนใหญ่มี</li>
</ul>
<p class="mute">ยังไม่มีคู่มือที่บอกชื่อหรือตำแหน่ง Dock รายจุด เช็กลิสต์ของ Wand ตั้งชื่อทุกจุดว่า "Dock" เหมือนกันหมด ตัวติดตามนี้นับเฉพาะออสเตรเลีย เม็กซิโกมีอีก 5 จุด หมายเลขด้านล่างเป็นแค่ลำดับสำหรับติ๊กนับ ตำแหน่งดูได้จาก <a href="https://wand.com/en/maps/death-stranding-2-on-the-beach/austrailia">แผนที่ Wand</a> หมวด Dock</p>
<article class="rail${st.dk.length >= DK_N ? " full" : ""}" id="dkx"><div class="wh"><h3>Dock</h3><span class="wreg">เจอแล้ว <b data-rc>${st.dk.filter(n => n >= 1 && n <= DK_N).length}</b>/${DK_N}</span></div><div class="pbg">${Array.from({ length: DK_N }, (_, k) => k + 1).map(n => `<label class="tl" for="dk-${n}"><input type="checkbox" id="dk-${n}" data-dk="${n}" ${st.dk.includes(n) ? "checked" : ""}><span>จุด ${n}</span></label>`).join("")}</div></article>`;
const arView = () => {
  const q = (($("wq") || {}).value || "").trim().toLowerCase();
  const rows = AID.filter(([no, t, th, from, loc]) => (flt === "all" || (flt === "mx" && no <= 10) || (flt === "au" && no > 10) || (flt === "left" && !st.ar.includes(no)) || t === flt) && (!q || [th, from, loc].join(" ").toLowerCase().includes(q)));
  let last = "";
  const list = rows.map(([no, t, th, from, loc]) => {
    const reg = no <= 10 ? "เม็กซิโก" : "ออสเตรเลีย", head = reg !== last ? `<h3 class="wph">${reg}</h3>` : "";
    last = reg;
    return head + chk("ar", no, `${no}. ${th}`, ATY[t], [["small", `ผู้ขอ: ${from}`], ["small", `ที่ตั้ง: ${loc || "คู่มือไม่ได้ระบุ"}`]]);
  }).join("");
  return `<p class="mute">คำขอความช่วยเหลือจาก NPC ทั้ง 88 รายการ (ไม่รวมคำขอจากผู้เล่นคนอื่นแบบออนไลน์) ทำครบเป็นหนึ่งใน Milestone ของการเก็บ 100% ติ๊กที่นี่จะนับรวมกับหัวข้อ Construction Request ในแท็บเหมือง ถนน โมโนเรลด้วย คำขอที่ 14 (สร้างถนนใหม่) เป็นงานสร้างที่ Wand ไม่ได้นับเป็น Construction Request</p>` +
    chipBar([["all", "ทั้งหมด"], ["left", "ยังไม่ทำ"], ["mx", "เม็กซิโก"], ["au", "ออสเตรเลีย"], ["R", "ตามหาของ"], ["S", "สร้าง"], ["E", "กำจัดศัตรู"]]) +
    `<input type="search" id="wq" value="${esc(q)}" placeholder="ค้นหาคำขอ ผู้ขอ หรือสถานที่" aria-label="ค้นหา Aid Request">` +
    `<p class="mute">แสดง ${rows.length} จาก ${AID.length} รายการ</p><div class="wlist">${list || `<p class="empty">ไม่พบคำขอที่ตรงกับเงื่อนไข</p>`}</div>`;
};
const soView = () => {
  const rows = SUBS.filter(([no]) => flt === "all" || (flt === "left" && !st.so.includes(no)) || String(SUBS.find(x => x[0] === no)[2]) === flt);
  let last = 0;
  const list = rows.map(([no, th, ep, from, to, dest, steps, note, rw]) => {
    const head = ep !== last ? `<h3 class="wph">ตอนที่ ${ep}</h3>` : "";
    last = ep;
    const loc = LOC[dest], cmp = loc && loc[1] ? compass([loc[1], loc[2]]) : "";
    return head + chk("so", no, `SO ${no} ${th}`, "", [["small", `รับที่: ${from} · ส่งให้: ${to}`], loc && ["small", `ที่ตั้งปลายทาง: ${loc[0]}`], ["small", `วิธีทำ: ${steps}`], note && ["em", note], ["em", `รางวัล: ${rw}`]], cmp);
  }).join("");
  return `<p class="mute">Sub Order 25 รายการ (เลข 100–124) ทั้งหมดอยู่ในออสเตรเลีย หลายรายการเป็นทางเชื่อม Prepper ทางเลือกเข้าเครือข่าย และบางรายการให้ถ้วยรางวัล เข็มทิศบอกทิศของปลายทางเทียบกับจุดสังเกต แผนที่ Wand มีหมุด Sub Order 40 จุดเพราะบางรายการมีหลายจุด (SO 124 มี 7 จุด) ดูตำแหน่งแม่นยำได้จาก <a href="https://wand.com/en/maps/death-stranding-2-on-the-beach/austrailia">แผนที่ Wand</a> หมวด Sub Order</p>` +
    chipBar([["all", "ทั้งหมด"], ["left", "ยังไม่ทำ"], ["3", "ตอนที่ 3"], ["7", "ตอนที่ 7"], ["8", "ตอนที่ 8"], ["9", "ตอนที่ 9"]]) +
    `<div class="wlist">${list || `<p class="empty">ทำครบทุกรายการแล้ว</p>`}</div>`;
};
const msView = () => {
  const done = MS.filter((m, i) => m[2] ? (([a, b]) => a >= b)(m[2]()) : st.ms.includes(i)).length;
  return `<p class="mute">Completion Milestones ทั้ง 18 ข้อ ดูได้ในเกมจาก Social Strand Service บนเทอร์มินัล ไม่มีข้อไหนพลาดแล้วพลาดเลย แนะนำให้เก็บถ้วยรางวัลให้ครบก่อน เพราะหลายข้อจะสำเร็จไปพร้อมกัน ข้อที่มีตัวนับจะนับจากที่ติ๊กไว้ในแท็บอื่นอัตโนมัติ ข้อที่เหลือติ๊กเองเมื่อทำครบ</p>
<div class="wfacts"><div><b>${done}/18</b>Milestone ที่ครบแล้ว</div><div><b>100–140 ชม.</b>เวลาเก็บ 100% โดยประมาณ</div></div>
<div class="wlist">${MS.map(([en, desc, fn, sub], i) => {
    const pr = fn ? fn() : null, ok = pr ? pr[0] >= pr[1] : st.ms.includes(i);
    const head = `<span><b>${i + 1}. ${esc(en)}</b>${pr ? ` <b class="ton">${pr[0]}/${pr[1]}</b>` : ""}<small>${esc(desc)}</small></span>`;
    const box = pr ? `<span class="msk${ok ? " ok" : ""}" aria-hidden="true">${ok ? "✓" : ""}</span>` : `<input type="checkbox" id="ms${i}" data-k="ms" data-i="${i}" ${ok ? "checked" : ""}>`;
    const subs = sub === "an" ? ANIMALS.map(([e, t], k) => `<label class="tl" for="an-${k}"><input type="checkbox" id="an-${k}" data-k="an" data-i="${k}" ${st.an.includes(k) ? "checked" : ""}><span>${esc(t)}<small>${esc(e)}${ALBINO[e] ? ` · เผือก: ${esc(ALBINO[e])}` : ""}</small></span></label>`).join("")
      : sub === "bi" ? BIOTES.map((b, k) => `<label class="tl" for="bi-${k}"><input type="checkbox" id="bi-${k}" data-k="bi" data-i="${k}" ${st.bi.includes(k) ? "checked" : ""}><span>${esc(b)}</span></label>`).join("") : "";
    return `<div class="wrow msr${ok ? " done" : ""}">${pr ? box : `<label for="ms${i}" class="msl">${box}</label>`}${head}${subs ? `<div class="pbg msub">${subs}</div>` : ""}</div>`;
  }).join("")}</div>`;
};
const sdView = () => {
  const q = (($("wq") || {}).value || "").trim().toLowerCase();
  const rows = STD.filter(([no, t, tags, from, to]) => (flt === "all" || (flt === "left" && !st.sd.includes(no)) || (flt === "mx" && MX.includes(from)) || (flt === "au" && !MX.includes(from)) || (flt === "sp" && SEASONED.includes(no)) || tags.includes(flt)) && (!q || [t, from, to].join(" ").toLowerCase().includes(q)));
  let last = "";
  const list = rows.map(([no, t, tags, from, to, cargo]) => {
    const head = from !== last ? `<h3 class="wph">${esc(from)}</h3>` : "";
    last = from;
    return head + chk("sd", no, `${no}. ${t}`, tags.map(x => TAGTH[x] || x).join(" · "), [["small", `ปลายทาง: ${to}${cargo !== "None" ? ` · สินค้า ${cargo}` : ""}`]]);
  }).join("");
  const done = st.sd.filter(n => STD.some(x => x[0] === n)).length;
  return `<p class="mute">Standard Order ทั้ง 400 งาน (เลข 200–599) เริ่มรับได้ตั้งแต่ตอนที่ 3 ทำซ้ำได้หลังพักสั้น ๆ ชื่องานคงเป็นภาษาอังกฤษตามในเกมเพื่อให้ค้นหาตรงกัน จัดกลุ่มตามผู้ขอ Milestone ต้องได้แรงก์สูงสุดทุกงาน ติ๊กเมื่อได้แรงก์สูงสุดแล้ว (ทำไปแล้ว ${done}/400)</p>` +
    chipBar([["all", "ทั้งหมด"], ["left", "ยังไม่ทำ"], ["mx", "เม็กซิโก"], ["au", "ออสเตรเลีย"], ["sp", "Seasoned Porter (กำจัด/ทำลาย 17 งาน)"], ...Object.entries(TAGTH)]) +
    `<input type="search" id="wq" value="${esc(q)}" placeholder="ค้นหาชื่องาน ผู้ขอ หรือปลายทาง" aria-label="ค้นหา Standard Order">` +
    `<p class="mute">แสดง ${rows.length} จาก ${STD.length} งาน</p><div class="wlist">${list || `<p class="empty">ไม่พบงานที่ตรงกับเงื่อนไข</p>`}</div>`;
};
const znView = () => {
  const cmpOf = (lm, d) => { const l = lm && (LOC[lm] || lm); return lm && d ? compass([lm, d]) : "" };
  const reg = c => c === "MX" ? "เม็กซิโก" : "ออสเตรเลีย";
  const pill = ([id, c, n]) => `<label class="tl" for="zn-${id}"><input type="checkbox" id="zn-${id}" data-k="zn" data-i="${id}" ${st.zn.includes(id) ? "checked" : ""}><span>${esc(n)}<small>${reg(c)}</small></span></label>`;
  const cnt = arr => `${arr.filter(x => st.zn.includes(x[0])).length}/${arr.length}`;
  return `<p class="mute">รวมพื้นที่ที่ต้องระวังและจุดสำรวจทั้งสองภูมิภาค ชื่อตามในเกมจากเช็กลิสต์ของ Wand บางรายการเพิ่มข้อมูลจาก Aid Request และ Standard Order เข็มทิศบอกทิศของพื้นที่เทียบกับจุดสังเกต ติ๊กเมื่อเคลียร์หรือค้นพบแล้ว ตำแหน่งแม่นยำดูได้จาก <a href="https://wand.com/en/maps/death-stranding-2-on-the-beach/austrailia">แผนที่ Wand</a></p>
<h3>พื้นที่ BT ${cnt(BTA)}</h3>
<p class="mute">เขตที่มี BT และฝน Timefall ใช้ BB หรือ Odradek สแกนก่อนเข้า เลี่ยงได้ก็เลี่ยง หรือเตรียมกระสุนเลือด Blood Grenade และ EX Grenade ไว้ Wand นับในออสเตรเลีย 16 จุดและเม็กซิโก 3 จุด รายการนี้มีเฉพาะจุดที่ระบุชื่อ</p>
<div class="wlist">${BTA.map(([id, c, n, desc, lm, d]) => chk("zn", id, n, reg(c), [["small", desc]], cmpOf(lm, d))).join("")}</div>
<h3>แคมป์ศัตรู ${cnt(CAMPS)}</h3>
<p class="mute">Bandits อยู่ในเม็กซิโก ส่วน Brigands และ Armed Survivalists อยู่ในออสเตรเลีย (ภาค 2 ไม่มี MULE แบบภาคแรก) Wand นับแคมป์ Bandits 3, Brigands 3 และ Armed Survivalists 4 จุด รายการนี้รวมแคมป์ที่คู่มืออื่นระบุไว้ด้วย บางจุดอาจเป็นแคมป์เดียวกัน</p>
<div class="wlist">${CAMPS.map(([id, c, side, loc, src, lm, d]) => chk("zn", id, `${side}: ${loc}`, reg(c), [["small", `ข้อมูลจาก ${src}`]], cmpOf(lm, d))).join("")}</div>
<h3>จุดน่าสนใจ ${cnt(POI)}</h3>
<div class="pbg">${POI.map(pill).join("")}</div>
<h3>พื้นที่อันตราย ${cnt(WARN)}</h3>
<p class="mute">พื้นที่ที่มีภัยธรรมชาติหรือภูมิประเทศอันตราย เช่น แม่น้ำเชี่ยว ทะเลสาบทาร์ ทางเดินภูเขาน้ำแข็ง และทะเลทราย เตรียมอุปกรณ์ให้เหมาะก่อนเข้า</p>
<div class="pbg">${WARN.map(pill).join("")}</div>`;
};
const draw = () => {
  $("wtabs").querySelectorAll("button").forEach(b => b.setAttribute("aria-selected", b.dataset.v === view));
  $("wpane").innerHTML = view === "road" ? road() : view === "mo" ? moView() : view === "fac" ? facView() : view === "hs" ? hsView() : view === "inf" ? infView() : view === "ar" ? arView() : view === "so" ? soView() : view === "ms" ? msView() : view === "sd" ? sdView() : view === "zn" ? znView() : trView();
  sum();
};
$("wtabs").innerHTML = VIEWS.map(([k, l]) => `<button type="button" role="tab" data-v="${k}" aria-selected="false">${l}</button>`).join("");
$("wtabs").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; view = b.dataset.v; flt = "all"; draw() });
$("wpane").addEventListener("change", e => {
  const t = e.target;
  if (t.dataset.mo) { const n = +t.dataset.mo; st = { ...st, mo: t.checked ? [...st.mo, n] : st.mo.filter(x => x !== n) } }
  if (t.dataset.tr) { const n = +t.dataset.tr; st = { ...st, tr: t.checked ? [...st.tr, n] : st.tr.filter(x => x !== n) } }
  if (t.dataset.tl) {
    const c = t.dataset.tl; st = { ...st, tl: t.checked ? [...st.tl, c] : st.tl.filter(x => x !== c) };
    const r = RAILS.find(x => tlCodes(x).includes(c)), codes = tlCodes(r), done = codes.filter(x => st.tl.includes(x)).length, art = t.closest(".rail");
    art.querySelector("[data-rc]").textContent = done; art.classList.toggle("full", done === codes.length);
  }
  if (t.dataset.dk) {
    const n = +t.dataset.dk; st = { ...st, dk: t.checked ? [...st.dk, n] : st.dk.filter(x => x !== n) };
    const done = st.dk.filter(x => x >= 1 && x <= DK_N).length, art = $("dkx");
    art.querySelector("[data-rc]").textContent = done; art.classList.toggle("full", done === DK_N);
  }
  if (t.dataset.pb) {
    const n = +t.dataset.pb; st = { ...st, pb: t.checked ? [...st.pb, n] : st.pb.filter(x => x !== n) };
    const done = st.pb.filter(x => x >= 1 && x <= PB_N).length, art = $("pbx");
    art.querySelector("[data-rc]").textContent = done; art.classList.toggle("full", done === PB_N);
  }
  if (t.dataset.ap) {
    const c = t.dataset.ap; st = { ...st, ap: t.checked ? [...st.ap, c] : st.ap.filter(x => x !== c) };
    const art = t.closest(".rail"), r = ROADS.find(x => x[0] === art.dataset.road), done = apCodes(r).filter(x => st.ap.includes(x)).length;
    art.querySelector("[data-rc]").textContent = done; art.classList.toggle("full", done === r[1]);
  }
  if (t.dataset.k) { const k = t.dataset.k, n = +t.dataset.i; st = { ...st, [k]: t.checked ? [...st[k], n] : st[k].filter(x => x !== n) } }
  if (t.dataset.hs) { const n = +t.dataset.hs; st = { ...st, hs: t.checked ? [...st.hs, n] : st.hs.filter(x => x !== n) } }
  save(); sum();
  if ((view === "ms" && (t.dataset.k === "an" || t.dataset.k === "bi" || t.dataset.k === "ms")) || (view === "zn" && t.dataset.k === "zn")) { const y = scrollY; draw(); scrollTo(0, y); }
});
$("wpane").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.fac) { st = { ...st, fac: { ...st.fac, [b.dataset.fac]: +b.dataset.s } }; save(); const y = scrollY; draw(); scrollTo(0, y); return }
  if (b.dataset.f) { flt = b.dataset.f; draw() }
});
$("wpane").addEventListener("input", e => { if (e.target.id === "wq") { const p = e.target.selectionStart; draw(); const w = $("wq"); w.focus(); w.setSelectionRange(p, p) } });
let armed = false;
$("wreset").addEventListener("click", () => {
  if (!armed) { armed = true; $("wreset").textContent = "กดอีกครั้งเพื่อยืนยันการล้าง"; setTimeout(() => { armed = false; $("wreset").textContent = "ล้างความคืบหน้า" }, 4000); return }
  armed = false; st = { mo: [], fac: {}, tr: [], hs: [], mn: [], rd: [], ml: [], tl: [], ap: [], pb: [], dk: [], cr: [], ar: [], so: [], an: [], bi: [], ms: [], sd: [], zn: [] }; save(); $("wreset").textContent = "ล้างความคืบหน้า"; draw();
});
draw();
}

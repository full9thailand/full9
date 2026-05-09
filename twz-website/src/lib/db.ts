import Database from "better-sqlite3";
import path from "path";

const DB_PATH = path.join(process.cwd(), "data", "twz.db");

let _db: Database.Database | null = null;

export function getDb(): Database.Database {
  if (!_db) {
    const fs = require("fs");
    const dir = path.dirname(DB_PATH);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

    _db = new Database(DB_PATH);
    _db.pragma("journal_mode = WAL");
    _db.pragma("foreign_keys = ON");
    initDb(_db);
  }
  return _db;
}

function initDb(db: Database.Database) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS company_info (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL,
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS hero_slides (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      subtitle TEXT NOT NULL,
      bg_class TEXT DEFAULT 'from-primary to-primary-light',
      cta_label TEXT DEFAULT '',
      cta_href TEXT DEFAULT '',
      sort_order INTEGER DEFAULT 0,
      active INTEGER DEFAULT 1,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS businesses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT UNIQUE NOT NULL,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      icon TEXT NOT NULL,
      color TEXT DEFAULT 'bg-blue-500',
      sort_order INTEGER DEFAULT 0,
      active INTEGER DEFAULT 1,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS timeline_events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      year TEXT NOT NULL,
      year_be TEXT NOT NULL,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      sort_order INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS subsidiaries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      business TEXT NOT NULL,
      icon TEXT DEFAULT '',
      color TEXT DEFAULT 'bg-blue-500',
      sort_order INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS news_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      date TEXT NOT NULL,
      category TEXT NOT NULL,
      excerpt TEXT NOT NULL,
      image TEXT DEFAULT '/images/news-default.jpg',
      active INTEGER DEFAULT 1,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS investor_docs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      date TEXT NOT NULL,
      type TEXT NOT NULL,
      file_url TEXT DEFAULT '',
      active INTEGER DEFAULT 1,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS stores (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      location TEXT DEFAULT '',
      phone TEXT NOT NULL,
      type TEXT NOT NULL,
      active INTEGER DEFAULT 1,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS job_positions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      department TEXT NOT NULL,
      location TEXT NOT NULL,
      type TEXT DEFAULT 'Full-time',
      requirements TEXT NOT NULL,
      active INTEGER DEFAULT 1,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS contact_extensions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      dept TEXT NOT NULL,
      ext TEXT NOT NULL,
      sort_order INTEGER DEFAULT 0
    );
  `);

  // Seed if empty
  const count = db.prepare("SELECT COUNT(*) as c FROM company_info").get() as { c: number };
  if (count.c === 0) seedDb(db);
}

function seedDb(db: Database.Database) {
  const insertCompany = db.prepare("INSERT OR IGNORE INTO company_info (key, value) VALUES (?, ?)");
  const companyData: [string, string][] = [
    ["name", "บริษัท ทีดับบลิวแซด คอร์ปอเรชั่น จำกัด (มหาชน)"],
    ["nameEn", "TWZ Corporation Public Company Limited"],
    ["tagline", "Smart Phone for Everyone"],
    ["description", "ผู้จัดจำหน่ายโทรศัพท์มือถือ สมาร์ทโฟน และอุปกรณ์สื่อสารครบวงจร พร้อมขยายธุรกิจสู่อสังหาริมทรัพย์ พลังงานทดแทน ยานยนต์ไฟฟ้า เครื่องมือแพทย์ และผลิตภัณฑ์จากกัญชง"],
    ["phone1", "089-529-1000"],
    ["phone2", "084-328-1222"],
    ["officePhone", "0 2275 9789"],
    ["fax", "0 2275 9798"],
    ["email", "info@twz.co.th"],
    ["address", "269 ถนนรัชดาภิเษก แขวงรัชดาภิเษก เขตดินแดง กรุงเทพฯ 10400"],
    ["serviceCenterAddress", "271 อาคาร A1 ถนนรัชดาภิเษก แขวงรัชดาภิเษก เขตดินแดง กรุงเทพฯ 10400"],
    ["serviceCenterPhone", "084-3284-333"],
    ["workingHours", "จันทร์-ศุกร์ เวลาทำการ 09:00 – 18:00 น."],
    ["facebook", "twzfanpage"],
    ["line", "@twzsmartphone"],
    ["onlineStore", "https://www.twzstore.com"],
    ["recruitEmail1", "recruit@twz.co.th"],
    ["recruitEmail2", "hr@twz.co.th"],
    ["hrContact", "คุณสุภิญญา ยูซุค (อ้วย)"],
    ["hrPhone", "02-275-9789 ต่อ 103 หรือ 089-201-1818"],
  ];
  for (const [k, v] of companyData) insertCompany.run(k, v);

  const insertSlide = db.prepare("INSERT INTO hero_slides (title, subtitle, bg_class, cta_label, cta_href, sort_order) VALUES (?, ?, ?, ?, ?, ?)");
  insertSlide.run("TWZ Corporation", "Smart Phone for Everyone — ผู้นำด้านการจัดจำหน่ายสมาร์ทโฟนและอุปกรณ์สื่อสารครบวงจร", "from-primary to-primary-light", "ร้านค้าออนไลน์", "https://www.twzstore.com", 1);
  insertSlide.run("AIS Store by TWZ", "ตัวแทนจำหน่ายผลิตภัณฑ์และบริการ AIS อย่างเป็นทางการ กว่า 16 สาขาทั่วกรุงเทพฯ", "from-green-700 to-green-500", "ดูสาขา", "/stores", 2);
  insertSlide.run("ขยายธุรกิจสู่อนาคต", "อสังหาริมทรัพย์ • พลังงานทดแทน • ยานยนต์ไฟฟ้า • เครื่องมือแพทย์ • IoT", "from-blue-900 to-indigo-700", "เรียนรู้เพิ่มเติม", "/about", 3);

  const insertBiz = db.prepare("INSERT INTO businesses (slug, title, description, icon, color, sort_order) VALUES (?, ?, ?, ?, ?, ?)");
  insertBiz.run("mobile", "จัดจำหน่ายสมาร์ทโฟน", "จัดจำหน่ายโทรศัพท์มือถือแบรนด์ TWZ และแบรนด์ชั้นนำ ผ่านร้านค้ามากกว่า 300 สาขาทั่วประเทศ", "Smartphone", "bg-blue-500", 1);
  insertBiz.run("ais", "AIS Store by TWZ", "ตัวแทนจำหน่ายผลิตภัณฑ์และบริการ AIS อย่างเป็นทางการ ภายใต้แบรนด์ Telewiz", "Radio", "bg-green-500", 2);
  insertBiz.run("realestate", "อสังหาริมทรัพย์", "พัฒนาโครงการที่อยู่อาศัยและพื้นที่พาณิชย์ ผ่านบริษัท ปิยะชาติ จำกัด", "Building2", "bg-amber-500", 3);
  insertBiz.run("ev", "ยานยนต์ไฟฟ้า (EV)", "จำหน่ายรถยนต์ไฟฟ้าผ่านบริษัท Electra Motive ร่วมกับ Skywell Thailand", "Car", "bg-emerald-500", 4);
  insertBiz.run("medical", "เครื่องมือแพทย์", "ผลิตและจำหน่ายเครื่องมือแพทย์และเวชภัณฑ์ ผ่านบริษัท Scinit Goift", "HeartPulse", "bg-red-500", 5);
  insertBiz.run("cbd", "ผลิตภัณฑ์กัญชงและกัญชา", "ผลิตและจำหน่ายผลิตภัณฑ์จากกัญชงและกัญชา ผ่านบริษัท CBD Corporation", "Leaf", "bg-lime-600", 6);

  const insertTimeline = db.prepare("INSERT INTO timeline_events (year, year_be, title, description, sort_order) VALUES (?, ?, ?, ?, ?)");
  insertTimeline.run("1991", "2534", "ก่อตั้งบริษัท", "จัดตั้งบริษัทย่อย ปิยะชาติ จำกัด พัฒนาโครงการที่อยู่อาศัยและพื้นที่สำนักงาน", 1);
  insertTimeline.run("1994", "2537", "เริ่มธุรกิจมือถือ", "ได้รับสิทธิ์แฟรนไชส์จาก AIS ภายใต้แบรนด์ Telewiz เปิดสาขาแรกที่เซ็นทรัลพลาซา รามอินทรา", 2);
  insertTimeline.run("2008", "2551", "แบรนด์ TWZ", "เริ่มจำหน่ายโทรศัพท์มือถือภายใต้แบรนด์ TWZ ของตัวเอง", 3);
  insertTimeline.run("2012", "2555", "ขยายสู่จีน", "จัดตั้งสำนักงานตัวแทนที่เมืองเซินเจิ้น ประเทศจีน", 4);
  insertTimeline.run("2013", "2556", "TZ Trading", "จัดตั้ง TZ Trading จำกัด สำหรับจำหน่ายมือถือและนำเข้า-ส่งออก", 5);
  insertTimeline.run("2020", "2563", "ยานยนต์ไฟฟ้า", "จัดตั้ง Electra Motive จำกัด ถือหุ้น Skywell Thailand และ Rich Asia Industry", 6);
  insertTimeline.run("2021", "2564", "แพทย์และ CBD", "จัดตั้ง Scinit Goift (เครื่องมือแพทย์) และ CBD Corporation (ผลิตภัณฑ์กัญชง)", 7);

  const insertSub = db.prepare("INSERT INTO subsidiaries (name, business, icon, color, sort_order) VALUES (?, ?, ?, ?, ?)");
  insertSub.run("Piyachat Co., Ltd.", "อสังหาริมทรัพย์", "Building2", "bg-amber-500", 1);
  insertSub.run("TZ Trading Co., Ltd.", "จำหน่ายมือถือ/นำเข้า-ส่งออก", "Smartphone", "bg-blue-500", 2);
  insertSub.run("Electra Motive Co., Ltd.", "ยานยนต์ไฟฟ้า", "Car", "bg-emerald-500", 3);
  insertSub.run("Scinit Goift Co., Ltd.", "เครื่องมือแพทย์/เวชภัณฑ์", "HeartPulse", "bg-red-500", 4);
  insertSub.run("CBD Corporation Co., Ltd.", "ผลิตภัณฑ์กัญชง-กัญชา", "Leaf", "bg-lime-600", 5);

  const insertNews = db.prepare("INSERT INTO news_items (title, date, category, excerpt) VALUES (?, ?, ?, ?)");
  insertNews.run("รายงานการประชุมสามัญผู้ถือหุ้น ประจำปี 2569", "2026-04-21", "ประชุมผู้ถือหุ้น", "รายงานการประชุมสามัญผู้ถือหุ้น ประจำปี 2569 ณ วันที่ 21 เมษายน 2569");
  insertNews.run("รายงานประจำปี 2568 (One Report)", "2025-12-31", "รายงานประจำปี", "รายงานประจำปี 2568 ฉบับภาษาไทย รูปแบบ One Report");
  insertNews.run("รายงานการประชุมสามัญผู้ถือหุ้น ประจำปี 2568", "2025-04-30", "ประชุมผู้ถือหุ้น", "รายงานการประชุมสามัญผู้ถือหุ้น ประจำปี 2568");
  insertNews.run("หนังสือเชิญประชุมสามัญผู้ถือหุ้น ประจำปี 2568", "2025-04-11", "ประชุมผู้ถือหุ้น", "เรียนเชิญผู้ถือหุ้นเข้าร่วมประชุมสามัญประจำปี 2568");
  insertNews.run("รายงานประจำปี 2567", "2024-12-31", "รายงานประจำปี", "รายงานประจำปี 2567 ฉบับภาษาไทยและภาษาอังกฤษ");
  insertNews.run("แจ้งสิทธิจองซื้อหุ้นกู้แปลงสภาพ", "2024-06-04", "นักลงทุน", "แจ้งสิทธิการจองซื้อหุ้นกู้แปลงสภาพให้แก่ผู้ถือหุ้นเดิม");
  insertNews.run("แจ้งการใช้สิทธิแปลงสภาพหุ้นกู้ครั้งสุดท้าย", "2024-05-21", "นักลงทุน", "แจ้งการใช้สิทธิแปลงสภาพหุ้นกู้ครั้งสุดท้าย");
  insertNews.run("การใช้สิทธิ Warrant ครั้งที่ 3 (TWZ-W7)", "2023-06-26", "นักลงทุน", "แจ้งการใช้สิทธิ Warrant รุ่น TWZ-W7 ครั้งที่ 3");

  const insertDoc = db.prepare("INSERT INTO investor_docs (title, date, type) VALUES (?, ?, ?)");
  insertDoc.run("รายงานการประชุมสามัญผู้ถือหุ้น ประจำปี 2569", "2026-04-21", "meeting");
  insertDoc.run("รายงานประจำปี 2568 (One Report)", "2025-12-31", "annual");
  insertDoc.run("รายงานการประชุมสามัญผู้ถือหุ้น ประจำปี 2568", "2025-04-30", "meeting");
  insertDoc.run("หนังสือเชิญประชุมสามัญผู้ถือหุ้น ประจำปี 2568", "2025-04-18", "meeting");
  insertDoc.run("รายงานประจำปี 2567", "2024-12-31", "annual");
  insertDoc.run("รายงานการประชุมสามัญผู้ถือหุ้น ประจำปี 2567", "2024-04-30", "meeting");
  insertDoc.run("แจ้งสิทธิจองซื้อหุ้นกู้แปลงสภาพ", "2024-06-01", "bond");

  const insertStore = db.prepare("INSERT INTO stores (name, location, phone, type) VALUES (?, ?, ?, ?)");
  insertStore.run("Fashion Island", "ฝั่ง Robinson ชั้น 3", "085-223-5000", "AIS Store");
  insertStore.run("Central Rama 2", "ชั้น 2", "085-222-8000", "AIS Store");
  insertStore.run("Central Ramintra", "ชั้น 2", "085-221-6000", "AIS Store");
  insertStore.run("Central Pinklao", "ชั้น 3 Digital Arena", "085-221-7000", "AIS Store");
  insertStore.run("Lotus Lak Si", "บางเขน ชั้น 2", "085-225-3000", "Telewiz");
  insertStore.run("Lotus Bang Na-Trad", "ชั้น 2", "085-225-9000", "Telewiz");
  insertStore.run("Lotus Rattanathibet", "", "085-225-7000", "Telewiz");
  insertStore.run("Lotus Srinakarin", "ชั้น 2", "065-223-6000", "Telewiz");
  insertStore.run("Lotus Sukhumvit 50", "BTS อ่อนนุช ชั้น 2", "085-225-1000", "Telewiz");
  insertStore.run("Lotus Rama 3", "ชั้น 2", "085-225-8000", "Telewiz");
  insertStore.run("Big C Bang Plee", "", "087-070-1555", "Telewiz");
  insertStore.run("Big C On Nut", "", "084-328-4222", "Telewiz");
  insertStore.run("Market Village Suvarnabhumi", "", "087-070-1000", "AIS Store");
  insertStore.run("สาขารัชดา 19", "ซอยรัชดา 19 (สำนักงานใหญ่)", "02-275-9789", "สำนักงานใหญ่");

  const insertJob = db.prepare("INSERT INTO job_positions (title, department, location, type, requirements) VALUES (?, ?, ?, ?, ?)");
  insertJob.run("พนักงานขาย (Sales)", "ฝ่ายขาย", "สาขาต่างๆ ทั่วกรุงเทพฯ", "Full-time", "วุฒิ ม.6 ขึ้นไป, มีประสบการณ์ด้านการขาย, มีใจรักบริการ");
  insertJob.run("ช่างเทคนิค (Technician)", "ศูนย์บริการ", "สำนักงานใหญ่", "Full-time", "วุฒิ ปวส. ขึ้นไป สาขาอิเล็กทรอนิกส์, มีประสบการณ์ซ่อมมือถือ");

  const insertExt = db.prepare("INSERT INTO contact_extensions (dept, ext, sort_order) VALUES (?, ?, ?)");
  insertExt.run("ฝ่ายขายส่ง", "1", 1);
  insertExt.run("ฝ่ายขายปลีก", "2", 2);
  insertExt.run("ฝ่ายผลิตภัณฑ์", "3", 3);
  insertExt.run("ฝ่ายการเงิน", "4", 4);
  insertExt.run("ฝ่ายการตลาด", "5", 5);
  insertExt.run("ฝ่ายทรัพยากรบุคคล", "6", 6);
  insertExt.run("ฝ่ายไอที", "7", 7);
  insertExt.run("โอเปอเรเตอร์", "0", 8);
}

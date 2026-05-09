import { getDb } from "@/lib/db";
import { MapPin, Phone, Clock, Mail, Globe, MessageCircle } from "lucide-react";

export const dynamic = "force-dynamic";

export default function ContactPage() {
  const db = getDb();
  const settingsRows = db.prepare("SELECT key, value FROM company_info").all() as { key: string; value: string }[];
  const settings: Record<string, string> = {};
  for (const r of settingsRows) settings[r.key] = r.value;
  const extensions = db.prepare("SELECT * FROM contact_extensions ORDER BY sort_order").all() as any[];

  return (
    <>
      <section className="gradient-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">ติดต่อเรา</h1>
          <p className="text-white/80 text-lg">พร้อมให้บริการและตอบทุกคำถามของคุณ</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-surface rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 gradient-primary text-white rounded-lg flex items-center justify-center">
                    <MapPin size={20} />
                  </div>
                  <h2 className="text-lg font-semibold text-primary">สำนักงานใหญ่</h2>
                </div>
                <p className="text-gray-600 mb-3">{settings.address || "269 ถนนรัชดาภิเษก แขวงรัชดาภิเษก เขตดินแดง กรุงเทพฯ 10400"}</p>
                <div className="flex items-center gap-2 text-gray-600 mb-2">
                  <Phone size={16} /> <span>{settings.officePhone || "0 2275 9789"}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600 mb-2">
                  <Mail size={16} /> <span>Fax: {settings.fax || "0 2275 9798"}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Clock size={16} /> <span>{settings.workingHours || "จันทร์-ศุกร์ 09:00 – 18:00 น."}</span>
                </div>
              </div>

              <div className="bg-surface rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-green-500 text-white rounded-lg flex items-center justify-center">
                    <Phone size={20} />
                  </div>
                  <h2 className="text-lg font-semibold text-primary">ศูนย์บริการ</h2>
                </div>
                <p className="text-gray-600 mb-3">{settings.serviceCenterAddress || "271 อาคาร A1 ถนนรัชดาภิเษก แขวงรัชดาภิเษก เขตดินแดง กรุงเทพฯ 10400"}</p>
                <div className="flex items-center gap-2 text-gray-600 mb-2">
                  <Phone size={16} /> <span>{settings.serviceCenterPhone || "084-3284-333"}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Clock size={16} /> <span>{settings.workingHours || "จันทร์-ศุกร์ 09:00 – 18:00 น."}</span>
                </div>
              </div>

              <div className="bg-surface rounded-2xl p-6">
                <h2 className="text-lg font-semibold text-primary mb-4">Call Center</h2>
                <div className="flex gap-4">
                  <a href={`tel:${settings.phone1 || "089-529-1000"}`} className="text-2xl font-bold text-secondary hover:text-secondary-light transition">
                    {settings.phone1 || "089-529-1000"}
                  </a>
                  <a href={`tel:${settings.phone2 || "084-328-1222"}`} className="text-2xl font-bold text-gray-400 hover:text-primary transition">
                    {settings.phone2 || "084-328-1222"}
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <a
                  href={`https://www.facebook.com/${settings.facebook || "twzfanpage"}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-blue-600 text-white rounded-xl p-4 flex items-center gap-3 hover:bg-blue-700 transition"
                >
                  <Globe size={24} />
                  <div>
                    <div className="font-semibold">Facebook</div>
                    <div className="text-sm text-white/80">{settings.facebook || "twzfanpage"}</div>
                  </div>
                </a>
                <a
                  href={`https://line.me/R/ti/p/${settings.line || "@twzsmartphone"}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-green-500 text-white rounded-xl p-4 flex items-center gap-3 hover:bg-green-600 transition"
                >
                  <MessageCircle size={24} />
                  <div>
                    <div className="font-semibold">LINE</div>
                    <div className="text-sm text-white/80">{settings.line || "@twzsmartphone"}</div>
                  </div>
                </a>
              </div>
            </div>

            <div>
              <div className="bg-surface rounded-2xl p-6 mb-6">
                <h2 className="text-lg font-semibold text-primary mb-4">หมายเลขภายใน</h2>
                <div className="grid grid-cols-2 gap-3">
                  {extensions.map((ext: any) => (
                    <div key={ext.id} className="bg-white rounded-lg p-3 flex justify-between items-center">
                      <span className="text-sm text-gray-700">{ext.dept}</span>
                      <span className="text-sm font-bold text-primary bg-primary/10 rounded-full px-3 py-1">กด {ext.ext}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-surface rounded-2xl p-6">
                <h2 className="text-lg font-semibold text-primary mb-4">ส่งข้อความถึงเรา</h2>
                <form className="space-y-4">
                  <div>
                    <label className="block text-sm text-gray-700 mb-1">ชื่อ-นามสกุล</label>
                    <input type="text" className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-700 mb-1">อีเมล</label>
                    <input type="email" className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-700 mb-1">เบอร์โทร</label>
                    <input type="tel" className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-700 mb-1">ข้อความ</label>
                    <textarea rows={4} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none" />
                  </div>
                  <button
                    type="submit"
                    className="w-full gradient-primary text-white font-semibold py-3 rounded-lg hover:opacity-90 transition"
                  >
                    ส่งข้อความ
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

import { getDb } from "@/lib/db";
import { Briefcase, MapPin, Clock, Mail, Phone, Download, User } from "lucide-react";

export const dynamic = "force-dynamic";

const applicationMethods = [
  {
    icon: <User size={24} />,
    method: "สมัครด้วยตนเอง",
    detailKey: "walkIn",
  },
  {
    icon: <Mail size={24} />,
    method: "สมัครทาง Email",
    detailKey: "email",
  },
  {
    icon: <Download size={24} />,
    method: "สมัครทางไปรษณีย์",
    detailKey: "mail",
  },
];

export default function CareersPage() {
  const db = getDb();
  const positions = db.prepare("SELECT * FROM job_positions WHERE active=1 ORDER BY id").all() as any[];
  const settingsRows = db.prepare("SELECT key, value FROM company_info WHERE key IN ('recruitEmail1', 'recruitEmail2', 'hrContact', 'hrPhone', 'address')").all() as { key: string; value: string }[];
  const settings: Record<string, string> = {};
  for (const r of settingsRows) settings[r.key] = r.value;

  const methodDetails: Record<string, string> = {
    walkIn: `ทุกวันจันทร์ – ศุกร์ เวลา 09:00-15:00 น. ที่อาคาร D THE WIZ Ratchada 2, ${settings.address || "269 ถนนรัชดาภิเษก กรุงเทพฯ 10400"}`,
    email: `ส่งใบสมัครมาที่ ${settings.recruitEmail1 || "recruit@twz.co.th"} หรือ ${settings.recruitEmail2 || "hr@twz.co.th"}`,
    mail: "ส่งใบสมัครมาที่ ฝ่ายทรัพยากรบุคคล บริษัท ทีดับบลิวแซด คอร์ปอเรชั่น จำกัด (มหาชน)",
  };

  return (
    <>
      <section className="gradient-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">สมัครงาน</h1>
          <p className="text-white/80 text-lg">ร่วมเป็นส่วนหนึ่งของทีม TWZ Corporation</p>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-surface rounded-2xl p-8 mb-12">
            <h2 className="text-2xl font-bold text-primary mb-4">ทำไมต้อง TWZ?</h2>
            <p className="text-gray-600 leading-relaxed">
              TWZ Corporation เป็นบริษัทชั้นนำด้านการจัดจำหน่ายสมาร์ทโฟนและเทคโนโลยี
              ที่เติบโตอย่างต่อเนื่องมากว่า 30 ปี พร้อมขยายธุรกิจสู่ยานยนต์ไฟฟ้า เครื่องมือแพทย์ และอื่นๆ
              เรากำลังมองหาบุคลากรที่มีความสามารถมาร่วมทีมเพื่อเติบโตไปด้วยกัน
            </p>
          </div>

          <h2 className="text-2xl font-bold text-primary mb-6">ตำแหน่งงานว่าง</h2>
          <div className="space-y-4 mb-12">
            {positions.map((pos: any) => (
              <div key={pos.id} className="card-hover bg-white border border-gray-100 rounded-2xl p-6">
                <div className="flex flex-col md:flex-row md:items-center gap-4">
                  <div className="w-12 h-12 gradient-primary text-white rounded-xl flex items-center justify-center shrink-0">
                    <Briefcase size={24} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900">{pos.title}</h3>
                    <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-gray-500">
                      <span className="flex items-center gap-1"><Briefcase size={14} /> {pos.department}</span>
                      <span className="flex items-center gap-1"><MapPin size={14} /> {pos.location}</span>
                      <span className="flex items-center gap-1"><Clock size={14} /> {pos.type}</span>
                    </div>
                    <div className="mt-3">
                      <span className="text-sm text-gray-500">คุณสมบัติ: </span>
                      {pos.requirements.split(",").map((req: string, i: number) => (
                        <span key={i} className="inline-block text-xs bg-primary/5 text-primary rounded-full px-3 py-1 mr-2 mt-1">
                          {req.trim()}
                        </span>
                      ))}
                    </div>
                  </div>
                  <button className="gradient-primary text-white px-6 py-2.5 rounded-lg font-medium hover:opacity-90 transition shrink-0">
                    สมัครเลย
                  </button>
                </div>
              </div>
            ))}
          </div>

          <h2 className="text-2xl font-bold text-primary mb-6">วิธีการสมัคร</h2>
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {applicationMethods.map((m) => (
              <div key={m.method} className="bg-surface rounded-2xl p-6">
                <div className="w-12 h-12 gradient-primary text-white rounded-xl flex items-center justify-center mb-4">
                  {m.icon}
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{m.method}</h3>
                <p className="text-sm text-gray-600">{methodDetails[m.detailKey]}</p>
              </div>
            ))}
          </div>

          <div className="bg-primary/5 rounded-2xl p-6 border border-primary/10">
            <h2 className="text-lg font-semibold text-primary mb-3">ติดต่อฝ่ายทรัพยากรบุคคล</h2>
            <div className="flex flex-col sm:flex-row gap-4 text-gray-600">
              <div className="flex items-center gap-2">
                <User size={16} /> {settings.hrContact || "คุณสุภิญญา ยูซุค (อ้วย)"}
              </div>
              <div className="flex items-center gap-2">
                <Phone size={16} /> {settings.hrPhone || "02-275-9789 ต่อ 103 / 089-201-1818"}
              </div>
              <div className="flex items-center gap-2">
                <Mail size={16} /> {settings.recruitEmail1 || "recruit@twz.co.th"}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

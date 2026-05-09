import TimelineSection from "@/components/TimelineSection";
import { getDb } from "@/lib/db";
import { Smartphone, Radio, Building2, Car, HeartPulse, Leaf, Target, Eye, Users, Globe } from "lucide-react";

export const dynamic = "force-dynamic";

const iconMap: Record<string, React.ReactNode> = {
  Smartphone: <Smartphone size={24} />,
  Radio: <Radio size={24} />,
  Building2: <Building2 size={24} />,
  Car: <Car size={24} />,
  HeartPulse: <HeartPulse size={24} />,
  Leaf: <Leaf size={24} />,
};

export default function AboutPage() {
  const db = getDb();
  const timeline = db.prepare("SELECT * FROM timeline_events ORDER BY sort_order").all() as any[];
  const subsidiaries = db.prepare("SELECT * FROM subsidiaries ORDER BY sort_order").all() as any[];
  const settingsRows = db.prepare("SELECT key, value FROM company_info WHERE key IN ('name', 'description')").all() as { key: string; value: string }[];
  const settings: Record<string, string> = {};
  for (const r of settingsRows) settings[r.key] = r.value;

  return (
    <>
      <section className="gradient-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">เกี่ยวกับเรา</h1>
          <p className="text-white/80 text-lg max-w-2xl">
            TWZ Corporation บริษัทชั้นนำด้านการจัดจำหน่ายสมาร์ทโฟนและเทคโนโลยี ที่เติบโตอย่างต่อเนื่องกว่า 30 ปี
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-primary mb-6">{settings.name || "บริษัท ทีดับบลิวแซด คอร์ปอเรชั่น จำกัด (มหาชน)"}</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                {settings.description || "ผู้จัดจำหน่ายโทรศัพท์มือถือ สมาร์ทโฟน และอุปกรณ์สื่อสารครบวงจร"}
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                มีสาขาหลายแห่งในกรุงเทพฯ และตัวแทนจำหน่ายมากกว่า 300 แห่งทั่วประเทศ
                พร้อมจำหน่ายผ่านช่องทางออนไลน์ครบวงจรทั้ง Lazada, Shopee และทีวีโฮมช้อปปิ้ง
              </p>
              <p className="text-gray-600 leading-relaxed">
                เป็นตัวแทนจำหน่าย AIS อย่างเป็นทางการ ภายใต้แบรนด์ Telewiz
                ให้บริการ SIM, มือถือ และ AIS Fiber
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-surface rounded-2xl p-6 text-center">
                <Target className="mx-auto mb-3 text-primary" size={32} />
                <h3 className="font-semibold text-primary mb-1">วิสัยทัศน์</h3>
                <p className="text-sm text-gray-600">ผู้นำด้านเทคโนโลยีสื่อสารและนวัตกรรม</p>
              </div>
              <div className="bg-surface rounded-2xl p-6 text-center">
                <Eye className="mx-auto mb-3 text-primary" size={32} />
                <h3 className="font-semibold text-primary mb-1">พันธกิจ</h3>
                <p className="text-sm text-gray-600">ส่งมอบเทคโนโลยีคุณภาพให้ทุกคนเข้าถึงได้</p>
              </div>
              <div className="bg-surface rounded-2xl p-6 text-center">
                <Users className="mx-auto mb-3 text-primary" size={32} />
                <h3 className="font-semibold text-primary mb-1">ทีมงาน</h3>
                <p className="text-sm text-gray-600">ทีมงานมืออาชีพที่มุ่งมั่นให้บริการ</p>
              </div>
              <div className="bg-surface rounded-2xl p-6 text-center">
                <Globe className="mx-auto mb-3 text-primary" size={32} />
                <h3 className="font-semibold text-primary mb-1">เครือข่าย</h3>
                <p className="text-sm text-gray-600">ครอบคลุมทั่วประเทศไทยและจีน</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <TimelineSection timeline={timeline} />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-primary mb-8 text-center">บริษัทในเครือ</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {subsidiaries.map((sub: any) => (
              <div key={sub.id} className="card-hover bg-white border border-gray-100 rounded-2xl p-6">
                <div className={`w-12 h-12 ${sub.color} text-white rounded-xl flex items-center justify-center mb-4`}>
                  {iconMap[sub.icon] || <Building2 size={24} />}
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">{sub.name}</h3>
                <p className="text-sm text-gray-600">{sub.business}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-primary mb-8 text-center">แบรนด์ในเครือ</h2>
          <div className="flex flex-wrap justify-center gap-6">
            {["TWZ", "Telewiz", "Qoovi", "Gear2", "Mitra", "PC Division"].map((brand) => (
              <div key={brand} className="bg-white rounded-xl px-8 py-4 shadow-sm border border-gray-100 text-lg font-semibold text-primary">
                {brand}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

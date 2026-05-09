import HeroSlider from "@/components/HeroSlider";
import BusinessSection from "@/components/BusinessSection";
import TimelineSection from "@/components/TimelineSection";
import { getDb } from "@/lib/db";
import { Phone, Users, Store, Award } from "lucide-react";

export const dynamic = "force-dynamic";

const stats = [
  { icon: <Store size={28} />, value: "300+", label: "สาขาทั่วประเทศ" },
  { icon: <Users size={28} />, value: "30+", label: "ปีแห่งประสบการณ์" },
  { icon: <Phone size={28} />, value: "6", label: "กลุ่มธุรกิจ" },
  { icon: <Award size={28} />, value: "5", label: "บริษัทในเครือ" },
];

export default function HomePage() {
  const db = getDb();
  const slides = db.prepare("SELECT * FROM hero_slides WHERE active=1 ORDER BY sort_order").all() as any[];
  const businesses = db.prepare("SELECT * FROM businesses WHERE active=1 ORDER BY sort_order").all() as any[];
  const timeline = db.prepare("SELECT * FROM timeline_events ORDER BY sort_order").all() as any[];
  const settings = db.prepare("SELECT key, value FROM company_info WHERE key IN ('onlineStore')").all() as { key: string; value: string }[];
  const onlineStore = settings.find(s => s.key === "onlineStore")?.value || "https://www.twzstore.com";

  return (
    <>
      <HeroSlider slides={slides} />

      <section className="py-12 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="w-14 h-14 gradient-primary text-white rounded-xl flex items-center justify-center mx-auto mb-3">
                  {s.icon}
                </div>
                <div className="text-3xl font-bold text-primary">{s.value}</div>
                <div className="text-sm text-gray-500 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BusinessSection businesses={businesses} />
      <TimelineSection timeline={timeline} />

      <section className="py-20 gradient-primary text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">สนใจสินค้าของเรา?</h2>
          <p className="text-white/80 text-lg mb-8">
            เยี่ยมชมร้านค้าออนไลน์หรือติดต่อสอบถามได้ทันที
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={onlineStore}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-secondary text-primary-dark font-semibold px-8 py-3 rounded-full hover:bg-secondary-light transition"
            >
              ร้านค้าออนไลน์
            </a>
            <a
              href="/contact"
              className="border-2 border-white/30 px-8 py-3 rounded-full hover:bg-white/10 transition"
            >
              ติดต่อเรา
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

"use client";

import { useState, useEffect } from "react";
import { Save, FileText, Loader2 } from "lucide-react";

interface BusinessItem { id: number; slug: string; title: string; description: string; icon: string; color: string; }
interface TimelineItem { id: number; year: string; year_be: string; title: string; description: string; }

export default function AdminPagesPage() {
  const [tab, setTab] = useState<"company" | "businesses" | "timeline">("company");
  const [companyInfo, setCompanyInfo] = useState<Record<string, string>>({});
  const [businesses, setBusinesses] = useState<BusinessItem[]>([]);
  const [timeline, setTimeline] = useState<TimelineItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    Promise.all([
      fetch("/api/company").then(r => r.json()),
      fetch("/api/businesses").then(r => r.json()),
      fetch("/api/timeline").then(r => r.json()),
    ]).then(([c, b, t]) => {
      setCompanyInfo(c); setBusinesses(b); setTimeline(t); setLoading(false);
    });
  }, []);

  const handleSave = async () => {
    if (tab === "company") {
      await fetch("/api/company", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(companyInfo) });
    } else if (tab === "businesses") {
      await fetch("/api/businesses", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(businesses) });
    } else {
      await fetch("/api/timeline", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(timeline) });
    }
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const tabs = [
    { key: "company" as const, label: "ข้อมูลบริษัท" },
    { key: "businesses" as const, label: "ธุรกิจของเรา" },
    { key: "timeline" as const, label: "ประวัติบริษัท" },
  ];

  if (loading) return <div className="flex items-center justify-center py-20"><Loader2 className="animate-spin text-primary" size={32} /></div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">จัดการหน้าเว็บ</h1>
          <p className="text-gray-500 mt-1">แก้ไขเนื้อหาหน้าเว็บหลักทั้งหมด (บันทึกลง Database)</p>
        </div>
        <button onClick={handleSave} className="flex items-center gap-2 bg-primary text-white px-4 py-2.5 rounded-lg hover:bg-primary-light transition font-medium text-sm">
          <Save size={18} /> {saved ? "บันทึกแล้ว!" : "บันทึกทั้งหมด"}
        </button>
      </div>

      <div className="flex gap-1 mb-6 bg-gray-100 rounded-lg p-1 w-fit">
        {tabs.map((t) => (
          <button key={t.key} onClick={() => setTab(t.key)} className={`px-4 py-2 rounded-lg text-sm font-medium transition ${tab === t.key ? "bg-white text-primary shadow-sm" : "text-gray-500 hover:text-gray-700"}`}>{t.label}</button>
        ))}
      </div>

      {tab === "company" && (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">ข้อมูลบริษัท</h2>
          <div className="space-y-4">
            <div><label className="block text-sm font-medium text-gray-700 mb-1">ชื่อบริษัท (ไทย)</label><input type="text" value={companyInfo.name || ""} onChange={(e) => setCompanyInfo({ ...companyInfo, name: e.target.value })} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">ชื่อบริษัท (อังกฤษ)</label><input type="text" value={companyInfo.nameEn || ""} onChange={(e) => setCompanyInfo({ ...companyInfo, nameEn: e.target.value })} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Tagline</label><input type="text" value={companyInfo.tagline || ""} onChange={(e) => setCompanyInfo({ ...companyInfo, tagline: e.target.value })} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">คำอธิบายบริษัท</label><textarea rows={4} value={companyInfo.description || ""} onChange={(e) => setCompanyInfo({ ...companyInfo, description: e.target.value })} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none" /></div>
          </div>
        </div>
      )}

      {tab === "businesses" && (
        <div className="space-y-4">
          {businesses.map((biz, idx) => (
            <div key={biz.id} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-4"><div className="w-8 h-8 bg-primary/10 text-primary rounded-lg flex items-center justify-center"><FileText size={16} /></div><h3 className="font-semibold text-gray-900">ธุรกิจ #{idx + 1}: {biz.slug}</h3></div>
              <div className="grid md:grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium text-gray-700 mb-1">ชื่อธุรกิจ</label><input type="text" value={biz.title} onChange={(e) => setBusinesses(businesses.map((b) => b.id === biz.id ? { ...b, title: e.target.value } : b))} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" /></div>
                <div><label className="block text-sm font-medium text-gray-700 mb-1">รายละเอียด</label><input type="text" value={biz.description} onChange={(e) => setBusinesses(businesses.map((b) => b.id === biz.id ? { ...b, description: e.target.value } : b))} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" /></div>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "timeline" && (
        <div className="space-y-4">
          {timeline.map((item) => (
            <div key={item.id} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
              <div className="grid md:grid-cols-4 gap-4">
                <div><label className="block text-sm font-medium text-gray-700 mb-1">ปี ค.ศ.</label><input type="text" value={item.year} onChange={(e) => setTimeline(timeline.map((t) => t.id === item.id ? { ...t, year: e.target.value } : t))} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" /></div>
                <div><label className="block text-sm font-medium text-gray-700 mb-1">ปี พ.ศ.</label><input type="text" value={item.year_be} onChange={(e) => setTimeline(timeline.map((t) => t.id === item.id ? { ...t, year_be: e.target.value } : t))} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" /></div>
                <div><label className="block text-sm font-medium text-gray-700 mb-1">หัวข้อ</label><input type="text" value={item.title} onChange={(e) => setTimeline(timeline.map((t) => t.id === item.id ? { ...t, title: e.target.value } : t))} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" /></div>
                <div><label className="block text-sm font-medium text-gray-700 mb-1">รายละเอียด</label><input type="text" value={item.description} onChange={(e) => setTimeline(timeline.map((t) => t.id === item.id ? { ...t, description: e.target.value } : t))} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" /></div>
              </div>
            </div>
          ))}
        </div>
      )}

      {saved && <div className="fixed bottom-6 right-6 bg-green-500 text-white px-6 py-3 rounded-xl shadow-lg font-medium animate-pulse">บันทึกลง Database สำเร็จ!</div>}
    </div>
  );
}

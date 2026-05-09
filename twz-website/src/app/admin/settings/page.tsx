"use client";

import { useState, useEffect } from "react";
import { Save, Phone, MapPin, Clock, Mail, Globe, Loader2 } from "lucide-react";

export default function AdminSettingsPage() {
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);
  const [settings, setSettings] = useState<Record<string, string>>({});

  useEffect(() => {
    fetch("/api/settings").then(r => r.json()).then(data => { setSettings(data); setLoading(false); });
  }, []);

  const handleSave = async () => {
    await fetch("/api/settings", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(settings) });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const update = (key: string, value: string) => setSettings({ ...settings, [key]: value });

  if (loading) return <div className="flex items-center justify-center py-20"><Loader2 className="animate-spin text-primary" size={32} /></div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">ตั้งค่าข้อมูลติดต่อ</h1>
          <p className="text-gray-500 mt-1">แก้ไขข้อมูลติดต่อ โซเชียลมีเดีย และการตั้งค่าทั่วไป</p>
        </div>
        <button onClick={handleSave} className="flex items-center gap-2 bg-primary text-white px-4 py-2.5 rounded-lg hover:bg-primary-light transition font-medium text-sm">
          <Save size={18} /> {saved ? "บันทึกแล้ว!" : "บันทึก"}
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2"><Phone size={20} className="text-primary" /> Call Center</h2>
          <div className="space-y-4">
            <div><label className="block text-sm font-medium text-gray-700 mb-1">เบอร์หลัก 1</label><input type="text" value={settings.phone1 || ""} onChange={(e) => update("phone1", e.target.value)} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">เบอร์หลัก 2</label><input type="text" value={settings.phone2 || ""} onChange={(e) => update("phone2", e.target.value)} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" /></div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2"><MapPin size={20} className="text-primary" /> สำนักงานใหญ่</h2>
          <div className="space-y-4">
            <div><label className="block text-sm font-medium text-gray-700 mb-1">ที่อยู่</label><textarea rows={2} value={settings.address || ""} onChange={(e) => update("address", e.target.value)} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none" /></div>
            <div className="grid grid-cols-2 gap-4">
              <div><label className="block text-sm font-medium text-gray-700 mb-1">เบอร์สำนักงาน</label><input type="text" value={settings.officePhone || ""} onChange={(e) => update("officePhone", e.target.value)} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">แฟกซ์</label><input type="text" value={settings.fax || ""} onChange={(e) => update("fax", e.target.value)} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" /></div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2"><Clock size={20} className="text-primary" /> ศูนย์บริการ</h2>
          <div className="space-y-4">
            <div><label className="block text-sm font-medium text-gray-700 mb-1">ที่อยู่ศูนย์บริการ</label><textarea rows={2} value={settings.serviceCenterAddress || ""} onChange={(e) => update("serviceCenterAddress", e.target.value)} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none" /></div>
            <div className="grid grid-cols-2 gap-4">
              <div><label className="block text-sm font-medium text-gray-700 mb-1">เบอร์ศูนย์บริการ</label><input type="text" value={settings.serviceCenterPhone || ""} onChange={(e) => update("serviceCenterPhone", e.target.value)} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">เวลาทำการ</label><input type="text" value={settings.workingHours || ""} onChange={(e) => update("workingHours", e.target.value)} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" /></div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2"><Globe size={20} className="text-primary" /> โซเชียลมีเดีย</h2>
          <div className="space-y-4">
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Facebook Page</label><input type="text" value={settings.facebook || ""} onChange={(e) => update("facebook", e.target.value)} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">LINE ID</label><input type="text" value={settings.line || ""} onChange={(e) => update("line", e.target.value)} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">ร้านค้าออนไลน์ URL</label><input type="text" value={settings.onlineStore || ""} onChange={(e) => update("onlineStore", e.target.value)} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" /></div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 lg:col-span-2">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2"><Mail size={20} className="text-primary" /> อีเมลและ HR</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div><label className="block text-sm font-medium text-gray-700 mb-1">อีเมลทั่วไป</label><input type="email" value={settings.email || ""} onChange={(e) => update("email", e.target.value)} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">อีเมลสมัครงาน 1</label><input type="email" value={settings.recruitEmail1 || ""} onChange={(e) => update("recruitEmail1", e.target.value)} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">อีเมลสมัครงาน 2</label><input type="email" value={settings.recruitEmail2 || ""} onChange={(e) => update("recruitEmail2", e.target.value)} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">ผู้ติดต่อ HR</label><input type="text" value={settings.hrContact || ""} onChange={(e) => update("hrContact", e.target.value)} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" /></div>
          </div>
        </div>
      </div>
      {saved && <div className="fixed bottom-6 right-6 bg-green-500 text-white px-6 py-3 rounded-xl shadow-lg font-medium animate-pulse">บันทึกลง Database สำเร็จ!</div>}
    </div>
  );
}

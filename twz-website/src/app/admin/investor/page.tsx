"use client";

import { useState, useEffect } from "react";
import { Plus, Pencil, Trash2, Save, X, FileText, Calendar, Loader2 } from "lucide-react";

interface InvestorDoc { id: number; title: string; date: string; type: string; }
const docTypes = [{ value: "meeting", label: "ประชุมผู้ถือหุ้น" }, { value: "annual", label: "รายงานประจำปี" }, { value: "bond", label: "หุ้นกู้/วอร์แรนต์" }, { value: "other", label: "อื่นๆ" }];
const typeColors: Record<string, string> = { meeting: "bg-blue-100 text-blue-700", annual: "bg-green-100 text-green-700", bond: "bg-amber-100 text-amber-700", other: "bg-gray-100 text-gray-700" };

export default function AdminInvestorPage() {
  const [docs, setDocs] = useState<InvestorDoc[]>([]);
  const [editing, setEditing] = useState<InvestorDoc | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/investor").then(r => r.json()).then(data => { setDocs(data); setLoading(false); });
  }, []);

  const handleSave = async () => {
    if (!editing) return;
    if (isNew) {
      const res = await fetch("/api/investor", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(editing) });
      const { id } = await res.json();
      setDocs([{ ...editing, id }, ...docs]);
    } else {
      await fetch("/api/investor", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(editing) });
      setDocs(docs.map((d) => (d.id === editing.id ? editing : d)));
    }
    setEditing(null); setIsNew(false);
  };

  const handleDelete = async (id: number) => {
    if (!confirm("ต้องการลบเอกสารนี้หรือไม่?")) return;
    await fetch("/api/investor", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
    setDocs(docs.filter((d) => d.id !== id));
  };

  const startNew = () => { setEditing({ id: 0, title: "", date: new Date().toISOString().split("T")[0], type: "meeting" }); setIsNew(true); };

  if (loading) return <div className="flex items-center justify-center py-20"><Loader2 className="animate-spin text-primary" size={32} /></div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">นักลงทุนสัมพันธ์</h1>
          <p className="text-gray-500 mt-1">จัดการเอกสารสำหรับนักลงทุน ({docs.length} เอกสาร)</p>
        </div>
        <button onClick={startNew} className="flex items-center gap-2 bg-primary text-white px-4 py-2.5 rounded-lg hover:bg-primary-light transition font-medium text-sm"><Plus size={18} /> เพิ่มเอกสารใหม่</button>
      </div>

      {editing && (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">{isNew ? "เพิ่มเอกสารใหม่" : "แก้ไขเอกสาร"}</h2>
          <div className="grid md:grid-cols-3 gap-4 mb-4">
            <div className="md:col-span-2"><label className="block text-sm font-medium text-gray-700 mb-1">ชื่อเอกสาร</label><input type="text" value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" /></div>
            <div className="grid grid-cols-2 gap-4">
              <div><label className="block text-sm font-medium text-gray-700 mb-1">วันที่</label><input type="date" value={editing.date} onChange={(e) => setEditing({ ...editing, date: e.target.value })} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">ประเภท</label><select value={editing.type} onChange={(e) => setEditing({ ...editing, type: e.target.value })} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary">{docTypes.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}</select></div>
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={handleSave} className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-light transition text-sm font-medium"><Save size={16} /> บันทึก</button>
            <button onClick={() => { setEditing(null); setIsNew(false); }} className="flex items-center gap-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition text-sm"><X size={16} /> ยกเลิก</button>
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-100"><tr>
            <th className="text-left text-xs font-medium text-gray-500 uppercase px-6 py-3">เอกสาร</th>
            <th className="text-left text-xs font-medium text-gray-500 uppercase px-6 py-3 hidden md:table-cell">วันที่</th>
            <th className="text-left text-xs font-medium text-gray-500 uppercase px-6 py-3 hidden md:table-cell">ประเภท</th>
            <th className="text-right text-xs font-medium text-gray-500 uppercase px-6 py-3">จัดการ</th>
          </tr></thead>
          <tbody className="divide-y divide-gray-50">
            {docs.map((doc) => (
              <tr key={doc.id} className="hover:bg-gray-50 transition">
                <td className="px-6 py-4"><div className="flex items-center gap-3"><div className="w-8 h-8 bg-primary/10 text-primary rounded-lg flex items-center justify-center shrink-0"><FileText size={16} /></div><div><div className="font-medium text-gray-900 text-sm">{doc.title}</div><div className="text-xs text-gray-400 mt-0.5 md:hidden">{doc.date}</div></div></div></td>
                <td className="px-6 py-4 text-sm text-gray-500 hidden md:table-cell">{doc.date}</td>
                <td className="px-6 py-4 hidden md:table-cell"><span className={`text-xs px-2.5 py-1 rounded-full ${typeColors[doc.type] || typeColors.other}`}>{docTypes.find((t) => t.value === doc.type)?.label}</span></td>
                <td className="px-6 py-4 text-right"><div className="flex items-center justify-end gap-1">
                  <button onClick={() => { setEditing(doc); setIsNew(false); }} className="p-2 text-gray-400 hover:text-primary hover:bg-primary/5 rounded-lg transition"><Pencil size={16} /></button>
                  <button onClick={() => handleDelete(doc.id)} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition"><Trash2 size={16} /></button>
                </div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

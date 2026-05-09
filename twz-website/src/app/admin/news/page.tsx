"use client";

import { useState, useEffect } from "react";
import { Plus, Pencil, Trash2, Save, X, Newspaper, Calendar, Tag, Loader2 } from "lucide-react";

interface NewsItem {
  id: number;
  title: string;
  date: string;
  category: string;
  excerpt: string;
}

const categories = ["ประชุมผู้ถือหุ้น", "รายงานประจำปี", "นักลงทุน", "กิจกรรม", "ข่าวทั่วไป"];

export default function AdminNewsPage() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [editing, setEditing] = useState<NewsItem | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/news").then(r => r.json()).then(data => { setNews(data); setLoading(false); });
  }, []);

  const handleSave = async () => {
    if (!editing) return;
    if (isNew) {
      const res = await fetch("/api/news", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(editing) });
      const { id } = await res.json();
      setNews([{ ...editing, id }, ...news]);
    } else {
      await fetch("/api/news", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(editing) });
      setNews(news.map((n) => (n.id === editing.id ? editing : n)));
    }
    setEditing(null);
    setIsNew(false);
  };

  const handleDelete = async (id: number) => {
    if (!confirm("ต้องการลบข่าวนี้หรือไม่?")) return;
    await fetch("/api/news", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
    setNews(news.filter((n) => n.id !== id));
  };

  const startNew = () => {
    setEditing({ id: 0, title: "", date: new Date().toISOString().split("T")[0], category: categories[0], excerpt: "" });
    setIsNew(true);
  };

  if (loading) return <div className="flex items-center justify-center py-20"><Loader2 className="animate-spin text-primary" size={32} /></div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">จัดการข่าวสาร</h1>
          <p className="text-gray-500 mt-1">เพิ่ม แก้ไข และลบข่าวสารและกิจกรรม ({news.length} รายการ)</p>
        </div>
        <button onClick={startNew} className="flex items-center gap-2 bg-primary text-white px-4 py-2.5 rounded-lg hover:bg-primary-light transition font-medium text-sm">
          <Plus size={18} /> เพิ่มข่าวใหม่
        </button>
      </div>

      {editing && (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">{isNew ? "เพิ่มข่าวใหม่" : "แก้ไขข่าว"}</h2>
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">หัวข้อข่าว</label>
              <input type="text" value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">วันที่</label>
                <input type="date" value={editing.date} onChange={(e) => setEditing({ ...editing, date: e.target.value })} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">หมวดหมู่</label>
                <select value={editing.category} onChange={(e) => setEditing({ ...editing, category: e.target.value })} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary">
                  {categories.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">รายละเอียด</label>
            <textarea rows={3} value={editing.excerpt} onChange={(e) => setEditing({ ...editing, excerpt: e.target.value })} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none" />
          </div>
          <div className="flex gap-2">
            <button onClick={handleSave} className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-light transition text-sm font-medium"><Save size={16} /> บันทึก</button>
            <button onClick={() => { setEditing(null); setIsNew(false); }} className="flex items-center gap-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition text-sm"><X size={16} /> ยกเลิก</button>
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="text-left text-xs font-medium text-gray-500 uppercase px-6 py-3">ข่าว</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase px-6 py-3 hidden md:table-cell">วันที่</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase px-6 py-3 hidden md:table-cell">หมวดหมู่</th>
                <th className="text-right text-xs font-medium text-gray-500 uppercase px-6 py-3">จัดการ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {news.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-primary/10 text-primary rounded-lg flex items-center justify-center shrink-0"><Newspaper size={16} /></div>
                      <div>
                        <div className="font-medium text-gray-900 text-sm">{item.title}</div>
                        <div className="text-xs text-gray-400 mt-0.5 md:hidden">{item.date} • {item.category}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 hidden md:table-cell"><span className="flex items-center gap-1"><Calendar size={14} /> {item.date}</span></td>
                  <td className="px-6 py-4 hidden md:table-cell"><span className="text-xs bg-primary/10 text-primary rounded-full px-2.5 py-1">{item.category}</span></td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => { setEditing(item); setIsNew(false); }} className="p-2 text-gray-400 hover:text-primary hover:bg-primary/5 rounded-lg transition"><Pencil size={16} /></button>
                      <button onClick={() => handleDelete(item.id)} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

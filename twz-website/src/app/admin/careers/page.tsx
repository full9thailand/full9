"use client";

import { useState, useEffect } from "react";
import { Plus, Pencil, Trash2, Save, X, Briefcase, MapPin, Clock, CheckCircle, XCircle, Loader2 } from "lucide-react";

interface JobPosition { id: number; title: string; department: string; location: string; type: string; requirements: string; active: number; }

export default function AdminCareersPage() {
  const [positions, setPositions] = useState<JobPosition[]>([]);
  const [editing, setEditing] = useState<JobPosition | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/careers").then(r => r.json()).then(data => { setPositions(data); setLoading(false); });
  }, []);

  const handleSave = async () => {
    if (!editing) return;
    if (isNew) {
      const res = await fetch("/api/careers", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(editing) });
      const { id } = await res.json();
      setPositions([...positions, { ...editing, id }]);
    } else {
      await fetch("/api/careers", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(editing) });
      setPositions(positions.map((p) => (p.id === editing.id ? editing : p)));
    }
    setEditing(null); setIsNew(false);
  };

  const handleDelete = async (id: number) => {
    if (!confirm("ต้องการลบตำแหน่งนี้หรือไม่?")) return;
    await fetch("/api/careers", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
    setPositions(positions.filter((p) => p.id !== id));
  };

  const toggleActive = async (pos: JobPosition) => {
    const updated = { ...pos, active: pos.active ? 0 : 1 };
    await fetch("/api/careers", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(updated) });
    setPositions(positions.map((p) => (p.id === pos.id ? updated : p)));
  };

  const startNew = () => { setEditing({ id: 0, title: "", department: "", location: "", type: "Full-time", requirements: "", active: 1 }); setIsNew(true); };

  if (loading) return <div className="flex items-center justify-center py-20"><Loader2 className="animate-spin text-primary" size={32} /></div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">จัดการตำแหน่งงาน</h1>
          <p className="text-gray-500 mt-1">เพิ่ม แก้ไข และจัดการตำแหน่งงาน ({positions.length} ตำแหน่ง)</p>
        </div>
        <button onClick={startNew} className="flex items-center gap-2 bg-primary text-white px-4 py-2.5 rounded-lg hover:bg-primary-light transition font-medium text-sm"><Plus size={18} /> เพิ่มตำแหน่งใหม่</button>
      </div>

      {editing && (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">{isNew ? "เพิ่มตำแหน่งใหม่" : "แก้ไขตำแหน่ง"}</h2>
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div><label className="block text-sm font-medium text-gray-700 mb-1">ชื่อตำแหน่ง</label><input type="text" value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">แผนก</label><input type="text" value={editing.department} onChange={(e) => setEditing({ ...editing, department: e.target.value })} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">สถานที่</label><input type="text" value={editing.location} onChange={(e) => setEditing({ ...editing, location: e.target.value })} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">ประเภท</label><select value={editing.type} onChange={(e) => setEditing({ ...editing, type: e.target.value })} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"><option>Full-time</option><option>Part-time</option><option>Contract</option></select></div>
          </div>
          <div className="mb-4"><label className="block text-sm font-medium text-gray-700 mb-1">คุณสมบัติ (คั่นด้วย ,)</label><textarea rows={3} value={editing.requirements} onChange={(e) => setEditing({ ...editing, requirements: e.target.value })} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none" /></div>
          <div className="mb-4"><label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={!!editing.active} onChange={(e) => setEditing({ ...editing, active: e.target.checked ? 1 : 0 })} className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary" /><span className="text-sm text-gray-700">เปิดรับสมัคร</span></label></div>
          <div className="flex gap-2">
            <button onClick={handleSave} className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-light transition text-sm font-medium"><Save size={16} /> บันทึก</button>
            <button onClick={() => { setEditing(null); setIsNew(false); }} className="flex items-center gap-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition text-sm"><X size={16} /> ยกเลิก</button>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {positions.map((pos) => (
          <div key={pos.id} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-primary/10 text-primary rounded-xl flex items-center justify-center shrink-0 mt-0.5"><Briefcase size={20} /></div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-gray-900">{pos.title}</h3>
                    <button onClick={() => toggleActive(pos)} className={`flex items-center gap-1 text-xs px-2 py-0.5 rounded-full ${pos.active ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600"}`}>
                      {pos.active ? <><CheckCircle size={12} /> เปิดรับ</> : <><XCircle size={12} /> ปิดรับ</>}
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-3 mt-2 text-sm text-gray-500">
                    <span className="flex items-center gap-1"><Briefcase size={14} /> {pos.department}</span>
                    <span className="flex items-center gap-1"><MapPin size={14} /> {pos.location}</span>
                    <span className="flex items-center gap-1"><Clock size={14} /> {pos.type}</span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {pos.requirements.split(",").map((req, i) => <span key={i} className="text-xs bg-gray-100 text-gray-600 rounded-full px-2.5 py-0.5">{req.trim()}</span>)}
                  </div>
                </div>
              </div>
              <div className="flex gap-1 shrink-0">
                <button onClick={() => { setEditing(pos); setIsNew(false); }} className="p-2 text-gray-400 hover:text-primary hover:bg-primary/5 rounded-lg transition"><Pencil size={16} /></button>
                <button onClick={() => handleDelete(pos.id)} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition"><Trash2 size={16} /></button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

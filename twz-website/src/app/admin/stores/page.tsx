"use client";

import { useState, useEffect } from "react";
import { Plus, Pencil, Trash2, Save, X, Store, Phone, MapPin, Loader2 } from "lucide-react";

interface StoreItem { id: number; name: string; location: string; phone: string; type: string; }
const storeTypes = ["AIS Store", "Telewiz", "สำนักงานใหญ่"];

export default function AdminStoresPage() {
  const [stores, setStores] = useState<StoreItem[]>([]);
  const [editing, setEditing] = useState<StoreItem | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/stores").then(r => r.json()).then(data => { setStores(data); setLoading(false); });
  }, []);

  const handleSave = async () => {
    if (!editing) return;
    if (isNew) {
      const res = await fetch("/api/stores", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(editing) });
      const { id } = await res.json();
      setStores([...stores, { ...editing, id }]);
    } else {
      await fetch("/api/stores", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(editing) });
      setStores(stores.map((s) => (s.id === editing.id ? editing : s)));
    }
    setEditing(null); setIsNew(false);
  };

  const handleDelete = async (id: number) => {
    if (!confirm("ต้องการลบสาขานี้หรือไม่?")) return;
    await fetch("/api/stores", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
    setStores(stores.filter((s) => s.id !== id));
  };

  const startNew = () => { setEditing({ id: 0, name: "", location: "", phone: "", type: storeTypes[0] }); setIsNew(true); };

  if (loading) return <div className="flex items-center justify-center py-20"><Loader2 className="animate-spin text-primary" size={32} /></div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">จัดการสาขา</h1>
          <p className="text-gray-500 mt-1">เพิ่ม แก้ไข และลบข้อมูลสาขา ({stores.length} สาขา)</p>
        </div>
        <button onClick={startNew} className="flex items-center gap-2 bg-primary text-white px-4 py-2.5 rounded-lg hover:bg-primary-light transition font-medium text-sm"><Plus size={18} /> เพิ่มสาขาใหม่</button>
      </div>

      {editing && (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">{isNew ? "เพิ่มสาขาใหม่" : "แก้ไขสาขา"}</h2>
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div><label className="block text-sm font-medium text-gray-700 mb-1">ชื่อสาขา</label><input type="text" value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">ประเภท</label><select value={editing.type} onChange={(e) => setEditing({ ...editing, type: e.target.value })} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary">{storeTypes.map((t) => <option key={t} value={t}>{t}</option>)}</select></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">ที่ตั้ง</label><input type="text" value={editing.location} onChange={(e) => setEditing({ ...editing, location: e.target.value })} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">เบอร์โทร</label><input type="text" value={editing.phone} onChange={(e) => setEditing({ ...editing, phone: e.target.value })} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" /></div>
          </div>
          <div className="flex gap-2">
            <button onClick={handleSave} className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-light transition text-sm font-medium"><Save size={16} /> บันทึก</button>
            <button onClick={() => { setEditing(null); setIsNew(false); }} className="flex items-center gap-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition text-sm"><X size={16} /> ยกเลิก</button>
          </div>
        </div>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {stores.map((store) => (
          <div key={store.id} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-white ${store.type === "AIS Store" ? "bg-green-500" : store.type === "Telewiz" ? "bg-blue-500" : "bg-gray-500"}`}><Store size={16} /></div>
                <span className={`text-xs px-2 py-0.5 rounded-full ${store.type === "AIS Store" ? "bg-green-100 text-green-700" : store.type === "Telewiz" ? "bg-blue-100 text-blue-700" : "bg-gray-100 text-gray-700"}`}>{store.type}</span>
              </div>
              <div className="flex gap-1">
                <button onClick={() => { setEditing(store); setIsNew(false); }} className="p-1.5 text-gray-400 hover:text-primary hover:bg-primary/5 rounded-lg transition"><Pencil size={14} /></button>
                <button onClick={() => handleDelete(store.id)} className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition"><Trash2 size={14} /></button>
              </div>
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">{store.name}</h3>
            {store.location && <p className="text-xs text-gray-500 flex items-center gap-1 mb-1"><MapPin size={12} /> {store.location}</p>}
            <p className="text-sm text-primary font-medium flex items-center gap-1"><Phone size={14} /> {store.phone}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

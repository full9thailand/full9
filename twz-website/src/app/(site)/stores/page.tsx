import { getDb } from "@/lib/db";
import { MapPin, Phone, Store, Search } from "lucide-react";

export const dynamic = "force-dynamic";

export default function StoresPage() {
  const db = getDb();
  const stores = db.prepare("SELECT * FROM stores ORDER BY id").all() as any[];

  return (
    <>
      <section className="gradient-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">สาขา AIS Store by TWZ</h1>
          <p className="text-white/80 text-lg">พบเราได้ที่สาขาทั่วกรุงเทพฯ และปริมณฑล</p>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-8 flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="ค้นหาสาขา..."
                className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
            </div>
            <div className="flex gap-2">
              <button className="px-4 py-2 rounded-lg text-sm font-medium bg-primary text-white">ทั้งหมด</button>
              <button className="px-4 py-2 rounded-lg text-sm font-medium border border-gray-200 text-gray-600 hover:border-primary hover:text-primary transition">AIS Store</button>
              <button className="px-4 py-2 rounded-lg text-sm font-medium border border-gray-200 text-gray-600 hover:border-primary hover:text-primary transition">Telewiz</button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {stores.map((store: any) => (
              <div
                key={store.id}
                className="card-hover bg-white border border-gray-100 rounded-2xl p-5"
              >
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                    store.type === "AIS Store" ? "bg-green-500" : store.type === "Telewiz" ? "bg-blue-500" : "bg-primary"
                  } text-white`}>
                    <Store size={20} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{store.name}</h3>
                    <span className={`inline-block text-xs px-2 py-0.5 rounded-full mt-1 ${
                      store.type === "AIS Store"
                        ? "bg-green-100 text-green-700"
                        : store.type === "Telewiz"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-gray-100 text-gray-700"
                    }`}>
                      {store.type}
                    </span>
                    {store.location && (
                      <div className="flex items-center gap-1 text-sm text-gray-500 mt-2">
                        <MapPin size={14} /> {store.location}
                      </div>
                    )}
                    <a
                      href={`tel:${store.phone}`}
                      className="flex items-center gap-1 text-sm text-primary font-medium mt-1 hover:text-primary-light transition"
                    >
                      <Phone size={14} /> {store.phone}
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

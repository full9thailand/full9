import { getDb } from "@/lib/db";
import { Calendar, FileText, Tag } from "lucide-react";

export const dynamic = "force-dynamic";

export default function NewsPage() {
  const db = getDb();
  const newsItems = db.prepare("SELECT * FROM news_items ORDER BY date DESC").all() as any[];
  const categories = ["ทั้งหมด", ...new Set(newsItems.map((n: any) => n.category))];

  return (
    <>
      <section className="gradient-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">ข่าวสารและกิจกรรม</h1>
          <p className="text-white/80 text-lg">ข่าวสารล่าสุดจาก TWZ Corporation</p>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((cat, i) => (
              <button
                key={cat}
                className={`px-4 py-2 rounded-full text-sm font-medium border transition ${
                  i === 0
                    ? "bg-primary text-white border-primary"
                    : "border-gray-200 text-gray-600 hover:border-primary hover:text-primary"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {newsItems.map((item: any) => (
              <article
                key={item.id}
                className="card-hover bg-white border border-gray-100 rounded-2xl p-6 flex flex-col md:flex-row md:items-center gap-4"
              >
                <div className="w-16 h-16 gradient-primary text-white rounded-xl flex items-center justify-center shrink-0">
                  <FileText size={24} />
                </div>
                <div className="flex-1">
                  <h2 className="text-lg font-semibold text-gray-900 mb-1">{item.title}</h2>
                  <p className="text-gray-600 text-sm mb-2">{item.excerpt}</p>
                  <div className="flex items-center gap-4 text-xs text-gray-400">
                    <span className="flex items-center gap-1"><Calendar size={12} /> {item.date}</span>
                    <span className="flex items-center gap-1"><Tag size={12} /> {item.category}</span>
                  </div>
                </div>
                <button className="text-primary font-medium text-sm hover:underline shrink-0">
                  อ่านเพิ่มเติม →
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

import { getDb } from "@/lib/db";
import { FileText, Download, Calendar, BarChart3, Users } from "lucide-react";

export const dynamic = "force-dynamic";

const typeColors: Record<string, string> = {
  meeting: "bg-blue-100 text-blue-700",
  annual: "bg-green-100 text-green-700",
  bond: "bg-amber-100 text-amber-700",
  other: "bg-gray-100 text-gray-700",
};

const typeLabels: Record<string, string> = {
  meeting: "ประชุมผู้ถือหุ้น",
  annual: "รายงานประจำปี",
  bond: "หุ้นกู้",
  other: "อื่นๆ",
};

const typeIcons: Record<string, React.ReactNode> = {
  meeting: <Users size={20} />,
  annual: <BarChart3 size={20} />,
  bond: <FileText size={20} />,
  other: <FileText size={20} />,
};

export default function InvestorPage() {
  const db = getDb();
  const docs = db.prepare("SELECT * FROM investor_docs ORDER BY date DESC").all() as any[];

  return (
    <>
      <section className="gradient-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">นักลงทุนสัมพันธ์</h1>
          <p className="text-white/80 text-lg">ข้อมูลสำหรับนักลงทุนและผู้ถือหุ้น TWZ Corporation</p>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-surface rounded-2xl p-6 text-center">
              <div className="w-12 h-12 gradient-primary text-white rounded-xl flex items-center justify-center mx-auto mb-3">
                <BarChart3 size={24} />
              </div>
              <h3 className="font-semibold text-primary mb-1">รายงานประจำปี</h3>
              <p className="text-sm text-gray-600">ผลการดำเนินงานและงบการเงิน</p>
            </div>
            <div className="bg-surface rounded-2xl p-6 text-center">
              <div className="w-12 h-12 gradient-primary text-white rounded-xl flex items-center justify-center mx-auto mb-3">
                <Users size={24} />
              </div>
              <h3 className="font-semibold text-primary mb-1">การประชุมผู้ถือหุ้น</h3>
              <p className="text-sm text-gray-600">รายงานและหนังสือเชิญประชุม</p>
            </div>
            <div className="bg-surface rounded-2xl p-6 text-center">
              <div className="w-12 h-12 gradient-primary text-white rounded-xl flex items-center justify-center mx-auto mb-3">
                <FileText size={24} />
              </div>
              <h3 className="font-semibold text-primary mb-1">เอกสารสำคัญ</h3>
              <p className="text-sm text-gray-600">หุ้นกู้ วอร์แรนต์ และเอกสารอื่นๆ</p>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-primary mb-6">เอกสารเผยแพร่</h2>
          <div className="space-y-3">
            {docs.map((doc: any) => (
              <div
                key={doc.id}
                className="card-hover bg-white border border-gray-100 rounded-xl p-5 flex items-center gap-4"
              >
                <div className="w-10 h-10 gradient-primary text-white rounded-lg flex items-center justify-center shrink-0">
                  {typeIcons[doc.type] || typeIcons.other}
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900">{doc.title}</h3>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-xs text-gray-400 flex items-center gap-1">
                      <Calendar size={12} /> {doc.date}
                    </span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${typeColors[doc.type] || typeColors.other}`}>
                      {typeLabels[doc.type] || doc.type}
                    </span>
                  </div>
                </div>
                <button className="text-primary hover:text-primary-light transition p-2">
                  <Download size={20} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

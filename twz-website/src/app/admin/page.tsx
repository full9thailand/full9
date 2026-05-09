import { FileText, Newspaper, Store, Briefcase, BarChart3, Eye, Users, TrendingUp } from "lucide-react";
import Link from "next/link";
import { getDb } from "@/lib/db";

export const dynamic = "force-dynamic";

export default function AdminDashboard() {
  const db = getDb();
  const newsCount = (db.prepare("SELECT COUNT(*) as c FROM news_items").get() as any).c;
  const storeCount = (db.prepare("SELECT COUNT(*) as c FROM stores").get() as any).c;
  const jobCount = (db.prepare("SELECT COUNT(*) as c FROM job_positions").get() as any).c;
  const investorCount = (db.prepare("SELECT COUNT(*) as c FROM investor_docs").get() as any).c;

  const stats = [
    { label: "ข่าวสาร", value: String(newsCount), icon: <Newspaper size={24} />, color: "bg-green-500", href: "/admin/news" },
    { label: "สาขา", value: String(storeCount), icon: <Store size={24} />, color: "bg-amber-500", href: "/admin/stores" },
    { label: "ตำแหน่งงาน", value: String(jobCount), icon: <Briefcase size={24} />, color: "bg-purple-500", href: "/admin/careers" },
    { label: "เอกสาร IR", value: String(investorCount), icon: <BarChart3 size={24} />, color: "bg-blue-500", href: "/admin/investor" },
  ];

  const quickActions = [
    { label: "เพิ่มข่าวใหม่", href: "/admin/news", icon: <Newspaper size={18} /> },
    { label: "เพิ่มสาขาใหม่", href: "/admin/stores", icon: <Store size={18} /> },
    { label: "เพิ่มตำแหน่งงาน", href: "/admin/careers", icon: <Briefcase size={18} /> },
    { label: "อัพเดทเอกสาร IR", href: "/admin/investor", icon: <BarChart3 size={18} /> },
    { label: "แก้ไขข้อมูลติดต่อ", href: "/admin/settings", icon: <Users size={18} /> },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-1">ภาพรวมการจัดการเว็บไซต์ TWZ Corporation</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition flex items-center gap-4"
          >
            <div className={`w-12 h-12 ${stat.color} text-white rounded-xl flex items-center justify-center`}>
              {stat.icon}
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
              <div className="text-sm text-gray-500">{stat.label}</div>
            </div>
          </Link>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <TrendingUp size={20} className="text-primary" />
            การดำเนินการด่วน
          </h2>
          <div className="space-y-2">
            {quickActions.map((action) => (
              <Link
                key={action.label}
                href={action.href}
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition text-gray-700 hover:text-primary"
              >
                <div className="w-8 h-8 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
                  {action.icon}
                </div>
                <span className="text-sm font-medium">{action.label}</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Eye size={20} className="text-primary" />
            คู่มือการใช้งาน
          </h2>
          <div className="space-y-4 text-sm text-gray-600">
            <div className="bg-blue-50 rounded-lg p-4">
              <h3 className="font-semibold text-blue-700 mb-1">จัดการหน้าเว็บ</h3>
              <p>แก้ไขข้อมูลบริษัท, Timeline, ธุรกิจในเครือ และเนื้อหาหน้าต่างๆ</p>
            </div>
            <div className="bg-green-50 rounded-lg p-4">
              <h3 className="font-semibold text-green-700 mb-1">ข่าวสาร</h3>
              <p>เพิ่ม แก้ไข ลบข่าวสาร รายงาน และกิจกรรมต่างๆ</p>
            </div>
            <div className="bg-amber-50 rounded-lg p-4">
              <h3 className="font-semibold text-amber-700 mb-1">สาขา/ร้านค้า</h3>
              <p>จัดการรายชื่อสาขา AIS Store และ Telewiz ทั้งหมด</p>
            </div>
            <div className="bg-purple-50 rounded-lg p-4">
              <h3 className="font-semibold text-purple-700 mb-1">สมัครงาน</h3>
              <p>เพิ่มตำแหน่งงานใหม่ แก้ไขข้อมูลการรับสมัคร</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import Link from "next/link";
import { Phone, Mail, MapPin, Globe } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary-dark text-white">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center font-bold text-lg">
                T
              </div>
              <div>
                <span className="font-bold text-lg">TWZ</span>
                <span className="block text-xs text-white/60">Corporation PCL.</span>
              </div>
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              ผู้จัดจำหน่ายสมาร์ทโฟนและอุปกรณ์สื่อสารครบวงจร Smart Phone for Everyone
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-secondary">เมนูหลัก</h3>
            <ul className="space-y-2 text-sm text-white/70">
              <li><Link href="/about" className="hover:text-white transition">เกี่ยวกับเรา</Link></li>
              <li><Link href="/news" className="hover:text-white transition">ข่าวสารและกิจกรรม</Link></li>
              <li><Link href="/investor" className="hover:text-white transition">นักลงทุนสัมพันธ์</Link></li>
              <li><Link href="/careers" className="hover:text-white transition">สมัครงาน</Link></li>
              <li><Link href="/stores" className="hover:text-white transition">สาขา AIS Store</Link></li>
              <li><Link href="/contact" className="hover:text-white transition">ติดต่อเรา</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-secondary">ติดต่อเรา</h3>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 shrink-0" />
                <span>269 ถนนรัชดาภิเษก แขวงรัชดาภิเษก เขตดินแดง กรุงเทพฯ 10400</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="shrink-0" />
                <span>0 2275 9789</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="shrink-0" />
                <span>info@twz.co.th</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-secondary">Call Center</h3>
            <div className="space-y-2 mb-4">
              <a href="tel:089-529-1000" className="block text-2xl font-bold text-secondary hover:text-secondary-light transition">
                089-529-1000
              </a>
              <a href="tel:084-328-1222" className="block text-lg text-white/80 hover:text-white transition">
                084-328-1222
              </a>
            </div>
            <div className="flex gap-3">
              <a
                href="https://www.facebook.com/twzfanpage"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition"
              >
                <Globe size={18} />
              </a>
              <a
                href="https://line.me/R/ti/p/@twzsmartphone"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition text-xs font-bold"
              >
                LINE
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-center text-sm text-white/50">
          <p>&copy; {new Date().getFullYear()} TWZ Corporation Public Company Limited</p>
          <p className="mt-2 sm:mt-0">Smart Phone for Everyone</p>
        </div>
      </div>
    </footer>
  );
}

import {
  Smartphone,
  Radio,
  Building2,
  Car,
  HeartPulse,
  Leaf,
} from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  Smartphone: <Smartphone size={32} />,
  Radio: <Radio size={32} />,
  Building2: <Building2 size={32} />,
  Car: <Car size={32} />,
  HeartPulse: <HeartPulse size={32} />,
  Leaf: <Leaf size={32} />,
};

interface Business {
  id: number;
  slug: string;
  title: string;
  description: string;
  icon: string;
  color: string;
}

export default function BusinessSection({ businesses }: { businesses: Business[] }) {
  return (
    <section id="businesses" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">ธุรกิจของเรา</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            TWZ Corporation ดำเนินธุรกิจที่หลากหลาย ครอบคลุมตั้งแต่เทคโนโลยีสื่อสารไปจนถึงยานยนต์ไฟฟ้าและเครื่องมือแพทย์
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {businesses.map((biz) => (
            <div
              key={biz.id}
              className="card-hover bg-white border border-gray-100 rounded-2xl p-6 hover:border-primary/20"
            >
              <div className={`w-14 h-14 ${biz.color} text-white rounded-xl flex items-center justify-center mb-4`}>
                {iconMap[biz.icon] || <Smartphone size={32} />}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{biz.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{biz.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

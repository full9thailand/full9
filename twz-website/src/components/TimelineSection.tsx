interface TimelineEvent {
  id: number;
  year: string;
  year_be: string;
  title: string;
  description: string;
}

export default function TimelineSection({ timeline }: { timeline: TimelineEvent[] }) {
  return (
    <section className="py-20 bg-surface">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">ประวัติบริษัท</h2>
          <p className="text-gray-600">เส้นทางการเติบโตของ TWZ Corporation ตลอดกว่า 30 ปี</p>
        </div>

        <div className="relative">
          <div className="absolute left-4 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-primary/20" />

          {timeline.map((item, i) => (
            <div
              key={item.id}
              className={`relative flex items-start gap-4 mb-8 ${
                i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              <div className={`hidden md:block md:w-1/2 ${i % 2 === 0 ? "text-right pr-8" : "text-left pl-8"}`}>
                <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 inline-block text-left">
                  <h3 className="font-semibold text-primary">{item.title}</h3>
                  <p className="text-sm text-gray-600 mt-1">{item.description}</p>
                </div>
              </div>

              <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-8 h-8 gradient-primary rounded-full flex items-center justify-center text-white text-xs font-bold z-10 shrink-0">
                {item.year_be.slice(-2)}
              </div>

              <div className="ml-10 md:hidden">
                <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                  <div className="text-xs text-secondary font-semibold mb-1">พ.ศ. {item.year_be} ({item.year})</div>
                  <h3 className="font-semibold text-primary">{item.title}</h3>
                  <p className="text-sm text-gray-600 mt-1">{item.description}</p>
                </div>
              </div>

              <div className={`hidden md:block md:w-1/2 ${i % 2 === 0 ? "pl-8" : "pr-8 text-right"}`}>
                <span className="text-sm font-semibold text-secondary">พ.ศ. {item.year_be}</span>
                <span className="text-sm text-gray-400 ml-1">({item.year})</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

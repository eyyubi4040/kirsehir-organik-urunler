import { Link } from "react-router-dom";
import { ArrowRight, CalendarDays, MapPin } from "lucide-react";
import { HARVEST_CALENDAR } from "../data/products";

const BADGE_THEMES = [
  "bg-[#EFFCE0] text-[#44820C]",
  "bg-[#FFF7E0] text-[#B45309]",
  "bg-[#FFEDD5] text-[#C2410C]",
  "bg-[#E0F2FE] text-[#0369A1]",
];

export function HarvestPage() {
  return (
    <div className="pt-12 pb-24 bg-[#FAFBF7] text-[#16290A]">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="max-w-3xl pb-10">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EFFCE0] text-[#44820C] text-xs font-bold">
            <CalendarDays className="w-4 h-4 text-[#6AC419]" />
            <span>Dört Mevsim Kırşehir</span>
          </span>
          <h1 className="mt-4 font-display text-4xl sm:text-6xl font-extrabold tracking-tight">
            Yıllık <span className="text-[#6AC419]">Hasat Takvimi</span>
          </h1>
          <p className="mt-4 text-base text-[#4B613E] leading-relaxed">
            Gerçek organik üretim doğanın takvimine uyar. Kırşehir bozkırında hangi ay
            hangi baklagil, tahıl, ceviz ve balın hasat edildiğini takip edin.
          </p>
        </div>

        <div className="space-y-6">
          {HARVEST_CALENDAR.map((season, index) => (
            <section
              key={season.season}
              className="rounded-3xl bg-white border border-[#16290A]/8 p-7 sm:p-9 shadow-sm"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5">
                  <span
                    className={`inline-block px-3.5 py-1 rounded-full text-xs font-bold ${BADGE_THEMES[index]}`}
                  >
                    {season.code} • {season.season} ({season.months})
                  </span>
                  <h2 className="mt-4 font-display text-2xl sm:text-3xl font-extrabold text-[#16290A] leading-snug">
                    {season.headline}
                  </h2>
                  <p className="mt-3 text-sm text-[#4B613E] leading-relaxed">
                    {season.summary}
                  </p>
                </div>

                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {season.items.map((item) => (
                    <div
                      key={item.name}
                      className="p-5 rounded-2xl bg-[#FAFBF7] border border-[#16290A]/8 flex flex-col justify-between gap-5"
                    >
                      <div>
                        <span className="inline-block px-2.5 py-1 rounded-full bg-[#EFFCE0] text-[#44820C] text-[11px] font-bold">
                          {item.status}
                        </span>
                        <h3 className="mt-3 font-display text-lg font-bold text-[#16290A]">
                          {item.name}
                        </h3>
                      </div>
                      <p className="text-xs font-medium text-[#4B613E] flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#6AC419]" />
                        {item.location}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/urunler"
            className="inline-flex items-center gap-2.5 h-13 px-8 rounded-full bg-[#78CF20] hover:bg-[#66BA15] text-[#132908] font-display font-bold text-sm shadow-lg transition-colors"
          >
            <span>Mevcut Stokları İncele</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

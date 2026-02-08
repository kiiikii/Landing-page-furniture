import React from "react";
import StatsItem from "../components/StatsItem";
import useHeader from "../hooks/useHeader";
import Navbar from "../components/Navbar";
import useStats from "../hooks/useStats";

export default function HeroContainer() {
  // untuk memanggil Api yang header
  const { data: heroData, isLoading: heroLoading } = useHeader();

  // untuk memanggil Api data
  const { data: statsData = [], isLoading: statsLoading } = useStats();

  const heroStyle = {
    backgroundSize: "cover",
    backgroundPosition: window.innerWidth < 768 ? "95% center" : "center 80%",
    backgroundRepeat: "no-repeat",
    backgroundColor: "#1a1a1a", // Fallback warna gelap sambil nunggu gambar
    backgroundImage: heroData?.banner
      ? `linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.4) 100%), url("${heroData.banner}")`
      : "none",
  };

  return (
    <section id="home" className="relative w-full overflow-hidden">
      {/* panggil komponen navbar */}
      <Navbar />

      {/* untuk main hero */}
      <div
        className={`relative min-h-212.5 md:min-h-250 flex flex-col items-center justify-center text-center px-6 transition-all duration-1000 object-cover object-[95%_center]  md:object-cover md:object-[center_80%]`}
        style={heroStyle}
      >
        {heroLoading ? (
          <div className="animate-pulse flex flex-col items-center gap-4">
            <div className="h-16 w-3/4 bg-white/20 rounded-lg"></div>
            <div className="h-6 w-1/2 bg-white/10 rounded-lg"></div>
          </div>
        ) : (
          <div className="max-w-4xl -mt-25">
            <h2 className="text-white text-4xl md:text-7xl font-semibold leading-[120%] capitalize mb-6">
              {heroData?.title}
            </h2>
            <p className="text-white text-sm md:text-xl opacity-90 max-w-2xl mx-auto leading-relaxed mb-10">
              {heroData?.description}
            </p>
            <button className="px-10 py-4 bg-white/20 backdrop-blur-lg border border-white/40 rounded-xl text-white font-semibold text-xl hover:bg-white/40 transition-all active:scale-95">
              Shop Now
            </button>
          </div>
        )}
      </div>

      <div className="absolute top-[24%] left-[15%] md:block hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-white/20 backdrop-blur-md hover:bg-white/40 transition border border-white">
          <span className="h-3 w-3 rounded-full bg-white"></span>
        </div>
      </div>
      <div className="absolute top-[66%] left-[20%] md:block hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-white/20 backdrop-blur-md hover:bg-white/40 transition border border-white">
          <span className="h-3 w-3 rounded-full bg-white"></span>
        </div>
      </div>
      <div className="absolute top-[77%] right-[12%] md:block hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-white/20 backdrop-blur-md hover:bg-white/40 transition border border-white">
          <span className="h-3 w-3 rounded-full bg-white"></span>
        </div>
      </div>

      {/* stats card */}
      <div className="absolute bottom-0 left-0 w-full px-6 flex justify-center z-20">
        {/* Gradient shadow effect di bawah hero */}
        <div className="absolute bottom-23 left-0 w-full h-40 bg-linear-to-t from-white via-white/40 to-transparent" />

        {/* PC View: 4 Column horizontal dengan divide-x */}
        <div className="hidden md:flex items-center w-full max-w-310 h-45 bg-[#286F6C] rounded-[20px] px-16 shadow-xl divide-x divide-white/30 z-20">
          {!statsLoading && statsData.map((item, index) => (
            <div key={index} className="flex flex-col items-center flex-1 font-saira">
              <span className="text-white text-[40px] font-semibold leading-[120%]">
                {item.value}
              </span>
              <span className="text-white text-[20px] font-normal leading-[130%] tracking-[0.01em] text-center opacity-90 whitespace-pre-line">
                {item.label}
              </span>
            </div>
          ))}
        </div>

        {/* Mobile View: Grid 2x2 dengan garis pemisah absolut */}
        <div className="md:hidden w-full max-w-85 min-h-68.25 bg-[#286F6C] rounded-[20px] p-10 grid grid-cols-2 gap-x-10 gap-y-10 relative overflow-hidden z-20 top-10">
          {/* Garis pemisah manual (Vertical lines) */}
          <div className="absolute left-[50%] top-8 w-16 border-b border-white/30 rotate-90" />
          <div className="absolute left-[50%] bottom-20 w-16 border-b border-white/30 rotate-90" />
          
          {!statsLoading && statsData.map((item, index) => (
            <div key={index} className="flex flex-col items-center flex-1 font-saira">
              <span className="text-white text-[24px] font-semibold leading-[120%] uppercase">
                {item.value}
              </span>
              <span className="text-white text-[14px] font-normal leading-[130%] tracking-[0.01em] text-center opacity-90 whitespace-pre-line">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="h-40 md:h-24"></div>
    </section>
  );
}

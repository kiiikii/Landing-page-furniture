import React from "react";
import useHeader from "../hooks/useHeader";
import Navbar from "./common/Navbar";
import Button from "./common/Button";
import useData from "../hooks/useData";

function StatItem({ value, label, mobile }) {
  return (
    <div className="flex flex-col items-center justify-center flex-1 font-saira p-4">
      <span className={`${mobile ? 'text-[32px]' : 'text-[40px]'} text-white font-semibold leading-none mb-2`}>
        {value}
      </span>
      <span className={`${mobile ? 'text-[14px]' : 'text-[20px]'} text-white/80 font-normal text-center whitespace-pre-line leading-tight`}>
        {label}
      </span>
    </div>
  );
}

export default function Hero() {
  const { head, isLoading: heroLoading, isError: heroError } = useHeader();
  const { stats, isLoading: statsLoading, isError: statsError } = useData();

  if (heroLoading || statsLoading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
        Loading...
      </div>
    );
    
  if (heroError || statsError)
    return (
      <div className="min-h-screen flex items-center justify-center text-red-500">
        Error: {heroError || statsError || "Failed to load data"}
      </div>
    );

  const heroStyle = {
    backgroundSize: "cover",
    backgroundPosition: window.innerWidth < 768 ? "95% center" : "right 80%",
    backgroundRepeat: "no-repeat",
    backgroundColor: "#1a1a1a",
    backgroundImage: head?.banner
      ? `linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.4) 100%), url("${head.banner}")`
      : "none",
  };

  return (
    <>
      <Navbar />
      {/* Container utama harus overflow-visible agar card tidak terpotong saat floating */}
      <section id="home" className="relative w-full overflow-visible font-saira">
        
        {/* HERO CONTENT AREA */}
        <div
          className={`relative min-h-200 md:min-h-250 flex flex-col items-center justify-center text-center px-6 transition-all duration-1000`}
          style={heroStyle}
        >
          <div className="max-w-4xl -mt-20 md:-mt-32">
            <h2 className="text-white text-4xl md:text-7xl font-semibold leading-[120%] capitalize mb-6">
              {head?.title}
            </h2>
            <p className="text-white text-sm md:text-xl opacity-90 max-w-2xl mx-auto leading-relaxed mb-10">
              {head?.description}
            </p>
            <Button
              title="Shop Now"
              className="px-10 py-4 bg-white/20 backdrop-blur-lg border border-white/40 rounded-xl text-white font-semibold text-xl hover:bg-white/40 transition-all active:scale-95"
            />
          </div>

          {/* FIGMA DOTS */}
          {[
            { top: "24%", left: "15%" },
            { top: "66%", left: "20%" },
            { top: "77%", right: "12%" },
          ].map((pos, indx) => (
            <div
              key={indx}
              className="absolute md:block hidden"
              style={{ top: pos.top, left: pos.left, right: pos.right }}
            >
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-white/20 backdrop-blur-md border border-white">
                <span className="h-3 w-3 rounded-full bg-white"></span>
              </div>
            </div>
          ))}
        </div>

        {/* SECTION TRANSITION: Gradient putih ditaruh terpisah agar DI BELAKANG card */}
        <div className="absolute bottom-51 md:bottom-25 left-0 w-full h-40 bg-linear-to-t from-white via-white/40 to-transparent z-10 pointer-events-none" />

        {/* FLOATING STATS CARD: Menggunakan z-50 dan negative margin agar melayang di atas segalanya */}
        <div className="relative -mt-18 md:-mt-20 px-6 flex justify-center z-50">
          
          {/* PC View */}
          <div className="hidden md:flex items-center w-full max-w-310 h-45 bg-[#286F6C] rounded-4xl px-16 shadow-2xl divide-x divide-white/20">
            <StatItem value={stats?.experience} label={`Year\nExperience`} />
            <StatItem value={stats?.country} label={`Opened in\nthe country`} />
            <StatItem value={stats?.sold} label={`Furniture\nsold`} />
            <StatItem value={stats?.variant} label={`Variant\nFurniture`} />
          </div>

          {/* Mobile View  */}
          <div className="md:hidden w-full max-w-85 bg-[#286F6C] rounded-4xl p-8 grid grid-cols-2 relative shadow-2xl">
            {/* Garis Pemisah Crosshair */}
            <div className="absolute top-1/2 left-8 right-8 h-px bg-white/20 -translate-y-1/2" />
            <div className="absolute left-1/2 top-8 bottom-8 w-px bg-white/20 -translate-x-1/2" />

            <StatItem value={stats?.experience} label={`Year\nExperience`} mobile />
            <StatItem value={stats?.country} label={`Opened in\nthe country`} mobile />
            <StatItem value={stats?.sold} label={`Furniture\nsold`} mobile />
            <StatItem value={stats?.variant} label={`Variant\nFurniture`} mobile />
          </div>
        </div>
      </section>

      {/* Spacer agar section di bawahnya tidak tertutup card */}
      <div className="h-40 md:h-60 bg-white"></div>
    </>
  );
}

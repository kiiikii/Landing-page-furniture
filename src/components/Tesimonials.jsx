import React, { useState } from "react";
import useTesti from "../hooks/useTesti";
import imgTesti from "../../public/img/testimonial.jpg";

export default function Tesimonials() {
  const [currentPage, setCurrentPage] = useState(1);
  const { testimonials, meta, isLoading, isError } = useTesti(currentPage);

  if (isLoading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
        Loading...
      </div>
    );
  if (isError)
    return (
      <div className="min-h-screen flex items-center justify-center text-red-500">
        Error: {isError}
      </div>
    );

  return (
    <section className="relative w-full bg-white font-saira py-12 md:py-0 md:h-120 overflow-hidden flex items-center -top-85 md:-top-40">
      <div className="max-w-97.5 md:max-w-360 mx-auto w-full h-full relative px-6 md:px-0">
        <div className="flex flex-col md:block w-full h-full">
          
          {/* 1. HEADER */}
          <h2 className="text-wrap md:text-nowrap text-[#23262F] text-[24px] md:text-[40px] font-semibold leading-[130%] mb-7 md:mb-0 md:absolute md:left-[6.94%] top-23 md:top-16 max-w-145 md:max-w-160 capitalize">
            What People Are Saying About Us
          </h2>

          {/* 2. PROFIL */}
          <div className="flex items-center gap-4 md:gap-5 mb-5 md:mb-0 md:absolute md:left-[6.94%] md:top-38.5">
            <img
              src={testimonials?.image}
              alt={testimonials?.name}
              className="w-10 h-10 md:w-20 md:h-20 rounded-full object-cover bg-[#D9D9D9]"
            />
            <div className="flex flex-col gap-1 md:gap-3">
              <h4 className="text-[#23262F] text-[14px] md:text-[20px] font-semibold leading-none">
                {testimonials?.name}
              </h4>
              <p className="text-[#23262F] text-[10px] md:text-[14px] opacity-50 leading-none">
                {testimonials?.title || "Customer"}
              </p>
            </div>
          </div>

          {/* 3. PESAN */}
          <p className="text-[#23262F] text-[14px] md:text-[20px] leading-[170%] mb-7 md:mb-0 md:absolute md:left-[6.94%] md:top-65.75 max-w-full md:max-w-132.5">
            “{testimonials?.message}”
          </p>

          {/* 4. GAMBAR (Pindahkan ke sini agar muncul sebelum tombol di Mobile) */}
          <div className="w-full md:w-140.5 mt-8 md:mt-0 md:absolute md:left-194.25 md:top-17.5 ml-0 md:ml-3">
            <div className="w-full h-51.25 md:h-85 rounded-md overflow-hidden">
              <img
                src={imgTesti}
                alt="Interior Background"
                className="w-full h-full object-cover bg-[#D9D9D9]"
              />
            </div>
          </div>

          {/* 5. TOMBOL NAVIGASI (Sekarang berada paling bawah di alur Mobile) */}
          <div className="flex justify-center md:justify-start gap-6 md:absolute md:left-[6.94%] md:top-90.5 mt-8 md:mt-0">
            <button
              disabled={meta?.currentPage === 1}
              onClick={() => setCurrentPage((prev) => prev - 1)}
              className="w-9 h-9 md:w-12.5 md:h-12.5 bg-white border border-black/5 shadow-sm rounded-full flex items-center justify-center hover:bg-gray-50 transition-all"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="rotate-180 w-4 h-4 md:w-6 md:h-6">
                <path d="M9 18l6-6-6-6" stroke="#23262F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            <span className="font-medium flex items-center">
              {currentPage} / {meta?.totalPage || 1}
            </span>

            <button
              disabled={currentPage === meta?.totalPage}
              onClick={() => setCurrentPage((prev) => prev + 1)}
              className="w-9 h-9 md:w-12.5 md:h-12.5 bg-[#286F6C] shadow-md rounded-full flex items-center justify-center hover:opacity-90 transition-all"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="w-4 h-4 md:w-6 md:h-6">
                <path d="M9 18l6-6-6-6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
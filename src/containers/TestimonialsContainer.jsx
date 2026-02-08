import React, { useState } from "react";
import useTestimonials from "../hooks/useTestimonials";
import testiImage from "../assets/img/testimonial.jpg";

export default function TestimonialsContainer() {
  const { data, isLoading } = useTestimonials();
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = data?.testimonials || [];
  const currentTesti = testimonials[currentIndex];

  const handleNext = () => {
    setCurrentIndex((prev) =>
      prev === testimonials.length - 1 ? 0 : prev + 1,
    );
  };
  const handlePrev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1,
    );
  };

  if (isLoading)
    return (
      <div className="py-20 text-center font-saira">
        Loading Testimonials...
      </div>
    );
  if (testimonials.length === 0) return null;

  return (
    /* Height PC: 480px sesuai spek Figma */
    <section className="relative w-full bg-white font-saira py-12 md:py-0 md:h-120 overflow-hidden flex items-center">
      <div className="max-w-97.5 md:max-w-360 mx-auto w-full h-full relative px-6 md:px-0">
        {/* --- CONTENT BLOCK (KIRI) --- */}
        <div className="flex flex-col md:block w-full h-full">
          {/* Judul: Left 6.94%, Top: calc(50% - 52px/2 - 148px) ≈ 92px */}
          <h2 className="text-nowrap md:text-wrap text-[#23262F] text-[24px] md:text-[40px] font-semibold leading-[130%] mb-7 md:mb-0 md:absolute md:left-[6.94%] top-23 md:top-16 max-w-145 md:max-w-160 capitalize">
            What People Are Saying About Us
          </h2>

          {/* Profile: Left 100px (±6.94%), Top 154px (PC) / 145px (Mobile) */}
          <div className="flex items-center gap-4 md:gap-5 mb-5 md:mb-0 md:absolute md:left-[6.94%] md:top-38.5">
            <img
              src={currentTesti.image}
              alt={currentTesti.name}
              className="w-10 h-10 md:w-20 md:h-20 rounded-full object-cover bg-[#D9D9D9]"
            />
            <div className="flex flex-col gap-1 md:gap-3">
              <h4 className="text-[#23262F] text-[14px] md:text-[20px] font-semibold leading-none">
                {currentTesti.name}
              </h4>
              <p className="text-[#23262F] text-[10px] md:text-[14px] opacity-50 leading-none">
                {currentTesti.title}
              </p>
            </div>
          </div>

          {/* Message: Left 6.94%, Top: calc(50% - 68px/2 + 57px) ≈ 263px */}
          <p className="text-[#23262F] text-[14px] md:text-[20px] leading-[170%] mb-7 md:mb-0 md:absolute md:left-[6.94%] md:top-65.75 max-w-full md:max-w-132.5">
            “{currentTesti.message}”
          </p>

          {/* Navigation: Left 100px (6.94%), Top 362px */}
          <div className="flex gap-6 md:absolute md:left-[6.94%] md:top-90.5">
            <button
              onClick={handlePrev}
              className="w-9 h-9 md:w-12.5 md:h-12.5 bg-white border border-black/5 shadow-sm rounded-full flex items-center justify-center hover:bg-gray-50 transition-all"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                className="rotate-180 w-4 h-4 md:w-6 md:h-6"
              >
                <path
                  d="M9 18l6-6-6-6"
                  stroke="#23262F"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <button
              onClick={handleNext}
              className="w-9 h-9 md:w-12.5 md:h-12.5 bg-[#286F6C] shadow-md rounded-full flex items-center justify-center hover:opacity-90 transition-all"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                className="w-4 h-4 md:w-6 md:h-6"
              >
                <path
                  d="M9 18l6-6-6-6"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* --- IMAGE BLOCK (KANAN / BAWAH) --- */}
        {/* PC: Width 562px, Height 340px, Left 777px, Top 70px */}
        <div className="w-full md:w-140.5 mt-8 md:mt-0 md:absolute md:left-194.25 md:top-17.5 ml-3">
          <div className="w-full h-51.25 md:h-85 rounded-md overflow-hidden">
            <img
              src={testiImage}
              alt="Interior Background"
              className="w-full h-full object-cover bg-[#D9D9D9]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

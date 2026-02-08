import React from "react";
import useCategory from "../hooks/useCategory";

const CheckIcon = () => (
  <svg
    width="16"
    height="12"
    viewBox="0 0 16 12"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M1 7L5 11L15 1"
      stroke="white"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function AboutContainer() {
  const { data: categories = [] } = useCategory();
const categoryList = Array.isArray(categories) ? categories : (categories?.data || []);

const aboutImage = categoryList.find(
    (item) => item.title === "Chair"
  )?.image || 'https://ik.imagekit.io/lumoshiveAcademy/Furniture/chair.webp';

  return (
    <section
      id="about"
      className="relative w-full bg-white py-20 md:py-32 px-6 overflow-hidden"
    >
      <div className="max-w-[1240px] mx-auto flex flex-col md:flex-row items-center gap-12 md:gap-24">
        {/* Kolom untuk gambar  */}
        <div className="order-2 md:order-1 relative w-full md:w-[554px] flex justify-center">
          {/* <div className="absolute w-[340px] md:w-[554px] h-[270px] md:h-[443px] bg-[#EAEEF3] rounded-lg -z-0 translate-y-4 md:translate-y-8" /> */}

          {/* Fetching Image  */}
          <div className="relative z-10 w-[340px] md:w-[554px] h-[270px] md:h-[443px] overflow-hidden rounded-lg shadow-lg">
            <img
              src={
                aboutImage ||
                "https://ik.imagekit.io/lumoshiveAcademy/Furniture/chair.webp"
              }
              alt="About Furniture"
              className="w-full h-full object-cover scale-110"
              onError={(e) => {
                e.target.src =
                  "https://ik.imagekit.io/lumoshiveAcademy/Furniture/chair.webp";
              }}
            />
            <div className="relative z-10 w-[340px] md:w-[554px] h-[270px] md:h-[443px] overflow-hidden rounded-lg shadow-lg" />
          </div>
        </div>

        {/* Text Column */}
        <div className="order-1 md:order-2 w-full md:w-1/2 flex flex-col gap-6 md:gap-8 font-saira">
          <h2 className="text-[#23262F] text-3xl md:text-[40px] font-semibold leading-[130%] capitalize">
            We Create Your Home <br className="hidden md:block" /> More Aestetic
          </h2>

          <p className="text-[#23262F] text-sm md:text-xl leading-[170%] opacity-80">
            Furniture power is a software as services for multipurpose{" "}
            <br className="hidden md:block" /> business management system.
          </p>

          {/* List Item */}
          <div className="flex flex-col gap-8 mt-4">
            {/* Item 1 */}
            <div className="flex gap-4 items-start">
              <div className="mt-1 w-6 h-6 md:w-8 md:h-8 flex items-center justify-center rounded-full bg-[#23262F] text-white">
                <CheckIcon />
              </div>
              <div>
                <h4 className="text-[#23262F] text-base md:text-xl font-semibold mb-2">
                  Valuation Services
                </h4>
                <p className="text-[#23262F] text-sm md:text-base opacity-70 leading-relaxed max-w-sm">
                  Sometimes features require a short description. This can be
                  detailed description
                </p>
              </div>
            </div>
          </div>
          <div className="flex gap-4 items-start">
            <div className="mt-1 w-6 h-6 md:w-8 md:h-8 flex items-center justify-center rounded-full bg-[#23262F] text-white">
              <CheckIcon />
            </div>
            <div>
              <h4 className="text-[#23262F] text-base md:text-xl font-semibold mb-2">
                Development of Furniture Models
              </h4>
              <p className="text-[#23262F] text-sm md:text-base opacity-70 leading-relaxed max-w-sm">
                Sometimes features require a short description. This can be
                detailed description
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

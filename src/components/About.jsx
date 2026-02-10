import React from "react";
import useCategory from "../hooks/useCategory";
import { FaCheckCircle } from "react-icons/fa";

export default function About() {
  const { cats, isLoading, isError } = useCategory();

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

  // * variable disini itu untuk mengambil data dari api namun hanya pada array pertama saja / 0 karna gambarnya ada disana
  const imgFirst = cats?.[0];

  console.log("Data diambil:", imgFirst);

  return (
    <section
      id="about"
      className="relative w-full bg-white py-20 md:py-32 px-6 overflow-hidden -top-40"
    >
      <div className="max-w-310 mx-auto flex flex-col md:flex-row items-center gap-12 md:gap-24">
        {/* disini untuk gambar */}
        <div className="order-2 md:order-1 relative w-full md:w-138.5 flex justify-center">
          {/* disini kita lakukan fetch data imagenya */}
          <div className="relative z-10 w-85 md:w-138.5 h-67.5 md:h-110.75 overflow-hidden rounded-lg shadow-lg">
            <img
              src={imgFirst?.image}
              alt={imgFirst?.title}
              className="w-full h-full object-cover scale-110 mt-6"
            />
            <div className="relative z-10 w-85 md:w-138.5 h-67.5 md:h-110.75 overflow-hidden rounded-lg shadow-lg" />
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

          <div className="flex flex-col gap-8 mt-4">
            {/* Item 1 */}
            <div className="flex gap-4 items-start">
              <div className="mt-1 w-6 h-6 md:w-8 md:h-8 flex items-center justify-center rounded-full bg-[#23262F] text-white">
                <FaCheckCircle />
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
              <FaCheckCircle />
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

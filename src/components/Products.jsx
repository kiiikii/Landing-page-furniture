import React, { useState } from "react";
import useProduct from "../hooks/useProduct";

export default function Products() {
  const [currentPage, setCurrentPage] = useState(1);
  const { products, meta, isLoading, isError } = useProduct(currentPage, 8);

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
    <section className="relative w-full bg-white py-12 md:py-20 font-saira -top-80 md:-top-60">
      {/* Container utama untuk mobile dan PC */}
      <div className="max-w-97.5 md:max-w-360 mx-auto px-6.25 md:px-25">
        {/* Header */}
        <div className="text-center mb-12.5 md:mb-20">
          <h2 className="text-[#23262F] text-[24px] md:text-[40px] font-semibold mb-2 md:mb-3 leading-13.75 md:leading-tight">
            All Product
          </h2>
          <p className="text-[#23262F] text-[14px] md:text-base opacity-70 max-w-85 md:max-w-134.75 mx-auto leading-[165%] md:leading-relaxed">
            The products we provide only for you as our service are selected
            from the best products with number 1 quality in the world
          </p>
        </div>

        {/* untuk card paginationnya */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 md:gap-x-6 gap-y-6.25 md:gap-y-10 justify-items-center">
          {products.map((items) => (
            <div key={items.id} className="w-40 md:w-full flex flex-col group">
              <div className="relative w-40 md:w-full h-42.5 md:h-75 bg-white border border-[#102637]/10 rounded-2xl overflow-hidden flex items-center justify-center p-2">
                <img
                  src={items.image}
                  alt={items.title}
                  className="max-w-35 max-h-38.5 md:max-w-full md:max-h-full object-contain rounded-[20px] group-hover:scale-110 transition-transform duration-300"
                />
                <button className="absolute bottom-2.5 right-2.5 md:bottom-3 md:right-3 w-4 h-4 md:w-8 md:h-8 bg-[#D9D9D9] rounded-full flex items-center justify-center hover:bg-[#23262F] transition-colors group/btn">
                  <span className="text-[#23262F] group-hover/btn:text-white text-[10px] md:text-lg font-bold">
                    +
                  </span>
                </button>
              </div>

              {/* Content */}
              <div className="mt-3 md:mt-4">
                <h3 className="text-[#23262F] text-[16px] md:text-[24px] font-semibold leading-[130%] line-clamp-1 capitalize">
                  {items.title}
                </h3>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[#23262F] text-[12px] md:text-base font-medium leading-[165%]">
                    ${items.price_after_discount || items.price}.00
                  </span>
                  {items.price_after_discount && (
                    <span className="text-[#23262F]/40 text-[10px] md:text-sm line-through opacity-50 leading-[165%]">
                      ${items.price}.00
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination Dinamis - Disesuaikan ukuran dot dan arrow */}
        <div className="flex justify-center items-center gap-5 md:gap-4 mt-16 md:mt-24">
          <button
            // * kalau disini itu handle klik next atau previous saja
            disabled={meta.currentPage === 1}
            onClick={() => setCurrentPage((prev) => prev - 1)}
            className="w-6 h-6 md:w-10 md:h-10 border border-black/5 shadow-sm rounded-full flex items-center justify-center disabled:opacity-20 hover:bg-gray-50 transition-all"
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#23262F"
              className="rotate-180 md:w-5 md:h-5"
            >
              <path
                d="M9 18l6-6-6-6"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          {/* disini untuk dotsnya */}
          <div className="flex gap-2.5">
            {/* lalu disini itu si Array 
            menyebarkan meta.totalpage yang di  declare di hooks sebelumnya
            yang nantinya akan di map atau di urutkan sesuai dengan idnya
            */}
            {[...Array(meta.totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`w-1.5 h-1.5 md:w-2.5 md:h-2.5 rounded-full transition-all ${
                  currentPage === i + 1
                    ? "bg-[#23262F]"
                    : "border border-[#23262F]"
                }`}
              />
            ))}
          </div>

          <button
            disabled={meta.currentPage === meta.totalPages}
            onClick={() => setCurrentPage((prev) => prev + 1)}
            className="w-6 h-6 md:w-10 md:h-10 border border-black/5 shadow-sm rounded-full flex items-center justify-center disabled:opacity-20 hover:bg-gray-50 transition-all"
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#23262F"
              className="md:w-5 md:h-5"
            >
              <path
                d="M9 18l6-6-6-6"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}

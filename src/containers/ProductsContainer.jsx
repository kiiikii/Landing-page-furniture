import React, { useState } from "react";
import useProducts from "../hooks/useProduct";

export default function ProductsContainer() {
  const [currentPage, setCurrentPage] = useState(1);
  const { data, isLoading } = useProducts(currentPage);

  const productList = data?.products || [];
  const totalPages = data?.totalPages || 5; 

  return (
    <section className="w-full bg-white py-12 md:py-20 font-saira">
      {/* Container utama: mobile lebar 390px, desktop 1440px */}
      <div className="max-w-97.5 md:max-w-360 mx-auto px-6.25 md:px-25">
        
        {/* Header Section */}
        <div className="text-center mb-12.5 md:mb-12">
          <h2 className="text-[#23262F] text-[24px] md:text-[40px] font-semibold mb-2 md:mb-3 leading-13.75 md:leading-tight">
            All Product
          </h2>
          <p className="text-[#23262F] text-[14px] md:text-base opacity-70 max-w-85 md:max-w-134.75 mx-auto leading-[165%] md:leading-relaxed">
            The products we provide only for you as our service are selected from the best products with number 1 quality in the world
          </p>
        </div>

        {/* Product Grid - Disesuaikan dengan spek Figma Card 160px */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 md:gap-x-6 gap-y-6.25 md:gap-y-10 justify-items-center">
          {isLoading ? (
            Array(4).fill(0).map((_, i) => (
              <div key={i} className="w-40 h-56.25 md:w-full md:h-95 bg-gray-100 animate-pulse rounded-2xl" />
            ))
          ) : (
            productList.map((product) => (
              <div key={product.id} className="w-40 md:w-full flex flex-col group">
                {/* Image Container (Rectangle 924) */}
                <div className="relative w-40 md:w-full h-42.5 md:h-75 bg-white border border-[#102637]/10 rounded-2xl overflow-hidden flex items-center justify-center p-2">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="max-w-35 max-h-38.5 md:max-w-full md:max-h-full object-contain rounded-[20px] group-hover:scale-110 transition-transform duration-300"
                  />
                  {/* Plus Button (Group 6356101) */}
                  <button className="absolute bottom-2.5 right-2.5 md:bottom-3 md:right-3 w-4 h-4 md:w-8 md:h-8 bg-[#D9D9D9] rounded-full flex items-center justify-center hover:bg-[#23262F] transition-colors group/btn">
                    <span className="text-[#23262F] group-hover/btn:text-white text-[10px] md:text-lg font-bold">
                      +
                    </span>
                  </button>
                </div>

                {/* Content */}
                <div className="mt-3 md:mt-4">
                  <h3 className="text-[#23262F] text-[16px] md:text-[24px] font-semibold leading-[130%] line-clamp-1 capitalize">
                    {product.title}
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[#23262F] text-[12px] md:text-base font-medium leading-[165%]">
                      ${product.price_after_discount || product.price}.00
                    </span>
                    {product.price_after_discount && (
                      <span className="text-[#23262F]/40 text-[10px] md:text-sm line-through opacity-50 leading-[165%]">
                        ${product.price}.00
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Pagination Dinamis - Disesuaikan ukuran dot dan arrow */}
        <div className="flex justify-center items-center gap-5 md:gap-4 mt-16 md:mt-24">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((prev) => prev - 1)}
            className="w-6 h-6 md:w-10 md:h-10 border border-black/5 shadow-sm rounded-full flex items-center justify-center disabled:opacity-20 hover:bg-gray-50 transition-all"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#23262F" className="rotate-180 md:w-5 md:h-5">
              <path d="M9 18l6-6-6-6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <div className="flex gap-2.5">
            {[...Array(totalPages)].map((_, i) => (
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
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((prev) => prev + 1)}
            className="w-6 h-6 md:w-10 md:h-10 border border-black/5 shadow-sm rounded-full flex items-center justify-center disabled:opacity-20 hover:bg-gray-50 transition-all"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#23262F" className="md:w-5 md:h-5">
              <path d="M9 18l6-6-6-6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
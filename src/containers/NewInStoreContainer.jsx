import React from "react";
import useCategory from "../hooks/useCategory";

export default function NewInStoreContainer() {
  const { data: res, isLoading } = useCategory();

  const categoryList = Array.isArray(res?.data?.data) 
    ? res.data.data 
    : (Array.isArray(res?.data) ? res.data : (Array.isArray(res) ? res : []));

  if (isLoading && categoryList.length === 0) {
    return <div className="py-20 text-center font-saira">Loading Categories...</div>;
  }

  return (
    <section id="new-in-store" className="relative w-full bg-[#F9F9F9] py-12 md:py-32 overflow-hidden font-saira">
      <div className="max-w-360 mx-auto px-6 md:px-25">
        <div className="flex flex-col md:flex-row gap-10 md:gap-20">
        {/* Header */}
          <div className="flex flex-col justify-between shrink-0 md:w-61.25" style={{paddingTop: '35px', paddingBottom: '100px'}}>
            <div className="flex flex-row md:flex-col items-start justify-between md:justify-start gap-4">
              <h2 className="text-[#23262F] text-[24px] tracking-normal md:text-[40px] font-semibold leading-[130%] w-31 md:w-full">
                New In <br />Store Now
              </h2>
              <p className="text-[#23262F] text-[14px] md:text-[16px] opacity-80 leading-[170%] w-51.5 md:w-full md:mt-12">
                Get the latest items immediately <br />with promo prices
              </p>
            </div>

            <div className="hidden md:flex items-center gap-2 group cursor-pointer mt-10">
              <span className="text-[#23262F] font-medium underline font-saira">
                Check All
              </span>
              <svg
                className="transform transition-transform group-hover:translate-x-1"
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
              >
                <path
                  d="M4 10H16M16 10L12 6M16 10L12 14"
                  stroke="#23262F"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          {/* Kolom kategori scrollable di mobile */}
          <div className="flex gap-5 md:gap-6 overflow-x-auto no-scrollbar pb-4 flex-1 -mx-6 px-6 md:mx-0 md:px-0">
            {categoryList.map((item, index) => (
              <div 
                key={index} 
                className="relative min-w-49.5 md:min-w-66.25 h-74.75 md:h-100 rounded-[5px] overflow-hidden group shrink-0"
              >
                {/* Overlay Gradasi sesuai CSS */}
                <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent z-10" />
                
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                
                <h3 className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 text-white text-[18px] md:text-[28px] font-semibold tracking-wide whitespace-nowrap">
                  {item.title}
                </h3>
              </div>
            ))}
          </div>
        </div>

        {/* Check All - Mobile View Only */}
        <div className="md:hidden flex items-center gap-2 mt-4">
          <span className="text-[#23262F] text-sm font-medium underline font-saira">
            Check All
          </span>
          <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
            <path
              d="M4 10H16M16 10L12 6M16 10L12 14"
              stroke="#23262F"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}

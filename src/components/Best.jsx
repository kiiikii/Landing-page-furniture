import React from 'react'
import ModernKitchen from '../../public/img/modern_kitchen.png'

export default function Best() {
  return (
    <section className="relative w-full bg-white py-16 md:py-24 overflow-hidden font-saira -top-72">
      <div className="max-w-360 mx-auto px-6 md:px-25">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 md:gap-0">
          
          {/* Content Text */}
          <div className="flex flex-col gap-6 md:w-140">
            <h2 className="text-[#23262F] text-[24px] md:text-[40px] font-semibold leading-[130%] capitalize">
              The Best Furniturer Manufacturer of Your Choice
            </h2>
            <p className="text-[#23262F] text-[14px] md:text-[20px] leading-[170%] opacity-80">
              Furnitre power is a software as services for multipurpose business management system, 
              especially for them who are running two or more business exploree the future 
              Furnitre power is a software as services \
            </p>
          </div>

          {/* Image Content */}
          <div className="relative w-full md:w-138.5 aspect-554/399 md:aspect-auto md:h-99.75">
            <div className="absolute inset-0 bg-[#EAEEF3] rounded-md -rotate-2 scale-105 opacity-50 hidden md:block" />

            {/* disini untuk gambar utamanya */}
            <div className="relative w-full h-full rounded-md overflow-hidden shadow-lg">
              <img src={ModernKitchen} alt="Modern Kitchen" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

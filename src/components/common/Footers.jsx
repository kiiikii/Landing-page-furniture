import React from "react";
import { FaInstagram, FaFacebook, FaGithub, FaTwitter } from "react-icons/fa";

export default function Footers() {
  const CurrentYear = new Date().getFullYear();

  return (
    <footer className="relative w-full bg-[#23262F] text-white font-inter overflow-hidden h-251.5 md:h-128.25 -mt-86 md:-mt-30">
      <div className="max-w-360 mx-auto px-6 md:px-37.5 pt-10 md:pt-20">
        {/* Header footer */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 md:mb-15">
          <h2 className="font-raleway font-bold text-[24px] leading-7 tracking-[0.075px] mb-6 md:mb-0">
            FurniShop
          </h2>

          {/* Social Icons */}
          <div className="flex gap-4">
            {[FaFacebook, FaGithub, FaInstagram, FaTwitter].map(
              (Icon, index) => (
                <div
                  key={index}
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center cursor-pointer hover:bg-white/20 transition-all"
                >
                  <Icon className="text-white text-[14px]" />
                </div>
              ),
            )}
          </div>
        </div>

        {/* Batas Pemisah garis */}
        <div className="w-full h-px bg-[#EAEEF3]/20 mb-10 md:mb-15" />

        {/* Navigation Links (Items) */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-y-12 md:gap-8">
          {/* Our Product */}
          <div>
            <h4 className="font-raleway font-semibold text-[18px] mb-6">
              Our Products
            </h4>
            <ul className="space-y-3 text-[14px] opacity-80 font-normal leading-5">
              <li>The Support Suite</li>
              <li>The Sales Suite</li>
              <li>Support</li>
              <li>Guide</li>
            </ul>
          </div>

          {/* Top Features */}
          <div>
            <h4 className="font-raleway font-medium text-[18px] mb-6">
              Top Features
            </h4>
            <ul className="space-y-3 text-[14px] opacity-80 font-normal leading-5">
              <li>Ticketing System</li>
              <li>Knowledge Base</li>
              <li>Community Forums</li>
              <li>Help Desk Software</li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-raleway font-normal text-[18px] mb-6">Resources</h4>
            <ul className="space-y-3 text-[14px] opacity-80 font-normal leading-5">
              <li>Product Support</li>
              <li>Request Demo</li>
              <li>Library</li>
              <li>Peoplepower Blog</li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-raleway font-normal text-[18px] mb-6">Company</h4>
            <ul className="space-y-3 text-[14px] opacity-80 font-normal leading-5">
              <li>About Us</li>
              <li>Press</li>
              <li>Investors</li>
              <li>Events</li>
            </ul>
          </div>

          {/* Favourites Things */}
          <div>
            <h4 className="font-raleway font-normal text-[18px] mb-6">Company</h4>
            <ul className="space-y-3 text-[14px] opacity-80 font-normal leading-5">
              <li>About Us</li>
              <li>Press</li>
              <li>Investors</li>
              <li>Events</li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="absolute bottom-10 left-0 w-full text-center">
          <p className="text-[12px] md:text-[14px] opacity-60">
            © FurniShop {CurrentYear} - All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
}

import React, { useState } from "react";

export default function Navbar() {

  // * disini variable menu untuk memudahkan saja supaya tidak repeat code untuk navbarnya
  const menus = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Features", href: "#features" },
    { name: "Contact", href: "#contact" },
  ];

  // * disini untuk isActive itu sebagai penanda menu mana yang sedang aktif saat ini 
  const [isActive, setIsActive] = useState("Home");

  return (
    <header className="w-full max-w-7xl flex justify-between items-center px-6 py-8 text-white absolute top-0 left-1/2 -translate-x-1/2 z-10 font-saira">
      {/* Logo */}
      <h1 className="text-3xl font-bold">FurniShop</h1>

      {/* PC view menu */}
      <nav className="hidden md:block">
        <ul className="flex gap-16 font-saira">

          {/* Nah disini tadi gunanya variable menus supaya tidak repeat code, jadi sekali ketik tinggal kita map aja */}
          {menus.map((items) => (
            <li key={items.name}>
              <a
                href={items.href}
                
                // * disini nantinya handling onclick yang dimana akan aktif sesuai dengan menu yang sedang dipilih
                onClick={() => setIsActive(items.name)}
                
                // * kalau disini itu nantinya akan ada if else kalau nantinya menu yang dipilih itu aktif maka akan menggunakan class ini font-semibold opacity-100 border-b-2 border-white
                // * tapi kalau tidak nantinya akan menggunakan class setelahnya
                className={`text-base transition-all duration-300 hover:opacity-100 ${isActive === items.name ? `font-semibold opacity-100 border-b-2 border-white` : `font-normal opacity-70`}`}
              >
                {items.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Mobile view menu model hamburger */}
      <button
        className="md:hidden flex flex-col gap-1.5 focus:outline-none"
        aria-label="Menu"
      >
        <span className="w-6 h-0.5 bg-white"></span>
        <span className="w-6 h-0.5 bg-white"></span>
        <span className="w-6 h-0.5 bg-white"></span>
      </button>
    </header>
  );
}

import React, { useState } from "react";

export default function Navbar() {
  const menus = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Features", href: "#features" },
    { name: "Contact", href: "#contact" },
  ];

  const [isActive, setIsActive] = useState("Home");

  return (
    <header className="w-full max-w-7xl flex justify-between items-center px-6 py-8 text-white absolute top-0 left-1/2 -translate-x-1/2 z-10">
      {/* Logo */}
      <h1 className="text-3xl font-bold">FurniShop</h1>

      {/* PC view menu */}
      <nav className="hidden md:block">
        <ul className="flex gap-16 font-saira">
          {menus.map((items) => (
            <li key={items.name}>
              <a
                href={items.href}
                onClick={() => setIsActive(items.name)}
                className={`text-base transition-all duration-300 hover:opacity-100 ${isActive === items.name ? `font-semibold opacity-100 border-b-2 border-white` : `font-normal opacity-70`}`}
              >
                {items.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Mobile view menu */}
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

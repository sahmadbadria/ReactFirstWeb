import React from "react";
import { navLinks } from "./index";

export default function Navbar() {
  return (
    <nav className="w-full flex items-center justify-between px-10 py-4 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900">
      <div className="flex items-center" style={{ marginLeft: "50px" }}>
        <div className="w-8 h-8 rounded-full border-4 border-cyan-500 flex items-center justify-center mr-2">
          <div className="w-3 h-3 bg-cyan-400 rounded-sm rotate-60"></div>
        </div>

        <h1 className="text-white text-2xl fon`t-bold">
          Hoo<span className="text-cyan-400">Bank</span>
        </h1>
      </div>

      <ul className="flex space-x-8" style={{ marginRight: "50px" }}>
        {navLinks.map((link, index) => (
          <li key={link.id}>
            <a
              href={`#${link.id}`}
              className={`font-medium transition ${
                index === 0 ? "text-white" : "text-gray-300 hover:text-cyan-400"
              }`}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

import React from "react";
import { useState } from "react";

function Header() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <nav className="flex justify-between items-center h-15 max-w-360 font-medium px-10 ">
      <div>
        <img src="./images/logoipsum-405.svg" alt="logo" className="h-5" />
      </div>

      <ul className="hidden md:flex gap-5">
        <li>
          <a href="">HOME</a>
        </li>
        <li>
          <a href="">ABOUT</a>
        </li>
        <li>
          <a href="">CONTACT</a>
        </li>
      </ul>
      <button
        className="md:hidden text-2xl mr-5 hover:cursor-pointer"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        {isOpen ? "X" : "☰"}
      </button>
      <div
        className={`fixed top-10 left-0 w-full bg-gray-100 shadow-sm h-30 transform transition-transform duration-500 ease-in-out
                  ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <ul className="flex flex-col items-center justify-center gap-3">
          <li>
            <a href="">HOME</a>
          </li>
          <li>
            <a href="">ABOUT</a>
          </li>
          <li>
            <a href="">CONTACT</a>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Header;

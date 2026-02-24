import React from "react";
import { useState } from "react";

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav className="flex justify-between items-center mx-5 md:mx-20 lg:mx-10 h-18">
        <div>
          <a href="">
            <img src="./images/brand_logo.png" alt="logo" />
          </a>
        </div>
        <ul className="hidden md:flex gap-10">
          <li>
            <a href="">Menu</a>
          </li>
          <li>
            <a href="">Location</a>
          </li>
          <li>
            <a href="">About</a>
          </li>
          <li>
            <a href="">Contact</a>
          </li>
        </ul>
        <button
          type="button"
          className="hidden md:inline-block bg-[#D01C28] text-white px-4 py-1.5 hover:cursor-pointer"
        >
          Login
        </button>
        <button
          className="md:hidden text-2xl hover:cursor-pointer"
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? "X" : "☰"}
        </button>

        {open && (
          <ul className="absolute top-12 right-0 w-full bg-gray-100 shadow-md flex flex-col items-center gap-5 py-5 md:hidden">
            <li>
              <a href="#">Menu</a>
            </li>
            <li>
              <a href="#">Location</a>
            </li>
            <li>
              <a href="#">About</a>
            </li>
            <li>
              <a href="#">Contact</a>
            </li>
          </ul>
        )}
      </nav>
    </>
  );
}

export default Header;

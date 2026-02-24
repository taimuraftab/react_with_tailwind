import React from "react";

function Button({ name, icon, variant,...rest } ) {
    const baseClasses = "flex items-center justify-center gap-3 px-5 py-3 rounded-[5px] transition  hover:cursor-pointer hover:scale-105"
    const colors = {
        dark: "bg-black text-white w-full md:w-118",
        light: "bg-white text-black border-2 border-black w-full justify-center"
    }
  return (
    <button
      type="button"
      name= {name}
      {...rest}
      className={`${baseClasses} ${colors[variant]}`}
    >
      {icon}
      {name}
    </button>
  );
}

export default Button;

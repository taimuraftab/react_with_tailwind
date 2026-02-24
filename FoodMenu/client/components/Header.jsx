import React from "react";

function Header({ inpVal, searchFood, setSelectedType }) {
  const types = ["All", "Breakfast", "Lunch", "Dinner"];
  return (
    <div>
      <div className="bg-[#323334] flex flex-col min-h-40 w-full overflow-hidden pb-5">
        <div className="w-full max-w-300 flex flex-col md:flex-row justify-between items-center px-4 mx-auto mt-8 gap-4">
          <img src="./images/Foody Zone.svg" alt="logo" className="h-10" />
          <input
            type="text"
            placeholder="Search Food..."
            value={inpVal}
            onChange={searchFood}
            className="px-3 py-2 text-[#FFFFFF] border border-[#FF0909]  rounded-md w-full md:w-auto"
          />
        </div>

        <div className="flex flex-wrap gap-3 w-full justify-center mt-8 px-2">
          {types.map((item) => {
            return (
              <button
                key={item}
                type="button"
                onClick={() => setSelectedType(item.toLowerCase())}
                className="py-1 px-4 bg-[#FF4343] text-white rounded-[5px] hover:cursor-pointer whitespace-nowrap"
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default Header;

import React from "react";

function ScoreBar({ val, setVal, total, err, setErr }) {
  const nums = [1, 2, 3, 4, 5, 6];
  function handleBtn(value) {
    setVal(value);
    setErr("hidden");
  }

  return (
    <div className="flex flex-col md:flex-row ml-5 gap-2 md:justify-between md:items-center h-25 mx-auto mt-5 px-10">
      <div className="flex flex-col items-start justify-start md:items-center md:justify-center">
        <p className="font-medium text-[20px] md:text-[50px]">{total}</p>
        <p className="font-medium text-xs md:text-[20px]">Total Score</p>
      </div>

      <div className="flex flex-col md:items-end gap-1">
        <p className={`${err} text-[#FF0C0C] font-normal text-x`}>
          You have not selected any number
        </p>
        <div className="flex md:w-auto gap-1 md:gap-4">
          {nums.map((value) => (
            <button
              className={`flex flex-col justify-center items-center h-10 w-10 border-2 font-bold hover:cursor-pointer
                    ${val === value ? "bg-black text-white" : ""} `}
              key={value}
              onClick={()=> handleBtn(value)}
            >
              {value}
            </button>
          ))}
        </div>
        <p className="font-bold text-[15px] md:text-xl">Select Number</p>
      </div>
    </div>
  );
}

export default ScoreBar;

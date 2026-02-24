import React from "react";

function Rules({ rules }) {
  return (
    <div
      className={`${rules ? "block" : "hidden"} bg-[#FBF1F1] w-auto md:max-w-200 h-auto p-2 mt-5 mx-10 md:mx-auto`}
    >
      <h1 className="font-bold text-[24px] mb-5">How to play dice game</h1>
      <div className="font-medium text-[16px]">
        <p>Select any number</p>
        <p>Click on dice image</p>
        <p>
          After click on dice if selected number is equal to dice number you
          will get same point as dice
        </p>
        <p>If you get wrong guess then 2 point will be dedcuted </p>
      </div>
    </div>
  );
}

export default Rules;

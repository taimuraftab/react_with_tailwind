import React, { useState } from "react";

function RollDice({currImage, changeImage, reset, rules, setRules}) {

  return (
    <div className="flex flex-col w-auto max-w-65 md:w-65 mx-auto gap-3 mt-5">
      <input
        type="image"
        src={`./images/dice_${currImage}.png`}
        alt="dice image"
        className="max-h-35 max-w-35 md:h-45 md:w-45 mx-auto hover:scale-103 transition-all"
        onClick={changeImage}
      />
      <p className="font-medium text-2xl     text-center">
        Click on Dice to roll
      </p>
      <div className="flex flex-col gap-3">
        <button
          type="button"
          onClick={reset}
          className="py-3 px-5 font-semibold text-[16px] text-black border rounded-[5px] bg-white hover:cursor-pointer"
        >
          Reset Score
        </button>
        <button
          type="button"
          onClick={setRules}
          className="py-3 px-5 font-semibold text-[16px] text-white border rounded-[5px] bg-black hover:cursor-pointer"
        >
          {rules? "Hide" : "Show"} Rules
        </button>
      </div>
    </div>
  );
}

export default RollDice;

import React from "react";

function Home({ playGame }) {
  return (
    <div className="flex flex-col lg:flex-row items-center max-w-300 mx-10 p-10 md:mx-auto mt-10 px-4 sm:px-10 bg-amber-500 rounded-3xl shadow-xl shadow-gray-900">
      <div className="w-full lg:w-1/2 flex justify-center mb-6 lg:mb-0">
        <img
          src="./images/dices 1.png"
          alt="dice logo"
          className="w-2/3 sm:w-1/2 lg:w-full h-auto"
        />
      </div>

      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center lg:items-end text-center lg:text-right">
        <h1 className="font-bold text-4xl sm:text-5xl md:text-6xl lg:text-[95px] leading-tight mb-4">
          DICE GAME
        </h1>
        <button
          type="button"
          onClick={playGame}
          className="bg-black text-white w-full sm:w-auto py-3 px-5 rounded-md hover:cursor-pointer hover:bg-gray-900"
        >
          Play Now
        </button>
      </div>
    </div>
  );
}

export default Home;

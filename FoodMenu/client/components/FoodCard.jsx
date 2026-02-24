import React from "react";

function FoodCard({ data }) {
  return (
    <>
      {data?.map((item) => {
        return (
          <div
            className="min-h-45 w-full md:w-85 flex flex-col sm:flex-row rounded-[20px] border-2 border-green-200 backdrop-blur-md bg-white/5 gap-4"
            key={item.name}
          >
            <div className="flex justify-center items-center pt-1">
              <img
                src={`http://localhost:9000${item.image}`}
                alt="food"
                className="h-32 w-32 md:h-40 md:w-40 object-contain"
              />
            </div>

            <div className="flex flex-col justify-between p-4 text-white w-full">
              <div className="flex flex-col gap-2">
                <h1 className="font-semibold text-[16px]">{item.name}</h1>
                <p className="font-normal text-xs md:text-sm opacity-80">
                  {item.text}
                </p>
              </div>

              <div className="flex justify-center md:justify-end mt-4">
                <button
                  type="button"
                  className="bg-[#FF4343] py-1 px-3 rounded-[5px] hover:cursor-pointer text-sm"
                >
                  ${item.price.toFixed(2)}
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
}

export default FoodCard;

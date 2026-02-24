import React from "react";

function HeroSection() {
  return (
    <section className="font-sans flex flex-col lg:flex-row lg:items-center  max-w-300  ml-10 md:ml-40">
      <div className="flex flex-col mt-10 gap-6 max-w-150 order-2 lg:order-1">
        <h1 className=" leading-12 md:leading-20 pr-4 text-5xl md:text-[90px] font-extrabold">
          YOUR FEET DESERVE THE BEST
        </h1>
        <p className="max-w-100 text-md pr-5 text-justify md:text-lg font-semibold text-[#5A5959]">
          YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR
          SHOES.YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR
          SHOES.
        </p>
        <div className="flex flex-col md:flex-row gap-3 md:gap-10">
          <button
            type="button"
            className="bg-[#D01C28] text-white w-38 md:w-auto px-4 py-2 hover:cursor-pointer "
          >
            Shop Now
          </button>
          <button
            type="button"
            className="border border-black w-38 md:w-auto px-4 py-2 hover:cursor-pointer"
          >
            Category
          </button>
        </div>
        <div className="flex flex-col gap-2 ">
          <p className="text-[#5A5959] font-normal text-[16px]">
            Also Available On
          </p>
          <div className="flex flex-row gap-4 pb-4 ">
            <img
              src="./images/flipkart.png"
              alt="FLipkart"
              className="h-10 w-10 md:h-8 md:w-8"
            />
            <img
              src="./images/amazon.png"
              alt="Amazon"
              className="h-10 w-10 md:h-8 md:w-8"
            />
          </div>
        </div>
      </div>
      <div className="flex md:pl-20 items-center order-1 lg:order-2">
        <img
          src="./images/shoe_image.png"
          alt="shoes_image"
          className=" md:h-auto md:w-auto"
        />
      </div>
    </section>
  );
}

export default HeroSection;

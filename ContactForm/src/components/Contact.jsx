import React from "react";
import Form from "./Form";
import Button from "./Button";
import { MdOutlineMessage } from "react-icons/md";
import { LuPhone } from "react-icons/lu";
import { MdOutlineMail } from "react-icons/md";

function Contact() {
  return (
    <div className="flex flex-col px-4 md:px-10 lg:px-20">
      <div className="flex flex-col max-w-5xl mx-auto">
        <h1 className="font-extrabold text-xl md:text-3xl mt-10">CONTACT US</h1>

        <p className="font-semibold text-xs md:text-sm text-[#5A5959] mt-2">
          LET’S CONNECT: WE’RE HERE TO HELP, AND WE’D LOVE TO HEAR FROM YOU!
          WHETHER YOU HAVE A QUESTION, COMMENT, OR JUST WANT TO CHAT, YOU CAN
          REACH OUT TO US THROUGH THE CONTACT FORM OF THIS PAGE, OR BY PHONE,
          EMAIL, OR SOCIAL MEDIA.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row items-center justify-center gap-10 mt-10 max-w-6xl mx-auto">
        <div className="flex flex-col gap-5 w-full max-w-md order-2 lg:order-1">
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              name="VIA SUPPORT CHAT"
              icon={<MdOutlineMessage />}
              variant="dark"
            />
            <Button name="VIA CALL" icon={<LuPhone />} variant="dark" />
          </div>

          <Button
            name="VIA EMAIL FORM"
            icon={<MdOutlineMail />}
            variant="light"
          />

          <Form />
        </div>

        <div className="order-1 lg:order-2 w-full max-w-md">
          <img
            src="./images/Service 24_7-pana 1.svg"
            alt=""
            className="w-full h-auto"
          />
        </div>
      </div>
    </div>
  );
}

export default Contact;

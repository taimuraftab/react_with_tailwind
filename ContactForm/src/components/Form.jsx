import React, { useState } from "react";

function Form() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setName("");
    setEmail("");
    setText("");
  };
  return (
    <form onSubmit={handleSubmit}>
      <div className="flex flex-col gap-3 px-3">
        <div className="flex flex-col relative">
          <label
            htmlFor="name"
            className="absolute -top-3 left-5 bg-white px-1"
          >
            Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="h-13 border px-2 border-[#5A5959]"
          />
        </div>
        <div className="flex flex-col relative">
          <label
            htmlFor="email"
            className="absolute -top-3 left-5 bg-white px-1"
          >
            Email
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className=" h-13 border px-2 border-[#5A5959]"
          />
        </div>
        <div className="flex flex-col relative">
          <label
            htmlFor="textarea"
            className="absolute -top-3 left-5 bg-white px-1"
          >
            Text
          </label>
          <textarea
            rows={5}
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="px-2 pt-2 border border-[#5A5959]"
          />
        </div>
      </div>
      <div className="flex justify-end mt-3 px-3">
        <button
          type="submit"
          className="w-55 rounded-[5px] text-white bg-black py-3 px-5 hover:cursor-pointer"
        >
          SUBMIT
        </button>
      </div>
    </form>
  );
}

export default Form;

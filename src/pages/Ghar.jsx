import React from "react";
import { Typewriter } from "react-simple-typewriter";

export default function Ghar() {
  return (
    <div className="w-full h-screen flex flex-row  items-center justify-between bg-gray-100 relative px-6 overflow-hidden">
      <div className="w-1/2">
        <h1 className="text-[50px] font-bold mb-4  text-black py-2font-sans text-sky-500">
          Namaste! ma chahi{" "}
          <span className="text-gray-800  bg-linear-to-r from-sky-500 to-blue-700 inline-block text-transparent bg-clip-text">NISCHAL ACHARYA</span>
        </h1>

        <h2 className="text-2xl font-semibold text-gray-700 mb-3 text-gray-800  bg-linear-to-r from-sky-500 to-blue-700 inline-block text-transparent bg-clip-text ">
          <Typewriter
            words={["Web Developer", "Bike Mechanic", "Dokane"]}
            loop
            cursor
            cursorStyle="|"
            typeSpeed={60}
            deleteSpeed={40}
            delaySpeed={1000}
          />
        </h2>

        <p className="text-justify py-6 pr-10 text-gray-700">
          tara baji loi loi
        </p>

        <button className="mt-4 px-6 py-2 bg-sky-500 text-white rounded-lg hover:bg-gray-800 transition block shadow-lg">
          Jagir dey
        </button>
      </div>

      {/* RIGHT */}
      <div className="w-1/2 flex justify-center">
        <img
          src="https://live-production.wcms.abc-cdn.net.au/9c76037bfb42191521634b808e1834c1?impolicy=wcms_crop_resize&cropH=1119&cropW=1990&xPos=0&yPos=174&width=862&height=485"
          alt=""
          className="rounded-xl shadow-xl w-[460px] h-[420px] object-cover border-4 border-amber-200"
        />
      </div>
    </div>
  );
}

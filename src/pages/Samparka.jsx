import React from "react";

const Samparka = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-800  rounded-md">

      <div className="w-[700px] min-h-[400px] bg-white flex rounded-2xl shadow-lg overflow-hidden">

        <div className="w-1/2 bg-indigo-600 text-white flex flex-col justify-center p-8">
          <h2 className="text-3xl font-bold mb-2">Swagat Xa</h2>
          <p className="text-sm opacity-90">
            Login to access your dashboard
          </p>
        </div>
        <div className="w-1/2 flex flex-col justify-center p-8">
          <h2 className="text-2xl font-semibold mb-6">Get in touch with me</h2>

          <input
            type="text"
            placeholder="Name"
            className="mb-4 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <input
            type="text"
            placeholder="Email"
            className="mb-4 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <textarea name="" id="" rows={5} className="mb-4 px-3 py-2 border rounded-md" placeholder="Message"></textarea>

          <button className="bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700 transition">
            Login
          </button>
        </div>

      </div>
    </div>
  );
};

export default Samparka;

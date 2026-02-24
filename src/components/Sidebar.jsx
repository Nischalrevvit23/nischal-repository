import React from "react";
import { NavLink } from "react-router-dom";
import { FaDownload } from "react-icons/fa6";

const linkClasses = ({ isActive }) =>
  `flex items-center gap-4 px-6 py-3 rounded-lg w-full transition-all duration-300 ${
    isActive
      ? "bg-white/30 shadow-lg scale-105"
      : "hover:bg-white/20 hover:scale-105"
  }`;

const Sidebar = () => {
  return (
    <div className="w-80 h-screen text-amber-50 flex flex-col justify-between items-center px-3 py-3 shadow-2xl bg-linear-to-b from-sky-500 to-blue-700">
      <div className="text-center">
        <h2 className="font-extrabold text-2xl">Nischal Acharya</h2>
        <p className="font-semibold py-3">Unemployed Individual</p>
      </div>

      <div className="flex flex-col items-center justify-center ">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsE3FSvhUUcgxU5nvMvYXoPrxU7QiqlG7e6Q&s"
          alt="Mero Chitra"
          className="w-36 h-36 rounded-full shadow-2xl object-cover border-4 border-white/20"
        />
      </div>

      <div className=" w-full flex flex-col justify-center gap-2 mb-3 px-4" >  
        <NavLink to="/ghar" className={linkClasses}>
          <p className= "font-medium text-lg" >Ghar</p>
        </NavLink>
        <NavLink to="/sewaharu" className={linkClasses}>
          <p className="font-medium text-lg">Sewaharu</p>
        </NavLink>
        <NavLink to="/portfolio" className={linkClasses}>
          <p className="font-medium text-lg">Portfolio</p>
        </NavLink>
        <NavLink to="/Samparka" className={linkClasses}>
          <p className="font-medium text-lg">Samparka</p>
        </NavLink>
      </div>

      <a
        href="#"
        className="flex flex-row items-center justify-center gap-2 bg-white py-3 rounded-md shadow-2xl text-gray-900 font-bold w-full"
      >
        Download CV <FaDownload />
      </a>
    </div>
  );
};

export default Sidebar;

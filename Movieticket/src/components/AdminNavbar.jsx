import React from "react";
import { assets } from "../assets/assets";
import { Link } from "react-router-dom";

export default function AdminNavbar() {
  return (
    <div className="flex items-center bg-black w-full border-b border-gray-800 h-16 px-6 md:px-16 lg:px-12 py-5 ">
        <Link className='max-md:flex-1' to="/">
            <img src={assets.logo} className='w-36 h-auto'/> 
        </Link>
    </div>
  );
}

import React from "react";
import { LayoutDashboard, PlusCircle, CalendarRange, List, User } from "lucide-react";
import { NavLink } from "react-router-dom";
import { assets } from "../assets/assets";

export default function AdminSidebar() {
  return (
    <div className="w-64 max-sm:w-13 max-md:w-35 h-screen absalute bg-black border-r border-gray-800 text-white flex flex-col items-center pt-8">
      
      {/* Avatar */}
      <div className="flex items-center justify-center ">
        <img src={assets.profile} className="w-15 h-15 max-md:h-9 max-md:w-9 rounded-full"/>
      </div>

      <h2 className="mt-3 font-semibold max-md:hidden">Admin User</h2>

      {/* Menu */}
      <div className="mt-7 w-full flex flex-col gap-1 text-sm">
        
        <NavLink 
          to="/admin"
          end className={({ isActive }) =>
            `flex items-center gap-3 p-3 px-10 max-md:px-3  transition ${
              isActive ? "bg-primary/10 text-primary border-r-5  border-primary" : ""
            }`
          }
        >
          <LayoutDashboard size={20} />
          <span className="max-sm:hidden">Dashboard</span>
        </NavLink>

        <NavLink 
          to="/admin/add-shows"
          className={({ isActive }) =>
            `flex items-center gap-3 p-3 px-10  max-md:px-3 transition ${
              isActive ? "bg-primary/10 text-primary border-r-5  border-primary" : ""
            }`
          }
        >
          <PlusCircle size={20} />
         <span className="max-sm:hidden"> Add Shows</span>
        </NavLink>

        <NavLink 
          to="/admin/list-shows"
          className={({ isActive }) =>
            `flex items-center gap-3 p-3 px-10 max-md:px-3 transition ${
              isActive ? "bg-primary/10 text-primary border-r-5  border-primary" : ""
            }`
          }
        >
          <List size={20} />
          <span className="max-sm:hidden">List Shows</span>
        </NavLink>

        <NavLink 
          to="/admin/bookings"
          className={({ isActive }) =>
            `flex items-center gap-3 p-3 px-10 max-md:px-3 transition ${
              isActive ? "bg-primary/10 text-primary border-r-5  border-primary" : ""
            }`
          }
        >
          <CalendarRange size={20} />
          <span className="max-sm:hidden">List Booking</span>
        </NavLink>

      </div>
    </div>
  );
}

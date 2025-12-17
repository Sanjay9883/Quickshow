import React from 'react'
import AdminNavbar from '../../components/AdminNavbar'
import AdminSidebar from '../../components/AdminSidebar'
import { Outlet } from 'react-router-dom'

export default function Layouts() {
  return (
    <>
        <AdminNavbar/>
        <div className='flex'>
            <AdminSidebar />
            <div className='flex-1 mt-8 px-5 py-4 md:px-10 overflow-y-auto no-scrollbar h-[calc(95vh-64px)]'>
                <Outlet />
            </div>
        </div>
   </>
  )
}

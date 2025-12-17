import { ChartLineIcon, CircleDollarSign, PlayCircleIcon, StarIcon, Users } from 'lucide-react'
import React from 'react'
import { dummyDashboardData } from '../assets/assets'
import dateFormate from '../lib/dateFormate'

export default function DashbordData() {

    const currency = import.meta.env.VITE_CURRENCY;

    
  return (
    <div className='flex flex-col gap-5'>
      <h1 className='text-2xl font-bold mb-4'>Admin <span className='text-primary underline'>Dashboard</span></h1>

      <div className='flex max-md:flex-wrap gap-4'>
        <div className='flex items-center justify-between px-4 py-2 bg-primary/10 border border-primary/20 rounded-md w-50'>
          <div className='flex flex-col gap-2 '>
            <p className='text-sm'>Total Bookings</p>
            <p className='font-bold text-xl'>{dummyDashboardData.totalBookings}</p>
          </div>
           <ChartLineIcon />
        </div>
        <div className='flex items-center justify-between px-4 py-2 bg-primary/10 border border-primary/20 rounded-md w-50'>
          <div className='flex flex-col gap-2'>
            <p className='text-sm'>Total Revenue</p>
            <p className='font-bold text-xl'>{currency}{dummyDashboardData.totalRevenue}</p>
          </div>
          <CircleDollarSign />
        </div>
        <div className='flex items-center justify-between px-4 py-2 bg-primary/10 border border-primary/20 rounded-md w-50'>
          <div className='flex flex-col gap-2 '>
            <p className='text-sm'>Active Shows</p>
            <p className='font-bold text-xl'>{dummyDashboardData.activeShows.length}</p>
          </div>
          <PlayCircleIcon />
        </div>
        <div className='flex  items-center justify-between px-4 py-2 bg-primary/10 border border-primary/20 rounded-md w-50'>
          <div className='flex flex-col gap-2 '>
            <p className='text-sm'>Total Users</p>
            <p className='font-bold text-xl'>{dummyDashboardData.totalUser}</p>
          </div>
          <Users />
        </div>        
      </div>
       
       <p className='text-lg font-bold mt-4'>Active Shows</p>

       <div className='grid grid-cols-1 md:grid-cols-5 sm:grid-cols-2 gap-8 '>
          {dummyDashboardData.activeShows.map((show, index) => (
            <div key={index} className='flex flex-col w-55 gap-2 bg-primary/10 border border-primary/20 rounded-lg'>
               <img src={show.movie.poster_path} className='object-cover h-60 w-full  rounded-t-lg'/>
               <div className='flex flex-col p-3 gap-3'>
               <h1 className='font-bold'>{show.movie.title}</h1>
               <p className='flex justify-between w-full'><span className='font-bold text-xl'>{currency}{show.showPrice}</span> <span className='flex items-center text-sm text-gray-400'><StarIcon className='w-4 h-4 fill-primary text-primary'/>{show.movie.vote_average.toFixed(1)}</span></p>
               <p className= 'text-sm text-gray-400'>{dateFormate(show.showDateTime)}</p>
               </div>
            </div>            
          ))}
       </div>
    </div>
  )
}

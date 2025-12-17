import React, { useEffect, useState } from 'react'
import { dummyBookingData } from '../assets/assets';
import timeFormet from '../lib/timeFormet';
import dateFormate from '../lib/dateFormate';

export default function MyBooking() {

  const currency = import.meta.env.VITE_CURRENCY;
   
  const [booking, setBooking] = useState([]);
  const [loading, setLoading] = useState(true)

  const handleBookedShow = () => {
    setBooking(dummyBookingData);
    setLoading(false);
  }

 useEffect(() => {
   handleBookedShow(); 
  }, [])
 
  return (!loading  ? (
    <div className='flex flex-col w-full px-6 md:px-16 lg:px-36 py-5 mt-20'>
      <p className='text-xl font-bold'>My Bookings</p>
      <div className='flex flex-col justify-center items-start gap-4 mt-10'>
        {booking.map((item, index) => (
         <div key={index} className='flex items-center justify-center p-3 bg-primary/10 border border-primary/20 gap-5 rounded-lg max-md:flex-col max-md:items-start'> 
          <img src={item.show.movie.poster_path} className='h-30 w-45 max-md:w-70 max-md:h-80 rounded-lg object-cover object-bottom-right cursor-pointer'/>
          <div className='flex justify-between w-100 max-md:w-auto max-md:justify-center max-md:flex-col gap-4'>
          <div className='flex flex-col'>
          <h1 className='text-xl font-bold'>{item.show.movie.title}</h1>
          <p className='text-gray-300 mb-3 text-sm'>{timeFormet(item.show.movie.runtime)}</p>
          <p className='text-gray-300 text-sm'>{dateFormate(item.show.showDateTime)}</p>
          </div>
          <div className='flex flex-col text-end justify-end max-md:ml-30'>
          <div className='flex gap-4 items-center justify-end '>
          <p className='text-xl font-bold'>{currency}{item.show.showPrice}</p>
          {!item.isPaid && <button className="bg-primary rounded-full text-sm px-4 py-1 sm:px-4 sm:py-2 hover:bg-primary-dull 
           font-medium transition cursor-pointer">Pay Now</button>}
          </div>
          <div className='flex flex-col mt-4 '>
          <p className='text-sm'><span className='text-gray-300 text-xs'>Total Tickets:</span> {item.bookedSeats.length}</p>
          <p className='text-sm'><span className='text-gray-300 text-xs'>Seat Number:</span> {item.bookedSeats.join(", ")}</p>
          </div>
          </div>
         </div>  
        </div>
        ))}
       
      </div>
    </div>

  ) : (
    <p className='flex items-center justify-center h-screen '>loading...</p>
  )

  )
}

 

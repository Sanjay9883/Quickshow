import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { assets, dummyDateTimeData, dummyShowsData } from '../assets/assets';
import toTimeFormet from '../lib/toTimeFormet';
import { ArrowRightIcon, ClockIcon } from 'lucide-react';
import toast from 'react-hot-toast';

export default function SeatLayout() {

  const getRow = [["A", "B"], ["C", "D"], ["E", "F"], ["G", "H"], ["I", "J"],];

  const navigate = useNavigate();

  const { id, date } = useParams();
  const [show, setShow] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);

  const getTime = () => {
    const Movie = dummyShowsData.find(movie => movie._id === id);
    setShow({
      movie: Movie,
      showDate: dummyDateTimeData
    })
  }

  const handleSubmit = () => {
    if(selectedSeats.length === 0){
      return toast.error("Please select seat")
    }
     navigate("/my-booking")
  }

  const handleSelectedSeat = (seatId) => {
    if (!selectedTime) {
      return toast("Please select time")
    }
    setSelectedSeats(prev => prev.includes(seatId) ? prev.filter(seat => seat !== seatId) : [...prev, seatId])
  }

  const renderSeats = (row, count = 9) => {
    return (
      <div key={row} className='flex gap-2'>
        {Array.from({ length: count }, (_, i) => {
          const seatId = `${row}${i + 1}`;
          return (
            <button
              key={seatId}
              onClick={() => handleSelectedSeat(seatId)}
              className={`w-8 h-8 border border-primary/20 mb-4 max-md:w-5 max-md:h-5 text-gray-300 max-md:text-xs text-sm rounded-sm ${selectedSeats.includes(seatId) && "bg-primary"}`}>
              {seatId}
            </button>
          )
        })}
      </div>
    )
  }

  useEffect(() => {
    getTime();
  }, [])


  return (show ? (
    <div className='flex  max-md:flex-col items-start justify-center gap-30 px-8 md:px-16 lg:px-36 py-5
     bg-cover bg-center mt-30 '>
      <div className='flex flex-col gap-3 items-start relative w-70 py-8 bg-primary/10 border border-primary/20 rounded-lg text-sm'>
        <p className='text-xl font-bold px-8 mb-5'>Available Timings</p>
        {show.showDate[date].map(item =>
          <div onClick={() => setSelectedTime(item)} className={`flex items-center gap-2 p-2 px-8 rounded-r-md ${selectedTime === item ? "bg-primary" : "hover:bg-primary/10"}`}>
            <ClockIcon className='w-4 h-4' />
            <p>{toTimeFormet(item.time)}</p>
          </div>
        )}
      </div>

      {/* Seating aregment */}

      <div className='flex flex-col justify-center items-center '>
        <h1 className='text-xl font-bold mb-4'>Select your seat</h1>
        <img src={assets.screenImage} />
        <p className='text-gray-300'>SCREEN SIDE</p>
        <div className='mt-15 mb-8'>
          {getRow[0].map(row => renderSeats(row))}
        </div>
        <div className='grid grid-cols-2 gap-x-20 gap-8 overflow-x-auto max-md:gap-x-70'>
          {getRow.slice(1).map((group, index) =>
            <div key={index} className=''>
              {group.map(row => renderSeats(row))}
            </div>
          )}
        </div>
        <button 
          onClick={handleSubmit}
          className='bg-primary rounded-full px-4 py-2 sm:px-7 sm:py-3 hover:bg-primary-dull 
          font-medium transition cursor-pointer flex items-center mt-15 gap-1'>
          Proceed to Checkout<ArrowRightIcon className='w-5 h-5' />
        </button>
      </div> 
      
    </div>

  ) : (
    <p className='h-screen flex items-center justify-center'>Loading...</p>
  )

  )
}


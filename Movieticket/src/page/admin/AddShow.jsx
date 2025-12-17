import React, { useState } from 'react'
import { dummyShowsData } from '../../assets/assets';
import { useEffect } from 'react';
import { BoxSelectIcon, CheckIcon, StarIcon } from 'lucide-react';
import kConvertes from '../../lib/kConvertes';

function AddShow() {

  const currency = import.meta.env.VITE_CURRENCY;

  const [show, setShow] = useState([])
  const [selected, setSelected] = useState()
  const [showPrice, setShowPrice] = useState('')
  const [showDate, setShowDate] = useState("")

  const getAddShow = async() => {
    setShow(dummyShowsData)
    
  }

  useEffect(() => {
   getAddShow()
  }, [])
   

  return (show.length > 0 ? (

    <div className='flex flex-col gap-5'>
      <h1 className='text-2xl font-bold mb-4'>Add <span className='text-primary underline'>Shows</span></h1>
      
      <div className='flex flex-col'>
        <h1 className='text-xl font-bold'>Now Playing Movies</h1>
        <div className='flex  overflow-x-auto '>
        {show.map((movie) => (
          <div className='flex p-3 '>
          <div className='flex flex-col  w-45 rounded-lg transition hover:-translate-y-1 p-0 relative'>
            <div className='flex flex-col relative'>
            <img src={movie.poster_path} className='h-55 rounded-lg object-cover cursor-pointer' onClick={() => setSelected(movie.id)}/>
            <div className='flex justify-between text-sm px-1 py-2 w-full absolute bottom-0 right-0 bg-stone-950/80 '>
              <p className='flex items-center text-gray-400'><StarIcon className='w-4 h-4 fill-primary text-primary'/>{movie.vote_average.toFixed(1)}</p>
              <p>{kConvertes(movie.vote_count)}</p>
            </div>
            </div>
            {selected === movie.id && (<div className='bg-primary rounded h-6 w-6 justify-center items-center text-center absolute top-2 right-2' >
              <CheckIcon className='px-1'/>
             </div>)}
            <div className='flex flex-col px-1 gap-1'>
            <p className='font-bold'>{movie.title.slice(0,20)}</p>
            <p className='text-sm text-gray-400'>{movie.release_date}</p>
            </div>
          </div> 
          </div>         
        ))}           
      </div>
      </div>

      <div className='mt-4'>
        <div>
          <label className="block text-sm font-medium mb-2">Show Price</label>
          <div className="inline-flex items-center gap-2 border border-gray-600 px-3 py-2 rounded-md">
            <p className="text-gray-400 text-sm">{currency}</p>
            <input min="0" placeholder="Enter show price" className="outline-none" type="number" value={showPrice} onChange={(e) => setShowPrice(e.target.value)} />
          </div>
        </div>
      </div>

       <div className="mt-4">
        <label className="block text-sm font-medium mb-2">Select Date and Time</label>
        <div className="inline-flex gap-2 border border-gray-600 p-1 rounded-lg max-sm:">
          <input  className="outline-none rounded-md bg-transparent text-white [&::-webkit-calendar-picker-indicator]:invert px-2 py-1" type='datetime-local' value={showDate} onChange={(e) => setShowDate(e.target.value)} />
          <button className="bg-primary/80 text-white px-3 py-2 text-sm rounded-lg hover:bg-primary cursor-pointer">Add Time</button>
        </div>
      </div>
      <div>
         <button className="bg-primary/80 text-white px-3 py-2 text-sm rounded-lg hover:bg-primary cursor-pointer">Add Show</button>
      </div> 
    </div>

  ) : (
    <div className='flex items-center justify-center h-1/2'>
    <h1>Loading...</h1>
    </div>
  )
    
  )
}

export default AddShow

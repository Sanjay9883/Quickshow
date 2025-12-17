import React from 'react'
import { dummyTrailers } from '../assets/assets'
import { useState } from 'react'
import ReactPlayer from "react-player";
import { PlayCircleIcon } from 'lucide-react';

export default function Trailer() {

    const [createTrailer, setCreateTrailer] = useState(dummyTrailers[0])

  return (
    <section className='flex flex-col justify-center items-centerr w-full px-6 md:px-16 lg:px-36 py-5'>

    <p className='text-gray-300 font-bold text-xl ml-35 mb-5 max-md:ml-0 '>Trailer</p>
        
      <div className=''>
         
        <ReactPlayer src={createTrailer.videoUrl} controls={false} 
        className="mx-auto max-w-full " width='960px' height='540px' />

      </div>
      <div className='flex justify-center items-center max-md:overflow-x-auto gap-8 max-md:gap-4 mt-8
       mx-auto max-w-3xl overflow-x-auto no-scrollbar'>
        {dummyTrailers.map((Trailer) => (
            <div
             key={Trailer.image}
             onClick={() => setCreateTrailer(Trailer)} 
             className='relative group-hover:not-hover:opacity-50 hover:-translate-y-1 duration-300 
             transition max-md:h-20 md:max-h-60 cursor-pointer'>
                <img src={Trailer.image} className='rounded-md w-full h-full object-cover brightness-75 hover:brightness-100 '/>
                <PlayCircleIcon
                 strokeWidth={1.6} 
                 className='absolute top-1/2 left-1/2 w-5 h-5 md:w-8 md:h-12 transform -translate-x-1/2 -translate-y-1/2' 
                />
            </div>
        ))}
      </div>
    </section>
  )
}

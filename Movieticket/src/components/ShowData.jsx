import { ArrowRight } from 'lucide-react'
import React from 'react'
import {  useNavigate } from 'react-router-dom'
import { dummyShowsData } from '../assets/assets'
import MovieCart from './MovieCart'

export default function ShowData() {
    const navigate = useNavigate()
  return (
    <section className='flex flex-col mt-10 w-full  px-6 md:px-16 lg:px-36 py-5 '>
        <div className='flex justify-between items-centerr '>
            <p className='text-gray-300'>Now Showing</p>
            <button  
             onClick={() => navigate("/movies")} 
             className='group flex gap-1 items-center text-gray-300 cursor-pointer'>
              View All<ArrowRight className='w-5 h-5 group-hover:translate-x-0.5'/>
            </button>
        </div>

        <div className='flex justify-start items-center gap-7 mt-20 max-md:flex-wrap max-sm:ml-3 max-md:ml-5'>
          {dummyShowsData.slice(0,4).map((show) => (
            <MovieCart key={show.id} movie={show}/>
          ))}
             
        </div>

        <div className='flex justify-center mt-20'>
           <button onClick={() => navigate("/movies")} 
           className='bg-primary rounded-md px-4 py-2 sm:px-7 sm:py-2 hover:bg-primary-dull 
           font-medium transition cursor-pointer flex items-center'>Show More</button>
        </div>
      
    </section>
  )
}

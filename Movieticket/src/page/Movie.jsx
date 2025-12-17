import React from 'react'
import { dummyShowsData } from '../assets/assets'
import MovieCart from '../components/MovieCart'

export default function Movie() {
  return (
    <section className=''>
      <div className='justify-start items-center gap-7 mt-20 max-md:flex-col px-6 md:px-16 lg:px-36 py-5'>
      <p className='text-gray-300 text-xl font-semibold'>Now Showing</p>
      </div>
    <div className='grid grid-cols-4 max-sm:grid-cols-1 max-md:grid-cols-2 justify-start items-center gap-7 px-10 md:px-16 lg:px-36 py-5'>
      {dummyShowsData.map((show) => (
         <MovieCart key={show.id} movie={show} />
       ))}
    </div>
    </section>
  )
}



import { StarIcon } from 'lucide-react'
import React from 'react'
import { useNavigate } from 'react-router-dom'
import timeFormet from '../lib/timeFormet'

export default function MovieCart({movie}) {

  const navigate = useNavigate()

  return (
    <div className='flex flex-col justify-between p-3 bg-gray-800 hover:-translate-y-1 rounded-2xl 
    transition duration-300 w-66 gap-3 '>
         <img onClick={() => navigate(`/movies/${movie.id}`)} 
         src={movie.backdrop_path}
         className='h-56 w-full rounded-lg object-cover object-bottom-right cursor-pointer'
         />   

         <h3 className='font-bold'>{movie.title}</h3> 

         <p className='text-gray-400 text-sm'>
          {new Date(movie.release_date).getFullYear()} • {movie.genres.slice(0,2).map(
            (genre) => (genre.name)).join(" | ")} • {timeFormet(movie.runtime)}
         </p>
         <div className=' flex justify-between items-center text-sm mb-2'>

          <button
           onClick={() => navigate(`/movies/${movie.id}`)} 
           className='bg-primary rounded-full text-sm px-4 py-1 sm:px-4 sm:py-2 hover:bg-primary-dull 
           font-medium transition cursor-pointer '>Buy Ticket</button>

          <p className='flex items-center gap-1 text-gray-400'>
            <StarIcon className='fill-primary text-primary w-5 h-4'/>
            {movie.vote_average.toFixed(1)}
          </p>

         </div>
    </div>
  )
}

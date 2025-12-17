import React, { useState, useEffect } from 'react'
import { dummyDateTimeData, dummyShowsData } from '../assets/assets'
import { useNavigate, useParams } from 'react-router-dom'
import { ArrowRight, HeartIcon, PlayCircleIcon, StarIcon } from 'lucide-react';
import timeFormet from '../lib/timeFormet';
import DateSelect from '../components/DateSelect';
import MovieCart from '../components/MovieCart';
import toast from 'react-hot-toast';


export default function MovieDetail() {

  const navigate = useNavigate();
  const {id} = useParams();
  const [show, setShow] = useState(null)
  const [favorite, setfavorite] = useState(false)

  const getShow = async() => {
    const Movie = dummyShowsData.find( Movie => Movie._id === id );
   setShow({
    movie: Movie,
    showDate: dummyDateTimeData, 
   })     
 }

 
 useEffect(() => {
   getShow();
 }, [id])
 

  return (show ? (
    <div className='flex flex-col items-start justify-center gap-4 px-8 md:px-16 lg:px-36 py-5
     bg-cover bg-center mt-30'>
      <div className='flex gap-7 max-md:flex-col'>
        <img src={show.movie.poster_path} className='w-70 h-105 rounded-md max-md:h-full'/>
        <div className='flex flex-col gap-5'>
         <p className='text-primary'>ENGLISH</p>
         <h1 className='text-3xl font-bold'>{show.movie.title}</h1>
         <p className='flex items-center gap-2 text-gray-300'><StarIcon className='text-primary fill-primary'/>{show.movie.vote_average.toFixed(1)} User Rating</p>
         <p className='text-gray-400 text-sm'>{show.movie.overview}</p>
         <p>{timeFormet(show.movie.runtime)}•{show.movie.genres.map((genres) => genres.name).join(", ")}•{new Date(show.movie.release_date).getFullYear()}</p>
         <p className='flex items-center gap-4'>
          <button className='bg-stone-500 rounded-md  px-4 py-1 sm:px-5 sm:py-3 hover:bg-stone-dull 
            font-medium transition cursor-pointer flex items-center gap-2'>
            <PlayCircleIcon />Watch Trailer</button>
          <a href='#dateSelect' 
          className='bg-primary rounded-md  px-4 py-1 sm:px-7 sm:py-3 hover:bg-primary-dull 
          font-medium transition cursor-pointer '>Buy Tickets</a>
          <button onClick={() => setfavorite(!favorite, toast.success("Favorite movies Updated"))} className='bg-stone-500 p-2 rounded-full'><HeartIcon className={`h-6 w-6 ${favorite === true && "fill-primary text-primary/20"}`}/></button>
         </p>
        </div>
      </div>
      
        <p className='text-lg font-medium mt-20'>Your Favorite Cast</p>
        <div className='grid grid-cols-1 overflow-x-auto no-scrollbar mt-8 pb-4'>
          <div className='flex items-center gap-4 w-max px-4 '>
          {show.movie.casts.map((cast, index) =>
           <div key={index} className='flex flex-col items-center text-center'> 
              <img  src={cast.profile_path} className='h-20 md:h-20 rounded-full aspect-square object-cover'/>
              <p className='font-medium text-xs mt-3'>{cast.name}</p>
           </div>
        )}
        </div>
        </div> 
           
      <DateSelect dateTime={show.showDate} id={id} />

     
      <div className='flex justify-between items-centerr mt-20 w-full'>
            <p className='text-gray-300 text-xl font-bold'>You might also like</p>
            <button onClick={() => navigate("/movies")} 
              className='group flex gap-1 items-center text-gray-300 cursor-pointer'>
              View All<ArrowRight className='w-5 h-5 group-hover:translate-x-0.5'/>
            </button>
      </div>
      <div className='flex justify-start items-center gap-7 mt-6 max-md:flex-col '>
                {dummyShowsData.slice(0,4).map((show) => (
                  <MovieCart key={show.id} movie={show}/>
                ))}
                   
              </div>  
      
    </div>
  ) : (
    <div className='flex flex-col items-center justify-center gap-4 px-6 md:px-16 lg:px-36 py-5
     bg-cover bg-center h-screen'>
         <p>Loading...</p>
    </div>
  ) 
  )
}



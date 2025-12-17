import React from 'react'
import { assets } from '../assets/assets'
import { ArrowRight, Calendar, Clock,} from 'lucide-react'
import { useNavigate } from 'react-router-dom'


export default function Homepage() {

    const navigate = useNavigate()
    
  return (
    <div className='flex flex-col items-start justify-center gap-4 px-6 md:px-16 lg:px-36 py-5
    bg-[url("/backgroundImage.png")] bg-cover bg-center h-screen'>
        
        <img src={assets.marvelLogo} className='w-50 h-auto max-md:w-42'/>
        <h1 className='text-7xl font-bold max-md:text-5xl'>Guardians <br/>of the Galaxy</h1>
        <div className='flex items-center gap-1 opacity-70'>
        <span>Action | Adventure | Sci-Fi</span>
        <Calendar className='ml-2 w-5 h-5'/>2018
        <Clock className='ml-2 w-5 h-5'/>2h 28m
        </div>
        <p className='opacity-70'>In a post-apocalyptic world where cities ride on wheels and <br/>
            consume each other to survive, two people meet in London and <br/>
            try to stop a conspiracy.</p>
        
        <button 
        onClick={() => navigate("/movies")} 
        className='bg-primary rounded-full gap-1 px-4 py-2 sm:px-7 sm:py-2 hover:bg-primary-dull 
        font-medium transition cursor-pointer flex items-center'>
          Explor Movies <ArrowRight className='w-5 h-4'/>
        </button>
    </div>
  )
}

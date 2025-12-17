import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react'
import React, { useState } from 'react'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'

export default function DateSelect({ dateTime, id }) {
  
  const navigate = useNavigate();

  const [selected, setSelected] = useState(null);

  const handelBook = () => {
    if(!selected){
     return toast("Please select a date")
    }
      navigate(`/movies/${id}/${selected}`)
      scrollTo(0,0)
      
  }
  
  return (
    <div id='dateSelect' className='pt-25 w-full '>
      <div className='flex flex-col gap-8 relative p-8 bg-primary/10 w-full border border-primary/20 rounded-lg'>
        <p className='font-semibold text-xl'>Choose Date</p>
        <div className='flex md:flex-row justify-between items-center gap-8 max-md:flex-col'>

          <div className='grid grid-cols-1 no-scrollbar overflow-x-auto'>
          <div className='flex justify-start items-center gap-8'>
            <ChevronLeftIcon />
            {Object.keys(dateTime).map((date) =>
              <button onClick={() => setSelected(date)} 
               className={`flex flex-col justify-center w-14 h-14 aspect-square rounded-sm cursor-pointer 
               ${selected === date ? "bg-primary" : "border border-primary/20 "}`} >
                  <span>{new Date(date).getDate()}</span>
                  <span>{new Date(date).toLocaleDateString("en-US", { month: "short" })}</span>
              </button>
            )}
            <ChevronRightIcon />
          </div>
          </div> 
          <div>
            <button onClick={handelBook} 
            className='bg-primary rounded-md px-4 py-2 sm:px-7 sm:py-2 hover:bg-primary-dull 
            font-medium transition cursor-pointer flex items-center'>Book now</button>
          </div>

        </div>
      </div>
    </div>
  )
}

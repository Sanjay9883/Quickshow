import { MenuIcon, SearchIcon, Ticket, TicketPlus, XIcon } from 'lucide-react'
import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { assets } from '../assets/assets'
import { UserButton, useClerk, useUser } from '@clerk/clerk-react'

function Navbar() {

    const [isOpen, setIsOpen] = useState(false)
    const {user} = useUser();
    const {openSignIn} = useClerk()

    const navigate = useNavigate()

  return (
    <nav className='flex justify-between items-center w-full fixed top-0 left-0 z-50 px-6 md:px-16 lg:px-36 py-5'>
        <Link className='max-md:flex-1' to="/">
            <img src={assets.logo} className='w-36 h-auto'/> 
        </Link>

        <div className={`max-md:absolute max-md:top-0 max-md:left-0 
        max-md:h-screen max-md:bg-black/70 max-md:backdrop-blur 
        max-md:flex max-md:flex-col max-md:justify-center max-md:items-center
        md:flex md:flex-row md:bg-white/10
        gap-8 md:px-8 py-3 md:rounded-full md:border border-gray-300/20
        overflow-hidden transition-all duration-300
        z-50
        ${isOpen ? "max-md:w-full" : "max-md:w-0"}`}>

             <XIcon className='md:hidden absolute top-6 right-6 w-6 h-6 cursor-pointer' onClick={() => setIsOpen(!isOpen)}/> 

                <Link onClick={() => {scrollTo(0,0); setIsOpen(false)}} to="/">Home</Link>
                <Link onClick={() => {scrollTo(0,0); setIsOpen(false)}} to="/movies">Movies</Link>
                <Link onClick={() => {scrollTo(0,0); setIsOpen(false)}} to="/movies">Theaters</Link>
                <Link onClick={() => {scrollTo(0,0); setIsOpen(false)}} to="/admin">Releases</Link>
                           
        </div>

        <div className='flex items-center gap-8'>
            <SearchIcon className=' max-md:hidden w-6 h-6 cursor-pointer'/>
            {!user ? (
                 <button onClick={openSignIn} 
                 className='bg-primary rounded-full  px-4 py-1 sm:px-7 sm:py-2 hover:bg-primary-dull 
                 font-medium transition cursor-pointer '>Login</button>
                ) : (
                <UserButton>
                    <UserButton.MenuItems>
                        <UserButton.Action label='My Booking' labelIcon={<TicketPlus width={15} />}
                         onClick={() => navigate("/my-booking")}
                        />
                    </UserButton.MenuItems>
                </UserButton>
               )}
            
        </div>

        <MenuIcon className='max-md:ml-4 md:hidden w-8 h-8 cursor-pointer '
         onClick={() => setIsOpen(!isOpen)} 
        />

    </nav>
  )
}

export default Navbar

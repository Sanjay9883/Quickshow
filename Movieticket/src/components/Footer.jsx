import React from 'react'
import { assets } from '../assets/assets'

function Footer() {
  return (
    <footer className='flex flex-col items-centerr px-6 md:px-16 lg:px-36 py-5 mt-50 '>
      <section className='grid grid-cols-2 max-md:grid-cols-1 mb-10 justify-between items-centerr text-sm'>
        <div className='flex flex-col'>
          <div className='my-8'>
            <img src={assets.logo} className='w-36 h-auto'/>
          </div>
            <p className='max-md:w-75 w-100'>Lorem Ipsum has been the industry's standard dummy text
             ever since the 1500s, when an unknown printer took a galley
             of type and scrambled it to make a type specimen book.</p>
          <div className='flex gap-2 my-3'>   
            <img src={assets.googlePlay}/>
            <img src={assets.appStore} /> 
          </div>
        </div>
        <div className='flex flex-1 justify-end items-centerr my-8 max-md:gap-10 gap-30'>

          <div className='flex flex-col'>
              <span className='flex flex-col gap-4'>
                <h1 className='font-bold text-md'>Company</h1>
                <ul className='flex flex-col gap-2'>
                  <li>Home</li>
                  <li>About us</li>
                  <li>Contact us</li>
                  <li>Privacy policy</li>
                </ul>
              </span>
          </div>

          <div className='flex flex-col'>
             <span className='flex flex-col gap-4'>
              <h1 className='font-bold text-md'>Get in touch</h1>
              <span className='flex flex-col gap-2'>
              <p>+1-234-567-890</p>
              <p>contact@example.com</p>
              </span>
             </span>
          </div>

        </div>      
         
      </section>

      <hr/>
      <p className="pt-4 text-center text-sm pb-5">Copyright 2025 © GreatStack. All Right Reserved.</p>
    </footer>
  )
}

export default Footer

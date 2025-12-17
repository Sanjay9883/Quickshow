import React from 'react'
import { Route, Routes, useLocation } from "react-router-dom"
import Navbar from "./components/Navbar"
import Home from "./page/Home"
import Movie from "./page/Movie"
import MovieDetail from "./page/MovieDetail"
import SeatLayout from "./page/SeatLayout"
import Favorite from "./page/Favorite"
import MyBooking from "./page/MyBooking"
import Footer from './components/Footer'
import { Toaster } from 'react-hot-toast'
import ScrolltoTop from './lib/scrolltoTop'
import Dashbord from './page/admin/Dashbord'
import Layouts from './page/admin/Layouts'
import AddShow from './page/admin/AddShow'
import ListBooking from './page/admin/ListBooking'
import ListShow from './page/admin/ListShow'

function App() {

  const showHideNavbar = useLocation().pathname.startsWith("/admin")
  
  
  return (
    <>
    <Toaster />
    <ScrolltoTop />
     {!showHideNavbar && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/movies" element={<Movie />}/>
        <Route path="/movies/:id" element={<MovieDetail />}/>
        <Route path="/movies/:id/:date" element={<SeatLayout />}/>
        <Route path="/my-booking" element={<MyBooking />}/>
        <Route path="/favorite" element={<Favorite />}/>
        <Route path="/admin/*" element={<Layouts/>}>
             <Route index element={<Dashbord />}/>
             <Route path='add-shows' element={<AddShow />}/> 
             <Route path='list-shows' element={<ListShow />}/>
             <Route path='bookings' element={<ListBooking />} />    
        </Route>
        
      </Routes>
     {!showHideNavbar && <Footer />}
    </>
  )
}

export default App

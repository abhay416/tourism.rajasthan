import React from 'react'
import {Routes,Route, Navigate} from 'react-router-dom';
import Home from '../pages/Home';
import Tour from '../pages/Tour';
import TourDetails from '../pages/TourDetails';
import Login from '../pages/Login';
import SearchResultList from '../pages/SearchResultList';
import Register from '../pages/Register';
import ThankYou from '../pages/ThankYou';
import ScrollTop from '../components/ScrollTop';
import BookingFlow from '../components/Handlenext/BookingFlow';
const Routers = () => {
  return (
    <>
      <ScrollTop/>
    <Routes>
      <Route path='/' element={<Navigate to='/home'/>}/>

      <Route path='/home' element={<Home/>}/>
      <Route path='/tour' element={<Tour/>}/>
      <Route path='/tour/:id' element={<TourDetails />} />

      <Route path='/login' element={<Login/>}/>
      <Route path='/register' element={<Register/>}/>
      <Route path='/thank-you' element={<ThankYou />}/>
      <Route path='/tour/search' element={<SearchResultList/>}/>
      <Route path="/booking-flow" element={<BookingFlow/>} />
    </Routes>
    </>
  )
}

export default Routers

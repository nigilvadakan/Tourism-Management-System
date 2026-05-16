import React from 'react'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './components/pages/Home'
import Footer from './components/Footer'
import Login from './components/pages/Login'
import './App.css'
import SignUp from './components/pages/SignUp'
import About from './components/pages/About'
import Contact from './components/pages/Contact'
import Admin from './components/pages/Admin'
import Service from './components/pages/Service'
import DummyPaymentGateway from './components/DummyPaymentGateway'
import Confirmation from './components/pages/Confirmation'


const App = () => {
  return (
    <div>
      <Navbar/> 
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/signup" element={<SignUp/>}/>
         <Route path="/about" element={<About/>}/>
          <Route path="/contact" element={<Contact/>}/>
          <Route path="/services" element={<Service/>}/>
          <Route path="/admin" element={<Admin/>}/>
           <Route path="/payment" element={<DummyPaymentGateway/>} />
           <Route path="/confirmation" element={<Confirmation/>}/>
      </Routes>
      <Footer/>
    </div>
  )
}

export default App


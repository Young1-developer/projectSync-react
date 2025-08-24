import React from 'react'
import {Outlet} from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'

const Navlayout = () => {
  return (
    <div>
        <main>
            <Navbar />
            <Outlet />
            <Footer />
        </main>
    </div>
  )
}

export default Navlayout
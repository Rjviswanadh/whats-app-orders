import React from 'react'
import { Outlet } from 'react-router-dom'
import { Header } from '../Header'
import { Footer } from '../Footer'
import SlnRetailAssistant from '../../SlnRetailAssistant'

 const Allpageslayout = () => {
  return (
    <div>
        <Header />
        <Outlet />
        <Footer />
        <SlnRetailAssistant />
    </div>
  )
}

export default Allpageslayout
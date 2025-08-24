import React from 'react'
import './Home.css'
import Features from './Features'
import Roles from './Roles'
import Hero from './Hero'
import { Element } from 'react-scroll'
const Home = () => {
  return (
    <div>
        <Element name='Home' >
        <Hero />
        </Element>

        <Element name='features' >
        <Features />
        </Element>
        
        <Element name='Roles' >
        <Roles />
        </Element>
        
      
    </div>
  )
}

export default Home
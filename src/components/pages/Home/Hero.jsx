import React from 'react'
import { Link } from 'react-router-dom'
import CubeScene from './CubeScene'


const Hero = () => {
  return (
    <section id="home" className="hero">
    <div className="container">
        <div className="row align-items-center">
            <div className="col-lg-8">
            <h1 className="display-4 fw-bold mb-4">Project Management Sysytem</h1>
                <h3 className="display-4 mb-4">Streamline Your Project</h3>
                <p className="lead mb-4">Coordinate projects effortlessly between coordinators, supervisors, and students with our intuitive platform.</p>
                <Link className="btn btn-primary btn-lg" to="UniversitySignupForm" >Get Started</Link>
            </div>
            <div className="col-lg-4">
                <div id="hero-animation" className="hero-visual">
                    <CubeScene />
                </div>
            </div>
        </div>
    </div>
</section>
  )
}

export default Hero
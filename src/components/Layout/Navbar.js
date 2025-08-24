import React from 'react'
import {Link as RouterLink} from 'react-router-dom'
import {Link as ScrollLink} from 'react-scroll'

const Navbar = () => {
  return (
    
    <nav className="navbar navbar-expand-lg navbar-dark fixed-top">
        <div className="container-fluid">
            <RouterLink className="navbar-brand" to="/">
                <div className="logo">
                    <div className="cube"></div>
                    <span>Projectsync</span>
                </div>
            </RouterLink>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarNav">
                <ul className="navbar-nav ms-auto">
                    <li className="nav-item">
                        <ScrollLink className="nav-link active" to="home" smooth={true} duration={500}>Home</ScrollLink>
                    </li>
                    <li className="nav-item">
                        <ScrollLink className="nav-link" to="features" smooth={true} duration={500}>Features</ScrollLink>
                    </li>
                    <li className="nav-item">
                        <ScrollLink className="nav-link" to="roles" smooth={true} duration={500}>Roles</ScrollLink>
                    </li>
                    <li className="nav-item">
                        <button className="btn btn-primary ms-2" data-bs-toggle="modal" data-bs-target="#loginModal">Login</button>
                    </li>
                    <li className='nav-item'>
                    <RouterLink className='btn  text-bg-light ms-2'  to="UniversitySignupForm">
                    Get Started
                    </RouterLink>
                    </li>
                </ul>
            </div>
        </div>
    </nav>

  )
}

export default Navbar
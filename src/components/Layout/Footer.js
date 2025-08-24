import React from 'react'
import { Link } from 'react-scroll'
const Footer = () => {
  return (
    <footer className=" text-light pt-5 pb-4">
  <div className="container text-md-left">
    <div className="row">

      {/* <!-- Platform Overview --> */}
      <div className="col-md-4 mb-4">
        <h5 className="text-uppercase fw-bold">ProjectSync</h5>
        <p>Streamline your project management. Effortlessly coordinate between coordinators, supervisors, and students.</p>
      </div>

      {/* <!-- Quick Links --> */}
      <div className="col-md-2 mb-4">
        <h6 className="text-uppercase">Platform</h6>
        <ul className="list-unstyled">
          <li><Link to="features" className="text-light text-decoration-none">Key Features</Link></li>
          <li><Link to="pricing" className="text-light text-decoration-none">Pricing</Link></li>
          <li><Link to="faq" className="text-light text-decoration-none">FAQs</Link></li>
          <li><Link to="contact" className="text-light text-decoration-none">Contact</Link></li>
        </ul>
      </div>

      {/* <!-- User Roles --> */}
      <div className="col-md-3 mb-4">
        <h6 className="text-uppercase">User Roles</h6>
        <ul className="list-unstyled">
          <li>📘 Project Coordinators</li>
          <li>🧑‍🏫 Supervisors</li>
          <li>🎓 Students</li>
        </ul>
      </div>

      {/* <!-- Contact & Social --> */}
      <div className="col-md-3 mb-4">
        <h6 className="text-uppercase">Connect</h6>
        <p>Email: <Link to="mailto:support@projectsync.com" className="text-light">support@projectsync.com</Link></p>
        <div>
          <Link to="#" className="text-light me-3"><i className="bi bi-twitter"></i></Link>
          <Link to="#" className="text-light me-3"><i className="bi bi-facebook"></i></Link>
          <Link to="#" className="text-light"><i className="bi bi-linkedin"></i></Link>
        </div>
      </div>
    </div>

    <hr className="mb-4" />

    <div className="row text-center">
      <div className="col-12">
        <p className="mb-0">&copy; 2025 ProjectSync. All rights reserved.</p>
      </div>
    </div>
  </div>
</footer>

  )
}

export default Footer
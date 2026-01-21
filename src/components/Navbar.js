import React from 'react';

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark fixed-top">
      <div className="container">
        <a className="navbar-brand fw-bold" href="#">
          <img 
            src="https://via.placeholder.com/40x40/ffffff/000000?text=V4" 
            alt="V4SureERP" 
            className="me-2"
            style={{ borderRadius: '8px' }}
          />
         
        </a>
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item dropdown">
              <a 
                className="nav-link dropdown-toggle" 
                href="#" 
                role="button" 
                data-bs-toggle="dropdown"
              >
                Solutions
              </a>
              <ul className="dropdown-menu">
                <li>
                  <a className="dropdown-item" href="#office-management">
                    <i className="fas fa-building me-2"></i>Office Management
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="#education-management">
                    <i className="fas fa-graduation-cap me-2"></i>Education Management
                  </a>
                </li>
              </ul>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#features">Features</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#pricing">Pricing</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#demo">Live Demo</a>
            </li>
            <li className="nav-item">
              <a className="btn btn-primary ms-2" href="#trial">Start Free Trial</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
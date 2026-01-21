import React from 'react';

const Footer = () => {
  return (
    <footer className="footer bg-dark text-white py-5">
      <div className="container">
        <div className="row">
          <div className="col-lg-4 mb-4">
            <h5 className="fw-bold mb-3">
              <img 
                src="https://via.placeholder.com/30x30/ffffff/000000?text=V4" 
                alt="V4Sure" 
                className="me-2"
                style={{ borderRadius: '6px' }}
              />
              
            </h5>
            <p className="text-light">
              Complete Office and Education Management Solutions by V4Sure IT Solutions.
            </p>
            <div className="social-links">
              <a href="#" className="text-white me-3">
                <i className="fab fa-facebook fa-lg"></i>
              </a>
              <a href="#" className="text-white me-3">
                <i className="fab fa-twitter fa-lg"></i>
              </a>
              <a href="#" className="text-white me-3">
                <i className="fab fa-linkedin fa-lg"></i>
              </a>
              <a href="#" className="text-white">
                <i className="fab fa-youtube fa-lg"></i>
              </a>
            </div>
          </div>
          
          <div className="col-lg-2 col-md-6 mb-4">
            <h6 className="fw-bold">Office ERP</h6>
            <ul className="list-unstyled">
              <li><a href="#office-management" className="text-light text-decoration-none">HR Management</a></li>
              <li><a href="#office-features" className="text-light text-decoration-none">Accounting</a></li>
              <li><a href="#office-features" className="text-light text-decoration-none">Inventory</a></li>
              <li><a href="#office-features" className="text-light text-decoration-none">Projects</a></li>
            </ul>
          </div>
          
          <div className="col-lg-2 col-md-6 mb-4">
            <h6 className="fw-bold">Education ERP</h6>
            <ul className="list-unstyled">
              <li><a href="#education-management" className="text-light text-decoration-none">Student Management</a></li>
              <li><a href="#education-features" className="text-light text-decoration-none">Academics</a></li>
              <li><a href="#education-features" className="text-light text-decoration-none">Fee System</a></li>
              <li><a href="#education-features" className="text-light text-decoration-none">Library</a></li>
            </ul>
          </div>
          
          <div className="col-lg-4 mb-4">
            <h6 className="fw-bold">Contact V4Sure IT Solutions</h6>
            <ul className="list-unstyled text-light">
              <li className="mb-2">
                <i className="fas fa-envelope me-2"></i>sales@v4sureitsolutions.com
              </li>
              <li className="mb-2">
                <i className="fas fa-phone me-2"></i>+91 9360458852
              </li>
              <li className="mb-2">
                <i className="fas fa-map-marker-alt me-2"></i>V4Sure IT Solutions
              </li>
              <li>Chennai, Tamilnadu</li>
            </ul>
          </div>
        </div>
        
        <hr className="bg-secondary" />
        <div className="row">
          <div className="col-md-6">
            <p className="mb-0">&copy; 2025 V4Sure IT Solutions. All rights reserved.</p>
          </div>
          <div className="col-md-6 text-md-end">
            <a href="#" className="text-light text-decoration-none me-3">Privacy Policy</a>
            <a href="#" className="text-light text-decoration-none me-3">Terms of Service</a>
            <a href="#" className="text-light text-decoration-none">Support</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
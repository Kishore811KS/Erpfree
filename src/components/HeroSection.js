import React from 'react';

const HeroSection = () => {
  return (
    <section className="hero-section py-5 mt-5">
      <div className="container py-5">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <span className="badge bg-light text-primary mb-3">
              Dual-Purpose ERP Solution
            </span>
            <h1 className="display-4 fw-bold mb-4">
              One Platform for Office & Education Management
            </h1>
            <p className="lead mb-4">
              Comprehensive ERP suite by <strong>V4Sure IT Solutions</strong> designed for modern offices and educational institutions.
            </p>
            
            <div className="solution-badges mb-4">
              <span className="badge bg-office me-2">
                <i className="fas fa-building me-1"></i>Office Management
              </span>
              <span className="badge bg-education">
                <i className="fas fa-graduation-cap me-1"></i>Education Management
              </span>
            </div>

            <div className="d-flex gap-3 flex-wrap">
              <a href="#trial" className="btn btn-primary btn-lg fw-bold">
                Start 7-Day Free Trial
              </a>
              <a href="#demo" className="btn btn-outline-light btn-lg">
                View Live Demo
              </a>
            </div>
            
            <div className="mt-4">
              <p className="mb-2">
                <i className="fas fa-sync-alt me-2"></i>Automated Workflows
              </p>
              <p className="mb-2">
                <i className="fas fa-chart-line me-2"></i>Real-time Analytics
              </p>
              <p>
                <i className="fas fa-mobile-alt me-2"></i>Mobile App Included
              </p>
            </div>
          </div>
          <div className="col-lg-6 text-center">
            <div className="dashboard-preview position-relative">
              {/* Office Dashboard with Image */}
              <div className="office-dashboard bg-white rounded-3 p-4 shadow-lg mb-3 position-relative overflow-hidden">
                <div className="row align-items-center">
                  <div className="col-4">
                    <img 
                      src="/image/office.jpeg" 
                      alt="Office Management Dashboard" 
                      className="img-fluid rounded"
                      style={{maxHeight: '120px', objectFit: 'cover'}}
                    />
                  </div>
                  <div className="col-8">
                    <h6 className="fw-bold text-dark">Office Management Dashboard</h6>
                    <small className="text-muted">HR, Finance, Projects, Inventory</small>
                  </div>
                </div>
              </div>
              
              {/* Education Dashboard with Image */}
              <div className="education-dashboard bg-white rounded-3 p-4 shadow-lg position-relative overflow-hidden">
                <div className="row align-items-center">
                  <div className="col-4">
                    <img 
                      src="/image/education.jpeg" 
                      alt="Education Management Dashboard" 
                      className="img-fluid rounded"
                      style={{maxHeight: '120px', objectFit: 'cover'}}
                    />
                  </div>
                  <div className="col-8">
                    <h6 className="fw-bold text-dark">Education Management Dashboard</h6>
                    <small className="text-muted">Students, Academics, Fees, Library</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
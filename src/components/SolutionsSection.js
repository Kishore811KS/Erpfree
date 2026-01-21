import React from 'react';

const SolutionsSection = () => {
  return (
    <section className="solutions-section py-5 bg-light">
      <div className="container">
        {/* Office Management */}
        <div id="office-management" className="row align-items-center mb-5">
          <div className="col-lg-6">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body p-4">
                <span className="badge bg-office mb-3">Office Management</span>
                <h3 className="fw-bold mb-4">Complete Office Automation Suite</h3>
                <div className="row">
                  <div className="col-md-6">
                    <div className="feature-item mb-3">
                      <i className="fas fa-users-cog text-primary me-2"></i>
                      <strong>HR & Attendance</strong>
                    </div>
                    <div className="feature-item mb-3">
                      <i className="fas fa-file-invoice-dollar text-success me-2"></i>
                      <strong>Finance & Accounting</strong>
                    </div>
                    <div className="feature-item mb-3">
                      <i className="fas fa-tasks text-info me-2"></i>
                      <strong>Project Management</strong>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="feature-item mb-3">
                      <i className="fas fa-boxes text-warning me-2"></i>
                      <strong>Inventory Control</strong>
                    </div>
                    <div className="feature-item mb-3">
                      <i className="fas fa-chart-bar text-danger me-2"></i>
                      <strong>Analytics & Reports</strong>
                    </div>
                    <div className="feature-item mb-3">
                      <i className="fas fa-calendar-check text-secondary me-2"></i>
                      <strong>Leave Management</strong>
                    </div>
                  </div>
                </div>
                <a href="#office-features" className="btn btn-outline-primary mt-3">
                  Explore Office Features
                </a>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="office-features-visual text-center">
              <i className="fas fa-building fa-8x text-primary opacity-25"></i>
              <div className="feature-floating">
                <span className="badge bg-primary">HR Management</span>
                <span className="badge bg-success">Payroll</span>
                <span className="badge bg-info">Projects</span>
                <span className="badge bg-warning">Inventory</span>
              </div>
            </div>
          </div>
        </div>

        {/* Education Management */}
        <div id="education-management" className="row align-items-center">
          <div className="col-lg-6 order-lg-2">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body p-4">
                <span className="badge bg-education mb-3">Education Management</span>
                <h3 className="fw-bold mb-4">Comprehensive School & College ERP</h3>
                <div className="row">
                  <div className="col-md-6">
                    <div className="feature-item mb-3">
                      <i className="fas fa-user-graduate text-warning me-2"></i>
                      <strong>Student Management</strong>
                    </div>
                    <div className="feature-item mb-3">
                      <i className="fas fa-chalkboard-teacher text-info me-2"></i>
                      <strong>Academic Planning</strong>
                    </div>
                    <div className="feature-item mb-3">
                      <i className="fas fa-money-bill-wave text-success me-2"></i>
                      <strong>Fee Management</strong>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="feature-item mb-3">
                      <i className="fas fa-book text-primary me-2"></i>
                      <strong>Library Management</strong>
                    </div>
                    <div className="feature-item mb-3">
                      <i className="fas fa-bus text-danger me-2"></i>
                      <strong>Transport Management</strong>
                    </div>
                    <div className="feature-item mb-3">
                      <i className="fas fa-id-card text-secondary me-2"></i>
                      <strong>ID Card Generation</strong>
                    </div>
                  </div>
                </div>
                <a href="#education-features" className="btn btn-outline-warning mt-3">
                  Explore Education Features
                </a>
              </div>
            </div>
          </div>
          <div className="col-lg-6 order-lg-1">
            <div className="education-features-visual text-center">
              <i className="fas fa-graduation-cap fa-8x text-warning opacity-25"></i>
              <div className="feature-floating">
                <span className="badge bg-warning">Student Info</span>
                <span className="badge bg-info">Timetable</span>
                <span className="badge bg-success">Examinations</span>
                <span className="badge bg-primary">Library</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolutionsSection;
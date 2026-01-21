import React from 'react';

const FeaturesSection = () => {
  const officeFeatures = [
    {
      icon: 'fas fa-users-cog',
      title: 'HR Management',
      description: 'Employee records, attendance tracking, leave management, and performance reviews.',
      features: ['Employee Self-Service', 'Shift Management', 'Appraisal System'],
      color: 'primary'
    },
    {
      icon: 'fas fa-file-invoice-dollar',
      title: 'Finance & Accounting',
      description: 'Complete accounting suite with invoicing, expense tracking, and financial reporting.',
      features: ['GST Compliance', 'Payroll Processing', 'Tax Management'],
      color: 'success'
    },
    {
      icon: 'fas fa-tasks',
      title: 'Project Management',
      description: 'Plan, track, and deliver projects with task assignments and progress monitoring.',
      features: ['Gantt Charts', 'Time Tracking', 'Resource Allocation'],
      color: 'info'
    }
  ];

  const educationFeatures = [
    {
      icon: 'fas fa-user-graduate',
      title: 'Student Lifecycle',
      description: 'Complete student management from admission to graduation and alumni tracking.',
      features: ['Admission Process', 'Student Records', 'Alumni Management'],
      color: 'warning'
    },
    {
      icon: 'fas fa-chalkboard-teacher',
      title: 'Academic Management',
      description: 'Timetable management, course planning, and academic calendar with notifications.',
      features: ['Timetable Generator', 'Course Planning', 'Attendance Tracking'],
      color: 'danger'
    },
    {
      icon: 'fas fa-money-bill-wave',
      title: 'Fee Management',
      description: 'Automated fee collection, receipt generation, and outstanding payment tracking.',
      features: ['Online Payments', 'Fee Receipts', 'Due Date Reminders'],
      color: 'success'
    }
  ];

  return (
    <section id="features" className="features-section py-5">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="display-5 fw-bold">Comprehensive Feature Suite</h2>
          <p className="lead">Powerful tools for both office and education management</p>
        </div>

        {/* Office Features */}
        <div id="office-features" className="mb-5">
          <h3 className="text-center mb-4">
            <i className="fas fa-building me-2"></i>Office Management Features
          </h3>
          <div className="row g-4">
            {officeFeatures.map((feature, index) => (
              <div key={index} className="col-md-6 col-lg-4">
                <div className="card h-100 border-0 shadow-sm feature-card">
                  <div className="card-body p-4">
                    <div className={`feature-icon bg-${feature.color} rounded-circle mb-3`}>
                      <i className={`${feature.icon} fa-2x text-white`}></i>
                    </div>
                    <h5 className="card-title">{feature.title}</h5>
                    <p className="card-text">{feature.description}</p>
                    <small className="text-muted">
                      {feature.features.map((item, idx) => (
                        <span key={idx}>✓ {item} {idx < feature.features.length - 1 ? ' • ' : ''}</span>
                      ))}
                    </small>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education Features */}
        <div id="education-features">
          <h3 className="text-center mb-4">
            <i className="fas fa-graduation-cap me-2"></i>Education Management Features
          </h3>
          <div className="row g-4">
            {educationFeatures.map((feature, index) => (
              <div key={index} className="col-md-6 col-lg-4">
                <div className="card h-100 border-0 shadow-sm feature-card">
                  <div className="card-body p-4">
                    <div className={`feature-icon bg-${feature.color} rounded-circle mb-3`}>
                      <i className={`${feature.icon} fa-2x text-white`}></i>
                    </div>
                    <h5 className="card-title">{feature.title}</h5>
                    <p className="card-text">{feature.description}</p>
                    <small className="text-muted">
                      {feature.features.map((item, idx) => (
                        <span key={idx}>✓ {item} {idx < feature.features.length - 1 ? ' • ' : ''}</span>
                      ))}
                    </small>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
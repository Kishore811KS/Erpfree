import React, { useState } from 'react';

const LiveDemo = () => {
  const [contactData, setContactData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    demoType: '',
    message: ''
  });
  const [activeTab, setActiveTab] = useState('demo');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleContactChange = (e) => {
    setContactData({
      ...contactData,
      [e.target.name]: e.target.value
    });
  };

  // Save to backend database
  const saveToBackend = async (formData) => {
    try {
      const response = await fetch('http://localhost:5000/api/trials', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          epType: 'demo',
          fullName: formData.name,
          email: formData.email,
          organization: formData.company,
          phone: formData.phone,
          plan: formData.demoType,
          message: formData.message
        })
      });

      const result = await response.json();
      return result.success;
    } catch (error) {
      console.error('Error saving to backend:', error);
      return false;
    }
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // First save to backend
      const backendSuccess = await saveToBackend(contactData);
      
      if (!backendSuccess) {
        console.warn('Failed to save to backend, but continuing with contact methods...');
      }

      // Create WhatsApp message
      const whatsappMessage = `Hello V4SureERP Team!%0A%0A*New Demo Request*%0A%0A*Name:* ${contactData.name}%0A*Email:* ${contactData.email}%0A*Phone:* ${contactData.phone}%0A*Company:* ${contactData.company}%0A*Demo Type:* ${contactData.demoType}%0A*Message:* ${contactData.message}%0A%0APlease contact me for the live demo and share login credentials.`;
      
      // Create email body
      const emailSubject = `V4SureERP Demo Request - ${contactData.name}`;
      const emailBody = `Name: ${contactData.name}%0D%0AEmail: ${contactData.email}%0D%0APhone: ${contactData.phone}%0D%0ACompany: ${contactData.company}%0D%0ADemo Type: ${contactData.demoType}%0D%0AMessage: ${contactData.message}%0D%0A%0D%0APlease share demo login credentials.`;
      
      // Open WhatsApp
      window.open(`https://wa.me/919360458852?text=${whatsappMessage}`, '_blank');
      
      // Open email client
      window.open(`mailto:sales@v4sureitsolutions.com?subject=${emailSubject}&body=${emailBody}`);
      
      alert('Thank you for your interest! We have opened WhatsApp and Email for you to contact our team. Your request has been saved and we will contact you shortly with login credentials.');
      
      // Reset form
      setContactData({
        name: '',
        email: '',
        phone: '',
        company: '',
        demoType: '',
        message: ''
      });
      
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Error submitting form. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const openWhatsAppDirect = () => {
    const message = "Hello V4SureERP Team! I'm interested in your ERP demo. Please share the login credentials and schedule a demo.";
    window.open(`https://wa.me/919360458852?text=${encodeURIComponent(message)}`, '_blank');
  };

  const openEmailDirect = () => {
    window.open('mailto:sales@v4sureitsolutions.com?subject=V4SureERP Demo Request - Please Share Login Credentials', '_blank');
  };

  const callDirect = () => {
    window.open('tel:+919360458852');
  };

  // Demo projects with actual links
  const demoProjects = [
    {
      system: 'Office Management ERP',
      description: 'Complete office automation with HR, Finance, Inventory & Projects',
      icon: 'fas fa-building',
      color: 'primary',
      liveUrl: 'https://easyapp.v4sureitsolutions.com',
      features: ['HR Management', 'Payroll System', 'Inventory Control', 'Project Management', 'Accounting']
    },
    {
      system: 'Education Management ERP',
      description: 'Comprehensive education management for schools and colleges',
      icon: 'fas fa-graduation-cap',
      color: 'warning',
      liveUrl: 'https://education.v4sureerp.com',
      features: ['Student Management', 'Academic Planning', 'Fee Management', 'Library System', 'Examinations']
    },
    {
      system: 'Complete Business Suite',
      description: 'Integrated Office + Education management with advanced features',
      icon: 'fas fa-star',
      color: 'success',
      liveUrl: 'https://business.v4sureerp.com',
      features: ['Both Office & Education', 'Advanced Analytics', 'Mobile App', 'API Access', 'Custom Modules']
    }
  ];

  const openProjectDemo = (url) => {
    window.open(url, '_blank');
  };

  return (
    <section id="demo" className="demo-section py-5 bg-light">
      <div className="container">
        <div className="text-center mb-5">
          <span className="badge bg-primary mb-3">Live Experience</span>
          <h2 className="display-5 fw-bold">Explore V4SureERP Live Demo</h2>
          <p className="lead">Click to open live demo projects or contact our team for exclusive access</p>
        </div>

        <div className="row">
          <div className="col-lg-10 mx-auto">
            {/* Demo Tabs */}
            <div className="card shadow-lg border-0">
              <div className="card-header bg-white border-0 pt-4">
                <ul className="nav nav-pills nav-justified mb-3" role="tablist">
                  <li className="nav-item">
                    <button
                      className={`nav-link ${activeTab === 'demo' ? 'active' : ''}`}
                      onClick={() => setActiveTab('demo')}
                    >
                      <i className="fas fa-rocket me-2"></i>
                      Live Demo Projects
                    </button>
                  </li>
                  <li className="nav-item">
                    <button
                      className={`nav-link ${activeTab === 'contact' ? 'active' : ''}`}
                      onClick={() => setActiveTab('contact')}
                    >
                      <i className="fas fa-key me-2"></i>
                      Get Login Access
                    </button>
                  </li>
                </ul>
              </div>

              <div className="card-body p-4">
                {/* Live Demo Projects Tab */}
                {activeTab === 'demo' && (
                  <div className="tab-content">
                    <div className="text-center mb-5">
                      <i className="fas fa-play-circle fa-4x text-primary mb-3"></i>
                      <h4>Click to Open Live Demo Projects</h4>
                      <p className="text-muted">Open any demo project in a new tab. Contact us for login credentials.</p>
                    </div>

                    <div className="row g-4">
                      {demoProjects.map((project, index) => (
                        <div key={index} className="col-md-4">
                          <div className="demo-card text-center p-4 border rounded-3 h-100">
                            <div className="demo-icon mb-3">
                              <i className={`${project.icon} fa-3x text-${project.color}`}></i>
                            </div>
                            <h6 className="fw-bold mb-3">{project.system}</h6>
                            <p className="text-muted small mb-3">{project.description}</p>
                            
                            <div className="features-list mb-4">
                              {project.features.map((feature, idx) => (
                                <small key={idx} className="d-block text-muted mb-1">
                                  <i className="fas fa-check-circle text-success me-1"></i>
                                  {feature}
                                </small>
                              ))}
                            </div>
                            
                            <div className="demo-actions">
                              <button
                                className="btn btn-primary w-100 mb-2"
                                onClick={() => openProjectDemo(project.liveUrl)}
                              >
                                <i className="fas fa-external-link-alt me-2"></i>
                                Open Live Demo
                              </button>
                              <small className="text-muted d-block">
                                Will open in new tab
                              </small>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="alert alert-info mt-4">
                      <div className="d-flex align-items-center">
                        <i className="fas fa-info-circle fa-2x me-3"></i>
                        <div>
                          <strong>How to Access:</strong> Click "Open Live Demo" to view the project interface. 
                          Then contact us via WhatsApp, Email, or Phone to get your exclusive login credentials 
                          for full access to all features.
                        </div>
                      </div>
                    </div>

                    {/* Quick Access Section */}
                    <div className="quick-access mt-5">
                      <div className="text-center mb-4">
                        <h5 className="fw-bold">Quick Project Links</h5>
                        <p className="text-muted">One-click access to all demo projects</p>
                      </div>
                      <div className="row g-3 justify-content-center">
                        {demoProjects.map((project, index) => (
                          <div key={index} className="col-md-4">
                            <div className="quick-link-card text-center p-3 border rounded-3">
                              <i className={`${project.icon} fa-2x text-${project.color} mb-2`}></i>
                              <h6 className="fw-bold">{project.system}</h6>
                              <button
                                className="btn btn-outline-primary btn-sm w-100"
                                onClick={() => openProjectDemo(project.liveUrl)}
                              >
                                <i className="fas fa-play me-1"></i>
                                Launch Demo
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Immediate Contact Section */}
                    <div className="immediate-contact mt-5 p-4 bg-light rounded-3">
                      <div className="text-center">
                        <h5 className="fw-bold mb-3">Need Login Credentials?</h5>
                        <p className="text-muted mb-4">Contact us now to get exclusive access to all features</p>
                        
                        <div className="row justify-content-center">
                          <div className="col-lg-8">
                            <div className="d-grid gap-2 d-md-flex justify-content-md-center">
                              <button 
                                className="btn btn-success btn-lg px-4"
                                onClick={openWhatsAppDirect}
                              >
                                <i className="fab fa-whatsapp me-2"></i>
                                WhatsApp for Login
                              </button>
                              <button 
                                className="btn btn-primary btn-lg px-4"
                                onClick={openEmailDirect}
                              >
                                <i className="fas fa-envelope me-2"></i>
                                Email for Access
                              </button>
                              <button 
                                className="btn btn-outline-primary btn-lg px-4"
                                onClick={callDirect}
                              >
                                <i className="fas fa-phone me-2"></i>
                                Call for Demo
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Get Login Access Tab */}
                {activeTab === 'contact' && (
                  <div className="tab-content">
                    <div className="text-center mb-4">
                      <i className="fas fa-key fa-4x text-success mb-3"></i>
                      <h4>Get Exclusive Login Access</h4>
                      <p className="text-muted">Fill this form and we'll send you personalized login credentials</p>
                    </div>

                    <div className="row">
                      <div className="col-lg-6">
                        <div className="contact-form">
                          <h5 className="fw-bold mb-4">Request Login Credentials</h5>
                          <form onSubmit={handleContactSubmit}>
                            <div className="row">
                              <div className="col-md-6 mb-3">
                                <label className="form-label">Full Name *</label>
                                <input
                                  type="text"
                                  className="form-control"
                                  name="name"
                                  value={contactData.name}
                                  onChange={handleContactChange}
                                  required
                                  placeholder="Enter your full name"
                                />
                              </div>

                              <div className="col-md-6 mb-3">
                                <label className="form-label">Work Email *</label>
                                <input
                                  type="email"
                                  className="form-control"
                                  name="email"
                                  value={contactData.email}
                                  onChange={handleContactChange}
                                  required
                                  placeholder="your@company.com"
                                />
                              </div>
                            </div>

                            <div className="row">
                              <div className="col-md-6 mb-3">
                                <label className="form-label">Phone Number *</label>
                                <input
                                  type="tel"
                                  className="form-control"
                                  name="phone"
                                  value={contactData.phone}
                                  onChange={handleContactChange}
                                  required
                                  placeholder="+91 XXXXX XXXXX"
                                />
                              </div>

                              <div className="col-md-6 mb-3">
                                <label className="form-label">Company Name *</label>
                                <input
                                  type="text"
                                  className="form-control"
                                  name="company"
                                  value={contactData.company}
                                  onChange={handleContactChange}
                                  required
                                  placeholder="Your company name"
                                />
                              </div>
                            </div>

                            <div className="mb-4">
                              <label className="form-label">
                                Which demo project do you want to access? *
                              </label>
                              <select 
                                className="form-select"
                                name="demoType"
                                value={contactData.demoType}
                                onChange={handleContactChange}
                                required
                              >
                                <option value="">Select demo project</option>
                                <option value="Office Management ERP">Office Management ERP</option>
                                <option value="Education Management ERP">Education Management ERP</option>
                                <option value="Complete Business Suite">Complete Business Suite</option>
                                <option value="All Projects">All Demo Projects</option>
                              </select>
                            </div>

                            <div className="mb-4">
                              <label className="form-label">Additional Requirements (Optional)</label>
                              <textarea
                                className="form-control"
                                rows="3"
                                name="message"
                                value={contactData.message}
                                onChange={handleContactChange}
                                placeholder="Tell us about your specific needs, timeline, or any custom requirements..."
                              ></textarea>
                            </div>

                            <button 
                              type="submit" 
                              className="btn btn-primary btn-lg w-100"
                              disabled={isSubmitting}
                            >
                              {isSubmitting ? (
                                <>
                                  <i className="fas fa-spinner fa-spin me-2"></i>
                                  Processing...
                                </>
                              ) : (
                                <>
                                  <i className="fas fa-paper-plane me-2"></i>
                                  Request Login Credentials
                                </>
                              )}
                            </button>
                          </form>
                        </div>
                      </div>

                      <div className="col-lg-6">
                        <div className="contact-options">
                          <h5 className="fw-bold mb-4">Quick Access Methods</h5>
                          
                          <div className="d-grid gap-3 mb-4">
                            <button 
                              className="btn btn-success btn-lg"
                              onClick={openWhatsAppDirect}
                            >
                              <i className="fab fa-whatsapp me-2 fa-lg"></i>
                              WhatsApp for Instant Access
                              <small className="d-block mt-1">Get credentials in minutes</small>
                            </button>

                            <button 
                              className="btn btn-primary btn-lg"
                              onClick={openEmailDirect}
                            >
                              <i className="fas fa-envelope me-2 fa-lg"></i>
                              Email for Detailed Demo
                              <small className="d-block mt-1">sales@v4sureitsolutions.com</small>
                            </button>

                            <button 
                              className="btn btn-outline-primary btn-lg"
                              onClick={callDirect}
                            >
                              <i className="fas fa-phone me-2 fa-lg"></i>
                              Call for Immediate Support
                              <small className="d-block mt-1">+91 9360458852</small>
                            </button>
                          </div>

                          <div className="access-benefits p-4 bg-light rounded">
                            <h6 className="fw-bold mb-3">
                              <i className="fas fa-gift me-2 text-primary"></i>
                              What You'll Get:
                            </h6>
                            <div className="row">
                              <div className="col-12">
                                <ul className="list-unstyled">
                                  <li className="mb-2">
                                    <i className="fas fa-check text-success me-2"></i>
                                    Exclusive login credentials
                                  </li>
                                  <li className="mb-2">
                                    <i className="fas fa-check text-success me-2"></i>
                                    Full access to all features
                                  </li>
                                  <li className="mb-2">
                                    <i className="fas fa-check text-success me-2"></i>
                                    Personalized system tour
                                  </li>
                                  <li className="mb-2">
                                    <i className="fas fa-check text-success me-2"></i>
                                    Technical support during demo
                                  </li>
                                  <li className="mb-2">
                                    <i className="fas fa-check text-success me-2"></i>
                                    Customization consultation
                                  </li>
                                </ul>
                              </div>
                            </div>
                          </div>

                          <div className="project-links mt-4">
                            <h6 className="fw-bold mb-3">Quick Project Links:</h6>
                            <div className="d-grid gap-2">
                              {demoProjects.map((project, index) => (
                                <button
                                  key={index}
                                  className="btn btn-outline-secondary btn-sm"
                                  onClick={() => openProjectDemo(project.liveUrl)}
                                >
                                  <i className={`${project.icon} me-2 text-${project.color}`}></i>
                                  Open {project.system}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Project Statistics */}
        <div className="row mt-5">
          <div className="col-12">
            <div className="text-center mb-4">
              <h4 className="fw-bold">Live Demo Projects</h4>
              <p className="text-muted">Click to explore our fully functional demo systems</p>
            </div>
            <div className="row g-4">
              {demoProjects.map((project, index) => (
                <div key={index} className="col-md-4">
                  <div className="project-stats text-center p-4 border rounded-3">
                    <i className={`${project.icon} fa-2x text-${project.color} mb-3`}></i>
                    <h6 className="fw-bold">{project.system}</h6>
                    <button
                      className="btn btn-primary w-100 mt-3"
                      onClick={() => openProjectDemo(project.liveUrl)}
                    >
                      <i className="fas fa-external-link-alt me-2"></i>
                      Open Project
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LiveDemo;
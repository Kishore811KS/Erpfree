import React, { useState } from 'react';

const TrialSection = () => {
  const [formData, setFormData] = useState({
    erpType: 'office',
    fullName: '',
    email: '',
    organization: '',
    phone: '',
    plan: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Create WhatsApp message
    const whatsappMessage = `Hello V4SureERP Team!%0A%0A*New 7-Day Trial Request*%0A%0A*ERP Type:* ${formData.erpType === 'office' ? 'Office Management' : 'Education Management'}%0A*Name:* ${formData.fullName}%0A*Email:* ${formData.email}%0A*Organization:* ${formData.organization}%0A*Phone:* ${formData.phone}%0A*Plan:* ${formData.plan}%0A%0APlease setup my 7-day free trial and contact me for next steps.`;
    
    // Open WhatsApp
    window.open(`https://wa.me/919360458852?text=${whatsappMessage}`, '_blank');
    
    alert('Thank you for your interest! We have opened WhatsApp to connect with our team. We will setup your 7-day free trial and contact you within 24 hours.');
    
    // Reset form
    setFormData({
      erpType: 'office',
      fullName: '',
      email: '',
      organization: '',
      phone: '',
      plan: ''
    });
  };

  // Direct WhatsApp button
  const openWhatsAppDirect = () => {
    const message = "Hello V4SureERP Team! I'm interested in the 7-day free trial. Please contact me to setup my trial account.";
    window.open(`https://wa.me/919360458852?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <section id="trial" className="trial-section py-5 bg-dark text-white">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <h2 className="display-6 fw-bold mb-4">Ready to Transform Your Operations?</h2>
            <p className="lead mb-4">
              Whether you're managing an office or educational institution, V4SureERP has you covered.
            </p>
            
            <div className="row mb-4">
              <div className="col-6">
                <p><i className="fas fa-building text-primary me-2"></i>Office Automation</p>
                <p><i className="fas fa-graduation-cap text-warning me-2"></i>Education Management</p>
              </div>
              <div className="col-6">
                <p><i className="fas fa-mobile-alt text-info me-2"></i>Mobile App Access</p>
                <p><i className="fas fa-headset text-success me-2"></i>Dedicated Support</p>
              </div>
            </div>

            {/* Direct WhatsApp Button */}
            <div className="mb-4">
              <button 
                className="btn btn-success btn-lg w-100"
                onClick={openWhatsAppDirect}
              >
                <i className="fab fa-whatsapp me-2"></i>
                Quick WhatsApp Inquiry
              </button>
              <p className="text-center mt-2 mb-0">
                <small>Get instant response for trial setup</small>
              </p>
            </div>
            
            <div className="trust-signals">
              <small className="text-light">
                <i className="fas fa-shield-alt me-2"></i>Secure Cloud Hosting • 
                <i className="fas fa-sync me-2"></i>Free Data Migration • 
                <i className="fas fa-graduation-cap me-2"></i>Training Included
              </small>
            </div>
          </div>
          
          <div className="col-lg-6">
            <div className="card bg-secondary border-0">
              <div className="card-body p-4">
                <h5 className="card-title text-center mb-4">Start Your 7-Day Free Trial</h5>
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label">I need ERP for:</label>
                    <div className="d-flex gap-2">
                      <div className="form-check flex-fill">
                        <input
                          className="form-check-input"
                          type="radio"
                          name="erpType"
                          id="officeType"
                          value="office"
                          checked={formData.erpType === 'office'}
                          onChange={handleInputChange}
                        />
                        <label className="form-check-label" htmlFor="officeType">
                          <i className="fas fa-building me-1"></i>Office Management
                        </label>
                      </div>
                      <div className="form-check flex-fill">
                        <input
                          className="form-check-input"
                          type="radio"
                          name="erpType"
                          id="educationType"
                          value="education"
                          checked={formData.erpType === 'education'}
                          onChange={handleInputChange}
                        />
                        <label className="form-check-label" htmlFor="educationType">
                          <i className="fas fa-graduation-cap me-1"></i>Education Management
                        </label>
                      </div>
                    </div>
                  </div>
                  
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Full Name</label>
                      <input
                        type="text"
                        className="form-control"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        placeholder="Enter your name"
                        required
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Work Email</label>
                      <input
                        type="email"
                        className="form-control"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="Enter your email"
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="mb-3">
                    <label className="form-label">Organization Name</label>
                    <input
                      type="text"
                      className="form-control"
                      name="organization"
                      value={formData.organization}
                      onChange={handleInputChange}
                      placeholder="Company/School name"
                      required
                    />
                  </div>
                  
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Phone Number</label>
                      <input
                        type="tel"
                        className="form-control"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+91 "
                        required
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Plan Selection</label>
                      <select
                        className="form-select"
                        name="plan"
                        value={formData.plan}
                        onChange={handleInputChange}
                        required
                      >
                        <option value="">Choose plan</option>
                        <option value="office-basic">Office Basic - ₹19,999/month</option>
                        <option value="education-premium">Education Premium - ₹49,999/month</option>
                        <option value="business-suite">Business Suite - ₹99,999/month</option>
                      </select>
                    </div>
                  </div>
                  
                  <button type="submit" className="btn btn-primary w-100 btn-lg">
                    <i className="fab fa-whatsapp me-2"></i>Start Trial via WhatsApp
                  </button>
                  <p className="text-center mt-3 mb-0">
                    <small>No credit card required • Setup in 24 hours</small>
                  </p>
                </form>

                {/* Alternative Contact Methods */}
                <div className="mt-4 pt-3 border-top">
                  <h6 className="text-center mb-3">Other Ways to Contact</h6>
                  <div className="d-grid gap-2">
                    <button 
                      className="btn btn-outline-light btn-sm"
                      onClick={() => window.open('mailto:sales@v4sureitsolutions.com?subject=V4SureERP Trial Request', '_blank')}
                    >
                      <i className="fas fa-envelope me-2"></i>Email Us
                    </button>
                    <button 
                      className="btn btn-outline-light btn-sm"
                      onClick={() => window.open('tel:+919360458852', '_blank')}
                    >
                      <i className="fas fa-phone me-2"></i>Call Us
                    </button>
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

export default TrialSection;
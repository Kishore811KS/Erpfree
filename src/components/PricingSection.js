import React from 'react';

const PricingSection = () => {
  const plans = [
    {
      title: 'Office Basic',
      price: '$249',
      period: 'per month',
      type: 'office',
      badge: 'Small Offices',
      features: [
        { text: 'Up to 10 employees', included: true },
        { text: 'HR Management', included: true },
        { text: 'Basic Accounting', included: true },
        { text: 'Leave Management', included: true },
        { text: 'Project Management', included: false },
        { text: 'Advanced Analytics', included: false }
      ],
      buttonVariant: 'outline-primary'
    },
    {
      title: 'Business Suite',
      price: '$599',
      period: 'per month',
      type: 'both',
      badge: 'Office + Education',
      features: [
        { text: 'Up to 50 users', included: true },
        { text: 'Full Office Features', included: true },
        { text: 'Full Education Features', included: true },
        { text: 'Advanced Analytics', included: true },
        { text: 'API Access', included: true },
        { text: 'Mobile App', included: true }
      ],
      buttonVariant: 'primary',
      featured: true
    },
    {
      title: 'Education Premium',
      price: '$1,199',
      period: 'per month',
      type: 'education',
      badge: 'Schools & Colleges',
      features: [
        { text: 'Up to 1000 students', included: true },
        { text: 'Student Management', included: true },
        { text: 'Academic Planning', included: true },
        { text: 'Fee Management', included: true },
        { text: 'Library System', included: true },
        { text: 'Transport Management', included: false }
      ],
      buttonVariant: 'outline-warning'
    }
  ];

  const getHeaderClass = (type) => {
    switch (type) {
      case 'office': return 'bg-office';
      case 'education': return 'bg-education';
      case 'both': return 'bg-primary';
      default: return 'bg-primary';
    }
  };

  return (
    <section id="pricing" className="pricing-section py-5 bg-light">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="display-5 fw-bold"></h2>
          <p className="lead">Flexible pricing for offices and educational institutions</p>
        </div>

        <div className="row g-4 justify-content-center">
          {plans.map((plan, index) => (
            <div key={index} className="col-lg-4">
              <div className={`card h-100 border-2 pricing-card ${plan.featured ? 'border-primary shadow-lg' : ''}`}>
                {plan.featured && (
                  <span className="badge bg-warning text-dark position-absolute top-0 start-50 translate-middle px-3 py-2">
                    BEST VALUE
                  </span>
                )}
                <div className={`card-header ${getHeaderClass(plan.type)} text-white text-center py-4 position-relative`}>
                  <h5 className="card-title">{plan.title}</h5>
                  <div className="price display-4 fw-bold">
                    {plan.type === 'both' ? <span className="text-white">{plan.price}</span> : plan.price}
                  </div>
                  <small>{plan.period}</small>
                  <div className="mt-3">
                    <span className="badge bg-light text-dark">{plan.badge}</span>
                  </div>
                </div>
                <div className="card-body p-4">
                  <ul className="list-unstyled mb-4">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className={`mb-3 ${!feature.included ? 'text-muted' : ''}`}>
                        <i className={`fas ${feature.included ? 'fa-check text-success' : 'fa-times text-danger'} me-2`}></i>
                        {!feature.included && <del>{feature.text}</del>}
                        {feature.included && feature.text}
                      </li>
                    ))}
                  </ul>
                  <a href="#trial" className={`btn btn-${plan.buttonVariant} w-100`}>
                    Start Free Trial
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
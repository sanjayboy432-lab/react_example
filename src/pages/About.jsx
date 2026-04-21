import React from 'react';
import { ShieldCheck, Gem, CircleDollarSign } from 'lucide-react';
import './About.css';

const AboutSection = () => {
  const features = [
    {
      icon: <ShieldCheck size={32} />,
      title: "150+ Point Inspection",
      description: "Every vehicle is rigorously tested for performance, safety, and reliability before it reaches you."
    },
    {
      icon: <Gem size={32} />,
      title: "Premium Quality",
      description: "We source only low-mileage, well-maintained cars that look and drive like they just left the showroom."
    },
    {
      icon: <CircleDollarSign size={32} />,
      title: "Transparent Pricing",
      description: "No hidden costs. Get comprehensive service logs and the best market value guaranteed."
    }
  ];

  return (
    <section className="about-section py-5" id="about">
      <div className="container py-5">
        <div className="text-center mb-5">
          <span className="text-uppercase tracking-widest gold-text fw-bold small">Our Quality Promise</span>
          <h2 className="display-5 fw-bold mt-2 mb-3 section-title">
            The Mannadiar Gold Standard
          </h2>
          <div className="title-separator mx-auto mb-4"></div>
          <p className="lead text-muted mx-auto custom-max-width">
            We bridge the gap between <span className="text-dark fw-semibold">"pre-owned"</span> and <span className="text-dark fw-semibold">"brand new,"</span> ensuring every vehicle meets our uncompromising quality benchmarks.
          </p>
        </div>

        <div className="row g-4">
          {features.map((feature, index) => (
            <div key={index} className="col-lg-4 col-md-6">
              <div className="feature-card h-100">
                <div className="icon-wrapper mb-4">
                  {feature.icon}
                </div>
                <h3 className="h4 fw-bold mb-3">{feature.title}</h3>
                <p className="text-muted mb-0">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
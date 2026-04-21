import React, { useEffect } from 'react'; // 1. useEffect-ah import panniyaachu
import 'bootstrap/dist/css/bootstrap.min.css';
import bgimage from '../assets/backgroundimage.jpg';
import "./home.css";
import CAR1 from '../assets/CAR1.jpg';
import CAR2 from '../assets/CAR2.jpg';
import CAR3 from '../assets/CAR3.jpg';
import CAR4 from '../assets/CAR4.jpg';

import sales1 from '../assets/sales1.jpg';
import sales2 from '../assets/sales2.jpg';
import salesleader from '../assets/salesleader.jpg';
import sales4 from '../assets/sales4.jpg';
import sales5 from '../assets/sales5.jpg';
import salesmanager from '../assets/salesmanager.jpg';

import logo1 from '../assets/bmwlogo.jpg'
import logo2 from '../assets/aubilogo.jpg'
import logo3 from '../assets/chevoletlogo.jpg'
import logo4 from '../assets/fodelogo.jpg'
import logo5 from '../assets/hundailogo.jpg'
import logo6 from '../assets/jaguarlogo.jpg'
import logo7 from '../assets/jeeplogo.jpg'
import logo8 from '../assets/landroverlogo.jpg'
import logo9 from '../assets/minilogo.jpg'
import logo10 from '../assets/nishanlogo.jpg'
import logo11 from '../assets/skodalogo.jpg'
import logo12 from '../assets/volvologo.jpg'
import logo13 from '../assets/vwlogo.jpg'
import logo14 from '../assets/hondalogo.jpg'
import logo15 from '../assets/toyotologo.jpg'
import logo16 from '../assets/bencelogo.jpg'
import logo17 from '../assets/mahandralogo.jpg'
import logo18 from '../assets/tatalogo.jpg'

import service from '../assets/service.jpg'

import About from '../pages/About'



function Home() {
  const cars = [
    { id: 1, image: CAR1, text: "Sedan" },
    { id: 2, image: CAR2, text: "SUV" },
    { id: 3, image: CAR3, text: "Hatchback" },
    { id: 4, image: CAR4, text: "MUV / MPV" }
  ];


  const sales = [
    { id: 1, image: sales1, text: "Executive" },
    { id: 2, image: sales2, text: "Senior Advisor" },
    { id: 3, image: salesleader, text: "Consultant" },
    { id: 4, image: sales4, text: "Sales Manager" },
    { id: 5, image: sales5, text: "Team Lead" },
    { id: 6, image: salesmanager, text: "Support Staff" }
  ];

  const brands = [
  { name: 'Hyundai', logo:logo1  },
  { name: 'Kia', logo:logo2 },
  { name: 'Toyota', logo:logo3},
  { name: 'Suzuki', logo:logo4},
  { name: 'Volkswagen', logo:logo5},
  { name: 'Honda', logo: logo6 },
  { name: 'Mahindra', logo:logo7},
  { name: 'Tata', logo:logo8},
  { name: 'Tata', logo:logo9},
  { name: 'Tata', logo:logo10},
  { name: 'Tata', logo:logo11},
  { name: 'Tata', logo:logo12},
  { name: 'Tata', logo:logo13},
  { name: 'Tata', logo:logo14},
  { name: 'Tata', logo:logo15},
  { name: 'Tata', logo:logo16},
  { name: 'Tata', logo:logo17},
  { name: 'Tata', logo:logo18},
];

  // 2. Scroll Animation Logic
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-visible');
        }
      });
    }, { threshold: 0.1 }); // 10% theriyumbothe trigger aagum

    const items = document.querySelectorAll('.service-item');
    items.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  return (
    <div>
      {/* SECTION 1: HERO */}
      <div className="bg-image" style={{ backgroundImage: `url(${bgimage})` }}>
        <div className='head'>
          <h2 className='title display-1'>MannadiarCars</h2>
        </div>
      </div>

      <br /> <br />

      {/* SECTION 2: BEST DEALS - REIMAGINED */}
<div className="best-deals-wrapper py-5">
  <div className="container">
    <div className='one text-center mb-5'>
      <h3 className='services-title display-2'>Best <span>Deals</span></h3>
      <p className="lead text-muted mx-auto" style={{ maxWidth: '800px' }}>
        Experience the Mannadiar Gold Standard. We bridge the gap between "pre-owned" and "brand new."
      </p>
    </div>

    <div className="row g-4 justify-content-center">
      {/* Card 1 */}
      <div className="col-lg-4 col-md-6">
        <div className="deal-card text-center p-4">
          <div className="icon-box mb-3">🛡️</div>
          <h4>150+ Point Inspection</h4>
          <p>Every vehicle is rigorously tested for performance, safety, and reliability before it reaches you.</p>
        </div>
      </div>

      {/* Card 2 */}
      <div className="col-lg-4 col-md-6">
        <div className="deal-card text-center p-4 highlighted">
          <div className="icon-box mb-3">💎</div>
          <h4>Premium Quality</h4>
          <p>We source only low-mileage, well-maintained cars that look and drive like they just left the showroom.</p>
        </div>
      </div>

      {/* Card 3 */}
      <div className="col-lg-4 col-md-6">
        <div className="deal-card text-center p-4">
          <div className="icon-box mb-3">🤝</div>
          <h4>Transparent Pricing</h4>
          <p>No hidden costs. Get comprehensive service logs and the best market value guaranteed.</p>
        </div>
      </div>
    </div>
  </div>
</div>
      
      <br /><br />

 {/* SECTION 3: CATEGORY SELECTION - PREMIUM OVERLAY VERSION */}
<div className="container py-5">
  <h1 className='services-title display-1 text-center mb-5'>Choose <span>Category</span></h1>
  
  <div className="row g-4">
    {cars.map((car) => (
      <div className="col-md-6 col-lg-3" key={car.id}>
        <div className="category-card-premium">
          <div className="image-wrapper">
            <img 
              src={car.image} 
              className="category-img" 
              alt={car.text} 
            />
            <div className="category-overlay">
              <h5 className="category-name">{car.text}</h5>
              <div className="category-line"></div>
            </div>
          </div>
        </div>
      </div>
    ))}
  </div>
</div>

      <br />
                                                       
      {/* SECTION 4: OUR SERVICES */}
      <section id="service-section">
      <div className="services-container">
        <h1 className="services-title">Our <span>Services</span></h1>
        <div className="services-content">
          <div className="services-left">
            {/* 3. Class-ah 'service-item' nu mattum vechinga, logic athuku thaan trigger aagum */}
            <div className="service-item">
              <h4>01. Looking to buy a car as Good as New?</h4>
              <p>Explore our certified pre-owned collection. Every car undergoes a 150+ point quality check.</p>
            </div>
            <div className="service-item">
              <h4>02. Are you looking to sell your car?</h4>
              <p>Get the best value for your vehicle. Reach over 3,000+ buyers with our hassle-free process.</p>
            </div>
            <div className="service-item">
              <h4>03. Need Free Car Inspection?</h4>
              <p>Book a free professional inspection today. Our experts will provide a detailed report.</p>
            </div>
          </div>
          <div className="services-right">
            <img src={service} alt="Service Illustration" />
          </div>
        </div>
      </div>
    </section>

{/*SECTION 5: SALES TEAM - PREMIUM OVERLAY VERSION */}
<div className="container py-5">
  <h1 className="services-title text-center mb-5">
    Meet Our <span>Sales Team</span>
  </h1>

  <div className="row g-4 justify-content-center">
    {sales.map((sale) => (
      <div className="col-md-4 col-sm-6" key={sale.id}>
        <div className="sales-card-premium">
          <div className="sales-image-wrapper">
            <img 
              src={sale.image} 
              className="sales-img" 
              alt={sale.text} 
            />
            <div className="sales-overlay">
              <h5 className="sales-name">{sale.text}</h5>
              <div className="sales-line"></div>
            </div>
          </div>
        </div>
      </div>
    ))}
  </div>
</div>

     <br/>
      {/* section 6:Avaliable car brand  */}
    
    <section className="brand-section">
      <h2 className="services-title">Available <span>Car Brands</span></h2>
      <div className="brand-grid">
        {brands.map((brand, index) => (
          <div key={index} className="brand-item">
            <img src={brand.logo} alt={`${brand.name} logo`} />
          </div>
        ))}
      </div>
    </section>
    <About />

    </div>
  );
}

export default Home;

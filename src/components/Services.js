import React from 'react';
import './Services.css';

const Services = () => {
  return (
    <div className="services-page">
      {/* Hero Section */}
      <div className="hero-section">
        <h1>Andhra Spices Vizag</h1>
        <img 
          src="https://paakashala.com/wp-content/uploads/2024/02/hedbtmicon.png" 
          alt="Culture of Care" 
          className="divider-icon"
        />
        <p>Premium Event Services with Authentic Andhra Flavors</p>
      </div>

      {/* Services Section */}
      <div className="services-section">
        <div className="container">
          {/* Event Halls */}
          <div className="service-card">
            <div className="image-carousel">
              <img 
                src="https://assets.simplotel.com/simplotel/image/upload/w_5000,h_3312/x_0,y_250,w_5000,h_2812,r_0,c_crop,q_80,fl_progressive/w_900,f_auto,c_fit/jenneys-residency-coimbatore/fron_t_view_of_a_banquet_hall4_xl5gmo" 
                alt="Andhra Spices Event Hall" 
              />
            </div>
            <h4>Event Halls</h4>
            <p>Spacious and elegant halls perfect for corporate events, family gatherings, and celebrations. Our venues come with complete setup and authentic Andhra decor.</p>
            <div className="features">
              <span>Capacity: 50-500 guests</span>
              <span>Full A/C</span>
              <span>Customizable layouts</span>
            </div>
            <div className="button-group">
              <a href="/contact" className="enquire-button">
                Enquire Now
              </a>
              <a href="/gallery" className="view-button">
                View Gallery
              </a>
            </div>
          </div>

          {/* Party Places */}
          <div className="service-card">
            <div className="image-carousel">
              <img 
                src="https://media.weddingz.in/photologue/images/bluez-terrace-cafe-bluez-terrace-cafe-terrace.jpg" 
                alt="Andhra Spices Party Place" 
              />
            </div>
            <h4>Party Places</h4>
            <p>Vibrant spaces designed for birthdays, anniversaries, and special occasions with our signature Andhra hospitality and customizable food packages.</p>
            <div className="features">
              <span>Private party areas</span>
              <span>Themed decorations</span>
              <span>Entertainment options</span>
            </div>
            <div className="button-group">
              <a href="/contact" className="enquire-button">
                Enquire Now
              </a>
              <a href="/gallery" className="view-button">
                View Gallery
              </a>
            </div>
          </div>

          {/* Wedding Catering */}
          <div className="service-card">
            <div className="image-carousel">
              <img 
                src="https://soulchef.in/Content/images/blog/from-casual-to-grand-soul-chefs-personalized-event-catering-services-3.webp" 
                alt="Andhra Spices Wedding Catering" 
              />
            </div>
            <h4>Wedding Catering</h4>
            <p>Complete wedding catering services featuring traditional Andhra cuisine, presentation, and service that will make your special day unforgettable.</p>
            <div className="features">
              <span>Custom menus</span>
              <span>Traditional thali service</span>
              <span>On-site preparation</span>
            </div>
            <div className="button-group">
              <a href="/contact" className="enquire-button">
                Enquire Now
              </a>
              <a href="/gallery" className="view-button">
                View Gallery
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Catering Services Section */}
      <div className="catering-section">
        <div className="section-header">
          <h2>Our Catering Services</h2>
          <img 
            src="https://paakashala.com/wp-content/uploads/2024/02/hedbtmicon.png" 
            alt="Culture of Care" 
            className="divider-icon"
          />
          <p>Delicious Andhra Cuisine for All Your Special Occasions</p>
        </div>

        <div className="service-details">
          <div className="service-type">
            <h3>Corporate Catering</h3>
            <p>Professional catering services for business meetings, conferences, and corporate events with customizable menus to impress your clients and colleagues.</p>
          </div>
          <div className="service-type">
            <h3>Private Dining</h3>
            <p>Intimate dining experiences for small gatherings with personalized menus and attentive service in our private dining rooms.</p>
          </div>
          <div className="service-type">
            <h3>Outdoor Catering</h3>
            <p>Complete catering solutions for outdoor events, including setup, service, and cleanup with our authentic Andhra flavors.</p>
          </div>
        </div>

        <div className="contact-button-container">
          <a href="/contact" className="contact-button">
            Get a Custom Quote
            <svg aria-hidden="true" className="arrow-icon" viewBox="0 0 256 512" xmlns="http://www.w3.org/2000/svg">
              <path d="M224.3 273l-136 136c-9.4 9.4-24.6 9.4-33.9 0l-22.6-22.6c-9.4-9.4-9.4-24.6 0-33.9l96.4-96.4-96.4-96.4c-9.4-9.4-9.4-24.6 0-33.9L54.3 103c9.4-9.4 24.6-9.4 33.9 0l136 136c9.5 9.4 9.5 24.6.1 34z"></path>
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Services;
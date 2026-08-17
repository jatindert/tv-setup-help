import "../assets/css/Home.css";

function Home() {
  return (
    <main className="home-page">

      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-bg-shape hero-bg-one"></div>
        <div className="hero-bg-shape hero-bg-two"></div>

        <div className="hero-container">
          <div className="hero-content">

            <div className="hero-badge">
              <span className="badge-dot"></span>
              Certified TV Installation Experts
            </div>

            <h1>
              TV Installation & Wall Mounting Services by Certified Experts
            </h1>

            <h2>
              Looking for TV Wall Mounting & Installation Service Experts?
            </h2>

            <h3>
              Get Professional TV Installation Services at the Best Price Near You
            </h3>

            <p>
              Whether you've purchased a brand-new Smart TV or need your existing
              television mounted securely on the wall, <strong>TV Setup. Help</strong> is
              here to help. We connect you with highly skilled and verified TV
              installation professionals who provide fast, reliable, and affordable
              TV setup services.
            </p>

            <p>
              From unboxing your new television to wall mounting and Smart TV
              configuration, our experts ensure everything is installed correctly
              so you can enjoy the perfect entertainment experience without any hassle.
            </p>

            <div className="hero-check-list">
              <div>✔ Same-Day Service Available</div>
              <div>✔ Certified & Verified Technicians</div>
              <div>✔ Affordable & Transparent Pricing</div>
              <div>✔ Safe & Secure Installation</div>
              <div>✔ Service Available Across the USA</div>
            </div>

            <div className="hero-actions">
              <a href="#contact" className="primary-btn">
                Get Started Today
              </a>

              <a href="tel:+10000000000" className="secondary-btn">
                📞 <span>Call Now</span>
              </a>

              <a href="#contact" className="secondary-btn">
                Book Your TV Installation Online
              </a>
            </div>

          </div>

          <div className="hero-visual">
            <div className="hero-tv-card">

              <div className="hero-tv-glow"></div>

              <div className="tv-frame">
                <div className="tv-screen">
                  <div className="screen-content">
                    <span className="screen-play">▶</span>
                    <span>SMART TV</span>
                  </div>
                </div>
              </div>

              <div className="tv-stand"></div>

              <div className="floating-card floating-card-one">
                <span className="floating-icon">✓</span>
                <div>
                  <strong>Certified</strong>
                  <small>Professionals</small>
                </div>
              </div>

              <div className="floating-card floating-card-two">
                <span className="floating-icon">★</span>
                <div>
                  <strong>Same-Day</strong>
                  <small>Service Available</small>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>


      {/* ABOUT US */}
      <section className="content-section about-section" id="about">
        <div className="section-container">

          <div className="section-heading">
            <span className="section-label">About Us</span>
            <h2>About Us</h2>
          </div>

          <div className="about-grid">

            <div className="about-visual">
              <div className="about-card-main">
                <div className="about-icon">📺</div>
                <strong>TV Setup. Help</strong>
                <span>Professional TV Installation</span>
              </div>

              <div className="about-floating-card">
                <strong>100%</strong>
                <span>Customer Satisfaction</span>
              </div>
            </div>

            <div className="about-content">
              <p>
                Welcome to <strong>TV Setup. Help</strong>, your trusted destination
                for professional TV installation and wall mounting services across
                the United States.
              </p>

              <p>
                We specialize in providing reliable installation solutions for
                <strong> OLED, LED, LCD, QLED, and Smart TVs</strong>. Our experienced
                technicians are trained to handle installations of every size and
                brand while ensuring complete customer satisfaction.
              </p>

              <p>
                Whether you need a TV mounted in your living room, bedroom, office,
                or commercial space, our experts deliver clean, secure, and
                professional installations that enhance your viewing experience.
              </p>

              <p>
                At <strong>TV Setup. Help</strong>, we believe quality service should
                be affordable, convenient, and stress-free.
              </p>
            </div>

          </div>
        </div>
      </section>


      {/* WHAT WE DO */}
      <section className="content-section what-we-do-section">
        <div className="section-container">

          <div className="section-heading centered">
            <span className="section-label">What We Do</span>
            <h2>What We Do</h2>
          </div>

          <div className="what-we-do-intro">
            <p>
              We provide the <strong>best services for all OLED, LED, LCD, QLED,
              and Smart TV wall mounting needs</strong> through highly skilled and
              verified TV installation service professionals.
            </p>

            <p>
              Our technicians are equipped with the latest tools and industry
              expertise to install your television safely and efficiently while
              maintaining a clean and organized workspace.
            </p>
          </div>

          <div className="focus-box">
            <h3>We focus on:</h3>

            <div className="focus-grid">
              <div>✓ Professional TV Installation</div>
              <div>✓ Secure Wall Mounting</div>
              <div>✓ Smart TV Configuration</div>
              <div>✓ Cable Management</div>
              <div>✓ Home Entertainment Setup</div>
              <div>✓ Customer Satisfaction</div>
            </div>
          </div>

        </div>
      </section>


      {/* OUR SERVICES */}
      <section className="content-section services-section" id="services">
        <div className="section-container">

          <div className="section-heading centered">
            <span className="section-label">Our Services</span>
            <h2>Our Services</h2>
          </div>

          <div className="services-grid">

            {/* Service 1 */}
            <article className="service-card">
              <div className="service-number">01</div>

              <div className="service-icon">📦</div>

              <h3>TV Unboxing & Setup</h3>

              <p>
                Purchased a new TV? Let our professionals carefully unbox,
                assemble, and install your television. We'll ensure everything is
                connected properly and ready to use before we leave.
              </p>

              <h4>Includes:</h4>

              <ul>
                <li>Safe TV Unboxing</li>
                <li>Stand Installation</li>
                <li>Initial TV Configuration</li>
                <li>Cable Connection</li>
                <li>Device Testing</li>
              </ul>
            </article>


            {/* Service 2 */}
            <article className="service-card featured-service">
              <div className="service-number">02</div>

              <div className="service-icon">🛠️</div>

              <h3>Wall Mounting</h3>

              <p>
                Our experienced technicians provide secure and professional TV
                wall mounting for every room in your home or office.
              </p>

              <h4>Our Wall Mounting Service Includes:</h4>

              <ul>
                <li>Wall Bracket Installation</li>
                <li>TV Mounting</li>
                <li>Stud Detection</li>
                <li>Height Adjustment</li>
                <li>Cable Concealment</li>
                <li>Safety Inspection</li>
              </ul>
            </article>


            {/* Service 3 */}
            <article className="service-card">
              <div className="service-number">03</div>

              <div className="service-icon">📶</div>

              <h3>Wi-Fi & Smart TV Setup</h3>

              <p>
                Enjoy all your favorite streaming services without the technical
                hassle.
              </p>

              <p>
                We configure your Smart TV, connect it to your Wi-Fi network, and
                ensure your streaming apps are ready to use.
              </p>

              <h4>We Help With:</h4>

              <ul>
                <li>Wi-Fi Connection</li>
                <li>Smart TV Setup</li>
                <li>Software Updates</li>
                <li>Streaming App Installation</li>
                <li>Account Login Assistance</li>
                <li>Device Pairing</li>
              </ul>
            </article>

          </div>
        </div>
      </section>


      {/* BRANDS */}
      <section className="content-section brands-section" id="brands">
        <div className="section-container">

          <div className="section-heading centered">
            <span className="section-label">Brands We Cover</span>
            <h2>Brands We Cover</h2>
          </div>

          <p className="brands-intro">
            Our experts can easily diagnose, install, and configure televisions
            from all major brands, including but not limited to:
          </p>

          <div className="brands-grid">
            <div>Samsung</div>
            <div>LG</div>
            <div>Sony</div>
            <div>TCL</div>
            <div>Hisense</div>
            <div>VIZIO</div>
            <div>Roku TV</div>
            <div>Amazon Fire TV</div>
            <div>Insignia</div>
            <div>Philips</div>
            <div>Sharp</div>
            <div>Panasonic</div>
            <div>Toshiba</div>
            <div>Sceptre</div>
            <div>Westinghouse</div>
            <div>Element</div>
            <div>Onn.</div>
            <div>JVC</div>
          </div>

          <p className="brands-ending">
            No matter which television brand you own, our certified technicians
            are ready to help.
          </p>

        </div>
      </section>


      {/* WHY CHOOSE US */}
      <section className="content-section why-section">
        <div className="section-container">

          <div className="section-heading centered">
            <span className="section-label">Why Choose TV Setup. Help?</span>
            <h2>Why Choose TV Setup. Help?</h2>
          </div>

          <div className="why-grid">

            <div className="why-card">
              <span>✓</span>
              <h3>Certified & Verified Professionals</h3>
              <p>
                Every technician is experienced, background-verified, and
                professionally trained.
              </p>
            </div>

            <div className="why-card">
              <span>$</span>
              <h3>Affordable Pricing</h3>
              <p>
                Transparent pricing with no hidden charges.
              </p>
            </div>

            <div className="why-card">
              <span>⚡</span>
              <h3>Same-Day Appointments</h3>
              <p>
                Fast scheduling for urgent installation needs.
              </p>
            </div>

            <div className="why-card">
              <span>🔒</span>
              <h3>Safe & Secure Installation</h3>
              <p>
                Your television is installed using professional tools and
                industry best practices.
              </p>
            </div>

            <div className="why-card">
              <span>📺</span>
              <h3>All TV Brands Supported</h3>
              <p>
                We work with virtually every major television manufacturer.
              </p>
            </div>

            <div className="why-card">
              <span>💬</span>
              <h3>Friendly Customer Support</h3>
              <p>
                Our dedicated support team is available to answer your questions
                and schedule your service.
              </p>
            </div>

            <div className="why-card">
              <span>★</span>
              <h3>100% Customer Satisfaction</h3>
              <p>
                We strive to deliver exceptional service on every installation.
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* WHAT WE OFFER */}
      <section className="content-section offer-section">
        <div className="section-container">

          <div className="section-heading centered">
            <span className="section-label">What We Offer</span>
            <h2>What We Offer</h2>
          </div>

          <p className="offer-intro">
            <strong>TV Setup. Help comes with lots of benefits!</strong>
          </p>

          <div className="offer-grid">
            <div>✓ Professional TV Installation</div>
            <div>✓ Expert Wall Mounting Services</div>
            <div>✓ Smart TV Setup & Configuration</div>
            <div>✓ Wi-Fi & Internet Connectivity</div>
            <div>✓ Streaming Device Setup</div>
            <div>✓ Cable Management</div>
            <div>✓ Home Theater Assistance</div>
            <div>✓ Flexible Appointment Scheduling</div>
            <div>✓ Fast Response Time</div>
            <div>✓ Affordable Pricing</div>
            <div>✓ Certified Technicians</div>
            <div>✓ Reliable Customer Support</div>
          </div>

        </div>
      </section>


      {/* HOW IT WORKS */}
      <section className="content-section process-section">
        <div className="section-container">

          <div className="section-heading centered">
            <span className="section-label">How It Works</span>
            <h2>How It Works</h2>
          </div>

          <div className="process-grid">

            <div className="process-card">
              <span className="process-number">1</span>
              <div className="process-icon">📅</div>
              <h3>Book Your Service</h3>
              <p>
                Schedule your TV installation online or by phone.
              </p>
            </div>

            <div className="process-card">
              <span className="process-number">2</span>
              <div className="process-icon">⏰</div>
              <h3>Choose Your Time</h3>
              <p>
                Select a convenient appointment that fits your schedule.
              </p>
            </div>

            <div className="process-card">
              <span className="process-number">3</span>
              <div className="process-icon">👨‍🔧</div>
              <h3>Expert Technician Visits</h3>
              <p>
                A verified TV installation professional arrives at your location.
              </p>
            </div>

            <div className="process-card">
              <span className="process-number">4</span>
              <div className="process-icon">✓</div>
              <h3>Installation Completed</h3>
              <p>
                Your TV is professionally installed, configured, tested, and
                ready to enjoy.
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* REVIEWS */}
      <section className="content-section reviews-section" id="reviews">
        <div className="section-container">

          <div className="section-heading centered">
            <span className="section-label">Our Client Reviews</span>
            <h2>Our Client Reviews</h2>
          </div>

          <div className="reviews-grid">

            <article className="review-card">
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <h3>Sarah M.</h3>
              <p>
                "The technician arrived on time and mounted my 75-inch TV
                perfectly. Excellent service and very professional."
              </p>
            </article>

            <article className="review-card">
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <h3>James R.</h3>
              <p>
                "Great experience from start to finish. Fast installation,
                clean work, and fair pricing. Highly recommended!"
              </p>
            </article>

            <article className="review-card">
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <h3>Emily T.</h3>
              <p>
                "They helped set up my Smart TV, connected Wi-Fi, installed
                streaming apps, and explained everything clearly."
              </p>
            </article>

            <article className="review-card">
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <h3>Michael D.</h3>
              <p>
                "Outstanding customer service. Booking was simple, and the
                installation was completed the same day."
              </p>
            </article>

          </div>

        </div>
      </section>


      {/* FAQ */}
      <section className="content-section faq-section" id="faq">
        <div className="section-container">

          <div className="section-heading centered">
            <span className="section-label">Frequently Asked Questions</span>
            <h2>Frequently Asked Questions</h2>
          </div>

          <div className="faq-list">

            <details className="faq-item">
              <summary>
                <span>Do you install all TV brands?</span>
                <b>+</b>
              </summary>

              <p>
                Yes. We install and configure all major TV brands, including
                Samsung, LG, Sony, TCL, Hisense, VIZIO, Roku TV, Fire TV,
                Philips, Toshiba, and many more.
              </p>
            </details>

            <details className="faq-item">
              <summary>
                <span>Do you provide wall mounting brackets?</span>
                <b>+</b>
              </summary>

              <p>
                Yes. We can install your existing wall mount or provide a
                compatible TV mounting bracket if needed.
              </p>
            </details>

            <details className="faq-item">
              <summary>
                <span>Can you set up streaming services?</span>
                <b>+</b>
              </summary>

              <p>
                Absolutely. We help configure Smart TVs, connect to Wi-Fi,
                install streaming apps, and assist with account setup.
              </p>
            </details>

            <details className="faq-item">
              <summary>
                <span>How long does TV installation take?</span>
                <b>+</b>
              </summary>

              <p>
                Most installations are completed within <strong>30–90 minutes</strong>,
                depending on the TV size and installation requirements.
              </p>
            </details>

            <details className="faq-item">
              <summary>
                <span>Do you offer same-day service?</span>
                <b>+</b>
              </summary>

              <p>
                Yes, same-day appointments are available in many locations,
                subject to technician availability.
              </p>
            </details>

          </div>

        </div>
      </section>


      {/* FINAL CTA */}
      <section className="final-cta-section" id="contact">
        <div className="final-cta-glow"></div>

        <div className="section-container">

          <div className="final-cta-content">

            <span className="section-label">Ready to Install Your TV?</span>

            <h2>Ready to Install Your TV?</h2>

            <p>
              Whether you need <strong>TV Unboxing & Setup</strong>,
              <strong> Professional Wall Mounting</strong>, or
              <strong> Wi-Fi & Smart TV Configuration</strong>,
              <strong> TV Setup. Help</strong> is your trusted partner for fast,
              reliable, and affordable TV installation services across the USA.
            </p>

            <a href="#contact" className="final-cta-button">
              Book Your TV Installation Today and Enjoy a Hassle-Free Setup Experience!
            </a>

          </div>

        </div>
      </section>

    </main>
  );
}

export default Home;
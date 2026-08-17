import "../assets/css/About.css";

function About() {
  return (
    <div className="about-page">

      {/* HERO */}
      <section className="about-hero">
        <div className="about-hero-glow"></div>

        <div className="about-hero-content">

          <div className="about-eyebrow">
            <span className="eyebrow-dot"></span>
            About TV Setup. Help
          </div>

          <h1>
            Your Trusted TV Installation & Wall Mounting Experts
          </h1>

          <p>
            Welcome to <strong>TV Setup. Help</strong>, your trusted partner
            for professional TV installation, wall mounting, and Smart TV
            setup services across the United States. We are committed to
            delivering reliable, affordable, and high-quality TV installation
            solutions that make setting up your entertainment system simple
            and stress-free.
          </p>

        </div>
      </section>


      {/* ABOUT */}
      <section className="about-section">
        <div className="about-container">

          <div className="section-heading">
            <span className="section-kicker">ABOUT US</span>
            <h2>About TV Setup. Help</h2>
            <div className="heading-line"></div>
          </div>

          <div className="about-intro">

            <div className="about-intro-icon">
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="M4 5.5C4 4.67 4.67 4 5.5 4H18.5C19.33 4 20 4.67 20 5.5V16.5C20 17.33 19.33 18 18.5 18H5.5C4.67 18 4 17.33 4 16.5V5.5Z"
                  stroke="currentColor"
                  strokeWidth="1.7"
                />
                <path
                  d="M8 21H16"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
                <path
                  d="M12 18V21"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <div>
              <p>
                Whether you've purchased a brand-new OLED, LED, LCD, QLED,
                or Smart TV, our certified technicians have the expertise to
                install, configure, and optimize your television for the best
                viewing experience.
              </p>

              <p>
                From unboxing your TV to securely mounting it on the wall and
                connecting it to your Wi-Fi network, we handle every detail
                with precision and care.
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* WHO WE ARE */}
      <section className="about-section about-light">
        <div className="about-container">

          <div className="content-card">

            <div className="content-icon">
              <span>01</span>
            </div>

            <div>
              <h2>Who We Are</h2>

              <p>
                At <strong>TV Setup. Help</strong>, we believe that every
                customer deserves professional service, transparent pricing,
                and a hassle-free installation experience. Our network of
                skilled and verified technicians is dedicated to providing
                safe, efficient, and dependable TV setup services for homes,
                apartments, offices, and commercial spaces.
              </p>

              <p>
                We understand that every installation is unique, which is why
                we tailor our services to meet your specific needs while
                ensuring your television is installed securely and performs
                at its best.
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* MISSION */}
      <section className="about-section">
        <div className="about-container">

          <div className="content-card mission-card">

            <div className="content-icon">
              <span>02</span>
            </div>

            <div>
              <h2>Our Mission</h2>

              <p>
                Our mission is to make TV installation simple, safe, and
                affordable for every customer. We strive to provide
                exceptional service through experienced professionals,
                advanced installation techniques, and outstanding customer
                support.
              </p>

              <p>
                We aim to become the preferred destination for TV installation
                and wall mounting services by consistently delivering quality
                workmanship and complete customer satisfaction.
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* WHAT WE DO */}
      <section className="about-section about-light">
        <div className="about-container">

          <div className="section-heading">
            <span className="section-kicker">OUR EXPERTISE</span>
            <h2>What We Do</h2>
            <div className="heading-line"></div>
          </div>

          <p className="section-description">
            We provide professional installation services for all types of
            televisions, including:
          </p>

          <div className="service-grid">

            {[
              "OLED TV Installation",
              "LED TV Installation",
              "LCD TV Installation",
              "QLED TV Installation",
              "Smart TV Setup",
              "TV Wall Mounting",
              "TV Unboxing & Assembly",
              "Wi-Fi & Internet Setup",
              "Streaming Device Installation",
              "Cable Management",
              "Home Theater Setup",
            ].map((item, index) => (
              <div className="service-item" key={index}>
                <span className="service-check">✓</span>
                <span>{item}</span>
              </div>
            ))}

          </div>

          <p className="section-bottom-text">
            Our experienced technicians ensure that every installation is
            completed safely, efficiently, and according to industry standards.
          </p>

        </div>
      </section>


      {/* WHY CHOOSE */}
      <section className="about-section">
        <div className="about-container">

          <div className="section-heading">
            <span className="section-kicker">WHY US</span>
            <h2>Why Choose TV Setup. Help?</h2>
            <div className="heading-line"></div>
          </div>

          <div className="why-grid">

            <div className="why-card">
              <div className="why-number">01</div>
              <h3>Certified & Verified Technicians</h3>
              <p>
                Our professionals are experienced, trained, and verified to
                provide safe and reliable TV installation services.
              </p>
            </div>

            <div className="why-card">
              <div className="why-number">02</div>
              <h3>Affordable Pricing</h3>
              <p>
                We offer competitive pricing with no hidden fees, ensuring
                excellent value for every customer.
              </p>
            </div>

            <div className="why-card">
              <div className="why-number">03</div>
              <h3>Fast & Reliable Service</h3>
              <p>
                We provide prompt scheduling and same-day service availability
                in many locations.
              </p>
            </div>

            <div className="why-card">
              <div className="why-number">04</div>
              <h3>Professional Installation</h3>
              <p>
                Every installation is completed using professional tools and
                best practices to ensure long-lasting results.
              </p>
            </div>

            <div className="why-card">
              <div className="why-number">05</div>
              <h3>Support for All Major TV Brands</h3>
              <p>
                We install and configure televisions from leading
                manufacturers, including Samsung, LG, Sony, TCL, Hisense,
                VIZIO, Philips, Toshiba, Roku TV, Amazon Fire TV, and many more.
              </p>
            </div>

            <div className="why-card">
              <div className="why-number">06</div>
              <h3>Customer-First Approach</h3>
              <p>
                Your satisfaction is our highest priority. We focus on
                delivering exceptional service and building long-term
                customer relationships.
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* QUALITY */}
      <section className="about-section about-light">
        <div className="about-container">

          <div className="quality-box">

            <div className="quality-icon">✓</div>

            <div>
              <h2>Our Commitment to Quality</h2>

              <p>
                Quality is at the heart of everything we do. Every installation
                is carefully planned and professionally executed to ensure your
                television is securely mounted, properly configured, and ready
                to deliver the best possible entertainment experience.
              </p>

              <p>
                Our technicians pay close attention to detail, from accurate
                positioning and cable management to final testing and customer
                guidance.
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* VALUES */}
      <section className="about-section">
        <div className="about-container">

          <div className="section-heading">
            <span className="section-kicker">OUR VALUES</span>
            <h2>Our Values</h2>
            <div className="heading-line"></div>
          </div>

          <div className="values-grid">

            <div className="value-card">
              <span>01</span>
              <h3>Professionalism</h3>
              <p>
                We deliver every service with integrity, expertise, and
                attention to detail.
              </p>
            </div>

            <div className="value-card">
              <span>02</span>
              <h3>Reliability</h3>
              <p>
                Customers can count on us for dependable service and timely
                appointments.
              </p>
            </div>

            <div className="value-card">
              <span>03</span>
              <h3>Safety</h3>
              <p>
                We follow industry-standard installation methods to protect
                your television, your property, and your family.
              </p>
            </div>

            <div className="value-card">
              <span>04</span>
              <h3>Customer Satisfaction</h3>
              <p>
                We are committed to exceeding customer expectations through
                quality workmanship and outstanding support.
              </p>
            </div>

            <div className="value-card">
              <span>05</span>
              <h3>Excellence</h3>
              <p>
                We continuously improve our services to provide the best TV
                installation experience possible.
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* USA */}
      <section className="usa-section">
        <div className="usa-container">

          <div className="usa-icon">
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="M3 11L12 4L21 11"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M5 10V20H19V10"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <path
                d="M9 20V14H15V20"
                stroke="currentColor"
                strokeWidth="1.8"
              />
            </svg>
          </div>

          <h2>Serving Customers Across the USA</h2>

          <p>
            We proudly provide professional TV installation and wall mounting
            services for residential and commercial customers across the
            United States. No matter where you are located, our goal is to
            connect you with experienced technicians who deliver reliable,
            high-quality service at competitive prices.
          </p>

        </div>
      </section>


      {/* PROMISE */}
      <section className="about-section">
        <div className="about-container">

          <div className="section-heading">
            <span className="section-kicker">OUR PROMISE</span>
            <h2>Our Promise</h2>
            <div className="heading-line"></div>
          </div>

          <p className="promise-intro">
            When you choose <strong>TV Setup. Help</strong>, you can expect:
          </p>

          <div className="promise-list">

            <div>✓ Professional and courteous technicians</div>
            <div>✓ Safe and secure TV installations</div>
            <div>✓ Transparent and affordable pricing</div>
            <div>✓ High-quality workmanship</div>
            <div>✓ Reliable customer support</div>
            <div>✓ Timely service appointments</div>
            <div>✓ Complete customer satisfaction</div>

          </div>

        </div>
      </section>


      {/* CTA */}
      <section className="about-cta">
        <div className="about-cta-content">

          <span className="section-kicker">GET STARTED</span>

          <h2>Ready to Get Started?</h2>

          <p>
            Whether you need <strong>TV Unboxing & Setup</strong>,
            <strong> Professional Wall Mounting</strong>,
            <strong> Wi-Fi & Smart TV Configuration</strong>, or
            <strong> Home Theater Installation</strong>,
            <strong> TV Setup. Help</strong> is here to help.
          </p>

          <p>
            Contact us today to schedule your TV installation and experience
            professional service you can trust.
          </p>

          <a href="#contact" className="about-cta-button">
            Contact Us Today
            <span>→</span>
          </a>

        </div>
      </section>

    </div>
  );
}

export default About;
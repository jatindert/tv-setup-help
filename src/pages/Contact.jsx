import "../assets/css/Contact.css";

function Contact() {
  return (
    <main className="contact-page">

      {/* Hero */}
      <section className="contact-hero">
        <div className="contact-hero-bg"></div>

        <div className="contact-hero-content">
          <span className="contact-eyebrow">
            TV SETUP. HELP
          </span>

          <h1>
            Contact Us
          </h1>

          <p>
            Get in touch with TV Setup. Help for professional TV installation,
            wall mounting, Smart TV setup, and home entertainment services
            across the USA.
          </p>
        </div>
      </section>

      {/* Contact Main */}
      <section className="contact-section">
        <div className="contact-container">

          {/* Left Side */}
          <div className="contact-info">

            <span className="section-label">
              GET IN TOUCH
            </span>

            <h2>
              Let's Get Your TV Setup Right
            </h2>

            <p className="contact-intro">
              Whether you need professional TV installation, secure wall
              mounting, Smart TV configuration, or help with your home
              entertainment setup, our team is here to help.
            </p>

            <div className="contact-cards">

              {/* Phone */}
              <div className="contact-card">

                <div className="contact-icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M5 4H9L11 9L8.5 10.5C9.57 12.67 11.33 14.43 13.5 15.5L15 13L20 15V19C20 20.1 19.1 21 18 21C10.27 21 4 14.73 4 7C4 5.9 4.9 5 6 5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                <div>
                  <span>Call Us</span>

                  <a href="tel:+12234566776">
                    +1 223 456 6776
                  </a>

                  <p>
                    Speak with our team about your TV installation needs.
                  </p>
                </div>

              </div>

              {/* Email */}
              <div className="contact-card">

                <div className="contact-icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect
                      x="3"
                      y="5"
                      width="18"
                      height="14"
                      rx="2"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />

                    <path
                      d="M4 7L12 13L20 7"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                <div>
                  <span>Email Us</span>

                  <a href="mailto:support@tvsetup.help">
                    support@tvsetup.help
                  </a>

                  <p>
                    Send us your questions or service requests.
                  </p>
                </div>

              </div>

              {/* Service Area */}
              <div className="contact-card">

                <div className="contact-icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12 21C16.5 16.8 19 13.3 19 9.5C19 5.91 15.87 3 12 3C8.13 3 5 5.91 5 9.5C5 13.3 7.5 16.8 12 21Z"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />

                    <circle
                      cx="12"
                      cy="9.5"
                      r="2.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                  </svg>
                </div>

                <div>
                  <span>Service Area</span>

                  <strong>
                    Across the USA
                  </strong>

                  <p>
                    Professional TV installation services available across
                    the United States.
                  </p>
                </div>

              </div>

            </div>

          </div>

          {/* Right Side */}
          <div className="contact-form-wrapper">

            <div className="form-heading">
              <span>BOOK YOUR SERVICE</span>

              <h2>
                Schedule Your TV Installation
              </h2>

              <p>
                Fill out the form below and tell us how we can help.
              </p>
            </div>

            <form className="contact-form">

              <div className="form-row">

                <div className="form-group">
                  <label htmlFor="name">
                    Full Name
                  </label>

                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Enter your full name"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">
                    Email Address
                  </label>

                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Enter your email address"
                  />
                </div>

              </div>

              <div className="form-row">

                <div className="form-group">
                  <label htmlFor="phone">
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder="Enter your phone number"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="zip">
                    ZIP Code
                  </label>

                  <input
                    type="text"
                    id="zip"
                    name="zip"
                    placeholder="Enter ZIP code"
                  />
                </div>

              </div>

              <div className="form-group">

                <label htmlFor="service">
                  Select Service
                </label>

                <select id="service" name="service">
                  <option value="">
                    Select a service
                  </option>

                  <option value="tv-installation">
                    TV Installation
                  </option>

                  <option value="wall-mounting">
                    TV Wall Mounting
                  </option>

                  <option value="smart-tv-setup">
                    Wi-Fi & Smart TV Setup
                  </option>

                  <option value="streaming-device">
                    Streaming Device Installation
                  </option>

                  <option value="home-theater">
                    Home Theater Setup
                  </option>

                  <option value="cable-management">
                    Cable Management
                  </option>

                </select>

              </div>

              <div className="form-group">

                <label htmlFor="message">
                  How Can We Help?
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  placeholder="Tell us about your TV installation needs"
                ></textarea>

              </div>

              <button
                type="submit"
                className="contact-submit"
              >
                <span>
                  Book Your TV Installation
                </span>

                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M5 12H19"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />

                  <path
                    d="M13 6L19 12L13 18"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              <p className="form-note">
                Our team will review your request and contact you regarding
                your service needs.
              </p>

            </form>

          </div>

        </div>
      </section>

      {/* Services CTA */}
      <section className="contact-bottom-cta">

        <div className="contact-bottom-content">

          <span>
            TV SETUP. HELP
          </span>

          <h2>
            Need Professional TV Installation?
          </h2>

          <p>
            From TV unboxing and setup to professional wall mounting and
            Smart TV configuration, we're here to make your setup simple
            and stress-free.
          </p>

          <a href="tel:+12234566776">
            Call Now
          </a>

        </div>

      </section>

    </main>
  );
}

export default Contact;
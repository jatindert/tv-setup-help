import "../assets/css/Terms.css";

function Terms() {
  return (
    <main className="terms-page">

      <section className="terms-hero">
        <div className="terms-hero-overlay"></div>

        <div className="terms-hero-content">
          <span className="terms-eyebrow">
            TV SETUP. HELP
          </span>

          <h1>Terms & Conditions</h1>

          <p>
            Please review our terms and conditions before using our website
            or booking our services.
          </p>
        </div>
      </section>

      <section className="terms-section">
        <div className="terms-container">

          <div className="terms-content">

            <p>
              Welcome to <strong>TV Setup. Help</strong>. By accessing our website or booking our services, you agree to these Terms and Conditions. If you do not agree, please do not use our website or services.
            </p>

            <h2>Services</h2>

            <p>
              TV Setup. Help offers professional services, including:
            </p>

            <ul>
              <li>TV Unboxing & Setup</li>
              <li>TV Wall Mounting</li>
              <li>Wi-Fi & Smart TV Setup</li>
              <li>Streaming Device Installation</li>
              <li>Home Theater Setup</li>
              <li>Cable Management</li>
            </ul>

            <p>
              Service availability may vary by location.
            </p>

            <h2>Appointments</h2>

            <p>
              When booking a service, you agree to provide accurate information and ensure safe access to the installation location. We reserve the right to reschedule or cancel appointments due to unforeseen circumstances.
            </p>

            <h2>Payments</h2>

            <ul>
              <li>Pricing is provided before service whenever possible.</li>
              <li>Additional charges may apply for extra work or materials.</li>
              <li>Payment is due upon completion of the service unless otherwise agreed.</li>
            </ul>

            <h2>Customer Responsibilities</h2>

            <p>
              Customers are responsible for:
            </p>

            <ul>
              <li>Providing accurate booking information.</li>
              <li>Ensuring the installation area is safe and accessible.</li>
              <li>Obtaining any required property or landlord permissions.</li>
              <li>Providing compatible equipment unless otherwise arranged.</li>
            </ul>

            <h2>Limitation of Liability</h2>

            <p>
              TV Setup. Help is not responsible for:
            </p>

            <ul>
              <li>Hidden wiring or structural issues.</li>
              <li>Manufacturer defects.</li>
              <li>Internet service interruptions.</li>
              <li>Damage caused by defective customer-supplied equipment.</li>
              <li>Indirect or consequential damages arising from the use of our services.</li>
            </ul>

            <h2>Intellectual Property</h2>

            <p>
              All website content, including text, images, graphics, logos, and trademarks, is the property of TV Setup. Help and may not be copied or reproduced without written permission.
            </p>

            <h2>Third-Party Links</h2>

            <p>
              Our website may include links to third-party websites. We are not responsible for their content, services, or privacy practices.
            </p>

            <h2>Privacy</h2>

            <p>
              Our Privacy Policy also governs your use of our website.
            </p>

            <h2>Changes to Terms</h2>

            <p>
              We may update these Terms and Conditions at any time. Changes become effective immediately upon posting on this page.
            </p>

            <h2>Contact Us</h2>

            <p>
              If you have any questions about these Terms and Conditions, please contact us.
            </p>

            <div className="terms-contact">
              <p>
                <strong>Email:</strong> support@tvsetup.help
              </p>

              <p>
                <strong>Website:</strong>{" "}
                <a
                  href="https://tvsetup.help"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  https://tvsetup.help
                </a>
              </p>
            </div>

          </div>

        </div>
      </section>

    </main>
  );
}

export default Terms;
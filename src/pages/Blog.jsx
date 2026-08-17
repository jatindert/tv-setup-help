import { Link } from "react-router-dom";
import blogs from "../data/blogs";
import "../assets/css/Blog.css";

function Blog() {
  return (
    <main className="blog-page">

      {/* Hero */}
      <section className="blog-hero">
        <div className="blog-hero-overlay"></div>

        <div className="blog-hero-content">
          <span className="blog-eyebrow">
            TV SETUP. HELP
          </span>

          <h1>TV Installation & Setup Guides</h1>

          <p>
            Explore helpful TV installation, Smart TV setup, activation,
            troubleshooting, and wall mounting guides from TV Setup. Help.
          </p>
        </div>
      </section>

      {/* Blog Section */}
      <section className="blogs-section">
        <div className="blogs-container">

          <div className="section-heading">
            <span className="section-label">OUR BLOG</span>

            <h2>
              Helpful TV Setup Guides & Tips
            </h2>

            <p>
              Discover practical guides and helpful information to make your
              TV installation and Smart TV setup experience simple and stress-free.
            </p>
          </div>

          <div className="blogs-grid">

            {blogs.map((blog, index) => (
              <article
                className="blog-card"
                key={blog.id}
              >

                <div className="blog-card-top">

                  <div className="blog-number">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <div className="blog-icon">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <rect
                        x="3"
                        y="4"
                        width="18"
                        height="16"
                        rx="2"
                        stroke="currentColor"
                        strokeWidth="1.7"
                      />

                      <path
                        d="M7 8H17"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                      />

                      <path
                        d="M7 12H15"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                      />

                      <path
                        d="M7 16H12"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>

                </div>

                <div className="blog-card-content">

                  <span className="blog-category">
                    TV SETUP GUIDE
                  </span>

                  <h3>
                    {blog.title}
                  </h3>

                  <p>
                    {blog.metaDescription}
                  </p>

                  <Link
                    to={`/blog/${blog.slug}`}
                    className="read-more"
                  >
                    <span>Read More</span>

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
                  </Link>

                </div>

              </article>
            ))}

          </div>

        </div>
      </section>

    </main>
  );
}

export default Blog;
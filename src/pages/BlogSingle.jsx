import { useParams, Link } from "react-router-dom";
import blogs from "../data/blogs";
import "../assets/css/BlogSingle.css";

function BlogSingle() {
  const { slug } = useParams();

  const blog = blogs.find((item) => item.slug === slug);

  if (!blog) {
    return (
      <main className="blog-single-page">
        <div className="blog-not-found">
          <h1>Blog Not Found</h1>

          <Link to="/blog">
            ← Back to Blogs
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="blog-single-page">

      {/* BLOG HERO */}

      <section className="blog-single-hero">
        <div className="blog-single-hero-inner">

          <span className="blog-single-label">
            TV SETUP. HELP
          </span>

          <h1>
            {blog.title}
          </h1>

        </div>
      </section>


      {/* FULL BLOG CONTENT */}

      <section className="blog-single-section">

        <div className="blog-single-container">

          <article className="blog-single-content">

            <div className="blog-content">

              {blog.content
                .trim()
                .split("\n\n")
                .map((paragraph, index) => {

                  const text = paragraph.trim();

                  if (!text) {
                    return null;
                  }

                  /* H2 */
                  if (text.startsWith("## ")) {
                    return (
                      <h2 key={index}>
                        {text.replace("## ", "")}
                      </h2>
                    );
                  }

                  /* H3 */
                  if (text.startsWith("### ")) {
                    return (
                      <h3 key={index}>
                        {text.replace("### ", "")}
                      </h3>
                    );
                  }

                  /* Bullet list */
                  if (text.startsWith("- ")) {
                    const items = text
                      .split("\n")
                      .filter((item) => item.trim());

                    return (
                      <ul key={index}>
                        {items.map((item, itemIndex) => (
                          <li key={itemIndex}>
                            {item.replace("- ", "")}
                          </li>
                        ))}
                      </ul>
                    );
                  }

                  /* Numbered list */
                  if (/^\d+\./.test(text)) {
                    const items = text
                      .split("\n")
                      .filter((item) => item.trim());

                    return (
                      <ol key={index}>
                        {items.map((item, itemIndex) => (
                          <li key={itemIndex}>
                            {item.replace(/^\d+\.\s*/, "")}
                          </li>
                        ))}
                      </ol>
                    );
                  }

                  /* Normal content */

                  return (
                    <p key={index}>
                      {text}
                    </p>
                  );
                })}

            </div>

          </article>


          {/* SIDEBAR */}

          <aside className="blog-single-sidebar">

            <div className="blog-sidebar-card">

              <span>
                TV SETUP. HELP
              </span>

              <h3>
                Need Professional TV Installation?
              </h3>

              <p>
                Get professional TV installation, wall mounting, and Smart TV
                setup services from certified experts.
              </p>

              <a
                href="#contact"
                className="blog-sidebar-button"
              >
                Book Installation
                <strong>→</strong>
              </a>

            </div>


            <Link
              to="/blog"
              className="blog-back-link"
            >
              ← Back to All Blogs
            </Link>

          </aside>

        </div>

      </section>

    </main>
  );
}

export default BlogSingle;
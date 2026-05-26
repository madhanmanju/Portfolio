function Contact() {
  return (
    <section className="page">
      <h2>Contact Me</h2>

      <p>
        Feel free to reach out to me for job opportunities, project
        collaborations, or any professional inquiries. I am always open
        to discussing new ideas and opportunities.
      </p>

      {/* CONTACT DETAILS */}
      <div className="contact-grid">
        <div className="card contact-card">
          <h3>📧 Email</h3>
          <p>
            <a href="mailto:madhankumarit5021@gmail.com">
              madhankumarit5021@gmail.com
            </a>
          </p>
        </div>

        <div className="card contact-card">
          <h3>📞 Phone</h3>
          <p>
            <a href="tel:+917010672406">
              +91 7010672406
            </a>
          </p>
        </div>

        <div className="card contact-card">
          <h3>🔗 LinkedIn</h3>
          <p>
            <a
              href="https://www.linkedin.com/in/madhankumarit5021"
              target="_blank"
              rel="noreferrer"
            >
              linkedin.com/in/madhankumarit5021
            </a>
          </p>
        </div>

        <div className="card contact-card">
          <h3>💻 GitHub</h3>
          <p>
            <a
              href="https://github.com/madhanmanju22"
              target="_blank"
              rel="noreferrer"
            >
              github.com/madhanmanju22
            </a>
          </p>
        </div>
      </div>

      {/* CONTACT FORM */}
      <div className="contact-form">
        <h3>Send Me a Message</h3>

        <form>
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Your Email" />
          <textarea placeholder="Your Message"></textarea>
          <button type="submit" className="btn-primary">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;

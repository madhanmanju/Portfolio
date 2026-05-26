function Home() {
  return (
    <section className="page hero">
      
      {/* INTRO */}
      <h1>Madhankumar P</h1>
      <h3>Java Full Stack Developer</h3>

      <p>
        Enthusiastic and detail-oriented Java Full Stack Developer with
        hands-on experience in building responsive web applications using
        React JS, Spring Boot, and modern web technologies.
      </p>

      {/* HIGHLIGHTS */}
      <div className="home-highlights">
        <div className="card">
          <h3>👨‍💻 Full Stack Expertise</h3>
          <p>
            Experienced in developing both frontend and backend applications
            with clean architecture, REST APIs, and database integration.
          </p>
        </div>

        <div className="card">
          <h3>⚙️ Technologies</h3>
          <p>
            Java, React JS, Spring Boot, Hibernate, SQL, HTML, CSS,
            JavaScript, Git, and RESTful services.
          </p>
        </div>

        <div className="card">
          <h3>🚀 Career Objective</h3>
          <p>
            Seeking an entry-level Full Stack Developer role where I can
            apply my technical skills, learn continuously, and contribute
            to impactful software solutions.
          </p>
        </div>
      </div>

      {/* CTA BUTTONS */}
      <div className="home-buttons">
        <a href="/projects" className="btn-primary">View Projects</a>
        <a href="/contact" className="btn-secondary">Contact Me</a>
      </div>

    </section>
  );
}

export default Home;


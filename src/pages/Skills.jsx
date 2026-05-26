function Skills() {
  return (
    <section className="page">
      <h2>Technical Skills</h2>

      <p>
        Below is a summary of my technical skill set, categorized based on
        frontend, backend, database, and tools. I continuously work on
        improving these skills through projects and hands-on practice.
      </p>

      {/* FRONTEND */}
      <div className="skill-section">
        <h3>Frontend Development</h3>

        <div className="skill">
          <span>HTML5 & CSS3</span>
          <div className="progress">
            <div className="progress-bar" style={{ width: "85%" }}></div>
          </div>
          <small>Responsive design, Flexbox, Grid, animations</small>
        </div>

        <div className="skill">
          <span>JavaScript (ES6+)</span>
          <div className="progress">
            <div className="progress-bar" style={{ width: "80%" }}></div>
          </div>
          <small>DOM manipulation, async/await, Fetch API</small>
        </div>

        <div className="skill">
          <span>React JS</span>
          <div className="progress">
            <div className="progress-bar" style={{ width: "75%" }}></div>
          </div>
          <small>JSX, Hooks, Router, Context API</small>
        </div>
      </div>

      {/* BACKEND */}
      <div className="skill-section">
        <h3>Backend Development</h3>

        <div className="skill">
          <span>Core Java</span>
          <div className="progress">
            <div className="progress-bar" style={{ width: "85%" }}></div>
          </div>
          <small>OOP, collections, exception handling</small>
        </div>

        <div className="skill">
          <span>Spring Boot</span>
          <div className="progress">
            <div className="progress-bar" style={{ width: "70%" }}></div>
          </div>
          <small>REST APIs, dependency injection, CRUD</small>
        </div>

        <div className="skill">
          <span>Hibernate</span>
          <div className="progress">
            <div className="progress-bar" style={{ width: "65%" }}></div>
          </div>
          <small>ORM, entity mapping, relationships</small>
        </div>
      </div>

      {/* DATABASE & TOOLS */}
      <div className="skill-section">
        <h3>Database & Tools</h3>

        <div className="skill">
          <span>SQL / MySQL</span>
          <div className="progress">
            <div className="progress-bar" style={{ width: "75%" }}></div>
          </div>
          <small>Joins, subqueries, CRUD operations</small>
        </div>

        <div className="skill">
          <span>Tools & IDEs</span>
          <div className="progress">
            <div className="progress-bar" style={{ width: "70%" }}></div>
          </div>
          <small>VS Code, Eclipse, GitHub, Postman</small>
        </div>
      </div>
    </section>
  );
}

export default Skills;

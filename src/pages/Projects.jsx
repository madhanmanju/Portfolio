function Projects() {
  return (
    <section className="page">
      <h2>Projects</h2>

      <p>
        Below are some of the key projects I have worked on, showcasing my
        skills in full stack development, problem-solving, and application
        design using modern technologies.
      </p>

      {/* PROJECT 1 */}
      <div className="card project-card">
        <h3>🌿 Plant Disease Detection (ML & DL)</h3>

        <p>
          Developed an intelligent plant disease detection system using
          Convolutional Neural Networks (CNN) to classify plant leaf
          diseases from images. This project helps farmers identify
          diseases at an early stage and improve crop productivity.
        </p>

        <ul>
          <li>Used TensorFlow and Keras for deep learning model training</li>
          <li>Implemented image preprocessing using OpenCV</li>
          <li>Achieved accurate disease classification on test data</li>
          <li>Integrated model output with a simple user interface</li>
        </ul>

        <p>
          <b>Technologies:</b> Python, TensorFlow, OpenCV, CNN, Flask
        </p>

        {/* Optional Links */}
        <div className="project-links">
          <a href="#" className="btn-primary">GitHub</a>
          <a href="#" className="btn-secondary">Live Demo</a>
        </div>
      </div>

      {/* PROJECT 2 */}
      <div className="card project-card">
        <h3>🛒 E-Commerce Web Application</h3>

        <p>
          Designed and developed a responsive e-commerce front-end
          application that allows users to browse products with a clean
          and user-friendly interface.
        </p>

        <ul>
          <li>Created product listing and detail pages</li>
          <li>Implemented responsive layouts using CSS Flexbox</li>
          <li>Enhanced UI interactions using JavaScript</li>
          <li>Focused on user experience and accessibility</li>
        </ul>

        <p>
          <b>Technologies:</b> HTML, CSS, JavaScript
        </p>

        <div className="project-links">
          <a href="#" className="btn-primary">GitHub</a>
          <a href="#" className="btn-secondary">Live Demo</a>
        </div>
      </div>
    </section>
  );
}

export default Projects;

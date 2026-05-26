function Education() {
  return (
    <section className="page">
      <h2>Education</h2>

      <p>
        My academic background has provided me with a strong foundation in
        computer science concepts, programming, and software development
        practices.
      </p>

      {/* DEGREE */}
      <div className="card education-card">
        <h3>Bachelor of Technology – Information Technology</h3>
        <p><b>Duration:</b> 2021 – 2025</p>
        <p><b>University:</b> Anna University</p>
        <p><b>College:</b> Sri Balaji Chockalingam Engineering College</p>
        <p><b>CGPA:</b> 8.0</p>

        <ul>
          <li>Strong foundation in data structures and algorithms</li>
          <li>Hands-on experience with full stack development projects</li>
          <li>Participated in technical workshops and coding activities</li>
        </ul>
      </div>

      {/* HSC */}
      <div className="card education-card">
        <h3>Higher Secondary Certificate (HSC)</h3>
        <p><b>Year:</b> 2021</p>
        <p><b>Board:</b> State Board</p>
        <p><b>Percentage:</b> 78%</p>

        <ul>
          <li>Specialized in Mathematics and Computer Science</li>
          <li>Developed strong analytical and logical thinking</li>
        </ul>
      </div>

      {/* SSLC */}
      <div className="card education-card">
        <h3>Secondary School Leaving Certificate (SSLC)</h3>
        <p><b>Year:</b> 2019</p>
        <p><b>Board:</b> State Board</p>
        <p><b>Percentage:</b> 68%</p>

        <ul>
          <li>Built a strong base in mathematics and science</li>
          <li>Developed discipline and academic consistency</li>
        </ul>
      </div>
    </section>
  );
}

export default Education;

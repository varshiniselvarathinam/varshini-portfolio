
import React from "react";

function About() {
  return (
    <section id="about" className="about-section">

      <p className="section-label">ABOUT ME</p>

      <h2>
        A little about <span>myself.</span>
      </h2>

      <div className="about-content">

        <div className="about-description">

          <p>
            Hi! I am Varshini Selvarathinam, a final-year
            B.E. Electronics and Communication Engineering
            student at Meenakshi Sundararajan Engineering
            College.
          </p>

          <p>
            I’m a final-year student with a genuine interest
            in web development and building things for the 
            browser.Right now, I’m focused on strengthening 
            my fundamentals—writing cleaner code, understanding
            how the frontend and backend fit together, and 
            turning ideas into working web apps. I’m still 
            learning something new every day, and I love the 
            process of figuring things out as I build.
          </p>

          <p>
            My areas of interest include Software Engineering,
            Web Development, UI/UX Design and RPA Automation.
            I like learning through practical projects and
            finding solutions to real-world problems.
          </p>

          <p>
            I started learning web development out of curiosity
            and stuck with it because I enjoy seeing code turn 
            into something real and interactive.
            As a final-year student, I’m focused on building a 
            solid foundation, experimenting with modern web 
            tools, and getting better with every project. 
            Always open to learning from experienced developers 
            and working on meaningful problems.
          </p>

        </div>

        <div className="education-box">

          <p className="box-label">EDUCATION</p>

          <h3>Bachelor of Engineering</h3>

          <h4>
            Electronics and Communication Engineering
          </h4>

          <p>
            Meenakshi Sundararajan Engineering College
          </p>

          <span>Final Year Student</span>

          <div className="education-interests">
            <h4>My Interests</h4>

            <div className="interest-list">
              <span>Software Engineering</span>
              <span>Web Development</span>
              <span>UI/UX Design</span>
              <span>RPA Automation</span>
            </div>
          </div>
        </div>

      </div>

    </section>
  );
}

export default About;

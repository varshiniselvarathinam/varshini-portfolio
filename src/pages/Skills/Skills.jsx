
import React from "react";

function Skills() {

  const skillCategories = [
    {
      title: "Programming Languages",
      skills: [
        {
          name: "Java",
          logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg"
        },
        {
          name: "Python",
          logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg"
        },
      ]
    },

    {
      title: "Frontend Development",
      skills: [
        {
          name: "HTML5",
          logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg"
        },
        {
          name: "CSS3",
          logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg"
        },
        {
          name: "React.js",
          logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"
        },
        {
          name: "Next.js",
          logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg"
        },
      ]
    },

    {
      title: "Backend Development",
      skills: [
        {
          name: "Node.js",
          logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg"
        }
      ]
    },

    {
      title: "Databases",
      skills: [
        {
          name: "MongoDB",
          logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg"
        },
        {
          name: "MySQL",
          logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg"
        },
      ]
    },

    {
      title: "Developer Tools",
      skills: [
        {
          name: "GitHub",
          logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"
        },
        {
          name: "VS Code",
          logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg"
        }
      ]
    },

    {
      title: "Automation and Design Tools",
      skills: [
        {
          name: "UiPath",
          logo: "https://cdn.simpleicons.org/uipath/FA4616"
        },
        {
          name: "Figma",
          logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg"
        }
      ]
    }
  ];

  return (
    <section id="skills" className="skills-section">

      <p className="section-label">MY TECHNICAL SKILLS</p>

      <h2>
        Technologies I <span>work with.</span>
      </h2>

      <p className="skills-intro">
        These are some of the programming languages,
        technologies and tools I have learned and explored.
      </p>

      {skillCategories.map((category, index) => (

        <div className="skill-category" key={index}>

          <h3>{category.title}</h3>

          <div className="skills-slider">

            <div className="skills-track">

              {[1, 2].map((copy) => (

                <div className="skills-group" key={copy}>

                  {category.skills.map((skill) => (

                    <div
                      className="skill-card"
                      key={skill.name}
                    >

                      <img
                        src={skill.logo}
                        alt={skill.name}
                      />

                      <p>{skill.name}</p>

                    </div>

                  ))}

                </div>

              ))}

            </div>

          </div>

        </div>

      ))}

    </section>
  );
}

export default Skills;

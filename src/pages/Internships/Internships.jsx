
import React, { useState } from "react";
import { publicAsset } from "../../utils/publicAsset";

function Internships() {

  const [selectedInternship, setSelectedInternship] =
    useState(null);
  const [showCertificate, setShowCertificate] = useState(false);

  const internshipDetails = [
    {
      role: "Software Engineer Intern",
      company: "Simplzone",
      domain: "Web Development",
      duration: "3 Months",
      description:
        "Working as a Software Engineer Intern, building website experiences and gaining practical exposure to web development.",
      responsibilities: [
        "Worked on website development.",
        "Practised frontend development.",
        "Gained experience working on software development tasks."
      ],
      skills: ["Web Development", "Frontend Development"]
    },
    {
      role: "Java developer Intern",
      company: "Infosys Springboard",
      domain: "Java Development",
      duration: "3 Months",
      description:
        "Completed a Java Development Internship.",
      responsibilities: [
        "Add the actual Java tasks completed during the internship."
      ],
      skills: ["Java"],
      certificate: "/certificates/Java%20developer%20intern%20infosys.pdf"
    },
    {
      role: "AI-ML Development Intern",
      company: "Next24tech Technology & Services",
      domain: "AI-ML Development",
      duration: "2 Months",
      description:
        "Completed a AI-ML Development Internship.",
      responsibilities: [
        "Add the actual AI-ML tasks completed during the internship."
      ],
      skills: ["AI-ML"],
      certificate: "/certificates/AIML%20intern.pdf"
    },

    {
      role: "UIPATH RPA Developer Intern",
      company: "Omega Healthcare Services",
      domain: "RPA Automation",
      duration: "1 Month",
      description:
        "Worked on automation-related tasks involving web data extraction, Excel processing, PDF handling and invoice extraction.",
      responsibilities: [
        "Performed web data extraction.",
        "Worked with Excel data processing.",
        "Handled PDF and invoice extraction.",
        "Worked with workflow accuracy and exception handling."
      ],
      skills: ["UiPath", "Excel", "PDF Processing", "Automation"],
      certificate: "/certificates/Omega%20intern%20certificate.pdf"
    },
    {
      role: "Android App Development Intern",
      company: "CodSoft",
      domain: "Android Development",
      duration: "1 Month",
      description:
        "Completed an internship in Android Application Development.",
      responsibilities: [
        "Add the actual Android development tasks completed during the internship."
      ],
      skills: ["Android Development"],
      certificate: "/certificates/Android%20app%20dev%20intern%20codsoft.pdf"
    },
    {
      role: "Python Development Intern",
      company: "Cognifyz Technologies",
      domain: "Python Development",
      duration: "1 Month",
      description:
        "Completed a Python Development Internship.",
      responsibilities: [
        "Add the actual Python tasks completed during the internship."
      ],
      skills: ["Python"],
      certificate: "/certificates/Python%20intern%20cognifyz.pdf"
    },

  ];

  return (
    <section id="internships" className="internships-section">

      <p className="section-label">MY EXPERIENCE</p>

      <h2>
        Internship <span>journey.</span>
      </h2>

      <div className="internship-container">

        {internshipDetails.map((internship, index) => (

          <div
            className="internship-card"
            key={index}
            onClick={() => {
              setSelectedInternship(internship);
              setShowCertificate(false);
            }}
          >

            <p className="internship-number">
              INTERNSHIP 0{index + 1}
            </p>

            <h3>{internship.role}</h3>

            <h4>{internship.company}</h4>

            <p>{internship.domain}</p>

            <span>View Details ↗</span>

          </div>

        ))}

      </div>

      {selectedInternship && (

        <div className="internship-modal">

          <div className="internship-modal-content">

            <button
              className="close-button"
              onClick={() => {
                setSelectedInternship(null);
                setShowCertificate(false);
              }}
            >
              ✕
            </button>

            <p className="section-label">INTERNSHIP DETAILS</p>

            <h2>{selectedInternship.role}</h2>

            <h3>{selectedInternship.company}</h3>

            <p>
              <strong>Domain:</strong>{" "}
              {selectedInternship.domain}
            </p>

            <p>
              <strong>Duration:</strong>{" "}
              {selectedInternship.duration}
            </p>

            <h3>Work Description</h3>

            <p>{selectedInternship.description}</p>

            <h3>Tasks and Responsibilities</h3>

            <ul>
              {selectedInternship.responsibilities.map(
                (task, index) => (
                  <li key={index}>{task}</li>
                )
              )}
            </ul>

            <h3>Skills Used</h3>

            <div className="internship-skills">
              {selectedInternship.skills.map(
                (skill, index) => (
                  <span key={index}>{skill}</span>
                )
              )}
            </div>

            {selectedInternship.certificate && (
              <div className="internship-certificate-actions">
                <button
                  type="button"
                  className="primary-button"
                  onClick={() => setShowCertificate((show) => !show)}
                >
                  {showCertificate ? "Hide Certificate" : "View Internship Certificate"}
                </button>

                {showCertificate && (
                  <iframe
                    className="certificate-preview-frame"
                    src={publicAsset(selectedInternship.certificate)}
                    title={`${selectedInternship.role} certificate`}
                  />
                )}
              </div>
            )}

          </div>

        </div>

      )}

    </section>
  );
}

export default Internships;

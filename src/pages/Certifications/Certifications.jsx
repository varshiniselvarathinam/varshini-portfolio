
import React, { useState } from "react";
import { publicAsset } from "../../utils/publicAsset";

function Certifications() {

  const [selectedCertificate, setSelectedCertificate] =
    useState(null);

  const certificates = [
    {
      name: "Basics of Python",
      organization: "Infosys Springboard",
      logo: "https://cdn.simpleicons.org/infosys/007CC3",
      file: "basics of python infosys.png"
    },

    {
      name: "Java programming fundamentals",
      organization: "Infosys Springboard",
      logo: "https://cdn.simpleicons.org/infosys/007CC3",
      file: "Java Programming Fundamentals INFOSYS.pdf"
    },

    {
      name: "MongoDB Basics",
      organization: "MongoDB",
      logo: "https://cdn.simpleicons.org/mongodb/47A248",
      file: "mongodb basics.pdf"
    },

    {
      name: "UiPath RPA Developer Course",
      organization: "Infosys Springboard",
      logo: "https://cdn.simpleicons.org/infosys/007CC3",
      file: "UIPATH RPA Developer course certificate.pdf"
    },

    {
      name: "Fundamentals of UI/UX Design",
      organization: "Microsoft",
      file: "FUNDAMENTALS OF UIUX DESIGN MICROSOFT.pdf",
      brand: "Microsoft"
    },

    {
      name: "Introduction to HTML, CSS, & JavaScript",
      organization: "IBM",
      file: "INTRO TO HTML,CSS,JS IBM.pdf",
      brand: "IBM"
    },
  ];

  return (
    <section id="certifications" className="certifications-section">

      <p className="section-label">CERTIFICATIONS</p>

      <h2>
        Learning and <span>certifications.</span>
      </h2>

      <div className="certificate-container">

        {certificates.map((certificate) => (

          <button
            type="button"
            className="certificate-card"
            key={certificate.file}
            onClick={() => setSelectedCertificate(certificate)}
          >

            {certificate.brand === "Microsoft" ? (
              <span className="certificate-brand-logo microsoft-logo" role="img" aria-label="Microsoft">
                Microsoft
              </span>
            ) : certificate.brand === "IBM" ? (
              <span className="certificate-brand-logo ibm-logo" role="img" aria-label="IBM">
                IBM
              </span>
            ) : certificate.logo ? (
              <img
                src={certificate.logo}
                alt={certificate.organization}
              />
            ) : (
              <span className="certificate-brand-logo text-brand-logo" role="img" aria-label={certificate.organization}>
                {certificate.brand}
              </span>
            )}

            <h3>{certificate.name}</h3>

            <p>{certificate.organization}</p>

            <span className="certificate-action">View Certificate ↗</span>

          </button>

        ))}

      </div>

      {selectedCertificate && (

        <div className="certificate-modal">

          <div
            className="certificate-modal-content"
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-preview-title"
          >

            <button
              type="button"
              className="close-button"
              onClick={() => setSelectedCertificate(null)}
              aria-label="Close certificate preview"
            >
              ✕
            </button>

            <h3 id="certificate-preview-title">{selectedCertificate.name}</h3>

            <p>{selectedCertificate.organization}</p>

            {selectedCertificate.file.toLowerCase().endsWith(".png") ? (
              <img
                className="certificate-preview-image"
                src={publicAsset(`/certificates/${encodeURI(selectedCertificate.file)}`)}
                alt={`${selectedCertificate.name} certificate`}
              />
            ) : (
              <iframe
                className="certificate-preview-frame"
                src={publicAsset(`/certificates/${encodeURI(selectedCertificate.file)}`)}
                title={`${selectedCertificate.name} certificate`}
              />
            )}
          </div>

        </div>

      )}

    </section>
  );
}

export default Certifications;

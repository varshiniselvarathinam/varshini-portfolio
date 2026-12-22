import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, X } from "lucide-react";
import { publicAsset } from "../../utils/publicAsset";

const projects = [
  {
    name: "YouTube Clone",
    description: "A video-sharing interface inspired by YouTube.",
    category: "Web Development",
    technologyStack: ["Next.js", "React.js", "TypeScript", "MongoDB", "Mongoose", "HTML", "CSS", "REST APIs", "GitHub"],
    githubUrl: "https://github.com/varshiniselvarathinam/youtube-clone.git",
  },
  {
    name: "Employee Vendor Dashboard",
    description: "A dashboard concept for employee and vendor management.",
    category: "Dashboard",
    technologyStack: ["Next.js", "React.js", "TypeScript", "MongoDB", "HTML", "CSS", "APIs", "GitHub"],
    githubUrl: "https://github.com/varshiniselvarathinam/employee-vendor-dashboard.git",
  },
  {
    name: "Real Estate Due Diligence",
    description: "A project focused on the real estate due-diligence process.",
    category: "Real Estate",
    technologyStack: ["Java 21", "Spring Boot", "Spring MVC", "Spring Security", "Spring Data JPA", "PostgreSQL", "React.js", "Next.js", "Tailwind CSS", "JWT"],
    githubUrl: "https://github.com/varshiniselvarathinam/real-estate-due-diligence.git",
  },
  {
    name: "UI/UX Designs",
    description: "A collection of interface and user-experience design work.",
    category: "UI/UX Design",
    technologyStack: ["Figma", "Canva"],
    previewImages: [
      { src: "/projects/ecommerce-home.png", alt: "E-commerce home page design" },
      { src: "/projects/email-template.png", alt: "Email template design" },
      { src: "/projects/login-page.png", alt: "Login and sign-up page design" },
      { src: "/projects/menu-page.png", alt: "Food ordering menu page design" }
    ]
  }
];

function Projects() {
  const [activeProject, setActiveProject] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);
  const projectTechnologyStack = selectedProject?.technologyStack ?? [];
  const projectPreviewImages = selectedProject?.previewImages ?? [];

  useEffect(() => {
    if (!selectedProject) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === "Escape") setSelectedProject(null);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [selectedProject]);

  const showProject = (offset) => {
    setActiveProject((current) => (
      (current + offset + projects.length) % projects.length
    ));
  };

  return (
    <section id="projects" className="projects-section">
      <p className="section-label">PROJECTS</p>
      <h2>Selected <span>projects.</span></h2>

      <div className="project-slider" aria-roledescription="carousel" aria-label="Projects">
        <div
          className="project-track"
          style={{ transform: `translateX(-${activeProject * 100}%)` }}
        >
          {projects.map((project, index) => (
            <button
              type="button"
              className="project-card"
              key={project.name}
              aria-label={`View details for ${project.name}`}
              aria-hidden={activeProject !== index}
              tabIndex={activeProject === index ? 0 : -1}
              onClick={() => setSelectedProject(project)}
            >
              <span className="project-number">
                PROJECT {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
              </span>
              <div>
                <span className="project-category">{project.category}</span>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
              </div>
              <span className="project-card-action">View project details <ChevronRight size={16} /></span>
            </button>
          ))}
        </div>
      </div>

      <div className="project-controls">
        <span className="project-count">
          {String(activeProject + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
        </span>
        <div className="project-arrows">
          <button
            type="button"
            className="project-arrow"
            onClick={() => showProject(-1)}
            aria-label="Previous project"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            type="button"
            className="project-arrow"
            onClick={() => showProject(1)}
            aria-label="Next project"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {selectedProject && (
        <div
          className="project-modal"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedProject(null);
          }}
        >
          <div
            className="project-modal-content"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <button
              type="button"
              className="close-button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
            >
              <X size={18} />
            </button>

            <p className="section-label">{selectedProject.category}</p>
            <h2 id="project-modal-title">{selectedProject.name}</h2>
            <p className="project-modal-description">{selectedProject.description}</p>

            <h3 className="project-detail-heading">Technology stack</h3>
            {projectTechnologyStack.length > 0 ? (
              <div className="project-tech-stack">
                {projectTechnologyStack.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
            ) : (
              <p className="project-detail-placeholder">
                Add the technologies used to this project in Projects.jsx.
              </p>
            )}

            {projectPreviewImages.length > 0 && (
              <>
                <h3 className="project-detail-heading">Project preview</h3>
              <div className="project-image-gallery">
                {projectPreviewImages.map((image) => (
                  <img key={image.src} src={publicAsset(image.src)} alt={image.alt} />
                ))}
              </div>
              </>
            )}

            
          </div>
        </div>
      )}
    </section>
  );
}

export default Projects;

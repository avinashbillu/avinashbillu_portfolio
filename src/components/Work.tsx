import { useState, useCallback } from "react";
import "./styles/Work.css";
import WorkImage from "./WorkImage";
import { MdArrowBack, MdArrowForward } from "react-icons/md";
import { FiGithub, FiExternalLink } from "react-icons/fi";

interface Project {
  title: string;
  category: string;
  tools: string;
  image: string;
  description: string[];
  github: string;
  live?: string;
}

const projects: Project[] = [
  {
    title: "Job Portal",
    category: "Full-Stack Web App",
    tools: "Java, Spring Boot, MySQL, React.js",
    image: `${import.meta.env.BASE_URL}images/Job-Portal.png`,
    github: "https://github.com/avinashbillu/Job_Portal",
    description: [
      "Developing a full-stack role-based Job Portal application using Spring Boot (backend) and React.js (frontend), supporting Admin, Employer, and Jobseeker workflows.",
      "Implementing secure JWT-based authentication and Role-Based Access Control (RBAC) with protected frontend routes and stateless REST API integration.",
      "Building an Application Tracking System (ATS) module enabling job posting, candidate application management, and real-time application status tracking.",
    ],
  },
  {
    title: "Food Delivery Application",
    category: "Full-Stack Web App",
    tools: "Java, JSP, Servlets, JDBC, MySQL",
    image: `${import.meta.env.BASE_URL}images/Food-Delivery.png`,
    github: "https://github.com/avinashbillu/FoodDeliveryApplication",
    description: [
      "Built a full-stack food ordering platform using Java, JSP, Servlets, and JDBC on MVC architecture, covering user authentication, restaurant browsing, cart management, and real-time order tracking.",
      "Integrated the Razorpay payment gateway alongside Cash-on-Delivery, handling payment responses and session management for a seamless, secure checkout flow.",
      "Designed a normalized MySQL schema spanning 6 core entities (users, restaurants, menus, carts, orders, addresses) with optimized CRUD operations powering a dynamic JSP-based UI.",
    ],
  },
  {
    title: "SmartResume",
    category: "ATS-Friendly Resume Builder",
    tools: "React.js, Vite, Tailwind CSS, React Router, Framer Motion",
    image: `${import.meta.env.BASE_URL}images/smartresume.png`,
    github: "https://github.com/avinashbillu/SmartResume",
    live: "https://smartresumebuilder1.netlify.app/",
    description: [
      "Developed a professional resume-building application that enables users to create ATS-friendly resumes with modern templates and live resume previews.",
      "Integrated ATS analysis and job description matching features to help users optimize resume content, identify relevant keywords, and improve alignment with job requirements.",
      "Designed a user-friendly interface with resume creation, resume analysis, template selection, and theme-switching capabilities.",
    ],
  },
  {
    title: "Library Management System",
    category: "Web Application",
    tools: "HTML, CSS, JavaScript",
    image: `${import.meta.env.BASE_URL}images/Library-Management-System.png`,
    github: "https://github.com/avinashbillu/LibraryManagementSystem",
    description: [
      "Built a Library Management System to strengthen hands-on web development skills using core web technologies.",
      "Implemented CRUD operations, search functionality, and dynamic updates using JavaScript.",
      "Applied clean UI design, input validation, and structured code to simulate real-world application workflows.",
    ],
  },
  {
    title: "Password Generator",
    category: "Mini Tool",
    tools: "HTML, CSS, JavaScript",
    image: `${import.meta.env.BASE_URL}images/Password-Generator.png`,
    github: "https://github.com/avinashbillu/Password-Generator",
    description: [
      "Built a web-based tool to generate strong and secure passwords.",
      "Implemented customizable options for password length and character types.",
      "Focused on usability and client-side validation.",
    ],
  },
];

const Work = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goToSlide = useCallback(
    (index: number) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setCurrentIndex(index);
      setTimeout(() => setIsAnimating(false), 600);
    },
    [isAnimating],
  );

  const goToPrev = useCallback(() => {
    const newIndex =
      currentIndex === 0 ? projects.length - 1 : currentIndex - 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  const goToNext = useCallback(() => {
    const newIndex =
      currentIndex === projects.length - 1 ? 0 : currentIndex + 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>

        <div className="carousel-wrapper">
          {/* Navigation Arrows */}
          <button
            className="carousel-arrow carousel-arrow-left"
            onClick={goToPrev}
            aria-label="Previous project"
            data-cursor="disable"
          >
            <MdArrowBack />
          </button>
          <button
            className="carousel-arrow carousel-arrow-right"
            onClick={goToNext}
            aria-label="Next project"
            data-cursor="disable"
          >
            <MdArrowForward />
          </button>

          {/* Slides */}
          <div className="carousel-track-container">
            <div
              className="carousel-track"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
              }}
            >
              {projects.map((project, index) => (
                <div className="carousel-slide" key={project.title}>
                  <div className="carousel-content">
                    <div className="carousel-info">
                      <div className="carousel-number">
                        <h3>0{index + 1}</h3>
                      </div>
                      <div className="carousel-details">
                        <h4>{project.title}</h4>
                        <p className="carousel-category">{project.category}</p>
                        <ul className="carousel-description">
                          {project.description.map((point, idx) => (
                            <li key={idx}>{point}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="carousel-image-wrapper">
                      <WorkImage image={project.image} alt={project.title} />
                    </div>
                  </div>

                  {/* Bottom bar: Tech Stacks (left) + actions (right) */}
                  <div className="carousel-footer">
                    <div className="carousel-tech">
                      <span className="tools-label">Tech Stacks</span>
                      <p>{project.tools}</p>
                    </div>
                    <div className="carousel-actions">
                      <a
                        className="project-btn"
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="disable"
                        aria-label={`View source code for ${project.title}`}
                      >
                        <FiGithub aria-hidden="true" />
                        <span>View Source Code</span>
                      </a>
                      {project.live && (
                        <a
                          className="project-btn project-btn-live"
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cursor="disable"
                          aria-label={`Open live demo for ${project.title}`}
                        >
                          <FiExternalLink aria-hidden="true" />
                          <span>Live Demo</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dot Indicators */}
          <div className="carousel-dots">
            {projects.map((_, index) => (
              <button
                key={index}
                className={`carousel-dot ${
                  index === currentIndex ? "carousel-dot-active" : ""
                }`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to project ${index + 1}`}
                data-cursor="disable"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Work;

import { useScrollAnimation } from "../hooks/useScrollAnimation";
import "./Projects.css";

const projects = [
  {
    title: "Reciplan – AI-Driven Recipe Extraction",
    description:
      <>
        An AI-native <strong>Android</strong> recipe extraction platform built
        end-to-end with <strong>Kotlin</strong>, <strong>Flask</strong>, and{" "}
        <strong>Firebase</strong>. Includes a <strong>6-stage</strong> pipeline
        integrating <strong>OpenAI Whisper</strong>, <strong>GPT-4</strong>, and{" "}
        <strong>PaddleOCR</strong> via <strong>Flask/Celery/Redis</strong>,
        containerized with <strong>Docker</strong>, and an offline-first{" "}
        <strong>MVVM</strong> architecture delivering search results in under{" "}
        <strong>500ms</strong>.
      </>,
    tech: ["Kotlin", "Flask", "Firebase", "Celery", "Redis", "Docker"],
    github: "https://github.com/shezann/reciplan",
    githubBe: "https://github.com/shezann/reciplan-backend",
    icon: "🍳",
  },
  {
    title: "Deco – AR Interior Design Platform",
    description:
      <>
        A <strong>Three.js/React</strong> web app enabling real-time{" "}
        <strong>GLTF</strong> furniture import with drag, rotate, and scale
        placement on a 3D floor plane, powered by a{" "}
        <strong>Hunyuan3D</strong> image-to-3D generation pipeline. Includes{" "}
        <strong>LiDAR</strong> point-cloud streaming and visualization
        experiments in <strong>Python</strong>, <strong>Open3D</strong>, and{" "}
        <strong>ROS2</strong>.
      </>,
    tech: ["React", "Three.js", "Python", "Open3D", "ROS2", "GLTF"],
    icon: "🏠",
  },
  {
    title: "SauceFamilia - Music Submission Platform",
    description:
      "A web platform for music producers to manage accounts and automate music file submissions with integrated payment processing.",
    tech: ["Next.js", "Supabase", "Stripe API"],
    live: "https://saucefamilia-rouge.vercel.app/",
    icon: "🎵",
  },
];

const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

const ExternalLinkIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M14 3h7v7h-2V6.41l-9.29 9.3-1.42-1.42 9.3-9.29H14V3z" />
    <path d="M5 5h6v2H7v10h10v-4h2v6H5V5z" />
  </svg>
);

const NextJsIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M11.572 0c-.176 0-.31.001-.358.007a19.76 19.76 0 0 1-.364.033C7.443.346 4.25 2.185 2.228 5.012a11.875 11.875 0 0 0-2.119 5.243c-.096.659-.108.854-.108 1.747s.012 1.089.108 1.748c.652 4.506 3.86 8.292 8.209 9.695.779.25 1.6.422 2.534.525.363.04 1.935.04 2.299 0 1.611-.178 2.977-.577 4.323-1.264.207-.106.247-.134.219-.158-.02-.013-.9-1.193-1.955-2.62l-1.919-2.592-2.404-3.558a338.739 338.739 0 0 0-2.422-3.556c-.009-.002-.018 1.579-.023 3.51-.007 3.38-.01 3.515-.052 3.595a.426.426 0 0 1-.206.214c-.075.037-.14.044-.495.044H7.81l-.108-.068a.438.438 0 0 1-.157-.171l-.05-.106.006-4.703.007-4.705.072-.092a.645.645 0 0 1 .174-.143c.096-.047.134-.051.54-.051.478 0 .558.018.682.154.035.038 1.337 1.999 2.895 4.361a10760.433 10760.433 0 0 0 4.735 7.17l1.9 2.879.096-.063a12.317 12.317 0 0 0 2.466-2.163 11.944 11.944 0 0 0 2.824-6.134c.096-.66.108-.854.108-1.748 0-.893-.012-1.088-.108-1.747-.652-4.506-3.859-8.292-8.208-9.695a12.597 12.597 0 0 0-2.499-.523A33.119 33.119 0 0 0 11.573 0zm4.069 7.217c.347 0 .408.005.486.047a.473.473 0 0 1 .237.277c.018.06.023 1.365.018 4.304l-.006 4.218-.744-1.14-.746-1.14v-3.066c0-1.982.01-3.097.023-3.15a.478.478 0 0 1 .233-.296c.096-.05.13-.054.499-.054z" />
  </svg>
);

function Projects() {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section id="projects" className="projects">
      <div className="container">
        <div className="section-title">
          <h2 className="gradient-text">Featured Projects</h2>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div
              key={index}
              ref={ref}
              className={`project-card glass-card fade-in ${isVisible ? "visible" : ""}`}
              style={{ transitionDelay: `${index * 0.15}s` }}
            >
              <div className="project-icon">{project.icon}</div>

              <h3>{project.title}</h3>
              <p>{project.description}</p>

              <div className="project-tech">
                {project.tech.map((tech, i) => (
                  <span key={i} className="tech-tag">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="project-links">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    <GitHubIcon />
                    {project.githubBe ? "Front End →" : "GitHub →"}
                  </a>
                )}
                {project.githubBe && (
                  <a
                    href={project.githubBe}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    <GitHubIcon />
                    Back End →
                  </a>
                )}
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    <NextJsIcon />
                    Next.js App →
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;

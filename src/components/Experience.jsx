import { useScrollAnimation } from "../hooks/useScrollAnimation";
import "./Experience.css";

const experiences = [
  {
    title: "Front End Developer Co-op",
    company: "Purolator",
    location: "Mississauga, ON",
    date: "Sep 2025 – Dec 2025",
    bullets: [
      <>
        Reduced bot-driven API requests by <strong>~80%</strong> by integrating
        the <strong>AWS reCAPTCHA SDK</strong> and resolving domain-specific 403
        conflicts with DevOps
      </>,
      <>
        Engineered the first end-to-end site revamps in <strong>2+ years</strong>{" "}
        for the Marketing team, driving <strong>~45% traffic growth</strong>{" "}
        through a modern <strong>Drupal CMS</strong> overhaul with{" "}
        <strong>Bootstrap 4</strong>
      </>,
    ],
    tech: ["Drupal", "Bootstrap 4", "JavaScript", "AWS reCAPTCHA"],
  },
  {
    title: "Associate Front-End Developer",
    company: "Sun Life",
    location: "Toronto, ON",
    date: "Jan 2025 – Apr 2025",
    bullets: [
      <>
        Delivered a live <strong>Google Lighthouse</strong> performance
        presentation to <strong>100+ developers</strong>
      </>,
      <>
        Shipped a regression monitoring dashboard tracking <strong>FCP</strong>,{" "}
        <strong>LCP</strong>, and <strong>TTI</strong> across production builds
      </>,
    ],
    tech: ["React", "Google Lighthouse", "Performance Monitoring"],
  },
  {
    title: "Software Developer",
    company: "Viral Nation",
    location: "Toronto, ON",
    date: "Jan 2023 – Apr 2023",
    bullets: [
      <>
        Engineered the customer-facing <strong>TechLabs</strong> platform using{" "}
        <strong>React</strong> and <strong>REST APIs</strong> to integrate{" "}
        <strong>50+</strong> AI-powered content creation tools
      </>,
      <>
        Maintained and debugged <strong>3</strong> internal{" "}
        <strong>TypeScript/React</strong> platforms, resolving cross-functional
        tickets through agile sprint cycles
      </>,
    ],
    tech: ["React", "TypeScript", "REST APIs", "GitLab CI"],
  },
  {
    title: "React Native Software Developer",
    company: "OANDA",
    location: "Toronto, ON",
    date: "Sep 2021 – Aug 2022",
    bullets: [
      <>
        Engineered a <strong>React Native/TypeScript</strong> mobile portfolio
        viewer with real-time forex and crypto streaming via{" "}
        <strong>Apollo GraphQL</strong> for <strong>47,000+</strong> traders
      </>,
      <>
        Debugged and resolved <strong>Jira</strong> tickets across{" "}
        <strong>3 React Native</strong> trading platforms while maintaining{" "}
        <strong>85% Jest</strong> test coverage
      </>,
    ],
    tech: ["React Native", "TypeScript", "Apollo GraphQL", "Jest"],
  },
  {
    title: "Software Developer",
    company: "OpenText",
    location: "Waterloo, ON",
    date: "Jan 2021 – Apr 2021",
    bullets: [
      <>
        Engineered a <strong>Fuse.js</strong> fuzzy search feature for the{" "}
        <strong>OpenText CSS</strong> component library
      </>,
      <>
        Built a dynamic folder navigation widget in{" "}
        <strong>Angular/Sass</strong> adopted internally across{" "}
        <strong>14,000+</strong> employees
      </>,
    ],
    tech: ["Angular", "Sass", "Fuse.js", "JavaScript"],
  },
];

function Experience() {
  return (
    <section id="experience" className="experience">
      <div className="container">
        <div className="section-title">
          <h2 className="gradient-text">Work Experience</h2>
        </div>

        <div className="timeline">
          {experiences.map((exp, index) => (
            <TimelineItem key={index} experience={exp} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TimelineItem({ experience, index }) {
  const [ref, isVisible] = useScrollAnimation();
  const animationClass = index % 2 === 0 ? "fade-in-right" : "fade-in-left";

  return (
    <div
      ref={ref}
      className={`timeline-item ${animationClass} ${isVisible ? "visible" : ""}`}
    >
      <div className="timeline-card glass-card">
        <div className="job-header">
          <div>
            <h3 className="job-title">{experience.title}</h3>
            <p className="company-name">{experience.company}</p>
          </div>
          <div className="job-meta">
            <p className="job-date">{experience.date}</p>
            <p className="job-location">{experience.location}</p>
          </div>
        </div>

        <ul className="job-bullets">
          {experience.bullets.map((bullet, i) => (
            <li key={i}>{bullet}</li>
          ))}
        </ul>

        <div className="job-tech">
          {experience.tech.map((tech, i) => (
            <span key={i} className="tech-tag">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Experience;

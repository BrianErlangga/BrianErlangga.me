import { useScrollAnimation } from "../hooks/useScrollAnimation";
import "./Skills.css";

const skillCategories = [
  {
    name: "Languages",
    icon: "💻",
    skills: [
      { name: "TypeScript", primary: true },
      { name: "JavaScript", primary: true },
      { name: "Python", primary: true },
      { name: "C++", primary: false },
      { name: "Java", primary: false },
      { name: "Kotlin", primary: false },
      { name: "HTML", primary: true },
      { name: "CSS", primary: true },
    ],
  },
  {
    name: "Frameworks & Libraries",
    icon: "⚛️",
    skills: [
      { name: "React", primary: true },
      { name: "React Native", primary: true },
      { name: "Next.js", primary: true },
      { name: "Angular", primary: false },
      { name: "Apollo GraphQL", primary: true },
      { name: "Three.js", primary: false },
      { name: "Jetpack Compose", primary: false },
    ],
  },
  {
    name: "Tools & Platforms",
    icon: "☁️",
    skills: [
      { name: "AWS", primary: true },
      { name: "Firebase", primary: true },
      { name: "Supabase", primary: true },
      { name: "MongoDB", primary: false },
      { name: "Docker", primary: true },
      { name: "Redis", primary: false },
      { name: "Git", primary: true },
      { name: "Jest", primary: false },
      { name: "CI/CD", primary: false },
      { name: "ROS2", primary: false },
      { name: "Open3D", primary: false },
      { name: "Celery", primary: false },
      { name: "Stripe API", primary: false },
      { name: "OpenAI API", primary: false },
    ],
  },
];

function Skills() {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section id="skills" className="skills">
      <div className="container">
        <div className="section-title">
          <h2 className="gradient-text">Skills & Technologies</h2>
        </div>

        <div
          ref={ref}
          className={`skills-container fade-in ${isVisible ? "visible" : ""}`}
        >
          {skillCategories.map((category, catIndex) => (
            <div
              key={catIndex}
              className="skills-category"
              style={{ transitionDelay: `${catIndex * 0.15}s` }}
            >
              <div className="category-header">
                <div className="category-icon">{category.icon}</div>
                <h3>{category.name}</h3>
              </div>

              <div className="skills-grid">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className={`skill-tag ${skill.primary ? "primary" : ""}`}
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;

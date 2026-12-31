import InteractiveBackground from "./components/InteractiveBackground";
import ScrollIntro from "./components/ScrollIntro";
import SocialLinks from "./components/SocialLinks";
import Entry from "./components/Entry";
import Photos from "./components/Photos";
import ContactForm from "./components/ContactForm";
import { experience, projects, hobbies } from "./content";

function ProjectTitle({ project }) {
  if (project.url) {
    return (
      <a href={project.url} target="_blank" rel="noopener noreferrer">
        {project.title}
      </a>
    );
  } else {
    return <span className="project-title">{project.title}</span>;
  }
}

export default function App() {
  return (
    <>
      <InteractiveBackground />
      <div className="app">
        <ScrollIntro />

        <main className="content">
          <section id="about" className="about">
            <div>
              <h1>Hi, I'm Raghav</h1>
              <p>
                I'm a Computer Science student at the University of Michigan who loves solving
                problems I'm passionate about, especially in software engineering and machine
                learning. I like building things, digging into hard problems, and learning
                something new along the way. Off the screen, you'll find me playing intramural
                pickleball or grubbing at Chipotle.
              </p>
              <SocialLinks />
            </div>
            <img src="/images/raghav.jpg" alt="Raghav Buddhineni" width="132" height="132" />
          </section>

          <section id="experience">
            <h2>Experience</h2>
            {experience.map((job) => (
              <Entry
                key={job.company}
                logo={job.logo}
                title={job.role}
                dates={job.dates}
                company={job.company}
                location={job.location}
              >
                {job.description && <p className="entry-text">{job.description}</p>}
                {job.feature && (
                  <a
                    className="entry-feature"
                    href={job.feature.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img src={job.feature.image} alt="" width="108" height="56" />
                    <span>{job.feature.title}</span>
                  </a>
                )}
              </Entry>
            ))}
          </section>

          <section id="education">
            <h2>Education</h2>
            <Entry
              logo="/images/logos/michigan.png"
              title="University of Michigan"
              dates="Expected 2028"
              company="B.S.E. in Computer Science, Ann Arbor"
            >
              <p className="entry-text">
                <strong>Activities:</strong> Kappa Theta Pi (Professional Technology Fraternity),
                Tech4SocialGood, Michigan Ross Tech Plus Consulting
              </p>
              <p className="entry-text">
                <strong>Coursework:</strong> Data Structures and Algorithms, Object-Oriented
                Programming, Computer Organization, Discrete Math
              </p>
            </Entry>
          </section>

          <section id="projects">
            <h2>Projects</h2>
            <ul className="projects">
              {projects.map((project) => (
                <li key={project.title}>
                  <ProjectTitle project={project} />
                  <p>{project.description}</p>
                </li>
              ))}
            </ul>
          </section>

          <section id="hobbies">
            <h2>My Hobbies</h2>
            <p className="hobbies">{hobbies.join(", ")}</p>
          </section>

          <section id="photos">
            <h2>Photos</h2>
            <Photos />
          </section>

          <section id="contact">
            <h2>Contact Me</h2>
            <SocialLinks />
            <ContactForm />
          </section>
        </main>
      </div>
    </>
  );
}

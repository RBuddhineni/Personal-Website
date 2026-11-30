import { motion } from "framer-motion";
import Page from "../components/Page";
import { RESUME_URL } from "../routes";

// ─── Add new entries to the TOP of this array (most recent first) ───────────
const experiences = [
  {
    role: "Machine Learning Researcher",
    company: "UMTRI (University of Michigan Transportation Research Institute)",
    location: "Ann Arbor, MI",
    dates: "Jun 2026 – Present",
    bullets: [
      "Under Professor Shan Bao, engineered a multi-stage Python data pipeline (Brave Search API, PRAW) with keyword filtering to collect driver-reported ADAS distraction posts from 65+ automotive forums plus platforms like Reddit and X, running an automated discovery pass to build a 1,900+ record corpus for downstream NLP analysis.",
      "Developed a custom filtering and preprocessing script to deduplicate at the complaint-ID level, clean, normalize, and enrich noisy user-generated data at scale, raising corpus quality for BERTopic/LDA topic modeling of driver distraction and automation complacency patterns; findings presented at the 2026 SURE Showcase.",
    ],
  },
  {
    role: "Senior Technical Analyst - Michigan Ross Tech Plus Consulting",
    company: "Volkswagen Group of America",
    location: "Ann Arbor, MI",
    dates: "Sep 2026 – Present",
    bullets: [
      "Architecting a Power BI analytics MVP for VWGoA's aftermarket parts business, building Power Query/Python ETL pipelines that consolidate 6 disparate data sources spanning 12 years into a unified star-schema data model.",
      "Engineering DAX-driven demand scoring that ranks parts by wholesale sales potential from transaction velocity and price gaps, outputting recommended price bands via a refreshable pipeline projected to cut pricing analysis by 40%.",
    ],
  },
  {
    role: "Software Development Intern",
    company: "Aurus Inc.",
    location: "Norwood, MA",
    dates: "May 2025 – Aug 2025",
    bullets: [
      "Installed OS, software, and encryption keys to conduct security protocols for payment devices used by Fortune 500 retail clients, ensuring end-to-end compliance with deployment and security requirements prior to in-store rollout.",
      "Validated device configurations and ensured compliance with customer SLAs; coordinated technical tasks and project timelines across multiple client accounts, partnering with engineering and support teams to meet deadlines.",
    ],
  },
  {
    role: "Co-Founder",
    company: "WonderBox",
    location: "Nashua, NH",
    dates: "Mar 2023 – Jun 2025",
    bullets: [
      "Co-founded WonderBox, a 501(c)(3) nonprofit combating loneliness among seniors in care homes through personalized care packages and handwritten letters, partnering with local care homes to reach residents facing isolation.",
      "Led distribution of 100+ care boxes, built a team of 75+ volunteers (featured in local press), and spearheaded new chapter development nationwide by recruiting and onboarding student leaders to run local chapters in their communities.",
    ],
  },
];

const slide = (delay = 0) => ({
  initial: { opacity: 0, x: -30 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: false, margin: "-60px" },
  transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] },
});

function ResumeButton() {
  return (
    <a className="btn-maize" href={RESUME_URL} target="_blank" rel="noopener noreferrer">
      View Resume ↗
    </a>
  );
}

export default function Experience() {
  return (
    <Page className="experience">
      <header className="page-head with-action">
        <div>
          <p className="page-kicker">03</p>
          <h1 className="page-title">My Experience</h1>
        </div>
        <ResumeButton />
      </header>

      <motion.div className="edu" {...slide(0)}>
        <div>
          <h2>University of Michigan</h2>
          <p>B.S.E. Computer Science · GPA 3.8 / 4.0</p>
        </div>
        <span className="dates">May 2028</span>
      </motion.div>

      <div className="timeline">
        {experiences.map((exp) => (
          <motion.div key={exp.company} className="tl-entry" {...slide(0.05)}>
            <span className="tl-dot" />
            <div className="tl-card">
              <div className="tl-top">
                <h2>{exp.role}</h2>
                <span className="dates">{exp.dates}</span>
              </div>
              <p className="tl-company">
                {exp.company} · {exp.location}
              </p>
              <ul>
                {exp.bullets.map((b, j) => <li key={j}>{b}</li>)}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div className="resume-cta" {...slide(0)}>
        <p>Want the full picture?</p>
        <ResumeButton />
      </motion.div>
    </Page>
  );
}

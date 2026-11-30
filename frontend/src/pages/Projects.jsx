import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Page from "../components/Page";
import { isTyping } from "../routes";

const projects = [
  {
    title: "AI Bee Varroa Mite Detector",
    image: "/images/BeeCard.png",
    imagePosition: "center",
    category: "Machine Learning · Computer Vision",
    description:
      "A computer-vision CNN model that detects Varroa mites on honey bees with high accuracy.",
    tags: "Python · TensorFlow · Keras",
    link: "https://github.com/RBuddhineni/ML-Bee-Research",
  },
  {
    title: "AI Face Detector",
    image: "/images/FaceDetect.png",
    imagePosition: "center 30%",
    category: "Machine Learning · Computer Vision",
    description: "Face Detection using Machine Learning Models: OpenCV and Mediapipe",
    tags: "Python · OpenCV · Mediapipe",
    link: "https://github.com/RBuddhineni/Face_Detection",
  },
  {
    title: "Personal Website",
    image: "/images/PersonalWebsite.png",
    category: "Web",
    description:
      "A modern, responsive personal portfolio website built with React and deployed on Vercel.",
    tags: "React · Vite · Framer Motion",
    link: "https://github.com/RBuddhineni/Personal-Website",
  },
  {
    title: "ScopePlus",
    image: "/images/ScopePlus.png",
    category: "Chrome Extension · AI",
    description:
      "A Chrome extension that scrapes Gradescope submissions and calls the Anthropic API (Claude) to generate personalized diagnostic reports and practice questions targeting each student's weak areas.",
    award: "Best Concept · UMich MDC AI Hackathon",
    tags: "JavaScript · Firebase · Anthropic API",
    link: "https://github.com/RBuddhineni",
    status: "In progress",
  },
  {
    title: "FratMap",
    image: "/images/FratMap.png",
    imagePosition: "left center",
    category: "Mobile App",
    description:
      "A cross-platform mobile social app for college nightlife — featuring event discovery, friend grouping, live location sharing, and real-time coordination.",
    award: "Selected for V1 Demo Day",
    tags: "Swift · Firebase · Twilio · Google Maps API",
    link: "https://github.com/RBuddhineni",
    status: "In progress",
  },
  {
    title: "Yost Facilities Dashboard",
    image: "/images/Yost.png",
    category: "Dashboard · Client Work",
    description:
      "A lightweight, client-only dashboard for Yost Facilities staff to monitor facility check-ins. Aggregates data from four sectors (Ice Quality Reports, Softball Therapy Pool Checks, Fisher Therapy Pool Checks, Yost Ice Depth Checks) via published Google Sheets JSON endpoints — no backend or database required.",
    tags: "JavaScript · Google Sheets API · HTML/CSS",
    status: "Private",
  },
];

const pad = (n) => String(n + 1).padStart(2, "0");

export default function Projects() {
  const [active, setActive] = useState(0);
  const p = projects[active];

  // ↑ / ↓ flip through projects (← / → still switch pages).
  useEffect(() => {
    const onKey = (e) => {
      if (isTyping(e)) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActive((i) => (i + 1) % projects.length);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActive((i) => (i - 1 + projects.length) % projects.length);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <Page className="projects">
      <div className="work">
        <aside className="work-index">
          <p className="work-label">Projects</p>
          <ol>
            {projects.map((proj, i) => (
              <li key={proj.title}>
                <button
                  className={`work-item${i === active ? " active" : ""}`}
                  onClick={() => setActive(i)}
                >
                  <span className="num">{pad(i)}</span>
                  {proj.title}
                </button>
              </li>
            ))}
          </ol>
          <p className="work-hint">
            <kbd>↑</kbd> <kbd>↓</kbd> to browse
          </p>
        </aside>

        <AnimatePresence mode="wait">
          <motion.article
            key={p.title}
            className="work-feature"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <a
              className={`work-image${p.link ? "" : " static"}`}
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => !p.link && e.preventDefault()}
            >
              <img
                src={p.image}
                alt={p.title}
                style={{ objectPosition: p.imagePosition || "center top" }}
              />
              {p.status && (
                <span className={`work-badge ${p.status === "Private" ? "private" : ""}`}>
                  {p.status}
                </span>
              )}
            </a>

            <div className="work-meta">
              <div>
                <p className="work-category">{p.category}</p>
                <h2 className="work-title">{p.title}</h2>
              </div>
              <div className="work-side">
                {p.award && <p className="work-award">{p.award}</p>}
                <p>{p.tags}</p>
              </div>
            </div>

            <p className="work-desc">{p.description}</p>

            {p.link ? (
              <a className="work-link" href={p.link} target="_blank" rel="noopener noreferrer">
                View project ↗
              </a>
            ) : (
              <p className="work-link muted">Private client project</p>
            )}
          </motion.article>
        </AnimatePresence>
      </div>
    </Page>
  );
}

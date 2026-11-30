import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Page from "../components/Page";
import ScrollIntro from "../components/ScrollIntro";
import ContactForm from "../components/ContactForm";
import { PAGES, RESUME_URL, visit } from "../routes";

const fade = (delay) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.4 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function Home() {
  const landOnBanner = () => {
    const banner = document.getElementById("banner");
    window.scrollTo({
      top: visit.leftHome && banner ? banner.offsetTop : 0,
      behavior: "instant",
    });
  };

  return (
    <Page className="home" onMount={landOnBanner}>
      <ScrollIntro />

      <section id="banner" className="banner">
        <motion.p className="banner-eyebrow" {...fade(0)}>
          Computer Science · University of Michigan
        </motion.p>

        <motion.h1 className="banner-name" {...fade(0.08)}>
          <span className="first">Raghav</span>
          <span className="last">Buddhineni</span>
        </motion.h1>

        <motion.div className="banner-rule" {...fade(0.16)} />

        <motion.nav className="banner-tabs" {...fade(0.24)}>
          {PAGES.slice(1).map((p, i) => (
            <Link key={p.path} to={p.path} className="banner-tab">
              <span className="num">0{i + 1}</span>
              {p.label}
            </Link>
          ))}
          <a className="banner-tab" href={RESUME_URL} target="_blank" rel="noopener noreferrer">
            <span className="num">0{PAGES.length}</span>
            Resume ↗
          </a>
        </motion.nav>

        <motion.p className="banner-hint" {...fade(0.4)}>
          use <kbd>←</kbd> <kbd>→</kbd> to move between pages
        </motion.p>

        <a href="#contact" className="banner-scroll">
          Contact <span>↓</span>
        </a>
      </section>

      <section id="contact" className="home-contact">
        <ContactForm />
      </section>
    </Page>
  );
}

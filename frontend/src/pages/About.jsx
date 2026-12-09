import { motion } from "framer-motion";
import Page from "../components/Page";

const rise = (delay = 0, x = 0) => ({
  initial: { opacity: 0, y: x ? 0 : 20, x },
  whileInView: { opacity: 1, y: 0, x: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function About() {
  return (
    <Page className="about">
      <header className="page-head">
        <p className="page-kicker">01</p>
        <h1 className="page-title">About</h1>
      </header>

      <div className="about-grid">
        <motion.div className="about-photos" {...rise(0.05, -30)}>
          <div className="photo-frame">
            <img src="/images/Raghav_Buddhineni_Photo.png" alt="Raghav Buddhineni" className="contain" />
          </div>
        </motion.div>

        <motion.div className="about-text" {...rise(0.12, 30)}>
          <p>
            I'm a <em>Computer Science</em> student at the <em>University of Michigan</em> who
            loves solving problems I'm passionate about, especially in <em>software
            engineering</em> and <em>machine learning</em>. I like building things, digging into
            hard problems, and learning something new along the way. Off the screen, you'll find
            me playing intramural pickleball or grubbing at Chipotle.
          </p>
        </motion.div>
      </div>
    </Page>
  );
}

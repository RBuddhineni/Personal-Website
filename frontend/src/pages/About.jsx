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
          <div className="photo-frame">
            <img src="/images/tennis.png" alt="Raghav playing tennis" />
          </div>
        </motion.div>

        <motion.div className="about-text" {...rise(0.12, 30)}>
          <p>
            My name is Raghav Buddhineni, and I grew up in <em>Nashua, New Hampshire</em>, where I
            attended Nashua High School South and discovered how much I enjoy building things
            and competing. Through DECA, robotics, and my nonprofit WonderBox, I learned that
            I like creating solutions that help people and taking on challenges that actually
            matter. A lot of who I am today comes from the community I had back home and the
            experiences that pushed me to grow.
          </p>
          <p>
            I am now a <em>Computer Science</em> student at the <em>University of Michigan</em>,
            where I have met some of the most driven and like minded people I have ever been
            around. Whether it is through classes, clubs, or late night conversations in
            West Quad, I am constantly surrounded by people who want to build, innovate,
            and make an impact. Being here has pushed me to think bigger, improve my skills,
            and explore new ideas every day.
          </p>
          <p>
            Right now I am exploring opportunities in <em>software development</em>,{" "}
            <em>artificial intelligence</em>, and <em>tech consulting</em>. I want to work in a
            space where I can combine technical problem solving with creativity and real world
            impact, whether that comes from working at a startup, joining a team in industry, or
            creating something of my own.
          </p>
        </motion.div>
      </div>
    </Page>
  );
}

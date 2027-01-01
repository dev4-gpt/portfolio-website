import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';

const ParallaxHero = () => {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const atmosphereY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const frameY = useTransform(scrollYProgress, [0, 1], [0, 76]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 36]);
  return (
    <section ref={ref} className="depth-hero" aria-label="Introduction">
      <motion.div className="depth-hero-atmosphere" aria-hidden="true" style={reduced ? {} : { y: atmosphereY }} />
      <div className="depth-hero-inner">
        <motion.div className="depth-hero-copy" style={reduced ? {} : { y: contentY }}>
          <p className="depth-eyebrow">Aryaman Singh Dev</p>
          <h1>Applied AI.<br /><em>Built to work.</em></h1>
          <p className="depth-hero-description">AI engineer and product builder. M.S. in Artificial Intelligence from Penn State. I build agentic systems, applied AI products and dependable ML workflows, and won Best Use of MongoDB at the c0mpiled-15 hackathon.</p>
          <div className="depth-actions">
            <a href="#projects" className="depth-button depth-button-primary">Explore my work <ArrowDown size={18} aria-hidden="true" /></a>
            <a href="#contact" className="depth-button">Get in touch <ArrowUpRight size={18} aria-hidden="true" /></a>
            <a href="/Aryaman_Dev_Resume.pdf" target="_blank" rel="noopener noreferrer" className="depth-button">Resume (PDF) <ArrowUpRight size={18} aria-hidden="true" /></a>
          </div>
        </motion.div>
        <div className="depth-portrait-stage">
          <motion.div className="depth-portrait-back" aria-hidden="true" style={reduced ? {} : { y: frameY }} />
          <motion.figure className="depth-portrait" style={reduced ? {} : { y: portraitY }}>
            <img src="/profile-photo.jpg" alt="Aryaman Singh Dev" fetchPriority="high" />
            <figcaption>Applied AI · Agentic systems · Product engineering</figcaption>
          </motion.figure>
        </div>
      </div>
    </section>
  );
};

export default ParallaxHero;

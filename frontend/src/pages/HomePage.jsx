import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import ParallaxHero from '../components/ParallaxHero';
import CameraJourney from '../components/CameraJourney';
import HorizontalSkills from '../components/HorizontalSkills';
import AboutSnapshot from '../components/AboutSnapshot';
import WorkExperience from '../components/WorkExperience';
import FeaturedProjects from '../components/FeaturedProjects';
import PlatformCards from '../components/PlatformCards';
import FAQ from '../components/FAQ';
import WritingPreview from '../components/WritingPreview';
import ContactSection from '../components/ContactSection';

const DepthChapter = ({ children, tone, className = '' }) => {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [-64, 64]);
  return (
    <div ref={ref} className={`depth-chapter depth-${tone} ${className}`}>
      <motion.div className="depth-chapter-light" aria-hidden="true" style={reduced ? {} : { y }} />
      <div className="depth-chapter-content">{children}</div>
    </div>
  );
};

const HomePage = () => {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  return (
    <main className="home-page depth-home">
      {!reduced && <motion.div className="depth-progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />}
      <ParallaxHero />
      <CameraJourney />
      <DepthChapter tone="projects"><FeaturedProjects /></DepthChapter>
      <DepthChapter tone="experience"><WorkExperience /></DepthChapter>
      <DepthChapter tone="skills"><HorizontalSkills /><AboutSnapshot /></DepthChapter>
      <DepthChapter tone="writing"><WritingPreview /><PlatformCards /><FAQ /></DepthChapter>
      <DepthChapter tone="contact"><ContactSection /></DepthChapter>
      <footer className="footer">
        <div>© 2026 Aryaman Singh Dev</div>
        <a href="#root" className="depth-back-top">Back to top ↑</a>
      </footer>
    </main>
  );
};

export default HomePage;

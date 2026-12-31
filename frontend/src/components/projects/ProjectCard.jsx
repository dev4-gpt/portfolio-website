import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const ProjectCard = ({ project, flagship = false }) => {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const imageY = useTransform(scrollYProgress, [0, 1], [-22, 22]);
  const frameY = useTransform(scrollYProgress, [0, 1], [12, -12]);

  return (
    <article ref={ref} className={`depth-project ${flagship ? 'depth-project-flagship' : ''}`}>
      <div className="depth-project-visual">
        <motion.div className="depth-project-photo" style={reduced ? {} : { y: imageY }}>
          <img src={project.image} alt="" loading="lazy" decoding="async" />
        </motion.div>
        <motion.div className="depth-project-frame" aria-hidden="true" style={reduced ? {} : { y: frameY }} />
      </div>
      <div className="depth-project-copy">
        <p className="depth-eyebrow">{project.category}</p>
        <h3>{project.title}</h3>
        {project.vertical && <Link className="depth-project-vertical" to="/veloce">{project.vertical}</Link>}
        <p className="depth-project-description">{project.description}</p>
        <div className="depth-project-links">
          {(project.links || (project.link ? [{ label: 'View project', url: project.link }] : [])).map(link => (
            link.url.startsWith('/')
              ? <Link key={link.url} to={link.url}>{link.label}<ArrowRight size={15} aria-hidden="true" /></Link>
              : <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">{link.label}<ArrowUpRight size={15} aria-hidden="true" /></a>
          ))}
        </div>
      </div>
    </article>
  );
};


export default ProjectCard;

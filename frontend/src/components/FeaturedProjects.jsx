import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

import { selectedProjects } from '../data/selectedProjects';

const projects = selectedProjects.slice(0, 6);

const ProjectCard = ({ project }) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <motion.div
      ref={ref}
      className="project-card"
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
    >
      <div className="project-image">
        <img src={project.image} alt={project.title} />
      </div>
      <div className="project-overlay" />
      <div className="project-category">{project.category}</div>
      <div className="project-content">
        <h3 className="project-title">{project.title}</h3>
        <p className="project-description">{project.description}</p>
        {project.links?.[0] && (project.links[0].url.startsWith('/')
          ? <Link className="featured-project-link" to={project.links[0].url}>{project.links[0].label} <ArrowRight size={15} aria-hidden="true" /></Link>
          : <a className="featured-project-link" href={project.links[0].url} target="_blank" rel="noopener noreferrer">{project.links[0].label} <ArrowRight size={15} aria-hidden="true" /></a>)}
      </div>
    </motion.div>
  );
};

const FeaturedProjects = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="section-container featured-projects" id="projects">
      <motion.div
        ref={ref}
        className="section-header"
        initial={{ opacity: 0, y: 50 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        <h2 className="section-title">Featured Projects</h2>
        <p className="section-subtitle" style={{ fontStyle: 'italic' }}>
          Selected AI products and evaluated systems — with code, demos, and benchmark evidence.
        </p>
      </motion.div>

      <div className="projects-grid">
        <div className="project-row full">
          <ProjectCard project={projects[0]} />
        </div>
        <div className="project-row split">
          <ProjectCard project={projects[1]} />
          <ProjectCard project={projects[2]} />
        </div>
        <div className="project-row full">
          <ProjectCard project={projects[3]} />
        </div>
        <div className="project-row split">
          <ProjectCard project={projects[4]} />
          <ProjectCard project={projects[5]} />
        </div>
      </div>

      <Link to="/projects" className="browse-all">
        Browse All Projects <ArrowRight size={16} />
      </Link>
    </section>
  );
};

export default FeaturedProjects;
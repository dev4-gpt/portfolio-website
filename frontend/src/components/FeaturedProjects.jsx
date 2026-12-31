import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { selectedProjects } from '../data/selectedProjects';
import ProjectCard from './projects/ProjectCard';

const projects = selectedProjects.slice(0, 9);

const FeaturedProjects = () => (
  <section className="section-container featured-projects depth-featured" id="projects">
    <div className="section-header depth-section-heading">
      <h2 className="section-title">Selected work</h2>
      <p className="section-subtitle">AI products and evaluated systems, with code, demos and benchmark evidence.</p>
    </div>
    <div className="depth-project-grid">
      {projects.map((project, index) => <ProjectCard key={project.title} project={project} flagship={index === 0} />)}
    </div>
    <Link to="/projects" className="depth-button depth-all-projects">Explore all projects <ArrowRight size={18} aria-hidden="true" /></Link>
  </section>
);

export default FeaturedProjects;

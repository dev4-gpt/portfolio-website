import { ArrowUpRight } from 'lucide-react';

import careerExperience from '../data/careerExperience';

const WorkExperience = () => (
  <section className="section-container" id="experience">
    <div className="section-header">
      <h2 className="section-title">Experience &amp; research</h2>
      <p className="section-subtitle">Graduate research, industry internships and applied AI work.</p>
    </div>

    <ol className="career-timeline">
      {careerExperience.map((job) => (
        <li className="career-item" key={`${job.company}-${job.role}`}>
          <div className="career-when">
            <p className="career-period">{job.period}</p>
            <p>{job.location}</p>
          </div>
          <div className="career-what">
            <h3>{job.role}</h3>
            <p className="career-company">{job.company}</p>
            <p className="career-context">{job.context}</p>
            <ul>
              {job.achievements.map((line) => <li key={line}>{line}</li>)}
            </ul>
            {job.link && (
              <a href={job.link.url} target="_blank" rel="noopener noreferrer">
                {job.link.label}<ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
          </div>
        </li>
      ))}
    </ol>
  </section>
);

export default WorkExperience;

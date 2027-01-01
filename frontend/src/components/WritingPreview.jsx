import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import WritingCard from './WritingCard';
import { writings } from '../data/writings';

const previews = ['marketmind', 'jobs'].map((id) => writings.find((w) => w.id === id));

const WritingPreview = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="section-container">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 50 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        <div className="section-header">
          <h2 className="section-title">Writing & Ideas</h2>
          <p className="section-subtitle">
            From AI research to culture — essays that make you think.
          </p>
        </div>

        <div className="writing-grid">
          {previews.map((writing, index) => (
            <WritingCard key={writing.id} writing={writing} delay={index * 0.1} />
          ))}
        </div>

        <Link to="/writing" className="browse-all">
          Browse All Writing <ArrowRight size={16} />
        </Link>
      </motion.div>
    </section>
  );
};

export default WritingPreview;
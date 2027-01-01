import { motion } from 'framer-motion';

const WritingCard = ({ writing, delay }) => (
  <motion.div
    className="writing-card"
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
  >
    <div className="writing-image">
      <img src={writing.image} alt={writing.title} />
    </div>
    <div className="writing-content">
      <div className="writing-meta">
        <span className="writing-date">{writing.date}</span>
      </div>
      <h3 className="writing-title">{writing.title}</h3>
      <p className="writing-excerpt">{writing.excerpt}</p>
      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '16px' }}>
        {writing.links.map((link) => (
          <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" className="platform-badge">
            {link.label} ↗
          </a>
        ))}
      </div>
    </div>
  </motion.div>
);

export default WritingCard;

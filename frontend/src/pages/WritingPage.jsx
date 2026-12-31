import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useState } from 'react';

const writings = [
  {
    title: 'How Veloce AgenticOS is put together',
    platform: 'Medium',
    date: 'Dec 2026',
    excerpt: 'One host for context, approval and money, with separate products around it.',
    image: '/diagrams/veloce.svg',
    url: 'https://medium.com/@aryamandev.college/how-veloce-agenticos-is-put-together-5515703a0963',
    category: 'AI',
  },
  {
    title: 'How a change you can\'t see took an image classifier from 70% to 0%',
    platform: 'Medium',
    date: 'Dec 2026',
    excerpt: 'Adversarial attacks on ResNet-34, and which of them carried over to a second model.',
    image: '/diagrams/adversarial.svg',
    url: 'https://medium.com/@aryamandev.college/how-a-change-you-cant-see-took-an-image-classifier-from-70-to-0-532d863c0f73',
    category: 'Research',
  },
  {
    title: 'The AI proposes, plain code decides',
    platform: 'Substack · Subscribers',
    date: 'Dec 2026',
    excerpt: 'Replanning a field-service day with a team of agents and a rule checker that has no AI in it.',
    image: '/diagrams/dispatchiq.svg',
    url: 'https://aryamandev.substack.com/p/the-ai-proposes-plain-code-decides',
    category: 'AI',
  },
  {
    title: 'I let six AI agents rewrite an LLM\'s slowest function',
    platform: 'Medium',
    date: 'Dec 2026',
    excerpt: 'A referee they could not touch decided what counted. 7.95x faster on unseen stories110M.',
    image: '/diagrams/tokenforge.svg',
    url: 'https://medium.com/@aryamandev.college/i-let-six-ai-agents-rewrite-an-llms-slowest-function-30bc5aae73f7',
    category: 'AI',
  },
  {
    title: 'Democratizing Alpha: Why Parallel Multi-Agent Systems are the Future of Open-Source Finance',
    platform: 'Substack',
    date: 'May 2026',
    excerpt: 'Why combining LangGraph\'s fan-out architecture with Groq\'s Llama-3.3 is rendering sequential AI chains obsolete. Building MarketMind with parallel agent orchestration.',
    image: '/diagrams/marketmind.svg',
    url: 'https://open.substack.com/pub/aryamandev/p/democratizing-alpha-why-parallel?r=q7npe&utm_campaign=post-expanded-share&utm_medium=post%20viewer',
    category: 'AI',
  },
  {
    title: 'Building a Real-Time Multi-Agent Financial Analyst with LangGraph and Llama 3',
    platform: 'Medium',
    date: 'May 2026',
    excerpt: 'From monolithic prompts to multi-agent microservices. How parallel execution and fan-out/fan-in patterns enable institutional-grade analysis in under 5 seconds.',
    image: '/diagrams/marketmind.svg',
    url: 'https://medium.com/@aryamandev.college/building-a-real-time-multi-agent-financial-analyst-with-langgraph-and-llama-3-92591f7525ca',
    category: 'AI',
  },
  {
    title: 'How I Built an AI-Powered Job Application Machine and Saved 30 Hours Per Week',
    platform: 'Medium',
    date: 'Apr 2026',
    excerpt: 'End-to-end n8n automation pipeline that screens 847 jobs, filters 72% automatically, and generates tailored applications. From data ingestion to smart deduplication.',
    image: '/diagrams/job-automation.svg',
    url: 'https://medium.com/@aryamandev.college/how-i-built-an-ai-powered-job-application-machine-and-saved-30-hours-per-week-1db7021e56c2',
    category: 'Product',
  },
  {
    title: 'Applying Statistical NLP Concepts to Video-Based Threat Detection',
    platform: 'Medium',
    date: 'Apr 2026',
    excerpt: 'Treating video frames as word sequences. How Conv-LSTM and Bi-LSTM architectures enable temporal modeling for real-time threat detection through sequence modeling.',
    image: '/diagrams/video-threat.svg',
    url: 'https://medium.com/@aryamandev.college/applying-statistical-nlp-concepts-to-video-based-threat-detection-6e51f655b3af',
    category: 'Research',
  },
  {
    title: 'AgenticOS V1: A Local-First Command Center for Agents, Memory, Content, Research and Work',
    platform: 'Medium',
    date: 'Jul 2026',
    excerpt: 'Most AI tools are still trapped in chat windows. I wanted something closer to a private operating layer for real work.',
    image: '/diagrams/veloce.svg',
    url: 'https://medium.com/@aryamandev.college/agenticos-v1-a-local-first-command-center-for-agents-memory-content-research-work-and-more-095eec255d17',
    category: 'Product',
  },
  {
    title: 'What if all your AI tools had one home?',
    platform: 'Substack',
    date: 'Jul 2026',
    excerpt: 'AgenticOS is my attempt to turn scattered AI tools into one private mission control system.',
    image: '/diagrams/veloce.svg',
    url: 'https://aryamandev.substack.com/p/what-if-all-your-ai-tools-had-one',
    category: 'Product',
  },
  {
    title: 'Self-Hosted n8n Job Application Automation',
    platform: 'Substack',
    date: 'Apr 2026',
    excerpt: 'Deployed on DigitalOcean with a custom domain, automated with Google Sheets and Gmail.',
    image: '/diagrams/job-automation.svg',
    url: 'https://aryamandev.substack.com/p/self-hosted-n8n-job-application-automation',
    category: 'Product',
  },
  {
    title: 'From Words to Motion',
    platform: 'Substack',
    date: 'Apr 2026',
    excerpt: 'Rethinking NLP for threat detection.',
    image: '/diagrams/video-threat.svg',
    url: 'https://aryamandev.substack.com/p/from-words-to-motion',
    category: 'Research',
  },
  {
    title: 'Multi-Provider Claude Code Router',
    platform: 'Medium',
    date: 'Mar 2026',
    excerpt: 'A Claude Code router across NVIDIA, OpenRouter and Ollama on macOS.',
    image: '/diagrams/claude-router.svg',
    url: 'https://medium.com/@aryamandev.college/multi-provider-claude-code-router-6c11e36551c4',
    category: 'AI',
  },
];

const filters = ['All', 'AI', 'Research', 'Product'];

const WritingPage = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const filteredWritings = activeFilter === 'All'
    ? writings
    : writings.filter(w => w.category === activeFilter);

  return (
    <div className="writing-page" style={{ paddingTop: '120px' }}>
      <section className="section-container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="section-header">
            <h1 className="section-title" style={{ fontSize: 'clamp(48px, 8vw, 80px)' }}>Writing & Ideas</h1>
            <p className="section-subtitle">
              Essays on AI, technology, and culture — making complex ideas accessible
            </p>
          </div>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '60px' }}>
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                style={{
                  padding: '10px 24px',
                  background: activeFilter === filter ? '#C9A96E' : 'rgba(26, 24, 20, 0.6)',
                  border: `1px solid ${activeFilter === filter ? '#C9A96E' : 'rgba(201, 169, 110, 0.2)'}`,
                  borderRadius: '8px',
                  color: activeFilter === filter ? '#0D0C0B' : '#F0EDE8',
                  fontWeight: '600',
                  fontSize: '14px',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                }}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="writing-grid">
            {filteredWritings.map((writing, index) => (
              <motion.a
                key={writing.url}
                href={writing.url}
                target="_blank"
                rel="noopener noreferrer"
                className="writing-card"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="writing-image">
                  <img src={writing.image} alt={writing.title} />
                </div>
                <div className="writing-content">
                  <div className="writing-meta">
                    <span className="platform-badge">{writing.platform}</span>
                    <span className="writing-date">{writing.date}</span>
                  </div>
                  <h3 className="writing-title">{writing.title}</h3>
                  <p className="writing-excerpt">{writing.excerpt}</p>
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </section>

      <footer className="footer">
        <div>© 2025 Aryaman Singh Dev</div>
        <div>Built with intention</div>
      </footer>
    </div>
  );
};

export default WritingPage;
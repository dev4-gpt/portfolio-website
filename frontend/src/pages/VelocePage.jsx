import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { hostCapabilities, verticals } from '../data/veloceVerticals';

const KEY_STEPS = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };

const VelocePage = () => {
  const [activeId, setActiveId] = useState(verticals[0].id);
  const tabs = useRef({});
  const active = verticals.find((v) => v.id === activeId);

  const handleKeyDown = (event) => {
    const step = KEY_STEPS[event.key];
    if (!step) return;
    event.preventDefault();
    const index = verticals.findIndex((v) => v.id === activeId);
    const next = verticals[(index + step + verticals.length) % verticals.length];
    setActiveId(next.id);
    tabs.current[next.id].focus();
  };

  return (
    <div className="veloce-page">
      <section className="section-container">
        <h1 className="section-title veloce-title">Veloce AgenticOS</h1>
        <p className="veloce-lead">
          One operator workspace for agent work: coding agents, organizational context, model routing and
          human approval. Products stay separate and connect to a shared host. I am building it now, and
          each part below is marked with how far it has got.
        </p>
        <h2 className="veloce-heading">The shared host</h2>
        <div className="veloce-grid">
          {hostCapabilities.map((item) => (
            <article key={item.title} className="veloce-card">
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-container">
        <h2 className="veloce-heading">Verticals</h2>
        <div className="veloce-tabs" role="tablist" aria-label="Veloce verticals" onKeyDown={handleKeyDown}>
          {verticals.map((v) => (
            <button
              key={v.id}
              ref={(node) => { tabs.current[v.id] = node; }}
              role="tab"
              id={`tab-${v.id}`}
              aria-selected={v.id === activeId}
              aria-controls="vertical-panel"
              tabIndex={v.id === activeId ? 0 : -1}
              onClick={() => setActiveId(v.id)}
              type="button"
            >
              {v.name}
            </button>
          ))}
        </div>

        <div className="veloce-panel" role="tabpanel" id="vertical-panel" aria-labelledby={`tab-${active.id}`}>
          <span className="veloce-stage">{active.stage}</span>
          <h3>{active.name}</h3>
          <p>{active.summary}</p>
          {active.working.length > 0 && (
            <>
              <h4>Working now</h4>
              <ul>{active.working.map((item) => <li key={item}>{item}</li>)}</ul>
            </>
          )}
          <h4>Next</h4>
          <p>{active.next}</p>
          <p className="veloce-stack">{active.stack.join(' · ')}</p>
          <div className="veloce-links">
            {active.links.map((link) => (
              <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">{link.label} ↗</a>
            ))}
          </div>
        </div>

        <a href="https://veloceos.tech" className="browse-all" target="_blank" rel="noopener noreferrer">Visit veloceos.tech ↗</a>
        <Link to="/projects" className="browse-all">All projects →</Link>
      </section>
    </div>
  );
};

export default VelocePage;

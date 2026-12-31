import { useEffect, useRef, useState } from 'react';
import { useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
import { Link } from 'react-router-dom';
import { verticals } from '../data/veloceVerticals';

const PANEL_FADE = 0.11;
const stageOf = (id) => verticals.find((v) => v.id === id).stage;

const stops = [
  { eyebrow: 'Flagship', title: 'Go inside Veloce', text: 'A short tour of the operating system.' },
  { eyebrow: 'The shared host', title: 'Veloce AgenticOS', text: 'One operator workspace for agent work, with separate products plugging into a shared host.' },
  { eyebrow: `Forge · ${stageOf('forge')}`, title: 'Forge', text: 'Agent-built tools and optimizers, scored by code and not by the agents that propose them.' },
  { eyebrow: `Studio · ${stageOf('studio')}`, title: 'Studio', text: 'Content drafting for creators, and the first product connected to the host.' },
  { eyebrow: `Growth · ${stageOf('growth')}`, title: 'Growth', text: 'Voice and go-to-market agents for finding and qualifying leads.', more: true },
];

const supportsWebGL = () => {
  try {
    return Boolean(document.createElement('canvas').getContext('webgl2'));
  } catch {
    return false;
  }
};

const CameraJourney = () => {
  const trackRef = useRef(null);
  const hostRef = useRef(null);
  const progressRef = useRef(0);
  const reduced = useReducedMotion();
  const [failed, setFailed] = useState(() => !supportsWebGL());
  const [progress, setProgress] = useState(0);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] });
  const still = reduced || failed;

  useMotionValueEvent(scrollYProgress, 'change', (value) => {
    progressRef.current = value;
    setProgress(Math.round(value * 100) / 100);
  });

  useEffect(() => {
    if (still) return undefined;
    let dispose;
    let cancelled = false;
    import('../lib/journeyScene')
      .then(({ createJourneyScene }) => {
        if (!cancelled) dispose = createJourneyScene(hostRef.current, progressRef);
      })
      .catch((error) => {
        console.error('Camera journey could not start', error);
        setFailed(true);
      });
    return () => {
      cancelled = true;
      dispose?.();
    };
  }, [still]);

  const skip = () => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section ref={trackRef} className={still ? 'journey journey-still' : 'journey'} aria-label="A tour of Veloce AgenticOS">
      <div className="journey-view">
        {!still && <div ref={hostRef} className="journey-canvas" aria-hidden="true" />}
        {!still && <button type="button" className="journey-skip" onClick={skip}>Skip to work</button>}
        {stops.map((stop, index) => {
          const opacity = still ? 1 : Math.max(0, 1 - Math.abs(progress - index / (stops.length - 1)) / PANEL_FADE);
          return (
            <div key={stop.title} className="journey-panel" style={{ opacity, pointerEvents: opacity > 0.5 ? 'auto' : 'none' }}>
              <p className="depth-eyebrow">{stop.eyebrow}</p>
              <h2>{stop.title}</h2>
              <p>{stop.text}</p>
              {stop.more && <Link to="/veloce" className="depth-button" tabIndex={opacity > 0.5 ? 0 : -1}>See all {verticals.length} verticals</Link>}
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default CameraJourney;

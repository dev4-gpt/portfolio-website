import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import '@/App.css';
import './depth.css';
import Navigation from './components/Navigation';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ProjectsPage from './pages/ProjectsPage';
import WritingPage from './pages/WritingPage';
import VelocePage from './pages/VelocePage';
import ScrollToTop from './components/ScrollToTop';

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Router>
        <div className="App">
          <ScrollToTop />
          <Navigation />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/veloce" element={<VelocePage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/writing" element={<WritingPage />} />
          </Routes>
        </div>
      </Router>
    </MotionConfig>
  );
}

export default App;

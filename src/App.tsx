import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ThemeProvider } from './components/ThemeContext';
import { CvProvider } from './components/CvContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { CaseStudyPage } from './pages/CaseStudyPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { AiLabPage } from './pages/AiLabPage';

export default function App() {
  return (
    <ThemeProvider>
      <HashRouter>
        <CvProvider>
          <Layout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/projects/:slug" element={<CaseStudyPage />} />
              <Route path="/experience" element={<ExperiencePage />} />
              <Route path="/ai-automation" element={<AiLabPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Layout>
        </CvProvider>
      </HashRouter>
    </ThemeProvider>
  );
}

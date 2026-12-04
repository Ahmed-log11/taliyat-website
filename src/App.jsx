import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout.jsx';
import LandingPage from './pages/LandingPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import ComingSoon from './pages/ComingSoon.jsx';
import DocumentsPage from './pages/DocumentsPage.jsx';
import BoardMembersPage from './pages/BoardMembersPage.jsx';
import ExecutiveDirectorPage from './pages/ExecutiveDirectorPage.jsx';
import OrgStructurePage from './pages/OrgStructurePage.jsx';

// Every navbar link routes to a real path. For now all non-home routes render
// <ComingSoon /> inside the shared <Layout>. Later, swap each `element` for the
// real page component — nothing else changes.
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/about/strategic-directions" element={<DocumentsPage section="strategy" />} />
        <Route path="/about/general-assembly" element={<ComingSoon />} />
        <Route path="/about/board-members" element={<BoardMembersPage />} />
        <Route path="/about/executive-director" element={<ExecutiveDirectorPage />} />
        <Route path="/about/organizational-structure" element={<OrgStructurePage />} />
        <Route path="/about/team" element={<ComingSoon />} />
        <Route path="/about/license-certificate" element={<DocumentsPage section="license" />} />
        <Route path="/about/commercial-register" element={<ComingSoon />} />
        <Route path="/about/success-partners" element={<ComingSoon />} />
        <Route path="/governance" element={<ComingSoon />} />
        <Route path="/governance/bylaws" element={<DocumentsPage section="bylaws" />} />
        <Route path="/governance/board-minutes" element={<DocumentsPage section="boardMinutes" />} />
        <Route path="/governance/policies" element={<DocumentsPage section="policies" />} />
        <Route path="/programs" element={<ComingSoon />} />
        <Route path="/centers" element={<ComingSoon />} />
        <Route path="/jobs" element={<ComingSoon />} />
        <Route path="/media" element={<ComingSoon />} />
        <Route path="/satisfaction" element={<ComingSoon />} />
        <Route path="/contact" element={<ComingSoon />} />
        <Route path="/partners" element={<ComingSoon />} />
        <Route path="*" element={<ComingSoon />} />
      </Route>
    </Routes>
  );
}

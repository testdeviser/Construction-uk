import { Navigate, Route, Routes, useLocation } from 'react-router';
import Header, { Topbar } from './components/Header';
import Footer from './components/Footer';
import { PageMeta, ScrollManager, ServicesProvider } from './components/common';
import HomePage from './views/HomePage';
import AboutPage from './views/AboutPage';
import ProjectsPage from './views/ProjectsPage';
import ContactPage from './views/ContactPage';
import ServicePage from './views/ServicePage';
import LegalPage from './views/LegalPage';
import BlogPage from './views/BlogPage';
import BlogPostPage from './views/BlogPostPage';
import NotFoundPage from './views/NotFoundPage';
import { privacyPage, termsPage } from './data/legal';
import { pages } from './pages';

// Service pages are listed in pages.js with a `slug` (content in servicePages, data/site.jsx)
const servicePagesList = pages.filter((p) => p.slug);
// Blog articles are listed there with a `post` (content in data/blog.jsx)
const blogPagesList = pages.filter((p) => p.post);

/* Site layout: topbar, header and footer stay on screen; the page in <main> changes with the URL.
   URLs and tab titles live in src/pages.js – add a page there and here. */
export default function App() {
  const { pathname } = useLocation();
  return (
    <ServicesProvider>
      <ScrollManager />
      <PageMeta />
      <Topbar />
      <Header />
      {/* key: a fresh <main> per page so entrance animations replay */}
      <main key={pathname}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<LegalPage data={privacyPage} />} />
          <Route path="/terms-conditions" element={<LegalPage data={termsPage} />} />
          {servicePagesList.map((p) => (
            <Route key={p.path} path={p.path} element={<ServicePage slug={p.slug} />} />
          ))}
          <Route path="/blog" element={<BlogPage />} />
          {blogPagesList.map((p) => (
            <Route key={p.path} path={p.path} element={<BlogPostPage slug={p.post} />} />
          ))}
          <Route path="/index.html" element={<Navigate to="/" replace />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </ServicesProvider>
  );
}

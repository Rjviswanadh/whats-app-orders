import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Home } from './components/Home';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Blog, BlogArticle } from './components/Blog';
import { PrivacyPolicy, TermsOfService, NotFound } from './components/LegalPages';

const Layout = ({children}:{children:React.ReactNode}) => <><Header />{children}<Footer /></>;
function App() {
  return <BrowserRouter><Routes>
    <Route path="/" element={<Home />} />
    <Route path="/blog" element={<Layout><Blog /></Layout>} />
    <Route path="/blog/:slug" element={<Layout><BlogArticle /></Layout>} />
    <Route path="/privacy-policy" element={<Layout><PrivacyPolicy /></Layout>} />
    <Route path="/terms-of-service" element={<Layout><TermsOfService /></Layout>} />
    <Route path="*" element={<NotFound />} />
  </Routes></BrowserRouter>;
}
export default App;

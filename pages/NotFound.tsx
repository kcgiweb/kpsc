import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

const NotFound: React.FC = () => (
  <main className="min-min-h-[340px] md:min-h-[400px] py-20 pt-28 flex items-center justify-center px-4 py-14 md:py-16 text-center">
    <SEO title="Page Not Found" description="The page you are looking for does not exist." noindex />
    <div>
      <p className="text-secondary font-bold tracking-widest uppercase mb-4">404</p>
      <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">Page not found</h1>
      <p className="text-black mb-10">The page you're looking for has moved or doesn't exist.</p>
      <div className="flex flex-wrap gap-4 justify-center">
        <Link to="/" className="px-6 py-3 bg-primary text-white font-bold rounded-full">Go to Home</Link>
        <Link to="/admissions" className="px-6 py-3 border-2 border-primary text-primary font-bold rounded-full">Admissions</Link>
        <Link to="/contact" className="px-6 py-3 border-2 border-primary text-primary font-bold rounded-full">Contact</Link>
      </div>
    </div>
  </main>
);

export default NotFound;

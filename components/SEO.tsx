import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { SITE_URL, getRouteMeta, canonicalPath } from './seoMeta';

interface SEOProps {
  title?: string;
  description?: string;
  name?: string;
  type?: string;
  image?: string;
  noindex?: boolean;
}

const SEO: React.FC<SEOProps> = ({ 
  title, 
  description, 
  name, 
  type, 
  image,
  noindex
}) => {
  const location = useLocation();
  const domain = SITE_URL;
  const url = `${domain}${canonicalPath(location.pathname)}`;
  const routeMeta = noindex ? undefined : getRouteMeta(location.pathname);

  const defaultTitle = "Karnataka Public School";
  const defaultDescription = "Karnataka Public School is a progressive institution committed to academic excellence and holistic development. Ranked among top CBSE schools.";
  const defaultImage = `${domain}/images/og-image.jpg`;
  
  const siteTitle = routeMeta?.title ?? (title ? `${title} | KPS` : defaultTitle);
  const siteDescription = routeMeta?.description ?? description ?? defaultDescription;
  const siteImage = image ? (image.startsWith('http') ? image : `${domain}${image}`) : defaultImage;

  return (
    <Helmet>
      {/* Standard metadata tags */}
      <title>{siteTitle}</title>
      <meta name='description' content={siteDescription} />
      {noindex ? <meta name="robots" content="noindex, follow" /> : <link rel="canonical" href={url} />}

      {/* Open Graph tags for Facebook, LinkedIn, etc. */}
      <meta property="og:title" content={siteTitle} />
      <meta property="og:description" content={siteDescription} />
      <meta property="og:type" content={type || "website"} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={siteImage} />
      <meta property="og:site_name" content={name || "Karnataka Public School"} />

      {/* Twitter tags */}
      <meta name="twitter:creator" content={name || "Karnataka Public School"} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={siteTitle} />
      <meta name="twitter:description" content={siteDescription} />
      <meta name="twitter:image" content={siteImage} />
    </Helmet>
  );
};

export default SEO;

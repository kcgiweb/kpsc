import React from 'react';
import SEO from '../components/SEO';

// Official legal policies for Karnataka Public School.
const CONTACT = '22/1, Chokkanahalli, Hegde Nagar Main Road, Yelahanka Hobli, Bengaluru, Karnataka 560064 - Phone: 9071887788 / 080 29736819 - Email: info@kpscbse.edu.in';

const privacy = [
  ['Who we are', 'Karnataka Public School (KPS), Chokkanahalli, Bengaluru, managed by Akola Education Society, operates www.kpscbse.edu.in.'],
  ['What we collect', 'When you submit an enquiry or admission form we collect the parent or guardian name, phone number, email address, the child\'s name, date of birth and class applied for. We also collect anonymous usage data through Google Analytics.'],
  ['How we use it', 'Only to respond to your enquiry, process admissions, and share school updates you have asked for. We do not sell personal data.'],
  ['Who we share it with', 'Our admissions software provider (Meritto / NoPaperForms), which processes form submissions on our behalf, and Google Analytics for site statistics.'],
  ['Children\'s data', 'Details about a child are collected only from a parent or guardian and only for admissions and school administration.'],
  ['Retention', 'Enquiry data is kept for up to two admission cycles unless the child is admitted, after which school records rules apply.'],
  ['Your rights', 'You may ask to see, correct or delete your data under the Digital Personal Data Protection Act, 2023 by contacting the school office.'],
  ['Contact', CONTACT],
];

const terms = [
  ['Use of this site', 'This website provides information about Karnataka Public School. By using it you agree to these terms.'],
  ['Accuracy', 'We try to keep fees, timings, holidays and results current, but the school office\'s written communication takes precedence over the website.'],
  ['Admissions', 'Submitting an enquiry or application does not guarantee admission. Admissions follow the school\'s published process and CBSE norms.'],
  ['Content', 'Text, photographs and logos on this site belong to the school. Do not reuse them without written permission.'],
  ['External links', 'Links to third-party sites (admissions portal, social media) are governed by those sites\' own terms.'],
  ['Contact', CONTACT],
];

const LegalPage: React.FC<{ kind: 'privacy' | 'terms' }> = ({ kind }) => {
  const isPrivacy = kind === 'privacy';
  const title = isPrivacy ? 'Privacy Policy' : 'Terms of Service';
  const sections = isPrivacy ? privacy : terms;
  return (
    <main className="container mx-auto px-4 py-14 md:py-16 max-w-3xl">
      <SEO
        title={title}
        description={isPrivacy
          ? 'How Karnataka Public School, Bengaluru collects and uses personal data from enquiries and admissions.'
          : 'Terms of use for the Karnataka Public School, Bengaluru website.'}
      />
      <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-10">{title}</h1>
      {sections.map(([h, body]) => (
        <section key={h} className="mb-8">
          <h2 className="text-xl font-serif font-bold text-primary mb-3">{h}</h2>
          <p className="text-black leading-relaxed">{body}</p>
        </section>
      ))}
    </main>
  );
};

export default LegalPage;

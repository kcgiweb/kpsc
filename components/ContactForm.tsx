
import React from 'react';
import MerittoIframeForm from './MerittoIframeForm';

const ContactForm: React.FC<{ title?: string }> = ({ title = "Request Prospectus" }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md border border-gray-200 border-t-4 border-t-primary p-6 md:p-8 min-h-[480px]">
      <h3 className="text-xl font-serif font-bold text-primary mb-6">{title}</h3>
      <MerittoIframeForm />
    </div>
  );
};

export default ContactForm;

import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { usePopup } from '../context/PopupContext';
import { ADMISSION_YEAR } from '../constants';
import MerittoIframeForm from './MerittoIframeForm';

const AdmissionsPopup: React.FC = () => {
  const { isOpen, openPopup, closePopup } = usePopup();
  useEffect(() => {
    if (sessionStorage.getItem('kps_popup_dismissed')) return;
    // Show popup once per session after 10 seconds delay
    const timer = setTimeout(() => {
      openPopup();
    }, 10000);
    
    return () => clearTimeout(timer);
  }, [openPopup]);

  const handleClose = () => {
    sessionStorage.setItem('kps_popup_dismissed', '1');
    closePopup();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg relative overflow-hidden border border-gray-200">
        
        {/* Close Button */}
        <button type="button" 
          onClick={handleClose}
          aria-label="Close admissions dialog"
          className="absolute top-4 right-4 w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 hover:bg-gray-200 hover:text-gray-800 transition-colors z-10"
        >
          <X size={18} />
        </button>

        <div className="flex flex-col md:flex-row">
          {/* Content Side */}
          <div className="w-full p-6 md:p-8">
            <div className="text-center mb-4">
              <span className="bg-secondary/10 text-secondary px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-3 inline-block">Admissions Open {ADMISSION_YEAR}</span>
              <h2 className="text-2xl font-serif font-bold text-primary mb-1">Admission Enquiry {ADMISSION_YEAR}</h2>
              <p className="text-gray-600 text-sm">Enquire Now – {ADMISSION_YEAR} to connect with our admissions team.</p>
            </div>

            <div className="mt-4 min-h-[400px]">
              <MerittoIframeForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdmissionsPopup;

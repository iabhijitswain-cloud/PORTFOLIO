import React from "react";

const SuccessModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      {/* Backdrop with Blur */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative bg-[#0F0F16]/90 border border-white/10 backdrop-blur-xl rounded-2xl p-8 max-w-md w-full shadow-2xl transform transition-all scale-100 animate-[fadeIn_0.3s_ease-out]">
        
        {/* Success Icon Wrapper */}
        <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-violet-500/10 mb-6">
          <svg 
            className="h-8 w-8 text-violet-400" 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={3} 
              d="M5 13l4 4L19 7" 
            />
          </svg>
        </div>

        {/* Text Content */}
        <div className="text-center">
          <h3 className="text-3xl font-bebas text-white mb-2 tracking-wide">
            Message Sent!
          </h3>
          <p className="text-white/60 font-euclid text-sm mb-8">
            Thanks for reaching out. I've received your message and will get back to you shortly.
          </p>

          {/* Action Button */}
          <button
            onClick={onClose}
            className="w-full py-3 px-4 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white rounded-xl font-euclid font-medium transition-all duration-300 shadow-[0_4px_14px_0_rgba(124,58,237,0.3)] hover:shadow-[0_6px_20px_rgba(124,58,237,0.5)] border border-violet-500/20"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default SuccessModal;
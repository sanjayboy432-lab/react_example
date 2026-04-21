import React from 'react';

const WhatsAppButton = ({ message, phoneNumber = "9363174263" }) => {
  // Helper to encode the message for a URL
  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-link"
    >
      <button className="bg-[#25D366] hover:bg-[#128C7E] text-white font-bold py-3 px-6 rounded-lg shadow-lg transition-all transform hover:-translate-y-1 flex items-center gap-2">
        {/* You can insert a WhatsApp icon here */}
        <span>Chat on WhatsApp</span>
      </button>
    </a>
  );
};


export default WhatsAppButton;
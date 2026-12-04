import React from 'react';
import { MessageCircle } from 'lucide-react';
import { WHATSAPP_CONTACT_PHONE } from '../data/constants';

export const FloatingWhatsAppSupport: React.FC = () => {
  const directWhatsAppUrl = `https://wa.me/${WHATSAPP_CONTACT_PHONE}?text=${encodeURIComponent(
    '¡Hola Armando / Estudio Hexagonal! Me gustaría cotizar por teléfono o WhatsApp el diseño de mis empaques y envases de producto artesanal.'
  )}`;

  return (
    <aside aria-label="Atención telefónica y WhatsApp" className="fixed bottom-5 right-5 z-[999] flex flex-col items-end pointer-events-auto">

      {/* Botón flotante verde de WhatsApp */}
      <a
        href={directWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 bg-[#25D366] hover:bg-[#20ba59] active:scale-95 text-white rounded-full shadow-lg hover:shadow-2xl flex items-center justify-center transition-all duration-300 relative group cursor-pointer focus:outline-none focus:ring-4 focus:ring-[#25D366]/40"
        title="Llamar o chatear por WhatsApp con Estudio Hexagonal"
      >
        <MessageCircle className="w-7 h-7 fill-white" />
        
        {/* Pulsing online badge */}
        <span className="absolute top-0 right-0 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-600 border-2 border-white"></span>
        </span>
      </a>

    </aside>
  );
};

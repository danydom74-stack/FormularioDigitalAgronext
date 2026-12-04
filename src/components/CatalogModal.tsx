import React, { useState } from 'react';
import { X, Package } from 'lucide-react';
import { CONTAINER_SPECS } from '../data/constants';
import { ContainerId } from '../types';

interface CatalogModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectContainer: (id: ContainerId) => void;
}

export const CatalogModal: React.FC<CatalogModalProps> = ({
  isOpen,
  onClose,
  onSelectContainer,
}) => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-fadeIn">
      <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={onClose} />

      <div className="relative bg-white rounded-2xl max-w-4xl w-full shadow-2xl border border-stone-200 overflow-hidden z-10 my-8">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-100 bg-[#FAF9F6]">
          <div>
            <h3 className="text-lg font-bold text-[#1A1A1A]">
              Catálogo de Envases de Grado Alimenticio
            </h3>
            <p className="text-xs text-stone-500">
              Contenedores certificados para miel, conservas, salsas y cosmética artesanal.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-stone-200/80 hover:bg-stone-300 text-stone-700 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Catalog Grid */}
        <div className="p-6 sm:p-8 max-h-[75vh] overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {CONTAINER_SPECS.filter((c) => c.id !== 'propio').map((c) => (
            <div
              key={c.id}
              className="border border-stone-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow bg-white flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/10] bg-stone-100 overflow-hidden relative">
                  {!failedImages[c.id] ? (
                    <img
                      src={c.image}
                      alt={c.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [c.id]: true }))
                      }
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-stone-50">
                      <Package className="w-9 h-9 text-[#3A5A40] mb-1.5" />
                      <span className="text-xs font-bold text-[#1A1A1A]">{c.name}</span>
                    </div>
                  )}
                  <div className="absolute top-2 left-2 bg-[#3A5A40] text-white text-[11px] font-bold px-2 py-0.5 rounded">
                    {c.capacities.join(' / ')}
                  </div>
                </div>

                <div className="p-4">
                  <h4 className="text-base font-bold text-[#1A1A1A]">{c.name}</h4>
                  <p className="text-xs text-stone-600 mt-1">{c.description}</p>
                  
                  <div className="mt-3 pt-3 border-t border-stone-100 text-xs space-y-1">
                    <div className="flex justify-between text-stone-500">
                      <span>Material:</span>
                      <span className="font-medium text-[#1A1A1A]">{c.material}</span>
                    </div>
                    <div className="flex justify-between text-stone-500">
                      <span>Tipo de Tapa:</span>
                      <span className="font-medium text-[#1A1A1A]">{c.closureType}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 pt-0">
                <button
                  type="button"
                  onClick={() => {
                    onSelectContainer(c.id);
                    onClose();
                  }}
                  className="w-full py-2 bg-[#3A5A40] text-white text-xs font-bold rounded-lg hover:bg-[#2e4733] transition-colors cursor-pointer text-center"
                >
                  Seleccionar este Envase en Cotizador
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

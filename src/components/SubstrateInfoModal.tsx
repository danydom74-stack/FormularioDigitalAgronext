import React, { useState, useEffect } from 'react';
import { X, Droplets, Sun, Sparkles, ShieldCheck } from 'lucide-react';
import { SubstrateId } from '../types';
import { SUBSTRATES } from '../data/constants';

interface SubstrateInfoModalProps {
  substrateId: SubstrateId | null;
  onClose: () => void;
  onSelectSubstrate?: (id: SubstrateId) => void;
}

export const SubstrateInfoModal: React.FC<SubstrateInfoModalProps> = ({
  substrateId,
  onClose,
  onSelectSubstrate,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [substrateId]);

  if (!substrateId) return null;

  const currentSubstrate = SUBSTRATES.find((s) => s.id === substrateId) || SUBSTRATES[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-fadeIn">
      {/* Sobrecapa oscura translúcida */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Ventana flotante centrada con fondo blanco puro */}
      <div className="relative bg-white rounded-2xl max-w-2xl w-full shadow-2xl border border-stone-200 overflow-hidden z-10 my-8">
        
        {/* Cabecera con Botón de Cierre Claro [ X ] */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-100 bg-[#FAF9F6]">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#3A5A40]"></span>
            <span className="text-xs font-bold uppercase tracking-wider text-[#3A5A40]">
              Muestra Técnica y Soporte de Etiqueta
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-stone-200/80 hover:bg-stone-300 text-stone-700 flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Cerrar modal"
          >
            <X className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>

        {/* Contenido Central */}
        <div className="p-6 sm:p-7 space-y-6 max-h-[80vh] overflow-y-auto">
          
          {/* Foto Fotorrealista en Alta Resolución de la etiqueta pegada en el frasco */}
          <div className="relative rounded-xl overflow-hidden border border-stone-200 aspect-[16/10] bg-stone-100 shadow-inner">
            {!imgFailed ? (
              <img
                src={currentSubstrate.sampleImage}
                alt={`Muestra técnica de etiqueta ${currentSubstrate.name}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
                onError={() => setImgFailed(true)}
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#FAF9F6] to-stone-200">
                <Sparkles className="w-10 h-10 text-[#3A5A40] mb-2" />
                <span className="text-sm font-bold text-[#1A1A1A]">{currentSubstrate.name}</span>
                <span className="text-xs text-stone-600 mt-1">{currentSubstrate.subtitle}</span>
              </div>
            )}
            <div className="absolute bottom-3 left-3 right-3 bg-black/75 backdrop-blur-md rounded-lg px-3.5 py-2 text-white flex items-center justify-between text-xs">
              <span className="font-semibold">{currentSubstrate.name} en Frasco Real</span>
              <span className="font-mono text-amber-300">Resolución 300 DPI</span>
            </div>
          </div>

          {/* Título y Subtítulo */}
          <div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-[#1A1A1A]">
              {currentSubstrate.name}
            </h3>
            <p className="text-sm font-semibold text-[#3A5A40] mt-0.5">
              {currentSubstrate.subtitle}
            </p>
          </div>

          {/* Frase explicativa requerida */}
          <div className="p-4 rounded-xl bg-amber-50/60 border border-amber-200 text-stone-800 text-sm leading-relaxed">
            <p className="font-medium">
              "{currentSubstrate.explanation}"
            </p>
          </div>

          {/* Tabla de Resistencia / Ficha de Rendimiento */}
          <div className="grid grid-cols-3 gap-3 p-4 bg-[#FAF9F6] rounded-xl border border-stone-200">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-bold text-stone-600 mb-1">
                <Droplets className="w-3.5 h-3.5 text-sky-600" />
                <span>Resistencia Agua</span>
              </div>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((lvl) => (
                  <div
                    key={lvl}
                    className={`h-2 flex-1 rounded-full ${
                      lvl <= currentSubstrate.resistance.water ? 'bg-[#3A5A40]' : 'bg-stone-200'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-1.5 text-xs font-bold text-stone-600 mb-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                <span>Resistencia Grasa</span>
              </div>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((lvl) => (
                  <div
                    key={lvl}
                    className={`h-2 flex-1 rounded-full ${
                      lvl <= currentSubstrate.resistance.oil ? 'bg-[#3A5A40]' : 'bg-stone-200'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-1.5 text-xs font-bold text-stone-600 mb-1">
                <Sun className="w-3.5 h-3.5 text-yellow-600" />
                <span>Luz UV / Anaquel</span>
              </div>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((lvl) => (
                  <div
                    key={lvl}
                    className={`h-2 flex-1 rounded-full ${
                      lvl <= currentSubstrate.resistance.sunlight ? 'bg-[#3A5A40]' : 'bg-stone-200'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Recomendado para */}
          <div className="flex items-start gap-3 p-3.5 bg-stone-50 rounded-xl border border-stone-200 text-xs">
            <ShieldCheck className="w-4 h-4 text-[#3A5A40] shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-[#1A1A1A] block">Uso Ideal Recomendado:</span>
              <span className="text-stone-600">{currentSubstrate.bestFor}</span>
            </div>
          </div>

          {/* Quick tabs to compare other substrates */}
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-stone-500 block mb-2">
              Explorar otros soportes:
            </span>
            <div className="flex flex-wrap gap-2">
              {SUBSTRATES.map((sub) => (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => {
                    if (onSelectSubstrate) {
                      onSelectSubstrate(sub.id);
                    }
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    sub.id === currentSubstrate.id
                      ? 'bg-[#3A5A40] text-white'
                      : 'bg-[#FAF9F6] border border-stone-200 text-stone-700 hover:bg-stone-100'
                  }`}
                >
                  {sub.name}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Botón inferior: [ Entendido / Cerrar ] */}
        <div className="px-6 py-4 border-t border-stone-100 bg-[#FAF9F6] flex items-center justify-end">
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl font-bold text-sm bg-[#3A5A40] hover:bg-[#2d4632] text-white shadow-sm transition-all cursor-pointer text-center"
          >
            Entendido / Cerrar
          </button>
        </div>

      </div>
    </div>
  );
};

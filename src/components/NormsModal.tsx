import React from 'react';
import { X, ShieldCheck, AlertCircle, FileCheck, CheckCircle2 } from 'lucide-react';

interface NormsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NormsModal: React.FC<NormsModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-fadeIn">
      <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={onClose} />

      <div className="relative bg-white rounded-2xl max-w-2xl w-full shadow-2xl border border-stone-200 overflow-hidden z-10 my-8">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-100 bg-[#FAF9F6]">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#3A5A40]" />
            <h3 className="text-lg font-bold text-[#1A1A1A]">
              Guía de Cumplimiento Oficial NOM-051
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-stone-200 hover:bg-stone-300 text-stone-700 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-7 space-y-5 max-h-[75vh] overflow-y-auto text-xs sm:text-sm text-stone-700">
          <p className="leading-relaxed">
            La <strong>NOM-051-SCFI/SSA1-2010</strong> y su modificación de 2020 regulan las especificaciones generales de etiquetado para alimentos y bebidas no alcohólicas preenvasados en México. En Estudio Hexagonal diseñamos tus empaques con apego total para evitar multas de PROFECO o COFEPRIS.
          </p>

          <div className="space-y-3">
            <div className="p-3.5 bg-stone-50 rounded-xl border border-stone-200">
              <h4 className="font-bold text-[#1A1A1A] text-sm flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#3A5A40]" />
                1. Tabla Nutrimental Obligatoria
              </h4>
              <p className="text-xs text-stone-600 mt-1">
                Debe declarar contenido energético (kcal y kJ), proteínas, grasas totales, saturadas y trans, hidratos de carbono, azúcares totales y añadidos, fibra dietética y sodio, desglosado tanto por porción como por 100 g / 100 ml.
              </p>
            </div>

            <div className="p-3.5 bg-stone-50 rounded-xl border border-stone-200">
              <h4 className="font-bold text-[#1A1A1A] text-sm flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-amber-700" />
                2. Sistema de Sellos de Advertencia Octogonales
              </h4>
              <p className="text-xs text-stone-600 mt-1">
                Aplica si el producto sobrepasa los perfiles de la Secretaría de Salud para calorías, azúcares, sodio o grasas añadidas. En el caso de <strong>miel 100% pura sin añadidos</strong>, está exenta de sellos de exceso de azúcares al ser un ingrediente único natural.
              </p>
            </div>

            <div className="p-3.5 bg-stone-50 rounded-xl border border-stone-200">
              <h4 className="font-bold text-[#1A1A1A] text-sm flex items-center gap-2">
                <FileCheck className="w-4 h-4 text-[#3A5A40]" />
                3. Lista de Ingredientes y Declaración de Alérgenos
              </h4>
              <p className="text-xs text-stone-600 mt-1">
                Orden cuantitativo decreciente con tipografía clara y declaración obligatoria de alérgenos comunes (cacahuate, gluten, sulfitos, etc.).
              </p>
            </div>

            <div className="p-3.5 bg-stone-50 rounded-xl border border-stone-200">
              <h4 className="font-bold text-[#1A1A1A] text-sm flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#3A5A40]" />
                4. Código de Barras y Lote / Caducidad
              </h4>
              <p className="text-xs text-stone-600 mt-1">
                Espacio normativo vectorizado con márgenes de silencio mínimos para que cualquier escáner de supermercado o tienda de conveniencia lo registre al primer intento.
              </p>
            </div>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-stone-100 bg-[#FAF9F6] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 bg-[#3A5A40] text-white rounded-xl text-xs font-bold hover:bg-[#2d4632] transition-colors cursor-pointer"
          >
            Entendido
          </button>
        </div>

      </div>
    </div>
  );
};

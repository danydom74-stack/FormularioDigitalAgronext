import React from 'react';
import { Check, ChevronRight } from 'lucide-react';
import { FormData } from '../types';

interface ChevronStepperProps {
  currentStage: number;
  onSelectStage: (stage: number) => void;
  formData: FormData;
}

export const ChevronStepper: React.FC<ChevronStepperProps> = ({
  currentStage,
  onSelectStage,
  formData,
}) => {
  // Validate completion of each stage
  const isStage1Complete =
    formData.clientName.trim().length > 0 &&
    formData.brandName.trim().length > 0 &&
    formData.phone.trim().length >= 10;

  const isStage2Complete = Boolean(formData.containerId && formData.customQuantity >= 12);

  const isStage3Complete = Boolean(formData.designService && formData.labelSubstrate);

  const stages = [
    {
      id: 1,
      number: 'Etapa 1',
      title: 'Perfil y Negocio',
      subtitle: 'Diagnóstico & Giro',
      isComplete: isStage1Complete,
    },
    {
      id: 2,
      number: 'Etapa 2',
      title: 'Envase y Producto',
      subtitle: 'Contenedor & Tiraje',
      isComplete: isStage2Complete,
    },
    {
      id: 3,
      number: 'Etapa 3',
      title: 'Etiqueta y Cierre',
      subtitle: 'NOM-051 & Cotización',
      isComplete: isStage3Complete,
    },
  ];

  return (
    <div className="w-full bg-white border-b border-stone-200 shadow-2xs py-2.5 px-3 sm:px-6">
      <div className="max-w-[1600px] mx-auto">
        <nav aria-label="Progreso de llamada y briefing" className="w-full">
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-2 sm:gap-3">
            {stages.map((stage, idx) => {
              const isActive = currentStage === stage.id;
              const isDone = stage.isComplete;

              return (
                <li key={stage.id} className="relative">
                  <button
                    type="button"
                    onClick={() => onSelectStage(stage.id)}
                    className={`w-full flex items-center justify-between p-3 rounded-xl transition-all cursor-pointer text-left border relative overflow-hidden ${
                      isActive
                        ? 'bg-[#3A5A40] text-white border-[#3A5A40] shadow-sm ring-2 ring-[#3A5A40]/30'
                        : isDone
                        ? 'bg-[#3A5A40]/10 border-[#3A5A40]/40 text-[#1A1A1A] hover:bg-[#3A5A40]/15'
                        : 'bg-[#FAF9F6] border-stone-200 text-stone-600 hover:bg-stone-100'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {/* Badge / Check icon */}
                      <div
                        className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 transition-colors ${
                          isActive
                            ? 'bg-[#F7C844] text-[#1A1A1A]'
                            : isDone
                            ? 'bg-[#3A5A40] text-white'
                            : 'bg-stone-200 text-stone-600'
                        }`}
                      >
                        {isDone ? (
                          <Check className="w-4 h-4 stroke-[3]" />
                        ) : (
                          stage.id
                        )}
                      </div>

                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`text-[11px] font-bold uppercase tracking-wider block ${
                              isActive ? 'text-amber-200' : isDone ? 'text-[#3A5A40]' : 'text-stone-400'
                            }`}
                          >
                            {stage.number}
                          </span>
                          {isDone && !isActive && (
                            <span className="text-[10px] font-bold text-[#3A5A40] bg-white/80 px-1.5 py-0.2 rounded">
                              ✓ Listo
                            </span>
                          )}
                        </div>
                        <h4
                          className={`text-sm font-bold truncate ${
                            isActive ? 'text-white' : 'text-[#1A1A1A]'
                          }`}
                        >
                          {stage.title}
                        </h4>
                        <span
                          className={`text-xs hidden sm:block truncate ${
                            isActive ? 'text-white/80' : 'text-stone-500'
                          }`}
                        >
                          {stage.subtitle}
                        </span>
                      </div>
                    </div>

                    <div className="hidden lg:flex items-center text-stone-300">
                      {idx < 2 && (
                        <ChevronRight
                          className={`w-5 h-5 ${
                            isActive ? 'text-white/50' : 'text-stone-400'
                          }`}
                        />
                      )}
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>
      </div>
    </div>
  );
};

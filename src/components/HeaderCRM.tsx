import React, { useState, useEffect } from 'react';
import { OFFICIAL_LOGO_PATH } from '../data/constants';
import { PhoneCall, Play, Pause, RotateCcw, User, Eye, FileText } from 'lucide-react';

interface HeaderCRMProps {
  designerName: string;
  onDesignerChange: (name: string) => void;
  onOpenPdf: () => void;
  viewMode: 'crm' | 'client';
  onToggleViewMode: () => void;
  onResetBrief: () => void;
}

export const HeaderCRM: React.FC<HeaderCRMProps> = ({
  designerName,
  onDesignerChange,
  onOpenPdf,
  viewMode,
  onToggleViewMode,
  onResetBrief,
}) => {
  // Call stopwatch timer
  const [seconds, setSeconds] = useState<number>(142); // starts with friendly sample call time
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(true);
  const [logoFailed, setLogoFailed] = useState<boolean>(false);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    } else if (interval) {
      clearInterval(interval);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isTimerRunning]);

  const formatTime = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <header className="sticky top-0 z-[1000] bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#1A1A1A]/12 shadow-xs">
      <div className="max-w-[1600px] mx-auto px-3 sm:px-6 h-18 sm:h-20 flex items-center justify-between gap-3 sm:gap-6">
        
        {/* Left: Official Isologo of HEXAGONAL STUDIO */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="flex items-center gap-3">
            {/* Real Logo Image Asset from workspace */}
            <div className="h-11 sm:h-14 w-auto flex items-center justify-center p-0.5 rounded-lg bg-white/70 border border-[#1A1A1A]/10 shadow-2xs overflow-hidden">
              {!logoFailed ? (
                <img
                  src={OFFICIAL_LOGO_PATH}
                  alt="HEXAGONAL STUDIO - Isologo Oficial"
                  className="h-full w-auto object-contain max-h-12"
                  onError={() => setLogoFailed(true)}
                />
              ) : (
                <div className="flex items-center gap-1.5 px-2.5 py-1.5 font-bold text-xs bg-[#F3D78A] text-[#1A1A1A] rounded">
                  <span>⬡</span>
                  <span className="tracking-tighter font-extrabold">HEXAGONAL</span>
                </div>
              )}
            </div>

            <div className="hidden md:flex flex-col">
              <div className="flex items-center gap-2">
                <span className="text-xs font-extrabold uppercase tracking-widest text-[#3A5A40]">
                  FORMULARIO DIGITAL TELEFÓNICO
                </span>
              </div>
              <span className="text-xs text-stone-500 font-medium -mt-0.5">
                Atención Telefónica en Tiempo Real · Alianza Agronext
              </span>
            </div>
          </div>
        </div>

        {/* Center: Call Status Indicator & Stopwatch for Designer */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Status Pill: En llamada de Briefing */}
          <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-50 border border-emerald-200/80 rounded-xl shadow-2xs">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-600"></span>
            </span>
            <div className="flex flex-col sm:flex-row sm:items-center sm:gap-2">
              <span className="text-xs font-bold text-emerald-950 whitespace-nowrap">
                En llamada de Briefing
              </span>
              <span className="font-mono text-xs font-bold text-emerald-700 bg-white/80 px-1.5 py-0.2 rounded border border-emerald-200 tabular-nums">
                {formatTime(seconds)} min
              </span>
            </div>

            {/* Quick Timer controls */}
            <button
              type="button"
              onClick={() => setIsTimerRunning(!isTimerRunning)}
              title={isTimerRunning ? 'Pausar cronómetro' : 'Reanudar cronómetro'}
              className="text-emerald-800 hover:text-emerald-950 p-1 rounded hover:bg-emerald-100 transition-colors cursor-pointer"
            >
              {isTimerRunning ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            </button>
          </div>

          {/* Designer Selector */}
          <div className="hidden lg:flex items-center gap-1.5 bg-white border border-stone-200 rounded-xl px-2.5 py-1 text-xs">
            <User className="w-3.5 h-3.5 text-[#3A5A40]" />
            <select
              value={designerName}
              onChange={(e) => onDesignerChange(e.target.value)}
              className="bg-transparent font-semibold text-[#1A1A1A] focus:outline-none cursor-pointer pr-1"
            >
              <option value="Armando (Director Creativo)">Armando (Director Creativo)</option>
              <option value="Diseñador de Guardia (Oficina)">Diseñador de Guardia (Oficina)</option>
              <option value="Diseñador Remoto (Home Office)">Diseñador Remoto (Home Office)</option>
            </select>
          </div>
        </div>

        {/* Right: Quick View Toggle & Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          
          {/* Mode Switch: CRM Split-Screen vs Vista Cliente */}
          <button
            type="button"
            onClick={onToggleViewMode}
            className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
              viewMode === 'crm'
                ? 'bg-[#3A5A40] text-white border-[#3A5A40] shadow-xs'
                : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-50'
            }`}
          >
            {viewMode === 'crm' ? (
              <>
                <PhoneCall className="w-3.5 h-3.5 text-amber-300" />
                <span>Panel Dividido</span>
              </>
            ) : (
              <>
                <Eye className="w-3.5 h-3.5 text-[#3A5A40]" />
                <span>Vista Cliente</span>
              </>
            )}
          </button>

          {/* Ficha PDF */}
          <button
            type="button"
            onClick={onOpenPdf}
            className="inline-flex items-center gap-1.5 px-3 py-2 bg-white hover:bg-stone-50 border border-stone-200 text-stone-800 rounded-xl text-xs font-bold shadow-2xs transition-colors cursor-pointer"
            title="Ver / Imprimir Ficha Técnica"
          >
            <FileText className="w-3.5 h-3.5 text-[#3A5A40]" />
            <span className="hidden sm:inline">Ficha Técnica</span>
          </button>

          {/* Reset / Nuevo Brief */}
          <button
            type="button"
            onClick={onResetBrief}
            className="p-2 text-stone-500 hover:text-stone-800 hover:bg-stone-100 rounded-xl transition-colors cursor-pointer"
            title="Iniciar Nueva Llamada"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

        </div>

      </div>
    </header>
  );
};

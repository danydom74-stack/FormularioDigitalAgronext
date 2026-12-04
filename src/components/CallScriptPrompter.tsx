import React, { useState } from 'react';
import { CALL_SCRIPTS } from '../data/constants';
import { Sparkles, Edit3, CheckCircle2, Bookmark } from 'lucide-react';
import { FormData } from '../types';

interface CallScriptPrompterProps {
  currentStage: number;
  formData: FormData;
  onNotesChange: (notes: string) => void;
  onPriorityChange: (priority: 'alta' | 'media' | 'normal') => void;
}

export const CallScriptPrompter: React.FC<CallScriptPrompterProps> = ({
  currentStage,
  formData,
  onNotesChange,
  onPriorityChange,
}) => {
  const [largeFont, setLargeFont] = useState(false);

  const scriptKey = currentStage === 1 ? 'bloque1' : currentStage === 2 ? 'bloque2' : 'bloque3';
  const script = CALL_SCRIPTS[scriptKey];

  return (
    <div className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden flex flex-col h-full">
      
      {/* Prompter Header */}
      <div className="px-5 py-4 bg-gradient-to-r from-[#3A5A40] to-[#2D4632] text-white flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#F7C844] text-[#1A1A1A] flex items-center justify-center font-bold text-xs shadow-xs">
            🎙️
          </div>
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-amber-200 block font-bold">
              GUION DE ATENCIÓN TELEFÓNICA
            </span>
            <h3 className="text-sm font-bold text-white truncate">
              {script.title}
            </h3>
          </div>
        </div>

        {/* Readability font toggle */}
        <button
          type="button"
          onClick={() => setLargeFont(!largeFont)}
          className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
            largeFont
              ? 'bg-[#F7C844] text-[#1A1A1A]'
              : 'bg-white/15 text-white hover:bg-white/25'
          }`}
          title="Aumentar tamaño de letra para lectura cómoda"
        >
          {largeFont ? 'A- Normal' : 'A+ Grande'}
        </button>
      </div>

      {/* Prompter Body: Spoken Script */}
      <div className="p-5 sm:p-6 space-y-5 flex-1 overflow-y-auto">
        
        {/* Objective callout */}
        <div className="p-3 bg-amber-50/70 border border-amber-200/80 rounded-xl text-xs text-amber-950 flex items-start gap-2.5">
          <Sparkles className="w-4 h-4 text-[#3A5A40] shrink-0 mt-0.5" />
          <div>
            <span className="font-bold">Objetivo de este Bloque: </span>
            <span>{script.objective}</span>
          </div>
        </div>

        {/* Main Prompter Speech in quotation marks */}
        <div className="relative p-5 rounded-2xl bg-[#FAF9F6] border-2 border-[#3A5A40]/30 shadow-xs">
          <span className="text-3xl text-[#3A5A40]/30 font-serif absolute top-2 left-3 select-none leading-none">
            “
          </span>
          <p
            className={`font-medium text-[#1A1A1A] leading-relaxed relative z-10 pl-2 ${
              largeFont ? 'text-base sm:text-lg' : 'text-sm sm:text-base'
            }`}
          >
            {script.prompterSpeech}
          </p>
          <span className="text-3xl text-[#3A5A40]/30 font-serif absolute bottom-0 right-3 select-none leading-none">
            ”
          </span>
        </div>

        {/* Actionable Cues for the Designer */}
        <div className="space-y-2 pt-2 border-t border-stone-100">
          <div className="flex items-center gap-2">
            <Bookmark className="w-4 h-4 text-[#3A5A40]" />
            <h4 className="text-xs font-bold uppercase tracking-wider text-stone-700">
              Puntos clave y preguntas sugeridas:
            </h4>
          </div>

          <ul className="space-y-2">
            {script.designerCues.map((cue, i) => (
              <li
                key={i}
                className="text-xs text-stone-600 bg-stone-50 hover:bg-stone-100 p-2.5 rounded-lg border border-stone-200/60 flex items-start gap-2 transition-colors"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-[#3A5A40] shrink-0 mt-0.5" />
                <span>{cue}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Scratchpad / Bitácora rápida de la llamada */}
        <div className="pt-3 border-t border-stone-100">
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-bold uppercase tracking-wider text-stone-700 flex items-center gap-1.5">
              <Edit3 className="w-3.5 h-3.5 text-[#3A5A40]" />
              <span>Bitácora Interna / Comentarios de la Llamada:</span>
            </label>

            {/* Priority Selector */}
            <div className="flex items-center gap-1">
              <span className="text-[10px] text-stone-400 font-bold uppercase">Prioridad:</span>
              <select
                value={formData.internalPriority}
                onChange={(e) => onPriorityChange(e.target.value as any)}
                className="text-[11px] font-bold py-0.5 px-1.5 bg-[#FAF9F6] border border-stone-200 rounded text-[#1A1A1A] focus:outline-none"
              >
                <option value="alta">🔴 Alta</option>
                <option value="media">🟡 Media</option>
                <option value="normal">🟢 Normal</option>
              </select>
            </div>
          </div>

          <textarea
            rows={3}
            value={formData.callNotes}
            onChange={(e) => onNotesChange(e.target.value)}
            placeholder="Apunta dudas específicas del cliente, fechas límite de entrega, requerimientos de facturación o detalles para el diseñador gráfico..."
            className="w-full p-3 bg-[#FAF9F6] border border-stone-200 rounded-xl text-xs text-[#1A1A1A] placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#3A5A40] leading-relaxed font-mono"
          />
        </div>

      </div>

      {/* Prompter Footer Helper */}
      <div className="p-3 bg-stone-50 border-t border-stone-100 text-[11px] text-stone-500 flex items-center justify-between">
        <span>💡 Habla con naturalidad y ritmo pausado.</span>
        <span className="font-semibold text-[#3A5A40]">Estudio Hexagonal CRM</span>
      </div>

    </div>
  );
};

import React, { useState } from 'react';
import {
  MessageSquare,
  Copy,
  Check,
  Printer,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { FormData } from '../types';
import {
  calculateQuotation,
  generateWhatsAppMessage,
  buildWhatsAppUrl,
  WHATSAPP_CONTACT_PHONE,
} from '../data/constants';

interface QuoteSummaryCardProps {
  formData: FormData;
  onOpenPrintModal: () => void;
}

export const QuoteSummaryCard: React.FC<QuoteSummaryCardProps> = ({
  formData,
  onOpenPrintModal,
}) => {
  const [showItemized, setShowItemized] = useState(false);
  const [copied, setCopied] = useState(false);

  const quote = calculateQuotation(formData);
  const message = generateWhatsAppMessage(formData, quote);
  const whatsAppUrl = buildWhatsAppUrl(message, WHATSAPP_CONTACT_PHONE);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // fallback
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-[#1A1A1A]/10 overflow-hidden">
      
      {/* Header Ficha Técnica */}
      <div className="p-5 sm:p-6 bg-[#3A5A40] text-white">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#F7C844]"></span>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-200">
              Resumen de tu Configuración
            </span>
          </div>
          <span className="text-[11px] font-mono bg-white/10 px-2 py-0.5 rounded text-white/90">
            Vista Previa
          </span>
        </div>

        <h3 className="text-lg sm:text-xl font-bold mt-2 text-white">
          Ficha Técnica de Cotización
        </h3>
        <p className="text-xs text-white/80 mt-0.5">
          Calculado en tiempo real según las especificaciones de tu proyecto.
        </p>
      </div>

      {/* Resumen de tu Configuración (Formato especificado en brief) */}
      <div className="p-5 sm:p-6 space-y-4 text-xs sm:text-sm text-stone-700">
        
        {/* Cliente y Marca */}
        <div className="flex items-start gap-2.5 pb-3 border-b border-stone-100">
          <span className="text-stone-400 font-bold shrink-0">•</span>
          <div>
            <span className="font-bold text-[#1A1A1A]">Cliente:</span>{' '}
            <span>{formData.clientName || 'Por definir'}</span>{' '}
            <span className="text-stone-500 font-medium">
              ({formData.brandName || 'Marca por definir'})
            </span>
          </div>
        </div>

        {/* Envase Seleccionado */}
        <div className="flex items-start gap-2.5 pb-3 border-b border-stone-100">
          <span className="text-stone-400 font-bold shrink-0">•</span>
          <div>
            <span className="font-bold text-[#1A1A1A]">Envase Seleccionado:</span>{' '}
            <span>
              {formData.customQuantity} Pzas. {quote.containerNameFormatted}
            </span>
            {formData.industry === 'apicola' && formData.includeHoney && (
              <span className="block text-[11px] font-bold text-amber-700 mt-0.5">
                + Frasco envasado con Miel 100% Pura de Abeja
              </span>
            )}
          </div>
        </div>

        {/* Servicio Gráfico */}
        <div className="flex items-start gap-2.5 pb-3 border-b border-stone-100">
          <span className="text-stone-400 font-bold shrink-0">•</span>
          <div>
            <span className="font-bold text-[#1A1A1A]">Servicio Gráfico:</span>{' '}
            <span>{quote.designNameFormatted}</span>
            {formData.nom051Table && (
              <span className="text-stone-500"> (Con NOM-051)</span>
            )}
          </div>
        </div>

        {/* Acabado de Papel */}
        <div className="flex items-start gap-2.5 pb-3 border-b border-stone-100">
          <span className="text-stone-400 font-bold shrink-0">•</span>
          <div>
            <span className="font-bold text-[#1A1A1A]">Acabado de Papel:</span>{' '}
            <span>{quote.substrateNameFormatted}</span>
          </div>
        </div>

        {/* Botón Desplegable de Desglose Transparente */}
        <div className="pt-1">
          <button
            type="button"
            onClick={() => setShowItemized(!showItemized)}
            className="w-full flex items-center justify-between text-xs font-bold text-[#3A5A40] hover:text-[#2d4632] py-1 cursor-pointer"
          >
            <span>
              {showItemized ? 'Ocultar desglose detallado' : 'Ver desglose transparente de costos'}
            </span>
            {showItemized ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          {showItemized && (
            <div className="mt-3 p-3.5 bg-[#FAF9F6] rounded-xl border border-stone-200 text-xs space-y-2 animate-fadeIn font-mono">
              <div className="flex justify-between text-stone-600">
                <span>
                  Envases ({formData.customQuantity} pzas × ${quote.containersUnitCost.toFixed(2)}):
                </span>
                <span className="font-bold text-[#1A1A1A]">
                  ${quote.containersTotal.toLocaleString('es-MX')} MXN
                </span>
              </div>

              {quote.honeyTotal > 0 && (
                <div className="flex justify-between text-amber-800">
                  <span>
                    Miel 100% Pura ({formData.customQuantity} pzas × ${quote.honeyUnitCost.toFixed(2)}):
                  </span>
                  <span className="font-bold">
                    ${quote.honeyTotal.toLocaleString('es-MX')} MXN
                  </span>
                </div>
              )}

              <div className="flex justify-between text-stone-600">
                <span>Honorarios de Diseño ({quote.designNameFormatted}):</span>
                <span className="font-bold text-[#1A1A1A]">
                  ${quote.designFee.toLocaleString('es-MX')} MXN
                </span>
              </div>

              <div className="flex justify-between text-stone-600">
                <span>
                  Impresión etiquetas ({formData.customQuantity} pzas × ${quote.labelUnitCost.toFixed(2)}):
                </span>
                <span className="font-bold text-[#1A1A1A]">
                  ${quote.labelsTotal.toLocaleString('es-MX')} MXN
                </span>
              </div>

              <div className="flex justify-between text-stone-600">
                <span>Muestrario y calibración digital:</span>
                <span className="font-bold text-[#1A1A1A]">
                  ${quote.sampleKitFee.toLocaleString('es-MX')} MXN
                </span>
              </div>

              {quote.volumeDiscountAmount > 0 && (
                <div className="flex justify-between text-emerald-700 font-bold pt-1 border-t border-stone-200">
                  <span>Descuento por volumen ({Math.round(quote.volumeDiscountRate * 100)}%):</span>
                  <span>-${quote.volumeDiscountAmount.toLocaleString('es-MX')} MXN</span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* PRECIO ESTIMADO TOTAL */}
        <div className="mt-4 pt-4 border-t-2 border-stone-200 text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-stone-500 block">
            PRECIO ESTIMADO TOTAL
          </span>
          <div className="flex items-baseline justify-center gap-1.5 mt-1">
            <span className="font-mono text-3xl sm:text-4xl font-extrabold text-[#1A1A1A] tabular-nums">
              ${quote.totalEstimated.toLocaleString('es-MX')}
            </span>
            <span className="font-bold text-sm text-stone-600">MXN</span>
          </div>
          <span className="text-[11px] text-stone-500 block mt-0.5">
            (Envases + Diseño + Muestrario{quote.honeyTotal > 0 ? ' + Miel' : ''})
          </span>
        </div>

        {/* BOTÓN WHATSAPP PRIMARIO SOLICITADO */}
        <div className="pt-2">
          <a
            href={whatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2.5 py-4 px-5 rounded-xl font-bold text-sm sm:text-base text-[#1A1A1A] bg-[#F7C844] hover:bg-[#e5b632] shadow-md hover:shadow-lg active:scale-[0.98] transition-all text-center group cursor-pointer"
          >
            <MessageSquare className="w-5 h-5 text-[#1A1A1A] shrink-0 fill-[#1A1A1A]/10" />
            <span className="whitespace-nowrap">
              CONFIGURAR Y ENVIAR PEDIDO POR WHATSAPP
            </span>
          </a>
        </div>

        {/* Acciones Secundarias: Copiar Mensaje y Descargar Ficha */}
        <div className="grid grid-cols-2 gap-2 pt-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg border border-stone-200 bg-[#FAF9F6] hover:bg-stone-100 text-xs font-bold text-stone-700 transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-emerald-700">¡Copiado!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-stone-500" />
                <span>Copiar Mensaje</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenPrintModal}
            className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg border border-stone-200 bg-[#FAF9F6] hover:bg-stone-100 text-xs font-bold text-stone-700 transition-colors cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5 text-stone-500" />
            <span>Ficha en PDF</span>
          </button>
        </div>

        {/* Nota de Transparencia y Anticipo */}
        <p className="text-[11px] text-stone-500 text-center leading-tight pt-2">
          Cotización preliminar válida por 15 días. Al contactar por WhatsApp se te enviarán los datos bancarios para el anticipo del 50% e inicio de bocetos.
        </p>

      </div>
    </div>
  );
};

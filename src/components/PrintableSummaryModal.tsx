import React, { useState } from 'react';
import { X, Printer } from 'lucide-react';
import { FormData } from '../types';
import { calculateQuotation, WHATSAPP_CONTACT_PHONE, OFFICIAL_LOGO_PATH } from '../data/constants';

interface PrintableSummaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  formData: FormData;
}

export const PrintableSummaryModal: React.FC<PrintableSummaryModalProps> = ({
  isOpen,
  onClose,
  formData,
}) => {
  const [logoFailed, setLogoFailed] = useState(false);

  if (!isOpen) return null;

  const quote = calculateQuotation(formData);
  const folio = `EH-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
  const dateFormatted = new Date().toLocaleDateString('es-MX', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-fadeIn print:p-0">
      <div className="fixed inset-0 bg-black/60 backdrop-blur-xs print:hidden" onClick={onClose} />

      <div className="relative bg-white rounded-2xl max-w-3xl w-full shadow-2xl border border-stone-200 overflow-hidden z-10 my-8 print:shadow-none print:border-none print:my-0">
        
        {/* Actions bar for screen */}
        <div className="flex items-center justify-between px-6 py-3.5 border-b border-stone-100 bg-[#FAF9F6] print:hidden">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#3A5A40]">
              Ficha Técnica Oficial para Impresión y Expediente de Diseño
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#3A5A40] text-white rounded-lg text-xs font-bold hover:bg-[#2e4733] transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Imprimir / Guardar PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-stone-200 hover:bg-stone-300 text-stone-700 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Canvas */}
        <div className="p-8 sm:p-10 space-y-6 text-[#1A1A1A]">
          
          {/* Header with Official Logo */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b-2 border-stone-800">
            <div className="flex items-center gap-4">
              <div className="h-16 w-auto flex items-center justify-center p-1 bg-white border border-stone-200 rounded-lg">
                {!logoFailed ? (
                  <img
                    src={OFFICIAL_LOGO_PATH}
                    alt="HEXAGONAL STUDIO"
                    className="h-full w-auto object-contain max-h-14"
                    onError={() => setLogoFailed(true)}
                  />
                ) : (
                  <div className="flex items-center gap-1.5 px-3 py-2 font-bold text-sm bg-[#F3D78A] text-[#1A1A1A] rounded">
                    <span>⬡</span>
                    <span className="tracking-tighter font-extrabold">HEXAGONAL</span>
                  </div>
                )}
              </div>
              <div>
                <h2 className="text-xl font-black tracking-tight text-[#1A1A1A]">
                  HEXAGONAL STUDIO
                </h2>
                <p className="text-xs text-stone-600 font-medium">
                  Diseño de Empaques & Alianza Grupo Global Agronext
                </p>
                <p className="text-[11px] text-stone-500">
                  San Luis Potosí, México · Tel / WhatsApp: +52 {WHATSAPP_CONTACT_PHONE.slice(2)}
                </p>
              </div>
            </div>

            <div className="text-right">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-stone-500 block">
                FOLIO DE BRIEFING TELEFÓNICO
              </span>
              <span className="text-lg font-mono font-bold text-[#3A5A40]">
                {folio}
              </span>
              <span className="text-xs text-stone-500 block mt-0.5">
                Fecha: {dateFormatted}
              </span>
              <span className="text-[11px] text-[#3A5A40] font-semibold block">
                Atendió: {formData.designerName}
              </span>
            </div>
          </div>

          {/* Client & Project Data */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 p-4 bg-[#FAF9F6] rounded-xl border border-stone-200 text-xs">
            <div>
              <span className="font-bold text-stone-500 block">Titular del Contacto:</span>
              <span className="font-bold text-sm text-[#1A1A1A]">{formData.clientName || 'N/A'}</span>
            </div>
            <div>
              <span className="font-bold text-stone-500 block">Marca / Producto:</span>
              <span className="font-bold text-sm text-[#1A1A1A]">{formData.brandName || 'N/A'}</span>
            </div>
            <div>
              <span className="font-bold text-stone-500 block">Municipio / Origen:</span>
              <span className="font-semibold text-[#1A1A1A]">{formData.location || 'San Luis Potosí'}</span>
            </div>
            <div>
              <span className="font-bold text-stone-500 block">Teléfono / WhatsApp:</span>
              <span className="font-mono font-semibold text-[#1A1A1A]">{formData.phone || 'N/A'}</span>
            </div>
            <div>
              <span className="font-bold text-stone-500 block">Giro Comercial:</span>
              <span className="font-semibold text-[#1A1A1A] capitalize">{formData.industry}</span>
            </div>
            <div>
              <span className="font-bold text-stone-500 block">Canal Principal:</span>
              <span className="font-semibold text-[#1A1A1A] capitalize">{formData.targetAudience}</span>
            </div>
          </div>

          {/* Business story & notes */}
          {formData.businessStory && (
            <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 text-xs">
              <span className="font-bold text-[#1A1A1A] block mb-1">
                Concepto, Historia y Elementos Clave de Marca:
              </span>
              <p className="text-stone-700 leading-relaxed italic">
                "{formData.businessStory}"
              </p>
            </div>
          )}

          {/* Itemized Table */}
          <div>
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-stone-300 font-bold text-stone-600 uppercase text-[11px]">
                  <th className="py-2">Concepto / Especificación Técnica</th>
                  <th className="py-2 text-center">Cant.</th>
                  <th className="py-2 text-right">P. Unitario</th>
                  <th className="py-2 text-right">Subtotal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200">
                <tr>
                  <td className="py-2.5">
                    <span className="font-bold text-[#1A1A1A] block">{quote.containerNameFormatted}</span>
                    <span className="text-[11px] text-stone-500">
                      Envase grado alimenticio con tapa hermética correspondiente
                    </span>
                  </td>
                  <td className="py-2.5 text-center font-mono">{formData.customQuantity}</td>
                  <td className="py-2.5 text-right font-mono">${quote.containersUnitCost.toFixed(2)}</td>
                  <td className="py-2.5 text-right font-mono font-bold">${quote.containersTotal.toLocaleString('es-MX')}</td>
                </tr>

                {quote.honeyTotal > 0 && (
                  <tr>
                    <td className="py-2.5">
                      <span className="font-bold text-[#1A1A1A] block">Miel 100% Pura de Abeja Envasada</span>
                      <span className="text-[11px] text-stone-500">
                        Llenado, purgado y sellado al alto vacío con miel de floración mezquite
                      </span>
                    </td>
                    <td className="py-2.5 text-center font-mono">{formData.customQuantity}</td>
                    <td className="py-2.5 text-right font-mono">${quote.honeyUnitCost.toFixed(2)}</td>
                    <td className="py-2.5 text-right font-mono font-bold">${quote.honeyTotal.toLocaleString('es-MX')}</td>
                  </tr>
                )}

                <tr>
                  <td className="py-2.5">
                    <span className="font-bold text-[#1A1A1A] block">{quote.designNameFormatted}</span>
                    <span className="text-[11px] text-stone-500">
                      Arquitectura gráfica, vectorización y alineación a normativa NOM-051
                    </span>
                  </td>
                  <td className="py-2.5 text-center font-mono">1 serv.</td>
                  <td className="py-2.5 text-right font-mono">${quote.designFee.toFixed(2)}</td>
                  <td className="py-2.5 text-right font-mono font-bold">${quote.designFee.toLocaleString('es-MX')}</td>
                </tr>

                <tr>
                  <td className="py-2.5">
                    <span className="font-bold text-[#1A1A1A] block">Impresión de Etiquetas: {quote.substrateNameFormatted}</span>
                    <span className="text-[11px] text-stone-500">
                      Corte a registro, tintas UV de alta fijación y adhesivo acrílico
                    </span>
                  </td>
                  <td className="py-2.5 text-center font-mono">{formData.customQuantity}</td>
                  <td className="py-2.5 text-right font-mono">${quote.labelUnitCost.toFixed(2)}</td>
                  <td className="py-2.5 text-right font-mono font-bold">${quote.labelsTotal.toLocaleString('es-MX')}</td>
                </tr>

                <tr>
                  <td className="py-2.5">
                    <span className="font-bold text-[#1A1A1A] block">Muestrario y Calibración Digital</span>
                    <span className="text-[11px] text-stone-500">
                      Prueba de color física y calibración de suaje
                    </span>
                  </td>
                  <td className="py-2.5 text-center font-mono">1</td>
                  <td className="py-2.5 text-right font-mono">${quote.sampleKitFee.toFixed(2)}</td>
                  <td className="py-2.5 text-right font-mono font-bold">${quote.sampleKitFee.toLocaleString('es-MX')}</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Totals Section */}
          <div className="pt-3 border-t-2 border-stone-800 flex justify-end">
            <div className="w-64 space-y-1.5 text-xs">
              <div className="flex justify-between text-stone-600">
                <span>Subtotal Bruto:</span>
                <span className="font-mono font-semibold">${quote.subtotal.toLocaleString('es-MX')} MXN</span>
              </div>
              {quote.volumeDiscountAmount > 0 && (
                <div className="flex justify-between text-emerald-800 font-bold">
                  <span>Descuento Volumen ({Math.round(quote.volumeDiscountRate * 100)}%):</span>
                  <span className="font-mono">-${quote.volumeDiscountAmount.toLocaleString('es-MX')} MXN</span>
                </div>
              )}
              <div className="flex justify-between text-base font-extrabold text-[#1A1A1A] pt-2 border-t border-stone-300">
                <span>TOTAL ESTIMADO:</span>
                <span className="font-mono">${quote.totalEstimated.toLocaleString('es-MX')} MXN</span>
              </div>
            </div>
          </div>

          {/* Bank Instructions */}
          <div className="p-4 bg-stone-50 rounded-xl border border-stone-200 text-[11px] text-stone-700 space-y-1">
            <span className="font-bold text-[#1A1A1A] block">
              Datos Bancarios para Anticipo del 50%:
            </span>
            <p className="font-mono">
              Banco: BBVA Bancomer · Beneficiario: Estudio Hexagonal / Grupo Global Agronext
            </p>
            <p className="font-mono font-bold">
              Cuenta CLABE: 012 700 01234567890 1
            </p>
            <p>
              Envía tu comprobante de transferencia al WhatsApp oficial (+52 444 850 9012) para asignar formalmente a tu diseñador y comenzar los primeros bocetos.
            </p>
          </div>

          {/* Footer note */}
          <div className="text-center pt-2 text-xs text-stone-400 font-mono">
            Documento de Briefing Telefónico · Folio {folio} · HEXAGONAL STUDIO
          </div>

        </div>

      </div>
    </div>
  );
};

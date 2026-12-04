import React from 'react';
import { Check, HelpCircle, ArrowLeft, Copy, MessageSquare, Printer } from 'lucide-react';
import { FormData, SubstrateId } from '../types';
import { DESIGN_SERVICES, SUBSTRATES, calculateQuotation, generateWhatsAppMessage, buildWhatsAppUrl, WHATSAPP_CONTACT_PHONE } from '../data/constants';

interface CrmBlock3GraphicsQuoteProps {
  formData: FormData;
  onChange: (fields: Partial<FormData>) => void;
  onBack: () => void;
  onOpenSubstrateModal: (id: SubstrateId) => void;
  onOpenPrintModal: () => void;
}

export const CrmBlock3GraphicsQuote: React.FC<CrmBlock3GraphicsQuoteProps> = ({
  formData,
  onChange,
  onBack,
  onOpenSubstrateModal,
  onOpenPrintModal,
}) => {
  const [copied, setCopied] = React.useState(false);

  const quote = calculateQuotation(formData);
  const whatsAppMessage = generateWhatsAppMessage(formData, quote);
  const whatsAppUrl = buildWhatsAppUrl(whatsAppMessage, formData.phone.length === 10 ? `521${formData.phone}` : WHATSAPP_CONTACT_PHONE);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(whatsAppMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // fallback
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* 3.1 Selector de Paquetes Gráficos */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-xs border border-stone-200">
        <div className="flex items-center gap-2.5 mb-4 pb-2.5 border-b border-stone-100">
          <span className="w-6 h-6 rounded-md bg-[#3A5A40] text-white flex items-center justify-center font-bold text-xs">
            3.1
          </span>
          <div>
            <h3 className="text-base font-bold text-[#1A1A1A]">
              Servicio de Diseño Gráfico y Preprensa
            </h3>
            <p className="text-xs text-stone-500">
              Creación de identidad, adaptación técnica de medidas o solo impresión.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {DESIGN_SERVICES.map((service) => {
            const isSelected = formData.designService === service.id;

            return (
              <div
                key={service.id}
                onClick={() => onChange({ designService: service.id })}
                className={`p-4 rounded-xl flex flex-col justify-between transition-all cursor-pointer bg-white relative ${
                  isSelected
                    ? 'border-[3px] border-[#3A5A40] shadow-sm bg-stone-50/40 ring-1 ring-[#3A5A40]/20'
                    : 'border border-stone-200 hover:border-stone-300'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-mono font-bold text-sm text-[#3A5A40]">
                      {service.price === 0 ? 'Sin cargo base' : `$${service.price.toLocaleString('es-MX')} MXN`}
                    </span>
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center ${
                        isSelected ? 'bg-[#3A5A40] text-white' : 'border border-stone-300'
                      }`}
                    >
                      {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                    </div>
                  </div>

                  <h4 className="text-xs sm:text-sm font-bold text-[#1A1A1A]">
                    {service.title}
                  </h4>
                  <p className="text-[11px] text-stone-500 mt-1 line-clamp-3">
                    {service.description}
                  </p>
                </div>

                <div className="mt-3 pt-2 border-t border-stone-100 text-[10px] text-stone-600 space-y-1">
                  <span>✓ Entrega en vector y curvas</span>
                  <span>✓ Adaptado al suaje del frasco</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3.2 Botones de Acabado y Sustrato */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-xs border border-stone-200">
        <div className="flex items-center justify-between mb-4 pb-2.5 border-b border-stone-100">
          <div className="flex items-center gap-2.5">
            <span className="w-6 h-6 rounded-md bg-[#3A5A40] text-white flex items-center justify-center font-bold text-xs">
              3.2
            </span>
            <div>
              <h3 className="text-base font-bold text-[#1A1A1A]">
                Soporte y Acabado de la Etiqueta
              </h3>
              <p className="text-xs text-stone-500">
                Materiales adhesivos de alta resistencia a condensación, grasa y fricción.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {SUBSTRATES.map((substrate) => {
            const isSelected = formData.labelSubstrate === substrate.id;

            return (
              <div
                key={substrate.id}
                onClick={() => onChange({ labelSubstrate: substrate.id })}
                className={`p-4 rounded-xl flex flex-col justify-between transition-all cursor-pointer bg-white relative ${
                  isSelected
                    ? 'border-[3px] border-[#3A5A40] shadow-sm bg-stone-50/40 ring-1 ring-[#3A5A40]/20'
                    : 'border border-stone-200 hover:border-stone-300'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[11px] font-mono font-bold text-stone-500">
                      ${substrate.unitPrice.toFixed(2)} MXN / pza
                    </span>
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center ${
                        isSelected ? 'bg-[#3A5A40] text-white' : 'border border-stone-300'
                      }`}
                    >
                      {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                    </div>
                  </div>

                  <h4 className="text-xs sm:text-sm font-bold text-[#1A1A1A]">
                    {substrate.name}
                  </h4>
                  <span className="text-[10px] text-[#3A5A40] font-semibold block mb-1">
                    {substrate.subtitle}
                  </span>
                  <p className="text-[11px] text-stone-500 line-clamp-2">
                    {substrate.shortDesc}
                  </p>

                  {/* Couché finish toggle */}
                  {substrate.id === 'couche' && isSelected && (
                    <div className="mt-2 p-2 bg-[#FAF9F6] rounded-lg border border-stone-200" onClick={(e) => e.stopPropagation()}>
                      <div className="flex gap-1.5">
                        {(['brillo', 'mate'] as const).map((finish) => (
                          <button
                            key={finish}
                            type="button"
                            onClick={() => onChange({ coucheFinish: finish })}
                            className={`flex-1 py-0.5 rounded text-[10px] font-bold capitalize transition-all cursor-pointer ${
                              formData.coucheFinish === finish
                                ? 'bg-[#3A5A40] text-white'
                                : 'bg-white border border-stone-200 text-stone-700'
                            }`}
                          >
                            {finish}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Botón ¿Qué es esto? (?) */}
                <div className="mt-3 pt-2 border-t border-stone-100 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenSubstrateModal(substrate.id);
                    }}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-[#3A5A40] hover:text-[#2d4632] bg-[#3A5A40]/10 px-2.5 py-1 rounded-md transition-colors cursor-pointer"
                  >
                    <HelpCircle className="w-3 h-3" />
                    <span>¿Qué es esto? (?)</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3.3 Checkboxes Normativos */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-xs border border-stone-200">
        <div className="flex items-center justify-between mb-4 pb-2.5 border-b border-stone-100">
          <div className="flex items-center gap-2.5">
            <span className="w-6 h-6 rounded-md bg-[#3A5A40] text-white flex items-center justify-center font-bold text-xs">
              3.3
            </span>
            <div>
              <h3 className="text-base font-bold text-[#1A1A1A]">
                Elementos Normativos y Legales de la Etiqueta
              </h3>
              <p className="text-xs text-stone-500">
                Alineación obligatoria para comercialización formal en tiendas y autoservicio.
              </p>
            </div>
          </div>
          <span className="text-[11px] font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
            NOM-051 México
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* NOM-051 */}
          <div
            onClick={() => onChange({ nom051Table: !formData.nom051Table })}
            className={`p-3 rounded-xl border transition-all cursor-pointer flex items-start gap-2.5 ${
              formData.nom051Table ? 'border-[#3A5A40] bg-[#3A5A40]/5' : 'border-stone-200'
            }`}
          >
            <div className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center shrink-0 ${formData.nom051Table ? 'bg-[#3A5A40] text-white' : 'border border-stone-300'}`}>
              {formData.nom051Table && <Check className="w-3 h-3 stroke-[3]" />}
            </div>
            <div>
              <h4 className="text-xs font-bold text-[#1A1A1A]">
                Tabla de Información Nutrimental NOM-051 (Calculada)
              </h4>
              <p className="text-[10px] text-stone-500 mt-0.5">
                Valores por porción y 100g de azúcares, sodio, calorías y grasas.
              </p>
            </div>
          </div>

          {/* Sellos Secretaría de Salud */}
          <div
            onClick={() => onChange({ healthWarningSeals: !formData.healthWarningSeals })}
            className={`p-3 rounded-xl border transition-all cursor-pointer flex items-start gap-2.5 ${
              formData.healthWarningSeals ? 'border-[#3A5A40] bg-[#3A5A40]/5' : 'border-stone-200'
            }`}
          >
            <div className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center shrink-0 ${formData.healthWarningSeals ? 'bg-[#3A5A40] text-white' : 'border border-stone-300'}`}>
              {formData.healthWarningSeals && <Check className="w-3 h-3 stroke-[3]" />}
            </div>
            <div>
              <h4 className="text-xs font-bold text-[#1A1A1A]">
                Sellos de Advertencia Octogonales (Si aplica)
              </h4>
              <p className="text-[10px] text-stone-500 mt-0.5">
                Exceso de calorías/azúcares si rebasa el perfil de Secretaría de Salud.
              </p>
            </div>
          </div>

          {/* Código de barras / Lote */}
          <div
            onClick={() => onChange({ barcodeLot: !formData.barcodeLot })}
            className={`p-3 rounded-xl border transition-all cursor-pointer flex items-start gap-2.5 ${
              formData.barcodeLot ? 'border-[#3A5A40] bg-[#3A5A40]/5' : 'border-stone-200'
            }`}
          >
            <div className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center shrink-0 ${formData.barcodeLot ? 'bg-[#3A5A40] text-white' : 'border border-stone-300'}`}>
              {formData.barcodeLot && <Check className="w-3 h-3 stroke-[3]" />}
            </div>
            <div>
              <h4 className="text-xs font-bold text-[#1A1A1A]">
                Código de Barras EAN-13 y Ficha de Lote / Caducidad
              </h4>
              <p className="text-[10px] text-stone-500 mt-0.5">
                Área vectorizada con margen de silencio para lectura con escáner de caja.
              </p>
            </div>
          </div>

          {/* Sello de Origen */}
          <div
            onClick={() => onChange({ originCertificationSeal: !formData.originCertificationSeal })}
            className={`p-3 rounded-xl border transition-all cursor-pointer flex items-start gap-2.5 ${
              formData.originCertificationSeal ? 'border-[#3A5A40] bg-[#3A5A40]/5' : 'border-stone-200'
            }`}
          >
            <div className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center shrink-0 ${formData.originCertificationSeal ? 'bg-[#3A5A40] text-white' : 'border border-stone-300'}`}>
              {formData.originCertificationSeal && <Check className="w-3 h-3 stroke-[3]" />}
            </div>
            <div>
              <h4 className="text-xs font-bold text-[#1A1A1A]">
                Sello "100% Miel Natural" o "Producto Artesanal Potosino"
              </h4>
              <p className="text-[10px] text-stone-500 mt-0.5">
                Distintivo de pureza artesanal regional que eleva la percepción de calidad.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 3.4 Componente de Cálculo Automático en Tiempo Real */}
      <div className="bg-[#FAF9F6] rounded-2xl p-5 sm:p-6 border-2 border-stone-300 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-stone-200">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-stone-500 block">
              Sumatorio Técnico en Tiempo Real
            </span>
            <h4 className="text-base font-bold text-[#1A1A1A]">
              Desglose de Envases + Miel + Servicio de Diseño
            </h4>
          </div>

          <span className="text-xs font-mono font-bold text-[#3A5A40] bg-white px-2.5 py-1 rounded border border-stone-200">
            {formData.customQuantity} pzas totales
          </span>
        </div>

        <div className="py-3 space-y-1.5 text-xs font-mono">
          <div className="flex justify-between text-stone-600">
            <span>• Envases ({formData.customQuantity} pzas × ${quote.containersUnitCost.toFixed(2)}):</span>
            <span className="font-bold text-[#1A1A1A]">${quote.containersTotal.toLocaleString('es-MX')} MXN</span>
          </div>

          {quote.honeyTotal > 0 && (
            <div className="flex justify-between text-amber-800">
              <span>• Miel 100% Pura ({formData.customQuantity} pzas × ${quote.honeyUnitCost.toFixed(2)}):</span>
              <span className="font-bold">${quote.honeyTotal.toLocaleString('es-MX')} MXN</span>
            </div>
          )}

          <div className="flex justify-between text-stone-600">
            <span>• Servicio de Diseño ({quote.designNameFormatted}):</span>
            <span className="font-bold text-[#1A1A1A]">${quote.designFee.toLocaleString('es-MX')} MXN</span>
          </div>

          <div className="flex justify-between text-stone-600">
            <span>• Impresión Etiquetas ({formData.customQuantity} pzas × ${quote.labelUnitCost.toFixed(2)}):</span>
            <span className="font-bold text-[#1A1A1A]">${quote.labelsTotal.toLocaleString('es-MX')} MXN</span>
          </div>

          <div className="flex justify-between text-stone-600">
            <span>• Muestrario y calibración digital:</span>
            <span className="font-bold text-[#1A1A1A]">${quote.sampleKitFee.toLocaleString('es-MX')} MXN</span>
          </div>

          {quote.volumeDiscountAmount > 0 && (
            <div className="flex justify-between text-emerald-800 font-bold pt-1 border-t border-stone-200">
              <span>• Descuento volumen ({Math.round(quote.volumeDiscountRate * 100)}%):</span>
              <span>-${quote.volumeDiscountAmount.toLocaleString('es-MX')} MXN</span>
            </div>
          )}
        </div>

        {/* Total Prominente */}
        <div className="pt-3 border-t-2 border-stone-800 flex items-center justify-between">
          <div>
            <span className="text-xs font-bold uppercase text-stone-500 block">
              TOTAL ESTIMADO
            </span>
            <span className="text-[11px] text-stone-500">
              Válido por 15 días · Anticipo 50%
            </span>
          </div>

          <div className="text-right">
            <span className="font-mono text-2xl sm:text-3xl font-extrabold text-[#1A1A1A]">
              ${quote.totalEstimated.toLocaleString('es-MX')}
            </span>
            <span className="text-xs font-bold text-stone-600 ml-1">MXN</span>
          </div>
        </div>
      </div>

      {/* 3.5 BOTÓN DESTACADO SOLICITADO */}
      <div className="space-y-3 pt-1">
        <a
          href={whatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-3 py-4 px-6 rounded-2xl font-extrabold text-base sm:text-lg text-[#1A1A1A] bg-[#F7C844] hover:bg-[#e6b834] shadow-md hover:shadow-lg active:scale-[0.98] transition-all text-center cursor-pointer group"
        >
          <MessageSquare className="w-6 h-6 text-[#1A1A1A] shrink-0 fill-[#1A1A1A]/10 group-hover:scale-110 transition-transform" />
          <span className="tracking-tight">
            📲 GENERAR BRIEF Y ENVIAR RESUMEN POR WHATSAPP AL CLIENTE
          </span>
        </a>

        {/* Secondary helper buttons */}
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center justify-center gap-2 py-2.5 px-4 bg-white hover:bg-stone-50 border border-stone-200 rounded-xl text-xs font-bold text-stone-700 transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-600" />
                <span className="text-emerald-700">¡Texto Copiado!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-stone-500" />
                <span>Copiar Mensaje</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenPrintModal}
            className="inline-flex items-center justify-center gap-2 py-2.5 px-4 bg-white hover:bg-stone-50 border border-stone-200 rounded-xl text-xs font-bold text-stone-700 transition-colors cursor-pointer"
          >
            <Printer className="w-4 h-4 text-[#3A5A40]" />
            <span>Ver Ficha Técnica PDF</span>
          </button>
        </div>
      </div>

      {/* Back button */}
      <div className="pt-2">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs text-stone-600 hover:bg-stone-100 transition-all cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Volver a Etapa 2</span>
        </button>
      </div>

    </div>
  );
};

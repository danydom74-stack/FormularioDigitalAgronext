import React from 'react';
import { User, Phone, Building, MapPin, Check, ArrowRight } from 'lucide-react';
import { FormData, LogoStatusId } from '../types';
import { INDUSTRY_OPTIONS, MUNICIPALITIES_LIST, TARGET_AUDIENCE_OPTIONS } from '../data/constants';

interface CrmBlock1ProfileProps {
  formData: FormData;
  onChange: (fields: Partial<FormData>) => void;
  onNext: () => void;
}

export const CrmBlock1Profile: React.FC<CrmBlock1ProfileProps> = ({
  formData,
  onChange,
  onNext,
}) => {
  const isFormValid =
    formData.clientName.trim().length > 0 &&
    formData.brandName.trim().length > 0 &&
    formData.phone.trim().length >= 10;

  const handleLogoStatusChange = (status: LogoStatusId) => {
    // If client has no logo, automatically recommend Paquete Completo ($2,200)
    if (status === 'no_logo') {
      onChange({ logoStatus: status, designService: 'completo' });
    } else if (status === 'tiene_logo') {
      onChange({ logoStatus: status, designService: 'adaptacion' });
    } else {
      onChange({ logoStatus: status, designService: 'completo' });
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* 1.1 Contacto y Origen */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-xs border border-stone-200">
        <div className="flex items-center gap-2.5 mb-4 pb-2.5 border-b border-stone-100">
          <span className="w-6 h-6 rounded-md bg-[#3A5A40] text-white flex items-center justify-center font-bold text-xs">
            1.1
          </span>
          <div>
            <h3 className="text-base font-bold text-[#1A1A1A]">
              Identificación del Contacto y Municipio
            </h3>
            <p className="text-xs text-stone-500">
              Datos para el expediente de diseño y envío de cotización por WhatsApp.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Nombre del contacto */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
              Nombre del Contacto <span className="text-[#3A5A40]">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-stone-400">
                <User className="w-4 h-4" />
              </div>
              <input
                type="text"
                value={formData.clientName}
                onChange={(e) => onChange({ clientName: e.target.value })}
                placeholder="Ej. María Gutiérrez"
                className="w-full pl-9 pr-3 py-2.5 bg-[#FAF9F6] border border-stone-200 rounded-xl text-sm font-medium text-[#1A1A1A] placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#3A5A40]"
              />
            </div>
          </div>

          {/* Teléfono / WhatsApp */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
              Teléfono / WhatsApp de Seguimiento <span className="text-[#3A5A40]">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-stone-400">
                <Phone className="w-4 h-4" />
              </div>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => {
                  const cleaned = e.target.value.replace(/\D/g, '').slice(0, 10);
                  onChange({ phone: cleaned });
                }}
                placeholder="4441234567"
                maxLength={10}
                className="w-full pl-9 pr-3 py-2.5 bg-[#FAF9F6] border border-stone-200 rounded-xl text-sm font-mono font-bold text-[#1A1A1A] placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#3A5A40]"
              />
            </div>
          </div>

          {/* Nombre del Negocio / Marca */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
              Nombre de tu Marca o Negocio <span className="text-[#3A5A40]">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-stone-400">
                <Building className="w-4 h-4" />
              </div>
              <input
                type="text"
                value={formData.brandName}
                onChange={(e) => onChange({ brandName: e.target.value })}
                placeholder="Ej. Salsas La Potosina / Mieles El Mezquite"
                className="w-full pl-9 pr-3 py-2.5 bg-[#FAF9F6] border border-stone-200 rounded-xl text-sm font-medium text-[#1A1A1A] placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#3A5A40]"
              />
            </div>
          </div>

          {/* Selector de Origen / Municipio */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
              Origen / Municipio Potosino <span className="text-[#3A5A40]">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-stone-400">
                <MapPin className="w-4 h-4" />
              </div>
              <select
                value={formData.location}
                onChange={(e) => onChange({ location: e.target.value })}
                className="w-full pl-9 pr-8 py-2.5 bg-[#FAF9F6] border border-stone-200 rounded-xl text-sm font-medium text-[#1A1A1A] focus:outline-none focus:ring-2 focus:ring-[#3A5A40] cursor-pointer"
              >
                {MUNICIPALITIES_LIST.map((mun) => (
                  <option key={mun} value={mun}>
                    {mun}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* 1.2 Selección del Giro Comercial */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-xs border border-stone-200">
        <div className="flex items-center justify-between mb-4 pb-2.5 border-b border-stone-100">
          <div className="flex items-center gap-2.5">
            <span className="w-6 h-6 rounded-md bg-[#3A5A40] text-white flex items-center justify-center font-bold text-xs">
              1.2
            </span>
            <div>
              <h3 className="text-base font-bold text-[#1A1A1A]">
                Giro del Producto
              </h3>
              <p className="text-xs text-stone-500">
                Selecciona la categoría para habilitar tapas adecuadas y normativas específicas.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {INDUSTRY_OPTIONS.map((item) => {
            const isSelected = formData.industry === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onChange({ industry: item.id })}
                className={`text-left p-3.5 rounded-xl transition-all cursor-pointer bg-white relative ${
                  isSelected
                    ? 'border-[3px] border-[#3A5A40] shadow-sm bg-stone-50/50'
                    : 'border border-stone-200 hover:border-stone-300'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-2xl">{item.icon}</span>
                  <div
                    className={`w-5 h-5 rounded-full flex items-center justify-center ${
                      isSelected ? 'bg-[#3A5A40] text-white' : 'border border-stone-300 text-transparent'
                    }`}
                  >
                    <Check className="w-3 h-3 stroke-[3]" />
                  </div>
                </div>

                <h4 className="text-xs sm:text-sm font-bold text-[#1A1A1A]">
                  {item.label}
                </h4>
                <p className="text-[11px] text-stone-500 line-clamp-1 mt-0.5">
                  {item.description}
                </p>
              </button>
            );
          })}
        </div>

        {formData.industry === 'otro' && (
          <div className="mt-3 pt-3 border-t border-stone-100">
            <input
              type="text"
              value={formData.customIndustryText}
              onChange={(e) => onChange({ customIndustryText: e.target.value })}
              placeholder="Especifica el producto (ej. Hidromiel espumoso, cajeta de cabra, etc.)"
              className="w-full px-3 py-2 bg-[#FAF9F6] border border-stone-200 rounded-lg text-xs"
            />
          </div>
        )}
      </div>

      {/* 1.3 Historia del Negocio y Valores */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-xs border border-stone-200">
        <div className="flex items-center gap-2.5 mb-3 pb-2 border-b border-stone-100">
          <span className="w-6 h-6 rounded-md bg-[#3A5A40] text-white flex items-center justify-center font-bold text-xs">
            1.3
          </span>
          <div>
            <h3 className="text-base font-bold text-[#1A1A1A]">
              Historia de la Marca y Elementos Deseados
            </h3>
            <p className="text-xs text-stone-500">
              Anota anécdotas, símbolos familiares, años de fundación o ingredientes estelares.
            </p>
          </div>
        </div>

        <textarea
          rows={3}
          value={formData.businessStory}
          onChange={(e) => onChange({ businessStory: e.target.value })}
          placeholder="Ej. Receta tradicional de la abuela con chile cascabel y ajo tostado; fundada en 1985 en el altiplano potosino; quieren que aparezca la figura de un nopal o panal geométrico..."
          className="w-full p-3.5 bg-[#FAF9F6] border border-stone-200 rounded-xl text-xs sm:text-sm font-medium text-[#1A1A1A] placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#3A5A40] leading-relaxed"
        />
      </div>

      {/* 1.4 Público / Cliente Principal (Radio Buttons) */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-xs border border-stone-200">
        <div className="flex items-center gap-2.5 mb-3 pb-2 border-b border-stone-100">
          <span className="w-6 h-6 rounded-md bg-[#3A5A40] text-white flex items-center justify-center font-bold text-xs">
            1.4
          </span>
          <div>
            <h3 className="text-base font-bold text-[#1A1A1A]">
              Público / Canal Principal de Venta
            </h3>
            <p className="text-xs text-stone-500">
              Define los requisitos de durabilidad del sustrato y legibilidad de códigos.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {TARGET_AUDIENCE_OPTIONS.map((item) => {
            const isChecked = formData.targetAudience === item.id;

            return (
              <label
                key={item.id}
                onClick={() => onChange({ targetAudience: item.id })}
                className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${
                  isChecked
                    ? 'border-[2px] border-[#3A5A40] bg-[#3A5A40]/5'
                    : 'border-stone-200 hover:border-stone-300 bg-white'
                }`}
              >
                <input
                  type="radio"
                  name="targetAudience"
                  checked={isChecked}
                  onChange={() => onChange({ targetAudience: item.id })}
                  className="mt-0.5 text-[#3A5A40] focus:ring-[#3A5A40]"
                />
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-[#1A1A1A]">
                    {item.label}
                  </h4>
                  <p className="text-[11px] text-stone-500 mt-0.5">
                    {item.detail}
                  </p>
                </div>
              </label>
            );
          })}
        </div>
      </div>

      {/* 1.5 Estado del Isologotipo */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-xs border border-stone-200">
        <div className="flex items-center gap-2.5 mb-3 pb-2 border-b border-stone-100">
          <span className="w-6 h-6 rounded-md bg-[#3A5A40] text-white flex items-center justify-center font-bold text-xs">
            1.5
          </span>
          <div>
            <h3 className="text-base font-bold text-[#1A1A1A]">
              Estado del Isologotipo / Marca Gráfica
            </h3>
            <p className="text-xs text-stone-500">
              Identifica si requiere creación desde cero, adaptación o rediseño profesional.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Opción 1: No tiene logo */}
          <button
            type="button"
            onClick={() => handleLogoStatusChange('no_logo')}
            className={`p-3.5 rounded-xl text-left border transition-all cursor-pointer relative bg-white ${
              formData.logoStatus === 'no_logo'
                ? 'border-[3px] border-[#3A5A40] bg-stone-50 shadow-xs'
                : 'border-stone-200 hover:border-stone-300'
            }`}
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-lg">🎨</span>
              <div
                className={`w-5 h-5 rounded-full flex items-center justify-center ${
                  formData.logoStatus === 'no_logo' ? 'bg-[#3A5A40] text-white' : 'border border-stone-300'
                }`}
              >
                {formData.logoStatus === 'no_logo' && <Check className="w-3 h-3 stroke-[3]" />}
              </div>
            </div>
            <h4 className="text-xs sm:text-sm font-bold text-[#1A1A1A]">
              No tiene logo
            </h4>
            <span className="text-[11px] text-[#3A5A40] font-semibold block mt-0.5">
              (Crear desde cero · $2,200)
            </span>
            <p className="text-[11px] text-stone-500 mt-1">
              Se creará la propuesta gráfica completa y vectores.
            </p>
          </button>

          {/* Opción 2: Ya tiene logo */}
          <button
            type="button"
            onClick={() => handleLogoStatusChange('tiene_logo')}
            className={`p-3.5 rounded-xl text-left border transition-all cursor-pointer relative bg-white ${
              formData.logoStatus === 'tiene_logo'
                ? 'border-[3px] border-[#3A5A40] bg-stone-50 shadow-xs'
                : 'border-stone-200 hover:border-stone-300'
            }`}
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-lg">📁</span>
              <div
                className={`w-5 h-5 rounded-full flex items-center justify-center ${
                  formData.logoStatus === 'tiene_logo' ? 'bg-[#3A5A40] text-white' : 'border border-stone-300'
                }`}
              >
                {formData.logoStatus === 'tiene_logo' && <Check className="w-3 h-3 stroke-[3]" />}
              </div>
            </div>
            <h4 className="text-xs sm:text-sm font-bold text-[#1A1A1A]">
              Ya tiene logo
            </h4>
            <span className="text-[11px] text-[#3A5A40] font-semibold block mt-0.5">
              (Adaptación a frasco · $800)
            </span>
            <p className="text-[11px] text-stone-500 mt-1">
              Cliente envía archivo en vector o imagen de alta resolución.
            </p>
          </button>

          {/* Opción 3: Requiere rediseño */}
          <button
            type="button"
            onClick={() => handleLogoStatusChange('rediseño')}
            className={`p-3.5 rounded-xl text-left border transition-all cursor-pointer relative bg-white ${
              formData.logoStatus === 'rediseño'
                ? 'border-[3px] border-[#3A5A40] bg-stone-50 shadow-xs'
                : 'border-stone-200 hover:border-stone-300'
            }`}
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-lg">✨</span>
              <div
                className={`w-5 h-5 rounded-full flex items-center justify-center ${
                  formData.logoStatus === 'rediseño' ? 'bg-[#3A5A40] text-white' : 'border border-stone-300'
                }`}
              >
                {formData.logoStatus === 'rediseño' && <Check className="w-3 h-3 stroke-[3]" />}
              </div>
            </div>
            <h4 className="text-xs sm:text-sm font-bold text-[#1A1A1A]">
              Requiere rediseño
            </h4>
            <span className="text-[11px] text-[#3A5A40] font-semibold block mt-0.5">
              (Modernización tipográfica)
            </span>
            <p className="text-[11px] text-stone-500 mt-1">
              Conservar esencia pero estandarizar para anaquel formal.
            </p>
          </button>
        </div>
      </div>

      {/* Button to proceed to Stage 2 */}
      <div className="flex items-center justify-end pt-1">
        <button
          type="button"
          onClick={onNext}
          disabled={!isFormValid}
          className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm shadow-sm transition-all cursor-pointer ${
            isFormValid
              ? 'bg-[#3A5A40] hover:bg-[#2d4632] text-white active:scale-[0.99]'
              : 'bg-stone-300 text-stone-500 cursor-not-allowed opacity-75'
          }`}
        >
          <span>Avanzar a Etapa 2: Envasado y Especificación Técnica</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};

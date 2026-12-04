import React, { useState } from 'react';
import { Check, ArrowRight, ArrowLeft, Package } from 'lucide-react';
import { FormData, ContainerId, VolumeTierId } from '../types';
import { CONTAINER_SPECS, VOLUME_TIERS } from '../data/constants';

interface CrmBlock2ContainersProps {
  formData: FormData;
  onChange: (fields: Partial<FormData>) => void;
  onNext: () => void;
  onBack: () => void;
}

export const CrmBlock2Containers: React.FC<CrmBlock2ContainersProps> = ({
  formData,
  onChange,
  onNext,
  onBack,
}) => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const handleSelectContainer = (containerId: ContainerId) => {
    const container = CONTAINER_SPECS.find((c) => c.id === containerId);
    if (!container) return;

    onChange({
      containerId,
      selectedCapacity: container.capacities[0] || '500 g',
    });
  };

  const handleSelectTier = (tierId: VolumeTierId) => {
    const tier = VOLUME_TIERS.find((t) => t.id === tierId);
    if (!tier) return;

    onChange({
      volumeTier: tierId,
      customQuantity: tier.defaultQty,
    });
  };

  const handleQuantityChange = (qty: number) => {
    const safeQty = Math.max(12, qty);
    let matchedTier: VolumeTierId = 'muestra';
    if (safeQty >= 201) {
      matchedTier = 'masiva';
    } else if (safeQty >= 51) {
      matchedTier = 'mayorista';
    }

    onChange({
      customQuantity: safeQty,
      volumeTier: matchedTier,
    });
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* 2.1 Tarjetas con Foto de Envase */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-xs border border-stone-200">
        <div className="flex items-center justify-between mb-4 pb-2.5 border-b border-stone-100">
          <div className="flex items-center gap-2.5">
            <span className="w-6 h-6 rounded-md bg-[#3A5A40] text-white flex items-center justify-center font-bold text-xs">
              2.1
            </span>
            <div>
              <h3 className="text-base font-bold text-[#1A1A1A]">
                Selección de Contenedor Grado Alimenticio
              </h3>
              <p className="text-xs text-stone-500">
                Fotografías de envases reales disponibles para despacho inmediato.
              </p>
            </div>
          </div>

          <span className="text-[11px] font-bold text-[#3A5A40] bg-[#3A5A40]/10 px-2.5 py-1 rounded-full">
            Tapas herméticas incluidas
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CONTAINER_SPECS.map((container) => {
            const isSelected = formData.containerId === container.id;

            return (
              <div
                key={container.id}
                onClick={() => handleSelectContainer(container.id)}
                className={`flex flex-col justify-between rounded-xl overflow-hidden transition-all cursor-pointer bg-white relative ${
                  isSelected
                    ? 'border-[3px] border-[#3A5A40] shadow-md ring-2 ring-[#3A5A40]/20'
                    : 'border border-stone-200 hover:border-stone-300'
                }`}
              >
                {/* Visual Check Badge */}
                <div
                  className={`absolute top-2.5 right-2.5 z-10 w-6 h-6 rounded-full flex items-center justify-center shadow-xs ${
                    isSelected ? 'bg-[#3A5A40] text-white' : 'bg-white/90 text-stone-300 border border-stone-200'
                  }`}
                >
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>

                {/* Container Image */}
                <div className="aspect-[4/3] bg-stone-100 relative overflow-hidden">
                  {container.image && !failedImages[container.id] ? (
                    <img
                      src={container.image}
                      alt={container.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [container.id]: true }))
                      }
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-stone-50">
                      <Package className="w-8 h-8 text-[#3A5A40] mb-1" />
                      <span className="text-xs font-bold text-[#1A1A1A]">
                        {container.id === 'propio' ? 'Envase Propio' : container.name}
                      </span>
                      <span className="text-[10px] text-stone-500">
                        {container.id === 'propio'
                          ? 'Traído por el cliente'
                          : container.capacities.join(' / ')}
                      </span>
                    </div>
                  )}

                  <div className="absolute bottom-1.5 left-1.5 px-2 py-0.5 bg-black/75 text-white text-[10px] font-medium rounded">
                    {container.capacities.join(' / ')}
                  </div>
                </div>

                {/* Details */}
                <div className="p-3.5 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-[#1A1A1A]">
                      {container.name}
                    </h4>
                    <p className="text-[11px] text-stone-500 mt-0.5 line-clamp-2">
                      {container.idealFor}
                    </p>
                  </div>

                  {/* Capacities */}
                  <div className="mt-3 pt-2 border-t border-stone-100">
                    <span className="text-[10px] font-bold text-stone-400 uppercase block mb-1">
                      Capacidad:
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {container.capacities.map((cap) => {
                        const isCapSelected = isSelected && formData.selectedCapacity === cap;
                        const price = container.pricesByCapacity[cap];

                        return (
                          <button
                            key={cap}
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onChange({
                                containerId: container.id,
                                selectedCapacity: cap,
                              });
                            }}
                            className={`px-2 py-0.5 rounded text-[11px] font-bold transition-all cursor-pointer ${
                              isCapSelected
                                ? 'bg-[#3A5A40] text-white'
                                : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                            }`}
                          >
                            <span>{cap}</span>
                            {price !== undefined && price > 0 && (
                              <span className="ml-1 opacity-80 font-mono">(${price})</span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Custom Container Dimensions if propio */}
        {formData.containerId === 'propio' && (
          <div className="mt-4 p-4 bg-[#FAF9F6] border border-stone-200 rounded-xl">
            <span className="text-xs font-bold text-[#1A1A1A] block mb-2">
              Dimensiones aproximadas del envase que proporcionará el cliente:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="text-[11px] text-stone-500 block">Altura (cm):</label>
                <input
                  type="text"
                  value={formData.customContainerDimensions.height}
                  onChange={(e) =>
                    onChange({
                      customContainerDimensions: {
                        ...formData.customContainerDimensions,
                        height: e.target.value,
                      },
                    })
                  }
                  className="w-full px-2.5 py-1.5 bg-white border border-stone-200 rounded text-xs font-mono"
                  placeholder="14.5 cm"
                />
              </div>
              <div>
                <label className="text-[11px] text-stone-500 block">Diámetro / Ancho (cm):</label>
                <input
                  type="text"
                  value={formData.customContainerDimensions.diameter}
                  onChange={(e) =>
                    onChange({
                      customContainerDimensions: {
                        ...formData.customContainerDimensions,
                        diameter: e.target.value,
                      },
                    })
                  }
                  className="w-full px-2.5 py-1.5 bg-white border border-stone-200 rounded text-xs font-mono"
                  placeholder="7.2 cm"
                />
              </div>
              <div>
                <label className="text-[11px] text-stone-500 block">Material:</label>
                <input
                  type="text"
                  value={formData.customContainerDimensions.material}
                  onChange={(e) =>
                    onChange({
                      customContainerDimensions: {
                        ...formData.customContainerDimensions,
                        material: e.target.value,
                      },
                    })
                  }
                  className="w-full px-2.5 py-1.5 bg-white border border-stone-200 rounded text-xs"
                  placeholder="Vidrio / PET / Lata"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 2.2 Selector de Tiraje y Volumen */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-xs border border-stone-200">
        <div className="flex items-center gap-2.5 mb-4 pb-2.5 border-b border-stone-100">
          <span className="w-6 h-6 rounded-md bg-[#3A5A40] text-white flex items-center justify-center font-bold text-xs">
            2.2
          </span>
          <div>
            <h3 className="text-base font-bold text-[#1A1A1A]">
              Tiraje de Producción / Cantidad de Piezas
            </h3>
            <p className="text-xs text-stone-500">
              Escalamiento de precios por volumen para amortizar costos de impresión y envases.
            </p>
          </div>
        </div>

        {/* 3 Tier Presets */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
          {VOLUME_TIERS.map((tier) => {
            const isSelected = formData.volumeTier === tier.id;

            return (
              <button
                key={tier.id}
                type="button"
                onClick={() => handleSelectTier(tier.id)}
                className={`p-3.5 rounded-xl text-left border transition-all cursor-pointer relative bg-white ${
                  isSelected
                    ? 'border-[3px] border-[#3A5A40] bg-stone-50 shadow-xs'
                    : 'border border-stone-200 hover:border-stone-300'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[11px] font-bold text-[#3A5A40] bg-emerald-50 px-2 py-0.5 rounded">
                    {tier.badge}
                  </span>
                  <div
                    className={`w-5 h-5 rounded-full flex items-center justify-center ${
                      isSelected ? 'bg-[#3A5A40] text-white' : 'border border-stone-300'
                    }`}
                  >
                    {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                  </div>
                </div>

                <h4 className="text-sm font-bold text-[#1A1A1A] mt-1">
                  {tier.name}
                </h4>
                <p className="text-xs text-stone-500 font-mono mt-0.5">
                  {tier.rangeLabel}
                </p>
              </button>
            );
          })}
        </div>

        {/* Input Exacto de Cantidad */}
        <div className="p-4 bg-[#FAF9F6] border border-stone-200 rounded-xl flex flex-wrap items-center justify-between gap-3">
          <div>
            <label className="text-xs font-bold uppercase text-stone-700 block">
              Piezas exactas requeridas:
            </label>
            <span className="text-[11px] text-stone-500">
              Mínimo de arranque: 12 pzas para muestreo.
            </span>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="number"
              min={12}
              max={5000}
              value={formData.customQuantity}
              onChange={(e) => handleQuantityChange(parseInt(e.target.value) || 12)}
              className="w-24 px-3 py-1.5 bg-white border border-stone-300 rounded-lg text-center font-mono font-bold text-base text-[#1A1A1A] focus:outline-none focus:ring-2 focus:ring-[#3A5A40]"
            />
            <span className="text-xs font-bold text-stone-600">unidades</span>
          </div>

          {/* Quick presets */}
          <div className="w-full flex flex-wrap items-center gap-1.5 pt-2 border-t border-stone-200">
            <span className="text-[11px] text-stone-400 font-medium">Atajos rápidos:</span>
            {[24, 50, 100, 200, 500, 1000].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => handleQuantityChange(preset)}
                className={`px-2.5 py-0.5 rounded text-xs font-mono font-bold transition-all cursor-pointer ${
                  formData.customQuantity === preset
                    ? 'bg-[#3A5A40] text-white'
                    : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-50'
                }`}
              >
                {preset} pzas
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 2.3 Toggle Switch: ¿Incluye Miel 100% Pura de Abeja? */}
      {formData.industry === 'apicola' && (
        <div className="bg-amber-50/50 rounded-2xl p-5 sm:p-6 shadow-xs border border-amber-200 animate-fadeIn">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="text-3xl">🍯</span>
              <div>
                <h3 className="text-sm sm:text-base font-bold text-amber-950">
                  ¿Incluye Miel 100% Pura de Abeja Envasada?
                </h3>
                <p className="text-xs text-amber-800">
                  Frasco entregado lleno, purgado y sellado al alto vacío listo para anaquel.
                </p>
              </div>
            </div>

            {/* Toggle Switch [ SÍ / NO ] */}
            <div className="flex items-center gap-2 bg-white p-1 rounded-xl border border-amber-300 shadow-2xs">
              <button
                type="button"
                onClick={() => onChange({ includeHoney: true })}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  formData.includeHoney
                    ? 'bg-[#3A5A40] text-white shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                SÍ (Envasada)
              </button>
              <button
                type="button"
                onClick={() => onChange({ includeHoney: false })}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  !formData.includeHoney
                    ? 'bg-stone-800 text-white shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                NO (Solo Envase)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Navigation buttons */}
      <div className="flex items-center justify-between pt-1">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm text-stone-700 hover:bg-stone-100 transition-all cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Volver a Etapa 1</span>
        </button>

        <button
          type="button"
          onClick={onNext}
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm bg-[#3A5A40] hover:bg-[#2d4632] text-white shadow-sm active:scale-[0.99] transition-all cursor-pointer"
        >
          <span>Avanzar a Etapa 3: Etiqueta y Cierre</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};

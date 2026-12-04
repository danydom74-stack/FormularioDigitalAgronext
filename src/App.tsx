import { useState } from 'react';
import { HeaderCRM } from './components/HeaderCRM';
import { ChevronStepper } from './components/ChevronStepper';
import { CallScriptPrompter } from './components/CallScriptPrompter';
import { CrmBlock1Profile } from './components/CrmBlock1Profile';
import { CrmBlock2Containers } from './components/CrmBlock2Containers';
import { CrmBlock3GraphicsQuote } from './components/CrmBlock3GraphicsQuote';
import { QuoteSummaryCard } from './components/QuoteSummaryCard';
import { SubstrateInfoModal } from './components/SubstrateInfoModal';
import { CatalogModal } from './components/CatalogModal';
import { NormsModal } from './components/NormsModal';
import { PrintableSummaryModal } from './components/PrintableSummaryModal';
import { FloatingWhatsAppSupport } from './components/FloatingWhatsAppSupport';
import { FormData, SubstrateId } from './types';
import { INITIAL_FORM_DATA, calculateQuotation } from './data/constants';
import { ExternalLink } from 'lucide-react';

export default function App() {
  const [formData, setFormData] = useState<FormData>(INITIAL_FORM_DATA);
  const [currentStage, setCurrentStage] = useState<number>(1);
  const [viewMode, setViewMode] = useState<'crm' | 'client'>('crm');

  // Modals state
  const [activeSubstrateModal, setActiveSubstrateModal] = useState<SubstrateId | null>(null);
  const [isCatalogOpen, setIsCatalogOpen] = useState(false);
  const [isNormsOpen, setIsNormsOpen] = useState(false);
  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);

  const updateFormData = (fields: Partial<FormData>) => {
    setFormData((prev) => ({ ...prev, ...fields }));
  };

  const handleResetBrief = () => {
    if (window.confirm('¿Deseas iniciar una nueva llamada de briefing? Se restablecerán los campos.')) {
      setFormData({
        ...INITIAL_FORM_DATA,
        clientName: '',
        brandName: '',
        phone: '',
        location: 'San Luis Potosí, S.L.P.',
        businessStory: '',
        callNotes: '',
      });
      setCurrentStage(1);
    }
  };

  const quote = calculateQuotation(formData);

  return (
    <div className="min-h-screen bg-[#F4F4F0] text-[#1A1A1A] flex flex-col font-sans">
      
      {/* 1. Branding Oficial y Encabezado Fijo Operativo */}
      <HeaderCRM
        designerName={formData.designerName}
        onDesignerChange={(name) => updateFormData({ designerName: name })}
        onOpenPdf={() => setIsPrintModalOpen(true)}
        viewMode={viewMode}
        onToggleViewMode={() => setViewMode(viewMode === 'crm' ? 'client' : 'crm')}
        onResetBrief={handleResetBrief}
      />

      {/* 4. Flujo de Navegación del Diseñador: Chevron Stepper */}
      <ChevronStepper
        currentStage={currentStage}
        onSelectStage={(stage) => {
          setCurrentStage(stage);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        formData={formData}
      />

      {/* Main Workspace Area */}
      <main className="flex-1 max-w-[1600px] w-full mx-auto px-3 sm:px-6 py-6">
        
        {/* Banner de contexto operativo para el diseñador */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 bg-white/80 border border-stone-200 rounded-xl text-xs">
          <div className="flex items-center gap-2">
            <span className="font-bold text-[#3A5A40]">Operador en Turno:</span>
            <span className="font-semibold text-[#1A1A1A]">{formData.designerName}</span>
            <span className="text-stone-300">·</span>
            <span className="text-stone-600">Cliente actual:</span>
            <span className="font-bold text-[#1A1A1A]">{formData.clientName || 'En espera...'}</span>
            {formData.brandName && (
              <span className="text-stone-500">({formData.brandName})</span>
            )}
          </div>

          <div className="flex items-center gap-4 text-stone-500 font-mono">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              Total: <strong className="text-[#1A1A1A]">${quote.totalEstimated.toLocaleString('es-MX')} MXN</strong>
            </span>
            <button
              onClick={() => setIsNormsOpen(true)}
              className="text-[#3A5A40] hover:underline font-bold cursor-pointer font-sans"
            >
              Consultar NOM-051
            </button>
          </div>
        </div>

        {/* 2. Arquitectura de Interfaz Dividida: Split-Screen (Guion + Formulario) */}
        {viewMode === 'crm' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Columna Izquierda: Guion de Llamada / Prompter de Conversación (5 cols en lg) */}
            <div className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-24 space-y-4">
              <CallScriptPrompter
                currentStage={currentStage}
                formData={formData}
                onNotesChange={(notes) => updateFormData({ callNotes: notes })}
                onPriorityChange={(priority) => updateFormData({ internalPriority: priority })}
              />

              {/* Quick Summary Pill for Designer */}
              <div className="p-4 bg-white rounded-2xl border border-stone-200 shadow-2xs text-xs space-y-2">
                <div className="flex items-center justify-between font-bold text-[#1A1A1A]">
                  <span>Resumen Rápido de Cotización</span>
                  <span className="font-mono text-emerald-800 text-sm">
                    ${quote.totalEstimated.toLocaleString('es-MX')} MXN
                  </span>
                </div>
                <div className="text-[11px] text-stone-500 space-y-0.5">
                  <div className="truncate">• Envase: {quote.containerNameFormatted}</div>
                  <div className="truncate">• Tiraje: {formData.customQuantity} piezas</div>
                  <div className="truncate">• Diseño: {quote.designNameFormatted}</div>
                  <div className="truncate">• Sustrato: {quote.substrateNameFormatted}</div>
                </div>
              </div>
            </div>

            {/* Columna Derecha: Formulario de Captura Directa (7 cols en lg) */}
            <div className="lg:col-span-7 xl:col-span-8 space-y-6">
              {currentStage === 1 && (
                <CrmBlock1Profile
                  formData={formData}
                  onChange={updateFormData}
                  onNext={() => {
                    setCurrentStage(2);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                />
              )}

              {currentStage === 2 && (
                <CrmBlock2Containers
                  formData={formData}
                  onChange={updateFormData}
                  onNext={() => {
                    setCurrentStage(3);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  onBack={() => {
                    setCurrentStage(1);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                />
              )}

              {currentStage === 3 && (
                <CrmBlock3GraphicsQuote
                  formData={formData}
                  onChange={updateFormData}
                  onBack={() => {
                    setCurrentStage(2);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  onOpenSubstrateModal={(id) => setActiveSubstrateModal(id)}
                  onOpenPrintModal={() => setIsPrintModalOpen(true)}
                />
              )}
            </div>

          </div>
        ) : (
          /* Vista Previa de Cliente (Modo Presentación / Autoservicio) */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 xl:col-span-8 space-y-6">
              {currentStage === 1 && (
                <CrmBlock1Profile
                  formData={formData}
                  onChange={updateFormData}
                  onNext={() => setCurrentStage(2)}
                />
              )}
              {currentStage === 2 && (
                <CrmBlock2Containers
                  formData={formData}
                  onChange={updateFormData}
                  onNext={() => setCurrentStage(3)}
                  onBack={() => setCurrentStage(1)}
                />
              )}
              {currentStage === 3 && (
                <CrmBlock3GraphicsQuote
                  formData={formData}
                  onChange={updateFormData}
                  onBack={() => setCurrentStage(2)}
                  onOpenSubstrateModal={(id) => setActiveSubstrateModal(id)}
                  onOpenPrintModal={() => setIsPrintModalOpen(true)}
                />
              )}
            </div>

            <div className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-24">
              <QuoteSummaryCard
                formData={formData}
                onOpenPrintModal={() => setIsPrintModalOpen(true)}
              />
            </div>
          </div>
        )}

      </main>

      {/* 5. Botón Flotante Permanente de WhatsApp para el Sitio Público */}
      <FloatingWhatsAppSupport />

      {/* Modals */}
      <SubstrateInfoModal
        substrateId={activeSubstrateModal}
        onClose={() => setActiveSubstrateModal(null)}
        onSelectSubstrate={(id) => {
          updateFormData({ labelSubstrate: id });
          setActiveSubstrateModal(null);
        }}
      />

      <CatalogModal
        isOpen={isCatalogOpen}
        onClose={() => setIsCatalogOpen(false)}
        onSelectContainer={(id) => {
          updateFormData({ containerId: id });
          setCurrentStage(2);
        }}
      />

      <NormsModal
        isOpen={isNormsOpen}
        onClose={() => setIsNormsOpen(false)}
      />

      <PrintableSummaryModal
        isOpen={isPrintModalOpen}
        onClose={() => setIsPrintModalOpen(false)}
        formData={formData}
      />

      {/* Simple Editorial Footer */}
      <footer className="mt-12 bg-[#1A1A1A] text-stone-400 py-6 text-xs border-t border-stone-800">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-white">HEXAGONAL STUDIO</span>
            <span>· Sistema Interno CRM de Briefing Telefónico & Cotización Guiada</span>
          </div>
          <div className="flex items-center gap-4">
            <span>San Luis Potosí, México</span>
            <a
              href="https://grupo-global.onrender.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-300 hover:text-amber-200 font-bold inline-flex items-center gap-1"
            >
              <span>Grupo Global Agronext</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </footer>

    </div>
  );
}

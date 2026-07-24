import React, { useState, useEffect, useCallback } from 'react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import {
  TbCpu,
  TbCircuitCapacitor,
  TbDeviceSdCard,
  TbDeviceDesktopAnalytics,
  TbDeviceFloppy,
  TbBolt,
  TbServer2,
} from 'react-icons/tb';

// ── Constantes ───────────────────────────────────────────────────────────────
const STEPS = ['CPU', 'Motherboard', 'RAM', 'GPU', 'Storage', 'Power Supply', 'Case'];
const STEP_LABELS = {
  'CPU': 'CPU',
  'Motherboard': 'Motherboard',
  'RAM': 'RAM',
  'GPU': 'GPU',
  'Storage': 'Storage',
  'Power Supply': 'PSU',
  'Case': 'Case',
};

// ── Mapa de íconos y colores por categoría/marca ───────────────────────────
const CATEGORY_ICONS = {
  'CPU':           TbCpu,
  'Motherboard':   TbCircuitCapacitor,
  'RAM':           TbDeviceSdCard,
  'GPU':           TbDeviceDesktopAnalytics,
  'Storage':       TbDeviceFloppy,
  'Power Supply':  TbBolt,
  'Case':          TbServer2,
};

// Colores de acento por marca (aproximados a los colores oficiales)
const BRAND_ACCENT = {
  // CPU / GPU brands
  AMD:      { color: '#ED1C24', glow: 'rgba(237,28,36,0.35)',  bg: 'rgba(237,28,36,0.08)'  },
  Intel:    { color: '#0071C5', glow: 'rgba(0,113,197,0.35)', bg: 'rgba(0,113,197,0.08)'  },
  NVIDIA:   { color: '#76b900', glow: 'rgba(118,185,0,0.35)', bg: 'rgba(118,185,0,0.08)'  },
  // Memoria / Almacenamiento
  Corsair:  { color: '#FFD700', glow: 'rgba(255,215,0,0.3)',  bg: 'rgba(255,215,0,0.06)'  },
  'G.Skill':{ color: '#FF6B35', glow: 'rgba(255,107,53,0.3)', bg: 'rgba(255,107,53,0.06)' },
  Kingston: { color: '#E31837', glow: 'rgba(227,24,55,0.3)',  bg: 'rgba(227,24,55,0.06)'  },
  Samsung:  { color: '#1428A0', glow: 'rgba(20,40,160,0.3)',  bg: 'rgba(20,40,160,0.06)'  },
  Crucial:  { color: '#00A1E0', glow: 'rgba(0,161,224,0.3)',  bg: 'rgba(0,161,224,0.06)'  },
  'Western Digital': { color: '#0057A8', glow: 'rgba(0,87,168,0.3)', bg: 'rgba(0,87,168,0.06)' },
  // Fuentes
  EVGA:     { color: '#FF6600', glow: 'rgba(255,102,0,0.3)',  bg: 'rgba(255,102,0,0.06)'  },
  Seasonic: { color: '#FFB800', glow: 'rgba(255,184,0,0.3)',  bg: 'rgba(255,184,0,0.06)'  },
  // Gabinetes / MB
  ASUS:     { color: '#00A3E0', glow: 'rgba(0,163,224,0.3)',  bg: 'rgba(0,163,224,0.06)'  },
  MSI:      { color: '#FF0000', glow: 'rgba(255,0,0,0.3)',    bg: 'rgba(255,0,0,0.06)'    },
  GIGABYTE: { color: '#E51B24', glow: 'rgba(229,27,36,0.3)',  bg: 'rgba(229,27,36,0.06)'  },
  ASRock:   { color: '#FF6B00', glow: 'rgba(255,107,0,0.3)',  bg: 'rgba(255,107,0,0.06)'  },
  NZXT:     { color: '#FF0049', glow: 'rgba(255,0,73,0.3)',   bg: 'rgba(255,0,73,0.06)'   },
  Fractal:  { color: '#A0AEC0', glow: 'rgba(160,174,192,0.3)',bg: 'rgba(160,174,192,0.06)'},
  'Cooler Master': { color: '#FF0000', glow: 'rgba(255,0,0,0.3)', bg: 'rgba(255,0,0,0.06)' },
};

const DEFAULT_ACCENT = { color: '#2ae500', glow: 'rgba(42,229,0,0.3)', bg: 'rgba(42,229,0,0.06)' };

function getAccent(brand) {
  return BRAND_ACCENT[brand] || DEFAULT_ACCENT;
}

// ── Componente: Ícono de producto ─────────────────────────────────────────────
function ProductIcon({ category, brand }) {
  const Icon = CATEGORY_ICONS[category] || TbCpu;
  const accent = getAccent(brand);

  return (
    <div
      className="w-full h-full flex items-center justify-center relative"
      style={{ background: accent.bg }}
    >
      {/* Halo de glow centrado */}
      <div
        className="absolute w-20 h-20 rounded-full opacity-40 blur-xl"
        style={{ background: accent.glow }}
      />
      {/* Ícono principal */}
      <Icon
        size={72}
        style={{
          color: accent.color,
          filter: `drop-shadow(0 0 8px ${accent.glow})`,
          position: 'relative',
        }}
      />
    </div>
  );
}

// ── Íconos inline (SVG) ──────────────────────────────────────────────────────
const CheckCircleIcon = ({ size = 14 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm13.36-1.814a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clipRule="evenodd" />
  </svg>
);
const BoltIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width={12} height={12} viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
  </svg>
);
const SpinnerIcon = () => (
  <div className="flex justify-center items-center h-48">
    <div className="relative w-12 h-12">
      <div className="absolute inset-0 rounded-full border-2 border-[var(--color-surface-highest)]" />
      <div
        className="absolute inset-0 rounded-full border-2 border-transparent border-t-[var(--color-neon)] animate-spin"
        style={{ boxShadow: '0 0 10px rgba(42,229,0,0.3)' }}
      />
    </div>
  </div>
);

// ── Componente: Badge de compatibilidad ──────────────────────────────────────
function CompatibleBadge({ isSelected, compatibilityNote }) {
  return (
    <div
      className={`absolute top-3 right-3 flex items-center gap-1 px-2 py-1 rounded-sm text-[11px] font-bold uppercase tracking-wider transition-colors
        ${isSelected
          ? 'bg-[var(--color-neon)] text-[#053900]'
          : 'bg-[rgba(42,229,0,0.15)] text-[var(--color-neon)] border border-[rgba(42,229,0,0.3)]'
        }`}
      title={compatibilityNote}
    >
      <CheckCircleIcon size={12} />
      {isSelected ? 'Seleccionado' : 'Compatible'}
    </div>
  );
}

// ── Componente: Tarjeta de producto ──────────────────────────────────────────
function ProductCard({ product, isSelected, onSelect, compatibilityNote }) {
  return (
    <div
      onClick={() => onSelect(product)}
      className={`glass-panel p-5 flex flex-col cursor-pointer group transition-all duration-300 relative overflow-hidden
        ${isSelected
          ? 'border-[var(--color-neon)] neon-glow'
          : 'hover:border-[rgba(42,229,0,0.4)] hover:-translate-y-0.5 hover:shadow-lg'
        }`}
      style={{
        borderColor: isSelected ? 'var(--color-neon)' : undefined,
        borderWidth: '1px',
        borderStyle: 'solid',
      }}
    >
      {/* Ícono de producto */}
      <div className="relative w-full aspect-square mb-4 bg-[var(--color-surface-low)] overflow-hidden rounded-sm">
        <ProductIcon category={product.category} brand={product.brand} />
        <CompatibleBadge isSelected={isSelected} compatibilityNote={compatibilityNote} />
      </div>

      {/* Info */}
      <div className="flex-grow flex flex-col">
        <h3 className="text-base font-bold text-[var(--color-text)] leading-tight mb-2">
          {product.name}
        </h3>

        {/* Tags técnicos */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {product.brand && (
            <span className="bg-[var(--color-surface-highest)] px-2 py-0.5 text-[10px] font-mono text-[var(--color-text-muted)] uppercase tracking-wider rounded-sm">
              {product.brand}
            </span>
          )}
          {product.socket && (
            <span className="bg-[var(--color-surface-highest)] px-2 py-0.5 text-[10px] font-mono text-[var(--color-neon)] uppercase tracking-wider rounded-sm">
              {product.socket}
            </span>
          )}
          {product.formFactor && (
            <span className="bg-[var(--color-surface-highest)] px-2 py-0.5 text-[10px] font-mono text-[var(--color-text-muted)] uppercase tracking-wider rounded-sm">
              {product.formFactor}
            </span>
          )}
          {product.chipset && (
            <span className="bg-[var(--color-surface-highest)] px-2 py-0.5 text-[10px] font-mono text-[var(--color-text-muted)] uppercase tracking-wider rounded-sm">
              {product.chipset}
            </span>
          )}
        </div>

        {product.description && (
          <p className="text-xs text-[var(--color-text-muted)] line-clamp-2 mb-4 flex-1 leading-relaxed">
            {product.description}
          </p>
        )}

        {/* Footer de la tarjeta */}
        <div className="flex justify-between items-end pt-3 border-t border-[var(--color-border)] mt-auto">
          <div className="flex flex-col">
            <span
              className="text-xl font-bold text-[var(--color-neon)] neon-text-glow font-mono tracking-tight"
            >
              ${product.price.toFixed(2)}
            </span>
            {product.wattage && (
              <span className="text-[10px] font-mono text-[var(--color-text-dim)] flex items-center gap-1 mt-0.5">
                <span className="text-yellow-400"><BoltIcon /></span>
                {product.wattage}W TDP
              </span>
            )}
          </div>
          <button
            onClick={(e) => { e.stopPropagation(); onSelect(product); }}
            className={`text-xs font-bold px-3 py-2 rounded-sm transition-all duration-150
              ${isSelected
                ? 'bg-[var(--color-neon)] text-[#053900] scale-95'
                : 'bg-[rgba(42,229,0,0.12)] text-[var(--color-neon)] border border-[rgba(42,229,0,0.3)] hover:bg-[var(--color-neon)] hover:text-[#053900]'
              }`}
          >
            {isSelected ? '✓ AGREGADO' : 'ADD TO BUILD'}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Componente: Stepper horizontal ───────────────────────────────────────────
function StepperStep({ index, step, isActive, isCompleted, onClick }) {
  const label = STEP_LABELS[step];
  return (
    <div className="flex items-center shrink-0">
      <div className="flex flex-col items-center gap-2">
        <button
          onClick={onClick}
          className={`w-10 h-10 rounded-full border-2 flex items-center justify-center font-bold text-sm
            transition-all duration-300 cursor-pointer
            ${isActive
              ? 'border-[var(--color-neon)] text-[var(--color-neon)] neon-glow'
              : isCompleted
                ? 'border-[var(--color-neon)] bg-[rgba(42,229,0,0.15)] text-[var(--color-neon)]'
                : 'border-[var(--color-border-solid)] text-[var(--color-text-muted)] opacity-50'
            }`}
          style={isActive ? { boxShadow: '0 0 15px rgba(42,229,0,0.3)' } : undefined}
        >
          {isCompleted && !isActive ? <CheckCircleIcon size={18} /> : index + 1}
        </button>
        <span
          className={`text-xs font-mono font-medium transition-colors whitespace-nowrap
            ${isActive
              ? 'text-[var(--color-neon)] neon-text-glow'
              : isCompleted
                ? 'text-[var(--color-neon)] opacity-70'
                : 'text-[var(--color-text-muted)] opacity-50'
            }`}
        >
          {label}
        </span>
      </div>
    </div>
  );
}

function Stepper({ steps, currentStepIndex, build, onStepClick }) {
  return (
    <section className="flex items-start overflow-x-auto pb-2 scrollbar-hide mb-8">
      {steps.map((step, index) => (
        <React.Fragment key={step}>
          <StepperStep
            index={index}
            step={step}
            isActive={index === currentStepIndex}
            isCompleted={!!build[step]}
            onClick={() => onStepClick(index)}
          />
          {index < steps.length - 1 && (
            <div className="stepper-line min-w-[24px] lg:min-w-[40px]" />
          )}
        </React.Fragment>
      ))}
    </section>
  );
}

// ── Componente: Barra de wattage ─────────────────────────────────────────────
function WattageBar({ totalWattage, psuWattage, recommendedWattage }) {
  const maxWattage = psuWattage || Math.max(recommendedWattage * 1.5, 500);
  const percent = Math.min((totalWattage / maxWattage) * 100, 100);
  const isOverload = psuWattage && totalWattage > psuWattage * 0.9;

  return (
    <div>
      <div className="flex justify-between items-end mb-2">
        <span className="text-[10px] font-mono uppercase text-[var(--color-text-muted)] tracking-wider">
          Consumo Est.
        </span>
        <span className={`text-base font-mono font-bold ${isOverload ? 'text-[var(--color-error)]' : 'text-[var(--color-text)]'}`}>
          {totalWattage}W
        </span>
      </div>
      <div className="w-full h-1.5 bg-[var(--color-surface-highest)] rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{
            width: `${percent}%`,
            background: isOverload
              ? 'var(--color-error)'
              : 'linear-gradient(90deg, var(--color-neon), var(--color-neon-bright))',
            boxShadow: isOverload ? undefined : '0 0 6px rgba(42,229,0,0.5)',
          }}
        />
      </div>
      {recommendedWattage > 0 && (
        <p className="text-[10px] font-mono text-[var(--color-text-dim)] mt-1">
          Rec. PSU: {recommendedWattage}W+
        </p>
      )}
    </div>
  );
}

// ── Componente: Sidebar "Your Build" ─────────────────────────────────────────
function BuildSidebar({ steps, build, totalWattage, recommendedWattage, totalPrice }) {
  const psuWattage = build['Power Supply']?.wattage ?? null;

  return (
    <aside className="md:col-span-3">
      <div className="sticky top-24 space-y-4">
        <div className="glass-panel p-6 flex flex-col space-y-5">
          {/* Header */}
          <div className="border-b border-[var(--color-border)] pb-4">
            <h2 className="text-lg font-bold text-[var(--color-neon)] neon-text-glow">
              Your Build
            </h2>
            <p className="text-[10px] font-mono text-[var(--color-text-muted)] mt-0.5 uppercase tracking-wider">
              Configuración actual
            </p>
          </div>

          {/* Lista de componentes */}
          <div className="space-y-3">
            {steps.map((step) => {
              const item = build[step];
              const label = STEP_LABELS[step];
              return (
                <div key={step} className="flex justify-between items-start gap-2">
                  <span className="text-[10px] font-mono uppercase text-[var(--color-text-muted)] tracking-wider shrink-0 pt-0.5 w-20">
                    {label}
                  </span>
                  {item ? (
                    <span className="text-xs text-[var(--color-text)] text-right leading-tight">
                      {item.name.split(' ').slice(0, 4).join(' ')}
                      <span className="text-[var(--color-neon)] font-mono ml-1 block text-[10px]">
                        ${item.price}
                      </span>
                    </span>
                  ) : (
                    <span className="text-[10px] text-[var(--color-error)] opacity-70 font-mono">
                      Not selected
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Wattage + Total */}
          <div className="pt-4 border-t border-[var(--color-border)] space-y-4">
            <WattageBar
              totalWattage={totalWattage}
              psuWattage={psuWattage}
              recommendedWattage={recommendedWattage}
            />

            <div className="flex justify-between items-end">
              <span className="text-[10px] font-mono uppercase text-[var(--color-text-muted)] tracking-wider">
                Total
              </span>
              <span className="text-2xl font-mono font-bold text-[var(--color-neon)] neon-text-glow">
                ${totalPrice.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}

// ── Componente principal: Builder ────────────────────────────────────────────
export default function Builder({ downloadPDFRef }) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [build, setBuild] = useState({});
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const currentCategory = STEPS[currentStepIndex];

  // ── Cálculos derivados ───────────────────────────────────────────────────
  const totalWattage = Object.values(build).reduce((acc, item) => {
    if (item.category !== 'Power Supply' && item.wattage) return acc + item.wattage;
    return acc;
  }, 0);
  const recommendedWattage = Math.ceil(totalWattage * 1.2);
  const totalPrice = Object.values(build).reduce((acc, item) => acc + item.price, 0);

  // ── Nota de compatibilidad contextual por paso ───────────────────────────
  const getCompatibilityNote = useCallback(() => {
    switch (currentCategory) {
      case 'Motherboard':
        return build['CPU']?.socket
          ? `Filtrado para socket ${build['CPU'].socket} ✓`
          : 'Selecciona CPU primero para filtrar por socket';
      case 'Power Supply':
        return recommendedWattage > 0
          ? `Solo PSUs ≥${recommendedWattage}W (consumo ×1.2) ✓`
          : 'Universalmente compatible';
      case 'Case':
        return build['Motherboard']?.formFactor
          ? `Soporta ${build['Motherboard'].formFactor} ✓`
          : 'Selecciona Motherboard primero para filtrar';
      default:
        return 'Universalmente compatible';
    }
  }, [currentCategory, build, recommendedWattage]);

  // ── Fetch de productos ───────────────────────────────────────────────────
  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      let url = `http://localhost:5000/api/products?category=${encodeURIComponent(currentCategory)}`;

      // Filtrado por socket (CPU → Motherboard)
      if (currentCategory === 'Motherboard' && build['CPU']?.socket) {
        url += `&socket=${build['CPU'].socket}`;
      }
      // Filtrado por wattage mínimo (PSU)
      if (currentCategory === 'Power Supply' && recommendedWattage > 0) {
        url += `&minWattage=${recommendedWattage}`;
      }
      // Filtrado por form factor (Motherboard → Case)
      if (currentCategory === 'Case' && build['Motherboard']?.formFactor) {
        url += `&formFactor=${build['Motherboard'].formFactor}`;
      }

      const response = await fetch(url);
      if (!response.ok) throw new Error('Error al obtener productos');
      const data = await response.json();
      setProducts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [currentCategory, build, recommendedWattage]);

  useEffect(() => { fetchProducts(); }, [fetchProducts]);

  // ── Selección de producto ────────────────────────────────────────────────
  const handleSelectProduct = (product) => {
    const newBuild = { ...build, [currentCategory]: product };
    // Si se cambia CPU y el socket no coincide con la MB actual → limpiar MB
    if (currentCategory === 'CPU' && build['Motherboard']?.socket !== product.socket) {
      delete newBuild['Motherboard'];
    }
    setBuild(newBuild);
    if (currentStepIndex < STEPS.length - 1) {
      setCurrentStepIndex(currentStepIndex + 1);
    }
  };

  // ── Generación de PDF ────────────────────────────────────────────────────
  const handleDownloadPDF = useCallback(() => {
    try {
      const doc = new jsPDF();

      doc.setFontSize(22);
      doc.setTextColor(18, 19, 23);
      doc.text('PCBuilderPro', 14, 20);
      doc.setTextColor(42, 229, 0);
      doc.text('.', 14 + doc.getTextWidth('PCBuilderPro'), 20);

      doc.setFontSize(11);
      doc.setTextColor(100, 100, 100);
      doc.text('Presupuesto Oficial de Componentes', 14, 28);
      doc.setDrawColor(200, 200, 200);
      doc.line(14, 32, 196, 32);

      const tableData = STEPS.map(step => {
        const item = build[step];
        return [
          STEP_LABELS[step],
          item ? `${item.name} (${item.brand})` : 'No seleccionado',
          item ? `$${item.price.toFixed(2)}` : '-',
        ];
      });

      autoTable(doc, {
        startY: 40,
        head: [['Categoría', 'Componente', 'Precio']],
        body: tableData,
        theme: 'striped',
        headStyles: { fillColor: [240, 240, 240], textColor: [50, 50, 50] },
        bodyStyles: { textColor: [80, 80, 80] },
        columnStyles: {
          0: { cellWidth: 35, fontStyle: 'bold' },
          1: { cellWidth: 110 },
          2: { cellWidth: 35, halign: 'right' },
        },
      });

      const finalY = doc.lastAutoTable.finalY || 150;
      doc.setFontSize(10);
      doc.setTextColor(100, 100, 100);
      doc.text('Información Energética', 14, finalY + 15);
      doc.setFontSize(11);
      doc.setTextColor(50, 50, 50);
      doc.text(`Consumo estimado: ${totalWattage}W`, 14, finalY + 22);
      doc.text(`Fuente recomendada: ${recommendedWattage}W+`, 14, finalY + 28);

      doc.setTextColor(100, 100, 100);
      doc.setFontSize(10);
      doc.text('Costo Total', 196, finalY + 15, { align: 'right' });
      doc.setFontSize(22);
      doc.setTextColor(42, 229, 0);
      doc.text(`$${totalPrice.toFixed(2)}`, 196, finalY + 25, { align: 'right' });

      doc.save('PCBuilderPro-Presupuesto.pdf');
    } catch (err) {
      console.error('Error generating PDF:', err);
    }
  }, [build, totalWattage, recommendedWattage, totalPrice]);

  // Exponer el handler al nav a través del ref
  if (downloadPDFRef) downloadPDFRef.current = handleDownloadPDF;

  // ── Nota de compatibilidad activa ────────────────────────────────────────
  const compatibilityNote = getCompatibilityNote();

  // ── Render ───────────────────────────────────────────────────────────────
  return (
    <div className="max-w-[1440px] mx-auto px-8 py-8">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">

        {/* ── Área principal (9 columnas) ─────────────────────────────── */}
        <div className="md:col-span-9 space-y-8">

          {/* Stepper */}
          <Stepper
            steps={STEPS}
            currentStepIndex={currentStepIndex}
            build={build}
            onStepClick={setCurrentStepIndex}
          />

          {/* Heading de la sección activa */}
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-[var(--color-text)]">
              Selecciona{' '}
              <span className="text-[var(--color-neon)] neon-text-glow">
                {currentCategory === 'Power Supply' ? 'Fuente de Poder' : currentCategory}
              </span>
            </h1>
            <p className="text-sm text-[var(--color-text-muted)] mt-1.5 font-mono">
              {compatibilityNote}
            </p>
          </div>

          {/* Grid de productos */}
          <div className="glass-panel p-6 min-h-[300px]">
            {loading ? (
              <SpinnerIcon />
            ) : error ? (
              <div className="flex flex-col items-center justify-center h-48 gap-4">
                <p className="text-[var(--color-error)] font-mono text-sm">{error}</p>
                <button
                  onClick={fetchProducts}
                  className="px-4 py-2 text-xs font-bold border border-[var(--color-neon)] text-[var(--color-neon)] rounded-sm hover:bg-[rgba(42,229,0,0.1)] transition-colors font-mono"
                >
                  ↺ Reintentar
                </button>
              </div>
            ) : products.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {products.map((product) => (
                  <ProductCard
                    key={product._id}
                    product={product}
                    isSelected={build[currentCategory]?._id === product._id}
                    onSelect={handleSelectProduct}
                    compatibilityNote={compatibilityNote}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-[var(--color-text-muted)] font-mono text-sm">
                  No hay productos disponibles para {currentCategory}.
                </p>
                <p className="text-xs text-[var(--color-text-dim)] mt-2 font-mono">
                  Más componentes próximamente.
                </p>
              </div>
            )}
          </div>

          {/* Controles de navegación entre pasos */}
          <div className="flex justify-between items-center">
            <button
              onClick={() => setCurrentStepIndex(i => Math.max(0, i - 1))}
              disabled={currentStepIndex === 0}
              className="px-5 py-2 text-sm font-mono font-semibold border border-[var(--color-border-solid)]
                text-[var(--color-text-muted)] rounded-sm
                hover:border-[var(--color-neon)] hover:text-[var(--color-neon)]
                disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              ← Anterior
            </button>
            <span className="text-xs font-mono text-[var(--color-text-dim)]">
              {currentStepIndex + 1} / {STEPS.length}
            </span>
            <button
              onClick={() => setCurrentStepIndex(i => Math.min(STEPS.length - 1, i + 1))}
              disabled={currentStepIndex === STEPS.length - 1}
              className="px-5 py-2 text-sm font-mono font-semibold
                bg-[rgba(42,229,0,0.12)] border border-[rgba(42,229,0,0.3)]
                text-[var(--color-neon)] rounded-sm
                hover:bg-[var(--color-neon)] hover:text-[#053900]
                disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              Siguiente →
            </button>
          </div>
        </div>

        {/* ── Sidebar sticky (3 columnas) ──────────────────────────────── */}
        <BuildSidebar
          steps={STEPS}
          build={build}
          totalWattage={totalWattage}
          recommendedWattage={recommendedWattage}
          totalPrice={totalPrice}
        />
      </div>
    </div>
  );
}

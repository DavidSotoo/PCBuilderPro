import React, { useState, useEffect } from 'react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

const steps = [
  'CPU',
  'Motherboard',
  'RAM',
  'GPU',
  'Storage',
  'Power Supply',
  'Case'
];

export default function Builder() {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [build, setBuild] = useState({});
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const currentCategory = steps[currentStepIndex];

  const totalWattage = Object.values(build).reduce((acc, item) => {
    if (item.category !== 'Power Supply' && item.wattage) {
      return acc + item.wattage;
    }
    return acc;
  }, 0);
  
  const recommendedWattage = Math.ceil(totalWattage * 1.2);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError(null);
      try {
        let url = `http://localhost:5000/api/products?category=${currentCategory}`;
        
        // Filtrado inteligente: Si es Motherboard y ya hay CPU, buscar por socket
        if (currentCategory === 'Motherboard' && build['CPU']?.socket) {
          url += `&socket=${build['CPU'].socket}`;
        }

        // Filtrado de PSU: Mostrar solo las que cumplan con la capacidad recomendada
        if (currentCategory === 'Power Supply' && recommendedWattage > 0) {
          url += `&minWattage=${recommendedWattage}`;
        }

        // Filtrado de Case: Mostrar solo los que soporten el tamaño de la Motherboard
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
    };

    fetchProducts();
  }, [currentCategory, build]);

  const handleSelectProduct = (product) => {
    // Si cambiamos la CPU, limpiamos la Motherboard por si hay incompatibilidad
    const newBuild = { ...build, [currentCategory]: product };
    if (currentCategory === 'CPU' && build['Motherboard']?.socket !== product.socket) {
      delete newBuild['Motherboard'];
    }

    setBuild(newBuild);
    
    if (currentStepIndex < steps.length - 1) {
      setCurrentStepIndex(currentStepIndex + 1);
    }
  };

  const handleDownloadPDF = () => {
    try {
      const doc = new jsPDF();
      
      // Título y Logo
      doc.setFontSize(24);
      doc.setTextColor(30, 30, 30);
      doc.text('PC', 14, 20);
      doc.setTextColor(118, 185, 0); // Nvidia green
      doc.text('Builder', 25, 20);
      doc.setTextColor(30, 30, 30);
      doc.text('Pro', 51, 20);
      
      doc.setFontSize(12);
      doc.setTextColor(100, 100, 100);
      doc.text('Presupuesto Oficial de Componentes', 14, 28);
      
      // Línea divisoria
      doc.setDrawColor(200, 200, 200);
      doc.line(14, 32, 196, 32);

      // Datos de tabla
      const tableData = steps.map(step => {
        const item = build[step];
        return [
          step,
          item ? `${item.name} (${item.brand})` : 'No seleccionado',
          item ? `$${item.price}` : '-'
        ];
      });

      autoTable(doc, {
        startY: 40,
        head: [['Categoría', 'Componente Seleccionado', 'Precio']],
        body: tableData,
        theme: 'striped',
        headStyles: { fillColor: [240, 240, 240], textColor: [50, 50, 50] },
        bodyStyles: { textColor: [80, 80, 80] },
        columnStyles: {
          0: { cellWidth: 40, fontStyle: 'bold' },
          1: { cellWidth: 100 },
          2: { cellWidth: 40, halign: 'right' }
        }
      });

      const finalY = doc.lastAutoTable.finalY || 150;
      
      // Resumen Energético
      doc.setFontSize(10);
      doc.setTextColor(100, 100, 100);
      doc.text('Información Energética', 14, finalY + 15);
      
      doc.setFontSize(12);
      doc.setTextColor(50, 50, 50);
      doc.text(`Consumo estimado: ${totalWattage}W`, 14, finalY + 22);
      doc.text(`Fuente recomendada: ${recommendedWattage}W+`, 14, finalY + 28);
      
      // Costo Total
      const totalPrice = Object.values(build).reduce((acc, item) => acc + item.price, 0);
      doc.setFontSize(12);
      doc.setTextColor(100, 100, 100);
      doc.text('Costo Total', 196, finalY + 15, { align: 'right' });
      
      doc.setFontSize(24);
      doc.setTextColor(0, 168, 204); // Electric blue
      doc.text(`$${totalPrice}`, 196, finalY + 25, { align: 'right' });

      doc.save('PC-Builder-Pro-Presupuesto.pdf');
    } catch (err) {
      console.error('Error generating PDF:', err);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-white">
          Build Your <span className="text-[var(--color-nvidia)]">Dream PC</span>
        </h1>
        <div className="flex flex-col items-end">
          <div className="text-lg font-semibold text-gray-400">
            Total: <span className="text-[var(--color-electric)]">
              ${Object.values(build).reduce((acc, item) => acc + item.price, 0)}
            </span>
          </div>
          <div className="text-sm font-medium text-gray-500 mt-1">
            Consumo estimado: <span className="text-[var(--color-nvidia)]">{totalWattage} W</span>
            {totalWattage > 0 && <span className="text-xs text-gray-600 ml-2">(Rec: {recommendedWattage}W+)</span>}
          </div>
        </div>
      </div>

      {/* Step Indicator */}
      <div className="flex overflow-x-auto space-x-2 pb-4 mb-8 custom-scrollbar">
        {steps.map((step, index) => {
          const isActive = index === currentStepIndex;
          const isCompleted = !!build[step];
          
          return (
            <button
              key={step}
              onClick={() => setCurrentStepIndex(index)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors
                ${isActive 
                  ? 'bg-[var(--color-nvidia)] text-gray-900 shadow-[0_0_15px_rgba(118,185,0,0.4)]' 
                  : isCompleted
                    ? 'bg-[var(--color-dark-surface)] border border-[var(--color-nvidia)] text-[var(--color-nvidia)]'
                    : 'bg-[var(--color-dark-surface)] text-gray-500 hover:text-gray-300'
                }`}
            >
              {index + 1}. {step}
            </button>
          );
        })}
      </div>

      {/* Product List */}
      <div className="bg-[var(--color-dark-surface)] border border-[var(--color-dark-border)] rounded-xl p-6 shadow-xl min-h-[300px]">
        <h2 className="text-2xl font-semibold mb-6 text-white border-b border-[var(--color-dark-border)] pb-4 flex items-center justify-between">
          <span>Select <span className="text-[var(--color-electric)]">{currentCategory}</span></span>
          {currentCategory === 'Motherboard' && build['CPU'] && (
            <span className="text-sm font-normal text-gray-400 bg-[var(--color-dark-bg)] px-3 py-1 rounded-full border border-[var(--color-dark-border)]">
              Filtered for <span className="text-[var(--color-nvidia)]">{build['CPU'].socket}</span>
            </span>
          )}
        </h2>
        
        {loading ? (
          <div className="flex justify-center items-center h-48">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[var(--color-electric)]"></div>
          </div>
        ) : error ? (
          <div className="text-center py-12 text-red-400">
            <p>{error}</p>
          </div>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => {
              const isSelected = build[currentCategory]?._id === product._id;
              
              return (
                <div 
                  key={product._id}
                  onClick={() => handleSelectProduct(product)}
                  className={`relative p-5 rounded-xl border-2 cursor-pointer transition-all duration-300 flex flex-col
                    ${isSelected 
                      ? 'border-[var(--color-electric)] bg-[rgba(0,210,255,0.05)] shadow-[0_0_20px_rgba(0,210,255,0.15)]' 
                      : 'border-[var(--color-dark-border)] bg-[var(--color-dark-surface)] hover:border-gray-500 hover:-translate-y-1 hover:shadow-lg'
                    }`}
                >
                  <div className="w-full aspect-video bg-black/40 rounded-lg mb-4 flex items-center justify-center p-3 overflow-hidden border border-white/5">
                    <img 
                      src={product.imageUrl || 'https://images.unsplash.com/photo-1591405351990-4726e331f141?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'} 
                      alt={product.name} 
                      className="w-full h-full object-contain filter drop-shadow-md hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {isSelected && (
                    <div className="absolute top-3 right-3 text-[var(--color-electric)] bg-[#0f0f0f] rounded-full p-1 shadow-md z-10">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                  )}
                  
                  <div className="flex-1 flex flex-col">
                    <h3 className="text-lg font-bold text-gray-100 leading-tight mb-1">{product.name}</h3>
                    <div className="flex justify-between items-center mb-2">
                      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{product.brand}</p>
                      {product.socket && <span className="text-[10px] font-bold text-[var(--color-nvidia)] border border-[var(--color-nvidia)]/50 px-1.5 py-0.5 rounded">{product.socket}</span>}
                    </div>
                    {product.description && <p className="text-xs text-gray-500 mb-4 line-clamp-2 flex-1">{product.description}</p>}
                    
                    <div className="flex justify-between items-end pt-3 border-t border-[var(--color-dark-border)] mt-auto">
                      <p className="text-2xl font-extrabold text-white tracking-tight">${product.price}</p>
                      {product.wattage ? (
                         <p className="text-xs font-medium text-gray-400 bg-gray-800/80 px-2 py-1 rounded flex items-center gap-1">
                           <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 text-yellow-500" viewBox="0 0 20 20" fill="currentColor">
                             <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                           </svg>
                           {product.wattage}W
                         </p>
                      ) : <span />}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12 text-gray-500">
            <p>No products found for {currentCategory}.</p>
            <p className="text-sm mt-2">More items coming soon!</p>
          </div>
        )}
      </div>
      
      {/* Build Summary Preview */}
      <div className="mt-8 p-6 bg-[#0a0a0a] rounded-xl border border-[var(--color-dark-border)]">
        <h3 className="text-xl font-bold text-white mb-4">Current Build</h3>
        <ul className="space-y-3">
          {steps.map(step => (
            <li key={`summary-${step}`} className="flex justify-between items-center border-b border-[var(--color-dark-border)] pb-2">
              {build[step] ? (
                <>
                  <span className="text-gray-400 w-32">{step}</span>
                  <span className="text-gray-200 flex-1">{build[step].name} <span className="text-xs text-gray-500">({build[step].brand})</span></span>
                  <span className="text-white font-medium">${build[step].price}</span>
                </>
              ) : (
                <>
                  <span className="text-gray-600/50 w-32">{step}</span>
                  <span className="text-gray-700/50 flex-1 italic">Not selected</span>
                </>
              )}
            </li>
          ))}
        </ul>
      </div>

      {/* Botón de Acción */}
      <div className="mt-6 flex justify-end">
        <button 
          onClick={handleDownloadPDF}
          className="flex items-center gap-2 bg-[var(--color-nvidia)] hover:bg-[var(--color-nvidia-dark)] text-gray-900 font-bold py-3 px-6 rounded-lg transition-colors shadow-[0_0_15px_rgba(118,185,0,0.3)] hover:shadow-[0_0_20px_rgba(118,185,0,0.5)]"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
          Generar Presupuesto PDF
        </button>
      </div>

      {/* Botón eliminado la parte del ref oculto */}
    </div>
  );
}

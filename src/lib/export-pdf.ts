import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export async function exportToPDF(elementId: string, filename: string) {
  const originalElement = document.getElementById(elementId);
  if (!originalElement) {
    console.error(`Element with id ${elementId} not found`);
    return;
  }

  let wrapper: HTMLDivElement | null = null;

  try {
    // 1. Clone into temporary hidden container to isolate PDF rendering
    wrapper = document.createElement("div");
    wrapper.style.position = "absolute";
    wrapper.style.left = "0";
    wrapper.style.top = "0";
    wrapper.style.zIndex = "-9999";
    wrapper.style.pointerEvents = "none";
    wrapper.style.width = `${originalElement.offsetWidth}px`;
    wrapper.style.height = `${originalElement.offsetHeight}px`; // Critical: prevent SVGs from collapsing
    wrapper.style.backgroundColor = "#0f172a"; // Safe export color background
    
    const clone = originalElement.cloneNode(true) as HTMLElement;
    clone.style.width = `${originalElement.offsetWidth}px`;
    clone.style.height = `${originalElement.offsetHeight}px`;
    clone.style.margin = "0";
    wrapper.appendChild(clone);
    document.body.appendChild(wrapper);

    // 2. Apply simplified export-only styles & replace unsupported colors
    const elements = wrapper.getElementsByTagName('*');
    for (let i = 0; i < elements.length; i++) {
      const el = elements[i] as HTMLElement;
      
      // Strip glassmorphism completely to avoid blending errors
      el.style.backdropFilter = 'none';
      el.style.setProperty('-webkit-backdrop-filter', 'none');

      // Parse classes to manually enforce safe color overrides
      const classList = Array.from(el.classList);
      
      if (classList.some(c => c.startsWith('bg-gradient'))) {
        if (classList.includes('absolute') && classList.includes('inset-0')) {
          el.style.display = 'none'; // Hide decorative overlay so it doesn't block text
        } else {
          el.style.background = '#111827';
          el.style.backgroundImage = 'none';
        }
      }
      if (classList.includes('bg-white/5') || classList.includes('bg-white/10')) {
        el.style.backgroundColor = 'rgba(15,23,42,0.95)';
      }
      if (classList.includes('bg-black/20') || classList.includes('bg-black/40')) {
        el.style.backgroundColor = '#0f172a';
      }
      if (classList.includes('bg-teal-950/10') || classList.includes('bg-teal-950/20')) {
        el.style.backgroundColor = '#1e293b';
      }
      if (classList.includes('bg-emerald-500/10') || classList.includes('bg-emerald-500/20')) {
        el.style.backgroundColor = 'rgba(16, 185, 129, 0.1)';
      }
      if (classList.includes('bg-teal-500/10') || classList.includes('bg-teal-500/20')) {
        el.style.backgroundColor = 'rgba(20, 184, 166, 0.1)';
      }
      
      // Text Color enforcement
      if (classList.includes('text-gray-400') || classList.includes('text-gray-500')) el.style.color = 'rgb(156, 163, 175)';
      if (classList.includes('text-emerald-400')) el.style.color = 'rgb(52, 211, 153)';
      if (classList.includes('text-teal-400')) el.style.color = 'rgb(45, 212, 191)';
      if (classList.includes('text-white')) el.style.color = 'rgb(255, 255, 255)';
      
      // Fallback for any lingering inline OKLCH/LAB strings from external libraries
      if (el.style.color && (el.style.color.includes('oklch') || el.style.color.includes('lab'))) {
        el.style.color = 'rgb(156, 163, 175)';
      }
      if (el.style.backgroundColor && (el.style.backgroundColor.includes('oklch') || el.style.backgroundColor.includes('lab'))) {
        el.style.backgroundColor = '#111827';
      }
      if (el.style.borderColor && (el.style.borderColor.includes('oklch') || el.style.borderColor.includes('lab'))) {
        el.style.borderColor = 'rgba(255, 255, 255, 0.1)';
      }

      // ULTIMATE BULLETPROOF CHECK: Read computed styles to catch ANY remaining oklab/oklch from external CSS variables
      const computed = window.getComputedStyle(el);
      const colorProps = [
        'color', 'backgroundColor', 'borderTopColor', 'borderRightColor', 
        'borderBottomColor', 'borderLeftColor', 'fill', 'stroke', 
        'boxShadow', 'backgroundImage', 'textShadow'
      ];
      
      for (const prop of colorProps) {
        const val = (computed as any)[prop];
        if (val && (val.includes('oklch') || val.includes('oklab') || val.includes('lab('))) {
          const cssPropName = prop.replace(/([A-Z])/g, "-$1").toLowerCase();
          if (prop === 'boxShadow' || prop === 'textShadow' || prop === 'backgroundImage') {
             el.style.setProperty(cssPropName, 'none', 'important');
          } else if (prop === 'backgroundColor') {
             el.style.setProperty(cssPropName, '#111827', 'important');
          } else {
             el.style.setProperty(cssPropName, 'rgb(156, 163, 175)', 'important');
          }
        }
      }
    }

    // Small delay to ensure the browser repaints the off-screen clone with safe colors
    await new Promise(res => setTimeout(res, 50));

    // 3. Render PDF with html2canvas on the safe clone, suppressing warnings
    const canvas = await html2canvas(wrapper, {
      scale: 2, 
      useCORS: true,
      backgroundColor: '#0f172a', 
      logging: false, // Suppresses non-critical parsing warnings & browser error overlays
    });

    const imgData = canvas.toDataURL("image/png");
    
    // 4. Generate exact-fit PDF
    const pdfWidth = 210; 
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    
    const pdf = new jsPDF({
      orientation: pdfWidth > pdfHeight ? "landscape" : "portrait",
      unit: "mm",
      format: [pdfWidth, pdfHeight]
    });

    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save(`${filename}.pdf`);
  } catch (error) {
    console.error("Error generating PDF:", error);
  } finally {
    // 5. Always cleanup the hidden container so it doesn't leak memory
    if (wrapper && document.body.contains(wrapper)) {
      document.body.removeChild(wrapper);
    }
  }
}

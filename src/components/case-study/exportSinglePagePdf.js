'use client';

/**
 * Exports the full case study as ONE continuous single-page PDF.
 * Captures each <section className="ed-sec"> individually so large vertical height
 * never hits Chromium's max canvas size limit, then stacks all 15 sections seamlessly
 * onto one PDF page sized under the 14,400pt PDF specification limit.
 */
export async function exportSinglePagePdf(filename = 'Fresh-Art-Club-Case-Study') {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  const pageEl = document.querySelector('main.ed-page');
  const articleEl = pageEl?.querySelector('article.ed-container');
  if (!pageEl || !articleEl) return;

  const savedScrollY = window.scrollY;
  pageEl.classList.add('is-exporting-pdf');

  try {
    // 1. Force all lazy images to load & decode eagerly
    const imgs = Array.from(articleEl.querySelectorAll('img'));
    imgs.forEach((img) => {
      img.loading = 'eager';
    });

    await Promise.race([
      Promise.all(
        imgs.map((img) => {
          if (img.complete && img.naturalWidth > 0) {
            return typeof img.decode === 'function' ? img.decode().catch(() => {}) : Promise.resolve();
          }
          return new Promise((resolve) => {
            img.addEventListener('load', resolve, { once: true });
            img.addEventListener('error', resolve, { once: true });
          });
        })
      ),
      new Promise((resolve) => setTimeout(resolve, 3500)),
    ]);

    // Allow React/Framer styles to flush after removing opacity: 0
    await new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve, 160)));

    const sections = Array.from(articleEl.querySelectorAll('section.ed-sec'));
    if (!sections.length) return;

    const [{ toJpeg }, { jsPDF }] = await Promise.all([
      import('html-to-image'),
      import('jspdf'),
    ]);

    const captured = [];
    for (const sec of sections) {
      const rect = sec.getBoundingClientRect();
      const w = Math.max(800, Math.round(rect.width || sec.scrollWidth));
      const h = Math.max(80, Math.round(sec.scrollHeight || rect.height));
      const safeRatio = h * 1.5 > 12000 ? Number((11000 / h).toFixed(2)) : 1.5;

      const dataUrl = await toJpeg(sec, {
        quality: 0.92,
        backgroundColor: '#FAF8F4',
        pixelRatio: safeRatio,
        width: w,
        height: h,
        style: {
          margin: '0',
          opacity: '1',
          transform: 'none',
        },
        cacheBust: true,
        filter: (node) => {
          if (!node || !node.classList) return true;
          return (
            !node.classList.contains('ed-sv-launch') &&
            !node.classList.contains('ed-sv-scroll-hint') &&
            !node.classList.contains('ed-inline-expand') &&
            !node.classList.contains('ed-back-link') &&
            !node.classList.contains('ed-pdf-btn') &&
            !node.classList.contains('ed-hero-links') &&
            !node.classList.contains('fj-tabs')
          );
        },
      });

      captured.push({ dataUrl, w, h });
    }

    // 2. Compute unified PDF dimensions in points (must stay <= 14,400pt per PDF spec)
    const baseWidth = Math.max(...captured.map((c) => c.w));
    const padPt = 28;
    let contentW = 720;
    const rawTotalH = captured.reduce((acc, c) => acc + (c.h * contentW) / baseWidth, 0);

    // Clamp total single-page PDF height safely under 14,000pt (with top+bottom padding)
    const maxAllowedContentH = 13600;
    if (rawTotalH > maxAllowedContentH) {
      const scaleDown = maxAllowedContentH / rawTotalH;
      contentW = Math.floor(contentW * scaleDown);
    }

    const scaledItems = captured.map((c) => {
      const itemW = (c.w * contentW) / baseWidth;
      const itemH = (c.h * contentW) / baseWidth;
      return { ...c, itemW, itemH };
    });

    const pdfW = Math.round(contentW + padPt * 2);
    const pdfH = Math.round(
      scaledItems.reduce((acc, item) => acc + item.itemH, 0) + padPt * 2
    );

    const pdf = new jsPDF({
      orientation: pdfW > pdfH ? 'l' : 'p',
      unit: 'pt',
      format: [pdfW, pdfH],
      compress: true,
    });

    // Warm ivory page backdrop
    pdf.setFillColor(250, 248, 244);
    pdf.rect(0, 0, pdfW, pdfH, 'F');

    let y = padPt;
    for (const item of scaledItems) {
      pdf.addImage(item.dataUrl, 'JPEG', padPt, y, item.itemW, item.itemH, undefined, 'FAST');
      y += item.itemH;
    }

    pdf.save(`${filename}.pdf`);
  } finally {
    pageEl.classList.remove('is-exporting-pdf');
    window.scrollTo({ top: savedScrollY });
  }
}

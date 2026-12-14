/* Tiny dependency-free PDF writer: one A4 page of text lines (Helvetica or Courier).
 * Enough for a real, openable report file generated in the browser.
 * Usage: UIUXPdf.textPage([{text, size, bold, mono, gap}], 'Title') -> Blob */
(function () {
  'use strict';
  const ascii = s => String(s)
    .replace(/[–—]/g, '-').replace(/[‘’]/g, "'").replace(/[“”]/g, '"')
    .replace(/•/g, '*').replace(/·/g, '-').replace(/−/g, '-').replace(/€/g, 'EUR ')
    .replace(/[^\x20-\x7E]/g, '');
  const escPdf = s => ascii(s).replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');

  function textPage(lines, title) {
    let y = 800;
    const ops = ['BT'];
    lines.forEach(l => {
      const size = l.size || 11;
      y -= (l.gap != null ? l.gap : size * 1.5);
      ops.push(`/${l.mono ? (l.bold ? 'F4' : 'F3') : (l.bold ? 'F2' : 'F1')} ${size} Tf`, `1 0 0 1 56 ${y.toFixed(1)} Tm`, `(${escPdf(l.text)}) Tj`);
    });
    ops.push('ET');
    const stream = ops.join('\n');
    const objs = [
      '<< /Type /Catalog /Pages 2 0 R >>',
      '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
      '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R /F3 8 0 R /F4 9 0 R >> >> /Contents 6 0 R >>',
      '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',
      '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>',
      `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`,
      `<< /Title (${escPdf(title || 'Report')}) /Producer (Concept Collection) >>`,
      '<< /Type /Font /Subtype /Type1 /BaseFont /Courier /Encoding /WinAnsiEncoding >>',
      '<< /Type /Font /Subtype /Type1 /BaseFont /Courier-Bold /Encoding /WinAnsiEncoding >>'
    ];
    let out = '%PDF-1.4\n';
    const offsets = [];
    objs.forEach((o, i) => { offsets.push(out.length); out += `${i + 1} 0 obj\n${o}\nendobj\n`; });
    const xref = out.length;
    out += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n` + offsets.map(o => String(o).padStart(10, '0') + ' 00000 n \n').join('');
    out += `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R /Info 7 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
    return new Blob([out], { type: 'application/pdf' });
  }

  window.UIUXPdf = { textPage };
})();

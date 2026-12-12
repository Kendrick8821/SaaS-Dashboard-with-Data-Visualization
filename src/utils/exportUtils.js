// src/utils/exportUtils.js
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

/**
 * 1. EXPORT TO CSV (Fungsi Lama Kamu)
 */
export const exportToCSV = (data, filename = 'report.csv') => {
  if (!data || !data.length) return;

  const headers = Object.keys(data[0]);
  
  const csvContent = [
    headers.join(','), 
    ...data.map(row => headers.map(fieldName => JSON.stringify(row[fieldName])).join(','))
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

/**
 * 2. EXPORT TO PDF (Fungsi Baru - Enterprise Grade)
 */
export const exportToPDF = (data, filename = 'saas-report.pdf') => {
  const doc = new jsPDF();
  
  // --- HEADER ---
  doc.setFontSize(22);
  doc.setTextColor(37, 99, 235); // Warna biru primary
  doc.text('SaaSify Analytics Report', 14, 22);
  
  doc.setFontSize(10);
  doc.setTextColor(100);
  doc.text(`Generated on: ${new Date().toLocaleDateString('id-ID', { dateStyle: 'long' })}`, 14, 30);
  doc.text('Confidential - Internal Use Only', 14, 35);

  doc.setDrawColor(229, 231, 235);
  doc.line(14, 40, 196, 40); // Garis pemisah tipis

  // --- SUMMARY METRICS BOXES ---
  doc.setFontSize(11);
  doc.setTextColor(50);
  doc.text('Performance Summary', 14, 50);
  
  // Data dummy untuk ringkasan (bisa diganti dynamic nanti) 
  const metrics = [
    { label: 'Total Revenue', value: '$16,540', color: [37, 99, 235] },
    { label: 'Active Users', value: '1,240', color: [16, 185, 129] },
    { label: 'Bounce Rate', value: '42.3%', color: [239, 68, 68] }
  ];
  
  let xPos = 14;
  metrics.forEach((m) => {
    // Kotak background
    doc.setFillColor(243, 244, 246); 
    doc.roundedRect(xPos, 55, 58, 22, 3, 3, 'F');
    
    // Label
    doc.setFontSize(8);
    doc.setTextColor(100);
    doc.text(m.label, xPos + 4, 62);
    
    // Value
    doc.setFontSize(14);
    doc.setTextColor(...m.color);
    doc.text(m.value, xPos + 4, 71);
    
    xPos += 62; // Geser ke kanan untuk kotak berikutnya
  });

  // --- DATA TABLE ---
  doc.setFontSize(11);
  doc.setTextColor(50);
  doc.text('Detailed Revenue Data', 14, 95);

  // Siapkan data array untuk tabel
  const tableBody = data.map(item => [
    item.name, 
    `$${item.revenue.toLocaleString()}`, 
    `$${item.profit.toLocaleString()}`
  ]);

  autoTable(doc, {
    startY: 100,
    head: [['Month', 'Revenue', 'Profit']],
    body: tableBody,
    theme: 'grid',
    headStyles: { 
      fillColor: [37, 99, 235], // Header biru
      textColor: 255, 
      fontStyle: 'bold' 
    },
    alternateRowStyles: { fillColor: [249, 250, 251] }, // Baris selang-seling abu muda
    styles: { fontSize: 9, cellPadding: 4, lineColor: [229, 231, 235] },
    margin: { left: 14, right: 14 }
  });

  // --- FOOTER (Nomor Halaman) ---
  const pageCount = doc.internal.getNumberOfPages();
  for(let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(150);
    doc.text(
      `Page ${i} of ${pageCount} | SaaSify Dashboard`, 
      14, 
      doc.internal.pageSize.height - 10
    );
  }

  // TRIGGER DOWNLOAD
  doc.save(filename);
};
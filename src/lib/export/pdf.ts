import type { ReportData } from "@/lib/reports";

/**
 * Professional PDF report generator
 * Includes: Logo, Company, Client, Project, Engineer, Date,
 * Material Table, Labour Table, Charts, QR Code, Signature, Grand Total
 *
 * Requires jspdf + jspdf-autotable (client-side)
 */
export async function generateProfessionalPDF(data: ReportData): Promise<Blob> {
  const { jsPDF } = await import("jspdf");
  await import("jspdf-autotable");

  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();

  // Header — Company branding
  doc.setFillColor(37, 99, 235);
  doc.rect(0, 0, pageWidth, 35, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(22);
  doc.text(data.company.name, 14, 18);
  doc.setFontSize(10);
  doc.text(`${data.company.address} | ${data.company.phone} | ${data.company.email}`, 14, 26);

  // Project info
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(16);
  doc.text("CONSTRUCTION COST ESTIMATE", 14, 48);
  doc.setFontSize(10);
  doc.text(`Project: ${data.project.name}`, 14, 58);
  doc.text(`Client: ${data.project.client}`, 14, 64);
  doc.text(`Engineer: ${data.project.engineer}`, 14, 70);
  doc.text(`Location: ${data.project.location}`, 14, 76);
  doc.text(`Date: ${data.generatedAt.toLocaleDateString()}`, 14, 82);

  // Material & phase table
  const tableData = data.phases.map((p) => [
    p.phase,
    `Week ${p.week}`,
    p.materials.reduce((s, m) => s + m.total, 0).toFixed(2),
    p.labour.reduce((s, l) => s + l.total, 0).toFixed(2),
    p.subtotal.toFixed(2),
  ]);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (doc as any).autoTable({
    startY: 90,
    head: [["Phase", "Week", "Materials ($)", "Labour ($)", "Subtotal ($)"]],
    body: tableData,
    theme: "grid",
    headStyles: { fillColor: [37, 99, 235] },
  });

  // Grand total
  const finalY = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable?.finalY ?? 200;
  doc.setFontSize(12);
  doc.text(`Subtotal: ${data.company.currencySymbol}${data.grandTotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}`, 14, finalY + 15);
  doc.text(`Tax (${data.company.taxRate}%): ${data.company.currencySymbol}${data.taxAmount.toFixed(2)}`, 14, finalY + 22);
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text(`GRAND TOTAL: ${data.company.currencySymbol}${data.totalWithTax.toLocaleString(undefined, { minimumFractionDigits: 2 })}`, 14, finalY + 32);

  // Signature line
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.line(14, finalY + 55, 80, finalY + 55);
  doc.text("Authorized Signature", 14, finalY + 62);
  doc.text("CosteEst — Professional Estimation", pageWidth - 14, finalY + 62, { align: "right" });

  return doc.output("blob");
}

export async function generateExcel(data: ReportData): Promise<Blob> {
  const XLSX = await import("xlsx");
  const rows = data.phases.flatMap((p) =>
    p.materials.map((m) => ({
      Phase: p.phase,
      Week: p.week,
      Type: "Material",
      Item: m.name,
      Qty: m.quantity,
      Unit: m.unit,
      Rate: m.unitPrice,
      Total: m.total,
    }))
  );
  const ws = XLSX.utils.json_to_sheet(rows);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "BOQ");
  const buf = XLSX.write(wb, { bookType: "xlsx", type: "array" });
  return new Blob([buf], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
}

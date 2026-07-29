import { Injectable, inject } from '@angular/core';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import 'svg2pdf.js';
import { IesStore } from '../../stores/ies.store';
import { calculateEfficacy, calculateTotalLumens } from '../../utils/lumens.helpers';

@Injectable({ providedIn: 'root' })
export class PdfExportService {
  private readonly store = inject(IesStore);

  async exportPdf(): Promise<void> {
    const iesFile = this.store.iesFile();
    if (!iesFile) return;

    const doc = new jsPDF('p', 'mm', 'a4');
    const pageWidth = doc.internal.pageSize.getWidth();
    let y = 15;

    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    doc.text('IES Horizontal Distribution Report', pageWidth / 2, y, { align: 'center' });
    y += 10;

    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(100);
    doc.text(
      `Generated on ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}`,
      pageWidth / 2,
      y,
      { align: 'center' },
    );
    y += 12;

    doc.setTextColor(0);
    doc.setFontSize(13);
    doc.setFont('helvetica', 'bold');
    doc.text('File Metadata', 15, y);
    y += 7;

    doc.setDrawColor(200);
    doc.line(15, y, pageWidth - 15, y);
    y += 5;

    const metadataRows: [string, string][] = [
      ['Manufacturer', iesFile.metadata['MANUFAC'] || 'N/A'],
      ['Luminaire', iesFile.metadata['LUMINAIRE'] || 'N/A'],
      ['Catalog Number', iesFile.metadata['LUMCAT'] || 'N/A'],
      ['Test Lab', iesFile.metadata['TESTLAB'] || 'N/A'],
      ['Test Date', iesFile.metadata['ISSUEDATE'] || iesFile.metadata['DATE'] || 'N/A'],
      ['Input Power', `${iesFile.ballastData.inputWatts} W`],
    ];

    const totalLumens = calculateTotalLumens(iesFile);
    const efficacy = calculateEfficacy(iesFile);
    metadataRows.push([
      'Total Lumens',
      totalLumens !== null ? `${Math.round(totalLumens)} lm` : 'N/A',
    ]);
    metadataRows.push(['Efficacy', efficacy !== null ? `${efficacy.toFixed(1)} lm/W` : 'N/A']);

    autoTable(doc, {
      startY: y,
      head: [['Property', 'Value']],
      body: metadataRows,
      theme: 'grid',
      headStyles: { fillColor: [127, 29, 29], textColor: 255 },
      styles: { fontSize: 9 },
      margin: { left: 15, right: 15 },
    });

    y = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 10;

    doc.setFontSize(13);
    doc.setFont('helvetica', 'bold');
    doc.text('Active C-Plane Metrics', 15, y);
    y += 7;

    doc.setDrawColor(200);
    doc.line(15, y, pageWidth - 15, y);
    y += 5;

    const metrics = this.store.metrics();
    const metricsRows: [string, string][] = [
      ['Selected Angle', `C ${metrics.selectedAngle}\u00B0`],
      ['Peak Candela', `${Math.round(metrics.peakCandela)} cd @ ${metrics.peakAngle}\u00B0`],
      [
        'Beam Angle (50%)',
        `${metrics.beamAngle.total}\u00B0 (Left: ${metrics.beamAngle.left}\u00B0, Right: ${metrics.beamAngle.right}\u00B0)`,
      ],
      [
        'Field Angle (10%)',
        `${metrics.fieldAngle.total}\u00B0 (Left: ${metrics.fieldAngle.left}\u00B0, Right: ${metrics.fieldAngle.right}\u00B0)`,
      ],
    ];

    autoTable(doc, {
      startY: y,
      head: [['Metric', 'Value']],
      body: metricsRows,
      theme: 'grid',
      headStyles: { fillColor: [127, 29, 29], textColor: 255 },
      styles: { fontSize: 9 },
      margin: { left: 15, right: 15 },
    });

    y = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 10;

    const symmetry = this.store.symmetry();
    doc.setFontSize(13);
    doc.setFont('helvetica', 'bold');
    doc.text('Symmetry Interpretation', 15, y);
    y += 7;

    doc.setDrawColor(200);
    doc.line(15, y, pageWidth - 15, y);
    y += 5;

    doc.setFontSize(9);
    doc.setFont('helvetica', 'bold');
    doc.text(symmetry.detected ? 'Symmetry Detected' : 'No Symmetry Detected', 15, y);
    y += 5;

    doc.setFont('helvetica', 'normal');
    const descLines = doc.splitTextToSize(symmetry.description, pageWidth - 30);
    doc.text(descLines, 15, y);
    y += descLines.length * 4 + 8;

    const svgElement = document.querySelector('svg[role="img"]') as SVGSVGElement | null;
    if (svgElement) {
      if (y + 100 > 270) {
        doc.addPage();
        y = 15;
      }

      doc.setFontSize(13);
      doc.setFont('helvetica', 'bold');
      doc.text('Polar Distribution Chart', 15, y);
      y += 7;

      doc.setDrawColor(200);
      doc.line(15, y, pageWidth - 15, y);
      y += 5;

      try {
        const svgWidth = svgElement.getBoundingClientRect().width;
        const svgHeight = svgElement.getBoundingClientRect().height;
        const targetWidth = 120;
        const targetHeight = (svgHeight / svgWidth) * targetWidth;
        const svgX = (pageWidth - targetWidth) / 2;

        const clonedSvg = svgElement.cloneNode(true) as SVGSVGElement;
        clonedSvg.setAttribute('width', String(svgWidth));
        clonedSvg.setAttribute('height', String(svgHeight));

        const texts = clonedSvg.querySelectorAll('text');
        for (const t of texts) {
          t.style.fontSize = '8px';
        }

        await doc.svg(clonedSvg, {
          x: svgX,
          y: y,
          width: targetWidth,
          height: targetHeight,
        });

        y += targetHeight + 10;
      } catch {
        doc.setFontSize(9);
        doc.setFont('helvetica', 'italic');
        doc.text('[Chart capture failed]', 15, y);
        y += 8;
      }
    }

    if (y + 60 > 270) {
      doc.addPage();
      y = 15;
    }

    doc.setFontSize(13);
    doc.setFont('helvetica', 'bold');
    doc.text('Raw Candela Data Matrix', 15, y);
    y += 7;

    doc.setDrawColor(200);
    doc.line(15, y, pageWidth - 15, y);
    y += 5;

    const hAngles = iesFile.horizontalAngles;
    const vAngles = iesFile.verticalAngles;
    const header: string[] = ['VERT \\ HORIZ', ...hAngles.map((a) => `${a}\u00B0`)];
    const body: string[][] = vAngles.map((va, vi) => [
      `${va}\u00B0`,
      ...hAngles.map((_, hi) => {
        const val = iesFile.candelaValues[hi]?.[vi] ?? 0;
        return val.toFixed(1);
      }),
    ]);

    autoTable(doc, {
      startY: y,
      head: [header],
      body: body,
      theme: 'grid',
      headStyles: { fillColor: [127, 29, 29], textColor: 255, fontSize: 7 },
      styles: { fontSize: 7, cellPadding: 1 },
      margin: { left: 15, right: 15 },
    });

    const fileName = iesFile.metadata['LUMCAT']
      ? `${iesFile.metadata['LUMCAT']}_report.pdf`
      : 'ies_report.pdf';
    doc.save(fileName);
  }
}

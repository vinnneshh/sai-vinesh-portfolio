import { PROFILE_DATA, RESUME_DATA, PROJECTS } from '../data/portfolioData';

function escapePdfText(text: string): string {
  return text.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if ((current + ' ' + word).trim().length > maxChars) {
      if (current) lines.push(current.trim());
      current = word;
    } else {
      current = (current + ' ' + word).trim();
    }
  }
  if (current) lines.push(current.trim());
  return lines;
}

export function downloadResumePdf(): void {
  if (PROFILE_DATA.customResumeUrl) {
    const link = document.createElement('a');
    link.href = PROFILE_DATA.customResumeUrl;
    link.download = 'Sai-Vinesh-Goud-Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return;
  }

  const lines: { text: string; size: number; bold?: boolean; gapBefore?: number }[] = [
    { text: 'SAI VINESH GOUD', size: 18, bold: true },
    { text: 'Hyderabad, India  |  +91 8712338335  |  sai-vinesh-portfolio.vercel.app', size: 10 },
    { text: 'PROFESSIONAL SUMMARY', size: 11, bold: true, gapBefore: 14 },
    ...wrapText(RESUME_DATA.introduction, 88).map((line) => ({ text: line, size: 9.5 })),
    { text: 'EDUCATION', size: 11, bold: true, gapBefore: 12 },
    ...RESUME_DATA.education.flatMap((edu) => [
      { text: `${edu.degree} (${edu.period})  |  ${edu.cgpa}`, size: 10, bold: true, gapBefore: 4 },
      { text: `${edu.institution} — ${edu.location}`, size: 9.5 },
    ]),
    { text: 'EXPERIENCE', size: 11, bold: true, gapBefore: 12 },
    ...RESUME_DATA.experience.flatMap((exp) => [
      { text: `${exp.role} | ${exp.period} — ${exp.organization}`, size: 10, bold: true, gapBefore: 4 },
      ...exp.bullets.flatMap((bullet) =>
        wrapText(`- ${bullet}`, 88).map((line) => ({ text: line, size: 9.5 }))
      ),
    ]),
    { text: 'SELECTED CASE STUDIES', size: 11, bold: true, gapBefore: 12 },
    ...PROJECTS.filter((proj) => proj.id !== 'project-06').map((proj) => ({
      text: `${proj.number}. ${proj.title} (${proj.category}, ${proj.year})`,
      size: 9.5,
      gapBefore: 2,
    })),
    { text: 'SKILLS', size: 11, bold: true, gapBefore: 12 },
    ...RESUME_DATA.skillsGrouped.map((grp) => ({
      text: `${grp.group}: ${grp.items.join(', ')}`,
      size: 9,
      gapBefore: 3,
    })),
  ];

  let y = 748;
  const contentCommands: string[] = [];

  for (const item of lines) {
    y -= item.gapBefore ?? 0;
    if (y < 48) break;
    const fontKey = item.bold ? '/F2' : '/F1';
    contentCommands.push(
      `BT ${fontKey} ${item.size} Tf 52 ${y} Td (${escapePdfText(item.text)}) Tj ET`
    );
    y -= item.size + 4.5;
  }

  const streamContent = contentCommands.join('\n');
  const objects = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj\n',
    `4 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }

  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  const blob = new Blob([pdf], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Sai-Vinesh-Goud-Resume.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

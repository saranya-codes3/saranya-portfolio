import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EXPERIENCES,
  PORTFOLIO_PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/portfolioData';

function escapePdfText(text: string): string {
  return text
    .replace(/[^\x20-\x7E]/g, (ch) => {
      if (ch === '–' || ch === '—') return '-';
      if (ch === '·') return '|';
      if (ch === '“' || ch === '”') return '"';
      if (ch === '‘' || ch === '’') return "'";
      return ' ';
    })
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ` ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) {
    lines.push(current);
  }
  return lines;
}

interface PdfLine {
  text: string;
  font: 'F1' | 'F2';
  size: number;
  spacingBefore?: number;
  color?: string;
}

export function generateResumePdfBlob(): Blob {
  const lines: PdfLine[] = [
    {
      text: PORTFOLIO_PROFILE.fullName.toUpperCase(),
      font: 'F2',
      size: 18,
      color: '0.07 0.13 0.23 rg',
    },
    {
      text: PORTFOLIO_PROFILE.headline,
      font: 'F1',
      size: 10.5,
      spacingBefore: 4,
      color: '0.26 0.31 0.42 rg',
    },
    {
      text: `${PORTFOLIO_PROFILE.location} | LinkedIn: ${PORTFOLIO_PROFILE.social.linkedin}`,
      font: 'F1',
      size: 9,
      spacingBefore: 4,
      color: '0.26 0.31 0.42 rg',
    },
    {
      text: `GitHub: ${PORTFOLIO_PROFILE.social.github}`,
      font: 'F1',
      size: 9,
      spacingBefore: 2,
      color: '0.26 0.31 0.42 rg',
    },
    {
      text: 'EDUCATION',
      font: 'F2',
      size: 11.5,
      spacingBefore: 14,
      color: '0.07 0.13 0.23 rg',
    },
    {
      text: `${PORTFOLIO_PROFILE.university} - ${PORTFOLIO_PROFILE.degree}`,
      font: 'F2',
      size: 10,
      spacingBefore: 4,
      color: '0.1 0.1 0.15 rg',
    },
    {
      text: `Current CGPA: ${PORTFOLIO_PROFILE.cgpa}`,
      font: 'F1',
      size: 9.5,
      spacingBefore: 2,
      color: '0.26 0.31 0.42 rg',
    },
    {
      text: 'TECHNICAL SKILLS',
      font: 'F2',
      size: 11.5,
      spacingBefore: 12,
      color: '0.07 0.13 0.23 rg',
    },
  ];

  for (const group of SKILL_GROUPS) {
    lines.push({
      text: `${group.category}: ${group.items.join(', ')}`,
      font: 'F1',
      size: 9.5,
      spacingBefore: 4,
      color: '0.15 0.18 0.25 rg',
    });
  }

  lines.push({
    text: 'PROJECTS',
    font: 'F2',
    size: 11.5,
    spacingBefore: 12,
    color: '0.07 0.13 0.23 rg',
  });

  for (const project of PROJECTS) {
    lines.push({
      text: `${project.title} - ${project.subtitle} (${project.technologies.join(', ')})`,
      font: 'F2',
      size: 10,
      spacingBefore: 5,
      color: '0.1 0.1 0.15 rg',
    });
    for (const wrapped of wrapText(project.summary, 88)) {
      lines.push({
        text: wrapped,
        font: 'F1',
        size: 9.2,
        spacingBefore: 2,
        color: '0.26 0.31 0.42 rg',
      });
    }
    const linkLine = project.liveUrl
      ? `Live: ${project.liveUrl}`
      : project.githubUrl
        ? `GitHub: ${project.githubUrl}`
        : '';
    if (linkLine) {
      lines.push({
        text: linkLine,
        font: 'F1',
        size: 8.8,
        spacingBefore: 2,
        color: '0.26 0.31 0.42 rg',
      });
    }
  }

  lines.push({
    text: 'EXPERIENCE',
    font: 'F2',
    size: 11.5,
    spacingBefore: 12,
    color: '0.07 0.13 0.23 rg',
  });

  for (const exp of EXPERIENCES) {
    lines.push({
      text: `${exp.role} - ${exp.organization}`,
      font: 'F2',
      size: 10,
      spacingBefore: 4,
      color: '0.1 0.1 0.15 rg',
    });
    for (const wrapped of wrapText(exp.focus, 88)) {
      lines.push({
        text: wrapped,
        font: 'F1',
        size: 9.2,
        spacingBefore: 2,
        color: '0.26 0.31 0.42 rg',
      });
    }
  }

  lines.push({
    text: 'ACHIEVEMENTS',
    font: 'F2',
    size: 11.5,
    spacingBefore: 12,
    color: '0.07 0.13 0.23 rg',
  });

  for (const ach of ACHIEVEMENTS) {
    lines.push({
      text: `- ${ach.title} - ${ach.context} (${ach.dateOrTag})`,
      font: 'F1',
      size: 9.3,
      spacingBefore: 3,
      color: '0.15 0.18 0.25 rg',
    });
  }

  lines.push({
    text: 'CERTIFICATIONS',
    font: 'F2',
    size: 11.5,
    spacingBefore: 12,
    color: '0.07 0.13 0.23 rg',
  });

  for (const cert of CERTIFICATIONS) {
    lines.push({
      text: `- ${cert.title} - ${cert.issuer} (${cert.detail})`,
      font: 'F1',
      size: 9.3,
      spacingBefore: 3,
      color: '0.15 0.18 0.25 rg',
    });
  }

  const streamCommands: string[] = [];
  let y = 790;
  const leftMargin = 48;

  for (const line of lines) {
    y -= line.spacingBefore ?? 0;
    y -= line.size * 1.15;
    if (y < 42) break;
    streamCommands.push(line.color ?? '0.07 0.13 0.23 rg');
    streamCommands.push('BT');
    streamCommands.push(`/${line.font} ${line.size} Tf`);
    streamCommands.push(`1 0 0 1 ${leftMargin} ${y.toFixed(2)} Tm`);
    streamCommands.push(`(${escapePdfText(line.text)}) Tj`);
    streamCommands.push('ET');
  }

  const streamContent = streamCommands.join('\n');
  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    `6 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }

  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

  return new Blob([pdf], { type: 'application/pdf' });
}

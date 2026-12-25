import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';

import { PREPARATION_DISCLAIMER } from '@/data/letterTemplates';
import { LetterFieldValues, LetterTemplate } from '@/types/applicationPreparation';

export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function renderLetterText(template: LetterTemplate, values: LetterFieldValues): string {
  const safeValues: Record<string, string> = {
    applicantName: values.applicantName.trim() || '[Your Full Name]',
    address: values.address.trim() || '[Door No., Street, Ward]',
    localBody: values.localBody.trim() || '[Village Panchayat / Municipality]',
    date: values.date.trim() || new Date().toISOString().slice(0, 10),
    referenceNumber: values.referenceNumber.trim() || 'Not applicable',
    details: values.details.trim() || '[Describe your request or issue clearly]',
  };

  return template.bodyTemplate.replace(/\{\{(\w+)\}\}/g, (_match, key: string) => {
    return safeValues[key] ?? '';
  });
}

export interface PrintableSummaryInput {
  type: 'application' | 'complaint';
  title: string;
  addressee: string;
  subject: string;
  localBody: string;
  date: string;
  bodyText: string;
  notes: string;
  checklist: string[];
}

export function buildPrintableSummaryText(input: PrintableSummaryInput): string {
  const lines = [
    `GRAMVIA — ${input.type === 'complaint' ? 'COMPLAINT DRAFT' : 'APPLICATION DRAFT'}`,
    `Title: ${input.title}`,
    `Date: ${input.date}`,
    `To: ${input.addressee}`,
    `Local Body: ${input.localBody}`,
    `Subject: ${input.subject}`,
    '',
    '--- LETTER BODY ---',
    input.bodyText,
  ];

  if (input.checklist.length > 0) {
    lines.push('', '--- DOCUMENT REMINDER CHECKLIST ---');
    for (const item of input.checklist) {
      lines.push(`[ ] ${item}`);
    }
  }

  if (input.notes.trim()) {
    lines.push('', '--- PERSONAL PREPARATION NOTES ---', input.notes.trim());
  }

  lines.push('', `DISCLAIMER: ${PREPARATION_DISCLAIMER}`);
  return lines.join('\n');
}

export function buildPrintableHtml(input: PrintableSummaryInput): string {
  const checklistHtml = input.checklist
    .map((item) => `<li>&#9744; ${escapeHtml(item)}</li>`)
    .join('');

  const notesHtml = input.notes.trim()
    ? `<section><h2>Personal Preparation Notes</h2><p class="pre">${escapeHtml(input.notes.trim())}</p></section>`
    : '';

  const typeBadge = input.type === 'complaint' ? 'COMPLAINT DRAFT' : 'APPLICATION DRAFT';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(input.title)}</title>
  <style>
    body { font-family: Arial, sans-serif; color: #14181F; padding: 28px; line-height: 1.5; }
    .badge { display: inline-block; background: #E6F4EC; color: #14532D; font-weight: 700; font-size: 11px; padding: 4px 10px; border-radius: 999px; letter-spacing: 0.6px; }
    h1 { color: #14532D; font-size: 20px; margin: 10px 0 4px; }
    h2 { color: #1E3A5F; font-size: 14px; margin: 18px 0 6px; border-bottom: 1px solid #D6D0C4; padding-bottom: 4px; }
    .meta { font-size: 13px; color: #434F5E; margin: 2px 0; }
    .pre { white-space: pre-wrap; font-size: 13px; background: #FAF8F3; border: 1px solid #D6D0C4; border-radius: 8px; padding: 14px; }
    ul { padding-left: 18px; font-size: 13px; }
    .disclaimer { margin-top: 24px; padding: 10px 12px; background: #FEF3C7; border-left: 4px solid #B45309; font-size: 11px; color: #78350F; }
  </style>
</head>
<body>
  <span class="badge">${typeBadge}</span>
  <h1>${escapeHtml(input.title)}</h1>
  <p class="meta"><strong>Date:</strong> ${escapeHtml(input.date)}</p>
  <p class="meta"><strong>To:</strong> ${escapeHtml(input.addressee)}</p>
  <p class="meta"><strong>Local Body:</strong> ${escapeHtml(input.localBody)}</p>
  <p class="meta"><strong>Subject:</strong> ${escapeHtml(input.subject)}</p>

  <section>
    <h2>Letter Body</h2>
    <div class="pre">${escapeHtml(input.bodyText)}</div>
  </section>

  ${checklistHtml ? `<section><h2>Document Reminder Checklist</h2><ul>${checklistHtml}</ul></section>` : ''}
  ${notesHtml}

  <div class="disclaimer">
    <strong>Important:</strong> ${escapeHtml(PREPARATION_DISCLAIMER)}
  </div>
</body>
</html>`;
}

export async function exportSummaryToPdf(
  input: PrintableSummaryInput,
): Promise<{ ok: boolean; uri?: string; message: string }> {
  try {
    const html = buildPrintableHtml(input);
    const result = await Print.printToFileAsync({ html });
    const canShare = await Sharing.isAvailableAsync();
    if (canShare && result.uri) {
      await Sharing.shareAsync(result.uri, {
        mimeType: 'application/pdf',
        dialogTitle: `Share ${input.title} PDF`,
      });
      return { ok: true, uri: result.uri, message: 'PDF generated and ready to share or print.' };
    }
    return {
      ok: true,
      uri: result.uri,
      message: 'PDF generated on device (sharing sheet unavailable on this platform).',
    };
  } catch {
    return {
      ok: false,
      message:
        'Unable to export PDF on this device right now. You can still copy or view the printable summary.',
    };
  }
}

export async function printSummary(
  input: PrintableSummaryInput,
): Promise<{ ok: boolean; message: string }> {
  try {
    const html = buildPrintableHtml(input);
    await Print.printAsync({ html });
    return { ok: true, message: 'Opened system print preview.' };
  } catch {
    return {
      ok: false,
      message: 'Print dialog is unavailable on this device. Review the printable summary below.',
    };
  }
}

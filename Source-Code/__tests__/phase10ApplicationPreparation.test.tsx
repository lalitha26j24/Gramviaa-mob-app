import { fireEvent, render, screen } from '@testing-library/react-native';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';

import { LETTER_TEMPLATES, PREPARATION_DISCLAIMER } from '@/data/letterTemplates';
import { ApplicationPreparationScreen } from '@/screens';
import { AppProvider } from '@/store/AppContext';
import { ThemeProvider } from '@/theme';
import {
  buildPrintableHtml,
  buildPrintableSummaryText,
  escapeHtml,
  renderLetterText,
} from '@/utils/applicationPreparation';

function wrap(ui: React.ReactElement) {
  return (
    <ThemeProvider initialMode="light">
      <AppProvider initialOnboardingCompleted skipHydration>
        {ui}
      </AppProvider>
    </ThemeProvider>
  );
}

describe('Phase 10 Application Preparation (letters, notes, printable summary, PDF export)', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('provides both application and complaint templates and escapes HTML safely', () => {
    const appTemplates = LETTER_TEMPLATES.filter((t) => t.type === 'application');
    const cmpTemplates = LETTER_TEMPLATES.filter((t) => t.type === 'complaint');
    expect(appTemplates.length).toBeGreaterThanOrEqual(3);
    expect(cmpTemplates.length).toBeGreaterThanOrEqual(3);

    expect(escapeHtml('<script>alert("x")</script>')).toBe(
      '&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;',
    );

    const rendered = renderLetterText(appTemplates[0], {
      applicantName: 'Anitha R',
      address: '12 East Street',
      localBody: 'Melur Municipality',
      date: '2026-12-25',
      subject: appTemplates[0].defaultSubject,
      referenceNumber: 'ASMT-101',
      details: 'Purchased house with sale deed.',
      notes: 'Bring original receipt.',
    });
    expect(rendered).toContain('Anitha R');
    expect(rendered).toContain('ASMT-101');
    expect(rendered).not.toContain('{{applicantName}}');

    const summary = buildPrintableSummaryText({
      type: 'application',
      title: appTemplates[0].label,
      addressee: appTemplates[0].defaultAddressee,
      subject: appTemplates[0].defaultSubject,
      localBody: 'Melur Municipality',
      date: '2026-12-25',
      bodyText: rendered,
      notes: 'Bring original receipt.',
      checklist: appTemplates[0].checklistHint,
    });
    expect(summary).toContain('GRAMVIA — APPLICATION DRAFT');
    expect(summary).toContain('Bring original receipt.');
    expect(summary).toContain(PREPARATION_DISCLAIMER);

    const html = buildPrintableHtml({
      type: 'complaint',
      title: 'Leak Report',
      addressee: 'Panchayat Secretary',
      subject: 'Leak <Main>',
      localBody: 'Melur',
      date: '2026-12-25',
      bodyText: 'Pipeline leaking near school.',
      notes: 'Check Monday.',
      checklist: ['Street landmark'],
    });
    expect(html).toContain('COMPLAINT DRAFT');
    expect(html).toContain('Leak &lt;Main&gt;');
    expect(html).toContain('Check Monday.');
  });

  it('switches between Application and Complaint generators, edits template, saves draft, previews printable summary, and exports PDF', async () => {
    await render(wrap(<ApplicationPreparationScreen />));

    expect(screen.getByText('Application Preparation')).toBeTruthy();
    expect(screen.getByText(PREPARATION_DISCLAIMER)).toBeTruthy();

    // Switch to Complaint Letter mode
    await fireEvent.press(screen.getByRole('button', { name: 'Complaint Letter' }));
    expect(screen.getByRole('button', { name: 'Streetlight Repair Complaint' })).toBeTruthy();
    await fireEvent.press(screen.getByRole('button', { name: 'Streetlight Repair Complaint' }));

    // Edit details & notes & custom body
    await fireEvent.changeText(screen.getByLabelText('Applicant / Citizen Name'), 'Senthil K');
    await fireEvent.changeText(
      screen.getByLabelText('Notes & Reminders'),
      'Mention pole near bus stop.',
    );
    await fireEvent.changeText(
      screen.getByLabelText('Editable Letter Body'),
      'Custom complaint letter prepared by Senthil K.',
    );
    expect(screen.getByText('Custom edits active')).toBeTruthy();

    // Save locally
    await fireEvent.press(screen.getByRole('button', { name: 'Save Draft' }));
    expect(screen.getByText('Saved Prepared Letters (1)')).toBeTruthy();

    // Toggle printable summary
    await fireEvent.press(screen.getByRole('button', { name: 'Printable Summary' }));
    expect(screen.getByText('Printable Summary Preview')).toBeTruthy();

    // Export PDF
    await fireEvent.press(screen.getByRole('button', { name: 'Export PDF' }));
    expect(Print.printToFileAsync).toHaveBeenCalledTimes(1);
    expect(Sharing.shareAsync).toHaveBeenCalledTimes(1);
  }, 15000);
});

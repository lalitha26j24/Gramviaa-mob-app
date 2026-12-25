import { fireEvent, render, screen } from '@testing-library/react-native';

import { DOCUMENT_READINESS_TEMPLATES, READINESS_DISCLAIMER } from '@/data/documentReadiness';
import { DocumentReadinessScreen, ServicesScreen } from '@/screens';
import { AppProvider } from '@/store/AppContext';
import { ThemeProvider } from '@/theme';
import { evaluateDocumentReadiness } from '@/utils/documentReadiness';

function wrap(ui: React.ReactElement) {
  return (
    <ThemeProvider initialMode="light">
      <AppProvider initialOnboardingCompleted skipHydration>
        {ui}
      </AppProvider>
    </ThemeProvider>
  );
}

describe('Phase 9 Smart Document Readiness Finder', () => {
  it('validates all readiness templates use HTTPS official URLs and ISO dates', () => {
    expect(DOCUMENT_READINESS_TEMPLATES.length).toBeGreaterThanOrEqual(5);
    for (const template of DOCUMENT_READINESS_TEMPLATES) {
      expect(template.officialPortalUrl).toMatch(/^https:\/\//);
      expect(template.lastVerifiedDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(template.baseDocuments.length).toBeGreaterThanOrEqual(2);
      expect(template.preparationSteps.length).toBeGreaterThanOrEqual(3);
      expect(template.baseWarnings.length).toBeGreaterThanOrEqual(1);
    }
  });

  it('calculates preparation score, missing documents, prerequisites, and warnings dynamically', () => {
    const template = DOCUMENT_READINESS_TEMPLATES.find((t) => t.id === 'rd-property-tax-transfer')!;
    const checked = new Set<string>(['pt-receipt', 'pt-photo', 'pt-address']);

    // 3 base docs ready out of 3 = 100%
    const baseEval = evaluateDocumentReadiness(template, {}, checked);
    expect(baseEval.scorePercent).toBe(100);
    expect(baseEval.missingDocuments).toHaveLength(0);
    expect(baseEval.disclaimer).toBe(READINESS_DISCLAIMER);

    // Selecting Sale Deed adds 1 required document => 3/4 = 75%
    const saleEval = evaluateDocumentReadiness(
      template,
      { 'pt-q-basis': 'opt-sale', 'pt-q-dues': 'opt-dues-no' },
      checked,
    );
    expect(saleEval.totalCount).toBe(4);
    expect(saleEval.readyCount).toBe(3);
    expect(saleEval.scorePercent).toBe(75);
    expect(saleEval.missingDocuments.map((d) => d.id)).toEqual(['pt-sale-deed']);
    expect(saleEval.prerequisites.some((p) => p.toLowerCase().includes('patta transfer'))).toBe(
      true,
    );
    expect(saleEval.warnings.some((w) => w.toLowerCase().includes('unpaid property tax'))).toBe(
      true,
    );
  });

  it('renders interactive wizard, updates readiness score to 75%, and clearly states preparation-only disclaimer', async () => {
    await render(wrap(<DocumentReadinessScreen initialTemplateId="rd-property-tax-transfer" />));

    expect(screen.getByText('Document Readiness Finder')).toBeTruthy();
    expect(screen.getByText('Readiness 0%')).toBeTruthy();
    expect(screen.getAllByText(READINESS_DISCLAIMER).length).toBeGreaterThanOrEqual(1);

    // Select Sale Deed (adds 4th required doc)
    await fireEvent.press(screen.getByRole('button', { name: 'Purchased (Sale Deed)' }));
    expect(screen.getByText('Missing Documents (4)')).toBeTruthy();

    // Check 3 of the 4 documents => Readiness 75%
    await fireEvent.press(
      screen.getByLabelText('Latest paid Property Tax receipt / assessment number'),
    );
    await fireEvent.press(screen.getByLabelText('Applicant passport-size photograph'));
    await fireEvent.press(screen.getByLabelText('Accepted address proof copy'));

    expect(screen.getByText('Readiness 75%')).toBeTruthy();
    expect(screen.getByText('Missing Documents (1)')).toBeTruthy();
    expect(screen.getByText('Responsible Office & Official Portal')).toBeTruthy();
    expect(screen.getByText('Application Preparation Steps')).toBeTruthy();
    expect(screen.getByText('Important Warnings & Reminders')).toBeTruthy();

    // Reset clears checklist back to 0%
    await fireEvent.press(screen.getByRole('button', { name: 'Reset Checklist' }));
    expect(screen.getByText('Readiness 0%')).toBeTruthy();
  });

  it('exposes the Readiness Finder shortcut inside ServicesScreen', async () => {
    await render(wrap(<ServicesScreen />));
    expect(screen.getByRole('button', { name: 'Readiness Finder' })).toBeTruthy();
  });
});

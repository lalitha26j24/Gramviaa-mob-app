import { fireEvent, render, screen } from '@testing-library/react-native';

import { KnowledgeGuideCard } from '@/components/KnowledgeGuideCard';
import { PANCHAYAT_KNOWLEDGE_BASE } from '@/data/panchayatKnowledge';
import { ThemeProvider } from '@/theme';
import {
  filterKnowledgeEntries,
  getContentFreshness,
  validateKnowledgeDatabase,
} from '@/utils/knowledgeValidation';

const REQUIRED_TOPIC_IDS = [
  'gram-sabha-participation',
  'birth-death-registration',
  'property-tax',
  'drinking-water-connection',
  'sanitation-and-drainage',
  'building-permission',
  'mgnrega-employment',
  'government-welfare-schemes',
  'panchayat-complaints',
  'village-development',
  'local-government-responsibilities',
  'citizen-rights',
  'local-certificates-permissions',
  'public-infrastructure',
  'panchayat-development-plans',
];

describe('Phase 4 Panchayat Knowledge Database & Source Verification', () => {
  it('contains all 15 required Panchayat subjects and passes schema validation', () => {
    const ids = PANCHAYAT_KNOWLEDGE_BASE.map((entry) => entry.id);
    for (const requiredId of REQUIRED_TOPIC_IDS) {
      expect(ids).toContain(requiredId);
    }

    const result = validateKnowledgeDatabase(PANCHAYAT_KNOWLEDGE_BASE);
    expect(result.totalCount).toBeGreaterThanOrEqual(15);
    expect(result.errors).toEqual([]);
    expect(result.valid).toBe(true);
  });

  it('computes freshness, expiring-soon warning, and expired warning accurately', () => {
    const entry = PANCHAYAT_KNOWLEDGE_BASE[0]; // verified 2026-12-24, cycle 90 days

    const fresh = getContentFreshness(entry, new Date('2027-01-10T00:00:00Z'));
    expect(fresh.isExpired).toBe(false);
    expect(fresh.isExpiringSoon).toBe(false);
    expect(fresh.effectiveStatus).toBe('verified');

    const expiringSoon = getContentFreshness(entry, new Date('2027-03-14T00:00:00Z')); // 80 days
    expect(expiringSoon.isExpired).toBe(false);
    expect(expiringSoon.isExpiringSoon).toBe(true);
    expect(expiringSoon.badgeLabel).toBe('Review Soon');

    const expired = getContentFreshness(entry, new Date('2027-04-10T00:00:00Z')); // >90 days
    expect(expired.isExpired).toBe(true);
    expect(expired.effectiveStatus).toBe('expired');
    expect(expired.badgeLabel).toBe('Review Overdue');
    expect(expired.warningMessage).toContain('overdue');

    const invalid = getContentFreshness(
      { ...entry, lastVerifiedDate: 'invalid-date' },
      new Date('2027-01-10T00:00:00Z'),
    );
    expect(invalid.isExpired).toBe(true);
    expect(invalid.badgeLabel).toBe('Date Invalid');
  });

  it('filters entries by search text and category', () => {
    const waterResults = filterKnowledgeEntries(PANCHAYAT_KNOWLEDGE_BASE, 'pipeline', 'all');
    expect(waterResults.some((e) => e.id === 'drinking-water-connection')).toBe(true);

    const complaints = filterKnowledgeEntries(PANCHAYAT_KNOWLEDGE_BASE, '', 'complaints');
    expect(complaints.length).toBeGreaterThanOrEqual(1);
    expect(complaints.every((e) => e.category === 'complaints')).toBe(true);
  });

  it('expands KnowledgeGuideCard to show all fields and displays expiry warning when overdue', async () => {
    const entry = PANCHAYAT_KNOWLEDGE_BASE[0];
    await render(
      <ThemeProvider initialMode="light">
        <KnowledgeGuideCard entry={entry} referenceDate={new Date('2027-05-01T00:00:00Z')} />
      </ThemeProvider>,
    );

    expect(screen.getByText('Content Review Overdue')).toBeTruthy();
    await fireEvent.press(screen.getByLabelText('View Full Guide'));

    expect(screen.getByText('Eligibility')).toBeTruthy();
    expect(screen.getByText('Required Documents')).toBeTruthy();
    expect(screen.getByText('Application / Action Procedure')).toBeTruthy();
    expect(screen.getByText('Official Fees')).toBeTruthy();
    expect(screen.getByText('Expected Timelines')).toBeTruthy();
    expect(screen.getByText('Common Mistakes to Avoid')).toBeTruthy();
    expect(screen.getByText('Official Reference Links')).toBeTruthy();
    expect(screen.getByText('Source Verification Metadata')).toBeTruthy();
  });
});

import { fireEvent, render, screen } from '@testing-library/react-native';

import { authorizeControllerAction } from '../server/controllers/adminController';
import { evaluateAdminAccess } from '../server/middleware/rbacMiddleware';
import { ADMIN_ROUTE_SPECS } from '../server/routes/adminRoutes';
import {
  validateAnnouncementPayload,
  validateFeedbackPayload,
} from '../server/validators/adminValidators';

import { AdminDashboardScreen } from '@/screens';
import {
  computeAdminAnalytics,
  containsSensitiveCitizenData,
  hasAdminPermission,
  INITIAL_ADMIN_STORE,
  loginToAdminBackend,
} from '@/services/adminService';
import { AppProvider } from '@/store/AppContext';
import { ThemeProvider } from '@/theme';

function wrap(ui: React.ReactElement) {
  return (
    <ThemeProvider initialMode="light">
      <AppProvider initialOnboardingCompleted skipHydration>
        {ui}
      </AppProvider>
    </ThemeProvider>
  );
}

describe('Phase 22 Admin Dashboard', () => {
  it('enforces server RBAC permissions and blocks unauthenticated or unauthorized access', () => {
    expect(ADMIN_ROUTE_SPECS.length).toBeGreaterThanOrEqual(8);

    // Missing token => 401
    expect(evaluateAdminAccess(undefined, null, 'guides:read').status).toBe(401);

    // Editor cannot triage complaints => 403
    expect(
      evaluateAdminAccess(
        'Bearer sample-token',
        { userId: 'u1', role: 'editor', issuedAtIso: '2026-12-25T00:00:00Z' },
        'complaints:triage',
      ).status,
    ).toBe(403);

    // Admin can triage complaints => 200
    expect(
      evaluateAdminAccess(
        'Bearer sample-token',
        { userId: 'u2', role: 'admin', issuedAtIso: '2026-12-25T00:00:00Z' },
        'complaints:triage',
      ).status,
    ).toBe(200);

    // Controller helper mirrors RBAC status codes
    expect(authorizeControllerAction(null, 'analytics:read')?.status).toBe(401);
    expect(
      authorizeControllerAction({ userId: 'u3', role: 'citizen' }, 'analytics:read')?.status,
    ).toBe(403);
    expect(
      authorizeControllerAction({ userId: 'u4', role: 'verifier' }, 'verification:approve'),
    ).toBeNull();

    // Client permission helper matches server policy
    expect(hasAdminPermission('citizen', 'guides:read')).toBe(false);
    expect(hasAdminPermission('verifier', 'guides:write')).toBe(false);
    expect(hasAdminPermission('verifier', 'verification:approve')).toBe(true);
    expect(hasAdminPermission('editor', 'translations:write')).toBe(true);
  });

  it('validates HTTPS sources and blocks sensitive Aadhaar/OTP/bank data', () => {
    expect(containsSensitiveCitizenData('1234 5678 9012')).toBe(true);
    expect(containsSensitiveCitizenData('Share OTP to verify')).toBe(true);
    expect(containsSensitiveCitizenData('Gram Sabha notice at Panchayat office')).toBe(false);

    expect(
      validateAnnouncementPayload({
        title: 'Bad URL',
        summary: 'Test summary',
        sourceUrl: 'http://insecure.example.com',
      }).valid,
    ).toBe(false);

    expect(
      validateAnnouncementPayload({
        title: 'Valid Notice',
        summary: 'Check Gram Sabha agenda locally.',
        sourceUrl: 'https://www.tnrd.tn.gov.in/',
      }).valid,
    ).toBe(true);

    expect(validateFeedbackPayload({ message: 'hi' }).valid).toBe(false);
    expect(validateFeedbackPayload({ message: 'My Aadhaar 1234 5678 9012 is wrong' }).valid).toBe(
      false,
    );
    expect(validateFeedbackPayload({ message: 'Tamil heading needs clearer wording.' }).valid).toBe(
      true,
    );
  });

  it('handles honest HTTPS admin login and computes non-PII analytics', async () => {
    const httpOnly = await loginToAdminBackend({
      apiBaseUrl: 'http://insecure.example.com',
      email: 'admin@example.org',
      passcode: 'secret',
    });
    expect(httpOnly.ok).toBe(false);

    const unauthorized = await loginToAdminBackend({
      apiBaseUrl: 'https://example.org',
      email: 'admin@example.org',
      passcode: 'wrong',
      fetchFn: jest.fn(async () => ({ ok: false, status: 401 })) as unknown as typeof fetch,
    });
    expect(unauthorized.ok).toBe(false);
    expect(unauthorized.error).toContain('HTTP 401');

    const okLogin = await loginToAdminBackend({
      apiBaseUrl: 'https://example.org',
      email: 'admin@example.org',
      passcode: 'valid',
      fetchFn: jest.fn(async () => ({
        ok: true,
        status: 200,
        json: async () => ({ token: 'jwt-abc', role: 'admin', displayName: 'State Admin' }),
      })) as unknown as typeof fetch,
    });
    expect(okLogin.ok).toBe(true);
    expect(okLogin.session?.mode).toBe('backend_verified');
    expect(okLogin.session?.role).toBe('admin');

    const snapshot = computeAdminAnalytics(INITIAL_ADMIN_STORE, []);
    expect(snapshot.totalGuides).toBeGreaterThanOrEqual(15);
    expect(snapshot.totalSchemes).toBeGreaterThanOrEqual(10);
    expect(snapshot.translationCompletionPercent).toBe(100);
  });

  it('renders AdminDashboardScreen with sign-in gate, RBAC modules, and local persistence actions', async () => {
    await render(wrap(<AdminDashboardScreen />));

    expect(screen.getByText('Secure Admin Access Required')).toBeTruthy();

    // Enter Local Review Workspace as Administrator
    await fireEvent.press(screen.getByRole('button', { name: 'Preview as Administrator' }));
    expect(screen.getByText('Local Review — Not Synced')).toBeTruthy();
    expect(screen.getByText('Non-PII Content & Triage Analytics')).toBeTruthy();

    // Stage a guide draft
    await fireEvent.press(screen.getByRole('button', { name: 'Guides' }));
    await fireEvent.changeText(screen.getByLabelText('Guide Topic Name'), 'Village Library Access');
    await fireEvent.changeText(screen.getByLabelText('Responsible Office'), 'Village Panchayat');
    await fireEvent.changeText(
      screen.getByLabelText('Official Source URL (HTTPS)'),
      'https://www.tnrd.tn.gov.in/',
    );
    await fireEvent.press(screen.getByRole('button', { name: 'Stage Guide Draft' }));
    expect(screen.getByText('Village Library Access')).toBeTruthy();

    // Stage a scheme draft
    await fireEvent.press(screen.getByRole('button', { name: 'Schemes' }));
    await fireEvent.changeText(screen.getByLabelText('Scheme Name'), 'Sample Rural Support');
    await fireEvent.changeText(screen.getByLabelText('Department'), 'TN RD&PR');
    await fireEvent.changeText(
      screen.getByLabelText('Official Portal URL (HTTPS)'),
      'https://www.tn.gov.in/',
    );
    await fireEvent.press(screen.getByRole('button', { name: 'Stage Scheme Draft' }));
    expect(screen.getByText('Sample Rural Support')).toBeTruthy();

    // Add announcement
    await fireEvent.press(screen.getByRole('button', { name: 'Notices' }));
    await fireEvent.changeText(screen.getByLabelText('Announcement Title'), 'Gram Sabha Date');
    await fireEvent.changeText(
      screen.getByLabelText('Summary'),
      'Check local notice board for timing.',
    );
    await fireEvent.changeText(screen.getByLabelText('Official Source Name'), 'TN RD&PR Portal');
    await fireEvent.changeText(
      screen.getByLabelText('Official Source URL (HTTPS)'),
      'https://www.tnrd.tn.gov.in/',
    );
    await fireEvent.press(screen.getByRole('button', { name: 'Add Announcement' }));
    expect(screen.getByText('Gram Sabha Date')).toBeTruthy();

    // Save translation override
    await fireEvent.press(screen.getByRole('button', { name: 'Translations' }));
    await fireEvent.changeText(screen.getByLabelText('Translation Key'), 'home.tipLabel');
    await fireEvent.changeText(screen.getByLabelText('English Text'), 'Citizen Tip');
    await fireEvent.press(screen.getByRole('button', { name: 'Save Translation Override' }));
    expect(screen.getByText('home.tipLabel')).toBeTruthy();

    // Record local verification sign-off
    await fireEvent.press(screen.getByRole('button', { name: 'Verify' }));
    await fireEvent.press(screen.getAllByRole('button', { name: 'Mark Locally Verified' })[0]);
    expect(screen.getByText('Locally Approved')).toBeTruthy();

    // Log and resolve feedback
    await fireEvent.press(screen.getByRole('button', { name: 'Feedback' }));
    await fireEvent.changeText(
      screen.getByLabelText('Feedback Message'),
      'Clarify water tap fee wording.',
    );
    await fireEvent.press(screen.getByRole('button', { name: 'Log Feedback' }));
    expect(screen.getByText('Clarify water tap fee wording.')).toBeTruthy();
    await fireEvent.press(screen.getByRole('button', { name: 'Mark Resolved' }));
    expect(screen.getByText('Resolved')).toBeTruthy();

    // Sign out and confirm Verifier sees read-only notice on Guides
    await fireEvent.press(screen.getByRole('button', { name: 'Sign Out of Admin' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Preview as Content Verifier' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Guides' }));
    expect(screen.getByText('Read-Only Role')).toBeTruthy();
  });
});

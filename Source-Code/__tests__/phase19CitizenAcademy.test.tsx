import { fireEvent, render, screen } from '@testing-library/react-native';

import { ACADEMY_QUIZ_QUESTIONS, LEARNING_MODULES, PORTAL_TUTORIALS } from '@/data/academy';
import { LearningAcademyScreen } from '@/screens';
import { AppProvider } from '@/store/AppContext';
import { ThemeProvider } from '@/theme';
import { calculateQuizScore, validateAcademyCatalog } from '@/utils/academy';

function wrap(ui: React.ReactElement) {
  return (
    <ThemeProvider initialMode="light">
      <AppProvider initialOnboardingCompleted skipHydration>
        {ui}
      </AppProvider>
    </ThemeProvider>
  );
}

describe('Phase 19 Citizen Learning Academy', () => {
  it('validates rights, panchayat, safety modules, all 5 required portal tutorials, and quizzes', () => {
    const result = validateAcademyCatalog(
      LEARNING_MODULES,
      PORTAL_TUTORIALS,
      ACADEMY_QUIZ_QUESTIONS,
    );
    expect(result.errors).toEqual([]);
    expect(result.valid).toBe(true);
    expect(result.moduleCount).toBeGreaterThanOrEqual(9);
    expect(result.tutorialCount).toBe(5);
    expect(result.quizCount).toBeGreaterThanOrEqual(5);

    const platforms = PORTAL_TUTORIALS.map((t) => t.platformName);
    expect(platforms).toEqual(['UMANG', 'TN e-Sevai', 'DigiLocker', 'MyGov', 'CPGRAMS']);
  });

  it('scores interactive quiz answers accurately', () => {
    const score = calculateQuizScore(ACADEMY_QUIZ_QUESTIONS, {
      'quiz-1': 1, // correct
      'quiz-2': 0, // wrong
      'quiz-3': 2, // correct
    });
    expect(score.answered).toBe(3);
    expect(score.score).toBe(2);
    expect(score.percent).toBe(40);
  });

  it('renders lessons, marks lesson complete, opens portal tutorials, and completes quiz in UI', async () => {
    await render(wrap(<LearningAcademyScreen />));

    expect(screen.getAllByText('Citizen Learning Academy').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('Your Right to Participate in Gram Sabha')).toBeTruthy();

    // Mark first lesson complete
    await fireEvent.press(screen.getAllByRole('button', { name: 'Mark Lesson Complete' })[0]);
    expect(screen.getByText('Completed')).toBeTruthy();

    // Switch to Digital Safety filter
    await fireEvent.press(screen.getByRole('button', { name: 'Digital Safety' }));
    expect(screen.getByText('Protect Your OTP, PIN & Banking Details')).toBeTruthy();

    // Open Portal Tutorials tab and confirm all 5 required platforms exist
    await fireEvent.press(screen.getByRole('button', { name: 'Portal Tutorials (5)' }));
    expect(screen.getByText(/UMANG —/)).toBeTruthy();
    expect(screen.getByText(/TN e-Sevai —/)).toBeTruthy();
    expect(screen.getByText(/DigiLocker —/)).toBeTruthy();
    expect(screen.getByText(/MyGov —/)).toBeTruthy();
    expect(screen.getByText(/CPGRAMS —/)).toBeTruthy();

    // Open Interactive Quiz tab, answer Q1 & Q3 correctly, and check answers
    await fireEvent.press(screen.getByRole('button', { name: 'Interactive Quiz' }));
    await fireEvent.press(
      screen.getByRole('button', {
        name: 'All adult residents enrolled on the Village Panchayat voter list',
      }),
    );
    await fireEvent.press(
      screen.getByRole('button', {
        name: 'Refuse, hang up, and verify directly at an official office or portal',
      }),
    );
    await fireEvent.press(screen.getByRole('button', { name: 'Check Answers' }));
    expect(screen.getByText('Your Score: 2 / 5 (40%)')).toBeTruthy();
  });
});

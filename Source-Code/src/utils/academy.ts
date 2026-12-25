import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  AcademyCatalogValidation,
  LearningModule,
  PortalTutorial,
  QuizQuestion,
} from '@/types/academy';

const HTTPS_URL = /^https:\/\/[^\s/$.?#].[^\s]*$/i;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const REQUIRED_PLATFORMS = ['UMANG', 'TN e-Sevai', 'DigiLocker', 'MyGov', 'CPGRAMS'];
const ACADEMY_PROGRESS_KEY = 'gramvia_academy_progress_v1';

export interface AcademyProgress {
  completedModuleIds: string[];
  bestQuizScore: number | null;
}

export function validateAcademyCatalog(
  modules: LearningModule[],
  tutorials: PortalTutorial[],
  quizzes: QuizQuestion[],
): AcademyCatalogValidation {
  const errors: string[] = [];

  for (const mod of modules) {
    if (!mod.title.trim()) errors.push(`[${mod.id}] Missing module title.`);
    if (!mod.keyPoints.length) errors.push(`[${mod.id}] Module missing keyPoints.`);
  }

  for (const tut of tutorials) {
    if (!HTTPS_URL.test(tut.officialUrl)) {
      errors.push(`[${tut.id}] Invalid HTTPS officialUrl (${tut.officialUrl}).`);
    }
    if (!ISO_DATE.test(tut.lastVerifiedDate)) {
      errors.push(`[${tut.id}] Invalid lastVerifiedDate (${tut.lastVerifiedDate}).`);
    }
    if (!tut.steps.length) errors.push(`[${tut.id}] Tutorial missing steps.`);
  }

  const platformNames = tutorials.map((t) => t.platformName);
  for (const required of REQUIRED_PLATFORMS) {
    if (!platformNames.includes(required)) {
      errors.push(`Missing required tutorial platform: ${required}`);
    }
  }

  for (const q of quizzes) {
    if (q.options.length < 2) errors.push(`[${q.id}] Quiz needs at least 2 options.`);
    if (q.correctIndex < 0 || q.correctIndex >= q.options.length) {
      errors.push(`[${q.id}] Quiz correctIndex out of range.`);
    }
    if (!q.explanation.trim()) errors.push(`[${q.id}] Quiz missing explanation.`);
  }

  return {
    valid: errors.length === 0,
    errors,
    moduleCount: modules.length,
    tutorialCount: tutorials.length,
    quizCount: quizzes.length,
  };
}

export function calculateQuizScore(
  questions: QuizQuestion[],
  selectedAnswers: Record<string, number>,
): { score: number; total: number; answered: number; percent: number } {
  let score = 0;
  let answered = 0;

  for (const q of questions) {
    const picked = selectedAnswers[q.id];
    if (typeof picked === 'number') {
      answered += 1;
      if (picked === q.correctIndex) {
        score += 1;
      }
    }
  }

  const total = questions.length;
  const percent = total === 0 ? 0 : Math.round((score / total) * 100);
  return { score, total, answered, percent };
}

export async function loadAcademyProgress(): Promise<AcademyProgress> {
  try {
    const raw = await AsyncStorage.getItem(ACADEMY_PROGRESS_KEY);
    if (!raw) return { completedModuleIds: [], bestQuizScore: null };
    const parsed = JSON.parse(raw) as Partial<AcademyProgress>;
    return {
      completedModuleIds: Array.isArray(parsed.completedModuleIds) ? parsed.completedModuleIds : [],
      bestQuizScore: typeof parsed.bestQuizScore === 'number' ? parsed.bestQuizScore : null,
    };
  } catch {
    return { completedModuleIds: [], bestQuizScore: null };
  }
}

export async function saveAcademyProgress(progress: AcademyProgress): Promise<void> {
  try {
    await AsyncStorage.setItem(ACADEMY_PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage write errors safely.
  }
}

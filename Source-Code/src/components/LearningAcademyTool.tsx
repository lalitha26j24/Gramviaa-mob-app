import { useEffect, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppButton, AppCard, AppText, InfoCallout, SectionHeader, StatusBadge } from '@/components';
import { ACADEMY_QUIZ_QUESTIONS, LEARNING_MODULES, PORTAL_TUTORIALS } from '@/data/academy';
import { AcademyModuleType } from '@/types/academy';
import {
  calculateQuizScore,
  loadAcademyProgress,
  saveAcademyProgress,
  validateAcademyCatalog,
} from '@/utils/academy';
import { openExternalUrl } from '@/utils/links';

type AcademyTab = 'learn' | 'tutorials' | 'quiz';

const MODULE_FILTERS: { key: AcademyModuleType | 'all'; label: string }[] = [
  { key: 'all', label: 'All Lessons' },
  { key: 'rights', label: 'Citizen Rights' },
  { key: 'panchayat', label: 'Panchayat' },
  { key: 'safety', label: 'Digital Safety' },
];

const MODULE_BADGE_LABELS: Record<AcademyModuleType, string> = {
  rights: 'Citizen Rights',
  panchayat: 'Panchayat Governance',
  safety: 'Digital Safety',
};

export function LearningAcademyTool() {
  const [tab, setTab] = useState<AcademyTab>('learn');
  const [moduleFilter, setModuleFilter] = useState<AcademyModuleType | 'all'>('all');
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [bestQuizScore, setBestQuizScore] = useState<number | null>(null);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  useEffect(() => {
    let active = true;
    loadAcademyProgress()
      .then((progress) => {
        if (!active) return;
        setCompletedIds(progress.completedModuleIds);
        setBestQuizScore(progress.bestQuizScore);
      })
      .catch(() => {
        // Ignore storage read errors safely.
      });
    return () => {
      active = false;
    };
  }, []);

  const validation = useMemo(
    () => validateAcademyCatalog(LEARNING_MODULES, PORTAL_TUTORIALS, ACADEMY_QUIZ_QUESTIONS),
    [],
  );

  const visibleModules = useMemo(
    () =>
      moduleFilter === 'all'
        ? LEARNING_MODULES
        : LEARNING_MODULES.filter((mod) => mod.type === moduleFilter),
    [moduleFilter],
  );

  const quizResult = useMemo(
    () => calculateQuizScore(ACADEMY_QUIZ_QUESTIONS, selectedAnswers),
    [selectedAnswers],
  );

  const handleToggleModuleComplete = (moduleId: string) => {
    const nextIds = completedIds.includes(moduleId)
      ? completedIds.filter((id) => id !== moduleId)
      : [...completedIds, moduleId];
    setCompletedIds(nextIds);
    void saveAcademyProgress({ completedModuleIds: nextIds, bestQuizScore });
  };

  const handlePickOption = (questionId: string, optionIndex: number) => {
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
    if (quizSubmitted) setQuizSubmitted(false);
  };

  const handleSubmitQuiz = () => {
    setQuizSubmitted(true);
    const nextBest =
      bestQuizScore === null ? quizResult.score : Math.max(bestQuizScore, quizResult.score);
    setBestQuizScore(nextBest);
    void saveAcademyProgress({ completedModuleIds: completedIds, bestQuizScore: nextBest });
  };

  const handleResetQuiz = () => {
    setSelectedAnswers({});
    setQuizSubmitted(false);
  };

  return (
    <View style={styles.container}>
      <InfoCallout
        variant={validation.valid ? 'official' : 'warning'}
        icon="school-outline"
        title="Citizen Learning Academy"
        message={`Learn citizen rights, Panchayat governance, and digital safety offline. ${completedIds.length}/${LEARNING_MODULES.length} lessons completed${bestQuizScore !== null ? ` • Best quiz score: ${bestQuizScore}/${ACADEMY_QUIZ_QUESTIONS.length}` : ''}.`}
      />

      {/* Section Tabs */}
      <View style={styles.chipRow}>
        <AppButton
          label="Lessons"
          leftIcon="book-outline"
          size="sm"
          variant={tab === 'learn' ? 'primary' : 'outline'}
          onPress={() => setTab('learn')}
        />
        <AppButton
          label="Portal Tutorials (5)"
          leftIcon="laptop-outline"
          size="sm"
          variant={tab === 'tutorials' ? 'primary' : 'outline'}
          onPress={() => setTab('tutorials')}
        />
        <AppButton
          label="Interactive Quiz"
          leftIcon="help-circle-outline"
          size="sm"
          variant={tab === 'quiz' ? 'primary' : 'outline'}
          onPress={() => setTab('quiz')}
        />
      </View>

      {tab === 'learn' ? (
        <>
          <View style={styles.chipRow}>
            {MODULE_FILTERS.map((flt) => (
              <AppButton
                key={flt.key}
                label={flt.label}
                size="sm"
                variant={moduleFilter === flt.key ? 'secondary' : 'outline'}
                onPress={() => setModuleFilter(flt.key)}
              />
            ))}
          </View>

          <SectionHeader
            title={`Learning Modules (${visibleModules.length})`}
            subtitle="Mark lessons complete as you read — saved privately on this device"
          />

          <View style={styles.list}>
            {visibleModules.map((mod) => {
              const isDone = completedIds.includes(mod.id);
              return (
                <AppCard key={mod.id} variant="elevated">
                  <View style={styles.chipRow}>
                    <StatusBadge
                      label={MODULE_BADGE_LABELS[mod.type]}
                      variant={mod.type === 'safety' ? 'warning' : 'info'}
                      icon={mod.icon}
                    />
                    <StatusBadge label={`${mod.readMinutes} min read`} variant="guidance" />
                    {isDone ? (
                      <StatusBadge label="Completed" variant="success" icon="checkmark-circle" />
                    ) : null}
                  </View>

                  <AppText variant="h3" color="brand" accessibilityRole="header">
                    {mod.title}
                  </AppText>
                  <AppText variant="body" color="secondary">
                    {mod.summary}
                  </AppText>

                  <View style={styles.block}>
                    <AppText variant="label" color="primary">
                      Key Takeaways:
                    </AppText>
                    {mod.keyPoints.map((pt) => (
                      <AppText key={pt} variant="caption" color="secondary">
                        • {pt}
                      </AppText>
                    ))}
                  </View>

                  <AppText variant="caption" color="muted">
                    Practical Tip: {mod.actionTip}
                  </AppText>

                  <AppButton
                    label={isDone ? 'Mark as Unread' : 'Mark Lesson Complete'}
                    size="sm"
                    variant={isDone ? 'outline' : 'primary'}
                    leftIcon={isDone ? 'refresh-outline' : 'checkmark-circle-outline'}
                    onPress={() => handleToggleModuleComplete(mod.id)}
                  />
                </AppCard>
              );
            })}
          </View>
        </>
      ) : null}

      {tab === 'tutorials' ? (
        <>
          <SectionHeader
            title="Official Government Portal Tutorials"
            subtitle="Step-by-step guidance for UMANG, TN e-Sevai, DigiLocker, MyGov & CPGRAMS"
          />

          <View style={styles.list}>
            {PORTAL_TUTORIALS.map((tut) => (
              <AppCard key={tut.id} variant="elevated">
                <View style={styles.chipRow}>
                  <StatusBadge label={tut.platformName} variant="official" icon={tut.icon} />
                  <StatusBadge label={`Verified: ${tut.lastVerifiedDate}`} variant="info" />
                </View>

                <AppText variant="h3" color="brand" accessibilityRole="header">
                  {tut.platformName} — {tut.tagline}
                </AppText>
                <AppText variant="body" color="secondary">
                  {tut.whatItDoes}
                </AppText>

                <View style={styles.block}>
                  <AppText variant="label" color="primary">
                    How to Use Safely:
                  </AppText>
                  {tut.steps.map((step, idx) => (
                    <AppText key={step} variant="caption" color="secondary">
                      {idx + 1}. {step}
                    </AppText>
                  ))}
                </View>

                <InfoCallout
                  variant="warning"
                  icon="shield-outline"
                  title="Safety Reminder"
                  message={tut.safetyReminder}
                />

                <AppButton
                  label={`Open Official ${tut.platformName}`}
                  size="sm"
                  variant="primary"
                  leftIcon="open-outline"
                  onPress={() => openExternalUrl(tut.officialUrl)}
                />
              </AppCard>
            ))}
          </View>
        </>
      ) : null}

      {tab === 'quiz' ? (
        <>
          <SectionHeader
            title="Interactive Civic Awareness Quiz"
            subtitle={`${quizResult.answered}/${quizResult.total} answered`}
          />

          <View style={styles.list}>
            {ACADEMY_QUIZ_QUESTIONS.map((q, qIdx) => {
              const chosen = selectedAnswers[q.id];
              return (
                <AppCard key={q.id} variant="elevated">
                  <AppText variant="bodyStrong" color="brand">
                    {qIdx + 1}. {q.question}
                  </AppText>
                  <View style={styles.options}>
                    {q.options.map((opt, optIdx) => {
                      const isSelected = chosen === optIdx;
                      const isCorrect = optIdx === q.correctIndex;
                      const variant = quizSubmitted
                        ? isCorrect
                          ? 'primary'
                          : isSelected
                            ? 'danger'
                            : 'outline'
                        : isSelected
                          ? 'secondary'
                          : 'outline';

                      return (
                        <AppButton
                          key={opt}
                          label={opt}
                          size="sm"
                          variant={variant}
                          fullWidth
                          onPress={() => handlePickOption(q.id, optIdx)}
                        />
                      );
                    })}
                  </View>

                  {quizSubmitted ? (
                    <InfoCallout
                      variant={chosen === q.correctIndex ? 'success' : 'warning'}
                      title={chosen === q.correctIndex ? 'Correct!' : 'Good to Know'}
                      message={q.explanation}
                    />
                  ) : null}
                </AppCard>
              );
            })}
          </View>

          <AppCard variant="filled">
            <View style={styles.chipRow}>
              <AppButton
                label="Check Answers"
                variant="primary"
                leftIcon="checkmark-done-outline"
                disabled={quizResult.answered === 0}
                onPress={handleSubmitQuiz}
              />
              <AppButton
                label="Reset Quiz"
                variant="outline"
                leftIcon="refresh-outline"
                onPress={handleResetQuiz}
              />
            </View>
            {quizSubmitted ? (
              <InfoCallout
                variant={quizResult.percent >= 80 ? 'success' : 'info'}
                title={`Your Score: ${quizResult.score} / ${quizResult.total} (${quizResult.percent}%)`}
                message={
                  quizResult.percent >= 80
                    ? 'Great civic awareness! Share these safe digital practices with family members.'
                    : 'Review the explanations above and explore the Lessons tab to strengthen your knowledge.'
                }
              />
            ) : null}
          </AppCard>
        </>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 14,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  list: {
    gap: 12,
  },
  block: {
    gap: 3,
  },
  options: {
    gap: 8,
  },
});

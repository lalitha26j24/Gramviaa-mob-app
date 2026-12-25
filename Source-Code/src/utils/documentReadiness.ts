import { READINESS_DISCLAIMER } from '@/data/documentReadiness';
import {
  DocumentReadinessTemplate,
  ReadinessDocumentItem,
  ReadinessEvaluation,
} from '@/types/documentReadiness';

export function evaluateDocumentReadiness(
  template: DocumentReadinessTemplate,
  answers: Record<string, string>,
  checkedDocIds: Set<string>,
): ReadinessEvaluation {
  const docMap = new Map<string, ReadinessDocumentItem>();
  for (const doc of template.baseDocuments) {
    docMap.set(doc.id, doc);
  }

  const prerequisitesSet = new Set<string>(template.basePrerequisites);
  const warningsSet = new Set<string>(template.baseWarnings);

  for (const question of template.questions) {
    const selectedId = answers[question.id];
    const option = question.options.find((opt) => opt.id === selectedId);
    if (!option) continue;

    for (const extraDoc of option.extraDocuments ?? []) {
      docMap.set(extraDoc.id, extraDoc);
    }
    for (const prereq of option.extraPrerequisites ?? []) {
      prerequisitesSet.add(prereq);
    }
    for (const warn of option.extraWarnings ?? []) {
      warningsSet.add(warn);
    }
  }

  const requiredDocuments = Array.from(docMap.values());
  const readyDocuments = requiredDocuments.filter((doc) => checkedDocIds.has(doc.id));
  const missingDocuments = requiredDocuments.filter((doc) => !checkedDocIds.has(doc.id));

  const totalCount = requiredDocuments.length;
  const readyCount = readyDocuments.length;
  const scorePercent = totalCount === 0 ? 0 : Math.round((readyCount / totalCount) * 100);

  return {
    scorePercent,
    readyCount,
    totalCount,
    requiredDocuments,
    readyDocuments,
    missingDocuments,
    prerequisites: Array.from(prerequisitesSet),
    warnings: Array.from(warningsSet),
    disclaimer: READINESS_DISCLAIMER,
  };
}

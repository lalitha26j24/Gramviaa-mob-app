import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  AppButton,
  AppCard,
  AppInput,
  AppText,
  EmptyState,
  InfoCallout,
  SectionHeader,
  StatusBadge,
} from '@/components';
import { LETTER_TEMPLATES, PREPARATION_DISCLAIMER } from '@/data/letterTemplates';
import { useApp } from '@/store/AppContext';
import { LetterType, SavedPreparedLetter } from '@/types/applicationPreparation';
import {
  buildPrintableSummaryText,
  exportSummaryToPdf,
  printSummary,
  renderLetterText,
} from '@/utils/applicationPreparation';

const LETTERS_STORAGE_KEY = 'gramvia_prepared_letters_v1';

export interface ApplicationPreparationToolProps {
  initialType?: LetterType;
}

export function ApplicationPreparationTool({
  initialType = 'application',
}: ApplicationPreparationToolProps) {
  const { location, profile } = useApp();
  const [letterType, setLetterType] = useState<LetterType>(initialType);

  const availableTemplates = useMemo(
    () => LETTER_TEMPLATES.filter((t) => t.type === letterType),
    [letterType],
  );

  const [selectedTemplateId, setSelectedTemplateId] = useState(
    LETTER_TEMPLATES.find((t) => t.type === initialType)?.id ?? LETTER_TEMPLATES[0].id,
  );

  const template = useMemo(
    () => availableTemplates.find((t) => t.id === selectedTemplateId) ?? availableTemplates[0],
    [availableTemplates, selectedTemplateId],
  );

  const today = new Date().toISOString().slice(0, 10);
  const localBodyLabel = `${location.localBodyName} (${location.localBodyType}), ${location.districtName}`;

  const [applicantName, setApplicantName] = useState(profile?.fullName ?? '');
  const [address, setAddress] = useState(profile?.preferredVillageNote ?? '');
  const [referenceNumber, setReferenceNumber] = useState('');
  const [details, setDetails] = useState('');
  const [addressee, setAddressee] = useState(template.defaultAddressee);
  const [subject, setSubject] = useState(template.defaultSubject);
  const [notes, setNotes] = useState('');
  const [customBody, setCustomBody] = useState<string | null>(null);
  const [showPrintable, setShowPrintable] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [savedLetters, setSavedLetters] = useState<SavedPreparedLetter[]>([]);

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(LETTERS_STORAGE_KEY)
      .then((raw) => {
        if (!active || !raw) return;
        const parsed = JSON.parse(raw) as SavedPreparedLetter[];
        if (Array.isArray(parsed)) {
          setSavedLetters(parsed);
        }
      })
      .catch(() => {
        // Ignore storage read errors.
      });
    return () => {
      active = false;
    };
  }, []);

  const persistSaved = (next: SavedPreparedLetter[]) => {
    setSavedLetters(next);
    AsyncStorage.setItem(LETTERS_STORAGE_KEY, JSON.stringify(next)).catch(() => {
      // Ignore write failures in restricted environments.
    });
  };

  const generatedBody = useMemo(
    () =>
      renderLetterText(template, {
        applicantName,
        address,
        localBody: localBodyLabel,
        date: today,
        subject,
        referenceNumber,
        details,
        notes,
      }),
    [
      template,
      applicantName,
      address,
      localBodyLabel,
      today,
      subject,
      referenceNumber,
      details,
      notes,
    ],
  );

  const effectiveBody = customBody ?? generatedBody;

  const summaryInput = useMemo(
    () => ({
      type: letterType,
      title: template.label,
      addressee,
      subject,
      localBody: localBodyLabel,
      date: today,
      bodyText: effectiveBody,
      notes,
      checklist: template.checklistHint,
    }),
    [letterType, template, addressee, subject, localBodyLabel, today, effectiveBody, notes],
  );

  const printableText = useMemo(() => buildPrintableSummaryText(summaryInput), [summaryInput]);

  const handleSelectType = (nextType: LetterType) => {
    setLetterType(nextType);
    const first = LETTER_TEMPLATES.find((t) => t.type === nextType) ?? LETTER_TEMPLATES[0];
    setSelectedTemplateId(first.id);
    setAddressee(first.defaultAddressee);
    setSubject(first.defaultSubject);
    setCustomBody(null);
    setStatusMessage('');
  };

  const handleSelectTemplate = (id: string) => {
    const next = LETTER_TEMPLATES.find((t) => t.id === id);
    if (!next) return;
    setSelectedTemplateId(next.id);
    setAddressee(next.defaultAddressee);
    setSubject(next.defaultSubject);
    setCustomBody(null);
    setStatusMessage('');
  };

  const handleSaveLocally = () => {
    const entry: SavedPreparedLetter = {
      id: `ltr-${Date.now()}`,
      templateId: template.id,
      type: letterType,
      title: template.label,
      addressee: addressee.trim() || template.defaultAddressee,
      subject: subject.trim() || template.defaultSubject,
      editedText: effectiveBody,
      notes: notes.trim(),
      savedAt: today,
    };
    persistSaved([entry, ...savedLetters]);
    setStatusMessage('Draft saved on this device. Remember: it has NOT been officially submitted.');
  };

  const handleDeleteSaved = (id: string) => {
    persistSaved(savedLetters.filter((item) => item.id !== id));
  };

  const handleExportPdf = async () => {
    setStatusMessage('Preparing PDF export...');
    const res = await exportSummaryToPdf(summaryInput);
    setStatusMessage(res.message);
  };

  const handlePrint = async () => {
    const res = await printSummary(summaryInput);
    setStatusMessage(res.message);
  };

  return (
    <View style={styles.container}>
      <InfoCallout
        variant="warning"
        icon="document-text-outline"
        title="Preparation Draft Only"
        message={PREPARATION_DISCLAIMER}
      />

      {/* Mode Switch: Application vs Complaint */}
      <SectionHeader
        title="1. Choose Document Type"
        subtitle="Generate structured letters for offices or Gram Sabha"
      />
      <View style={styles.chipRow}>
        <AppButton
          label="Application Letter"
          leftIcon="create-outline"
          size="sm"
          variant={letterType === 'application' ? 'primary' : 'outline'}
          onPress={() => handleSelectType('application')}
        />
        <AppButton
          label="Complaint Letter"
          leftIcon="megaphone-outline"
          size="sm"
          variant={letterType === 'complaint' ? 'primary' : 'outline'}
          onPress={() => handleSelectType('complaint')}
        />
      </View>

      {/* Template Picker */}
      <SectionHeader title="2. Pick a Template" />
      <View style={styles.chipRow}>
        {availableTemplates.map((item) => (
          <AppButton
            key={item.id}
            label={item.label}
            size="sm"
            variant={item.id === template.id ? 'secondary' : 'outline'}
            onPress={() => handleSelectTemplate(item.id)}
          />
        ))}
      </View>

      {/* Editable Form Inputs */}
      <SectionHeader
        title="3. Fill Details"
        subtitle="Do NOT enter Aadhaar numbers, OTPs, or banking credentials"
      />
      <AppCard variant="elevated">
        <AppInput
          label="Applicant / Citizen Name"
          placeholder="Your full name"
          value={applicantName}
          onChangeText={(text) => {
            setApplicantName(text);
            setCustomBody(null);
          }}
        />
        <AppInput
          label="Address / Street / Ward"
          placeholder="Door no., street name, ward"
          value={address}
          onChangeText={(text) => {
            setAddress(text);
            setCustomBody(null);
          }}
        />
        <AppInput label="Addressed To" value={addressee} onChangeText={setAddressee} />
        <AppInput label="Subject" value={subject} onChangeText={setSubject} />
        <AppInput
          label="Reference / Assessment / Pole No. (Optional)"
          placeholder="e.g., Assessment No. or Pole No."
          value={referenceNumber}
          onChangeText={(text) => {
            setReferenceNumber(text);
            setCustomBody(null);
          }}
        />
        <AppInput
          label="Request / Issue Details"
          placeholder="Describe clearly what you need and the exact landmark"
          value={details}
          onChangeText={(text) => {
            setDetails(text);
            setCustomBody(null);
          }}
          multiline
          numberOfLines={3}
        />
      </AppCard>

      {/* Editable Template Body */}
      <SectionHeader
        title="4. Edit Letter Template"
        subtitle={customBody !== null ? 'Custom edits active' : 'Auto-filled from your details'}
        actionLabel={customBody !== null ? 'Reset Template' : undefined}
        onActionPress={customBody !== null ? () => setCustomBody(null) : undefined}
      />
      <AppCard variant="elevated">
        <AppInput
          label="Editable Letter Body"
          value={effectiveBody}
          onChangeText={setCustomBody}
          multiline
          numberOfLines={8}
          helperText="You can freely edit any wording above before saving, printing, or exporting PDF."
        />
      </AppCard>

      {/* Personal Notes */}
      <SectionHeader
        title="5. Personal Preparation Notes"
        subtitle="Included in your printable summary and PDF"
      />
      <AppCard variant="outlined">
        <AppInput
          label="Notes & Reminders"
          placeholder="e.g., Visit office on Tuesday morning; carry original receipt"
          value={notes}
          onChangeText={setNotes}
          multiline
          numberOfLines={3}
        />
        <AppText variant="label" color="primary">
          Document Reminders:
        </AppText>
        {template.checklistHint.map((item) => (
          <AppText key={item} variant="caption" color="secondary">
            ☐ {item}
          </AppText>
        ))}
      </AppCard>

      {/* Actions: Save, Printable Summary, Print, PDF Export */}
      <SectionHeader title="6. Save, Print & Export PDF" />
      <AppCard variant="filled">
        <View style={styles.chipRow}>
          <AppButton
            label="Save Draft"
            leftIcon="save-outline"
            size="sm"
            onPress={handleSaveLocally}
          />
          <AppButton
            label={showPrintable ? 'Hide Summary' : 'Printable Summary'}
            leftIcon="reader-outline"
            size="sm"
            variant="secondary"
            onPress={() => setShowPrintable((prev) => !prev)}
          />
          <AppButton
            label="Print"
            leftIcon="print-outline"
            size="sm"
            variant="outline"
            onPress={() => {
              void handlePrint();
            }}
          />
          <AppButton
            label="Export PDF"
            leftIcon="download-outline"
            size="sm"
            variant="primary"
            onPress={() => {
              void handleExportPdf();
            }}
          />
        </View>
        {statusMessage ? (
          <InfoCallout variant="info" title="Status" message={statusMessage} />
        ) : null}
      </AppCard>

      {showPrintable ? (
        <AppCard variant="elevated">
          <StatusBadge label="Printable Summary Preview" variant="official" icon="print-outline" />
          <AppText variant="caption" color="primary" selectable>
            {printableText}
          </AppText>
        </AppCard>
      ) : null}

      {/* Saved Drafts on Device */}
      <SectionHeader
        title={`Saved Prepared Letters (${savedLetters.length})`}
        subtitle="Stored privately on this device"
      />
      {savedLetters.length === 0 ? (
        <EmptyState
          title="No saved letters yet"
          description="Fill out a template above and tap Save Draft to keep a copy here for editing or PDF export."
        />
      ) : (
        <View style={styles.list}>
          {savedLetters.map((item) => (
            <AppCard key={item.id} variant="outlined">
              <View style={styles.chipRow}>
                <StatusBadge
                  label={item.type === 'complaint' ? 'Complaint Draft' : 'Application Draft'}
                  variant={item.type === 'complaint' ? 'warning' : 'official'}
                />
                <StatusBadge label="Not Submitted" variant="neutral" />
              </View>
              <AppText variant="h3" color="brand">
                {item.title}
              </AppText>
              <AppText variant="caption" color="secondary">
                Subject: {item.subject} • Saved: {item.savedAt}
              </AppText>
              {item.notes ? (
                <AppText variant="caption" color="muted">
                  Notes: {item.notes}
                </AppText>
              ) : null}
              <AppButton
                label="Delete Saved Letter"
                variant="ghost"
                size="sm"
                leftIcon="trash-outline"
                onPress={() => handleDeleteSaved(item.id)}
              />
            </AppCard>
          ))}
        </View>
      )}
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
    gap: 10,
  },
});

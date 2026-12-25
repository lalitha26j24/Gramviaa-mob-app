const HTTPS_URL_PATTERN = /^https:\/\/[^\s/$.?#].[^\s]*$/i;
const AADHAAR_PATTERN = /\b\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/;
const SENSITIVE_KEYWORDS = /\b(aadhaar|aadhar|otp|cvv|pin number|bank account|ifsc|password)\b/i;

export function isValidHttpsUrl(url: string): boolean {
  return HTTPS_URL_PATTERN.test(url.trim());
}

export function containsSensitiveCitizenData(text: string): boolean {
  return AADHAAR_PATTERN.test(text) || SENSITIVE_KEYWORDS.test(text);
}

export interface ValidationOutcome {
  valid: boolean;
  errors: string[];
}

export function validateAnnouncementPayload(input: {
  title: string;
  summary: string;
  sourceUrl: string;
}): ValidationOutcome {
  const errors: string[] = [];
  if (!input.title.trim()) errors.push('Announcement title is required.');
  if (!input.summary.trim()) errors.push('Announcement summary is required.');
  if (!isValidHttpsUrl(input.sourceUrl)) {
    errors.push('Official source URL must begin with https://.');
  }
  if (containsSensitiveCitizenData(`${input.title} ${input.summary}`)) {
    errors.push('Do not include Aadhaar, OTP, or banking details in announcements.');
  }
  return { valid: errors.length === 0, errors };
}

export function validateFeedbackPayload(input: { message: string }): ValidationOutcome {
  const errors: string[] = [];
  if (input.message.trim().length < 5) {
    errors.push('Feedback message must be at least 5 characters.');
  }
  if (containsSensitiveCitizenData(input.message)) {
    errors.push('Remove sensitive Aadhaar, OTP, or banking details before submitting feedback.');
  }
  return { valid: errors.length === 0, errors };
}

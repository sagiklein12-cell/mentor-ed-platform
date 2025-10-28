const requiredEnv = ['AIRTABLE_API_KEY', 'AIRTABLE_BASE_ID'];

function missingEnv(keys: string[]): string[] {
  return keys.filter((key) => !process.env[key]);
}

export function assertEnv(keys: string[] = requiredEnv) {
  const missing = missingEnv(keys);
  if (missing.length > 0) {
    throw new Error(`Missing environment variables: ${missing.join(', ')}`);
  }
}

export const config = {
  airtableApiKey: process.env.AIRTABLE_API_KEY ?? '',
  airtableBaseId: process.env.AIRTABLE_BASE_ID ?? '',
  mentorsTable: process.env.AIRTABLE_MENTORS_TABLE ?? 'Mentors',
  menteesTable: process.env.AIRTABLE_MENTEES_TABLE ?? 'Mentees',
  feedbackTable: process.env.AIRTABLE_FEEDBACK_TABLE ?? 'Feedback',
  n8nWebhook: process.env.N8N_MATCH_WEBHOOK ?? '',
  adminKey: process.env.ADMIN_DASHBOARD_KEY ?? '',
};

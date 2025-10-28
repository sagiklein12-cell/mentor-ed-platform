import { NextResponse } from 'next/server';
import { createRecord } from '@/lib/airtable';
import { config } from '@/lib/config';
import { triggerMatchWebhook } from '@/lib/webhooks';

export async function POST(request: Request) {
  const payload = await request.json();

  const requiredFields = [
    'firstName',
    'lastName',
    'email',
    'phone',
    'university',
    'faculty',
    'year',
    'mainChallenge',
    'preferredMentor',
    'goals',
  ];

  const missing = requiredFields.filter((field) => !payload[field]);
  if (missing.length > 0) {
    return NextResponse.json({ error: `Missing fields: ${missing.join(', ')}` }, { status: 400 });
  }

  const fields = {
    firstName: payload.firstName,
    lastName: payload.lastName,
    Email: payload.email,
    Phone: payload.phone,
    University: payload.university,
    Faculty: payload.faculty,
    Year: payload.year,
    Challenge: payload.mainChallenge,
    PreferredMentor: payload.preferredMentor,
    Goals: payload.goals,
    Status: 'New',
  } as const;

  try {
    const record = await createRecord(config.menteesTable, fields);

    try {
      await triggerMatchWebhook({
        type: 'mentee-apply',
        menteeId: record.id,
        mentee: fields,
      });
    } catch (webhookError) {
      console.warn('Failed to trigger n8n webhook', webhookError);
    }

    return NextResponse.json({ id: record.id }, { status: 201 });
  } catch (error) {
    console.error('[mentee-apply] failed', error);
    return NextResponse.json({ error: 'Failed to submit mentee request' }, { status: 500 });
  }
}

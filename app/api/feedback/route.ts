import { NextResponse } from 'next/server';
import { createRecord } from '@/lib/airtable';
import { config } from '@/lib/config';

export async function POST(request: Request) {
  const payload = await request.json();

  const requiredFields = ['mentorId', 'menteeEmail', 'rating', 'highlights'];
  const missing = requiredFields.filter((field) => !payload[field]);

  if (missing.length > 0) {
    return NextResponse.json({ error: `Missing fields: ${missing.join(', ')}` }, { status: 400 });
  }

  const fields = {
    Mentor: payload.mentorId,
    MenteeEmail: payload.menteeEmail,
    Rating: payload.rating,
    Highlights: payload.highlights,
    Improvements: payload.improvements || '',
  } as const;

  try {
    const record = await createRecord(config.feedbackTable, fields);
    return NextResponse.json({ id: record.id }, { status: 201 });
  } catch (error) {
    console.error('[feedback] failed', error);
    return NextResponse.json({ error: 'Failed to submit feedback' }, { status: 500 });
  }
}

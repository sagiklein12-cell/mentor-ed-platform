import { NextResponse } from 'next/server';
import { listRecords, updateRecord } from '@/lib/airtable';
import { config } from '@/lib/config';
import { assertAdmin } from '@/lib/auth';
import { triggerMatchWebhook } from '@/lib/webhooks';

type MenteeRecord = {
  firstName?: string;
  lastName?: string;
  Email?: string;
  University?: string;
  Faculty?: string;
  Year?: string;
  Challenge?: string;
  PreferredMentor?: string;
  Goals?: string;
  Status?: string;
  MentorId?: string;
};

export async function GET(request: Request) {
  const auth = assertAdmin(request);
  if (!auth.ok) return auth.response;

  try {
    const records = await listRecords<MenteeRecord>(config.menteesTable, undefined, 100);
    const mentees = records.map((record) => ({
      id: record.id,
      firstName: record.fields.firstName ?? '',
      lastName: record.fields.lastName ?? '',
      email: record.fields.Email ?? '',
      university: record.fields.University ?? '',
      faculty: record.fields.Faculty ?? '',
      year: record.fields.Year ?? '',
      challenge: record.fields.Challenge ?? '',
      preferredMentor: record.fields.PreferredMentor ?? '',
      goals: record.fields.Goals ?? '',
      status: record.fields.Status ?? 'New',
      mentorId: record.fields.MentorId ?? '',
    }));

    return NextResponse.json({ mentees });
  } catch (error) {
    console.error('[admin mentees] failed to fetch', error);
    return NextResponse.json({ error: 'Failed to fetch mentees' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const auth = assertAdmin(request);
  if (!auth.ok) return auth.response;

  const payload = await request.json();
  if (!payload.menteeId) {
    return NextResponse.json({ error: 'Missing mentee id' }, { status: 400 });
  }

  try {
    await triggerMatchWebhook({
      type: 'admin-match-request',
      menteeId: payload.menteeId,
      mentorId: payload.mentorId ?? null,
    });

    if (payload.status) {
      await updateRecord(config.menteesTable, payload.menteeId, { Status: payload.status });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('[admin mentees] failed to trigger match', error);
    return NextResponse.json({ error: 'Failed to trigger match workflow' }, { status: 500 });
  }
}

import { NextResponse } from 'next/server';
import { listRecords, updateRecord } from '@/lib/airtable';
import { config } from '@/lib/config';
import { assertAdmin } from '@/lib/auth';

type MentorRecord = {
  firstName?: string;
  lastName?: string;
  Email?: string;
  Phone?: string;
  University?: string;
  Faculty?: string;
  Year?: string;
  Bio?: string;
  Expertise?: string;
  Calendly?: string;
  Languages?: string;
  Status?: string;
};

export async function GET(request: Request) {
  const auth = assertAdmin(request);
  if (!auth.ok) return auth.response;

  try {
    const records = await listRecords<MentorRecord>(config.mentorsTable, undefined, 100);
    const mentors = records.map((record) => ({
      id: record.id,
      firstName: record.fields.firstName ?? '',
      lastName: record.fields.lastName ?? '',
      email: record.fields.Email ?? '',
      phone: record.fields.Phone ?? '',
      university: record.fields.University ?? '',
      faculty: record.fields.Faculty ?? '',
      year: record.fields.Year ?? '',
      bio: record.fields.Bio ?? '',
      expertise: record.fields.Expertise ?? '',
      calendlyLink: record.fields.Calendly ?? '',
      languages: record.fields.Languages ?? '',
      status: record.fields.Status ?? 'Pending',
    }));

    return NextResponse.json({ mentors });
  } catch (error) {
    console.error('[admin mentors] failed to fetch', error);
    return NextResponse.json({ error: 'Failed to fetch mentors' }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  const auth = assertAdmin(request);
  if (!auth.ok) return auth.response;

  const payload = await request.json();

  if (!payload.id) {
    return NextResponse.json({ error: 'Missing mentor id' }, { status: 400 });
  }

  const fields: Record<string, unknown> = {};
  if (payload.status) fields.Status = payload.status;
  if (payload.calendlyLink) fields.Calendly = payload.calendlyLink;

  if (Object.keys(fields).length === 0) {
    return NextResponse.json({ error: 'No fields to update' }, { status: 400 });
  }

  try {
    await updateRecord(config.mentorsTable, payload.id, fields);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('[admin mentors] failed to update', error);
    return NextResponse.json({ error: 'Failed to update mentor' }, { status: 500 });
  }
}

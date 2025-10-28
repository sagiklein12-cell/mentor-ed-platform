import { NextResponse } from 'next/server';
import { createRecord } from '@/lib/airtable';
import { config } from '@/lib/config';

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
    'bio',
    'expertise',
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
    Bio: payload.bio,
    Expertise: payload.expertise,
    Calendly: payload.calendlyLink || null,
    Languages: payload.languages || null,
    Status: 'Pending',
  } as const;

  try {
    const record = await createRecord(config.mentorsTable, fields);

    return NextResponse.json({ id: record.id }, { status: 201 });
  } catch (error) {
    console.error('[mentor-apply] failed', error);
    return NextResponse.json({ error: 'Failed to submit mentor application' }, { status: 500 });
  }
}

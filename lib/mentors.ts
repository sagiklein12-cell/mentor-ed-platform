import { config } from './config';
import { listRecords } from './airtable';

type MentorRecord = {
  firstName?: string;
  lastName?: string;
  University?: string;
  Faculty?: string;
  Bio?: string;
  Expertise?: string;
  Calendly?: string;
  Languages?: string;
  Status?: string;
};

const fallbackMentors = [
  {
    id: 'demo-mentor-1',
    name: 'נועה כהן',
    faculty: 'מדעי המחשב',
    university: 'אוניברסיטת תל אביב',
    bio: 'בוגרת מצטיינת, מלווה סטודנטים בקורסי מבני נתונים ואלגוריתמים. דוגלת בלמידה חווייתית ויצירתית.',
    expertise: 'מבני נתונים, אלגוריתמים, הכנה לראיונות טכניים',
    calendlyLink: 'https://calendly.com/demo-mentor-1/meet',
    languages: 'עברית, אנגלית',
  },
  {
    id: 'demo-mentor-2',
    name: 'אמיר לוי',
    faculty: 'הנדסת תעשייה וניהול',
    university: 'הטכניון – מכון טכנולוגי לישראל',
    bio: 'חונך במעורבות חברתית, התמחות בניהול זמן, תכנון סמסטרים וחיבורים לתעשייה.',
    expertise: 'ניהול זמן, מתמטיקה להנדסה, הכנה לתעשייה',
    calendlyLink: '',
    languages: 'עברית',
  },
];

export async function fetchApprovedMentors() {
  if (!config.airtableApiKey || !config.airtableBaseId) {
    return fallbackMentors;
  }

  try {
    const records = await listRecords<MentorRecord>(
      config.mentorsTable,
      "{Status}='Approved'",
      30,
    );

    return records.map((record) => ({
      id: record.id,
      name: `${record.fields.firstName ?? ''} ${record.fields.lastName ?? ''}`.trim() ||
        record.fields.firstName ||
        record.fields.lastName ||
        'חונך ללא שם',
      faculty: record.fields.Faculty ?? 'ללא פקולטה',
      university: record.fields.University ?? 'מוסד לא ידוע',
      bio: record.fields.Bio ?? 'החונך עדיין לא הוסיף תיאור אישי.',
      expertise: record.fields.Expertise ?? 'נוסיף בקרוב את תחומי החונכות.',
      calendlyLink: record.fields.Calendly ?? undefined,
      languages: record.fields.Languages ?? undefined,
    }));
  } catch (error) {
    console.error('Failed to fetch mentors from Airtable', error);
    return fallbackMentors;
  }
}

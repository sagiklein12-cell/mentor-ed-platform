'use client';

import { useState } from 'react';

const universities = [
  'האוניברסיטה העברית בירושלים',
  'אוניברסיטת תל אביב',
  'אוניברסיטת בן גוריון בנגב',
  'הטכניון – מכון טכנולוגי לישראל',
  'אוניברסיטת חיפה',
  'אוניברסיטת בר אילן',
  'מכללת ספיר',
  'המרכז הבינתחומי הרצליה (Reichman)',
];

const faculties = [
  'מדעי המחשב',
  'הנדסה',
  'מדעי החברה',
  'מדעי הרוח',
  'מנהל עסקים',
  'מדעי החיים',
  'משפטים',
  'חינוך והוראה',
];

type MentorFormState = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  university: string;
  faculty: string;
  year: string;
  bio: string;
  expertise: string;
  calendlyLink: string;
  languages: string;
};

const initialState: MentorFormState = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  university: '',
  faculty: '',
  year: '',
  bio: '',
  expertise: '',
  calendlyLink: '',
  languages: 'עברית',
};

export function MentorForm() {
  const [formState, setFormState] = useState(initialState);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus('loading');
    setMessage('');

    try {
      const response = await fetch('/api/mentor-apply', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formState),
      });

      if (!response.ok) {
        throw new Error('שגיאה בשליחת הטופס. אנא נסו שוב בהמשך.');
      }

      setStatus('success');
      setMessage('הטופס נקלט! צוות MentorEd יצור קשר לאחר בדיקה קצרה.');
      setFormState(initialState);
    } catch (error) {
      console.error(error);
      setStatus('error');
      setMessage('לא הצלחנו לשלוח את הפרטים כרגע. ודאו שחיבור האינטרנט פעיל ונסו שוב.');
    }
  };

  const isBusy = status === 'loading';

  return (
    <form onSubmit={handleSubmit} className="card p-6 sm:p-8 space-y-6">
      <div className="space-y-2 text-right">
        <h3 className="text-2xl font-semibold text-gray-900">הרשמת חונכים</h3>
        <p className="text-gray-600 text-sm sm:text-base">
          שתפו את הידע והניסיון שלכם עם הדור הבא. הזינו פרטי קשר, תחומי מומחיות וקישור ללוח הזמנים.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700" htmlFor="firstName">
            שם פרטי
          </label>
          <input
            id="firstName"
            name="firstName"
            type="text"
            required
            value={formState.firstName}
            onChange={handleChange}
            className="mt-1 block w-full rounded-lg border-gray-300 focus:border-brand-primary focus:ring-brand-primary"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700" htmlFor="lastName">
            שם משפחה
          </label>
          <input
            id="lastName"
            name="lastName"
            type="text"
            required
            value={formState.lastName}
            onChange={handleChange}
            className="mt-1 block w-full rounded-lg border-gray-300 focus:border-brand-primary focus:ring-brand-primary"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700" htmlFor="email">
            דוא"ל אקדמי
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={formState.email}
            onChange={handleChange}
            className="mt-1 block w-full rounded-lg border-gray-300 focus:border-brand-primary focus:ring-brand-primary"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700" htmlFor="phone">
            טלפון
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={formState.phone}
            onChange={handleChange}
            className="mt-1 block w-full rounded-lg border-gray-300 focus:border-brand-primary focus:ring-brand-primary"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700" htmlFor="university">
            מוסד אקדמי
          </label>
          <select
            id="university"
            name="university"
            required
            value={formState.university}
            onChange={handleChange}
            className="mt-1 block w-full rounded-lg border-gray-300 focus:border-brand-primary focus:ring-brand-primary"
          >
            <option value="">בחרו מהרשימה</option>
            {universities.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700" htmlFor="faculty">
            פקולטה / חוג
          </label>
          <select
            id="faculty"
            name="faculty"
            required
            value={formState.faculty}
            onChange={handleChange}
            className="mt-1 block w-full rounded-lg border-gray-300 focus:border-brand-primary focus:ring-brand-primary"
          >
            <option value="">בחרו מהרשימה</option>
            {faculties.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700" htmlFor="year">
            שנת לימודים נוכחית
          </label>
          <input
            id="year"
            name="year"
            type="text"
            required
            value={formState.year}
            onChange={handleChange}
            placeholder="לדוגמה: שנה ד'"
            className="mt-1 block w-full rounded-lg border-gray-300 focus:border-brand-primary focus:ring-brand-primary"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700" htmlFor="languages">
            שפות לתיאום החונכות
          </label>
          <input
            id="languages"
            name="languages"
            type="text"
            value={formState.languages}
            onChange={handleChange}
            placeholder="לדוגמה: עברית, אנגלית"
            className="mt-1 block w-full rounded-lg border-gray-300 focus:border-brand-primary focus:ring-brand-primary"
          />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700" htmlFor="expertise">
          תחומי מומחיות וניסיון ספציפיים
        </label>
        <textarea
          id="expertise"
          name="expertise"
          required
          value={formState.expertise}
          onChange={handleChange}
          rows={3}
          className="mt-1 block w-full rounded-lg border-gray-300 focus:border-brand-primary focus:ring-brand-primary"
          placeholder="קורסים שהדרכתי, התמחויות, פרויקטים מובילים ועוד"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700" htmlFor="bio">
          תיאור אישי קצר למתעניינים
        </label>
        <textarea
          id="bio"
          name="bio"
          required
          value={formState.bio}
          onChange={handleChange}
          rows={4}
          className="mt-1 block w-full rounded-lg border-gray-300 focus:border-brand-primary focus:ring-brand-primary"
          placeholder="ספרו על עצמכם, סגנון הלמידה והכלים שאתם מציעים למונחים"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700" htmlFor="calendlyLink">
          קישור לקביעת פגישה (Calendly או חלופה)
        </label>
        <input
          id="calendlyLink"
          name="calendlyLink"
          type="url"
          value={formState.calendlyLink}
          onChange={handleChange}
          placeholder="https://calendly.com/..."
          className="mt-1 block w-full rounded-lg border-gray-300 focus:border-brand-primary focus:ring-brand-primary"
        />
      </div>
      {message ? (
        <div
          className={`rounded-xl border px-4 py-3 text-sm ${
            status === 'success'
              ? 'border-green-200 bg-green-50 text-green-800'
              : 'border-red-200 bg-red-50 text-red-700'
          }`}
        >
          {message}
        </div>
      ) : null}
      <button
        type="submit"
        disabled={isBusy}
        className="inline-flex w-full items-center justify-center rounded-xl bg-brand-primary px-6 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-60"
      >
        {isBusy ? 'שולחים…' : 'שליחת הטופס'}
      </button>
    </form>
  );
}

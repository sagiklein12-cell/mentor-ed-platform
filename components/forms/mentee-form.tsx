'use client';

import { useState } from 'react';

const studyChallenges = [
  'הכנה למבחנים וכתיבת עבודות',
  'ניהול זמן ואיזון עומסים',
  'התאקלמות בלימודים אקדמיים',
  'בחירת מסלול והתמחות',
  'שיפור אנגלית אקדמית',
  'תכנון קריירה והתמחויות',
];

const mentorPreferences = [
  'חונך/ת מאותו קורס',
  'חונך/ת עם ניסיון בהוראה פרטית',
  'חונך/ת עם ניסיון בתעשייה',
  'סטודנט/ית מצטיין/ת אקדמית',
  'חונך/ת בעל/ת זמינות גבוהה',
];

type MenteeFormState = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  university: string;
  faculty: string;
  year: string;
  mainChallenge: string;
  preferredMentor: string;
  goals: string;
};

const initialState: MenteeFormState = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  university: '',
  faculty: '',
  year: '',
  mainChallenge: '',
  preferredMentor: '',
  goals: '',
};

export function MenteeForm() {
  const [formState, setFormState] = useState(initialState);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus('loading');
    setMessage('');

    try {
      const response = await fetch('/api/mentee-apply', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formState),
      });

      if (!response.ok) {
        throw new Error('שגיאה בשליחת הטופס.');
      }

      setStatus('success');
      setMessage('הבקשה נקלטה! נחזור אליכם עם חונך מתאים בתוך 48 שעות.');
      setFormState(initialState);
    } catch (error) {
      console.error(error);
      setStatus('error');
      setMessage('לא הצלחנו לשלוח את הטופס. אנא נסו שוב.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card p-6 sm:p-8 space-y-6">
      <div className="space-y-2 text-right">
        <h3 className="text-2xl font-semibold text-gray-900">בקשת חונך אישי</h3>
        <p className="text-gray-600 text-sm sm:text-base">
          ספרו לנו על האתגרים והיעדים שלכם. נאתר חונך/ת מהפקולטה והקורסים הרלוונטיים.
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
            דוא"ל ליצירת קשר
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
          <input
            id="university"
            name="university"
            type="text"
            required
            value={formState.university}
            onChange={handleChange}
            className="mt-1 block w-full rounded-lg border-gray-300 focus:border-brand-primary focus:ring-brand-primary"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700" htmlFor="faculty">
            פקולטה / חוג
          </label>
          <input
            id="faculty"
            name="faculty"
            type="text"
            required
            value={formState.faculty}
            onChange={handleChange}
            className="mt-1 block w-full rounded-lg border-gray-300 focus:border-brand-primary focus:ring-brand-primary"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700" htmlFor="year">
            שנת לימודים
          </label>
          <input
            id="year"
            name="year"
            type="text"
            required
            value={formState.year}
            onChange={handleChange}
            placeholder="לדוגמה: שנה ב'"
            className="mt-1 block w-full rounded-lg border-gray-300 focus:border-brand-primary focus:ring-brand-primary"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700" htmlFor="mainChallenge">
            אתגר מרכזי
          </label>
          <select
            id="mainChallenge"
            name="mainChallenge"
            required
            value={formState.mainChallenge}
            onChange={handleChange}
            className="mt-1 block w-full rounded-lg border-gray-300 focus:border-brand-primary focus:ring-brand-primary"
          >
            <option value="">בחרו את האתגר המרכזי</option>
            {studyChallenges.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-gray-700" htmlFor="preferredMentor">
            איך הייתם רוצים שהחונך/ת יראה?
          </label>
          <select
            id="preferredMentor"
            name="preferredMentor"
            required
            value={formState.preferredMentor}
            onChange={handleChange}
            className="mt-1 block w-full rounded-lg border-gray-300 focus:border-brand-primary focus:ring-brand-primary"
          >
            <option value="">בחרו אפשרות</option>
            {mentorPreferences.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700" htmlFor="goals">
          מטרות אישיות לחונכות
        </label>
        <textarea
          id="goals"
          name="goals"
          required
          value={formState.goals}
          onChange={handleChange}
          rows={4}
          className="mt-1 block w-full rounded-lg border-gray-300 focus:border-brand-primary focus:ring-brand-primary"
          placeholder="לדוגמה: להצליח בקורס X, להתכונן לראיונות, להכיר אנשים מהתחום"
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
        disabled={status === 'loading'}
        className="inline-flex w-full items-center justify-center rounded-xl bg-brand-secondary px-6 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-purple-700 disabled:opacity-60"
      >
        {status === 'loading' ? 'שולחים…' : 'שליחת בקשה'}
      </button>
    </form>
  );
}

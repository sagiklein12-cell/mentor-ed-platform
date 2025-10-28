'use client';

import { useState } from 'react';

const ratings = [1, 2, 3, 4, 5];

type FeedbackState = {
  mentorId: string;
  menteeEmail: string;
  rating: number;
  highlights: string;
  improvements: string;
};

const initialState: FeedbackState = {
  mentorId: '',
  menteeEmail: '',
  rating: 5,
  highlights: '',
  improvements: '',
};

export function FeedbackForm() {
  const [formState, setFormState] = useState(initialState);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: name === 'rating' ? Number(value) : value }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus('loading');
    setMessage('');

    try {
      const response = await fetch('/api/feedback', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formState),
      });

      if (!response.ok) {
        throw new Error('שליחה נכשלה');
      }

      setStatus('success');
      setMessage('תודה! המשוב נשמר ונשתמש בו כדי לשפר את החוויה.');
      setFormState(initialState);
    } catch (error) {
      console.error(error);
      setStatus('error');
      setMessage('לא הצלחנו לקבל את המשוב. נסו שוב בעוד מספר דקות.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card p-6 sm:p-8 space-y-6">
      <div className="space-y-2 text-right">
        <h3 className="text-2xl font-semibold text-gray-900">משוב אחרי מפגש</h3>
        <p className="text-gray-600 text-sm sm:text-base">
          עזרו לנו לשמור על איכות חוויית החונכות. המשובים משותפים עם החונכים ועוזרים לנו ללמוד.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700" htmlFor="mentorId">
            מזהה חונך / שם החונך
          </label>
          <input
            id="mentorId"
            name="mentorId"
            type="text"
            required
            value={formState.mentorId}
            onChange={handleChange}
            className="mt-1 block w-full rounded-lg border-gray-300 focus:border-brand-primary focus:ring-brand-primary"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700" htmlFor="menteeEmail">
            דוא"ל ליצירת קשר
          </label>
          <input
            id="menteeEmail"
            name="menteeEmail"
            type="email"
            required
            value={formState.menteeEmail}
            onChange={handleChange}
            className="mt-1 block w-full rounded-lg border-gray-300 focus:border-brand-primary focus:ring-brand-primary"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700" htmlFor="rating">
            דירוג חוויית המפגש
          </label>
          <select
            id="rating"
            name="rating"
            value={formState.rating}
            onChange={handleChange}
            className="mt-1 block w-full rounded-lg border-gray-300 focus:border-brand-primary focus:ring-brand-primary"
          >
            {ratings.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700" htmlFor="highlights">
          מה עבד טוב במיוחד?
        </label>
        <textarea
          id="highlights"
          name="highlights"
          required
          value={formState.highlights}
          onChange={handleChange}
          rows={3}
          className="mt-1 block w-full rounded-lg border-gray-300 focus:border-brand-primary focus:ring-brand-primary"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700" htmlFor="improvements">
          מה נוכל לשפר?
        </label>
        <textarea
          id="improvements"
          name="improvements"
          value={formState.improvements}
          onChange={handleChange}
          rows={3}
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
        disabled={status === 'loading'}
        className="inline-flex w-full items-center justify-center rounded-xl bg-brand-accent px-6 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-amber-500 disabled:opacity-60"
      >
        {status === 'loading' ? 'שולחים…' : 'שליחת משוב'}
      </button>
    </form>
  );
}

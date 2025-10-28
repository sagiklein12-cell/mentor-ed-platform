'use client';

import { useEffect, useMemo, useState } from 'react';

type Mentor = {
  id: string;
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
  status: string;
};

type Mentee = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  university: string;
  faculty: string;
  year: string;
  challenge: string;
  preferredMentor: string;
  goals: string;
  status: string;
  mentorId: string;
};

interface AdminDashboardProps {
  adminKey: string;
}

export default function AdminDashboard({ adminKey }: AdminDashboardProps) {
  const [mentors, setMentors] = useState<Mentor[]>([]);
  const [mentees, setMentees] = useState<Mentee[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionMessage, setActionMessage] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function loadData() {
      try {
        setLoading(true);
        setError('');
        const [mentorsRes, menteesRes] = await Promise.all([
          fetch('/api/admin/mentors', {
            headers: { 'x-admin-key': adminKey },
            signal: controller.signal,
          }),
          fetch('/api/admin/mentee-matches', {
            headers: { 'x-admin-key': adminKey },
            signal: controller.signal,
          }),
        ]);

        if (!mentorsRes.ok || !menteesRes.ok) {
          throw new Error('Failed to load admin data');
        }

        const mentorsData = await mentorsRes.json();
        const menteesData = await menteesRes.json();
        setMentors(mentorsData.mentors ?? []);
        setMentees(menteesData.mentees ?? []);
      } catch (err) {
        console.error(err);
        if (!(err instanceof DOMException && err.name === 'AbortError')) {
          setError('לא הצלחנו לטעון את הנתונים. רעננו את הדף ונסו שוב.');
        }
      } finally {
        setLoading(false);
      }
    }

    loadData();

    return () => controller.abort();
  }, [adminKey]);

  const stats = useMemo(() => {
    const approvedMentors = mentors.filter((mentor) => mentor.status === 'Approved').length;
    const pendingMentors = mentors.filter((mentor) => mentor.status !== 'Approved').length;
    const activeMentees = mentees.filter((mentee) => mentee.status === 'Matched').length;
    const waitingMentees = mentees.filter((mentee) => mentee.status !== 'Matched').length;

    return { approvedMentors, pendingMentors, activeMentees, waitingMentees };
  }, [mentors, mentees]);

  async function updateMentorStatus(id: string, status: string) {
    setActionMessage('');
    try {
      const response = await fetch('/api/admin/mentors', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-key': adminKey,
        },
        body: JSON.stringify({ id, status }),
      });
      if (!response.ok) {
        throw new Error('Failed to update mentor');
      }
      setMentors((prev) => prev.map((mentor) => (mentor.id === id ? { ...mentor, status } : mentor)));
      setActionMessage('הסטטוס של החונך עודכן בהצלחה.');
    } catch (err) {
      console.error(err);
      setActionMessage('שגיאה בעדכון סטטוס. נסו שוב.');
    }
  }

  async function triggerMatch(menteeId: string, mentorId?: string) {
    setActionMessage('');
    try {
      const response = await fetch('/api/admin/mentee-matches', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-key': adminKey,
        },
        body: JSON.stringify({ menteeId, mentorId, status: mentorId ? 'Matched' : undefined }),
      });
      if (!response.ok) {
        throw new Error('Failed to trigger match');
      }
      setMentees((prev) =>
        prev.map((mentee) =>
          mentee.id === menteeId ? { ...mentee, status: mentorId ? 'Matched' : mentee.status } : mentee,
        ),
      );
      setActionMessage('התאמה נשלחה ל-n8n.');
    } catch (err) {
      console.error(err);
      setActionMessage('שגיאה בשליחת התאמה.');
    }
  }

  if (loading) {
    return <div className="section-container py-16 text-center text-gray-500">טוען נתוני ניהול…</div>;
  }

  if (error) {
    return (
      <div className="section-container py-16 text-center text-red-600">
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="section-container space-y-10 py-12">
      <header className="flex flex-col gap-4 text-right sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">לוח בקרה – MentorEd</h1>
          <p className="text-sm text-gray-600">מעקב אחר הרשמות, התאמות ומשובים בזמן אמת.</p>
        </div>
        <div className="grid grid-cols-2 gap-3 text-right sm:grid-cols-4">
          <div className="card p-4">
            <p className="text-xs text-gray-500">חונכים מאושרים</p>
            <p className="text-2xl font-semibold text-brand-primary">{stats.approvedMentors}</p>
          </div>
          <div className="card p-4">
            <p className="text-xs text-gray-500">ממתינים לאישור</p>
            <p className="text-2xl font-semibold text-brand-secondary">{stats.pendingMentors}</p>
          </div>
          <div className="card p-4">
            <p className="text-xs text-gray-500">התאמות פעילות</p>
            <p className="text-2xl font-semibold text-brand-primary">{stats.activeMentees}</p>
          </div>
          <div className="card p-4">
            <p className="text-xs text-gray-500">מחכים להתאמה</p>
            <p className="text-2xl font-semibold text-brand-secondary">{stats.waitingMentees}</p>
          </div>
        </div>
      </header>

      {actionMessage ? (
        <div className="rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-sm text-blue-700">{actionMessage}</div>
      ) : null}

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-gray-900">חונכים</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 text-right">
            <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
              <tr>
                <th className="px-4 py-3">שם</th>
                <th className="px-4 py-3">פקולטה</th>
                <th className="px-4 py-3">סטטוס</th>
                <th className="px-4 py-3">Calendly</th>
                <th className="px-4 py-3">פעולות</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm">
              {mentors.map((mentor) => (
                <tr key={mentor.id} className="bg-white">
                  <td className="whitespace-nowrap px-4 py-3 font-semibold text-gray-900">
                    {mentor.firstName} {mentor.lastName}
                    <div className="text-xs font-normal text-gray-500">{mentor.email}</div>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3">
                    <div className="font-medium text-gray-800">{mentor.faculty}</div>
                    <div className="text-xs text-gray-500">{mentor.university}</div>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-xs font-semibold">
                    <span
                      className={`rounded-full px-3 py-1 ${
                        mentor.status === 'Approved'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-yellow-100 text-yellow-700'
                      }`}
                    >
                      {mentor.status}
                    </span>
                  </td>
                  <td className="max-w-[160px] px-4 py-3 text-xs text-blue-600">
                    {mentor.calendlyLink ? (
                      <a href={mentor.calendlyLink} target="_blank" rel="noopener noreferrer">
                        קישור
                      </a>
                    ) : (
                      <span className="text-gray-400">לא הוגדר</span>
                    )}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700 hover:bg-green-200"
                        onClick={() => updateMentorStatus(mentor.id, 'Approved')}
                      >
                        אישור
                      </button>
                      <button
                        type="button"
                        className="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700 hover:bg-red-200"
                        onClick={() => updateMentorStatus(mentor.id, 'Rejected')}
                      >
                        דחייה
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-gray-900">מונחים</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 text-right">
            <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
              <tr>
                <th className="px-4 py-3">שם</th>
                <th className="px-4 py-3">אתגר</th>
                <th className="px-4 py-3">סטטוס</th>
                <th className="px-4 py-3">פעולות</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm">
              {mentees.map((mentee) => (
                <tr key={mentee.id} className="bg-white">
                  <td className="whitespace-nowrap px-4 py-3 font-semibold text-gray-900">
                    {mentee.firstName} {mentee.lastName}
                    <div className="text-xs font-normal text-gray-500">{mentee.email}</div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="font-medium text-gray-800">{mentee.challenge}</div>
                    <div className="text-xs text-gray-500">{mentee.goals}</div>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-xs font-semibold">
                    <span
                      className={`rounded-full px-3 py-1 ${
                        mentee.status === 'Matched'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-orange-100 text-orange-700'
                      }`}
                    >
                      {mentee.status}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        className="rounded-full bg-brand-primary/10 px-3 py-1 text-xs font-semibold text-brand-primary hover:bg-brand-primary/20"
                        onClick={() => triggerMatch(mentee.id)}
                      >
                        שליחת התאמה אוטומטית
                      </button>
                      <button
                        type="button"
                        className="rounded-full bg-brand-secondary/10 px-3 py-1 text-xs font-semibold text-brand-secondary hover:bg-brand-secondary/20"
                        onClick={() => triggerMatch(mentee.id, prompt('הזינו מזהה חונך להתאמה ישירה') ?? undefined)}
                      >
                        שיוך לחונך
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

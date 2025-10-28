import { Suspense } from 'react';
import { SectionHeader } from '@/components/layout/section-header';
import { MentorForm } from '@/components/forms/mentor-form';
import { MenteeForm } from '@/components/forms/mentee-form';
import { FeedbackForm } from '@/components/forms/feedback-form';
import { MentorCard } from '@/components/cards/mentor-card';
import { fetchApprovedMentors } from '@/lib/mentors';

async function MentorShowcase() {
  const mentors = await fetchApprovedMentors();

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {mentors.map((mentor) => (
        <MentorCard key={mentor.id} {...mentor} />
      ))}
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="space-y-24 pb-20">
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="section-container py-20 sm:py-28">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="space-y-6 text-right">
              <span className="inline-flex items-center rounded-full bg-white/70 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-secondary shadow-sm">
                תלמידים מובילים תלמידים
              </span>
              <h1 className="text-4xl font-black leading-tight text-gray-900 sm:text-5xl">
                MentorEd CampusMentor<br className="hidden sm:block" />
                חונכים מהפקולטה שלך, להצלחה מיידית וארוכת טווח.
              </h1>
              <p className="text-lg text-gray-600 leading-8">
                מחברים סטודנטים צעירים עם חונכים מנוסים מאותו מוסד אקדמי.
                התאמה חכמה, מפגשים פרונטליים או אונליין, ומשוב רציף לשיפור תמידי.
              </p>
              <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:justify-end">
                <a
                  href="#mentor-apply"
                  className="inline-flex items-center justify-center rounded-full bg-brand-primary px-5 py-3 text-sm font-semibold text-white shadow hover:bg-blue-700"
                >
                  אני רוצה לחנוך
                </a>
                <a
                  href="#mentee-apply"
                  className="inline-flex items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-brand-primary shadow"
                >
                  אני מחפש/ת חונך
                </a>
              </div>
            </div>
            <div className="grid gap-4 rounded-3xl bg-white/70 p-6 shadow-lg backdrop-blur-sm lg:order-first">
              <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-6 text-right">
                <p className="text-sm font-semibold text-brand-primary">100+ משתמשים ראשונים</p>
                <p className="mt-2 text-lg font-bold text-gray-900">קהילת חונכות אקדמית בכל הארץ</p>
                <p className="mt-3 text-sm text-gray-600">
                  נתוני הפיילוט הראשוני הראו 70% שביעות רצון וציון 4.6/5 במפגשים ראשונים.
                </p>
              </div>
              <div className="rounded-2xl border border-purple-100 bg-purple-50/60 p-6 text-right">
                <p className="text-sm font-semibold text-brand-secondary">התאמה חכמה</p>
                <p className="mt-2 text-lg font-bold text-gray-900">n8n + Airtable + Calendly</p>
                <p className="mt-3 text-sm text-gray-600">
                  כל המערכות כבר מחוברות: קבלת טפסים, סינון אוטומטי, שליחת משימות לחונכים ומעקב משובים.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="mentor-apply" className="section-container space-y-10">
        <SectionHeader
          eyebrow="Mentor Tribe"
          title="חונכים עם השפעה אמיתית"
          description="סטודנטים מתקדמים, בוגרים ומצטיינים מוזמנים להצטרף לרשת החונכות שלנו. נעזור לכם להעצים אחרים ולחזק את קורות החיים."
        />
        <MentorForm />
      </section>

      <section id="mentee-apply" className="section-container space-y-10">
        <SectionHeader
          eyebrow="Students First"
          title="בקשה לחונכות מותאמת"
          description="ספרו לנו על הצרכים שלכם ונחבר אתכם לחונכים שמכירים את הקורסים, המרצים והחוויות שלכם."
        />
        <MenteeForm />
      </section>

      <section className="section-container space-y-10">
        <SectionHeader
          eyebrow="Mentors Spotlight"
          title="החונכים הבולטים של השבוע"
          description="כל החונכים עוברים סינון ואישור ידני. ראו חלק מהפנים שמובילות את קהילת MentorEd."
        />
        <Suspense fallback={<p className="text-center text-gray-500">טוען פרופילים…</p>}>
          {/* @ts-expect-error Async Server Component */}
          <MentorShowcase />
        </Suspense>
      </section>

      <section className="section-container space-y-10">
        <SectionHeader
          eyebrow="Quality Loop"
          title="משוב אחרי כל מפגש"
          description="אנחנו מודדים שביעות רצון, התקדמות וערך כלכלי פוטנציאלי כדי לוודא שהקהילה מעניקה ערך אמיתי."
        />
        <FeedbackForm />
      </section>

      <section className="bg-white py-16">
        <div className="section-container grid gap-10 lg:grid-cols-3">
          <div className="space-y-5 text-right lg:col-span-2">
            <SectionHeader
              eyebrow="איך זה עובד?"
              title="תהליך פשוט, שקוף ומדיד"
              description="מערכת Automations מלאה שמאפשרת לנו להתמקד בחוויית המשתמש."
            />
            <dl className="space-y-5 text-sm leading-6 text-gray-600">
              <div className="card p-5">
                <dt className="font-semibold text-gray-900">1. מילוי טפסים → Airtable</dt>
                <dd className="mt-2">
                  הטפסים שולחים נתונים ישירות ל-Airtable. המידע נבדק אוטומטית לבקרת איכות וסטטוס.
                </dd>
              </div>
              <div className="card p-5">
                <dt className="font-semibold text-gray-900">2. התאמה ראשונית → n8n</dt>
                <dd className="mt-2">
                  n8n מקבל Webhook עם פרטי החונך/מונחה, בודק התאמה לפי מוסד, פקולטה ושנה ומחזיר הצעה.
                </dd>
              </div>
              <div className="card p-5">
                <dt className="font-semibold text-gray-900">3. תיאום פגישה → Calendly</dt>
                <dd className="mt-2">
                  החונך משתף קישור Calendly. אם אין קישור, הצוות מקשר ידנית. משוב נשלח לאחר הפגישה באופן אוטומטי.
                </dd>
              </div>
            </dl>
          </div>
          <aside className="card p-6 space-y-4 bg-gradient-to-b from-blue-50 to-purple-50">
            <h3 className="text-xl font-semibold text-gray-900">נתוני MVP מבוקשים</h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>🎯 100 משתמשים בשבועיים</li>
              <li>🤝 30 התאמות פעילות</li>
              <li>💙 70% שביעות רצון ממוצעת ≥ 4/5</li>
              <li>💡 20% מוכנים לשלם על גרסת פרימיום</li>
            </ul>
            <p className="text-xs text-gray-500">
              הנתונים מסונכרנים ישירות ללוח הבקרה. נוכל לשתף אותם עם משקיעים/שותפים עסקיים בזמן אמת.
            </p>
          </aside>
        </div>
      </section>
    </div>
  );
}

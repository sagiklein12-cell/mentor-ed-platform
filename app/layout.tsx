import type { Metadata } from 'next';
import './globals.css';
import Script from 'next/script';

export const metadata: Metadata = {
  title: 'MentorEd – קהילת החונכות האקדמית',
  description:
    'חיבורים מדויקים בין סטודנטים לחונכים מנוסים מאותו מוסד אקדמי. ליווי אישי, העצמה ובניית קריירה.',
  keywords: ['חונכות', 'אקדמיה', 'אוניברסיטה', 'סטודנטים', 'לימודים'],
  openGraph: {
    title: 'MentorEd – CampusMentor',
    description:
      'חיבורים מדויקים בין סטודנטים לחונכים מנוסים מאותו מוסד אקדמי.',
    type: 'website',
  },
  metadataBase: new URL('https://campusmentor.example.com'),
};

const fontHref =
  'https://fonts.googleapis.com/css2?family=Assistant:wght@300;400;600;700&display=swap';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="he" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={fontHref} />
      </head>
      <body>
        <Script
          id="structured-data"
          type="application/ld+json"
          strategy="beforeInteractive"
        >
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'EducationalOrganization',
            name: 'MentorEd CampusMentor',
            url: 'https://campusmentor.example.com',
            description:
              'פלטפורמה המחברת בין סטודנטים לחונכים מנוסים במוסדות האקדמיים בישראל.',
          })}
        </Script>
        <div className="min-h-screen flex flex-col">
          <main className="flex-1">{children}</main>
          <footer className="bg-gray-900 text-gray-100 py-10">
            <div className="section-container text-center space-y-3">
              <p className="text-lg font-semibold">MentorEd – CampusMentor</p>
              <p className="text-sm text-gray-300">
                נבנה לאהבה, ידע וקיימות אקדמית. הצטרפו אלינו כדי לבנות קהילת חונכות ארצית.
              </p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}

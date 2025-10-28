import { CalendarDaysIcon, AcademicCapIcon, ChatBubbleLeftRightIcon } from '@heroicons/react/24/outline';

export interface MentorCardProps {
  id: string;
  name: string;
  faculty: string;
  university: string;
  bio: string;
  expertise: string;
  calendlyLink?: string;
  languages?: string;
}

export function MentorCard({
  id,
  name,
  faculty,
  university,
  bio,
  expertise,
  calendlyLink,
  languages,
}: MentorCardProps) {
  return (
    <article className="card p-6 space-y-4">
      <header className="space-y-1">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-secondary">{university}</p>
        <h3 className="text-xl font-bold text-gray-900">{name}</h3>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <AcademicCapIcon className="h-5 w-5 text-brand-primary" aria-hidden="true" />
          <span>{faculty}</span>
        </div>
      </header>
      <p className="text-sm text-gray-700 leading-7 whitespace-pre-line">{bio}</p>
      <div className="space-y-2 text-sm text-gray-600">
        <div className="flex gap-2">
          <ChatBubbleLeftRightIcon className="mt-1 h-5 w-5 flex-shrink-0 text-brand-secondary" />
          <p>
            <span className="font-semibold text-gray-800">תחומי חונכות:</span> {expertise}
          </p>
        </div>
        {languages ? (
          <p>
            <span className="font-semibold text-gray-800">שפות:</span> {languages}
          </p>
        ) : null}
      </div>
      <footer className="flex items-center justify-between pt-4">
        <span className="text-xs font-medium text-gray-400">#{id.slice(-6)}</span>
        {calendlyLink ? (
          <a
            href={calendlyLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-brand-primary px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            <CalendarDaysIcon className="h-4 w-4" aria-hidden="true" />
            קביעת פגישה
          </a>
        ) : (
          <span className="text-xs text-gray-500">תיאום ייעשה ידנית לאחר התאמה</span>
        )}
      </footer>
    </article>
  );
}

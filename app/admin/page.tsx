import AdminDashboard from './ui/admin-dashboard';
import { config } from '@/lib/config';

export default function AdminPage({
  searchParams,
}: {
  searchParams?: { [key: string]: string | string[] | undefined };
}) {
  const key = typeof searchParams?.key === 'string' ? searchParams?.key : '';

  if (!config.adminKey) {
    return (
      <div className="section-container py-20 text-center space-y-4">
        <h1 className="text-3xl font-bold text-gray-900">לוח ניהול MentorEd</h1>
        <p className="text-gray-600 text-lg">
          יש להגדיר את המשתנה <code>ADMIN_DASHBOARD_KEY</code> בסביבת ההרצה כדי להפעיל את לוח הניהול.
        </p>
      </div>
    );
  }

  if (key !== config.adminKey) {
    return (
      <div className="section-container flex min-h-[60vh] flex-col items-center justify-center space-y-6">
        <h1 className="text-3xl font-bold text-gray-900">כניסת מנהלים</h1>
        <p className="text-gray-600">אנא הזינו את קוד הגישה שנשלח לצוות MentorEd.</p>
        <form className="card w-full max-w-md space-y-4 p-6" method="get">
          <label className="block text-sm font-medium text-gray-700" htmlFor="key">
            קוד גישה
          </label>
          <input
            id="key"
            name="key"
            type="password"
            required
            className="mt-1 block w-full rounded-lg border-gray-300 focus:border-brand-primary focus:ring-brand-primary"
          />
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center rounded-xl bg-brand-primary px-4 py-3 text-base font-semibold text-white shadow-sm hover:bg-blue-700"
          >
            כניסה
          </button>
        </form>
      </div>
    );
  }

  return <AdminDashboard adminKey={key} />;
}

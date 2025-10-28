import { NextResponse } from 'next/server';
import { config } from './config';

export function assertAdmin(request: Request) {
  const headerKey = request.headers.get('x-admin-key') ?? request.headers.get('X-Admin-Key');
  const url = new URL(request.url);
  const queryKey = url.searchParams.get('key');

  const providedKey = headerKey ?? queryKey ?? '';

  if (!config.adminKey) {
    return { ok: false, response: NextResponse.json({ error: 'Admin key not configured' }, { status: 503 }) };
  }

  if (providedKey !== config.adminKey) {
    return { ok: false, response: NextResponse.json({ error: 'Unauthorized' }, { status: 401 }) };
  }

  return { ok: true } as const;
}

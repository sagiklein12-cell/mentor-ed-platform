import { config } from './config';

export async function triggerMatchWebhook(payload: Record<string, unknown>) {
  if (!config.n8nWebhook) {
    return { skipped: true };
  }

  const response = await fetch(config.n8nWebhook, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`n8n webhook failed: ${response.status} ${text}`);
  }

  return response.status;
}

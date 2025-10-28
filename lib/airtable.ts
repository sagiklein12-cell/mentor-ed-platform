import { config, assertEnv } from './config';

const AIRTABLE_API_URL = 'https://api.airtable.com/v0';

type AirtableRecord<T> = {
  id: string;
  createdTime: string;
  fields: T;
};

type CreateRecordResponse<T> = {
  id: string;
  fields: T;
  createdTime: string;
};

export async function createRecord<TFields extends Record<string, unknown>>(
  table: string,
  fields: TFields,
) {
  assertEnv();

  const response = await fetch(
    `${AIRTABLE_API_URL}/${config.airtableBaseId}/${encodeURIComponent(table)}`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${config.airtableApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ fields }),
    },
  );

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Airtable request failed: ${response.status} ${errorText}`);
  }

  const data = (await response.json()) as CreateRecordResponse<TFields>;
  return data;
}

export async function listRecords<TFields extends Record<string, unknown>>(
  table: string,
  filterByFormula?: string,
  maxRecords = 50,
) {
  assertEnv();

  const params = new URLSearchParams({
    maxRecords: maxRecords.toString(),
    view: 'Grid view',
  });

  if (filterByFormula) {
    params.set('filterByFormula', filterByFormula);
  }

  const response = await fetch(
    `${AIRTABLE_API_URL}/${config.airtableBaseId}/${encodeURIComponent(table)}?${params.toString()}`,
    {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${config.airtableApiKey}`,
        'Content-Type': 'application/json',
      },
      next: { revalidate: 60 },
    },
  );

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Airtable request failed: ${response.status} ${errorText}`);
  }

  const data = (await response.json()) as { records: AirtableRecord<TFields>[] };
  return data.records;
}

export async function updateRecord<TFields extends Record<string, unknown>>(
  table: string,
  recordId: string,
  fields: Partial<TFields>,
) {
  assertEnv();

  const response = await fetch(
    `${AIRTABLE_API_URL}/${config.airtableBaseId}/${encodeURIComponent(table)}/${recordId}`,
    {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${config.airtableApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ fields }),
    },
  );

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Airtable update failed: ${response.status} ${errorText}`);
  }

  const data = (await response.json()) as CreateRecordResponse<TFields>;
  return data;
}

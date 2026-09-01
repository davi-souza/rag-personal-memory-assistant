import type { MemorySummary } from '../AppContext';

type TalkRecordResponse = {
  intent: 'record' | null;
  data: MemorySummary;
};

type TalkSearchResponse = {
  intent: 'search';
  data: string;
};

type TalkResponse = TalkRecordResponse | TalkSearchResponse;

const runtimeImportMeta = import.meta as ImportMeta & {
  env?: {
    VITE_API_BASE_URL?: string;
  };
};

const baseUrl = runtimeImportMeta.env?.VITE_API_BASE_URL ?? 'http://0.0.0.0:3000/memories';

const parseResponse = async <T>(response: Response): Promise<T> => {
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }
  return response.json() as Promise<T>;
};

export const fetchMemories = async (): Promise<MemorySummary[]> => {
  const response = await fetch(`${baseUrl}`);
  return parseResponse<MemorySummary[]>(response);
};

export const talk = async (message: string): Promise<TalkResponse> => {
  const response = await fetch(`${baseUrl}/talk`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ rawText: message }),
  });
  return parseResponse<TalkResponse>(response);
};

export const deleteMemory = async (memoryId: string): Promise<boolean> => {
  const response = await fetch(`${baseUrl}/${memoryId}`, {
    method: 'DELETE',
  });
  return response.ok;
};

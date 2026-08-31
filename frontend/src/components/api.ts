import type { MemorySummary } from '../AppContext';
type TalkResponse = { intent: 'record' | null; data: MemorySummary } | { intent: 'search'; data: string };
const runtimeImportMeta = import.meta as ImportMeta & { env?: { VITE_API_BASE_URL?: string } };
const baseUrl = runtimeImportMeta.env?.VITE_API_BASE_URL ?? 'http://0.0.0.0:3000/memories';
export const fetchMemories = async (): Promise<MemorySummary[]> => (await fetch(baseUrl)).json();
export const deleteMemory = async (id: string): Promise<boolean> => (await fetch(`${baseUrl}/${id}`, { method: 'DELETE' })).ok;
export const talk = async (message: string): Promise<TalkResponse> => (await fetch(`${baseUrl}/talk`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ rawText: message }) })).json();
